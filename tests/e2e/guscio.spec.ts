import { TITOLO_OGGI } from './allenare';
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const VOCI = ['Oggi', 'Aperture', 'Puzzle', 'Palestra', 'Partite'];

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

async function senzaScorrimento(page: Page) {
  const largo = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(largo).toBe(false);
}

test.describe('guscio', () => {
  test('navigazione giusta per ogni larghezza', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    const larghezza = page.viewportSize()!.width;
    const inferiore = page.locator('nav.nav-inferiore');
    const laterale = page.locator('nav.nav-laterale');
    if (larghezza < 600) {
      await expect(inferiore).toBeVisible();
      await expect(laterale).toBeHidden();
      await expect(inferiore.getByRole('link')).toHaveText(VOCI);
      const box = (await inferiore.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(60);
      expect(Math.round(box.y + box.height)).toBe(page.viewportSize()!.height); // in basso
    } else {
      await expect(laterale).toBeVisible();
      await expect(inferiore).toBeHidden();
      await expect(laterale.getByRole('link')).toHaveText(VOCI);
      const box = (await laterale.boundingBox())!;
      expect(Math.round(box.width)).toBe(96);
      expect(box.x).toBe(0); // a sinistra
    }
    await expect(page.getByRole('link', { name: 'Oggi', exact: true })).toHaveAttribute('aria-current', 'page');
    await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeVisible();
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('aree di tocco di almeno 44 px', async ({ page }) => {
    await page.goto(BASE);
    const nav = page.locator(page.viewportSize()!.width < 600 ? 'nav.nav-inferiore' : 'nav.nav-laterale');
    for (const link of await nav.getByRole('link').all()) {
      const b = (await link.boundingBox())!;
      expect(b.width).toBeGreaterThanOrEqual(44);
      expect(b.height).toBeGreaterThanOrEqual(44);
    }
  });

  test('passaggio tra sezioni con tocco o clic, link diretti e ricarica', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    const telefono = page.viewportSize()!.width < 600;
    const nav = page.locator(telefono ? 'nav.nav-inferiore' : 'nav.nav-laterale');
    const titolo = (name: string) => page.getByRole('heading', { level: 1, name, exact: true });
    for (const [voce, hash, h1] of [['Aperture', 'repertorio', 'Aperture'], ['Palestra', 'palestra', 'Palestra'], ['Partite', 'partite', 'Partite'], ['Puzzle', 'puzzle', 'Puzzle']] as const) {
      await nav.getByRole('link', { name: voce }).click();
      await expect(page).toHaveURL(new RegExp(`#/${hash}$`));
      await expect(titolo(h1)).toBeVisible();
      await expect(nav.getByRole('link', { name: voce })).toHaveAttribute('aria-current', 'page');
      await senzaScorrimento(page);
    }
    await page.reload();
    await expect(titolo('Puzzle')).toBeVisible();
    expect(errori).toEqual([]);
  });

  test('in inglese i titoli sono quelli del menù', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeVisible();
    // La lingua scelta sta nel profilo; la copia in `localStorage` serve al primo disegno.
    await page.evaluate(() => new Promise<void>((ok) => {
      const a = indexedDB.open('scacchi-aperture');
      a.onsuccess = () => {
        const ts = new Date().toISOString();
        const t = a.result.transaction('profile', 'readwrite');
        t.objectStore('profile').put({ id: 'profile', createdAt: ts, updatedAt: ts, deleted: false, prefs: { lingua: 'en' } });
        t.oncomplete = () => { a.result.close(); ok(); };
      };
      localStorage.setItem('scacchi-aperture:lingua', 'en');
    }));
    await page.reload();
    for (const [hash, h1] of [['repertorio', 'Openings'], ['esplora', 'Explore'], ['puzzle', 'Puzzles'], ['corso', 'Course'], ['impostazioni', 'Settings']] as const) {
      await page.goto(`${BASE}#/${hash}`);
      await expect(page.getByRole('heading', { level: 1, name: h1, exact: true })).toBeVisible();
    }
    expect(errori).toEqual([]);
  });

  test('ogni pagina di prima si raggiunge dal menù', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    const nav = page.locator(page.viewportSize()!.width < 600 ? 'nav.nav-inferiore' : 'nav.nav-laterale');
    const titolo = (name: string) => page.getByRole('heading', { level: 1, name, exact: true });
    // Corso in Palestra.
    await nav.getByRole('link', { name: 'Palestra' }).click();
    await page.getByRole('link', { name: 'Corso' }).click();
    await expect(titolo('Corso')).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Palestra' })).toHaveAttribute('aria-current', 'page');
    // Esplora in Aperture.
    await nav.getByRole('link', { name: 'Aperture' }).click();
    await page.getByRole('main').getByRole('link', { name: 'Esplora' }).click();
    await expect(titolo('Esplora')).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Aperture' })).toHaveAttribute('aria-current', 'page');
    // Impostazioni e Statistiche in Personalizza, che si apre da Oggi.
    for (const pagina of ['Impostazioni', 'Statistiche']) {
      await nav.getByRole('link', { name: 'Oggi' }).click();
      await page.getByRole('link', { name: 'Personalizza' }).click();
      await expect(titolo('Personalizza')).toBeFocused();
      await page.getByRole('main').getByRole('link', { name: pagina }).click();
      await expect(titolo(pagina)).toBeVisible();
      await expect(nav.getByRole('link', { name: 'Oggi' })).toHaveAttribute('aria-current', 'page');
    }
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('ogni rotta apre una pagina con un titolo, senza scorrimento di lato', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    for (const r of ['partite', 'serie', 'giorno', 'gara/errore', 'valuta', 'elo', 'errori-miei', 'analisi/x', 'primi-passi', 'da-dove-parti', 'personalizza/aspetto', 'palestra']) {
      await page.goto(`${BASE}#/${r}`);
      await expect(page.locator('main h1'), r).not.toBeEmpty();
      await expect(page).toHaveURL(new RegExp(`#/${r.replace(/\./g, '\\.')}$`));
      await senzaScorrimento(page);
    }
    expect(errori).toEqual([]);
  });

  test('una schermata rimandata, da un link o scritta a mano, porta a Oggi e lo dice', async ({ page }) => {
    const errori = ascolta(page);
    const frase = page.getByText('Questa schermata non è ancora pronta.');
    for (const r of ['duello/1.abc.3.xyz', 'botta', 'linea', 'errori', 'maestri']) {
      await page.goto(`${BASE}#/${r}`);
      await expect(page, r).toHaveURL(/#\/oggi$/);
      await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI }), r).toBeVisible();
      await expect(frase, r).toBeVisible();
      await page.goto(`${BASE}#/palestra`);
      await expect(frase, r).toHaveCount(0, { timeout: 6000 });
    }
    // Anche da aperta, cambiando solo l'indirizzo.
    await page.evaluate(() => { window.location.hash = '#/maestri'; });
    await expect(page).toHaveURL(/#\/oggi$/);
    await expect(frase).toBeVisible();
    expect(errori).toEqual([]);
  });

  test('indirizzo sconosciuto porta a Oggi; il vecchio #/altro porta a Personalizza', async ({ page }) => {
    await page.goto(BASE + '#/non-esiste');
    await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeVisible();
    await page.goto(BASE + '#/altro');
    await expect(page.getByRole('heading', { level: 1, name: 'Personalizza' })).toBeVisible();
    await expect(page).toHaveURL(/#\/personalizza$/);
  });

  test('uso da tastiera con focus visibile e scorciatoie', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.getByRole('link', { name: 'Personalizza' })).toBeVisible();
    await page.keyboard.press('Tab'); // salta al contenuto
    await expect(page.getByRole('link', { name: 'Salta al contenuto' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeFocused();
    await page.goto(BASE);
    await expect(page.getByRole('link', { name: 'Personalizza' })).toBeVisible();
    while (!(await page.evaluate(() => document.activeElement?.getAttribute('href') === '#/repertorio' && !!document.activeElement.closest('nav')))) {
      await page.keyboard.press('Tab');
    }
    const contorno = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
    expect(contorno).toBe('solid');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { level: 1, name: 'Aperture' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Aperture' })).toBeFocused();
    for (const [tasto, h1] of [['p', 'Puzzle'], ['l', 'Palestra'], ['t', 'Partite'], ['a', 'Aperture'], ['o', TITOLO_OGGI]] as const) {
      await page.keyboard.press('g');
      await page.keyboard.press(tasto);
      await expect(page.getByRole('heading', { level: 1, name: h1, exact: true })).toBeFocused();
    }
  });

  test('nessuna etichetta della navigazione e tagliata', async ({ page }) => {
    await page.goto(BASE);
    const larghezza = page.viewportSize()!.width;
    const nav = page.locator(larghezza < 600 ? 'nav.nav-inferiore' : 'nav.nav-laterale');
    const misure = await nav.locator('.nav-etichetta, .marchio-nome').evaluateAll((els) =>
      els.filter((e) => (e as HTMLElement).offsetParent !== null).map((e) => ({
        t: e.textContent, sw: e.scrollWidth, cw: e.clientWidth,
      })));
    expect(misure.length).toBeGreaterThan(0);
    for (const m of misure) expect(m.sw, m.t ?? '').toBeLessThanOrEqual(m.cw);
    if (larghezza >= 600 && larghezza < 1024) {
      for (const link of await nav.getByRole('link').filter({ has: page.locator('.nav-etichetta') }).all()) {
        const l = (await nav.boundingBox())!;
        const e = (await link.locator('.nav-etichetta').boundingBox())!;
        expect(e.x - l.x).toBeGreaterThanOrEqual(4);
        expect(l.x + l.width - (e.x + e.width)).toBeGreaterThanOrEqual(4);
      }
    }
  });

  test('tema scuro con prefers-color-scheme: dark e tema chiaro', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(BASE);
    await page.waitForFunction(() => document.documentElement.dataset.tema === 'automatico');
    const sfondo = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await expect.poll(sfondo).toBe('rgb(14, 25, 41)');
    await page.emulateMedia({ colorScheme: 'light' });
    await expect.poll(sfondo).toBe('rgb(243, 246, 250)');
  });

  test('tema forzato prevale sul sistema; il tema automatico lascia i theme-color del sistema', async ({ page }) => {
    const sfondo = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto(BASE);
    // `avviaTema()` gira in un effetto passivo e rimette «automatico»: si aspetta, poi si forza il tema.
    await page.waitForFunction(() => document.documentElement.dataset.tema === 'automatico');
    await page.evaluate(() => document.documentElement.setAttribute('data-tema', 'scuro'));
    await expect.poll(sfondo).toBe('rgb(14, 25, 41)');
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.evaluate(() => document.documentElement.setAttribute('data-tema', 'chiaro'));
    await expect.poll(sfondo).toBe('rgb(243, 246, 250)');
    await page.evaluate(() => document.documentElement.setAttribute('data-tema', 'automatico'));
    await expect.poll(sfondo).toBe('rgb(14, 25, 41)');
    // Il tema automatico lascia ogni meta con il proprio `media` e il proprio colore (la scelta manuale si prova nella galleria).
    expect(await page.evaluate(() => [...document.querySelectorAll('meta[name="theme-color"]')].map((m) => [m.getAttribute('media'), m.getAttribute('content')]))).toEqual([
      ['(prefers-color-scheme: light)', '#f3f6fa'],
      ['(prefers-color-scheme: dark)', '#0e1929'],
    ]);
  });
});

test('screenshot per la revisione di design', async ({ page }, info) => {
  test.skip(!process.env.SCREENSHOT, 'solo su richiesta (SCREENSHOT=1)');
  for (const tema of ['chiaro', 'scuro'] as const) {
    await page.emulateMedia({ colorScheme: tema === 'scuro' ? 'dark' : 'light' });
    await page.goto(BASE + '#/oggi');
    await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `qa/screenshots/v1-034/${info.project.name}-${tema}.png` });
  }
});

