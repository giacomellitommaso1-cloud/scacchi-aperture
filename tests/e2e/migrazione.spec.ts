import { readFileSync } from 'node:fs';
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
async function databaseV1(page: Page) {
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
  }), STORES);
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
