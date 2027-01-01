// La sfida del giorno (H31) sull'edizione vera: domande del giorno, ripresa, un solo tentativo, mezzanotte, risultato da
// condividere con e senza `navigator.share`, «Rivedi», mancanze, senza rete, parole.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import type { DomandaGiorno, FileGiorno } from '../../src/core/model/types';
import { domandeDelGiorno } from '../../src/giochi/giorno';
import { expect, test, type Page } from './csp';
import { inInglese } from './lingua';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const A = JSON.parse(gunzipSync(readFileSync('public/data/giochi/giorno-a.json.gz')).toString()) as FileGiorno;
const OGGI = '2027-01-05';
const domande = domandeDelGiorno(A, OGGI)!;
type DiPuzzle = Extract<DomandaGiorno, { tipo: 'puzzle' }>;
type DiValuta = Extract<DomandaGiorno, { tipo: 'valuta' }>;

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(`${OGGI}T12:00:00Z`));
  await saltaPrimoAvvio(page);
});

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const giorno = (page: Page) => page.getByTestId('giorno').first();
const scorre = (page: Page) => page.evaluate(() => ({
  lato: document.documentElement.scrollWidth - window.innerWidth,
  giu: document.documentElement.scrollHeight - window.innerHeight,
}));
const parole = (page: Page) => page.evaluate(() => {
  const fuori = '.solo-lettori, .gioco-leggi, .scacchiera-radice, .pz-righe, .pz-temi, .giorno-mosse, svg, [aria-hidden="true"], dialog:not([open])';
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest(fuori) || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});
async function entroIlTetto(page: Page) {
  const p = await parole(page);
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(10);
}
async function senzaScorrere(page: Page) {
  const s = await scorre(page);
  expect(s.lato).toBeLessThanOrEqual(0);
  expect(s.giu).toBeLessThanOrEqual(0);
}

async function scrivi(page: Page, uci: string) {
  await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
  const campo = page.getByTestId('campo-mosse');
  if (!(await campo.isVisible())) await page.keyboard.press('/');
  const dentro = campo.getByRole('textbox');
  await expect(dentro).toBeFocused();
  await dentro.fill(uci);
  await page.keyboard.press('Enter');
}
async function alPuzzle(page: Page, n: number) {
  await expect(page.getByTestId('giorno-posto')).toHaveText(`${n} di 5`);
  await expect(page.locator('.pz')).toHaveAttribute('data-puzzle-id', (domande[n - 1] as DiPuzzle).puzzle.id);
  await expect(page.locator('.pz .scacchiera-tavola piece').first()).toBeVisible();
}
async function risolvi(page: Page, n: number) {
  await alPuzzle(page, n);
  for (const m of (domande[n - 1] as DiPuzzle).puzzle.moves.slice(1).filter((_, i) => i % 2 === 0)) await scrivi(page, m);
  await expect(page.locator('.pz')).toHaveAttribute('data-fase', 'risolto');
}
async function arrenditi(page: Page, n: number) {
  await alPuzzle(page, n);
  await page.getByTestId('puz-soluzione').click();
  await expect(page.locator('.pz')).toHaveAttribute('data-fase', 'soluzione');
}
const avanti = (page: Page) => page.getByRole('button', { name: 'Avanti', exact: true }).click();
const classe = (n: number) => (domande[n - 1] as DiValuta).posizione.classe;
async function valuta(page: Page, n: number, giusta = true) {
  await expect(page.getByTestId('giorno-posto')).toHaveText(`${n} di 5`);
  await expect(page.getByTestId('valuta-turno')).toBeVisible();
  const c = classe(n);
  const scelta = giusta ? c : c === 'pari' ? 'bianco' : 'pari';
  await page.getByTestId(`valuta-${scelta}`).click();
  await expect(page.getByTestId('valuta-esito')).toBeVisible();
}
/** Tutte e cinque: giusta, giusta, soluzione, «quasi», giusta. */
async function finisci(page: Page) {
  await page.goto(`${BASE}#/giorno`);
  await risolvi(page, 1); await avanti(page);
  await valuta(page, 2); await avanti(page);
  await arrenditi(page, 3); await avanti(page);
  await valuta(page, 4, false); await avanti(page);
  await risolvi(page, 5); await avanti(page);
  await expect(giorno(page)).toHaveAttribute('data-fase', 'finita');
}
const archivi = (page: Page) => page.evaluate(() => new Promise<Record<string, unknown[]>>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const nomi = ['answers', 'runs', 'puzzleAttempts', 'cards', 'reviews'];
    const t = r.result.transaction(nomi);
    const out: Record<string, unknown[]> = {};
    for (const n of nomi) { const g = t.objectStore(n).getAll(); g.onsuccess = () => { out[n] = g.result; }; }
    t.oncomplete = () => { r.result.close(); ok(out); };
    t.onerror = () => ko(t.error);
  };
}));
const TESTO = /^Scacchi Aperture · sfida del 5 gennaio \(A\)\n✓ ✓ ✗ [≈✗] ✓ {3}3 su 5\nhttp:\/\/localhost:\d+\/scacchi-aperture\/#\/giorno$/;

