import { TITOLO_OGGI } from './allenare';
import { expect, test, type Page } from './csp';

// Primo avvio (H38). Senza service worker, così le prove partono sempre da zero.
test.use({ serviceWorkers: 'block' });

const BASE = '/scacchi-aperture/';
const CHIAVE = 'scacchi-aperture:primo-avvio';
const DUELLO = '#/duello/1.abc.3.italiana.12.5.xyz';

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

async function senzaScorrimento(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
}

async function invitoInstallazione(page: Page) {
  await page.evaluate(() => {
    window.dispatchEvent(Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
      prompt: async () => undefined,
      userChoice: Promise.resolve({ outcome: 'dismissed' }),
    }));
  });
}

const titolo = (page: Page, nome: string | RegExp) => page.getByRole('heading', { level: 1, name: nome });
const passo = (page: Page, nome: string) => expect(page.locator('.primo-avvio')).toHaveAttribute('data-passo', nome);
const oggi = (page: Page) => expect(titolo(page, TITOLO_OGGI)).toBeVisible();
const apri = async (page: Page, hash = '') => {
  await page.goto(`${BASE}${hash}`);
  await passo(page, 'benvenuto');
  await expect(titolo(page, 'Benvenuto')).toBeVisible();
};

/** Parole visibili con una lettera; i nomi delle aperture e le mosse non contano (25 per passo, DESIGN_V3 4.26). */
async function entroIlTetto(page: Page) {
  const p = await page.evaluate(() => {
    const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
    const tutte: string[] = [];
    for (let n = gira.nextNode(); n; n = gira.nextNode()) {
      const e = n.parentElement!;
      if (e.closest('.solo-lettori, .scheda-nome, .scheda-desc, .mossa-san, svg, [inert]') || !e.checkVisibility()) continue;
      tutte.push(...(n.textContent ?? '').split(/\s+/).filter((x) => /\p{L}/u.test(x)));
    }
    return tutte;
  });
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(25);
}

