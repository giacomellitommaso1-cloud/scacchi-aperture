// DESIGN 8: con il testo raddoppiato (i caratteri sono in rem) niente scorrimento di lato, niente etichette tagliate e i pulsanti
// restano raggiungibili, a 360x740 e 740x360.
import { expect, test } from './csp';
import { allaDomanda, BASE, muovi, sbagliata, scegliRepertorio, senzaScorrimentoDiLato, testoDoppio } from './allenare';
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

// La riga «Senza internet» cambia frase mentre la pagina è aperta: si provano tutti gli stati, imposti dal gancio di prova.
const OFFLINE = [
  ['in-preparazione', /^In preparazione/], ['pronta', /^Pronta/], ['non-riuscita', /^Non riuscita/], ['non-disponibile', null],
] as const;

test('testo raddoppiato in Impostazioni: ogni stato di «Senza internet»', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  for (const [width, height] of [[360, 740], [740, 360]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto('/scacchi-aperture/#/impostazioni');
    await expect(page.getByTestId('versione')).toBeVisible();
    await testoDoppio(page);
    for (const [stato, frase] of OFFLINE) {
      await page.evaluate((s) => window.__pwaProva!.impostaOffline(s), stato);
      const riga = page.getByTestId('impo-offline');
      await (frase ? expect(riga).toHaveText(frase) : expect(riga).toHaveCount(0));
      await senzaScorrimentoDiLato(page);
    }
  }
});

test('testo raddoppiato su PC: le voci del menu non si spezzano', async ({ page }, info) => {
  test.skip(info.project.name !== 'pc', 'una sola volta');
  await page.goto('/scacchi-aperture/#/esplora');
  await expect(page.locator('#titolo-pagina')).toBeVisible();
  await testoDoppio(page);
  await senzaScorrimentoDiLato(page);
  const spezzate = await page.locator('.nav-laterale .nav-etichetta').evaluateAll((l) => l
    .filter((e) => e.getBoundingClientRect().height > parseFloat(getComputedStyle(e).lineHeight) * 1.5 || e.scrollWidth > e.clientWidth + 1)
    .map((e) => e.textContent));
  expect(spezzate).toEqual([]);
});

test('testo raddoppiato: il segnaposto della ricerca si legge tutto', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo' && info.project.name !== 'pc', 'telefono e PC');
  await page.goto('/scacchi-aperture/#/esplora');
  const campo = page.getByRole('searchbox', { name: "Cerca un'apertura" });
  await expect(campo).toBeVisible();
  await testoDoppio(page);
  const tagliato = await campo.evaluate((e: HTMLInputElement) => {
    const s = getComputedStyle(e);
    const tela = document.createElement('canvas').getContext('2d')!;
    tela.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    return tela.measureText(e.placeholder).width - (e.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight));
  });
  expect(tagliato).toBeLessThanOrEqual(0);
});

test('testo raddoppiato in allenamento: la scacchiera resta in vista e nulla esce di lato', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  const { id, albero } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&seme=1`);
  await testoDoppio(page);
  await page.getByTestId('all-inizia').click();
  await allaDomanda(page);
  // La scacchiera riportata in vista ha fatto scorrere la pagina: il caso è proprio questo.
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
  await muovi(page, await sbagliata(page, albero));
  await expect(page.getByTestId('all')).toHaveAttribute('data-fase', 'errore');
  await expect(page.locator('.all-campo')).toBeInViewport({ ratio: 1 });
  await senzaScorrimentoDiLato(page);
  await page.getByTestId('all-riprova').scrollIntoViewIfNeeded();
  await expect(page.getByTestId('all-riprova')).toBeInViewport();
});
