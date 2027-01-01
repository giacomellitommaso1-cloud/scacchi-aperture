import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { eserciziTappa, type TappaGenerata } from '../../src/course/generatore';
import { TITOLO_OGGI } from './allenare';
import { expect, test, type Page } from './csp';
import { inInglese } from './lingua';
import { saltaPrimoAvvio } from './salta-primo-avvio';

// Primi passi (H38): sei tappe, un esempio e tre esercizi ciascuna. Il seme sta sulla schermata, così le soluzioni si ricavano
// dallo stesso generatore.
const BASE = '/scacchi-aperture/';
const DATI = JSON.parse(readFileSync('data/manual/primi-passi.json', 'utf8')) as {
  it: Record<string, string>; en: Record<string, string>; esempi: { tappa: number; fen: string; expect: string[] }[];
};

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const radice = (page: Page) => page.getByTestId('passi');
const scacchiera = (page: Page) => page.getByTestId('scacchiera');
const avanti = (page: Page) => page.getByTestId('passi-avanti');
const casella = (page: Page, casa: string) => page.locator(`.scacchiera-cella[data-casa="${casa}"]`);

async function pronta(page: Page, tappa: number, prova: number) {
  await expect(radice(page)).toHaveAttribute('data-tappa', String(tappa));
  await expect(radice(page)).toHaveAttribute('data-prova', String(prova));
  await expect(page.locator('.scacchiera-tavola piece').first()).toBeVisible();
}

/** Mossa da tastiera: «/», la mossa, Invio. */
async function scrivi(page: Page, uci: string) {
  const campo = page.getByTestId('campo-mosse');
  if (!(await campo.isVisible())) await page.keyboard.press('/');
  const dentro = campo.getByRole('textbox');
  await dentro.fill(uci);
  await dentro.press('Enter');
}

/** Il centro di una casa sullo schermo (Bianco in basso). */
async function punto(page: Page, casa: string) {
  const b = (await page.locator('.scacchiera-tavola').boundingBox())!;
  return { x: b.x + ((casa.charCodeAt(0) - 97 + 0.5) * b.width) / 8, y: b.y + ((8 - Number(casa[1]) + 0.5) * b.height) / 8 };
}
async function tocca(page: Page, casa: string, dito: boolean) {
  const p = await punto(page, casa);
  if (dito) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
}

const matto = (fen: string): string => {
  const g = new Chess(fen);
  const m = g.moves({ verbose: true }).find((x) => x.san.endsWith('#'))!;
  return m.from + m.to + (m.promotion ?? '');
};

/** `viste`: le firme degli esercizi già proposti, che l'app evita di ripetere (le ultime 10). */
async function risolviProva(page: Page, tappa: number, i: number, dito: boolean, viste: string[]) {
  await pronta(page, tappa, i);
  if (i === 0) {
    await scrivi(page, DATI.esempi[tappa - 1]!.expect[0]!);
  } else if (tappa === 6) {
    await scrivi(page, matto((await scacchiera(page).getAttribute('data-fen'))!));
  } else {
    const seme = Number(await radice(page).getAttribute('data-seme'));
    const tre = eserciziTappa(tappa as TappaGenerata, seme, viste);
    const e = tre[i - 1]!;
    if (i === tre.length) viste.splice(0, viste.length, ...[...viste, ...tre.map((x) => x.firma)].slice(-10));
    expect((await scacchiera(page).getAttribute('data-fen'))).toBe(e.fen);
    await expect(page.getByTestId('passi-consegna')).toContainText(DATI.it[`pezzo.${e.pezzo}`]!);
    if (e.tipo === 'case') {
      // Alcune col dito (o col mouse), le altre da tastiera; l'ultima sempre col dito, che è il caso in cui il fuoco si perde.
      for (const [n, casa] of e.case.entries()) {
        if ((e.case.length - 1 - n) % 2 === 0) await tocca(page, casa, dito); else await casella(page, casa).press('Enter');
      }
      await expect(page.getByTestId('passi-frase')).toContainText(DATI.it['frase.giusto']!);
    } else {
      for (const m of e.soluzioni[0]!) await scrivi(page, m);
    }
  }
  await expect(radice(page)).toHaveAttribute('data-risolta', 'si');
  await expect(avanti(page)).toBeFocused();
  await avanti(page).press('Enter');
}

