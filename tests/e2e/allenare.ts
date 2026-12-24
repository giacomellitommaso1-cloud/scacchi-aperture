// Passi comuni alle prove di Oggi e Statistiche: scegliere un repertorio e giocare in Allenamento.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { expect, type Page } from '@playwright/test';
import { caricaPosizione, positionKey } from '../../src/core/chess';
import type { RepertoireTree } from '../../src/core/model/types';

export const BASE = '/scacchi-aperture/';
const ALBERI = (JSON.parse(gunzipSync(readFileSync('public/data/rep/2.json.gz')).toString()) as { trees: RepertoireTree[] }).trees;

export function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
/** Si confronta con la finestra chiesta: sul telefono un contenuto largo allarga anche `innerWidth`. */
export const senzaScorrimentoDiLato = async (page: Page) =>
  expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth))).toBeLessThanOrEqual(page.viewportSize()!.width);
/** Raddoppia il testo (non la scacchiera). */
export const testoDoppio = (page: Page) => page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });

export const all = (page: Page) => page.getByTestId('all');
const scacchiera = (page: Page) => page.locator('.all .scacchiera');
const messaggio = (page: Page) => page.getByTestId('all-messaggio');
const fase = (page: Page) => all(page).getAttribute('data-fase');
export const inPiedi = async (page: Page) => expect(all(page)).toHaveAttribute('data-armato', 'si');
export const giocabile = async (page: Page) => {
  await expect(scacchiera(page)).toHaveAttribute('data-bloccata', 'no', { timeout: 10_000 });
  await inPiedi(page);
};
const leggi = <T>(page: Page, archivio: string) => page.evaluate((nome) => new Promise<unknown[]>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const g = r.result.transaction(nome).objectStore(nome).getAll();
    g.onsuccess = () => { r.result.close(); ok(g.result); };
  };
}), archivio) as Promise<T[]>;

/** Sceglie il primo repertorio del colore dalla schermata Repertorio e restituisce il suo albero e l'indirizzo dell'allenamento. */
export async function scegliRepertorio(page: Page, colore: 'Bianco' | 'Nero' = 'Bianco'): Promise<{ albero: RepertoireTree; id: string }> {
  await page.goto(`${BASE}#/repertorio`);
  if (colore === 'Nero') await page.getByRole('radio', { name: 'Nero' }).click();
  const carta = page.locator('.rep-carta:not(.rep-mio)').first();
  const idAlbero = await carta.getAttribute('data-albero');
  await carta.getByTestId('rep-scegli').click();
  await expect(page.getByTestId('rep-mio')).toHaveCount(1);
  const [r] = await leggi<{ id: string }>(page, 'repertoires');
  return { albero: ALBERI.find((a) => a.id === idAlbero)!, id: r!.id };
}

export async function posizione(page: Page): Promise<string> {
  return (await scacchiera(page).getAttribute('data-fen'))!;
}
const nodoDi = (albero: RepertoireTree, fen: string) => albero.nodes.find((n) => n.key === positionKey(fen) && n.my)!;
export const giusta = async (page: Page, albero: RepertoireTree) => nodoDi(albero, await posizione(page)).my!.uci;
const mosseLegali = (fen: string) => caricaPosizione(fen).moves({ verbose: true }).map((m) => m.from + m.to + (m.promotion ?? ''));
/** Una mossa legale diversa da quella del repertorio; `rara` = tra le ultime, che non sono mosse giocate. */
export async function sbagliata(page: Page, albero: RepertoireTree): Promise<string> {
  const g = await giusta(page, albero);
  const tutte = mosseLegali(await posizione(page)).filter((u) => u !== g && !u.startsWith('e1') && u.length === 4);
  return tutte.find((u) => u[0] === 'a' || u[0] === 'h') ?? tutte[0]!;
}

export async function centro(page: Page, casa: string) {
  // Dopo un cambio di misura chessground ridisegna le caselle: si aspetta che ci siano.
  let misura = null as null | { x: number; y: number; width: number; height: number };
  await expect.poll(async () => (misura = await page.locator('.all cg-board').boundingBox()) !== null).toBe(true);
  const b = misura!;
  const bianco = (await scacchiera(page).getAttribute('data-orientamento')) !== 'nero';
  const x = casa.charCodeAt(0) - 97;
  const y = Number(casa[1]) - 1;
  return { x: b.x + ((bianco ? x : 7 - x) + 0.5) * (b.width / 8), y: b.y + ((bianco ? 7 - y : y) + 0.5) * (b.height / 8) };
}
export async function muovi(page: Page, uci: string) {
  const da = await centro(page, uci.slice(0, 2));
  await page.mouse.click(da.x, da.y);
  const a = await centro(page, uci.slice(2, 4));
  await page.mouse.click(a.x, a.y);
}

export async function allaDomanda(page: Page) {
  await expect(all(page)).toBeVisible();
  await expect(all(page)).toHaveAttribute('data-fase', /presentazione|domanda/);
  await inPiedi(page);
  if ((await fase(page)) === 'presentazione') await page.getByTestId('all-provo').click();
  await expect(all(page)).toHaveAttribute('data-fase', 'domanda');
  await giocabile(page);
}

