// H37 «Disegna» (solo a tocco) e H40 pannello «?».
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';

async function apriPosizione(page: Page) {
  await page.goto(`${BASE}#/esplora`);
  const voce = page.locator('a[href^="#/esplora/"]').first();
  const href = (await voce.getAttribute('href'))!;
  await page.goto(`${BASE}${href}/posizione`);
  await expect(page.getByTestId('posizione')).toHaveAttribute('data-pronta', 'si');
  await expect(page.locator('cg-board piece').first()).toBeVisible();
}

/** Centro di una casa con il Bianco in basso. */
async function casa(page: Page, nome: string) {
  const box = (await page.locator('cg-board').boundingBox())!;
  return { x: box.x + (nome.charCodeAt(0) - 97 + 0.5) * box.width / 8, y: box.y + (8 - Number(nome[1]) + 0.5) * box.height / 8 };
}

test.beforeEach(async ({ page }) => saltaPrimoAvvio(page));

test.describe('«Disegna»', () => {
  test('sul PC senza tocco non c\'è', async ({ page }, info) => {
    test.skip(info.project.name !== 'pc', 'solo senza tocco');
    await apriPosizione(page);
    await expect(page.getByTestId('disegna')).toHaveCount(0);
  });

  test('a tocco: acceso traccia senza muovere, cancella in un tocco, si spegne uscendo', async ({ page }, info) => {
    test.skip(info.project.name === 'pc', 'solo a tocco');
    await apriPosizione(page);
    const bottone = page.getByTestId('disegna');
    await expect(bottone).toHaveAttribute('aria-pressed', 'false');
    const scacchiera = page.locator('.scacchiera').first();
    const fen = (await scacchiera.getAttribute('data-fen'))!;
    const alto = (await page.locator('cg-board').boundingBox())!.y;
    await bottone.tap();
    await expect(bottone).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByTestId('disegna-stato')).toHaveText('Disegno acceso: i pezzi non si muovono.');
    expect((await page.locator('cg-board').boundingBox())!.y).toBe(alto);
    // Un tocco su un pezzo e uno sulla casa di arrivo: due caselle, nessuna mossa.
    const turno = fen.split(' ')[1];
    const [da, a] = turno === 'w' ? ['d2', 'd4'] : ['d7', 'd5'];
    for (const c of [da!, a!]) {
      const p = await casa(page, c);
      await page.touchscreen.tap(p.x, p.y);
    }
    await expect(page.locator('.segno-utente-casa')).toHaveCount(2);
    await expect(scacchiera).toHaveAttribute('data-fen', fen);
    await page.getByTestId('disegna-cancella').tap();
    await expect(page.locator('.segno-utente-casa')).toHaveCount(0);
    await bottone.tap();
    await expect(page.getByTestId('disegna-stato')).toHaveText('Disegno spento.');
    await expect(page.getByTestId('disegna-cancella')).toHaveCount(0);
    await bottone.tap();
    await page.goto(`${BASE}#/oggi`);
    await page.goBack();
    await expect(page.getByTestId('disegna')).toHaveAttribute('aria-pressed', 'false');
  });

  test('la barra resta su una riga a 360 px', async ({ page }, info) => {
    test.skip(info.project.name !== 'telefono-piccolo', 'solo telefono stretto');
    await apriPosizione(page);
    const y = async (id: string) => { const b = (await page.getByTestId(id).boundingBox())!; return b.y + b.height / 2; };
    expect(Math.abs((await y('disegna')) - (await y('pos-gira')))).toBeLessThan(2);
    expect((await page.locator('.pos-testa').boundingBox())!.height).toBeLessThan(90);
  });
});

test.describe('scorciatoie', () => {
  test('«?» apre il pannello, Esc lo chiude; «G» poi la lettera cambia sezione', async ({ page }) => {
    await page.goto(`${BASE}#/oggi`);
    await expect(page.locator('#titolo-pagina')).toBeVisible();
    await expect(page.getByTestId('scorciatoie')).toHaveCount(0);
    await page.keyboard.press('Shift+?');
    await expect(page.getByTestId('scorciatoie')).toBeVisible();
    // Con il pannello aperto «G» poi «P» non porta via.
    await page.keyboard.press('g');
    await page.keyboard.press('p');
    await expect(page).toHaveURL(/#\/oggi$/);
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('scorciatoie')).toHaveCount(0);
    await page.keyboard.press('g');
    await page.keyboard.press('p');
    await expect(page).toHaveURL(/#\/puzzle$/);
  });

  test('nei campi di testo non si attiva nulla', async ({ page }) => {
    await page.goto(`${BASE}#/esplora`);
    const campo = page.getByRole('searchbox');
    await campo.click();
    await campo.pressSequentially('?gp');
    await expect(campo).toHaveValue('?gp');
    await expect(page.getByTestId('scorciatoie')).toHaveCount(0);
    await expect(page).toHaveURL(/#\/esplora$/);
  });
});
