// «I tuoi errori» (H36) e gli errori senza un motivo certo. Partite ed esercizi sono scritti sul dispositivo; il motore,
// dove serve, è quello vero. Le valutazioni di Cxe5 e Cxf7 sono di stockfish-19-lite a profondità 18.
import { positionKey, applicaUci } from '../../src/core/chess';
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const FOTO = process.env.FOTO;
/** 4.Cxe5 non ha un motivo certo; 5.Cxf7 lascia la torre. */
const PARTITA = 'e2e4 e7e5 g1f3 b8c6 f1c4 c6d4 f3e5 d8g5 e5f7 g5g2 h1f1 g2e4 c4e2 d4f3'.split(' ');
const ID = 'lichess:AbCd1234';

const chiave = (ply: number) => {
  let f = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  for (const m of PARTITA.slice(0, ply)) f = applicaUci(f, m);
  return positionKey(f);
};
const ev = (cp: number, pv: string) => ({ src: 'sf-lite', depth: 18, multipv: 1, pvs: [{ cp, moves: pv.split(' ') }] });
const CXE5 = { ply: 6, playedUci: 'f3e5', before: ev(107, 'f3d4 e5d4 e1g1 g8f6'), after: ev(-67, 'd8g5 c4f7 e8d8 e1g1') };
const CXF7 = {
  ply: 8, playedUci: 'e5f7',
  before: ev(-85, 'c4f7 e8d8 e1g1 g5e5 d2d3 g8h6 f7d5 c7c6 c2c3 d4f3 d1f3 f8d6 f3g3 e5g3 f2g3 c6d5 e4d5 d6e7'),
  after: ev(-667, 'g5g2 d2d3 g2h1 e1d2 h1d1 d2d1 d7d5 c4d5 c8g4 d1d2 c7c6 d5c4 b7b5 f7e5 b5c4 e5g4 a7a5'),
};
const esercizio = (e: typeof CXE5, scadenza = '2026-01-01T10:00:00.000Z') => ({
  ...e, id: `w:${chiave(e.ply)}`, gameId: ID, due: scadenza, stability: 0, difficulty: 0, elapsed_days: 0, scheduled_days: 0,
  reps: 0, lapses: 0, state: 0, suspended: false, createdAt: scadenza, updatedAt: scadenza, deleted: false,
});
/** Sette esercizi diversi per provare il tetto: stessa forma, posizioni diverse della partita. */
const tanti = () => [0, 2, 4, 6, 8, 10, 12].map((ply) => esercizio({ ...CXE5, ply, playedUci: PARTITA[ply]!, before: ev(0, PARTITA[ply]!) }, `2026-01-0${ply / 2 + 1}T10:00:00.000Z`));

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

async function semina(page: Page, esercizi: object[], analisi?: object[]) {
  await page.goto(`${BASE}#/partite`);
  await expect(page.getByText('Importa la prima partita.')).toBeVisible();
  await page.evaluate(({ moves, id, esercizi, analisi }) => new Promise<void>((ok, no) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const t = a.result.transaction(['games', 'mistakes', 'analyses'], 'readwrite');
      const ts = '2026-12-01T10:00:00.000Z';
      t.objectStore('games').put({ id, source: 'lichess', playedAt: ts, createdAt: ts, updatedAt: ts, deleted: false, myColor: 'w', oppElo: 1020, result: '0-1', speed: 'rapid', moves });
      for (const e of esercizi) t.objectStore('mistakes').put(e);
      if (analisi) t.objectStore('analyses').put({ gameId: id, formatVersion: 1, engine: 'sf-lite', analyzedAt: ts, complete: true, positions: analisi });
      t.oncomplete = () => { a.result.close(); ok(); };
      t.onerror = () => no(t.error);
    };
  }), { moves: PARTITA, id: ID, esercizi, analisi: analisi ?? null });
}

const vai = (page: Page, hash: string) => page.evaluate((h) => { window.location.hash = h; }, hash);
const leggi = <T,>(page: Page, archivio: string) => page.evaluate((archivio) => new Promise<unknown[]>((ok) => {
  const a = indexedDB.open('scacchi-aperture');
  a.onsuccess = () => {
    const g = a.result.transaction(archivio).objectStore(archivio).getAll();
    g.onsuccess = () => { a.result.close(); ok(g.result); };
  };
}), archivio) as Promise<T[]>;

