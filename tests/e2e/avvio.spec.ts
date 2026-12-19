import { test, expect } from '@playwright/test';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

test('la pagina si apre senza errori in console', async ({ page }) => {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  await page.goto('/scacchi-aperture/');
  await expect(page.getByRole('heading', { level: 1, name: 'Oggi' })).toBeVisible();
  const marcata = await page.evaluate(() => performance.getEntriesByName('app-pronta').length);
  expect(marcata).toBe(1);
  const largo = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(largo).toBe(false);
  expect(errori).toEqual([]);
});
