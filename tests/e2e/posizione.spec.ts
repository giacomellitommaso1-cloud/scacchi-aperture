import { readdirSync, readFileSync } from 'node:fs';
import { parlaATu } from '../../src/ui/seconda-persona';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
interface Apertura { id: string; name: string; nameIt?: string; family: string; key: string; uci: string[] }
interface Record_ { key: string; stats?: Record<string, { games: number; moves: { uci: string; games: number }[] }>; eval?: { pvs: { moves: string[] }[] }; explanations?: Record<string, unknown> }
// I dati si rigenerano: tutto ciò che il test si aspetta si ricava dagli stessi file che l'app legge.
const leggi = <T>(file: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${file}`)).toString()) as T;
const APERTURE = leggi<{ openings: Apertura[] }>('openings.json.gz').openings;
const PUBBLICATI = new Set((JSON.parse(readFileSync('public/data/manifest.json', 'utf8')) as { files: { path: string }[] }).files.map((f) => f.path));
const RECORD = new Map<string, Record_>();
const FILE = new Map<string, string>(); // chiave -> file di `pos/` che la contiene
for (const f of readdirSync('public/data/pos')) {
  for (const r of leggi<{ records: Record_[] }>(`pos/${f}`).records) {
    RECORD.set(r.key, r);
    FILE.set(r.key, f);
  }
}

const chiave = (uci: string[]) => {
  const g = new Chess();
  for (const m of uci) g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
  return g.fen().split(' ').slice(0, 4).join(' ');
};
const qui = (a: Apertura) => RECORD.get(a.key);
const prima = (a: Apertura) => RECORD.get(chiave(a.uci.slice(0, -1)));
/** Apertura con tutto: mosse della fascia, valutazione, spiegazione dell'ultima mossa e più linee prima di lei. */
const PIENA = APERTURE.find((a) => (qui(a)?.stats?.['2']?.moves.length ?? 0) >= 2 && qui(a)!.eval && (prima(a)?.explanations?.[a.uci.at(-1)!] as { type?: string } | undefined)?.type === 'mossa' && prima(a)!.eval!.pvs.length >= 2)!;
// I dati si stanno completando: «nessun dato» non si cerca nei file, si simula togliendo due posizioni mentre l'app li legge.
const PIANI = new Set(leggi<{ plans: { key: string }[] }>('piani.json.gz').plans.map((p) => p.key));
const estranee = new Set([PIENA.key, chiave(PIENA.uci.slice(0, -1))]);
const VUOTA = APERTURE.find((a) => a.uci.length >= 4 && !PIANI.has(a.key)
  && !estranee.has(a.key) && !estranee.has(chiave(a.uci.slice(0, -1))))!;
const TOLTE = new Set([VUOTA.key, chiave(VUOTA.uci.slice(0, -1))]);
async function togliDati(page: Page) {
  await page.route('**/data/pos/*.json.gz', async (route) => {
    const file = leggi<{ records: Record_[] }>(`pos/${route.request().url().split('/pos/')[1]!.split('?')[0]}`);
    await route.fulfill({ json: { ...file, records: file.records.filter((r) => !TOLTE.has(r.key)) } });
  });
}
/** La regola dei nomi (V2-034): senza nome italiano della variante, famiglia italiana e variante originale. */
function nome(a: { name: string; nameIt?: string; family: string }): string {
  const famiglia = APERTURE.find((b) => b.nameIt && b.name === b.family && b.family === a.family)?.nameIt;
  return a.nameIt ?? (famiglia ? `${famiglia}: ${a.name.slice(a.family.length).replace(/^[:,]\s*/, '')}` : a.name);
}
const indirizzo = (a: Apertura) => `${BASE}#/esplora/${a.id}/posizione`;

test.use({ serviceWorkers: 'block' });
// I conteggi attesi qui sotto sono quelli di un solo gruppo di rating: il filtro «Partite di» parte da lì (se non è già scelto).
test.beforeEach(async ({ page }) => {
  await saltaPrimoAvvio(page);
  await page.addInitScript(() => {
    if (localStorage.getItem('scacchi-aperture:partite-di') === null) localStorage.setItem('scacchi-aperture:partite-di', '2');
  });
});

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const senzaScorrimento = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
const scacchiera = (page: Page) => page.getByTestId('scacchiera');
const mosse = (page: Page) => page.locator('.pos-mossa');
/** La striscia mostra tutta la linea: quante mosse sono giocate lo dice `data-i`. */
const linea = (page: Page) => page.getByTestId('pos-linea');
/** Sotto i 1024 px le mosse stanno dietro «Mosse»; sul PC sono nella colonna. */
async function apriMosse(page: Page) {
  const bottone = page.getByTestId('pos-mosse');
  if ((await bottone.count()) > 0 && (await page.getByRole('dialog').count()) === 0) await bottone.click();
}
async function primaMossa(page: Page) {
  await apriMosse(page);
  await mosse(page).first().click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
}
async function chiudiMosse(page: Page) {
  if ((await page.getByRole('dialog').count()) === 0) return;
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
}
/** Il testo aperto da «Di più» (foglio, o colonna sul PC); con `fondo`, anche «Approfondisci». */
async function diPiu(page: Page, fondo = false) {
  const testo = page.locator('.spiega-testo');
  if ((await testo.count()) === 0) await page.getByRole('button', { name: 'Di più' }).click();
  await expect(testo).toBeVisible();
  const oltre = page.getByRole('button', { name: 'Approfondisci' });
  if (fondo && (await oltre.count()) > 0) await oltre.click();
  return testo;
}
async function apriPosizione(page: Page, a: Apertura) {
  await page.goto(indirizzo(a));
  // Cambiando solo l'indirizzo la schermata di prima resta finché non arriva la nuova: si aspetta il suo titolo.
  await expect(page.locator('#titolo-pagina')).toHaveText(nome(a));
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  await expect(page.locator('.scacchiera-radice[data-pronta="si"]')).toBeVisible();
}
/** Tocca (o clicca) una casa della scacchiera, con il bianco in basso. */
async function casa(page: Page, c: string) {
  const b = (await scacchiera(page).locator('cg-board').boundingBox())!;
  const lato = b.width / 8;
  const x = b.x + (c.charCodeAt(0) - 97 + 0.5) * lato;
  const y = b.y + (8 - Number(c[1]) + 0.5) * lato;
  if (test.info().project.use.hasTouch) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}

test('mosse della fascia, valutazione, tocco su una mossa, indietro, avanti, gira', async ({ page }) => {
  const errori = ascolta(page);
  await apriPosizione(page, PIENA);
  await expect(page.locator('#titolo-pagina')).toHaveText(nome(PIENA));
  // Nel foglio l'elenco è intero; nella colonna del PC le prime 6 e poi «Mostra altre».
  const quante = qui(PIENA)!.stats!['2']!.moves.length;
  await apriMosse(page);
  if (page.viewportSize()!.width >= 1024 && quante > 6) {
    await expect(mosse(page)).toHaveCount(6);
    await page.getByTestId('pos-altre').click();
  }
  await expect(mosse(page)).toHaveCount(quante);
  for (const testo of await mosse(page).locator('.pos-quota').allTextContents()) expect(testo).toMatch(/^(<1%|\d+%|Poche partite)$/);
  const box = (await mosse(page).first().boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(44);
  await senzaScorrimento(page);
  await chiudiMosse(page);
  await expect(page.locator('.barra-val')).toBeVisible();
  await expect(page.locator('.pos-numero')).toHaveText(/\d|M/);
  await expect(page.getByRole('button', { name: 'Di più' })).toBeVisible();
  // La scacchiera non cambia posto né misura scorrendo le mosse (posto nella pagina, non nella finestra).
  const posto = () => scacchiera(page).evaluate((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y + window.scrollY, r.width, r.height]; });
  const prima0 = await posto();

  const fen = await scacchiera(page).getAttribute('data-fen');
  const semimosse = PIENA.uci.length;
  await expect(linea(page)).toHaveAttribute('data-i', String(semimosse));
  await primaMossa(page);
  await expect(linea(page)).toHaveAttribute('data-i', String(semimosse + 1));
  await expect(scacchiera(page)).not.toHaveAttribute('data-fen', fen!);
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  await page.getByTestId('pos-indietro').click();
  await expect(scacchiera(page)).toHaveAttribute('data-fen', fen!);
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  expect(await posto()).toEqual(prima0);
  await page.getByTestId('pos-avanti').click();
  await expect(linea(page)).toHaveAttribute('data-i', String(semimosse + 1));
  await expect(page.getByTestId('pos-avanti')).toHaveAttribute('aria-disabled', 'true');
  await page.reload(); // il percorso sta nella cronologia
  await expect(linea(page)).toHaveAttribute('data-i', String(semimosse + 1));
  await page.getByTestId('pos-gira').click();
  await expect(page.getByTestId('pos-gira')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.scacchiera .cg-wrap')).toHaveClass(/orientation-black/);
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('«Partite di»: con «Tutti» le mosse di ogni rating insieme; la scelta si ricorda', async ({ page }) => {
  const errori = ascolta(page);
  await apriPosizione(page, PIENA);
  await apriMosse(page);
  await expect(page.getByTestId('filtro-partite')).toHaveValue('2');
  await page.getByTestId('filtro-partite').selectOption('tutti');
  const tutte = new Set(Object.values(qui(PIENA)!.stats!).flatMap((x) => x.moves.map((m) => m.uci))).size;
  if (page.viewportSize()!.width >= 1024 && tutte > 6) await page.getByTestId('pos-altre').click();
  await expect(mosse(page)).toHaveCount(tutte);
  await expect(page.getByText('Il punteggio può essere diverso da quello di altri siti.')).toBeVisible();
  await page.reload();
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  await apriMosse(page);
  await expect(page.getByTestId('filtro-partite')).toHaveValue('tutti');
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('una mossa giocata sulla scacchiera', async ({ page }) => {
  const errori = ascolta(page);
  await apriPosizione(page, PIENA);
  const uci = [...qui(PIENA)!.stats!['2']!.moves].sort((a, b) => b.games - a.games)[0]!.uci;
  await casa(page, uci.slice(0, 2));
  await casa(page, uci.slice(2, 4));
  await expect(linea(page)).toHaveAttribute('data-i', String(PIENA.uci.length + 1));
  expect(errori).toEqual([]);
});

test('frecce e F da tastiera', async ({ page }) => {
  await apriPosizione(page, PIENA);
  await page.keyboard.press('ArrowLeft');
  await expect(linea(page)).toHaveAttribute('data-i', String(PIENA.uci.length - 1));
  await page.keyboard.press('ArrowRight');
  await expect(linea(page)).toHaveAttribute('data-i', String(PIENA.uci.length));
  await page.keyboard.press('f');
  await expect(page.getByTestId('pos-gira')).toHaveAttribute('aria-pressed', 'true');
});

test('«Approfondisci»: alternative e linee concrete dai dati, la linea si anima e si ripristina', async ({ page }) => {
  const errori = ascolta(page);
  await apriPosizione(page, PIENA);
  const fen = await scacchiera(page).getAttribute('data-fen');
  const testo = await diPiu(page, true);
  await expect(testo.getByRole('heading', { name: 'Alternative' })).toBeVisible();
  await expect(testo.getByRole('heading', { name: 'Linee concrete' })).toBeVisible();
  const bordo = (await testo.boundingBox())!;
  for (const chip of await testo.locator('.chip-linea .chip-corpo').all()) {
    const b = (await chip.boundingBox())!;
    expect(b.x + b.width).toBeLessThanOrEqual(bordo.x + bordo.width);
  }
  await testo.locator('.approf .chip-linea').last().click();
  await expect(scacchiera(page)).not.toHaveAttribute('data-fen', fen!);
  await page.getByTestId('pos-ripristina').click();
  await expect(scacchiera(page)).toHaveAttribute('data-fen', fen!);
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('anteprima: avviso e «Ripristina» accanto alla scacchiera, «Indietro» esce prima da lì', async ({ page }) => {
  const errori = ascolta(page);
  await apriPosizione(page, PIENA);
  const fen = await scacchiera(page).getAttribute('data-fen');
  const n = PIENA.uci.length;
  const apriAnteprima = async () => {
    await (await diPiu(page, true)).locator('.approf .chip-linea').last().click();
    await expect(page.getByTestId('pos-in-anteprima')).toBeVisible();
    await expect(scacchiera(page)).not.toHaveAttribute('data-fen', fen!);
  };
  const chiusa = async () => {
    await expect(page.getByTestId('pos-ripristina')).toHaveCount(0);
    await expect(scacchiera(page)).toHaveAttribute('data-fen', fen!);
    await expect(linea(page)).toHaveAttribute('data-i', String(n));
  };
  await apriAnteprima();
  // Visibile senza scorrere, sopra l'eventuale barra in basso.
  const b = (await page.getByTestId('pos-ripristina').boundingBox())!;
  const barra = page.locator('nav.nav-inferiore');
  const fondo = (await barra.isVisible()) ? (await barra.boundingBox())!.y : page.viewportSize()!.height;
  expect(b.y).toBeGreaterThanOrEqual(0);
  expect(b.y + b.height).toBeLessThanOrEqual(fondo);
  await senzaScorrimento(page);
  // Il testo sta dentro i suoi pulsanti.
  expect(await page.locator('.pos-controlli .pulsante').evaluateAll((l) => l.every((e) => e.scrollWidth <= e.clientWidth))).toBe(true);
  if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-041/${test.info().project.name}-anteprima.png` });
  await page.getByTestId('pos-ripristina').click();
  await chiusa();
  await apriAnteprima();
  await page.getByTestId('pos-indietro').click();
  await chiusa();
  await apriAnteprima();
  await page.goBack(); // tasto Indietro di Android
  await chiusa();
  await expect(page).toHaveURL(/posizione$/);
  await page.reload();
  await expect(linea(page)).toHaveAttribute('data-i', String(n));
  // Una mossa scelta durante l'anteprima: il percorso nuovo resta nella cronologia.
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  await apriAnteprima();
  // Sul PC le mosse sono accanto; sul telefono si gioca sulla scacchiera dopo essere usciti dall'anteprima.
  if (page.viewportSize()!.width < 1024) await page.getByTestId('pos-ripristina').click();
  await primaMossa(page);
  await expect(linea(page)).toHaveAttribute('data-i', String(n + 1));
  await page.reload();
  await expect(linea(page)).toHaveAttribute('data-i', String(n + 1));
  expect(errori).toEqual([]);
});

test('posizione senza dati: «Analisi non disponibile», niente riempitivi, si può continuare', async ({ page }) => {
  const errori = ascolta(page);
  await togliDati(page);
  await apriPosizione(page, VUOTA);
  await expect(page.getByText(/^Analisi non disponibile per questa posizione\./)).toBeVisible();
  await expect(mosse(page)).toHaveCount(0);
  await expect(page.getByTestId('pos-mosse')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Di più' })).toHaveCount(0);
  await expect(page.locator('.barra-val')).toHaveCount(0);
  await expect(page.locator('.pos-numero')).toHaveText('');
  await senzaScorrimento(page);
  await page.getByTestId('pos-indietro').click();
  await expect(linea(page)).toHaveAttribute('data-i', String(VUOTA.uci.length - 1));
  expect(errori).toEqual([]);
});

test('errore di rete: la scacchiera resta, «Riprova» ricarica', async ({ page }) => {
  await page.route('**/data/pos/**', (r) => r.abort());
  await page.goto(indirizzo(PIENA));
  await expect(page.getByRole('alert')).toContainText('Dati non ancora scaricati');
  await expect(scacchiera(page)).toBeVisible();
  const riprova = page.getByRole('button', { name: 'Riprova' });
  const barra = page.locator('nav.nav-inferiore');
  if (await barra.isVisible()) {
    const b = (await riprova.boundingBox())!;
    expect(b.y + b.height).toBeLessThanOrEqual((await barra.boundingBox())!.y);
  }
  if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-041/${test.info().project.name}-rete.png` });
  await page.unroute('**/data/pos/**');
  await riprova.click();
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  await apriMosse(page);
  await expect(mosse(page).first()).toBeVisible();
});

test('valutazioni delle mosse non lette: avviso e «Riprova», non «n/d»', async ({ page }) => {
  // Si lasciano passare solo i file della posizione e di quella prima: cerco un'apertura con un seguito scritto altrove.
  let scelta: { a: Apertura; uci: string; suoi: string[] } | undefined;
  for (const a of APERTURE) {
    const stats = qui(a)?.stats?.['2'];
    if (!stats || a.uci.length < 2) continue;
    const suoi = [FILE.get(a.key)!, FILE.get(chiave(a.uci.slice(0, -1)))!];
    if (!suoi.every((f) => PUBBLICATI.has(`pos/${f}`))) continue;
    const linee = qui(a)!.eval?.pvs.map((p) => p.moves[0]) ?? [];
    const m = [...stats.moves].sort((x, y) => y.games - x.games).slice(0, 6).find((x) => {
      const f = FILE.get(chiave([...a.uci, x.uci]));
      // Solo file elencati nel manifest: gli altri l'app non li chiede, e non ci sarebbe nulla da far fallire.
      return f && !suoi.includes(f) && PUBBLICATI.has(`pos/${f}`);
    });
    // Meglio una mossa che ha anche una linea del motore: la riserva non si deve vedere.
    if (m && (!scelta || linee.includes(m.uci))) scelta = { a, uci: m.uci, suoi };
    if (m && linee.includes(m.uci)) break;
  }
  test.skip(!scelta, 'nessun dato adatto');
  const { a, uci, suoi } = scelta!;
  await page.route('**/data/pos/**', (r) => (suoi.some((f) => r.request().url().includes(`/pos/${f}`)) ? r.continue() : r.abort()));
  await apriPosizione(page, a);
  await page.waitForTimeout(1500);
  await apriMosse(page);
  const avviso = page.getByTestId('pos-avviso');
  await expect(avviso).toBeVisible();
  const val = page.locator(`.pos-mossa[data-uci="${uci}"] .pos-val`);
  await expect(val).toHaveText('—');
  await page.unroute('**/data/pos/**');
  await avviso.getByRole('button', { name: 'Riprova' }).click();
  await expect(avviso).toHaveCount(0);
  await expect(val).not.toHaveText(/^(—|…)$/);
});

test('una posizione già letta si disegna subito: elenco e pannello non passano per lo scheletro', async ({ page }) => {
  await apriPosizione(page, PIENA);
  await primaMossa(page);
  await expect(linea(page)).toHaveAttribute('data-i', String(PIENA.uci.length + 1));
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  await page.evaluate(() => {
    const w = window as unknown as { scheletri: number };
    w.scheletri = 0;
    new MutationObserver(() => { if (document.querySelector('.pos .scheletro')) w.scheletri++; }).observe(document.body, { childList: true, subtree: true });
  });
  await page.getByTestId('pos-indietro').click();
  await expect(linea(page)).toHaveAttribute('data-i', String(PIENA.uci.length));
  await expect(page.getByRole('button', { name: 'Di più' })).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { scheletri: number }).scheletri)).toBe(0);
});

test('Base/Approfondita cambiata nelle Impostazioni vale anche qui', async ({ page }) => {
  await apriPosizione(page, PIENA);
  // Base: il testo si apre breve, con «Approfondisci».
  await diPiu(page);
  await expect(page.locator('.spiega-fondo')).toHaveCount(0);
  const vai = (h: string) => page.evaluate((x) => { window.location.hash = x; }, h);
  await page.keyboard.press('Escape');
  await vai('#/impostazioni');
  await page.getByRole('button', { name: /^Spiegazioni/ }).click();
  await page.getByRole('radio', { name: 'Approfondita', exact: true }).click();
  await expect(page.getByRole('radio', { name: 'Approfondita', exact: true })).toBeChecked();
  await vai(`#/esplora/${PIENA.id}/posizione`);
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  await diPiu(page);
  await expect(page.locator('.spiega-fondo')).toBeVisible();
});

test('a 360x740 mossa, percentuale e valutazione si leggono senza scorrere', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'solo 360x740');
  await apriPosizione(page, PIENA);
  const barra = (await page.locator('nav.nav-inferiore').boundingBox())!;
  for (const id of ['pos-indietro', 'pos-mosse', 'pos-avanti', 'pos-gira']) {
    const b = (await page.getByTestId(id).boundingBox())!;
    expect(b.height).toBeGreaterThanOrEqual(44);
    expect(b.y + b.height).toBeLessThanOrEqual(barra.y);
  }
  await apriMosse(page);
  for (const parte of ['.pos-mossa-san', '.pos-quota', '.pos-val']) {
    const b = (await mosse(page).first().locator(parte).boundingBox())!;
    expect(b.y + b.height).toBeLessThanOrEqual(740);
  }
});

test('elenco, scheda, mosse, «Torna alla scheda», «Elenco»: si torna all’elenco', async ({ page }) => {
  await page.goto(`${BASE}#/oggi`);
  await page.evaluate(() => { window.location.hash = '#/esplora'; });
  const voce = page.locator('.espl-voce').nth(3);
  const id = (await voce.getAttribute('data-id'))!;
  await voce.click();
  if (!page.url().includes(id)) await page.getByTestId('espl-apri').click();
  await page.getByTestId('espl-esplora').click();
  await expect(page).toHaveURL(/posizione$/);
  await page.getByRole('link', { name: 'Torna alla scheda' }).click();
  await expect(page).toHaveURL(new RegExp(`#/esplora/${id}$`));
  await page.getByRole('link', { name: 'Elenco' }).click();
  await expect(page).toHaveURL(/#\/esplora$/);
  await expect(page.locator(`.espl-voce[data-id="${id}"]`)).toBeFocused();
  await page.goBack();
  await expect(page).toHaveURL(/#\/oggi$/);
  // Rientrando da un link: «Torna alla scheda» ed «Elenco» sostituiscono la pagina.
  await page.evaluate((h) => { window.location.hash = h; }, `#/esplora/${id}/posizione`);
  await page.getByRole('link', { name: 'Torna alla scheda' }).click();
  await expect(page).toHaveURL(new RegExp(`#/esplora/${id}$`));
  await page.getByRole('link', { name: 'Elenco' }).click();
  await expect(page.locator('.espl-voce').first()).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/#\/oggi$/);
});

test('PC: il pannello è largo almeno 320 px e la scacchiera si restringe per prima', async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1024, 'solo PC');
  for (const width of [1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await apriPosizione(page, PIENA);
    await diPiu(page);
    const p = (await page.locator('.spiega-colonna').boundingBox())!;
    const b = (await scacchiera(page).boundingBox())!;
    expect(p.width).toBeGreaterThanOrEqual(320);
    expect(p.x).toBeGreaterThan(b.x + b.width);
    await senzaScorrimento(page);
  }
});

test('posizione dalla cache in meno di 300 ms con CPU rallentata 4 volte', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono', 'una sola volta');
  await apriPosizione(page, PIENA);
  await primaMossa(page);
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  await page.getByTestId('pos-indietro').click();
  await expect(linea(page)).toHaveAttribute('data-i', String(PIENA.uci.length));
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const ms = await page.evaluate(async () => {
    const quante = () => Number(document.querySelector<HTMLElement>('[data-testid="pos-linea"]')!.dataset['i']);
    const daQui = quante();
    const t = performance.now();
    document.querySelector<HTMLElement>('[data-testid="pos-avanti"]')!.click();
    // La posizione nuova: la linea è cambiata e i suoi dati sono disegnati.
    const atteso = () => quante() === daQui + 1 && document.querySelector('[data-testid="posizione"][data-pronta="si"] .frase-testo');
    while (!atteso()) await new Promise(requestAnimationFrame);
    return performance.now() - t;
  });
  expect(ms).toBeLessThanOrEqual(300);
});

test('l’avviso breve sta sopra la barra di navigazione, senza toccarla', async ({ page }) => {
  await page.goto(`${BASE}#/esplora`);
  await expect(page.locator('.espl-voce').first()).toBeVisible();
  const area = (await page.locator('.toast-area').boundingBox())!;
  const barra = page.locator('nav.nav-inferiore');
  if (await barra.isVisible()) expect(area.y + area.height).toBeLessThanOrEqual((await barra.boundingBox())!.y - 8);
});

test('testo raddoppiato nella barra di navigazione: niente sovrapposizioni né scorrimento', async ({ page }) => {
  await page.goto(`${BASE}#/esplora`);
  await expect(page.locator('.espl-voce').first()).toBeVisible();
  await page.addStyleTag({ content: '.nav-voce { font-size: 200% !important; line-height: 1.34 !important; }' });
  const barra = page.locator('nav.nav-inferiore:visible, nav.nav-laterale:visible');
  const voci = await barra.locator('.nav-voce').all();
  const confine = (await barra.boundingBox())!;
  const riquadri = [];
  for (const v of voci) {
    const voce = (await v.boundingBox())!;
    const testo = (await v.locator('.nav-etichetta').boundingBox())!;
    expect(testo.x).toBeGreaterThanOrEqual(voce.x - 0.5);
    expect(testo.x + testo.width).toBeLessThanOrEqual(voce.x + voce.width + 0.5);
    expect(testo.y + testo.height).toBeLessThanOrEqual(voce.y + voce.height + 0.5);
    expect(testo.x + testo.width).toBeLessThanOrEqual(confine.x + confine.width + 0.5);
    riquadri.push(testo);
  }
  for (const [i, a] of riquadri.entries()) {
    for (const b of riquadri.slice(i + 1)) expect(a.x + a.width <= b.x + 0.5 || b.x + b.width <= a.x + 0.5 || a.y + a.height <= b.y + 0.5 || b.y + b.height <= a.y + 0.5).toBe(true);
  }
  await senzaScorrimento(page);
});

test.describe('telefono in orizzontale', () => {
  for (const [width, height] of [[740, 360], [844, 390]] as const) {
    test(`${width}x${height}: scacchiera a sinistra, controlli visibili, la pagina non scorre`, async ({ page }, info) => {
      test.skip(info.project.name !== 'telefono', 'una sola volta');
      const errori = ascolta(page);
      await page.setViewportSize({ width, height });
      await togliDati(page); // prima di leggere qualsiasi file: `PIENA` lo terrebbe in memoria intero
      for (const [a, quale] of [[PIENA, 'piena'], [VUOTA, 'vuota']] as const) {
        await apriPosizione(page, a);
        const b = (await scacchiera(page).locator('cg-board').boundingBox())!;
        expect(b.width).toBeGreaterThanOrEqual(240);
        expect(b.y + b.height).toBeLessThanOrEqual(height);
        for (const id of ['pos-indietro', 'pos-avanti', 'pos-gira']) {
          const c = (await page.getByTestId(id).boundingBox())!;
          expect(c.x).toBeGreaterThan(b.x + b.width);
          expect(c.y + c.height).toBeLessThanOrEqual(height);
          expect(c.height).toBeGreaterThanOrEqual(44);
        }
        expect((await page.locator('.pos-corpo').boundingBox())!.width).toBeGreaterThanOrEqual(280);
        await senzaScorrimento(page);
        expect(await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)).toBeLessThanOrEqual(0);
        if (quale === 'piena') {
          await (await diPiu(page, true)).locator('.approf .chip-linea').last().click();
          const r = (await page.getByTestId('pos-ripristina').boundingBox())!;
          expect(r.y + r.height).toBeLessThanOrEqual(height);
          await senzaScorrimento(page);
          if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-041/anteprima-${width}.png` });
          await page.getByTestId('pos-ripristina').click();
        }
        if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-040/orizzontale-${width}-${quale}.png` });
      }
      expect(errori).toEqual([]);
    });
  }
});