const schermata = (page: Page) => page.getByTestId('errori-miei');
const maestro = (page: Page) => page.getByTestId('errori-maestro');
const tavola = async (page: Page) => (await page.locator('.err-campo .scacchiera-tavola').boundingBox())!;

/** La mossa scritta nel campo della scacchiera: solo tastiera. */
async function muovi(page: Page, uci: string) {
  await page.locator('.scacchiera').press('/');
  await page.locator('.scacchiera-digita input').fill(uci);
  await page.keyboard.press('Enter');
}

async function senzaScorrimento(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
}

async function tocchiGrandi(page: Page) {
  const piccoli = await page.locator('main').locator('a, button').evaluateAll((els) =>
    els.filter((e) => e.checkVisibility() && !e.closest('.scacchiera, .solo-lettori')).map((e) => ({ h: e.getBoundingClientRect().height, w: e.getBoundingClientRect().width, t: e.outerHTML.slice(0, 90) }))
      .filter((b) => b.h < 43.5 || b.w < 43.5));
  expect(piccoli).toEqual([]);
}

async function entroIlTetto(page: Page, tetto: number) {
  const p = await page.evaluate(() => {
    const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
    const tutte: string[] = [];
    for (let n = gira.nextNode(); n; n = gira.nextNode()) {
      const e = n.parentElement!;
      if (e.closest('.solo-lettori, svg, .scacchiera, .mossa-san, [role="dialog"]') || !e.checkVisibility()) continue;
      tutte.push(...(n.textContent ?? '').split(/\s+/).filter((x) => /\p{L}/u.test(x)));
    }
    return tutte;
  });
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(tetto);
}

