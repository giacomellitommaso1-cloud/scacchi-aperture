import { expect, test, type Page } from '@playwright/test';
import { saltaPrimoAvvio } from './salta-primo-avvio';

// Correzioni dal collaudo finale (V1-061).

const BASE = '/scacchi-aperture/';
const titolo = (page: Page, nome: string | RegExp) => page.getByRole('heading', { level: 1, name: nome });
const pulsante = (page: Page, nome: string) => page.getByRole('button', { name: nome, exact: true });

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

/** Cambio di sezione senza ricaricare la pagina. */
const vai = (page: Page, hash: string) => page.evaluate((h) => { window.location.hash = h; }, hash);

async function leggi(page: Page, deposito: 'profile' | 'repertoires'): Promise<Record<string, unknown>[]> {
  return page.evaluate(
    (s) => new Promise<Record<string, unknown>[]>((ok, ko) => {
      const r = indexedDB.open('scacchi-aperture');
      r.onerror = () => ko(r.error);
      r.onsuccess = () => {
        const g = r.result.transaction(s).objectStore(s).getAll();
        g.onsuccess = () => { r.result.close(); ok(g.result); };
        g.onerror = () => ko(g.error);
      };
    }),
    deposito,
  );
}

test.describe('primo avvio: le scelte valgono subito', () => {
  test.use({ serviceWorkers: 'block' });

  test('Livello 5 e Nero, poi Repertorio, Oggi, Allenamento ed Esplora senza ricaricare', async ({ page }) => {
    test.setTimeout(90_000);
    const errori = ascolta(page);
    // Il motore completo non si scarica: il passo si salta.
    await page.route('**/engine/full/wasm-*.gz', (r) => r.abort());
    await page.goto(BASE);
    await pulsante(page, 'Inizia').click();
    await page.getByRole('radio', { name: /^Livello 5/ }).click();
    await pulsante(page, 'Continua').click();
    await page.getByRole('radio', { name: 'Nero' }).click();
    await pulsante(page, 'Continua').click();
    const fine = titolo(page, 'Conserva i tuoi progressi');
    const motore = titolo(page, 'Analisi più forte');
    await expect(fine.or(motore)).toBeVisible();
    if (await motore.isVisible()) await pulsante(page, 'Più tardi').click();
    await expect(page.getByTestId('pa-persistenza')).not.toHaveText(/Controllo/);
    await pulsante(page, 'Vai a Oggi').or(pulsante(page, 'Più tardi')).first().click();
    await expect(titolo(page, 'Oggi')).toBeVisible();
    await page.evaluate(() => { (window as unknown as { segno: boolean }).segno = true; });

    await vai(page, '#/repertorio');
    await expect(page.getByRole('link', { name: 'Livello 5, cambia nelle impostazioni' })).toBeVisible();
    await expect(page.getByRole('radio', { name: 'Nero' })).toBeChecked();
    await page.getByRole('button', { name: /^Scegli/ }).first().click();
    await expect.poll(() => leggi(page, 'repertoires').then((r) => r.map((x) => [x.level, x.color]))).toEqual([[5, 'b']]);

    await vai(page, '#/oggi');
    await expect(page.getByTestId('oggi-vuoto')).toHaveCount(0);
    await expect(titolo(page, 'Oggi')).toBeVisible();
    await vai(page, '#/allenamento');
    await expect(titolo(page, 'Allenamento')).toBeAttached();
    await page.getByRole('button', { name: 'Inizia', exact: true }).click();
    await expect(page.locator('cg-board piece').first()).toBeVisible({ timeout: 20_000 });
    await vai(page, '#/esplora');
    await expect(page.getByRole('link', { name: /^Livello 5 · .*, cambia nelle impostazioni$/ })).toBeVisible();
    await vai(page, '#/impostazioni');
    await expect(page.getByRole('radio', { name: /^Livello 5/ })).toBeChecked();
    await expect(page.getByRole('radiogroup', { name: 'Colore da studiare' }).getByRole('radio', { name: 'Nero' })).toBeChecked();
    // La spiegazione predefinita non scelta segue il livello.
    await expect(page.getByRole('radiogroup', { name: 'Spiegazione predefinita' }).getByRole('radio', { name: 'Approfondita' })).toBeChecked();

    expect(await page.evaluate(() => (window as unknown as { segno?: boolean }).segno)).toBe(true); // mai ricaricata
    expect((await leggi(page, 'profile'))[0]).toMatchObject({ level: 5, color: 'b' });
    expect(errori.filter((e) => !/ERR_FAILED|Failed to load resource/.test(e))).toEqual([]);
  });
});

test.describe('puzzle: Indietro', () => {
  test.beforeEach(({ page }) => saltaPrimoAvvio(page));

  test('durante una serie torna ai filtri, poi alla sezione precedente', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(`${BASE}#/oggi`);
    await expect(titolo(page, 'Oggi')).toBeVisible();
    await vai(page, '#/puzzle');
    await page.getByTestId('puz-inizia').click();
    await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 1 di 5');
    await page.goBack();
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    await expect(page).toHaveURL(/#\/puzzle$/);
    // «Esci» non lascia voci in più: un solo Indietro porta a Oggi.
    await page.getByTestId('puz-inizia').click();
    await expect(page.getByTestId('puz-progresso')).toBeVisible();
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    await page.waitForTimeout(300);
    await page.goBack();
    await expect(titolo(page, 'Oggi')).toBeVisible();
    expect(errori).toEqual([]);
  });

  test('a serie finita, toccare «Puzzle» torna ai filtri senza voci doppie', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(`${BASE}#/oggi`);
    await expect(titolo(page, 'Oggi')).toBeVisible();
    await vai(page, '#/puzzle');
    await page.getByTestId('puz-inizia').click();
    for (let n = 1; n <= 5; n++) {
      await expect(page.getByTestId('puz-progresso')).toHaveText(`Puzzle ${n} di 5`);
      await page.getByTestId('puz-soluzione').click();
      // Da tastiera: il blocco del doppio tocco vale solo per tocco e clic.
      await page.getByTestId('puz-principale').press('Enter');
    }
    await expect(page.getByTestId('puz-riepilogo')).toBeVisible();
    await page.locator('a.nav-voce[href="#/puzzle"]:visible').click();
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    await page.waitForTimeout(300);
    await page.goBack();
    await expect(titolo(page, 'Oggi')).toBeVisible();
    expect(errori).toEqual([]);
  });
});

test.describe('pronta senza internet', () => {
  test.beforeEach(({ page }) => saltaPrimoAvvio(page));

  test('le Impostazioni dicono quando la preparazione è finita', async ({ page }) => {
    test.setTimeout(90_000);
    const errori = ascolta(page);
    await page.goto(`${BASE}#/impostazioni`);
    await expect(page.getByTestId('impo-offline')).toHaveText(/funziona anche senza internet/, { timeout: 60_000 });
    expect(errori).toEqual([]);
  });

  test('se la registrazione è rifiutata le Impostazioni lo dicono', async ({ page }) => {
    await page.addInitScript(() => { navigator.serviceWorker.register = () => Promise.reject(new Error('rifiutata')); });
    await page.goto(`${BASE}#/impostazioni`);
    await expect(page.getByTestId('impo-offline')).toHaveText(/^Non riuscita\./);
  });
});
