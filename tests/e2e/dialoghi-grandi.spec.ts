// DESIGN 4.12 e 8: con il testo al 200% ogni dialogo e foglio sta nella finestra, il titolo si vede e ogni comando si
// raggiunge col dito (scorrendo il riquadro) e con la tastiera. A 360x740, 390x844 e 740x360.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { applicaUci } from '../../src/core/chess';
import { INITIAL_FEN } from '../../src/core/repertoire';
import type { Dati } from '../../src/data';
import { alternativeAlla } from '../../src/screens/albero-dati';
import type { Opening, RepertoireTree } from '../../src/core/model/types';
import { all, ascolta, BASE, giocabile, giusta, inPiedi, muovi, scegliRepertorio, testoDoppio } from './allenare';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.use({ serviceWorkers: 'block' });
test.beforeEach(async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo' && info.project.name !== 'pc', 'telefono; il PC solo per le scorciatoie');
  await saltaPrimoAvvio(page);
});
const soloTelefono = () => test.skip(test.info().project.name !== 'telefono-piccolo', 'una sola volta');

const MISURE = [[360, 740], [390, 844], [740, 360]] as const;

/** Il centro dell'elemento è in finestra e sopra non c'è altro (un campo nascosto vale per la sua etichetta). */
const inVista = (el: Element) => {
  // Le caselle da tastiera stanno sotto la scacchiera disegnata: conta solo che siano in finestra.
  if (el.getAttribute('role') === 'gridcell') {
    const c = el.getBoundingClientRect();
    return c.top >= -0.5 && c.bottom <= innerHeight + 0.5 && c.left >= -0.5 && c.right <= innerWidth + 0.5;
  }
  const b = el instanceof HTMLInputElement ? (el.closest('label') ?? el) : el;
  const r = b.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const sopra = document.elementFromPoint(x, y);
  return x >= 0 && x <= innerWidth && y >= 0 && y <= innerHeight && sopra !== null && b.contains(sopra);
};

async function controlla(page: Page, riquadro: Locator): Promise<void> {
  for (const [width, height] of MISURE) {
    const dove = `${width}x${height}`;
    await page.setViewportSize({ width, height });
    await expect(riquadro).toBeVisible();
    await page.waitForTimeout(350); // entrata del riquadro e nuova disposizione
    await riquadro.evaluate((el) => [el, ...el.querySelectorAll('*')].forEach((e) => { e.scrollTop = 0; }));
    const b = (await riquadro.boundingBox())!;
    expect(b.x, `${dove}: a sinistra`).toBeGreaterThanOrEqual(-0.5);
    expect(b.y, `${dove}: in alto`).toBeGreaterThanOrEqual(-0.5);
    expect(b.x + b.width, `${dove}: a destra`).toBeLessThanOrEqual(width + 0.5);
    expect(b.y + b.height, `${dove}: in basso`).toBeLessThanOrEqual(height + 0.5);
    await expect(riquadro.locator('h2').first(), `${dove}: titolo`).toBeInViewport({ ratio: 0.99 });
    expect(await riquadro.evaluate((el) => [el, ...el.querySelectorAll('.dialogo-corpo, .foglio-corpo')]
      .filter((e) => e.scrollWidth > e.clientWidth + 1).length), `${dove}: scorrimento di lato`).toBe(0);

    // I pulsanti di un dialogo sono in vista senza scorrere.
    for (const p of await riquadro.locator('.dialogo-azioni button').all()) expect(await p.evaluate(inVista), `${dove}: azione in vista`).toBe(true);

    const comandi = riquadro.locator('button:not([disabled]):visible, a[href]:visible');
    const n = await comandi.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      const c = comandi.nth(i);
      await c.scrollIntoViewIfNeeded();
      expect(await c.evaluate(inVista), `${dove}: col dito ${await c.evaluate((e) => { const r = e.getBoundingClientRect(); const s = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return `${e.outerHTML.slice(0, 120)} @${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} sopra: ${s?.outerHTML.slice(0, 160)}`; })}`).toBe(true);
    }
    // Tastiera: ogni comando riceve il fuoco, il fuoco resta nel riquadro ed è in vista.
    // (Nei gruppi a scelta Tab entra una volta sola: le altre voci, con tabindex -1, si scelgono con le frecce.)
    const conTab = await comandi.evaluateAll((l) => l.filter((e) => e.getAttribute('tabindex') !== '-1').map((e, i) => { e.setAttribute('data-giro', String(i)); return e; }).length);
    const visti = new Set<string>();
    for (let i = 0; i < conTab + 12 && visti.size < conTab; i++) {
      await page.keyboard.press('Tab');
      const f = await page.evaluateHandle(() => document.activeElement!);
      expect(await riquadro.evaluate((el, a) => el.contains(a), f), `${dove}: fuoco dentro, non su ${await f.evaluate((e) => (e as Element).outerHTML.slice(0, 200))}`).toBe(true);
      expect(await f.evaluate(inVista), `${dove}: fuoco in vista su ${await f.evaluate((e) => e.outerHTML.slice(0, 90))}`).toBe(true);
      const g = await f.evaluate((e) => e.getAttribute('data-giro'));
      if (g !== null) visti.add(g);
    }
    expect(visti.size, `${dove}: comandi raggiunti da tastiera`).toBe(conTab);
  }
}

