import { expect, test, type Page } from '@playwright/test';

// Motore completo (V1-063): download a pezzi dalla build locale, uso offline, annullamento e ripresa.
// I pezzi sono quelli veri (circa 79 MB in rete locale): i test sono pesanti, quindi pochi e senza ripetizioni.
// Pagina di prova (solo build con VITE_DEV_PAGES=1): ?dev=motore, con la sezione "Motore completo".
const PAGINA = '/scacchi-aperture/?dev=motore';
const AUTO = `${PAGINA}&motore=auto`;
const WASM_BYTE = 99_169_054;
const CACHE = 'motore-completo-19.0.2';

test.describe.configure({ mode: 'serial' });

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

const stato = (page: Page) => page.getByTestId('completo-stato');

/** Aspetta che il service worker controlli la pagina (serve all'uso del motore dalla cache). */
async function aspettaControllo(page: Page): Promise<void> {
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 15_000 }).toBe(true);
}

async function dimensioniCache(page: Page): Promise<Record<string, number>> {
  return page.evaluate(async (nome) => {
    if (!(await caches.has(nome))) return {};
    const c = await caches.open(nome);
    const r: Record<string, number> = {};
    for (const k of await c.keys()) r[new URL(k.url).pathname.split('/').pop()!] = (await (await c.match(k))!.blob()).size;
    return r;
  }, CACHE);
}

async function analizza(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Analizza' }).click();
  await expect(page.getByTestId('durata')).toBeVisible({ timeout: 12_000 });
}

test.describe('motore completo', () => {
  test('scarica con avanzamento, si usa dalla cache e anche offline', async ({ page, context }) => {
    test.setTimeout(240_000);
    const errori = ascolta(page);
    await page.goto(PAGINA);
    await expect(stato(page)).toHaveText('Stato: assente');
    await expect(page.getByTestId('completo-disponibile')).toHaveText('Disponibile');
    await aspettaControllo(page);

    // Prima del download la scelta automatica usa la lite.
    await page.goto(AUTO);
    await analizza(page);
    await expect(page.getByTestId('fonte')).toContainText('lite single');

    await page.goto(PAGINA);
    await aspettaControllo(page);
    await page.getByRole('button', { name: 'Scarica motore completo' }).click();
    await expect(stato(page)).toContainText('(download attivo)');
    // L'avanzamento sale: "x di y MB, pezzi n di 5".
    await expect(page.getByTestId('completo-avanzamento')).toHaveText(/^\d+(,\d)? di 7[89](,\d)? MB, pezzi \d di 5$/);
    await expect(stato(page)).toHaveText('Stato: pronto', { timeout: 150_000 });
    await expect(page.getByTestId('completo-esito')).toHaveText('completato');
    await expect(page.getByTestId('completo-avanzamento')).toHaveText(/^7[89](,\d)? di 7[89](,\d)? MB/);

    // Nella cache: wasm intero e script; i pezzi sono stati cancellati.
    const dim = await dimensioniCache(page);
    expect(dim['stockfish-19-single.wasm']).toBe(WASM_BYTE);
    expect(dim['stockfish-19-single.js']).toBeGreaterThan(20_000);
    expect(Object.keys(dim).filter((k) => k.endsWith('.part'))).toEqual([]);

    // Il motore automatico ora usa il completo.
    await page.goto(AUTO);
    await expect(stato(page)).toHaveText('Stato: pronto');
    await aspettaControllo(page);
    await analizza(page);
    await expect(page.getByTestId('esito')).toHaveText('Analisi pronta');
    await expect(page.getByTestId('fonte')).toContainText('full single');
    expect(Number((await page.getByTestId('profondita').innerText()).replace(/\D/g, ''))).toBeGreaterThanOrEqual(10);

    // Offline: la pagina e il motore vengono dalla cache.
    await context.setOffline(true);
    await page.goto(AUTO);
    await expect(stato(page)).toHaveText('Stato: pronto');
    await analizza(page);
    await expect(page.getByTestId('fonte')).toContainText('full single');
    await expect(page.getByTestId('esito')).toHaveText('Analisi pronta');
    await context.setOffline(false);
    expect(errori.filter((e) => !/Failed to load resource|net::ERR/.test(e))).toEqual([]);

    // Un wasm rovinato: il motore completo non parte, l'analisi riparte con la lite; al secondo avvio fallito di seguito
    // lo stato diventa "non disponibile" (si torna alla lite per sempre, finché non si rimuove).
    await page.evaluate(async (nome) => {
      const c = await caches.open(nome);
      await c.put('/scacchi-aperture/engine/full/stockfish-19-single.wasm', new Response(new Uint8Array(64), { headers: { 'Content-Type': 'application/wasm' } }));
    }, CACHE);
    for (let n = 1; n <= 2; n++) {
      await page.goto(`${AUTO}&totale=9000&avvio=2000`);
      await aspettaControllo(page);
      await analizza(page);
      await expect(page.getByTestId('fonte')).toContainText('lite single');
    }
    await page.goto(PAGINA);
    await expect(stato(page)).toHaveText('Stato: non-disponibile');
    await expect(page.getByTestId('completo-disponibile')).toHaveText('Non disponibile (avvio-fallito)');

    // "Rimuovi": tutto cancellato, si può riprovare.
    await page.getByRole('button', { name: 'Rimuovi motore completo' }).click();
    await expect(stato(page)).toHaveText('Stato: assente');
    expect(await dimensioniCache(page)).toEqual({});
    await expect(page.getByTestId('completo-disponibile')).toHaveText('Disponibile');
  });
});