const progressi = (page: Page) => page.evaluate(() => new Promise<{ lessonId: string; state: string; completedAt?: string; completedDay?: string }[]>((ok) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onsuccess = () => {
    const g = r.result.transaction('courseProgress').objectStore('courseProgress').getAll();
    g.onsuccess = () => { r.result.close(); ok(g.result); };
  };
}));

const scorreDiLato = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

test('le sei tappe, da capo a «La prima apertura»; si ricordano e si rifanno', async ({ page }, info) => {
  test.setTimeout(150_000);
  const errori = ascolta(page);
  const dito = info.project.name.startsWith('telefono');
  await page.goto(`${BASE}#/primi-passi`);
  await pronta(page, 1, 0);
  await expect(page.getByRole('heading', { level: 2 })).toBeFocused();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText(DATI.it['tappa1.titolo']!);
  await expect(page.getByText(DATI.it['tappa1.spiegazione']!)).toBeVisible();
  await expect(page.getByText('Tappa 1 di 6')).toBeVisible();
  await expect(page.locator('nav')).toHaveCount(0);
  expect(await scorreDiLato(page)).toBe(false);
  await info.attach('tappa-1', { body: await page.screenshot(), contentType: 'image/png' });
  const viste: string[] = [];
  for (let tappa = 1; tappa <= 6; tappa++) {
    for (let i = 0; i < 4; i++) {
      await risolviProva(page, tappa, i, dito, viste);
    }
    if (tappa === 1) {
      await expect.poll(() => progressi(page)).toMatchObject([{ lessonId: 'primi-1', state: 'completata' }]);
      expect((await progressi(page))[0]!.completedDay).toMatch(/^\d{4}-\d\d-\d\d$/);
      // La ricarica riparte dalla tappa dopo.
      await page.reload();
      await pronta(page, 2, 0);
    }
  }
  await expect(radice(page)).toHaveAttribute('data-fase', 'elenco');
  await expect(page.getByRole('heading', { name: 'Ora sai muovere i pezzi.' })).toBeFocused();
  await expect(page.getByText(DATI.it['chiusura']!)).toBeVisible();
  expect((await progressi(page)).map((p) => p.lessonId).sort()).toEqual([1, 2, 3, 4, 5, 6].map((n) => `primi-${n}`));
  const prima = (await progressi(page)).find((p) => p.lessonId === 'primi-2')!.completedAt;
  await page.locator('[data-rifai="2"]').click();
  await pronta(page, 2, 0);
  await scrivi(page, DATI.esempi[1]!.expect[0]!);
  await expect(avanti(page)).toBeVisible();
  // Rifarla non sposta il giorno in cui è stata fatta.
  expect((await progressi(page)).find((p) => p.lessonId === 'primi-2')!.completedAt).toBe(prima);
  await page.goto(`${BASE}#/oggi`);
  await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeVisible(); // senza, la schermata non si rimonta
  await page.goto(`${BASE}#/primi-passi`);
  await page.getByTestId('passi-apertura').click();
  await expect(page).toHaveURL(/#\/repertorio$/);
  expect(errori).toEqual([]);
});

test('errore: il pezzo torna e c’è la frase; «So già muovere i pezzi» esce', async ({ page }) => {
  const errori = ascolta(page);
  await page.goto(`${BASE}#/primi-passi`);
  await pronta(page, 1, 0);
  const prima = await scacchiera(page).getAttribute('data-fen');
  await scrivi(page, 'g1f1'); // legale, ma l'esempio chiede torre o alfiere
  await expect(page.getByTestId('passi-frase')).toContainText(DATI.it['frase.sbagliato']!);
  await expect(scacchiera(page)).toHaveAttribute('data-fen', prima!);
  await scrivi(page, DATI.esempi[0]!.expect[0]!);
  await avanti(page).click();
  await pronta(page, 1, 1);
  const seme = Number(await radice(page).getAttribute('data-seme'));
  const e = eserciziTappa(1, seme)[0]!;
  if (e.tipo !== 'case') throw new Error('atteso «case»');
  const fuori = ['a1', 'b1', 'c1', 'd1', 'e1', 'f1', 'g1', 'h1'].find((c) => c !== e.da && !e.case.includes(c))!;
  await casella(page, fuori).press('Enter');
  await expect(page.getByTestId('passi-frase')).toContainText(DATI.it['frase.casaSbagliata']!);
  await casella(page, e.case[0]!).press('Enter');
  if (e.case.length > 1) await expect(page.getByTestId('passi-frase')).toContainText(/Ancora/);
  await expect(page.locator('[data-testid="descrizioni-segni"] li')).toHaveCount(1); // la casa toccata si sente anche
  await page.getByTestId('passi-so').click();
  await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeVisible();
  expect(await progressi(page)).toEqual([]);
  expect(errori).toEqual([]);
});

test('360x640, testo al 200%, scuro, in inglese e offline dopo il primo caricamento', async ({ page, context }) => {
  const errori = ascolta(page);
  await page.setViewportSize({ width: 360, height: 640 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto(BASE);
  await inInglese(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 60_000 }).toBe(true);
  await context.setOffline(true);
  await page.goto(`${BASE}#/primi-passi`);
  await pronta(page, 1, 0);
  await expect(page.getByText(DATI.en['tappa1.spiegazione']!)).toBeVisible();
  await expect(page.getByText(DATI.it['tappa1.spiegazione']!)).toHaveCount(0);
  await page.addStyleTag({ content: 'html { font-size: 200% }' });
  expect(await scorreDiLato(page)).toBe(false);
  for (const b of await page.locator('.passi button:visible, .passi a:visible').all()) {
    expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(43.5);
  }
  await scrivi(page, DATI.esempi[0]!.expect[0]!);
  await expect(avanti(page)).toBeVisible();
  expect(errori).toEqual([]);
});

test('360x640: la prima tappa sta nello schermo, la scacchiera non si muove e «Avanti» si vede', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto(`${BASE}#/primi-passi`);
  const viste: string[] = [];
  const scorre = () => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  const tavola = async () => Math.round((await page.locator('.scacchiera-tavola').boundingBox())!.y);
  for (let i = 0; i < 4; i++) {
    await pronta(page, 1, i);
    expect(await scorre()).toBeLessThanOrEqual(0);
    const prima = await tavola();
    if (i === 0) await scrivi(page, DATI.esempi[0]!.expect[0]!);
    else {
      const tre = eserciziTappa(1, Number(await radice(page).getAttribute('data-seme')), viste);
      const e = tre[i - 1]!;
      if (e.tipo === 'case') for (const casa of e.case) await casella(page, casa).press('Enter');
      else for (const m of e.soluzioni[0]!) await scrivi(page, m);
    }
    await expect(radice(page)).toHaveAttribute('data-risolta', 'si');
    await expect(avanti(page)).toBeInViewport({ ratio: 1 });
    // Il campo per scrivere le mosse è solo di chi usa la tastiera: si chiude prima di misurare.
    if (await page.getByTestId('campo-mosse').isVisible()) await page.getByTestId('campo-mosse').getByRole('textbox').press('Escape');
    expect(await scorre(), `prova ${i} risolta`).toBeLessThanOrEqual(0);
    expect(await tavola()).toBe(prima);
    await avanti(page).click();
  }
});