const leggi = (page: Page, deposito: string) => page.evaluate(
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
const profilo = (page: Page) => leggi(page, 'profile').then((p) => p[0]);

test.describe('primo avvio', () => {
  test('percorso completo: apertura, minuti, installa, archiviazione; poi non torna', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await expect(page.locator('nav')).toHaveCount(0); // niente barra durante il primo avvio
    await expect(titolo(page, 'Benvenuto')).toBeFocused();
    await expect(page.getByRole('heading', { level: 2, name: 'Sai già muovere i pezzi?' })).toBeVisible();
    await senzaScorrimento(page);
    await entroIlTetto(page);
    await invitoInstallazione(page);
    await page.getByTestId('pa-so').click();

    await passo(page, 'apertura');
    await expect(titolo(page, 'Che apertura vuoi imparare?')).toBeFocused();
    await expect(page.locator('.pa-gruppo')).toHaveCount(1); // Bianco
    await page.getByRole('radio', { name: 'Entrambi' }).click();
    await expect(page.locator('.pa-gruppo')).toHaveCount(3);
    await page.getByRole('radio', { name: 'Nero' }).click();
    await expect(page.locator('.pa-gruppo')).toHaveCount(2);
    await expect.poll(() => profilo(page).then((p) => p?.['color'])).toBe('b');
    const scelta = page.locator('.pa-gruppo').first().locator('.scheda-link').first();
    await scelta.click();
    await senzaScorrimento(page);
    await entroIlTetto(page);
    await page.getByTestId('pa-avanti').click();

    await passo(page, 'tempo');
    await expect.poll(() => leggi(page, 'repertoires').then((r) => r.map((x) => x['color']))).toEqual(['b']);
    await expect(titolo(page, 'Minuti al giorno')).toBeFocused();
    await expect(page.getByRole('radio', { name: '10' })).toHaveAttribute('aria-checked', 'true');
    await page.getByRole('radio', { name: '20' }).click();
    await expect.poll(() => profilo(page).then((p) => (p?.['plan'] as { minutes?: number } | undefined)?.minutes)).toBe(20);
    await entroIlTetto(page);
    await page.getByTestId('pa-avanti').click();

    await passo(page, 'installa');
    await page.getByTestId('pa-installa').dblclick(); // il secondo tocco non salta il passo successivo
    await passo(page, 'archivio');
    await expect(page.getByTestId('pa-persistenza')).not.toHaveText(/Controllo/);
    await entroIlTetto(page);
    if (await page.getByTestId('pa-proteggi').count()) {
      await page.getByTestId('pa-proteggi').click();
      await expect(page.getByTestId('pa-persistenza')).toHaveText(/Attivo|non ha accettato/);
    }
    await page.getByTestId('pa-fine').click();
    await oggi(page);
    await expect(titolo(page, TITOLO_OGGI)).toBeFocused(); // il fuoco non resta su BODY
    await page.reload();
    await oggi(page);
    expect(await page.evaluate((k) => localStorage.getItem(k), CHIAVE)).toBe('1');
    expect(errori).toEqual([]);
  });

  test('«Salta» chiude tutto in un tocco, da qualsiasi passo, senza salvare scelte', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await page.getByTestId('pa-so').click();
    await passo(page, 'apertura');
    await page.getByTestId('pa-salta').click();
    await oggi(page);
    await expect(titolo(page, TITOLO_OGGI)).toBeFocused();
    expect(await leggi(page, 'repertoires')).toEqual([]);
    await page.reload();
    await oggi(page);
    expect(errori).toEqual([]);
  });

  test('con la sola tastiera e in inglese', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await page.getByRole('radio', { name: 'English' }).press('Enter');
    await expect(titolo(page, 'Welcome')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await senzaScorrimento(page);
    await page.getByTestId('pa-so').press('Enter');
    await passo(page, 'apertura');
    await expect(page.locator('#titolo-pagina')).toBeFocused();
    await page.getByTestId('pa-avanti').press('Enter');
    await passo(page, 'tempo');
    await page.getByTestId('pa-avanti').press('Enter');
    await page.getByTestId('pa-fine').press('Enter');
    await expect(page.locator('.primo-avvio')).toHaveCount(0);
    expect(await profilo(page)).toMatchObject({ prefs: { lingua: 'en' } });
    expect(errori).toEqual([]);
  });

  test('ricarica a metà: si riparte dal passo, anche se un’apertura è già salvata', async ({ page }) => {
    await apri(page);
    await page.getByTestId('pa-so').click();
    await page.locator('.pa-gruppo .scheda-link').first().click();
    await page.getByTestId('pa-avanti').click();
    await passo(page, 'tempo');
    await page.reload();
    await passo(page, 'tempo');
    await page.getByTestId('pa-avanti').click();
    await page.getByTestId('pa-fine').click();
    await oggi(page);
    expect(await page.evaluate(() => sessionStorage.getItem('scacchi-aperture:primo-avvio-passo'))).toBeNull();
  });

  test('«Da dove parti» è facoltativo, dall’ultimo passo', async ({ page }) => {
    await apri(page);
    await page.getByTestId('pa-so').click();
    await page.getByTestId('pa-avanti').click();
    await page.getByTestId('pa-avanti').click();
    await page.getByTestId('pa-da-dove').click();
    await expect(page).toHaveURL(/#\/da-dove-parti$/);
    await expect(page.getByTestId('parti')).toBeVisible();
  });

  test('il link di un duello aperto prima del primo avvio non va perso', async ({ page }) => {
    await apri(page, DUELLO);
    await page.getByTestId('pa-salta').click();
    await expect(page.locator('.primo-avvio')).toHaveCount(0);
    expect(new URL(page.url()).hash).toBe(DUELLO);
  });

  test('duello e «No, insegnami»: prima Primi passi, poi il link', async ({ page }) => {
    await apri(page, DUELLO);
    await page.getByTestId('pa-insegnami').click();
    await expect(page).toHaveURL(/#\/primi-passi$/);
    await expect(page.getByTestId('passi')).toHaveAttribute('data-tappa', '1');
    await page.getByTestId('passi-so').click();
    await expect.poll(() => new URL(page.url()).hash).toBe(DUELLO);
  });

  test('si rifà dalle Impostazioni: «Salta» e «Indietro» tornano lì, senza toccare i dati', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await page.getByTestId('pa-salta').click();
    await page.goto(`${BASE}#/impostazioni`);
    const voce = page.getByRole('button', { name: 'Primo avvio' });
    const apriVoce = async () => {
      await expect(titolo(page, 'Impostazioni')).toBeVisible();
      if (!(await voce.isVisible())) await page.getByRole('button', { name: 'Avanzate' }).click();
      await voce.click();
    };
    await apriVoce();
    await passo(page, 'benvenuto');
    await page.getByTestId('pa-salta').click();
    await expect(titolo(page, 'Impostazioni')).toBeVisible();
    await apriVoce();
    await passo(page, 'benvenuto');
    await page.goBack();
    await expect(titolo(page, 'Impostazioni')).toBeVisible();
    await apriVoce();
    await page.getByTestId('pa-so').click();
    await page.getByTestId('pa-avanti').click();
    await page.getByTestId('pa-avanti').click();
    await page.getByTestId('pa-fine').click();
    await oggi(page);
    expect(await leggi(page, 'repertoires')).toEqual([]);
    expect(errori).toEqual([]);
  });

  test('360x640 con il testo al 200% e tema scuro: niente scorrimento di lato, comandi di 44 px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await apri(page);
    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    const controlla = async () => {
      await senzaScorrimento(page);
      for (const b of await page.locator('.primo-avvio button, .primo-avvio .scheda-link').all()) {
        if (!(await b.isVisible())) continue;
        expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(43.5);
      }
    };
    await controlla();
    await page.getByTestId('pa-so').click();
    await expect(page.locator('.pa-gruppo .scheda-link').first()).toBeVisible();
    await controlla();
    await page.getByTestId('pa-avanti').click();
    await controlla();
    await page.getByTestId('pa-avanti').click();
    await controlla();
  });

  test('i toast, durante il primo avvio, stanno in alto', async ({ page }) => {
    await apri(page);
    const area = await page.locator('.toast-area').evaluate((e) => { const c = getComputedStyle(e); return { top: c.top, bottom: c.bottom }; });
    expect(area.top).not.toBe('auto');
    expect(parseFloat(area.top)).toBeLessThan(100);
    await expect(page.locator('.toast-area')).toHaveCount(1);
  });
});