test('Shift+G non fa partire la scorciatoia', async ({ page }) => {
  await page.goto(BASE);
  await page.keyboard.press('Shift+G');
  await page.keyboard.press('p');
  await expect(page.getByRole('heading', { level: 1, name: TITOLO_OGGI })).toBeVisible();
  await page.keyboard.press('g');
  await page.keyboard.press('p');
  await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
});

test('testo al 200% a 360 px: menù e pagine nuove stanno nello schermo, voci da 44 px', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) !== 360, 'solo 360 px');
  const titolo = page.locator('main h1');
  for (const r of ['oggi', 'palestra', 'personalizza', 'partite']) {
    await page.goto(`${BASE}#/${r}`);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await expect(titolo, r).not.toBeEmpty();
    await senzaScorrimento(page);
    const nav = page.locator('nav.nav-inferiore');
    for (const link of await nav.getByRole('link').all()) {
      const b = (await link.boundingBox())!;
      expect(Math.min(b.width, b.height)).toBeGreaterThanOrEqual(44);
    }
    const tagliate = await nav.locator('.nav-etichetta').evaluateAll((l) => l.filter((e) => e.scrollWidth > e.clientWidth).map((e) => e.textContent));
    expect(tagliate, r).toEqual([]);
  }
});

test('etichette della barra tablet con testo più grande restano dentro la barra', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 600 || (page.viewportSize()?.width ?? 0) >= 1024, 'solo tablet');
  await page.goto(BASE);
  await page.addStyleTag({ content: '.nav-laterale .nav-voce { font-size: 14px !important; }' });
  const nav = page.locator('nav.nav-laterale');
  const l = (await nav.boundingBox())!;
  for (const voce of VOCI) {
    const e = (await nav.getByRole('link', { name: voce }).locator('.nav-etichetta').boundingBox())!;
    expect(e.x - l.x, voce).toBeGreaterThanOrEqual(4);
    expect(l.x + l.width - (e.x + e.width), voce).toBeGreaterThanOrEqual(4);
  }
});

