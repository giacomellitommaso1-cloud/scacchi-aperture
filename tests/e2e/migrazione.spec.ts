import { readFileSync } from 'node:fs';
import { hashOfBackup } from '../../src/storage/backup';
import { TITOLO_OGGI } from './allenare';
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

// Schema 2: un database della versione 1 (record di un backup vero scritto dal codice v1) aperto dall'app nuova
// in un browser vero, anche dopo una migrazione interrotta; e l'importazione di quel backup dall'interfaccia.
test.use({ serviceWorkers: 'block' });

const BASE = '/scacchi-aperture/';
const FILE = 'src/storage/fixtures/backup-v1-livello-4.json';
type Riga = Record<string, unknown>;
const STORES = (JSON.parse(readFileSync(FILE, 'utf8')) as { stores: Record<string, Riga[]> }).stores;

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

/** Scrive il database v1 con le sole API del browser, da una pagina vuota dello stesso sito. */
async function databaseV1(page: Page, dati: Record<string, Riga[]> = STORES) {
  await page.route('**/vuota.html', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>vuota</title>' }));
  await page.goto(`${BASE}vuota.html`);
  await page.evaluate((stores) => new Promise<void>((ok, ko) => {
    const r = indexedDB.open('scacchi-aperture', 1);
    r.onupgradeneeded = () => {
      const chiavi = { meta: 'id', profile: 'id', repertoires: 'id', cards: 'id', reviews: 'id', puzzleAttempts: 'id', courseProgress: 'lessonId', treeCache: 'repertoireId' };
      for (const [nome, keyPath] of Object.entries(chiavi)) {
        const s = r.result.createObjectStore(nome, { keyPath });
        if (nome === 'reviews') { s.createIndex('cardId', 'cardId'); s.createIndex('ts', 'ts'); }
        if (nome === 'cards') s.createIndex('due', 'due');
      }
    };
    r.onerror = () => ko(r.error);
    r.onsuccess = () => {
      const tx = r.result.transaction(Object.keys(stores), 'readwrite');
      for (const [nome, righe] of Object.entries(stores)) for (const riga of righe) tx.objectStore(nome).put(riga);
      tx.oncomplete = () => { r.result.close(); ok(); };
      tx.onerror = () => ko(tx.error);
    };
  }), dati);
}

const leggi = (page: Page) => page.evaluate(() => new Promise<{ version: number; dati: Record<string, Record<string, unknown>[]> }>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const db = r.result;
    const nomi = [...db.objectStoreNames];
    const tx = db.transaction(nomi);
    const richieste = nomi.map((n) => [n, tx.objectStore(n).getAll()] as const);
    tx.oncomplete = () => { db.close(); ok({ version: db.version, dati: Object.fromEntries(richieste.map(([n, q]) => [n, q.result])) }); };
    tx.onerror = () => ko(tx.error);
  };
}));

const perId = (a: Riga[]) => [...a].sort((x, y) => String(x['id'] ?? x['lessonId']).localeCompare(String(y['id'] ?? y['lessonId'])));
const INVARIATI = ['cards', 'reviews', 'puzzleAttempts', 'courseProgress'];

