// «Valuta la posizione» (H33) sui dati veri: la domanda non dice la risposta, la scacchiera sta ferma, tastiera, fine,
// ripresa, mancanze, due schede, senza rete, parole.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { VALUTA } from '../../src/core/params';
import type { FileValuta, VoceValuta } from '../../src/core/model/types';
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const voci = new Map((JSON.parse(gunzipSync(readFileSync('public/data/giochi/valuta.json.gz')).toString()) as FileValuta).posizioni.map((v) => [v.key, v]));

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const gioco = (page: Page) => page.getByTestId('gioco');
const scacchiera = (page: Page) => page.getByTestId('scacchiera');
/** `prima` = la posizione di prima: la scacchiera si aggiorna un attimo dopo il resto. */
async function pronta(page: Page, prima?: VoceValuta): Promise<VoceValuta> {
  await expect(gioco(page)).toHaveAttribute('data-fase', 'domanda');
  if (prima) await expect(scacchiera(page)).not.toHaveAttribute('data-fen', `${prima.key} 0 1`);
  await expect(page.locator('.gioco .scacchiera-tavola piece').first()).toBeVisible();
  const fen = (await scacchiera(page).getAttribute('data-fen'))!;
  return voci.get(fen.split(' ').slice(0, 4).join(' '))!;
}
async function apri(page: Page): Promise<VoceValuta> {
  await page.goto(`${BASE}#/valuta`);
  return pronta(page);
}
const laterale = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const verticale = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
const parole = (page: Page) => page.evaluate(() => {
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest('.solo-lettori, .gioco-leggi, .scacchiera-radice, svg, [aria-hidden="true"], dialog:not([open])') || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});
const giusto = { bianco: '1', pari: '2', nero: '3' } as const;

test('domanda e risposta: niente indizi, scacchiera ferma, tutto senza scorrere a 360x640', async ({ page }, info) => {
  await page.setViewportSize(info.project.name.startsWith('telefono') ? { width: 360, height: 640 } : page.viewportSize()!);
  const errori = ascolta(page);
  const v = await apri(page);
  await expect(page).toHaveTitle('Valuta · Scacchi Aperture');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Valuta, Posizione 1 di 10');
  await expect(page.getByTestId('valuta-turno')).toHaveText(v.key.split(' ')[1] === 'w' ? 'Muove il Bianco' : 'Muove il Nero');
  await expect(page.getByTestId('valuta-esito')).toHaveCount(0);
  await expect(page.getByTestId('descrizioni-segni')).toBeHidden();
  await expect(page.getByTestId('gioco-annuncio')).toHaveText('');
  // Solo ciò che la posizione mostra: nessun numero con la virgola in tutta la pagina.
  expect(await page.locator('main').innerText()).not.toMatch(/\d,\d/);
  const p = await parole(page);
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(10);
  expect(await laterale(page)).toBeLessThanOrEqual(0);
  expect(await verticale(page)).toBeLessThanOrEqual(0);
  for (const c of ['bianco', 'pari', 'nero']) expect((await page.getByTestId(`valuta-${c}`).boundingBox())!.height).toBeGreaterThanOrEqual(84);
  const prima = (await scacchiera(page).boundingBox())!;

  await page.getByTestId(`valuta-${v.classe}`).click();
  await expect(page.getByTestId('valuta-esito')).toContainText('Giusto');
  // Vicino al numero, a parole.
  await expect(page.getByTestId('valuta-chi')).toHaveText({ bianco: 'Bianco', pari: 'Pari', nero: 'Nero' }[v.classe]);
  await expect(page.getByTestId('gioco-annuncio')).toContainText('Giusto. Valutazione');
  // La linea di pos/ arriva dopo, come freccia.
  await expect(page.getByTestId('descrizioni-segni')).toContainText('Freccia');
  // La mossa migliore è verde, non rossa, e una parola dice che cos'è.
  await expect(page.locator('.segno-freccia')).toHaveAttribute('data-tipo', 'giusta');
  await expect(page.getByTestId('valuta-nota')).toContainText('Migliore');
  await expect(page.getByRole('button', { name: 'Avanti' })).toBeFocused();
  const q = await parole(page);
  // «Vai a …» porta un nome di apertura, lungo quanto è: non conta nel tetto.
  const nome = await page.getByRole('link', { name: /^Vai a / }).allInnerTexts();
  expect(q.length - (nome[0]?.split(/\s+/).length ?? 0), q.join(' ')).toBeLessThanOrEqual(10);
  expect(await scacchiera(page).boundingBox()).toEqual(prima);
  expect(await verticale(page)).toBeLessThanOrEqual(0);
  expect(await laterale(page)).toBeLessThanOrEqual(0);
  await info.attach('risposta', { body: await page.screenshot(), contentType: 'image/png' });
  expect(errori).toEqual([]);
});

