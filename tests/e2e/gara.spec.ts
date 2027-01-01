// «Fino all'errore» e «A tempo» (H32). Le mosse giuste vengono dall'albero pubblicato; quelle sbagliate sono scelte con lo
// stesso giudizio dell'app sui dati pubblicati, così «sbagliata» è provata.
import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { giudicaConDati } from '../../src/core/srs/giudizio';
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const APERTURA = 'w-italian-game';
const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;

interface Valutazioni { eval?: never }
let dati: { mosse: Map<string, string>; pos: Map<string, Valutazioni>; conf: Map<string, Record<string, never>> } | null = null;
const chiave = (fen: string): string => fen.split(' ').slice(0, 4).join(' ');
function carica() {
  if (dati) return dati;
  const { tree: albero } = leggi<{ tree: { nodes: { key: string; my?: { uci: string } }[] } }>(`rep/${APERTURA}.json.gz`);
  dati = {
    mosse: new Map(albero.nodes.flatMap((n) => (n.my ? [[n.key, n.my.uci] as const] : []))),
    pos: new Map(readdirSync('public/data/pos').flatMap((f) => leggi<{ records: { key: string }[] }>(`pos/${f}`).records.map((r) => [r.key, r as never] as const))),
    conf: new Map(readdirSync('public/data/conf').flatMap((f) => leggi<{ sets: { key: string; byMove: never }[] }>(`conf/${f}`).sets.map((s) => [s.key, s.byMove] as const))),
  };
  return dati;
}

/** La mossa di repertorio nella posizione mostrata (le chiavi dei dati tengono la presa al varco solo se possibile). */
function attesa(fen: string): string {
  const { mosse } = carica();
  const u = mosse.get(chiave(fen)) ?? mosse.get(`${fen.split(' ').slice(0, 3).join(' ')} -`);
  if (!u) throw new Error(`posizione non nell'albero: ${fen}`);
  return u;
}
/** Una mossa che l'app giudica con certezza `sbagliata`. */
function sbagliata(fen: string): string | undefined {
  const d = carica();
  const key = chiave(fen);
  for (const m of new Chess(fen).moves({ verbose: true })) {
    if (m.promotion) continue;
    const uci = `${m.from}${m.to}`;
    const dopo = chiave(m.after);
    const giudizio = giudicaConDati({
      fen, uci, attesa: attesa(fen), colore: 'w', sogliaCp: 50, eval: (d.pos.get(key) as { eval?: never } | undefined)?.eval,
      dopo: [d.conf.get(key)?.[uci] as never, (d.pos.get(dopo) as { eval?: never } | undefined)?.eval],
    });
    if (giudizio === 'sbagliata') return uci;
  }
  return undefined;
}

test.beforeEach(async ({ page }) => {
  await saltaPrimoAvvio(page);
  await page.addInitScript((id) => {
    if (!localStorage.getItem('scacchi-aperture:gara')) localStorage.setItem('scacchi-aperture:gara', JSON.stringify({ aperture: [id], cosa: 'aperture', minuti: 3 }));
  }, APERTURA);
});

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
async function inizia(page: Page, regola: 'errore' | 'tempo' = 'errore'): Promise<void> {
  await page.goto(`${BASE}#/gara/${regola}`);
  await page.getByTestId('gara-inizia').click();
  await pronta(page);
}
async function pronta(page: Page): Promise<string> {
  await expect(page.getByTestId('gara')).toHaveAttribute('data-fase', 'domanda');
  await expect(page.locator('.gara .scacchiera-tavola piece').first()).toBeVisible();
  await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
  return (await page.getByTestId('scacchiera').getAttribute('data-fen'))!;
}
async function scrivi(page: Page, uci: string): Promise<void> {
  const campo = page.getByTestId('campo-mosse');
  if (!(await campo.isVisible())) await page.keyboard.press('/');
  const dentro = campo.getByRole('textbox');
  await dentro.fill(uci);
  await dentro.press('Enter');
}
async function giusta(page: Page): Promise<void> {
  const fen = await pronta(page);
  await scrivi(page, attesa(fen));
  await expect(page.getByTestId('gara')).toHaveAttribute('data-fase', 'esito');
  await pronta(page);
}
async function sbaglia(page: Page): Promise<void> {
  let fen = await pronta(page);
  // Se qui nessuna mossa è provata come errore, si risponde bene e si passa oltre.
  for (let i = 0; i < 8 && !sbagliata(fen); i++) {
    await giusta(page);
    fen = await pronta(page);
  }
  await scrivi(page, sbagliata(fen)!);
}
const misure = (page: Page) => page.evaluate(() => ({ lato: document.documentElement.scrollWidth - window.innerWidth, giu: document.documentElement.scrollHeight - window.innerHeight }));
const tavola = async (page: Page) => (await page.locator('.gara .scacchiera-tavola').boundingBox())!;
const parole = (page: Page) => page.evaluate(() => {
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest('.solo-lettori, .scacchiera-radice, svg, .frase-testo') || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});
async function entro(page: Page, tetto: number): Promise<void> {
  const p = await parole(page);
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(tetto);
}
interface Run { game: string; cat: string; score: number; end: string }
const runs = (page: Page) => page.evaluate(() => new Promise<Run[]>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const g = r.result.transaction('runs').objectStore('runs').getAll();
    g.onsuccess = () => { r.result.close(); ok(g.result as Run[]); };
  };
}));
const nascondi = (page: Page) => page.evaluate(() => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
  document.dispatchEvent(new Event('visibilitychange'));
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
  document.dispatchEvent(new Event('visibilitychange'));
});

