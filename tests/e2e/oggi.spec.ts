import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test';
import { all, ascolta, BASE, imparaFinoAlVoto, scegliRepertorio, senzaScorrimentoDiLato, testoDoppio } from './allenare';
import { tieniAvanzamento } from './avanzamento';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.use({ serviceWorkers: 'block' });
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

const foto = async (page: Page, info: TestInfo, n: string) => {
  if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-044/${info.project.name}-oggi-${n}.png`, fullPage: true });
};
const piano = (page: Page) => page.getByTestId('oggi-piano');
const apri = (page: Page) => page.goto(`${BASE}#/oggi`);
/** Nuove posizioni proposte, lette dalla riga di sintesi. */
const nuove = async (page: Page) => Number(/(\d+) posizioni nuove/.exec((await page.getByTestId('oggi-sintesi').textContent())!)![1]);

/** Il primo voto in Allenamento: la prima mossa nuova, imparata. */
async function unaRisposta(page: Page) {
  await tieniAvanzamento(page);
  const { albero, id } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&modo=piano&seme=1`);
  await imparaFinoAlVoto(page, albero);
}

test('primo avvio: senza repertorio una sola proposta, sceglierlo', async ({ page }, info) => {
  const errori = ascolta(page);
  await apri(page);
  await expect(page.getByRole('heading', { level: 1, name: 'Oggi' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Costruisci il tuo repertorio' })).toBeVisible();
  await expect(piano(page)).toHaveCount(0);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'vuoto');
  await page.getByRole('link', { name: 'Scegli un repertorio' }).click();
  await expect(page).toHaveURL(/#\/repertorio/);
  expect(errori).toEqual([]);
});

test('piano di oggi: scelta delle parti, «Cambia piano», avvio', async ({ page }, info) => {
  const errori = ascolta(page);
  await scegliRepertorio(page);
  await apri(page);
  await expect(piano(page)).toBeVisible();
  const n = await nuove(page);
  expect(n).toBeGreaterThan(0);
  await expect(page.getByTestId('oggi-sintesi')).toContainText(/circa [1-9]\d* min/);
  await expect(page.getByTestId('oggi-stima')).toContainText('stima');
  // Il totale è la somma delle voci mostrate (parti spuntate e deviazione).
  const minuti = async (dove: Locator) => Number(/circa (\d+) min/.exec((await dove.textContent())!)![1]);
  expect(await minuti(page.getByTestId('oggi-sintesi')))
    .toBe(await minuti(page.getByRole('checkbox', { name: /Posizioni nuove/ }).locator('xpath=ancestor::label')) + await minuti(page.getByTestId('oggi-fuori')));
  // Senza ripassi si avviano le sole nuove; togliendo la spunta non parte nulla e lo si dice.
  await expect(piano(page).getByRole('link', { name: 'Inizia le nuove' })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: /Ripassi in scadenza: 0/ })).toBeDisabled();
  await page.getByRole('checkbox', { name: /Posizioni nuove/ }).press(' ');
  await expect(page.getByTestId('oggi-sintesi')).toContainText('circa 0 min');
  await expect(piano(page).getByText('Scegli almeno una delle due parti.')).toBeVisible();
  await page.getByRole('checkbox', { name: /Posizioni nuove/ }).press(' ');
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'piano');

  await piano(page).getByRole('button', { name: 'Cambia piano' }).click();
  await page.getByRole('button', { name: 'Diminuisci: Posizioni nuove al giorno' }).click();
  await page.getByRole('button', { name: 'Fatto' }).click();
  await expect.poll(() => nuove(page)).toBe(n - 1);
  // Chiudendo il foglio la cronologia torna indietro in modo asincrono: una ricarica nello stesso istante verrebbe annullata.
  await page.waitForTimeout(300);
  await page.reload();
  await expect.poll(() => nuove(page)).toBe(n - 1);
  await piano(page).getByRole('link', { name: 'Inizia le nuove' }).click();
  await expect(page).toHaveURL(/#\/allenamento\?modo=impara/);
  await expect(all(page)).toBeVisible();
  expect(errori).toEqual([]);
});

test('a fine giornata: «Hai finito», «Impara nuove linee» e «Ancora 5 minuti»', async ({ page }, info) => {
  const errori = ascolta(page);
  await unaRisposta(page);
  await apri(page);
  await expect(page.getByTestId('oggi-progressi')).toContainText(/di \d+ linee imparate/);
  await piano(page).getByRole('button', { name: 'Cambia piano' }).click();
  const meno = page.getByRole('button', { name: 'Diminuisci: Posizioni nuove al giorno' });
  while (await meno.isEnabled()) await meno.click();
  await page.getByRole('button', { name: 'Fatto' }).click();
  await expect(page.getByRole('heading', { name: 'Hai finito per oggi' })).toBeVisible();
  await expect(page.getByTestId('oggi-prossimo')).toContainText('Prossimo ripasso:');
  await expect(page.getByRole('link', { name: 'Ancora 5 minuti' })).toBeVisible();
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'finito');
  await page.getByRole('link', { name: 'Impara nuove linee' }).click();
  await expect(all(page)).toBeVisible();
  await expect(all(page)).toHaveAttribute('data-fase', /presentazione|domanda/);
  // «Ancora 5 minuti» supera il limite del giorno: la sessione parte con altre posizioni.
  await apri(page);
  await page.getByRole('link', { name: 'Ancora 5 minuti' }).click();
  await expect(page).toHaveURL(/ancora=1/);
  await expect(all(page)).toHaveAttribute('data-fase', /presentazione|domanda/);
  expect(errori).toEqual([]);
});

test('cambio di giorno con l’app aperta: il piano si rifà', async ({ page }) => {
  const errori = ascolta(page);
  await page.clock.install({ time: new Date('2026-03-10T10:00:00') });
  await page.clock.resume();
  await unaRisposta(page);
  await apri(page);
  await expect(piano(page)).toBeVisible();
  // Cinque nuove al giorno (10 minuti): una è già stata imparata.
  await expect.poll(() => nuove(page)).toBe(4);
  await page.clock.setSystemTime(new Date('2026-03-11T00:05:00'));
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect.poll(() => nuove(page)).toBe(5);
  expect(errori).toEqual([]);
});

test('promemoria del backup: compare dopo un ripasso e «Più tardi» lo toglie per oggi', async ({ page }, info) => {
  const errori = ascolta(page);
  await page.clock.install({ time: new Date('2026-03-10T10:00:00') });
  await page.clock.resume();
  await unaRisposta(page);
  await apri(page);
  // Il primo giorno di uso non si chiede la copia.
  await expect(piano(page)).toBeVisible();
  await expect(page.getByTestId('oggi-backup')).toHaveCount(0);
  await page.clock.setSystemTime(new Date('2026-03-11T10:00:00'));
  await page.reload();
  await expect(page.getByTestId('oggi-backup')).toContainText('Non hai ancora salvato una copia dei tuoi progressi.');
  await foto(page, info, 'backup');
  await page.getByRole('button', { name: 'Più tardi' }).click();
  await expect(page.getByTestId('oggi-backup')).toHaveCount(0);
  await page.reload();
  await expect(piano(page)).toBeVisible();
  await expect(page.getByTestId('oggi-backup')).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('dati non leggibili: messaggio e «Riprova»', async ({ page }, info) => {
  await scegliRepertorio(page);
  await page.route('**/data/rep/**', (r) => r.abort());
  await apri(page);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Riprova' })).toBeVisible();
  await foto(page, info, 'dati-non-leggibili');
  await page.unroute('**/data/rep/**');
  await page.getByRole('button', { name: 'Riprova' }).click();
  await expect(piano(page)).toBeVisible();
});

test('360x740 e 740x360, chiaro e scuro, testo raddoppiato', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  const errori = ascolta(page);
  await unaRisposta(page);
  for (const tema of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: tema });
    for (const [w, h] of [[360, 740], [740, 360]] as const) {
      await page.setViewportSize({ width: w, height: h });
      await apri(page);
      await expect(piano(page)).toBeVisible();
      await senzaScorrimentoDiLato(page);
      await foto(page, info, `${tema}-${w}x${h}`);
    }
  }
  await page.setViewportSize({ width: 360, height: 740 });
  // «Inizia» è in vista senza scorrere.
  await expect(piano(page).locator('.pulsante-primario')).toBeInViewport({ ratio: 1 });
  await testoDoppio(page);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'testo-200');
  expect(errori).toEqual([]);
});