test('dalla Palestra alla fine: poche parole, senza scorrere a 360x640, solo `answers` e un risultato', async ({ page }, info) => {
  if (info.project.name.startsWith('telefono')) await page.setViewportSize({ width: 360, height: 640 });
  const errori = ascolta(page);
  await page.goto(`${BASE}#/palestra`);
  const riquadro = page.locator('.pal-giorno');
  await expect(riquadro.getByRole('link', { name: 'Gioca' })).toBeVisible();
  await riquadro.getByRole('link', { name: 'Gioca' }).click();
  await expect(page).toHaveTitle('Sfida del giorno · Scacchi Aperture');

  await alPuzzle(page, 1);
  await expect(page.getByTestId('puz-aiuto')).toHaveCount(0);
  await entroIlTetto(page);
  await senzaScorrere(page);
  await risolvi(page, 1);
  await senzaScorrere(page);
  await avanti(page);

  await expect(page.getByTestId('valuta-turno')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sfida del giorno, 2 di 5');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  expect(await page.locator('main').innerText()).not.toMatch(/\d,\d/);
  await entroIlTetto(page);
  await senzaScorrere(page);
  await page.getByRole('button', { name: 'Regole' }).click();
  await expect(page.getByRole('dialog')).toContainText('Pari: tra −0,3 e +0,3.');
  await page.keyboard.press('Escape');
  await valuta(page, 2);
  await expect(page.getByTestId('valuta-chi')).toHaveText({ bianco: 'Bianco', pari: 'Pari', nero: 'Nero' }[classe(2)]);
  await expect(page.getByRole('button', { name: 'Avanti' })).toBeFocused();
  await entroIlTetto(page);
  await senzaScorrere(page);
  await avanti(page);

  await arrenditi(page, 3); await avanti(page);
  await valuta(page, 4, false); await avanti(page);
  await risolvi(page, 5); await avanti(page);

  await expect(giorno(page)).toHaveAttribute('data-fase', 'finita');
  await expect(page.getByTestId('giorno-punti')).toHaveText('3 su 5');
  await expect(page.getByRole('img', { name: /^Domanda \d: / })).toHaveCount(5);
  await expect(page.getByRole('img', { name: 'Domanda 3: No' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Condividi' })).toBeFocused();
  await entroIlTetto(page);
  await senzaScorrere(page);
  const a = await archivi(page);
  expect(a['answers']).toHaveLength(5);
  expect(a['runs']).toMatchObject([{ game: 'giorno', score: 3, total: 5, ref: `A:${OGGI}` }]);
  for (const n of ['puzzleAttempts', 'cards', 'reviews']) expect(a[n], n).toHaveLength(0);

  // Già fatta: la Palestra lo dice e si riapre il risultato, anche dopo una ricarica.
  await page.getByRole('link', { name: 'Esci' }).click();
  await expect(riquadro.getByRole('link', { name: 'Fatta' })).toBeVisible();
  await riquadro.getByRole('link', { name: 'Fatta' }).click();
  await expect(page.getByTestId('giorno-punti')).toHaveText('3 su 5');
  await page.reload();
  await expect(page.getByTestId('giorno-punti')).toHaveText('3 su 5');
  expect(errori).toEqual([]);
});

test('ripresa a metà, mezzanotte durante la partita e sfida nuova il giorno dopo', async ({ page }) => {
  const errori = ascolta(page);
  await page.goto(`${BASE}#/palestra`);
  await page.locator('.pal-giorno').getByRole('link', { name: 'Gioca' }).click();
  await alPuzzle(page, 1);
  // Aperta e lasciata senza rispondere: non è «a metà».
  await page.getByRole('button', { name: 'Esci' }).click();
  await expect(page.locator('.pal-giorno').getByRole('link', { name: 'Gioca' })).toBeVisible();
  await page.locator('.pal-giorno').getByRole('link', { name: 'Gioca' }).click();
  await risolvi(page, 1);
  await page.reload();
  await expect(page.getByTestId('valuta-turno')).toBeVisible();
  await expect(page.getByTestId('giorno-posto')).toHaveText('2 di 5');
  await page.getByRole('link', { name: 'Esci' }).click();
  await page.locator('.pal-giorno').getByRole('link', { name: 'Riprendi' }).click();
  await expect(page.getByTestId('giorno-posto')).toHaveText('2 di 5');

  await page.clock.setFixedTime(new Date('2027-01-06T00:01:00Z'));
  await valuta(page, 2); await avanti(page);
  await arrenditi(page, 3); await avanti(page);
  await valuta(page, 4); await avanti(page);
  await arrenditi(page, 5); await avanti(page);
  await expect(page.getByTestId('giorno-punti')).toHaveText('3 su 5');
  expect((await archivi(page))['runs']).toMatchObject([{ ref: `A:${OGGI}` }]);
  await page.reload();
  await expect(page.getByTestId('giorno-posto')).toHaveText('1 di 5');
  expect(errori).toEqual([]);
});

test('condividi: navigator.share, appunti, testo da copiare', async ({ page }) => {
  const errori = ascolta(page);
  await page.addInitScript(() => {
    const w = window as unknown as { condivisi: string[]; modo: string };
    w.condivisi = [];
    w.modo = 'condividi';
    Object.defineProperty(navigator, 'share', { configurable: true, get: () => (w.modo === 'condividi' ? async (d: { text: string }) => { w.condivisi.push(d.text); } : undefined) });
    Object.defineProperty(navigator, 'clipboard', { configurable: true, get: () => ({ writeText: async (t: string) => { if (w.modo !== 'appunti') throw new Error('vietato'); w.condivisi.push(t); } }) });
  });
  await finisci(page);
  const modo = (m: string) => page.evaluate((x) => { (window as unknown as { modo: string }).modo = x; }, m);
  const ultimo = () => page.evaluate(() => (window as unknown as { condivisi: string[] }).condivisi.at(-1)!);
  const condividi = page.getByRole('button', { name: 'Condividi' });

  await condividi.click();
  expect(await ultimo()).toMatch(TESTO);
  await expect(page.getByText('Copiato')).toHaveCount(0);

  await modo('appunti');
  await condividi.click();
  await expect(page.getByText('Copiato')).toBeVisible();
  expect(await ultimo()).toMatch(TESTO);

  await modo('niente');
  await condividi.click();
  const campo = page.getByRole('textbox', { name: 'Copia questo testo' });
  await expect(campo).toBeFocused();
  expect(await campo.inputValue()).toMatch(TESTO);
  // Né mosse né soluzioni.
  for (const d of domande) for (const m of d.tipo === 'puzzle' ? d.puzzle.moves : d.posizione.linea) expect(await campo.inputValue()).not.toContain(m);
  expect(errori).toEqual([]);
});

test('«Rivedi»: le cinque soluzioni, si leggono e non si rifanno; Indietro torna al risultato', async ({ page }, info) => {
  const errori = ascolta(page);
  await finisci(page);
  await page.getByRole('button', { name: 'Rivedi' }).click();
  await expect(giorno(page)).toHaveAttribute('data-fase', 'rivedi');
  await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'si');
  // Il lato di chi risolve sta in basso, come durante il gioco.
  const lato = (domande[0] as DiPuzzle).puzzle.fen.split(' ')[1] === 'w' ? 'nero' : 'bianco';
  await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-orientamento', lato);
  await expect(page.locator('.giorno-turno')).toHaveText(lato === 'bianco' ? 'Muove il Bianco' : 'Muove il Nero');
  await page.getByRole('button', { name: 'Mossa successiva' }).click();
  await expect(page.locator('.giorno-mosse li[aria-current]')).toHaveCount(1);
  // Anche con le frecce della tastiera.
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.giorno-mosse li[aria-current]')).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.giorno-mosse li[aria-current]')).toHaveCount(1);
  await entroIlTetto(page);
  if (info.project.name.startsWith('telefono')) await page.setViewportSize({ width: 360, height: 640 });
  await senzaScorrere(page);
  await avanti(page);
  await expect(page.getByTestId('valuta-chi')).toBeVisible();
  await senzaScorrere(page);
  await page.goBack();
  await expect(giorno(page)).toHaveAttribute('data-fase', 'finita');
  await page.getByRole('button', { name: 'Rivedi' }).click();
  for (let n = 1; n < 5; n++) await avanti(page);
  await page.getByRole('button', { name: 'Fatto' }).click();
  await expect(giorno(page)).toHaveAttribute('data-fase', 'finita');
  expect((await archivi(page))['answers']).toHaveLength(5);
  expect(errori).toEqual([]);
});

test('testo al 200%, tema scuro, movimento ridotto', async ({ page }) => {
  const errori = ascolta(page);
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  const largo = async () => { expect((await scorre(page)).lato).toBeLessThanOrEqual(0); };
  const grande = () => page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
  await page.goto(`${BASE}#/giorno`);
  await alPuzzle(page, 1);
  await grande();
  await largo();
  await risolvi(page, 1);
  await largo();
  await avanti(page);
  await valuta(page, 2);
  await largo();
  await avanti(page);
  await arrenditi(page, 3); await avanti(page);
  await valuta(page, 4); await avanti(page);
  await arrenditi(page, 5); await avanti(page);
  await largo();
  for (const nome of ['Condividi', 'Rivedi']) expect((await page.getByRole('button', { name: nome }).boundingBox())!.height).toBeGreaterThanOrEqual(44);
  expect(errori).toEqual([]);
});

test('in inglese: i testi dei giochi arrivano anche nell’altra lingua', async ({ page }) => {
  await page.goto(`${BASE}#/giorno`);
  await alPuzzle(page, 1);
  await inInglese(page);
  await expect(page.getByTestId('giorno-posto')).toHaveText('1 of 5');
});

test('prima dell’edizione: non è ancora cominciata', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-31T12:00:00Z'));
  await page.goto(`${BASE}#/giorno`);
  await expect(page.getByText('La sfida non è ancora cominciata.')).toBeVisible();
  await expect(page.getByTestId('scacchiera')).toHaveCount(0);
});

