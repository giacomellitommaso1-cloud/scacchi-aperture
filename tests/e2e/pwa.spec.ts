import { expect, test, type Page } from '@playwright/test';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

// Aspetta che il service worker controlli la pagina e che la precache sia completa (dopo `load`).
async function aspettaPrecache(page: Page): Promise<void> {
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect
    .poll(
      () =>
        page.evaluate(async () => {
          const nomi = (await caches.keys()).filter((n) => n.includes('precache'));
          let n = 0;
          for (const nome of nomi) n += (await (await caches.open(nome)).keys()).length;
          return n;
        }),
      { timeout: 60_000, intervals: [500] },
    )
    .toBeGreaterThan(100);
}

test.describe('PWA e offline', () => {
  test.beforeEach(({ page }) => saltaPrimoAvvio(page));
  test('manifest e service worker validi', async ({ page, request }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    const href = await page.locator('link[rel="manifest"]').getAttribute('href');
    expect(href).toBe(`${BASE}manifest.webmanifest`);
    const m = await (await request.get(href!)).json();
    expect(m.name).toBeTruthy();
    expect(m.start_url.startsWith(BASE)).toBe(true);
    expect(m.scope.startsWith(BASE)).toBe(true);
    expect(m.display).toBe('standalone');
    const dim = (m.icons as { sizes: string }[]).map((i) => i.sizes);
    expect(dim).toEqual(expect.arrayContaining(['192x192', '512x512']));
    const voci = (m.icons as { sizes: string; purpose: string }[]).map((i) => `${i.sizes}/${i.purpose}`).sort();
    expect(voci).toEqual(['192x192/any', '192x192/maskable', '512x512/any', '512x512/maskable']);
    expect(m.background_color.toLowerCase()).toBe('#f7f5f0');
    expect(m.theme_color.toLowerCase()).toBe('#2f6b4f');
    for (const i of m.icons as { src: string }[]) {
      const r = await request.get(i.src);
      expect(r.status(), i.src).toBe(200);
      expect(r.headers()['content-type']).toContain('image/png');
    }
    await aspettaPrecache(page);
    const sw = await page.evaluate(async () => (await navigator.serviceWorker.getRegistration())?.scope);
    expect(sw).toContain(BASE);
    expect(errori).toEqual([]);
  });

  test('dopo il primo caricamento l\'app e i dati funzionano offline', async ({ page, context }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    await aspettaPrecache(page);
    await context.setOffline(true);
    await page.reload();
    await expect(page.locator('#titolo-pagina')).toBeVisible();
    await expect(page).toHaveTitle(/Scacchi Aperture/);
    const esiti = await page.evaluate(async () => {
      const base = '/scacchi-aperture/';
      const r: Record<string, number> = {};
      for (const f of ['data/manifest.json', 'data/sources.json', 'data/openings.json.gz', 'data/puzzles/f-amazon_attack.json.gz']) {
        r[f] = (await fetch(base + f)).status;
      }
      return r;
    });
    for (const [f, s] of Object.entries(esiti)) expect(s, f).toBe(200);
    expect(errori).toEqual([]);
  });

  test('analisi del motore offline', async ({ page, context }) => {
    await page.goto(BASE);
    await aspettaPrecache(page);
    await context.setOffline(true);
    await page.goto(`${BASE}?dev=motore`);
    await page.getByRole('button', { name: 'Analizza' }).click();
    await expect(page.getByTestId('durata')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByTestId('esito')).toHaveText('Analisi pronta');
  });

  test('avviso «Nuova versione pronta»: Più tardi lo chiude, Aggiorna attiva', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    const avviso = page.getByRole('status').filter({ hasText: 'Nuova versione pronta' });
    await expect(avviso).toHaveCount(0);
    await page.evaluate(() => window.__pwaProva!.segnalaAggiornamento());
    await expect(avviso).toBeVisible();
    // Misure (ritocchi V1-036): «Più tardi» su una riga, almeno 44 x 96 px; sul telefono l'avviso ha 8 px di margine a sinistra.
    const piuTardi = avviso.getByRole('button', { name: 'Più tardi' });
    const b = (await piuTardi.boundingBox())!;
    expect(b.height).toBeGreaterThanOrEqual(44);
    expect(b.width).toBeGreaterThanOrEqual(96);
    const righe = await piuTardi.evaluate((el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getClientRects().length; });
    expect(righe).toBe(1); // una sola riga di testo
    const a = (await avviso.boundingBox())!;
    if ((page.viewportSize()?.width ?? 0) < 600) expect(a.x).toBeCloseTo(8, 0);
    await piuTardi.click();
    await expect(avviso).toHaveCount(0);
    await page.evaluate(() => window.__pwaProva!.segnalaAggiornamento());
    await avviso.getByRole('button', { name: 'Aggiorna' }).click();
    expect(await page.evaluate(() => window.__pwaProva!.attivazioni)).toBe(1);
    expect(errori).toEqual([]);
  });
});

test.describe('primo avvio offline', () => {
  test('senza rete il passo del motore non compare e il primo avvio arriva a Oggi', async ({ page, context }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    await aspettaPrecache(page);
    await context.setOffline(true);
    await page.reload();
    const titolo = (nome: string | RegExp) => page.getByRole('heading', { level: 1, name: nome });
    await expect(titolo('Scacchi Aperture')).toBeVisible();
    await page.getByRole('button', { name: 'Inizia', exact: true }).click();
    await page.getByRole('radio', { name: /^Livello 2/ }).click();
    await page.getByRole('button', { name: 'Continua', exact: true }).click();
    await page.getByRole('radio', { name: 'Bianco' }).click();
    await page.getByRole('button', { name: 'Continua', exact: true }).click();
    await expect(titolo('Conserva i tuoi progressi')).toBeVisible(); // niente «Analisi più forte»
    await expect(page.getByText('Analisi più forte')).toHaveCount(0);
    await expect(page.getByTestId('pa-persistenza')).not.toHaveText(/Controllo/);
    const vai = page.getByRole('button', { name: 'Vai a Oggi', exact: true });
    if (await vai.count()) await vai.click(); else await page.getByRole('button', { name: 'Più tardi', exact: true }).click();
    await expect(titolo('Oggi')).toBeVisible();
    expect(errori).toEqual([]);
  });
});
