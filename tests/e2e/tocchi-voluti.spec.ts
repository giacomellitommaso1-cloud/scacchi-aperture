// Tocchi ripetuti voluti: la protezione dal doppio tocco (src/ui/tocco-ripetuto.ts) non li deve ingoiare.
// I tocchi sono col dito, a 100 ms l'uno dall'altro, ben dentro la finestra della protezione.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { allaDomanda, BASE, muovi, sbagliata, scegliRepertorio } from './allenare';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.use({ serviceWorkers: 'block' });
test.beforeEach(async ({ page }, info) => {
  test.skip(!info.project.name.startsWith('telefono'), 'tocco');
  await saltaPrimoAvvio(page);
});

const centroDi = async (l: Locator) => {
  await l.scrollIntoViewIfNeeded();
  const b = (await l.boundingBox())!;
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
};
/** Un tocco nel punto e, poco dopo, la scritta o lo stato atteso: il tocco seguente arriva comunque entro la finestra. */
async function tocca(page: Page, p: { x: number; y: number }) {
  await page.touchscreen.tap(p.x, p.y);
  await page.waitForTimeout(100);
}
const galleria = (page: Page) => page.goto(`${BASE}?dev=componenti`);

test('«Indietro» e «Avanti» ripetuti in Posizione', async ({ page }) => {
  await page.goto(`${BASE}#/esplora/`);
  await page.locator('.espl-voce').first().click();
  await page.locator('a[href$="/posizione"]').first().click();
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  const linea = page.getByTestId('pos-linea').locator('.espl-mossa');
  const mosse = await linea.count();
  // Prima avanti finché la linea ha almeno due mosse da ripercorrere.
  for (let n = mosse; n < 2; n++) {
    await page.locator('.pos-mossa').first().click();
    await expect(linea).toHaveCount(n + 1);
    await page.waitForTimeout(800);
  }
  const tutte = await linea.count();
  const indietro = await centroDi(page.getByTestId('pos-indietro'));
  await tocca(page, indietro);
  await tocca(page, indietro);
  await expect(linea).toHaveCount(tutte - 2);
  await page.waitForTimeout(800);
  const avanti = await centroDi(page.getByTestId('pos-avanti'));
  await tocca(page, avanti);
  await tocca(page, avanti);
  await expect(linea).toHaveCount(tutte);
});

test('carte delle mosse toccate in fila; un comando diverso arrivato al loro posto no', async ({ page }) => {
  await page.goto(`${BASE}#/esplora/`);
  await page.locator('.espl-voce').first().click();
  await page.locator('a[href$="/posizione"]').first().click();
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  const linea = page.getByTestId('pos-linea').locator('.espl-mossa');
  const n = await linea.count();
  const carta = page.locator('.pos-mossa').first();
  const p = await centroDi(carta);
  await page.touchscreen.tap(p.x, p.y);
  await expect(linea).toHaveCount(n + 1);
  await expect(carta).toBeVisible();
  const q = await centroDi(carta);
  expect(Math.hypot(q.x - p.x, q.y - p.y)).toBeLessThanOrEqual(48);
  await tocca(page, q);
  await expect(linea).toHaveCount(n + 2);

  await page.waitForTimeout(800);
  const r = await centroDi(carta);
  await tocca(page, r);
  await page.evaluate(({ x, y }) => {
    const b = document.createElement('button');
    b.id = 'intruso';
    b.textContent = 'Altro';
    b.style.cssText = `position:fixed;left:${x - 40}px;top:${y - 24}px;width:80px;height:48px;z-index:999`;
    b.addEventListener('click', () => { b.dataset['premuto'] = 'si'; });
    document.body.append(b);
  }, r);
  await page.touchscreen.tap(r.x, r.y);
  await page.waitForTimeout(100);
  await expect(page.locator('#intruso')).not.toHaveAttribute('data-premuto', 'si');
});

test('«+» ripetuto, poi «-» e «+»', async ({ page }) => {
  await page.goto(`${BASE}#/impostazioni`);
  const gruppo = page.getByRole('group', { name: 'Ripassi al giorno' });
  const valore = gruppo.locator('.stepper-valore');
  const n = Number(await valore.textContent());
  const meno = await centroDi(gruppo.getByRole('button', { name: /^Diminuisci/ }));
  await tocca(page, meno);
  await tocca(page, meno);
  await expect(valore).not.toHaveText(String(n));
  const sceso = Number(await valore.textContent());
  const passo = (n - sceso) / 2;
  const piu = await centroDi(gruppo.getByRole('button', { name: /^Aumenta/ }));
  await tocca(page, piu);
  await tocca(page, piu);
  await expect(valore).toHaveText(String(n));
  const giu = await centroDi(gruppo.getByRole('button', { name: /^Diminuisci/ }));
  await tocca(page, giu);
  await tocca(page, piu);
  await expect(valore).toHaveText(String(n));
  expect(passo).toBeGreaterThan(0);
});

