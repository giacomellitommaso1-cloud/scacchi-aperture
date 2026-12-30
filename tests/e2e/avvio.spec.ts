import { TITOLO_OGGI } from './allenare';
import { test, expect } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

test('la pagina si apre senza errori in console', async ({ page }) => {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  await page.goto('/scacchi-aperture/');
  await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeVisible();
  const marcata = await page.evaluate(() => performance.getEntriesByName('app-pronta').length);
  expect(marcata).toBe(1);
  const largo = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(largo).toBe(false);
  expect(errori).toEqual([]);
});

// SPEC 5: avvio a caldo (app in cache) con CPU rallentata 4 volte entro 1,5 s. Con un repertorio scelto, il caso più pesante di «Oggi».
test('avvio a caldo entro 1,5 s con CPU rallentata 4 volte', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono', 'una sola volta');
  await page.goto('/scacchi-aperture/#/repertorio');
  await page.locator('.rep-carta:not(.rep-mio)').first().getByTestId('rep-scegli').click();
  await expect(page.getByTestId('rep-mio')).toHaveCount(1);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await page.goto('/scacchi-aperture/#/oggi');
  await page.reload(); // la pagina è ora servita dal service worker
  await expect(page.getByTestId('oggi-piano')).toBeVisible();
  expect(await page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  // Si registra il momento in cui compare il piano: `performance.now()` parte dall'inizio della navigazione.
  await page.addInitScript(() => {
    new MutationObserver((_x, o) => {
      if (!document.querySelector('[data-testid="oggi-piano"]')) return;
      (window as unknown as { pianoVisto: number }).pianoVisto = performance.now();
      o.disconnect();
    }).observe(document, { subtree: true, childList: true });
  });
  await page.reload();
  await expect(page.getByTestId('oggi-piano')).toBeVisible();
  const tempi = await page.evaluate(() => ({
    pronta: performance.getEntriesByName('app-pronta')[0]!.startTime, piano: (window as unknown as { pianoVisto: number }).pianoVisto,
  }));
  info.annotations.push({ type: 'tempi', description: JSON.stringify(tempi) });
  console.log('avvio a caldo (CPU 4x), ms:', JSON.stringify(tempi));
  expect(tempi.pronta).toBeLessThanOrEqual(1500);
  expect(tempi.piano).toBeLessThanOrEqual(1500);
});
