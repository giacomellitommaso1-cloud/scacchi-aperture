import { expect, test, type Page } from '@playwright/test';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

async function senzaScorrimento(page: Page) {
  const largo = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(largo).toBe(false);
}

test.describe('guscio', () => {
  test('navigazione giusta per ogni larghezza', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    const larghezza = page.viewportSize()!.width;
    const inferiore = page.locator('nav.nav-inferiore');
    const laterale = page.locator('nav.nav-laterale');
    if (larghezza < 600) {
      await expect(inferiore).toBeVisible();
      await expect(laterale).toBeHidden();
      await expect(inferiore.getByRole('link')).toHaveCount(5);
      const box = (await inferiore.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(64);
    } else {
      await expect(laterale).toBeVisible();
      await expect(inferiore).toBeHidden();
      await expect(laterale.getByRole('link', { name: /^(Oggi|Esplora|Repertorio|Puzzle|Corso|Statistiche|Impostazioni)/ })).toHaveCount(7);
      const box = (await laterale.boundingBox())!;
      expect(Math.round(box.width)).toBe(larghezza >= 1024 ? 232 : 88);
    }
    await expect(page.getByRole('link', { name: 'Oggi', exact: true })).toHaveAttribute('aria-current', 'page');
    await expect(page.getByRole('heading', { level: 1, name: 'Oggi' })).toBeVisible();
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('aree di tocco di almeno 44 px', async ({ page }) => {
    await page.goto(BASE);
    const nav = page.locator(page.viewportSize()!.width < 600 ? 'nav.nav-inferiore' : 'nav.nav-laterale');
    for (const link of await nav.getByRole('link').all()) {
      const b = (await link.boundingBox())!;
      expect(b.width).toBeGreaterThanOrEqual(44);
      expect(b.height).toBeGreaterThanOrEqual(44);
    }
  });

  test('passaggio tra sezioni con tocco o clic, link diretti e ricarica', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    const telefono = page.viewportSize()!.width < 600;
    const nav = page.locator(telefono ? 'nav.nav-inferiore' : 'nav.nav-laterale');
    await nav.getByRole('link', { name: /^Esplora/ }).click();
    await expect(page).toHaveURL(/#\/esplora$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Esplora' })).toBeVisible();
    await expect(nav.getByRole('link', { name: /^Esplora/ })).toHaveAttribute('aria-current', 'page');
    await nav.getByRole('link', { name: /^Puzzle/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
    if (telefono) {
      await nav.getByRole('link', { name: /^Altro/ }).click();
      await expect(page.getByRole('heading', { level: 1, name: 'Altro' })).toBeVisible();
      await page.getByRole('link', { name: 'Statistiche' }).click();
      await expect(page.getByRole('heading', { level: 1, name: 'Statistiche' })).toBeVisible();
      await expect(nav.getByRole('link', { name: /^Altro/ })).toHaveAttribute('aria-current', 'page');
    } else {
      await nav.getByRole('link', { name: /^Impostazioni/ }).click();
      await expect(page.getByRole('heading', { level: 1, name: 'Impostazioni' })).toBeVisible();
    }
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('indirizzo sconosciuto porta a Oggi; #/altro su schermi larghi porta a Oggi', async ({ page }) => {
    await page.goto(BASE + '#/non-esiste');
    await expect(page.getByRole('heading', { level: 1, name: 'Oggi' })).toBeVisible();
    await page.goto(BASE + '#/altro');
    if (page.viewportSize()!.width < 600) {
      await expect(page.getByRole('heading', { level: 1, name: 'Altro' })).toBeVisible();
    } else {
      await expect(page.getByRole('heading', { level: 1, name: 'Oggi' })).toBeVisible();
    }
  });

  test('uso da tastiera con focus visibile e scorciatoie', async ({ page }) => {
    await page.goto(BASE);
    await page.keyboard.press('Tab'); // salta al contenuto
    await expect(page.getByRole('link', { name: 'Salta al contenuto' })).toBeFocused();
    await page.keyboard.press('Tab');
    const nav = page.locator(page.viewportSize()!.width < 600 ? 'nav.nav-inferiore' : 'nav.nav-laterale');
    // sul PC il marchio viene prima delle voci
    while (!(await page.evaluate(() => document.activeElement?.getAttribute('href') === '#/esplora'))) {
      await page.keyboard.press('Tab');
    }
    const contorno = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
    expect(contorno).toBe('solid');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { level: 1, name: 'Esplora' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Esplora' })).toBeFocused();
    await page.keyboard.press('g');
    await page.keyboard.press('p');
    await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
  });

  test('nessuna etichetta della navigazione e tagliata', async ({ page }) => {
    await page.goto(BASE);
    const larghezza = page.viewportSize()!.width;
    const nav = page.locator(larghezza < 600 ? 'nav.nav-inferiore' : 'nav.nav-laterale');
    const misure = await nav.locator('.nav-etichetta, .marchio-nome').evaluateAll((els) =>
      els.filter((e) => (e as HTMLElement).offsetParent !== null).map((e) => ({
        t: e.textContent, sw: e.scrollWidth, cw: e.clientWidth,
      })));
    expect(misure.length).toBeGreaterThan(0);
    for (const m of misure) expect(m.sw, m.t ?? '').toBeLessThanOrEqual(m.cw);
    if (larghezza >= 600 && larghezza < 1024) {
      for (const link of await nav.getByRole('link').filter({ has: page.locator('.nav-etichetta') }).all()) {
        const l = (await nav.boundingBox())!;
        const e = (await link.locator('.nav-etichetta').boundingBox())!;
        expect(e.x - l.x).toBeGreaterThanOrEqual(4);
        expect(l.x + l.width - (e.x + e.width)).toBeGreaterThanOrEqual(4);
      }
    }
  });

  test('tema scuro con prefers-color-scheme: dark e tema chiaro', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(BASE);
    await page.waitForFunction(() => document.documentElement.dataset.tema === 'automatico');
    const sfondo = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await expect.poll(sfondo).toBe('rgb(20, 24, 31)');
    await page.emulateMedia({ colorScheme: 'light' });
    await expect.poll(sfondo).toBe('rgb(247, 245, 240)');
  });

  test('tema forzato prevale sul sistema; il tema automatico lascia i theme-color del sistema', async ({ page }) => {
    const sfondo = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto(BASE);
    // `avviaTema()` gira in un effetto passivo e rimette «automatico»: si aspetta, poi si forza il tema.
    await page.waitForFunction(() => document.documentElement.dataset.tema === 'automatico');
    await page.evaluate(() => document.documentElement.setAttribute('data-tema', 'scuro'));
    await expect.poll(sfondo).toBe('rgb(20, 24, 31)');
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.evaluate(() => document.documentElement.setAttribute('data-tema', 'chiaro'));
    await expect.poll(sfondo).toBe('rgb(247, 245, 240)');
    await page.evaluate(() => document.documentElement.setAttribute('data-tema', 'automatico'));
    await expect.poll(sfondo).toBe('rgb(20, 24, 31)');
    // Il tema automatico lascia ogni meta con il proprio `media` e il proprio colore (la scelta manuale si prova nella galleria).
    expect(await page.evaluate(() => [...document.querySelectorAll('meta[name="theme-color"]')].map((m) => [m.getAttribute('media'), m.getAttribute('content')]))).toEqual([
      ['(prefers-color-scheme: light)', '#2F6B4F'],
      ['(prefers-color-scheme: dark)', '#14181F'],
    ]);
  });
});

test('screenshot per la revisione di design', async ({ page }, info) => {
  test.skip(!process.env.SCREENSHOT, 'solo su richiesta (SCREENSHOT=1)');
  for (const tema of ['chiaro', 'scuro'] as const) {
    await page.emulateMedia({ colorScheme: tema === 'scuro' ? 'dark' : 'light' });
    await page.goto(BASE + '#/oggi');
    await expect(page.getByRole('heading', { level: 1, name: 'Oggi' })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `qa/screenshots/v1-034/${info.project.name}-${tema}.png` });
  }
});

test('Shift+G non fa partire la scorciatoia', async ({ page }) => {
  await page.goto(BASE);
  await page.keyboard.press('Shift+G');
  await page.keyboard.press('p');
  await expect(page.getByRole('heading', { level: 1, name: 'Oggi' })).toBeVisible();
  await page.keyboard.press('g');
  await page.keyboard.press('p');
  await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
});

test('etichette della barra tablet con testo più grande restano dentro la barra', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 600 || (page.viewportSize()?.width ?? 0) >= 1024, 'solo tablet');
  await page.goto(BASE);
  await page.addStyleTag({ content: '.nav-laterale .nav-voce { font-size: 14px !important; }' });
  const nav = page.locator('nav.nav-laterale');
  const l = (await nav.boundingBox())!;
  const e = (await nav.getByRole('link', { name: /^Impostazioni/ }).locator('.nav-etichetta').boundingBox())!;
  expect(e.x - l.x).toBeGreaterThanOrEqual(4);
  expect(l.x + l.width - (e.x + e.width)).toBeGreaterThanOrEqual(4);
});