test('solo tastiera fino alla fine, record, «Ancora», informazioni e posizione letta', async ({ page }) => {
  const errori = ascolta(page);
  let v = await apri(page);
  await page.getByRole('button', { name: 'Leggi la posizione' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('gioco-letta')).toContainText(/^Muove il (Bianco|Nero)\. Bianco: Re [a-h][1-8].*Nero: Re [a-h][1-8]/);
  await page.getByRole('button', { name: 'Regole' }).click();
  // Le soglie scritte sono quelle vere.
  const soglie = [VALUTA.pariFinoCp, VALUTA.meglioDaCp].map((c) => (c / 100).toFixed(1).replace('.', ','));
  await expect(page.getByRole('dialog')).toContainText(`−${soglie[0]} e +${soglie[0]}. Meglio: da ${soglie[1]}.`);
  await page.keyboard.press('1'); // a foglio aperto non risponde
  await page.keyboard.press('Escape');
  await expect(gioco(page)).toHaveAttribute('data-fase', 'domanda');

  for (let n = 1; n <= VALUTA.domande; n++) {
    if (n > 1) v = await pronta(page, v);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(`Valuta, Posizione ${n} di 10`);
    await page.keyboard.press(giusto[v.classe]);
    await expect(page.getByRole('button', { name: 'Avanti' })).toBeFocused();
    await page.keyboard.press('Enter');
  }
  await expect(gioco(page)).toHaveAttribute('data-fase', 'finita');
  await expect(page.locator('.gioco-fine')).toHaveText('10 giuste su 10');
  await expect(page.getByRole('button', { name: 'Ancora' })).toBeFocused();
  await page.keyboard.press('Enter');
  const prima = await pronta(page);
  // Senza nessuna risposta non è «a metà».
  await page.goto(`${BASE}#/palestra`);
  await expect(page.getByTestId('pal-valuta')).not.toContainText('Riprendi');
  await page.getByTestId('pal-valuta').click();
  expect((await pronta(page)).key).toBe(prima.key);
  await page.keyboard.press(giusto[prima.classe]);
  await page.goto(`${BASE}#/palestra`);
  await expect(page.getByTestId('pal-valuta')).toContainText('Riprendi');
  expect(errori).toEqual([]);
});

test('uscita a metà e ripresa; testo al 200%, tema scuro, movimento ridotto', async ({ page }) => {
  const errori = ascolta(page);
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  const v = await apri(page);
  await page.keyboard.press(giusto[v.classe]);
  await page.getByRole('button', { name: 'Avanti' }).click();
  const seconda = await pronta(page, v);
  await page.getByRole('link', { name: 'Esci' }).click();
  await expect(page.getByTestId('pal-valuta')).toContainText('Riprendi');
  await page.getByTestId('pal-valuta').click();
  expect((await pronta(page)).key).toBe(seconda.key);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Valuta, Posizione 2 di 10');
  await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
  expect(await laterale(page)).toBeLessThanOrEqual(0);
  await page.getByTestId('valuta-pari').click();
  await expect(page.getByRole('button', { name: 'Avanti' })).toBeVisible();
  expect(await laterale(page)).toBeLessThanOrEqual(0);
  expect(errori).toEqual([]);
});

test('due schede: quella rimasta indietro lo dice e riprende da dove si è arrivati', async ({ page, context }) => {
  await apri(page);
  const altra = await context.newPage();
  await saltaPrimoAvvio(altra);
  await apri(altra);
  await altra.getByTestId('valuta-pari').click();
  await expect(altra.getByTestId('valuta-esito')).toBeVisible();
  await page.getByTestId('valuta-pari').click();
  await expect(page.getByRole('alert')).toContainText('Hai continuato questa partita in un’altra scheda.');
  await page.getByRole('button', { name: 'Continua' }).click();
  await pronta(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Valuta, Posizione 2 di 10');
});

test.describe('mancanze', () => {
  test.use({ serviceWorkers: 'block' });

  test('analisi che non si legge: «Analisi non disponibile», e si va avanti', async ({ page }) => {
    await page.route('**/data/pos/**', (r) => r.abort());
    await apri(page);
    await page.getByTestId('valuta-pari').click();
    await expect(page.getByTestId('valuta-nota')).toHaveText('Analisi non disponibile.');
    await expect(page.getByTestId('descrizioni-segni')).toBeHidden();
    await page.getByRole('button', { name: 'Avanti' }).click();
    await pronta(page);
  });

  test('file non preparato; file non scaricato', async ({ page }) => {
    await page.route('**/data/giochi/valuta.json.gz', (r) => r.abort());
    await page.goto(`${BASE}#/valuta`);
    await expect(page.getByRole('alert')).toBeVisible();
    await page.unroute('**/data/giochi/valuta.json.gz');
    await page.getByRole('button', { name: 'Riprova' }).click();
    await pronta(page);
    await page.route('**/data/manifest.json', async (r) => {
      const m = await (await r.fetch()).json() as { files: { path: string }[] };
      await r.fulfill({ json: { ...m, files: m.files.filter((f) => f.path !== 'giochi/valuta.json.gz') } });
    });
    await page.reload();
    await expect(page.getByText('Analisi non disponibile.')).toBeVisible();
    await expect(page.getByTestId('scacchiera')).toHaveCount(0);
  });
});

test('senza rete, dopo il primo caricamento', async ({ page, context }) => {
  const errori = ascolta(page);
  await page.goto(BASE);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  const v = await apri(page);
  await page.keyboard.press(giusto[v.classe]);
  await expect(page.getByTestId('descrizioni-segni')).toContainText('Freccia');
  await context.setOffline(false);
  expect(errori).toEqual([]);
});

test('PC e tablet: scacchiera e comandi vicini, niente scorrimento, «Invio» va avanti', async ({ page }, info) => {
  test.skip(info.project.name !== 'pc');
  const errori = ascolta(page);
  for (const [width, height] of [[820, 1180], [1366, 768], [1920, 1080]] as const) {
    await page.setViewportSize({ width, height });
    const v = await apri(page);
    expect([await laterale(page), await verticale(page)]).toEqual([0, 0]);
    await page.keyboard.press(giusto[v.classe]);
    await expect(page.getByTestId('valuta-esito')).toBeVisible();
    const esito = (await page.getByTestId('valuta-esito').boundingBox())!;
    const avanti = page.getByRole('button', { name: 'Avanti' });
    const pulsante = (await avanti.boundingBox())!;
    // Il pulsante sta subito sotto la risposta, non in fondo allo schermo.
    expect(pulsante.y - (esito.y + esito.height), `${width}x${height}`).toBeLessThanOrEqual(100);
    const tavola = (await scacchiera(page).boundingBox())!;
    expect(tavola.width).toBeGreaterThanOrEqual(Math.min(640, height - 48) - 8);
    if (width >= 1024) expect(pulsante.x - (tavola.x + tavola.width)).toBeLessThanOrEqual(100);
    await avanti.blur();
    await page.keyboard.press('Enter');
    await expect(gioco(page)).toHaveAttribute('data-fase', 'domanda');
  }
  expect(errori).toEqual([]);
});
