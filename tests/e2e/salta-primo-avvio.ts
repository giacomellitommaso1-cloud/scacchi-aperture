import type { Page } from '@playwright/test';

/** Segna il primo avvio come già fatto, così le prove delle altre schermate partono da Oggi. */
export async function saltaPrimoAvvio(page: Page): Promise<void> {
  await page.addInitScript(() => localStorage.setItem('scacchi-aperture:primo-avvio', '1'));
}