test.describe('mancanze', () => {
  test.use({ serviceWorkers: 'block' });

  test('file che non si legge: si riprova; file non preparato: non disponibile', async ({ page }) => {
    await page.route('**/data/giochi/giorno-a.json.gz', (r) => r.abort());
    await page.goto(`${BASE}#/giorno`);
    await expect(page.getByRole('alert')).toBeVisible();
    await page.unroute('**/data/giochi/giorno-a.json.gz');
    await page.getByRole('button', { name: 'Riprova' }).click();
    await alPuzzle(page, 1);
    await page.route('**/data/manifest.json', async (r) => {
      const m = await (await r.fetch()).json() as { files: { path: string }[] };
      await r.fulfill({ json: { ...m, files: m.files.filter((f) => f.path !== 'giochi/giorno-a.json.gz') } });
    });
    await page.reload();
    await expect(page.getByText('Sfida non disponibile.')).toBeVisible();
    await expect(page.getByTestId('scacchiera')).toHaveCount(0);
  });
});

test('senza rete, dopo il primo caricamento', async ({ page, context }) => {
  const errori = ascolta(page);
  await page.goto(BASE);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await page.goto(`${BASE}#/giorno`);
  await risolvi(page, 1); await avanti(page);
  await valuta(page, 2);
  await context.setOffline(false);
  expect(errori).toEqual([]);
});