test('database v1 aperto dall’app nuova: migrazione interrotta senza danni, poi riuscita', async ({ page }) => {
  await saltaPrimoAvvio(page);
  await databaseV1(page);
  // Ogni aggiornamento si rompe alla sua seconda scrittura (l'app riprova: deve fallire ogni volta senza danni).
  await page.addInitScript(() => {
    if (sessionStorage.getItem('rompi') !== '1') return;
    const put = IDBObjectStore.prototype.put;
    const scritture = new WeakMap<IDBTransaction, number>();
    IDBObjectStore.prototype.put = function (this: IDBObjectStore, ...a: [unknown, IDBValidKey?]) {
      if (this.transaction.mode === 'versionchange') {
        const n = (scritture.get(this.transaction) ?? 0) + 1;
        scritture.set(this.transaction, n);
        if (n === 2) throw new DOMException('rotta', 'DataError');
      }
      return put.apply(this, a);
    };
  });
  await page.evaluate(() => sessionStorage.setItem('rompi', '1'));
  await page.goto(`${BASE}#/impostazioni`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.waitForTimeout(1000);
  await page.goto(`${BASE}vuota.html`);
  const rotta = await leggi(page);
  expect(rotta.version).toBe(1);
  for (const [nome, righe] of Object.entries(STORES)) expect(perId(rotta.dati[nome]!)).toEqual(perId(righe));

  await page.evaluate(() => sessionStorage.removeItem('rompi'));
  const errori = ascolta(page);
  await page.goto(`${BASE}#/repertorio`);
  // I tre repertori non cancellati del backup, ognuno con il suo albero: uno con il Bianco e due con il Nero.
  await expect(page.getByTestId('rep-mio')).toHaveCount(3);
  const mostrati = await page.getByTestId('rep-mio').evaluateAll((l) => l.map((e) => e.getAttribute('data-albero')![0]).sort());
  expect(mostrati).toEqual(['b', 'b', 'w']);
  await expect.poll(() => leggi(page).then((x) => x.version)).toBe(2);
  const dopo = await leggi(page);
  for (const nome of INVARIATI) expect(perId(dopo.dati[nome]!)).toEqual(perId(STORES[nome]!));
  expect(dopo.dati['repertoires']).toHaveLength(STORES['repertoires']!.length);
  for (const r of dopo.dati['repertoires']!) expect(String(r['treeId'])).toMatch(/^[wb]-/);
  for (const nome of ['answers', 'games', 'analyses', 'mistakes', 'runs']) expect(dopo.dati[nome]).toEqual([]);
  expect(errori).toEqual([]);
});

test('backup v1 importato dalle Impostazioni', async ({ page }) => {
  const errori = ascolta(page);
  await saltaPrimoAvvio(page);
  await page.goto(`${BASE}#/impostazioni/backup`);
  await expect(page.getByRole('heading', { level: 1, name: 'Backup' })).toBeVisible();
  await page.locator('input[type=file]').setInputFiles(FILE);
  const d = page.getByRole('alertdialog', { name: 'Importare questo backup?' });
  await expect(d).toContainText(`Posizioni in ripasso: ${STORES['cards']!.filter((c) => !c['deleted']).length} nel file, 0 ora`);
  await expect(d).toContainText('Partite importate: 0 nel file, 0 ora');
  await d.getByRole('button', { name: 'Importa' }).click();
  await expect(page.getByText('Backup importato', { exact: true })).toBeVisible();
  const dopo = await leggi(page);
  for (const nome of INVARIATI) expect(perId(dopo.dati[nome]!)).toEqual(perId(STORES[nome]!));
  expect(errori).toEqual([]);
});

test('chi arriva dalla versione 1 con dei progressi, anche senza il segno del primo avvio, non lo rivede', async ({ page }) => {
  const errori = ascolta(page);
  await databaseV1(page); // nessun `saltaPrimoAvvio`: resta solo il database
  await page.goto(`${BASE}#/repertorio`);
  await expect(page.getByTestId('rep-mio').first()).toBeVisible();
  await expect(page.locator('.primo-avvio')).toHaveCount(0);
  await expect(page).toHaveURL(/#\/repertorio$/);
  expect(await page.evaluate(() => localStorage.getItem('scacchi-aperture:primo-avvio'))).toBe('1');
  const dopo = (await leggi(page)).dati;
  for (const nome of INVARIATI) expect(perId(dopo[nome]!).length, nome).toBe(STORES[nome]!.length);
  expect(errori).toEqual([]);
});

// ---- Il profilo di chi usa la versione 1, e i guasti durante l'aggiornamento ----------------------------------

const OGGI = '2026-12-20T18:00:00.000Z';
/** Tutte le preferenze che la versione 1 sapeva salvare, con valori diversi dai predefiniti. */
const PROFILO_V1: Riga = {
  ...STORES['profile']![0]!, level: 4, color: 'b', notation: 'lettere', theme: 'scuro', boardStyle: 'classico', explanation: 'base',
  sound: { enabled: false, volume: 0.8 }, reducedMotion: true, plan: { dailyNew: 7, dailyReviews: 40 }, advanced: { toleranceCp: 40, maxMoves: 12 },
};
const { level: _livello, ...PROFILO_DOPO } = PROFILO_V1;
/** Cinque ripassi ieri e cinque l'altro ieri: nella versione nuova sono due giorni di serie. */
const DUE_GIORNI = [...STORES['reviews']!, ...['18', '19'].flatMap((g) => [0, 1, 2, 3, 4].map((i) => (
  { ...STORES['reviews']![i]!, id: `00000000-0000-4000-8000-0000000${g}00${i}`, ts: `2026-12-${g}T10:0${i}:00.000Z` })))];
const RICCHI: Record<string, Riga[]> = { ...STORES, profile: [PROFILO_V1], reviews: DUE_GIORNI };

/** Archivi che l'aggiornamento non deve toccare, uguali a quelli di partenza; profilo identico, senza il solo `level`. */
async function tuttoCome(page: Page) {
  const dopo = await leggi(page);
  expect(dopo.version).toBe(2);
  for (const nome of INVARIATI) expect(perId(dopo.dati[nome]!), nome).toEqual(perId(RICCHI[nome]!));
  expect(dopo.dati['profile']).toEqual([PROFILO_DOPO]);
  expect(dopo.dati['repertoires']).toHaveLength(STORES['repertoires']!.length);
}
/** Il database è ancora quello della versione 1, record per record. */
async function ancoraV1(page: Page) {
  const prima = await leggi(page);
  expect(prima.version).toBe(1);
  for (const [nome, righe] of Object.entries(RICCHI)) expect(perId(prima.dati[nome]!), nome).toEqual(perId(righe));
}
const aspettaDue = (page: Page) => expect.poll(() => leggi(page).then((x) => x.version)).toBe(2);

async function aspettoDellaVersione1(page: Page) {
  const radice = page.locator('html');
  await expect(radice).toHaveAttribute('data-tema', 'scuro');
  await expect(radice).toHaveAttribute('data-colori', 'legno');
  await page.goto(`${BASE}#/impostazioni`);
  await page.getByRole('button', { name: /Minuti/ }).click();
  await expect(page.getByRole('group', { name: 'Posizioni nuove al giorno' })).toContainText('7');
  await page.goto(`${BASE}#/oggi`);
  await expect(page.getByRole('button', { name: /Come conta la serie/ })).toContainText('2 giorni');
}

test('profilo, programma e giorni di studio della versione 1 restano quelli', async ({ page }) => {
  const errori = ascolta(page);
  await page.clock.setFixedTime(new Date(OGGI));
  await saltaPrimoAvvio(page);
  await databaseV1(page, RICCHI);
  await page.goto(`${BASE}#/oggi`);
  await aspettaDue(page);
  await aspettoDellaVersione1(page);
  await tuttoCome(page);
  expect(errori).toEqual([]);
});

test('backup v1 importato: preferenze, programma e giorni di studio', async ({ page }) => {
  const errori = ascolta(page);
  await page.clock.setFixedTime(new Date(OGGI));
  await saltaPrimoAvvio(page);
  const file = { ...(JSON.parse(readFileSync(FILE, 'utf8')) as Riga), stores: RICCHI };
  await page.goto(`${BASE}#/impostazioni/backup`);
  await page.locator('input[type=file]').setInputFiles({
    name: 'backup-v1.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ ...file, sha256: await hashOfBackup(file) })),
  });
  await page.getByRole('alertdialog', { name: 'Importare questo backup?' }).getByRole('button', { name: 'Importa' }).click();
  await expect(page.getByText('Backup importato', { exact: true })).toBeVisible();
  await tuttoCome(page);
  await aspettoDellaVersione1(page);
  expect(errori).toEqual([]);
});

test('spazio finito durante la migrazione: dati intatti, lo dice, e con lo spazio riesce', async ({ page }) => {
  await saltaPrimoAvvio(page);
  await databaseV1(page, RICCHI);
  // Come fa il browser quando lo spazio finisce: la transazione si annulla e il motivo sta solo in `transaction.error`.
  // (La quota imposta dagli strumenti di Chromium non ferma scritture così piccole.)
  await page.addInitScript(() => {
    if (sessionStorage.getItem('piena') !== '1') return;
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (this: IDBObjectStore, ...a: [unknown, IDBValidKey?]) {
      const r = put.apply(this, a);
      const tx = this.transaction;
      if (tx.mode === 'versionchange') {
        Object.defineProperty(tx, 'error', { get: () => new DOMException('', 'QuotaExceededError') });
        tx.abort();
      }
      return r;
    };
  });
  await page.evaluate(() => sessionStorage.setItem('piena', '1'));
  await page.goto(`${BASE}#/repertorio`);
  await expect(page.getByText('Lo spazio sul dispositivo è finito', { exact: false }).first()).toBeVisible();
  await page.goto(`${BASE}vuota.html`);
  await ancoraV1(page);
  await page.evaluate(() => sessionStorage.removeItem('piena'));
  await page.goto(`${BASE}#/repertorio`);
  await expect(page.getByTestId('rep-mio')).toHaveCount(3);
  await tuttoCome(page);
});

test('app chiusa a metà della migrazione: alla riapertura ricomincia e riesce', async ({ page, context }) => {
  await saltaPrimoAvvio(page);
  await databaseV1(page, RICCHI);
  await page.addInitScript(() => {
    // La seconda scrittura dell'aggiornamento parte, poi la transazione resta aperta all'infinito.
    const put = IDBObjectStore.prototype.put;
    let scritture = 0;
    IDBObjectStore.prototype.put = function (this: IDBObjectStore, ...a: [unknown, IDBValidKey?]) {
      const r = put.apply(this, a);
      if (this.transaction.mode === 'versionchange' && ++scritture === 2) {
        const tieni = () => { this.count().onsuccess = tieni; };
        tieni();
        document.title = 'a-meta';
        (window as unknown as { aMeta: boolean }).aMeta = true;
      }
      return r;
    };
  });
  await page.goto(`${BASE}#/repertorio`);
  await page.waitForFunction(() => (window as unknown as { aMeta?: boolean }).aMeta === true);
  await page.close();

  const dopo = await context.newPage();
  await dopo.route('**/vuota.html', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>vuota</title>' }));
  await dopo.goto(`${BASE}vuota.html`);
  await ancoraV1(dopo);
  await dopo.goto(`${BASE}#/repertorio`);
  await expect(dopo.getByTestId('rep-mio')).toHaveCount(3);
  await tuttoCome(dopo);
});

/** Una scheda della versione 1: tiene aperto il database; con `chiude` fa come la v1 quando arriva l'aggiornamento. */
async function schedaV1(page: Page, chiude: boolean) {
  await page.route('**/vuota.html', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>vuota</title>' }));
  await page.goto(`${BASE}vuota.html`);
  await page.evaluate((si) => new Promise<void>((ok) => {
    const r = indexedDB.open('scacchi-aperture', 1);
    r.onsuccess = () => {
      (window as unknown as { db: IDBDatabase }).db = r.result;
      if (si) r.result.onversionchange = () => r.result.close();
      ok();
    };
  }), chiude);
}

test('scheda della versione 1 ancora aperta: si chiude da sé e l’aggiornamento riesce', async ({ page, context }) => {
  await saltaPrimoAvvio(page);
  await databaseV1(page, RICCHI);
  await schedaV1(await context.newPage(), true);
  await page.goto(`${BASE}#/repertorio`);
  await expect(page.getByTestId('rep-mio')).toHaveCount(3);
  await tuttoCome(page);
});

test('scheda vecchia che non lascia il database: l’app lo dice, e chiusa quella riesce', async ({ page, context }) => {
  await saltaPrimoAvvio(page);
  await databaseV1(page, RICCHI);
  const vecchia = await context.newPage();
  await schedaV1(vecchia, false);
  await page.goto(`${BASE}#/repertorio`);
  await expect(page.getByText('Chiudi le altre schede', { exact: false }).first()).toBeVisible();
  await vecchia.close();
  await page.reload();
  await expect(page.getByTestId('rep-mio')).toHaveCount(3);
  await tuttoCome(page);
});

// ---- Il database non si apre mai: «Continua senza i progressi» ------------------------------------

const CHIAVE_AVVIO = 'scacchi-aperture:primo-avvio';
type Guasto = 'spazio finito' | 'migrazione fallita' | 'versione futura' | 'nessuna risposta';

/** Rompe l'apertura del database in questa scheda, finché c'è il segno in `sessionStorage`. */
async function rompi(page: Page, guasto: Guasto) {
  await page.addInitScript((g) => {
    if (sessionStorage.getItem('guasto') !== g) return;
    if (g === 'nessuna risposta') {
      // Il browser non risponde mai: una richiesta che non avvisa nessuno, e il database non si tocca.
      IDBFactory.prototype.open = () => new EventTarget() as IDBOpenDBRequest;
      return;
    }
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (this: IDBObjectStore, ...a: [unknown, IDBValidKey?]) {
      const tx = this.transaction;
      if (tx.mode !== 'versionchange') return put.apply(this, a);
      if (g === 'migrazione fallita') throw new DOMException('rotta', 'DataError');
      const r = put.apply(this, a);
      Object.defineProperty(tx, 'error', { get: () => new DOMException('', 'QuotaExceededError') });
      tx.abort();
      return r;
    };
  }, guasto);
}

for (const guasto of ['spazio finito', 'migrazione fallita', 'versione futura', 'nessuna risposta'] as const) {
  test(`${guasto}, senza il segno del primo avvio: «Continua senza i progressi», dati intatti`, async ({ page }) => {
    const errori = ascolta(page);
    await databaseV1(page, RICCHI);
    // La versione di un'app più nuova: gli stessi dati, numero più alto.
    if (guasto === 'versione futura') {
      await page.evaluate(() => new Promise<void>((ok) => {
        const r = indexedDB.open('scacchi-aperture', 99);
        r.onsuccess = () => { r.result.close(); ok(); };
      }));
    }
    const prima = (await leggi(page));
    await rompi(page, guasto);
    await page.evaluate((g) => sessionStorage.setItem('guasto', g), guasto);
    await page.goto(`${BASE}#/oggi`);
    const attesa = page.getByTestId('avvio-attesa');
    await expect(attesa.getByRole('button', { name: 'Riprova' })).toBeVisible({ timeout: 10_000 });
    await expect(page.locator('.primo-avvio')).toHaveCount(0);
    await page.getByTestId('avvio-senza').click();
    await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeFocused();
    await expect(page.getByTestId('avviso-senza')).toContainText('Senza i progressi: ora non si salva nulla.');
    await expect(page.locator('main .riquadro-attesa, [data-testid="avvio-attesa"]')).toHaveCount(0);
    await expect(page.getByTestId('oggi-piano')).toBeVisible();
    // Si gira per l'app: nessuna schermata scrive sui dati.
    for (const [rotta, h1] of [['repertorio', 'Aperture'], ['palestra', 'Palestra'], ['impostazioni', 'Impostazioni']] as const) {
      await page.evaluate((r) => { window.location.hash = `#/${r}`; }, rotta);
      await expect(page.getByRole('heading', { level: 1, name: h1 })).toBeVisible();
    }
    await page.getByRole('switch', { name: 'Suoni' }).click();
    expect(await page.evaluate((k) => localStorage.getItem(k), CHIAVE_AVVIO)).toBeNull();
    expect(errori).toEqual([]);

    // Tolto il guasto, i dati sono quelli di prima.
    await page.evaluate(() => sessionStorage.removeItem('guasto'));
    await page.goto(`${BASE}vuota.html`);
    expect(await leggi(page)).toEqual(prima);
  });
}