const dialogo = (page: Page) => page.getByRole('alertdialog');
const foglio = (page: Page) => page.getByRole('dialog');
const vai = async (page: Page, hash: string) => {
  await page.goto(`${BASE}${hash}`);
  await expect(page.locator('#titolo-pagina')).toBeAttached();
  await testoDoppio(page);
};

test('Impostazioni: livello e importazione del backup', async ({ page }) => {
  soloTelefono();
  const errori = ascolta(page);
  await vai(page, '#/impostazioni');
  await page.getByRole('radio', { name: /^Livello 4/ }).click();
  await controlla(page, dialogo(page));
  await dialogo(page).getByRole('button', { name: 'Annulla' }).click();

  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Esporta', exact: true }).click()]);
  await page.locator('input[type=file]').setInputFiles(await file.path());
  await expect(dialogo(page)).toContainText('Backup del');
  await controlla(page, dialogo(page));
  expect(errori).toEqual([]);
});

test('Impostazioni: rimozione del motore', async ({ page }) => {
  soloTelefono();
  await page.goto(BASE);
  await expect(page.locator('#titolo-pagina')).toBeVisible();
  // Motore già scaricato: i due file nella cache (nessun byte vero).
  await page.evaluate(async () => {
    const c = await caches.open('motore-completo-19.0.2');
    for (const f of ['stockfish-19-single.js', 'stockfish-19-single.wasm']) await c.put(`${location.pathname}engine/full/${f}`, new Response('x'));
  });
  await vai(page, '#/impostazioni');
  await page.getByRole('button', { name: 'Rimuovi dal dispositivo' }).click();
  await controlla(page, dialogo(page));
});

test('indicatore del motore', async ({ page }) => {
  soloTelefono();
  await page.route('**/engine/full/wasm-*.gz', () => new Promise<void>(() => undefined)); // il download resta in corso
  await vai(page, '#/impostazioni');
  await page.getByTestId('analisi-scarica').click();
  await vai(page, '#/oggi');
  await page.getByTestId('indicatore-motore').click();
  await controlla(page, page.locator('.dialogo, .foglio'));
});

test('scorciatoie da tastiera', async ({ page }) => {
  test.skip(test.info().project.name !== 'pc', 'la voce c’è solo su PC');
  await vai(page, '#/impostazioni');
  await page.getByRole('button', { name: 'Scorciatoie da tastiera' }).click();
  await controlla(page, foglio(page));
});

test('Oggi «Cambia piano»; Repertorio «Togli»; Scheda «Cambiare repertorio?»', async ({ page }) => {
  soloTelefono();
  const errori = ascolta(page);
  const { albero } = await scegliRepertorio(page);

  await vai(page, '#/oggi');
  await page.getByRole('button', { name: 'Cambia piano' }).click();
  await controlla(page, foglio(page));
  await page.keyboard.press('Escape');

  await vai(page, '#/repertorio');
  await page.getByTestId('rep-togli').click();
  await controlla(page, dialogo(page));
  await dialogo(page).getByRole('button', { name: 'Annulla' }).click();

  const aperture = (JSON.parse(gunzipSync(readFileSync('public/data/openings.json.gz')).toString()) as { openings: Opening[] }).openings;
  const trees = (JSON.parse(gunzipSync(readFileSync('public/data/rep/2.json.gz')).toString()) as { trees: RepertoireTree[] }).trees;
  const altra = trees.filter((t) => t.color === 'w' && t.id !== albero.id).map((t) => aperture.find((a) => a.name === t.key)).find((a) => a !== undefined)!;
  await vai(page, `#/esplora/${altra.id}`);
  await page.getByTestId('rep-aggiungi').click();
  await controlla(page, dialogo(page));
  expect(errori).toEqual([]);
});

const leggi = <T,>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;

/** Il primo nodo (e albero col Bianco) con una mossa che si può davvero cambiare, trovato come fa l'app ma dal disco. */
async function primoCambio() {
  const aperture = leggi<{ openings: Opening[] }>('openings.json.gz').openings;
  const posizioni = new Map(readdirSync('public/data/pos').flatMap((f) => leggi<{ records: { key: string }[] }>(`pos/${f}`).records.map((r) => [r.key, r] as const)));
  const DATI = { aperture: async () => aperture, posizione: async (k: string) => posizioni.get(k) ?? null } as unknown as Dati;
  for (const t of leggi<{ trees: RepertoireTree[] }>('rep/2.json.gz').trees.filter((x) => x.color === 'w')) {
    const cammino = (i: number): string[] => (i === 0 ? [] : [...cammino(t.nodes[i]!.parent!), t.nodes[i]!.via!]);
    for (const [i, n] of t.nodes.entries()) {
      const figlio = t.nodes.findIndex((x) => x.parent === i);
      if (!n.my || figlio < 0) continue;
      const fen = cammino(i).reduce((f, u) => applicaUci(f, u), INITIAL_FEN);
      const a = await alternativeAlla(t, t, i, fen, [], { tolleranzaCp: 30, maxMosse: 20 }, DATI);
      if (a.offerte.length) return { t, percorso: cammino(figlio) };
    }
  }
  throw new Error('nessuna mossa da cambiare nei dati');
}

