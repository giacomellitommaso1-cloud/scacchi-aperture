// «Indovina l'Elo» (H42) sui dati veri: partita da scorrere, cursore senza numero iniziale, unità di misura sempre con la
// risposta, niente indizi prima, tastiera, fine.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { ELO } from '../../src/core/params';
import type { FileElo, PartitaElo } from '../../src/core/model/types';
import { itGiochi as it } from '../../src/testi/giochi';
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const partite = (JSON.parse(gunzipSync(readFileSync('public/data/giochi/elo.json.gz')).toString()) as FileElo).partite;
const finali = new Map<string, PartitaElo>(partite.map((p) => {
  const c = new Chess();
  for (const u of p.uci.split(' ')) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), ...(u[4] ? { promotion: u[4] } : {}) });
  return [c.fen().split(' ')[0]!, p];
}));

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const gioco = (page: Page) => page.getByTestId('gioco');
const scacchiera = (page: Page) => page.getByTestId('scacchiera');
const posizione = async (page: Page) => (await scacchiera(page).getAttribute('data-fen'))!.split(' ')[0]!;
/** `prima` = la partita di prima: la scacchiera si aggiorna un attimo dopo il resto. */
async function pronta(page: Page, prima?: PartitaElo): Promise<PartitaElo> {
  await expect(gioco(page)).toHaveAttribute('data-fase', 'domanda');
  if (prima) await expect.poll(async () => finali.get(await posizione(page))?.id ?? prima.id).not.toBe(prima.id);
  await expect(page.locator('.gioco .scacchiera-tavola piece').first()).toBeVisible();
  return finali.get(await posizione(page))!;
}
async function apri(page: Page): Promise<PartitaElo> {
  await page.goto(`${BASE}#/elo`);
  return pronta(page);
}
const laterale = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const verticale = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
const parole = (page: Page) => page.evaluate(() => {
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    // `elo.spiega` è l'unità di misura: non conta nel tetto (DESIGN_V3 4.18).
    if (e.closest('.solo-lettori, .gioco-leggi, .scacchiera-radice, .elo-spiega, svg, [aria-hidden="true"], dialog:not([open])') || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});
const vero = (p: PartitaElo) => Math.round((p.w + p.b) / 2);

test('domanda, partita da scorrere e risposta, senza scorrere a 360x640', async ({ page }, info) => {
  await page.setViewportSize(info.project.name.startsWith('telefono') ? { width: 360, height: 640 } : page.viewportSize()!);
  const errori = ascolta(page);
  const p = await apri(page);
  await expect(page).toHaveTitle('Indovina l’Elo · Scacchi Aperture');
  const numero = page.getByTestId('elo-numero');
  const conferma = page.getByRole('button', { name: 'Conferma' });
  await expect(numero).toHaveText('—');
  await expect(conferma).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByRole('slider', { name: 'Elo' })).toHaveAttribute('aria-valuetext', 'non scelto');
  await expect(page.getByTestId('elo-spiega')).toHaveCount(0);
  await expect(page.getByTestId('gioco-annuncio')).toHaveText('');
  const prima = (await scacchiera(page).boundingBox())!;
  const detti = await parole(page);
  expect(detti.length, detti.join(' ')).toBeLessThanOrEqual(10);
  expect(await laterale(page)).toBeLessThanOrEqual(0);
  expect(await verticale(page)).toBeLessThanOrEqual(0);

  // Avanti è spento alla fine; indietro di due e poi avanti.
  const finale = await posizione(page);
  const avanti = page.getByRole('button', { name: 'Mossa successiva' });
  await expect(avanti).toHaveAttribute('aria-disabled', 'true');
  await page.getByRole('button', { name: 'Mossa precedente' }).click();
  await page.keyboard.press('ArrowLeft');
  const n = p.uci.split(' ').length;
  await expect(page.getByTestId('elo-mossa')).toContainText(`Mossa ${n - 2} di ${n}`);
  expect(await posizione(page)).not.toBe(finale);
  // Un tocco solo per tornare all'inizio; il cursore mostra gli estremi.
  await page.getByRole('button', { name: it['elo.inizio'] }).click();
  await expect(page.getByTestId('elo-mossa')).toContainText(`Mossa 0 di ${n}`);
  await expect(page.locator('.elo-estremi')).toHaveText(`${ELO.cursore.min}${ELO.cursore.max}`);
  for (let k = 0; k < n - 1; k++) await page.keyboard.press('ArrowRight');
  await expect(page.getByTestId('elo-mossa')).toContainText(`Mossa ${n - 1} di ${n}`);
  await avanti.click();
  await expect.poll(() => posizione(page)).toBe(finale);

  await page.getByRole('button', { name: `Più ${ELO.cursore.passo}` }).click();
  await expect(numero).toHaveText('1400');
  await page.getByRole('button', { name: `Meno ${ELO.cursore.passo}` }).click();
  await expect(numero).toHaveText('1350');
  expect(await scacchiera(page).boundingBox()).toEqual(prima);
  for (const b of [conferma, avanti, page.getByRole('slider'), page.getByRole('button', { name: `Più ${ELO.cursore.passo}` })]) {
    expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  await conferma.click();

  await expect(page.getByTestId('elo-vero')).toHaveText(String(vero(p)));
  await expect(page.getByTestId('elo-spiega')).toHaveText(it['elo.spiega']);
  await expect(page.getByTestId('elo-esito')).toContainText('Tu: 1350');
  await expect(page.getByTestId('gioco-annuncio')).toContainText(`Hai detto 1350, era ${vero(p)}.`);
  await expect(page.getByTestId('gioco-annuncio')).toContainText(it['elo.spiega']);
  const dopo = await parole(page);
  expect(dopo.length, dopo.join(' ')).toBeLessThanOrEqual(10);
  expect(await verticale(page)).toBeLessThanOrEqual(0);
  await info.attach('risposta', { body: await page.screenshot(), contentType: 'image/png' });

  // Rivedere: la scacchiera torna dov'era, la spiegazione resta, Indietro torna alla risposta.
  await page.getByRole('button', { name: 'Rivedi la partita' }).click();
  await expect(scacchiera(page)).toBeVisible();
  await expect.poll(async () => (await scacchiera(page).boundingBox())!.y).toBe(prima.y);
  await expect(page.getByText(it['elo.spiega'], { exact: true })).toBeVisible();
  await page.goBack();
  await expect(page.getByTestId('elo-esito')).toBeVisible();
  expect(errori).toEqual([]);
});

test('solo tastiera fino alla fine; informazioni; record in Palestra', async ({ page }) => {
  const errori = ascolta(page);
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  let p = await apri(page);
  await page.getByRole('button', { name: 'Come si calcola' }).click();
  await expect(page.getByRole('dialog')).toContainText(it['elo.spiega']);
  await page.keyboard.press('Escape');
  for (let k = 1; k <= ELO.domande; k++) {
    if (k > 1) p = await pronta(page, p);
    const giusta = Math.min(ELO.cursore.max, Math.max(ELO.cursore.min, Math.round(vero(p) / ELO.cursore.passo) * ELO.cursore.passo));
    const cursore = page.getByRole('slider');
    await cursore.focus();
    await page.keyboard.press('Home');
    for (let v: number = ELO.cursore.min; v < giusta; v += ELO.cursore.passo) await page.keyboard.press('ArrowRight');
    await expect(cursore).toHaveValue(String(giusta));
    await page.getByRole('button', { name: 'Conferma' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Avanti' })).toBeFocused();
    await page.keyboard.press('Enter');
  }
  await expect(gioco(page)).toHaveAttribute('data-fase', 'finita');
  await expect(page.locator('.gioco-fine')).toHaveText('10 punti su 10');
  await page.getByRole('link', { name: 'Fatto' }).click();
  await expect(page.getByTestId('pal-elo')).toHaveAttribute('aria-label', 'Indovina l’Elo, record 10');
  expect(errori).toEqual([]);
});

test('testo al 200% e ripresa a metà', async ({ page }) => {
  const errori = ascolta(page);
  const primaPartita = await apri(page);
  await page.getByRole('slider').click();
  await expect(page.getByTestId('elo-numero')).toHaveText(/^\d+$/);
  await page.getByRole('button', { name: 'Conferma' }).click();
  await page.getByRole('button', { name: 'Avanti' }).click();
  const seconda = await pronta(page, primaPartita);
  await page.reload();
  expect((await pronta(page)).uci).toBe(seconda.uci);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Indovina l’Elo, Partita 2 di 5');
  await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
  expect(await laterale(page)).toBeLessThanOrEqual(0);
  await page.getByRole('slider').click();
  await page.getByRole('button', { name: 'Conferma' }).click();
  await expect(page.getByTestId('elo-spiega')).toBeVisible();
  expect(await laterale(page)).toBeLessThanOrEqual(0);
  expect(errori).toEqual([]);
});