test.describe('tasto Indietro con un foglio o un dialogo aperto (V1-041)', () => {
  const dialogo = (page: Page) => page.getByRole('alertdialog', { name: 'Rimuovere il motore completo?' });
  async function apriDialogo(page: Page) {
    await page.waitForTimeout(500); // oltre il blocco anti doppio tocco
    await page.getByRole('button', { name: 'Rimuovi dal dispositivo' }).click();
    await expect(dialogo(page)).toBeVisible();
  }
  /** Oggi, poi Impostazioni: un «Indietro» in più deve riportare a Oggi, con una sola pressione. */
  async function parti(page: Page) {
    await page.goto(`${BASE}#/oggi`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Motore «già scaricato» (i due file nella cache, nessun byte vero): serve un dialogo di conferma da aprire.
    await page.evaluate(async () => {
      const c = await caches.open('motore-completo-19.0.2');
      for (const f of ['stockfish-19-single.js', 'stockfish-19-single.wasm']) await c.put(`${location.pathname}engine/full/${f}`, new Response('x'));
    });
    await page.evaluate(() => { window.location.hash = '#/impostazioni/analisi'; });
    await expect(page.getByRole('heading', { level: 1, name: 'Analisi più forte' })).toBeVisible();
  }

  test('chiude solo il dialogo; chiuso col pulsante o confermato non lascia voci', async ({ page }) => {
    const errori = ascolta(page);
    await parti(page);
    await apriDialogo(page);
    await page.goBack();
    await expect(dialogo(page)).toHaveCount(0);
    await expect(page).toHaveURL(/#\/impostazioni\/analisi$/);
    await apriDialogo(page);
    await dialogo(page).getByRole('button', { name: 'Annulla' }).click();
    await apriDialogo(page);
    await dialogo(page).getByRole('button', { name: 'Rimuovi' }).click();
    await expect(dialogo(page)).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => (history.state as { strato?: number } | null)?.strato)).toBeUndefined();
    await page.goBack();
    await expect(page).toHaveURL(/#\/oggi$/);
    expect(errori).toEqual([]);
  });

  test('ricarica con il dialogo aperto: un solo «Indietro» torna alla pagina di prima', async ({ page }) => {
    await parti(page);
    await apriDialogo(page);
    await page.reload();
    await expect(page.getByRole('heading', { level: 1, name: 'Analisi più forte' })).toBeVisible();
    await expect.poll(() => page.evaluate(() => (history.state as { strato?: number } | null)?.strato)).toBeUndefined();
    await page.goBack();
    await expect(page).toHaveURL(/#\/oggi$/);
  });

  test('dialogo sopra un foglio: uno alla volta', async ({ page }) => {
    await page.goto(`${BASE}?dev=componenti`);
    await page.getByRole('button', { name: 'Apri foglio inferiore' }).click({ timeout: 20_000 });
    const foglio = page.getByRole('dialog', { name: 'Esempio: foglio inferiore' });
    await foglio.getByRole('button', { name: 'Apri dialogo sopra il foglio' }).click();
    const dlg = page.getByRole('alertdialog', { name: 'Esempio: confermi?' });
    await expect(dlg).toBeVisible();
    await page.goBack();
    await expect(dlg).toHaveCount(0);
    await expect(foglio).toBeVisible();
    await page.goBack();
    await expect(foglio).toHaveCount(0);
    await expect(page).toHaveURL(/dev=componenti/);
  });

  test('un collegamento dentro un foglio apre la pagina senza voci in più', async ({ page }) => {
    await parti(page);
    await apriDialogo(page);
    await dialogo(page).evaluate((d) => {
      const a = document.createElement('a');
      a.href = '#/esplora';
      a.textContent = 'Vai a Esplora';
      d.append(a);
    });
    await dialogo(page).getByRole('link', { name: 'Vai a Esplora' }).click();
    await expect(page).toHaveURL(/#\/esplora$/);
    await expect(dialogo(page)).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL(/#\/impostazioni\/analisi$/);
    await page.goBack();
    await expect(page).toHaveURL(/#\/oggi$/);
  });
});
