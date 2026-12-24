// DESIGN 8: con il testo raddoppiato (i caratteri sono in rem) niente scorrimento di lato, niente etichette tagliate e i pulsanti
// restano raggiungibili, a 360x740 e 740x360.
import { expect, test } from '@playwright/test';
import { senzaScorrimentoDiLato, testoDoppio } from './allenare';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.use({ serviceWorkers: 'block' });
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

const SCHERMATE = ['oggi', 'esplora', 'repertorio', 'puzzle', 'corso', 'statistiche', 'impostazioni', 'impostazioni/crediti'];

test('testo raddoppiato su ogni sezione', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  for (const [width, height] of [[360, 740], [740, 360]] as const) {
    await page.setViewportSize({ width, height });
    for (const s of SCHERMATE) {
      await page.goto(`/scacchi-aperture/#/${s}`);
      await expect(page.locator('#titolo-pagina')).toBeVisible();
      await testoDoppio(page);
      await senzaScorrimentoDiLato(page);
      const tagliati = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.nav-etichetta, .segmentato-parte, h1, .pulsante')]
        .filter((e) => e.checkVisibility() && e.clientWidth > 1 && e.scrollWidth > e.clientWidth + 1)
        .map((e) => e.textContent));
      expect(tagliati, `${s} ${width}x${height}`).toEqual([]);
    }
  }
});