async function foto(page: Page, nome: string) {
  if (!FOTO) return;
  const prima = page.viewportSize()!;
  for (const [w, h] of [[360, 640], [820, 1180], [1366, 768]] as const) {
    for (const tema of ['light', 'dark'] as const) {
      await page.setViewportSize({ width: w, height: h });
      await page.emulateMedia({ colorScheme: tema });
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${FOTO}/${nome}-${w}-${tema === 'dark' ? 'scuro' : 'chiaro'}.png` });
    }
  }
  await page.emulateMedia({ colorScheme: 'light' });
  await page.setViewportSize(prima);
}

test('due esercizi: prima scelta, errore senza motivo, spiegazione, fine; ripassi invariati', async ({ page }, info) => {
  const errori = ascolta(page);
  await semina(page, [esercizio(CXF7), esercizio(CXE5, '2026-01-02T10:00:00.000Z')]);
  await vai(page, '#/oggi');
  const riga = page.getByTestId('oggi-errori');
  await expect(riga).toContainText('I tuoi errori');
  await expect(riga).toContainText('2 da rivedere');
  await senzaScorrimento(page);
  if (info.project.name === 'pc') await foto(page, 'oggi');
  await riga.click();

  await expect(maestro(page)).toContainText('Trova una mossa migliore');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('1 di 2');
  await expect(page.getByRole('link', { name: /Avversario 1020/ })).toHaveAttribute('href', `#/analisi/${encodeURIComponent(ID)}`);
  await expect(page.getByTestId('errori-avanti')).toHaveCount(0);
  await entroIlTetto(page, 10);
  await tocchiGrandi(page);
  await senzaScorrimento(page);
  if (info.project.name === 'pc') await foto(page, 'domanda');
  const inizio = await tavola(page);

  // Prima scelta del motore: giusta subito.
  await muovi(page, 'c4f7');
  await expect(schermata(page)).toHaveAttribute('data-stato', 'giusta', { timeout: 2000 });
  await expect(page.getByTestId('errori-esito')).toContainText('Giusta');
  await expect(page.getByTestId('errori-esito')).toContainText('In partita:');
  await expect(maestro(page)).toContainText('perdi materiale'); // la frase breve; la torre è in «Di più»
  expect(await tavola(page)).toEqual(inizio);
  if (info.project.name === 'pc') await foto(page, 'giusta');
  await page.getByTestId('errori-avanti').press('Enter');

  // La mossa della partita è sbagliata; senza un motivo certo il maestro dice solo quale era più forte.
  await expect(page.getByRole('heading', { level: 1 })).toContainText('2 di 2');
  await expect(page.locator('#titolo-pagina')).toBeFocused();
  await muovi(page, 'f3e5');
  await expect(schermata(page)).toHaveAttribute('data-stato', 'sbagliata');
  await expect(maestro(page)).toContainText('Per il motore era più forte');
  await expect(maestro(page)).not.toContainText('non disponibile');
  if (info.project.name === 'pc') await foto(page, 'sbagliata');
  const diPiu = page.getByRole('button', { name: 'Di più' });
  await diPiu.click();
  const foglio = page.getByRole('dialog');
  await expect(foglio).toContainText('La mossa più forte:');
  await expect(foglio).toContainText('Non ho un motivo sicuro da spiegarti.');
  if (info.project.name === 'pc') await foto(page, 'di-piu');
  await page.keyboard.press('Escape');
  await expect(foglio).toHaveCount(0);
  await expect(diPiu).toBeFocused();
  // Si può riprovare: il voto resta quello della prima risposta.
  await page.waitForTimeout(400);
  await muovi(page, 'f3d4');
  await expect(schermata(page)).toHaveAttribute('data-stato', 'giusta');
  await page.getByTestId('errori-avanti').click();
  await expect(page.getByTestId('errori-fine')).toContainText('Per oggi hai finito.');
  await tocchiGrandi(page);
  if (info.project.name === 'pc') await foto(page, 'finito');

  const risposte = await leggi<{ result: string; kind: string }>(page, 'answers');
  expect(risposte.map((r) => `${r.kind} ${r.result}`).sort()).toEqual(['errori giusta', 'errori sbagliata']);
  const salvati = await leggi<{ playedUci: string; reps: number; due: string }>(page, 'mistakes');
  expect(salvati.map((m) => m.reps)).toEqual([1, 1]);
  expect(salvati.every((m) => m.due > '2026-12-01')).toBe(true);
  expect(await leggi(page, 'cards')).toEqual([]);
  expect(await leggi(page, 'reviews')).toEqual([]);
  // La giornata di studio conta queste risposte e la voce in Oggi sparisce.
  await page.getByRole('link', { name: 'Torna a Oggi' }).click();
  await expect(page.getByTestId('oggi-piano')).toBeVisible();
  await expect(page.getByTestId('oggi-errori')).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('un’altra mossa buona è accettata dal motore; togliere un esercizio; vuoto', async ({ page }) => {
  test.setTimeout(120_000);
  const errori = ascolta(page);
  await semina(page, [esercizio(CXE5), esercizio(CXF7, '2026-01-02T10:00:00.000Z')]);
  await vai(page, '#/errori-miei');
  await muovi(page, 'e1g1'); // arrocco: buona, ma non la prima scelta
  await expect(schermata(page)).toHaveAttribute('data-stato', 'alternativa', { timeout: 60_000 });
  await expect(page.getByTestId('errori-esito')).toContainText('Va bene anche questa');
  await page.getByTestId('errori-avanti').click();

  await page.getByTestId('errori-togli').click();
  await expect(page.getByText('Togliere questo esercizio?')).toBeVisible();
  await tocchiGrandi(page);
  await page.getByRole('button', { name: 'Annulla' }).click();
  await page.getByTestId('errori-togli').click();
  await page.getByTestId('errori-conferma').click();
  await expect(page.getByTestId('errori-fine')).toBeVisible();
  expect(await leggi(page, 'mistakes')).toHaveLength(1);
  expect(await leggi(page, 'answers')).toHaveLength(1);
  expect(errori).toEqual([]);
});

test('senza esercizi: vuoto, con la strada per le partite', async ({ page }, info) => {
  const errori = ascolta(page);
  await page.goto(`${BASE}#/errori-miei`);
  await expect(page.getByTestId('errori-fine')).toContainText('Nessun esercizio. Analizza una partita.');
  if (info.project.name === 'pc') await foto(page, 'vuoto');
  await page.getByRole('link', { name: 'Partite', exact: true }).last().click();
  await expect(page).toHaveURL(/#\/partite$/);
  expect(errori).toEqual([]);
});

test('al massimo cinque al giorno', async ({ page }) => {
  await semina(page, tanti());
  await vai(page, '#/errori-miei');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('1 di 5');
});

test('il motore non c’è: «Non riesco a giudicarla», senza voto', async ({ page }) => {
  await page.addInitScript(() => {
    window.Worker = class { constructor() { throw new Error('motore assente'); } } as unknown as typeof Worker;
  });
  await semina(page, [esercizio(CXE5)]);
  await vai(page, '#/errori-miei');
  await muovi(page, 'e1g1');
  await expect(maestro(page)).toContainText('Non riesco a giudicarla.', { timeout: 30_000 });
  await expect(maestro(page)).toContainText('Il motore non risponde.');
  await expect(page.getByTestId('errori-avanti')).toBeVisible();
  expect(await leggi(page, 'answers')).toEqual([]);
  // La prima scelta si giudica anche senza motore.
  await page.waitForTimeout(400);
  await muovi(page, 'f3d4');
  await expect(schermata(page)).toHaveAttribute('data-stato', 'giusta');
});

test('salvataggio fallito: si dice, e si va avanti', async ({ page }) => {
  await semina(page, [esercizio(CXE5)]);
  await page.addInitScript(() => {
    const vero = IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.add = function (this: IDBObjectStore, ...a: Parameters<typeof vero>) {
      if (this.name === 'answers') throw new DOMException('spazio finito', 'QuotaExceededError');
      return vero.apply(this, a);
    };
  });
  await page.reload();
  await vai(page, '#/errori-miei');
  await muovi(page, 'f3d4');
  await expect(page.getByRole('alert')).toHaveText('Non riesco a salvare questo risultato.');
  await expect(page.getByTestId('errori-avanti')).toBeVisible();
});

test('uscire mentre il motore controlla: nessun voto, nessun errore', async ({ page }) => {
  const errori = ascolta(page);
  await semina(page, [esercizio(CXE5)]);
  await vai(page, '#/errori-miei');
  await muovi(page, 'e1g1');
  await expect(schermata(page)).toHaveAttribute('data-stato', 'controllo');
  await page.getByRole('link', { name: 'Esci' }).click();
  await expect(schermata(page)).toHaveCount(0);
  await vai(page, '#/oggi');
  await expect(page.getByTestId('oggi-errori')).toContainText('1 da rivedere');
  await page.waitForTimeout(1500);
  expect(await leggi(page, 'answers')).toEqual([]);
  expect(errori).toEqual([]);
});

test('360x640, testo al 200%, tema scuro', async ({ page }) => {
  const errori = ascolta(page);
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await semina(page, [esercizio(CXF7)]);
  await page.setViewportSize({ width: 360, height: 640 });
  await vai(page, '#/errori-miei');
  await muovi(page, 'e5f7');
  await expect(page.getByTestId('errori-avanti')).toBeVisible();
  await senzaScorrimento(page);
  expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(0);
  await tocchiGrandi(page);
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.waitForTimeout(400);
  await senzaScorrimento(page);
  await nonCoperto(page, '.err-maestro', '.err-fila');
  if (FOTO) await page.screenshot({ path: `${FOTO}/errori-200-${test.info().project.name}.png`, fullPage: true });
  expect(errori).toEqual([]);
});

/** La fila non sta sopra il blocco del maestro. */
async function nonCoperto(page: Page, sopra: string, fila: string) {
  const a = (await page.locator(sopra).boundingBox())!;
  const b = (await page.locator(fila).boundingBox())!;
  expect(b.y).toBeGreaterThanOrEqual(a.y + a.height - 1);
}

test('Analisi: errore senza motivo; a 360x640 non scorre, al 200% il maestro resta libero', async ({ page }, info) => {
  const errori = ascolta(page);
  const positions = PARTITA.map((_, ply) => ({ ply, pass: 2, eval: ply === 6 ? CXE5.before : ply === 7 ? CXE5.after : { depth: 18, src: 'sf-lite', multipv: 1, pvs: [{ cp: ply < 6 ? 107 : -67, moves: [PARTITA[ply]!] }] } }));
  await semina(page, [], positions);
  await vai(page, `#/analisi/${encodeURIComponent(ID)}`);
  const ana = page.getByTestId('analisi');
  await expect(ana).toHaveAttribute('data-ply', '7');
  const blocco = page.getByTestId('ana-maestro');
  await expect(blocco).toContainText('Per il motore era più forte');
  await expect(blocco).not.toContainText('non disponibile');
  await page.getByRole('button', { name: 'Di più' }).click();
  await expect(page.locator('.spiega-testo')).toContainText('La mossa più forte:');
  await expect(page.locator('.spiega-testo')).toContainText('Non ho un motivo sicuro da spiegarti.');
  await page.keyboard.press('Escape');

  await page.setViewportSize({ width: 360, height: 640 });
  await page.waitForTimeout(300);
  await senzaScorrimento(page);
  await nonCoperto(page, '.ana-maestro', '.ana-fila');
  const fila = (await page.locator('.ana-fila').boundingBox())!;
  expect(fila.y + fila.height).toBeLessThanOrEqual(641);
  // Il maestro sta tutto sopra la fila, «Di più» compreso, e la scacchiera è larga come prima.
  const diPiu = (await page.getByRole('button', { name: 'Di più' }).boundingBox())!;
  expect(diPiu.y + diPiu.height).toBeLessThanOrEqual(fila.y + 1);
  expect((await page.locator('.ana-posto .scacchiera-tavola').boundingBox())!.width).toBeGreaterThanOrEqual(320);
  if (info.project.name === 'pc' && FOTO) await page.screenshot({ path: `${FOTO}/analisi-360x640.png` });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.waitForTimeout(400);
  await senzaScorrimento(page);
  await nonCoperto(page, '.ana-maestro', '.ana-fila');
  if (info.project.name === 'pc' && FOTO) await page.screenshot({ path: `${FOTO}/analisi-200.png` });
  expect(errori).toEqual([]);
});

test('senza rete gli esercizi si aprono', async ({ page, context }, info) => {
  test.skip(info.project.name !== 'telefono');
  const errori = ascolta(page);
  await semina(page, [esercizio(CXE5)]);
  await vai(page, '#/errori-miei');
  await expect(schermata(page)).toBeVisible();
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 30_000 }).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await muovi(page, 'f3d4');
  await expect(schermata(page)).toHaveAttribute('data-stato', 'giusta');
  await context.setOffline(false);
  expect(errori).toEqual([]);
});

test('esercizi rovinati non si mostrano; «Annulla» tiene il fuoco; la lista si rilegge il giorno dopo', async ({ page }) => {
  const errori = ascolta(page);
  const rotto = esercizio({ ...CXF7, before: { ...CXF7.before, pvs: [{ cp: 0, moves: [] }] } });
  await semina(page, [rotto, esercizio(CXE5)]);
  await vai(page, '#/errori-miei');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('1 di 1');
  await page.getByTestId('errori-togli').press('Enter');
  await page.getByRole('button', { name: 'Annulla' }).press('Enter');
  await expect(page.getByTestId('errori-togli')).toBeFocused();
  await muovi(page, 'f3d4');
  await expect(schermata(page)).toHaveAttribute('data-stato', 'giusta');
  await page.getByTestId('errori-avanti').click();
  await expect(page.getByTestId('errori-fine')).toBeVisible();

  // Un esercizio nuovo, e l'app torna in primo piano il giorno dopo.
  await page.evaluate((e) => new Promise<void>((ok) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const t = a.result.transaction('mistakes', 'readwrite');
      t.objectStore('mistakes').put(e);
      t.oncomplete = () => { a.result.close(); ok(); };
    };
  }), esercizio({ ...CXE5, ply: 0, playedUci: 'e2e4', before: ev(30, 'd2d4') }));
  await page.clock.setSystemTime(Date.now() + 26 * 3_600_000);
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(page.getByRole('heading', { level: 1 })).toContainText('1 di 1');
  await expect(schermata(page)).toHaveAttribute('data-stato', 'gioco');
  expect(errori).toEqual([]);
});
