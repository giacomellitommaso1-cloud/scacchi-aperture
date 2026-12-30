// Scheda dell'apertura con le linee (H27): inglese, avanzamento, avviso delle mosse cambiate, parole, testo grande.
import { expect, test, type Page } from './csp';
import { ascolta, BASE, scegliRepertorio, seminaRipassi, senzaScorrimentoDiLato, testoDoppio } from './allenare';
import { ALBERI } from './alberi';
import { inInglese } from './lingua';
import { saltaPrimoAvvio } from './salta-primo-avvio';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import type { AlberoUnito, Opening } from '../../src/core/model/types';

test.use({ serviceWorkers: 'block' });
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

const APERTURE = (JSON.parse(gunzipSync(readFileSync('public/data/openings.json.gz')).toString()) as { openings: Opening[] }).openings;
/** L'apertura che dà il nome all'albero: la sua scheda mostra le linee. */
const schedaDi = (a: AlberoUnito) => APERTURE.find((o) => o.name === a.key)!;

async function scelta(page: Page): Promise<{ albero: AlberoUnito; id: string; apertura: Opening }> {
  const r = await scegliRepertorio(page);
  return { ...r, apertura: schedaDi(r.albero) };
}
async function apriScheda(page: Page, a: Opening) {
  await page.goto(`${BASE}#/esplora/${a.id}`);
  // Con mosse cambiate l'albero si ricalcola leggendo le posizioni: su un telefono lento serve tempo.
  await expect(page.locator('.linea-voce').first()).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('.scacchiera-radice[data-pronta="si"]')).toBeVisible();
}

test('linee: avanzamento non a zero, «Gioca l’apertura» e «Impara questa linea»', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id, apertura } = await scelta(page);
  await apriScheda(page, apertura);
  // Senza niente di studiato non c'è nulla da rigiocare.
  await expect(page.getByTestId('linee-gioca')).toHaveCount(0);
  await expect(page.locator('.linea-voce[data-stato="daIniziare"]').first()).toBeVisible();
  await expect(page.getByTestId('linea-impara')).toHaveAttribute('href', new RegExp(`repertorio=${id}&modo=impara&linea=`));
  // La linea proposta passa per l'apertura della scheda.
  const mosse = decodeURIComponent((await page.getByTestId('linea-impara').getAttribute('href'))!.split('linea=')[1]!).split(':')[1]!;
  expect(mosse.startsWith(apertura.uci.join(' '))).toBe(true);

  await seminaRipassi(page, albero, 3);
  await page.reload();
  await expect(page.locator('.linea-voce').first()).toBeVisible();
  await expect(page.locator('.linea-voce:not([data-stato="daIniziare"])').first()).toBeVisible();
  const scelta0 = page.locator('.linea-voce[aria-expanded="true"]');
  await expect(scelta0).toHaveCount(1);
  await expect(page.getByTestId('linea-dettaglio')).toContainText(/\d+ di \d+ mosse · (Da iniziare|In corso|Imparata)/);
  await expect(page.locator('.linea-quanto [aria-hidden="true"]').filter({ hasText: /^[1-9]\d*\/\d+$/ }).first()).toBeVisible();
  await expect(page.getByTestId('linee-gioca')).toHaveAttribute('href', new RegExp(`repertorio=${id}&modo=gioca`));
  // Si sceglie un'altra linea da tastiera.
  const seconda = page.locator('.linea-voce').nth(1);
  await seconda.focus();
  await page.keyboard.press('Enter');
  await expect(seconda).toHaveAttribute('aria-expanded', 'true');
  for (const l of await page.locator('.linea-voce').all()) expect((await l.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await senzaScorrimentoDiLato(page);
  await testoDoppio(page);
  await senzaScorrimentoDiLato(page);
  expect(errori).toEqual([]);
});

