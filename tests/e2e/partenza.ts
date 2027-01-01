import { expect, type Page } from './csp';

/** «Risolvi» dall'ingresso dei puzzle: la prima volta c'è la domanda sulla partenza, e si risponde «Non lo so» (1000). */
export async function premiRisolvi(page: Page): Promise<void> {
  await page.getByTestId('puz-inizia').click();
  const nonSo = page.locator('[data-partenza="non-so"]');
  await expect(nonSo.or(page.locator('.pz')).first()).toBeVisible();
  if (await nonSo.isVisible()) await nonSo.click();
}