test('interruttore acceso e spento', async ({ page }) => {
  await galleria(page);
  const s = page.getByRole('switch', { name: /Esempio: suoni/ });
  const prima = (await s.getAttribute('aria-checked'))!;
  const p = await centroDi(s);
  await tocca(page, p);
  await expect(s).not.toHaveAttribute('aria-checked', prima);
  await tocca(page, p);
  await expect(s).toHaveAttribute('aria-checked', prima);
});

test('segmentato avanti e indietro', async ({ page }) => {
  await galleria(page);
  const gruppo = page.getByRole('radiogroup', { name: 'Scelta di prova' });
  const [prima, seconda] = [gruppo.getByRole('radio', { name: 'Prima' }), gruppo.getByRole('radio', { name: 'Seconda' })];
  const a = await centroDi(prima);
  const b = await centroDi(seconda);
  await tocca(page, b);
  await tocca(page, a);
  await tocca(page, b);
  await expect(seconda).toHaveAttribute('aria-checked', 'true');
});

test('chip in fila: il vicino arrivato sotto il dito vale', async ({ page }) => {
  await galleria(page);
  const fila = page.getByTestId('elenco-fila').locator('.mosse-fila');
  const chip = fila.locator('.chip');
  const p = await centroDi(chip.nth(1));
  await tocca(page, p);
  await expect(chip.nth(1)).toHaveAttribute('aria-pressed', 'true');
  // La fila scorre (qui a mano, stretta quanto basta): il chip seguente arriva nello stesso punto.
  await fila.evaluate((f) => {
    const [, a, b] = f.querySelectorAll('.chip');
    const passo = b!.getBoundingClientRect().left - a!.getBoundingClientRect().left;
    (f as HTMLElement).style.maxWidth = '150px';
    f.scrollLeft += passo;
  });
  await page.touchscreen.tap(p.x, p.y);
  await expect(chip.nth(2)).toHaveAttribute('aria-pressed', 'true');
});

test('albero: un ramo si apre e si richiude', async ({ page }) => {
  await scegliRepertorio(page);
  await page.getByTestId('rep-albero').click();
  const id = await page.locator('[role="treeitem"][aria-expanded]').first().getAttribute('data-id');
  const ramo = page.locator(`[data-id="${id}"]`);
  const prima = (await ramo.getAttribute('aria-expanded'))!;
  const p = await centroDi(ramo.locator('> .alb-riga .alb-apri'));
  await tocca(page, p);
  await expect(ramo).not.toHaveAttribute('aria-expanded', prima);
  await tocca(page, p);
  await expect(ramo).toHaveAttribute('aria-expanded', prima);
});

test('casella di Oggi toccata due volte', async ({ page }) => {
  await scegliRepertorio(page);
  await page.goto(`${BASE}#/oggi`);
  const casella = page.getByTestId('oggi-piano').getByRole('checkbox', { name: /Posizioni nuove/ });
  await expect(casella).toBeChecked();
  // Sulla scritta (la `label` gira il clic alla casella) e poi sulla casella stessa.
  for (const bersaglio of [page.getByTestId('oggi-piano').locator('.casella-testo').nth(1), page.getByTestId('oggi-piano').locator('.casella-box').nth(1)]) {
    const p = await centroDi(bersaglio);
    await tocca(page, p);
    await expect(casella).not.toBeChecked();
    await tocca(page, p);
    await expect(casella).toBeChecked();
    await page.waitForTimeout(800);
  }
});

test('«Ripeti», «Pausa» e «Riprendi» la risposta, uno dopo l’altro', async ({ page }) => {
  const { albero, id } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&seme=1`);
  await page.getByTestId('all-inizia').click();
  await allaDomanda(page);
  await muovi(page, await sbagliata(page, albero));
  const comando = page.getByTestId('all-pausa');
  await expect(comando).toHaveText('Ripeti', { timeout: 15_000 });
  const p = await centroDi(comando);
  await tocca(page, p);
  await expect(comando).toHaveText('Pausa');
  await tocca(page, p);
  await expect(comando).toHaveText('Riprendi');
  await tocca(page, p);
  await expect(comando).not.toHaveText('Riprendi');
});