test('mosse cambiate che non si possono applicare: l’avviso si vede sulla scheda', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, apertura } = await scelta(page);
  // Una mia posizione oltre il nome dell'apertura, con una mossa che i dati non possono seguire.
  const nodo = albero.nodes.filter((n) => n.my && n.ply >= apertura.uci.length + 2)[0]!;
  await page.evaluate((key) => new Promise<void>((ok, ko) => {
    const r = indexedDB.open('scacchi-aperture');
    r.onerror = () => ko(r.error);
    r.onsuccess = () => {
      const tx = r.result.transaction('repertoires', 'readwrite');
      const s = tx.objectStore('repertoires');
      const g = s.getAll();
      g.onsuccess = () => { s.put({ ...g.result[0], choices: [{ key, uci: 'a2a3' }] }); };
      tx.oncomplete = () => { r.result.close(); ok(); };
      tx.onerror = () => ko(tx.error);
    };
  }), nodo.key);
  await page.reload();
  await apriScheda(page, apertura);
  await expect(page.getByTestId('linee-avviso')).toBeVisible();
  await expect(page.getByTestId('linee-avviso')).toContainText(/non si possono applicare|non si allenano/);
  expect(errori).toEqual([]);
});

test('scheda in inglese: nessun testo italiano dell’interfaccia', async ({ page }) => {
  const errori = ascolta(page);
  const { apertura } = await scelta(page);
  await inInglese(page);
  await apriScheda(page, apertura);
  await expect(page.locator('#titolo-pagina')).toHaveText(apertura.name);
  await expect(page.getByRole('link', { name: 'List' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Lines' })).toBeVisible();
  await expect(page.getByTestId('linea-impara')).toHaveText('Learn this line');
  await page.getByTestId('espl-apri-piano').click();
  await expect(page.getByTestId('piano-fatti')).toBeVisible();
  await expect(page.getByTestId('piano-fatti').getByRole('heading', { name: 'In master games, after this opening' })).toBeVisible();
  // Il testo del maestro viene dai dati (solo in italiano) ed è segnato come tale.
  const interfaccia = await page.locator('main').evaluate((m) => {
    const copia = m.cloneNode(true) as HTMLElement;
    copia.querySelectorAll('[lang="it"], .scacchiera-radice').forEach((e) => e.remove());
    return copia.textContent!;
  });
  expect(interfaccia).not.toMatch(/\b(mosse|linee|Arrocco|Bianco|Nero|Scheda|Di più|Elenco)\b/);
  await senzaScorrimentoDiLato(page);
  expect(errori).toEqual([]);
});

/** Parole dell'interfaccia (DESIGN_V3 4.0): menù, numeri, mosse, scacchiere, nomi e testo del maestro (sono dati) esclusi. */
const parole = (page: Page) => page.evaluate(() => {
  const fuori = '.solo-lettori, .espl-nomi, .linea-nome, #titolo-pagina, .barra-originale, .frase-testo, .mosse-fila, .mosse-tabella, .espl-mosse, .striscia, .espl-eco, .pos-ora, .scacchiera-radice, svg, nav';
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest(fuori) || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});

test('parole entro il tetto: scheda e Posizione, 25', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, apertura } = await scelta(page);
  await seminaRipassi(page, albero, 3);
  const entro = async () => {
    const p = await parole(page);
    expect(p.length, p.join(' ')).toBeLessThanOrEqual(25);
  };
  await apriScheda(page, apertura);
  await entro();
  await page.goto(`${BASE}#/esplora/${apertura.id}/posizione`);
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  // Sul PC le mosse stanno accanto e contano a parte.
  if (page.viewportSize()!.width < 1024) await entro();
  expect(errori).toEqual([]);
});

test('Posizione: «Allena» porta alla sessione, la striscia delle mosse salta alla posizione', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id, apertura } = await scelta(page);
  expect(ALBERI.some((a) => a.id === albero.id)).toBe(true);
  await page.goto(`${BASE}#/esplora/${apertura.id}/posizione`);
  await expect(page.getByTestId('pos-allena')).toHaveAttribute('href', new RegExp(`repertorio=${id}`));
  await page.locator('.striscia-mossa').first().click();
  await expect(page.getByTestId('pos-linea')).toHaveAttribute('data-i', '1');
  await expect(page.locator('.striscia-mossa').first()).toHaveAttribute('aria-current', 'step');
  await testoDoppio(page);
  await senzaScorrimentoDiLato(page);
  expect(errori).toEqual([]);
});