test('«Indietro» da Primi passi toglie il link del duello messo da parte', async ({ page }) => {
  await apri(page, DUELLO);
  await page.getByTestId('pa-insegnami').click();
  await expect(page.getByTestId('passi')).toHaveAttribute('data-tappa', '1');
  expect(await page.evaluate(() => localStorage.getItem('scacchi-aperture:duello-in-attesa'))).toContain(DUELLO);
  // Come «Indietro» verso una pagina dell'app: la schermata si smonta senza passare dai suoi pulsanti.
  await page.evaluate(() => { window.location.hash = '#/oggi'; });
  await oggi(page);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('scacchi-aperture:duello-in-attesa'))).toBeNull();
});

test('archivio lento senza il segno sul dispositivo: si aspetta, mai il primo avvio', async ({ page }) => {
  await apri(page);
  await page.getByTestId('pa-salta').click();
  await oggi(page);
  await page.evaluate(() => new Promise<void>((ok) => {
    const r = indexedDB.open('scacchi-aperture');
    r.onsuccess = () => {
      const t = r.result.transaction('repertoires', 'readwrite');
      const ts = '2026-12-20T10:00:00.000Z';
      t.objectStore('repertoires').put({ id: 'x', color: 'w', dataVersion: '1', choices: [], createdAt: ts, updatedAt: ts, deleted: false });
      t.oncomplete = () => { r.result.close(); ok(); };
    };
  }));
  // L'apertura dell'archivio risponde dopo 7 secondi.
  await page.addInitScript(() => {
    localStorage.removeItem('scacchi-aperture:primo-avvio');
    const vero = IDBOpenDBRequest.prototype.addEventListener;
    IDBOpenDBRequest.prototype.addEventListener = function (this: IDBOpenDBRequest, tipo: string, f: EventListenerOrEventListenerObject, o?: boolean | AddEventListenerOptions) {
      const lento = tipo === 'success' && typeof f === 'function' ? (e: Event) => { setTimeout(() => f.call(this, e), 7000); } : f;
      vero.call(this, tipo, lento, o);
    } as typeof vero;
  });
  await page.goto(`${BASE}#/oggi`);
  await page.reload();
  await expect(page.getByTestId('avvio-attesa')).toContainText('Sto cercando i tuoi progressi.', { timeout: 6000 });
  await expect(page.getByTestId('avvio-attesa').getByRole('button', { name: 'Riprova' })).toBeVisible();
  await expect(page.locator('.primo-avvio')).toHaveCount(0);
  await expect(titolo(page, TITOLO_OGGI)).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('.primo-avvio')).toHaveCount(0);
});