test('albero: «Spiegazione» e «Cambia mossa»', async ({ page }) => {
  soloTelefono();
  const errori = ascolta(page);
  const { t, percorso } = await primoCambio();
  await page.goto(`${BASE}#/repertorio`);
  await expect(page.getByTestId('repertorio')).toBeVisible();
  const altri = page.getByTestId('rep-mostra-altri');
  while (await altri.count()) await altri.first().click();
  await page.locator(`[data-albero="${t.id}"]`).getByTestId('rep-scegli').click();
  await page.getByTestId('rep-mio').getByTestId('rep-albero').click();
  await expect(page.locator('.alb-stato').first()).toBeVisible();
  await page.getByRole('button', { name: 'Apri tutti i rami' }).click();
  await page.locator(`[data-id="${percorso.join(' ')}"] > .alb-riga`).click();
  await testoDoppio(page);
  await page.getByTestId('alb-spiega').click();
  await controlla(page, foglio(page));
  await page.keyboard.press('Escape');
  await expect(foglio(page)).toHaveCount(0);
  await page.getByTestId('alb-cambia').click();
  await expect(page.getByTestId('alb-opzioni').locator('.alb-opzione').first()).toBeVisible();
  await controlla(page, foglio(page));
  expect(errori).toEqual([]);
});

async function inizia(page: Page): Promise<{ albero: RepertoireTree }> {
  const { albero, id } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&seme=1`);
  await page.getByTestId('all-inizia').click();
  await expect(all(page)).toHaveAttribute('data-fase', /presentazione|domanda/);
  await inPiedi(page);
  if ((await all(page).getAttribute('data-fase')) === 'presentazione') await page.getByTestId('all-provo').click();
  await giocabile(page);
  return { albero };
}

/** Porta alla domanda (una posizione nuova si presenta prima). */
async function allaDomanda(page: Page) {
  await expect(all(page)).toHaveAttribute('data-fase', /presentazione|domanda/, { timeout: 10_000 });
  await inPiedi(page);
  if ((await all(page).getAttribute('data-fase')) === 'presentazione') await page.getByTestId('all-provo').click();
  await giocabile(page);
}

/**
 * Risposta giusta e attesa della posizione dopo. A fine linea l'avversario può uscire dal repertorio (a sorte, con la
 * frequenza dei dati): lì la scheda resta la stessa finché non si torna alle proprie linee.
 */
async function rispondi(page: Page, albero: RepertoireTree) {
  const scheda = await all(page).getAttribute('data-scheda');
  const nuova = page.locator(`[data-testid="all"]:not([data-fase="fuori"]):not([data-scheda="${scheda}"])`);
  const uscito = page.locator('[data-testid="all"][data-fase="fuori"]');
  await muovi(page, await giusta(page, albero));
  await expect(nuova.or(uscito)).toBeVisible({ timeout: 10_000 });
  if (await uscito.count()) {
    await inPiedi(page);
    await page.getByTestId('all-avanti').click();
  }
  await expect(nuova).toBeVisible({ timeout: 10_000 });
}

test('allenamento: «La mossa di prima»', async ({ page }) => {
  soloTelefono();
  test.setTimeout(90_000);
  await page.clock.install();
  const { albero } = await inizia(page);
  // La mossa di prima si offre tra due ripassi: si imparano alcune posizioni e si torna dopo 40 giorni.
  for (let i = 0; i < 4; i++) {
    await allaDomanda(page);
    await rispondi(page, albero);
  }
  await page.clock.setSystemTime(Date.now() + 40 * 86_400_000);
  const indirizzo = page.url().replace(/&seme=1.*/, '&seme=1&modo=ripassa');
  await page.goto(`${BASE}#/oggi`);
  await page.goto(indirizzo);
  await allaDomanda(page);
  await rispondi(page, albero);
  await expect(page.getByTestId('all-perche-prima')).toBeVisible();
  await testoDoppio(page);
  await page.getByTestId('all-perche-prima').click();
  await controlla(page, foglio(page));
});

test('allenamento: «Uscire dall’allenamento?»', async ({ page }) => {
  soloTelefono();
  const { albero } = await inizia(page);
  await page.evaluate(() => {
    const t = IDBDatabase.prototype.transaction;
    IDBDatabase.prototype.transaction = function (this: IDBDatabase, ...a: Parameters<typeof t>) {
      if (a[1] === 'readwrite' && [a[0]].flat().includes('reviews')) throw new DOMException('pieno', 'QuotaExceededError');
      return t.apply(this, a);
    };
  });
  await muovi(page, await giusta(page, albero));
  await expect(page.getByTestId('all-messaggio')).toHaveClass(/errore/);
  await giocabile(page);
  await testoDoppio(page);
  await page.getByRole('button', { name: 'Esci' }).click();
  await controlla(page, dialogo(page));
});