test('screenshot per la revisione', async ({ page }, info) => {
  test.skip(!process.env.SCREENSHOT, 'solo su richiesta (SCREENSHOT=1)');
  await togliDati(page);
  const foto = (n: string, fullPage = false) => page.screenshot({ path: `qa/screenshots/v1-040/${info.project.name}-${n}.png`, fullPage });
  for (const tema of ['chiaro', 'scuro'] as const) {
    await page.emulateMedia({ colorScheme: tema === 'scuro' ? 'dark' : 'light' });
    await apriPosizione(page, PIENA);
    await expect(page.getByRole('button', { name: 'Di più' })).toBeVisible();
    await page.waitForTimeout(400);
    await foto(`piena-${tema}`);
    await diPiu(page, true);
    await foto(`approfondita-${tema}`, true);
    await apriPosizione(page, VUOTA);
    await foto(`vuota-${tema}`);
  }
});

test('testo del coach: sopra si legge chi è «tu»', async ({ page }) => {
  const errori = ascolta(page);
  const spiega = (a: Apertura) => prima(a)?.explanations?.[a.uci.at(-1)!] as { you?: 'w' | 'b'; base: string } | undefined;
  for (const [you, colore] of [['w', 'Bianco'], ['b', 'Nero']] as const) {
    const a = APERTURE.find((x) => x.uci.length > 0 && spiega(x)?.you === you && parlaATu(spiega(x)!.base));
    expect(a, `nessun testo con «tu» ${colore} nei dati`).toBeDefined();
    await apriPosizione(page, a!);
    // La frase breve non dà del «tu»: la nota sta nel foglio, sopra il testo base che lo fa.
    await diPiu(page);
    await expect(page.getByTestId('pannello-tu')).toHaveText(`Qui «tu» è chi gioca il ${colore}.`);
    await senzaScorrimento(page);
  }
  expect(errori).toEqual([]);
});