test.describe('motore completo: annullamento e ripresa', () => {
  // Senza service worker: la richiesta del pezzo passa tutta da `page.route`, che può fermarla.
  test.use({ serviceWorkers: 'block' });

  test('annulla durante un pezzo, poi riprende scaricando solo i pezzi mancanti', async ({ page }) => {
    test.setTimeout(180_000);
    ascolta(page);
    const richiesti: string[] = [];
    let ferma = true; // finché è vero il pezzo 2 resta in attesa
    let sblocca: () => void = () => undefined;
    const fermo = new Promise<void>((r) => { sblocca = r; });
    await page.route('**/engine/full/wasm-*.gz', async (route) => {
      const nome = route.request().url().split('/').pop()!;
      richiesti.push(nome);
      if (nome === 'wasm-2.gz' && ferma) {
        // Il pezzo 2 non arriva finché non lo si dice: l'annullamento lo interrompe.
        await fermo;
        await route.abort().catch(() => undefined);
        return;
      }
      await route.continue();
    });
    await page.goto(PAGINA);
    await expect(stato(page)).toHaveText('Stato: assente');
    await page.getByRole('button', { name: 'Scarica motore completo' }).click();
    await expect.poll(() => richiesti, { timeout: 60_000 }).toContain('wasm-2.gz');
    await expect(page.getByTestId('completo-avanzamento')).toContainText('pezzi 2 di 5');

    await page.getByRole('button', { name: 'Annulla download' }).click();
    await expect(page.getByTestId('completo-esito')).toHaveText('annullato');
    await expect(stato(page)).toHaveText('Stato: in-corso');
    await expect(page.getByTestId('completo-avanzamento')).toContainText('pezzi 2 di 5');
    ferma = false;
    sblocca();

    // Anche dopo aver ricaricato la pagina i 2 pezzi verificati ci sono ancora (sono in cache).
    await page.reload();
    await expect(stato(page)).toHaveText('Stato: in-corso');
    await expect(page.getByTestId('completo-avanzamento')).toContainText('pezzi 2 di 5');

    // Riprendi: si chiedono solo i pezzi 2, 3 e 4.
    richiesti.length = 0;
    await page.getByRole('button', { name: 'Scarica motore completo' }).click();
    await expect(stato(page)).toHaveText('Stato: pronto', { timeout: 120_000 });
    expect(richiesti).toEqual(['wasm-2.gz', 'wasm-3.gz', 'wasm-4.gz']);
    expect((await dimensioniCache(page))['stockfish-19-single.wasm']).toBe(WASM_BYTE);
    await page.getByRole('button', { name: 'Rimuovi motore completo' }).click();
    await expect(stato(page)).toHaveText('Stato: assente');
  });
});
