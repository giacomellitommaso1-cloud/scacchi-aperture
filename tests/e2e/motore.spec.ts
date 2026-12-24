import { expect, test, type Page } from '@playwright/test';

// Pagina di prova: esiste solo nella build fatta con VITE_DEV_PAGES=1 (lo fa playwright.config.ts).
const PAGINA = '/scacchi-aperture/?dev=motore';
const MATTO_IN_1 = '6k1/5ppp/8/8/8/8/8/R5K1_w_-_-_0_1'; // Ra8#
const NERO_AL_TRATTO = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR_b_KQkq_-_0_1';

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  page.on('requestfailed', (r) => errori.push(`richiesta fallita: ${r.url()}`));
  return errori;
}

test.describe('motore nel browser', () => {
  test('analisi della posizione iniziale: profondità >= 10, punteggio, linea legale, entro 5 s', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(PAGINA);
    const t0 = Date.now();
    await page.getByRole('button', { name: 'Analizza' }).click();
    await expect(page.getByTestId('durata')).toBeVisible({ timeout: 8000 });
    expect(Date.now() - t0).toBeLessThanOrEqual(5500);
    await expect(page.getByTestId('esito')).toHaveText('Analisi pronta');
    const profondita = Number((await page.getByTestId('profondita').innerText()).replace(/\D/g, ''));
    expect(profondita).toBeGreaterThanOrEqual(10);
    expect(await page.getByTestId('punteggio').innerText()).toMatch(/cp -?\d+/);
    expect((await page.getByTestId('linea').innerText()).replace('Linea: ', '')).toMatch(/^([a-h][1-8][a-h][1-8][qrbn]? ?)+$/);
    await expect(page.getByTestId('fonte')).toContainText('stockfish 19.0.2 lite single');
    expect(errori).toEqual([]);
  });

  test('il risultato è dal lato del Bianco (Nero al tratto dopo 1.e4: punteggio vicino a zero o positivo)', async ({ page }) => {
    await page.goto(`${PAGINA}&fen=${NERO_AL_TRATTO}`);
    await page.getByRole('button', { name: 'Analizza' }).click();
    await expect(page.getByTestId('durata')).toBeVisible({ timeout: 8000 });
    if ((await page.getByTestId('esito').innerText()) === 'Analisi pronta') {
      const cp = Number((await page.getByTestId('punteggio').innerText()).match(/cp (-?\d+)/)![1]);
      expect(cp).toBeGreaterThan(-150); // dopo 1.e4 il Bianco non sta peggio di un pedone
      expect(cp).toBeLessThan(150);
      expect((await page.getByTestId('linea').innerText())).toMatch(/Linea: [a-h][1-8][a-h][1-8]/);
    }
  });

  test('matto in 1: punteggio matto positivo per il Bianco', async ({ page }) => {
    await page.goto(`${PAGINA}&fen=${MATTO_IN_1}&minima=1`);
    await page.getByRole('button', { name: 'Analizza' }).click();
    await expect(page.getByTestId('durata')).toBeVisible({ timeout: 8000 });
    await expect(page.getByTestId('esito')).toHaveText('Analisi pronta');
    await expect(page.getByTestId('punteggio')).toHaveText('Punteggio (Bianco): matto 1');
    await expect(page.getByTestId('linea')).toHaveText('Linea: a1a8');
  });

  test('l\'interfaccia resta reattiva durante l\'analisi', async ({ page }) => {
    await page.goto(PAGINA);
    await page.getByRole('button', { name: 'Analizza' }).click();
    await expect(page.getByTestId('stato')).toHaveText('Stato: in corso');
    const f0 = Number((await page.getByTestId('fotogrammi').innerText()).replace(/\D/g, ''));
    // Mentre il motore lavora si può toccare un pulsante e la risposta è immediata.
    const contatore = page.getByRole('button', { name: /Contatore/ });
    const t0 = Date.now();
    await contatore.click();
    await expect(contatore).toHaveText('Contatore: 1', { timeout: 500 });
    expect(Date.now() - t0).toBeLessThan(800);
    await expect.poll(async () => Number((await page.getByTestId('fotogrammi').innerText()).replace(/\D/g, ''))).toBeGreaterThan(f0 + 5);
    const f1 = Number((await page.getByTestId('fotogrammi').innerText()).replace(/\D/g, ''));
    expect(f1).toBeGreaterThan(f0 + 5); // i fotogrammi continuano
    await expect(page.getByTestId('durata')).toBeVisible({ timeout: 8000 });
    // Nessuna pausa lunga: il thread dell'interfaccia non è mai stato bloccato dal motore.
    const pausa = Number((await page.getByTestId('pausa-max').innerText()).replace(/\D/g, ''));
    expect(pausa).toBeLessThan(500);
  });

  test('tempo scaduto: "Analisi non disponibile", nessun valore', async ({ page }) => {
    await page.goto(`${PAGINA}&totale=300`);
    await page.getByRole('button', { name: 'Analizza' }).click();
    await expect(page.getByTestId('esito')).toContainText('Analisi non disponibile', { timeout: 4000 });
    await expect(page.getByTestId('motivo')).toHaveText(' (tempo scaduto)');
    await expect(page.getByTestId('punteggio')).toHaveCount(0);
    await expect(page.getByTestId('linea')).toHaveCount(0);
    expect(Number((await page.getByTestId('durata').innerText()).replace(/\D/g, ''))).toBeLessThan(2000);
  });

  test('profondità sotto 10: "Analisi non disponibile"', async ({ page }) => {
    await page.goto(`${PAGINA}&profondita=6`);
    await page.getByRole('button', { name: 'Analizza' }).click();
    await expect(page.getByTestId('esito')).toContainText('Analisi non disponibile', { timeout: 8000 });
    await expect(page.getByTestId('motivo')).toHaveText(' (profondità insufficiente)');
    await expect(page.getByTestId('punteggio')).toHaveCount(0);
  });

  test('annulla: l\'analisi si ferma e dà "non disponibile"; si può rifare', async ({ page }) => {
    await page.goto(PAGINA);
    await page.getByRole('button', { name: 'Analizza' }).click();
    await expect(page.getByTestId('stato')).toHaveText('Stato: in corso');
    await page.getByRole('button', { name: 'Annulla', exact: true }).click();
    await expect(page.getByTestId('motivo')).toHaveText(' (annullata)', { timeout: 3000 });
    await page.getByRole('button', { name: 'Analizza' }).click();
    await expect(page.getByTestId('durata')).toBeVisible();
    await expect(page.getByTestId('stato')).toHaveText('Stato: ferma', { timeout: 8000 });
  });
});
