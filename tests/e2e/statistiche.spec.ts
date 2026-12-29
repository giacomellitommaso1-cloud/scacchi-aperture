import { expect, test, type Page, type TestInfo } from '@playwright/test';
import { all, allaDomanda, ascolta, BASE, giocabile, giusta, imparaFinoAlVoto, inPiedi, muovi, sbagliata, scegliRepertorio, senzaScorrimentoDiLato, testoDoppio } from './allenare';
import type { AlberoUnito } from '../../src/core/model/types';
import { tieniAvanzamento } from './avanzamento';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.use({ serviceWorkers: 'block' });
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

const foto = async (page: Page, info: TestInfo, n: string) => {
  if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-044/${info.project.name}-statistiche-${n}.png`, fullPage: true });
};
const apri = (page: Page) => page.goto(`${BASE}#/statistiche`);

/** Una risposta giusta e una sbagliata; restituisce la scheda sbagliata. */
async function dueRisposte(page: Page): Promise<{ male: string; albero: AlberoUnito }> {
  await tieniAvanzamento(page);
  const { albero, id } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&modo=piano&seme=1`);
  await imparaFinoAlVoto(page, albero);
  await inPiedi(page);
  await page.getByTestId('all-avanti').click();
  await allaDomanda(page);
  const male = (await all(page).getAttribute('data-scheda'))!;
  await muovi(page, await sbagliata(page, albero));
  await expect(all(page)).toHaveAttribute('data-fase', 'errore');
  return { male, albero };
}

test('senza dati: lo dice, senza numeri né grafici', async ({ page }, info) => {
  const errori = ascolta(page);
  await apri(page);
  await expect(page.getByRole('heading', { level: 1, name: 'Statistiche' })).toBeVisible();
  await expect(page.getByText('Qui vedrai i tuoi progressi dopo il primo ripasso.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Scegli un repertorio' })).toBeVisible();
  await expect(page.getByTestId('stat')).toHaveCount(0);
  await foto(page, info, 'vuote');
  await scegliRepertorio(page);
  await apri(page);
  await expect(page.getByRole('link', { name: 'Torna a Oggi' })).toBeVisible();
  expect(errori).toEqual([]);
});

test('numeri, grafico con tabella, errori frequenti, «Allena questa» e filtro', async ({ page }, info) => {
  const errori = ascolta(page);
  const { male, albero } = await dueRisposte(page);
  await apri(page);
  await expect(page.getByTestId('stat-linee')).toHaveText(/^\d+ di \d+$/);
  await expect(page.getByTestId('stat-nuove')).toHaveText(/^\d+$/);
  await expect(page.getByTestId('stat-totali')).toHaveText('Risposte date: 2. Giuste: 1.');
  await expect(page.getByTestId('stat')).not.toContainText('%');
  await expect(page.getByTestId('stat-grafico').locator('.stat-barra')).toHaveCount(28);
  const righe = page.getByRole('table').locator('tbody tr');
  await expect(righe).toHaveCount(1);
  await expect(righe.locator('td')).toHaveText(['2', '1', '1', '2']);
  await expect(page.getByTestId('stat-errore')).toHaveCount(1);
  await expect(page.getByTestId('stat-errore')).toContainText('1 errore in questa posizione');
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'piene');

  // Con il Nero non c'è nulla: zero, senza errori.
  await page.getByRole('radio', { name: 'Nero' }).click();
  await expect(page.getByTestId('stat-totali')).toHaveText('Risposte date: 0. Giuste: 0.');
  await expect(page.getByTestId('stat-errore')).toHaveCount(0);
  await page.getByRole('radio', { name: 'Tutti' }).click();

  await page.getByRole('link', { name: /^Allena questa/ }).click();
  await expect(all(page)).toHaveAttribute('data-fase', 'domanda');
  await expect(page.getByTestId('all-progresso')).toHaveText('0/1');
  // La posizione si raggiunge giocando dalla mossa 1: le mosse note prima sono passaggi.
  for (let i = 0; i < 6 && (await all(page).getAttribute('data-scheda')) !== male; i++) {
    const prima = await all(page).getAttribute('data-scheda');
    await giocabile(page);
    await muovi(page, await giusta(page, albero));
    await expect(all(page)).not.toHaveAttribute('data-scheda', prima!);
  }
  await expect(all(page)).toHaveAttribute('data-scheda', male);
  await inPiedi(page);
  await page.getByRole('button', { name: 'Esci' }).click();
  await expect(page).toHaveURL(/#\/statistiche/);
  expect(errori).toEqual([]);
});

test('dati non leggibili: messaggio e «Riprova»', async ({ page }) => {
  await scegliRepertorio(page);
  await page.route('**/data/rep/**', (r) => r.abort());
  await apri(page);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Riprova' })).toBeVisible();
  await page.unroute('**/data/rep/**');
  await page.getByRole('button', { name: 'Riprova' }).click();
  await expect(page.getByTestId('stat-vuote')).toBeVisible();
});

test('360x740 e 740x360, chiaro e scuro, testo raddoppiato', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  const errori = ascolta(page);
  await dueRisposte(page);
  for (const tema of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: tema });
    for (const [w, h] of [[360, 740], [740, 360]] as const) {
      await page.setViewportSize({ width: w, height: h });
      await apri(page);
      await expect(page.getByTestId('stat')).toBeVisible();
      await senzaScorrimentoDiLato(page);
      await foto(page, info, `${tema}-${w}x${h}`);
    }
  }
  await page.setViewportSize({ width: 360, height: 740 });
  await testoDoppio(page);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'testo-200');
  expect(errori).toEqual([]);
});