test.describe('gara', () => {
  test('fino all’errore: nessun aiuto, scacchiera ferma, errore spiegato, record, «Ancora»', async ({ page }, info) => {
    test.setTimeout(60_000);
    const errori = ascolta(page);
    await page.goto(`${BASE}#/gara/errore`);
    await expect(page.getByTestId(`gara-ap-${APERTURA}`)).toHaveAttribute('aria-checked', 'true');
    await info.attach('scelta', { body: await page.screenshot({ path: info.outputPath('scelta.png') }) });
    await page.getByTestId('gara-inizia').click();
    await pronta(page);
    await expect(page.locator('nav.nav-inferiore, nav.nav-laterale')).toHaveCount(0);
    await expect(page.locator('.maestro-volto')).toHaveCount(0);
    await entro(page, 10);
    const prima = await tavola(page);
    await giusta(page);
    await expect(page.getByTestId('gara-fila')).toHaveText('1 di fila');
    expect(await tavola(page)).toEqual(prima);
    await info.attach('gioco', { body: await page.screenshot({ path: info.outputPath('gioco.png') }) });
    await sbaglia(page);
    await expect(page.getByTestId('gara')).toHaveAttribute('data-fase', 'finita');
    await expect(page.getByTestId('gara-timbro')).toContainText('Finita');
    await expect(page.locator('.frase-testo')).not.toHaveText(/Carico/);
    await expect(page.locator('.gara .scacchiera-tavola piece').first()).toBeVisible();
    expect(await tavola(page)).toEqual(prima);
    await info.attach('fine', { body: await page.screenshot({ path: info.outputPath('fine.png') }) });
    await entro(page, 12);
    const salvate = await runs(page);
    expect(salvate).toHaveLength(1);
    expect(salvate[0]).toMatchObject({ game: 'errore', end: 'errore' });
    const punti = salvate[0]!.score;
    const linea = page.getByTestId('gara-linea');
    if (await linea.count()) await linea.click();
    await page.getByTestId('gara-principale').click();
    await pronta(page);
    await expect(page.getByTestId('gara-record')).toHaveText(`${punti} record`);
    expect(errori).toEqual([]);
  });

  test('360×640: niente scorrimento durante la gara e alla fine; tema scuro', async ({ page }, info) => {
    test.skip(info.project.name !== 'telefono-piccolo');
    const errori = ascolta(page);
    await page.setViewportSize({ width: 360, height: 640 });
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await inizia(page);
    expect(await misure(page)).toEqual({ lato: 0, giu: 0 });
    await info.attach('scuro', { body: await page.screenshot({ path: info.outputPath('gioco-640.png') }) });
    await sbaglia(page);
    await expect(page.getByTestId('gara')).toHaveAttribute('data-fase', 'finita');
    await expect(page.locator('.frase-testo')).not.toHaveText(/Carico/);
    expect(await misure(page)).toEqual({ lato: 0, giu: 0 });
    await info.attach('fine', { body: await page.screenshot({ path: info.outputPath('fine-640.png') }) });
    expect(errori).toEqual([]);
  });

  test('app nascosta = pausa con la posizione coperta; «Riprendi» riparte', async ({ page }) => {
    const errori = ascolta(page);
    await inizia(page);
    await nascondi(page);
    await expect(page.getByTestId('gara-pausa')).toBeVisible();
    await expect(page.locator('.gara-scacchiera')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Riprendi' })).toBeFocused();
    await page.keyboard.press('Enter');
    await pronta(page);
    await giusta(page);
    expect(errori).toEqual([]);
  });

  test('a tempo: orologio che non parla, P pausa, «Finisci», numero e «Fatto»', async ({ page }, info) => {
    const errori = ascolta(page);
    await inizia(page, 'tempo');
    const ora = page.getByTestId('gara-orologio');
    await expect(ora).toHaveAttribute('role', 'timer');
    await expect(ora).toHaveText(/^[23]:\d\d$/);
    await giusta(page);
    await sbaglia(page);
    await expect(page.getByTestId('gara-timbro')).toContainText('Sbagliata');
    await pronta(page);
    await page.keyboard.press('p');
    await expect(page.getByTestId('gara-pausa')).toBeVisible();
    const fermo = await ora.textContent();
    await page.waitForTimeout(1200);
    await expect(ora).toHaveText(fermo!);
    await page.getByRole('button', { name: 'Finisci' }).click();
    await expect(page.getByTestId('gara-punti')).toContainText('giuste su');
    await expect(page.getByTestId('gara-rivedi')).toHaveCount(1);
    await info.attach('fine-tempo', { body: await page.screenshot({ path: info.outputPath('fine-tempo.png') }) });
    await page.getByTestId('gara-rivedi').click();
    await expect(page.locator('.frase-testo')).not.toHaveText(/Carico/);
    await page.getByRole('button', { name: 'Indietro' }).click();
    await page.getByRole('button', { name: 'Fatto' }).click();
    await expect(page.getByTestId('gara-inizia')).toBeVisible();
    expect((await runs(page))[0]).toMatchObject({ game: 'tempo', end: 'chiusa' });
    expect(errori).toEqual([]);
  });

  test('a tempo: puzzle si gioca; senza posizioni studiate si spiega il motivo', async ({ page }, info) => {
    const errori = ascolta(page);
    await page.goto(`${BASE}#/gara/tempo`);
    await page.getByRole('radio', { name: 'Le mie posizioni' }).click();
    await expect(page.getByText('Servono almeno 5 posizioni studiate.')).toBeVisible();
    await expect(page.getByTestId('gara-inizia')).toHaveAttribute('aria-disabled', 'true');
    await page.getByRole('radio', { name: 'Aperture' }).click();
    // Parole (DESIGN_V3 4.14): al massimo 15, nomi delle aperture esclusi.
    const scelta = (await parole(page)).join(' ');
    const nomi = (await page.locator('.gara-nomi').allInnerTexts()).join(' ').split(/\s+/).filter((p) => /\p{L}/u.test(p));
    expect((await parole(page)).length - nomi.length, scelta).toBeLessThanOrEqual(15);
    await info.attach('scelta-tempo', { body: await page.screenshot({ path: info.outputPath('scelta-tempo.png') }) });
    await page.getByRole('radio', { name: 'Puzzle' }).click();
    await page.getByTestId('gara-inizia').click();
    await pronta(page);
    expect(errori).toEqual([]);
  });

  test('«Esci» e ricarica a metà: i punti restano nel record', async ({ page }) => {
    const errori = ascolta(page);
    await inizia(page);
    await giusta(page);
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('gara-record')).toHaveText('1 record');
    await page.getByTestId('gara-inizia').click();
    await giusta(page);
    await giusta(page);
    await page.reload();
    await expect(page.getByTestId('gara-record')).toHaveText('2 record');
    // La serie interrotta dalla ricarica non sparisce in silenzio.
    await expect(page.getByTestId('gara-interrotta')).toHaveText('La partita di prima si è interrotta. Punteggio salvato: 2 su 2.');
    expect((await runs(page)).map((r) => r.score).sort()).toEqual([1, 2]);
    expect(errori).toEqual([]);
  });

  test('due schede: la gara in corso nell’altra non si salva a metà', async ({ page, context }) => {
    await inizia(page);
    await giusta(page);
    const altra = await context.newPage();
    await altra.goto(`${BASE}#/palestra`);
    await expect(altra.getByTestId('pal-errore')).toBeVisible();
    expect(await runs(altra)).toEqual([]);
    await page.close();
    await altra.reload();
    await expect(altra.getByRole('link', { name: 'Fino all’errore, record 1' })).toBeVisible();
  });

  test('salvataggio fallito: lo si dice anche a gara finita', async ({ page }) => {
    await page.addInitScript(() => {
      const vero = IDBObjectStore.prototype.add;
      IDBObjectStore.prototype.add = function (this: IDBObjectStore, ...a: Parameters<typeof vero>) {
        if (this.name === 'runs') throw new DOMException('piena', 'QuotaExceededError');
        return vero.apply(this, a);
      };
    });
    await inizia(page);
    await sbaglia(page);
    await expect(page.getByTestId('gara')).toHaveAttribute('data-fase', 'finita');
    await expect(page.getByTestId('gara-avviso')).toBeVisible();
  });

  test('senza rete dopo il primo caricamento', async ({ page, context }, info) => {
    test.skip(info.project.name !== 'telefono');
    const errori = ascolta(page);
    await page.goto(`${BASE}#/palestra`);
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await inizia(page);
    await giusta(page);
    await page.getByRole('button', { name: 'Esci' }).click();
    await context.setOffline(true);
    await page.getByTestId('gara-inizia').click();
    await giusta(page);
    await sbaglia(page);
    await expect(page.getByTestId('gara')).toHaveAttribute('data-fase', 'finita');
    expect(errori.filter((e) => !/ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(e))).toEqual([]);
  });

  test('testo al 200%: niente scorrimento di lato, comandi da 44 px', async ({ page }) => {
    await inizia(page, 'tempo');
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    expect((await misure(page)).lato).toBeLessThanOrEqual(0);
    for (const nome of ['Esci', 'Pausa']) expect((await page.getByRole('button', { name: nome }).boundingBox())!.height).toBeGreaterThanOrEqual(44);
  });
});
