import { expect, test, type Page } from '@playwright/test';

// Primo avvio (V1-037). Senza service worker, così `page.route` vede le richieste dei pezzi del motore
// e il download si può fermare o far fallire senza scaricare 79 MB.
test.use({ serviceWorkers: 'block', deviceScaleFactor: 2 });

const BASE = '/scacchi-aperture/';
const CHIAVE = 'scacchi-aperture:primo-avvio';

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

async function senzaScorrimento(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
}

/** Tiene fermi i pezzi del motore finché non si chiama `rilascia`. */
async function fermaPezzi(page: Page): Promise<() => void> {
  let rilascia: () => void = () => undefined;
  const attesa = new Promise<void>((r) => { rilascia = r; });
  await page.route('**/engine/full/wasm-*.gz', async (route) => {
    await attesa;
    await route.abort().catch(() => undefined);
  });
  return rilascia;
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
const pulsante = (page: Page, nome: string) => page.getByRole('button', { name: nome, exact: true });
/** Ultimo passo: «Più tardi» se la persistenza non è attiva, «Vai a Oggi» se lo è già o il browser non la offre. */
async function finePersistenza(page: Page) {
  await expect(titolo(page, 'Conserva i tuoi progressi')).toBeVisible();
  await expect(page.getByTestId('pa-persistenza')).not.toHaveText(/Controllo/);
  const vai = pulsante(page, 'Vai a Oggi');
  if (await vai.count()) await vai.click(); else await pulsante(page, 'Più tardi').click();
}
const oggi = (page: Page) => expect(titolo(page, 'Oggi')).toBeVisible();

async function profilo(page: Page) {
  return page.evaluate(
    () => new Promise<Record<string, unknown> | undefined>((ok, ko) => {
      const r = indexedDB.open('scacchi-aperture');
      r.onerror = () => ko(r.error);
      r.onsuccess = () => {
        const g = r.result.transaction('profile').objectStore('profile').get('profile');
        g.onsuccess = () => { r.result.close(); ok(g.result); };
        g.onerror = () => ko(g.error);
      };
    }),
  );
}

test.describe('primo avvio', () => {
  test('percorso completo, download in background, ricarica senza primo avvio', async ({ page }) => {
    const errori = ascolta(page);
    const rilascia = await fermaPezzi(page);
    await page.goto(BASE);
    await expect(titolo(page, 'Scacchi Aperture')).toBeVisible();
    await expect(page.locator('nav')).toHaveCount(0); // niente barra durante il primo avvio
    await senzaScorrimento(page);
    await invitoInstallazione(page);
    await pulsante(page, 'Inizia').click();

    // Livello: «Continua» è spento finché non si sceglie, con il motivo leggibile.
    await expect(titolo(page, 'Come giochi oggi?')).toBeVisible();
    await expect(page.getByText('Scegli un livello')).toBeVisible();
    await expect(pulsante(page, 'Continua')).toHaveAttribute('aria-disabled', 'true');
    // Scelta singola vera: gruppo di pulsanti di scelta, nessuna freccia, la spunta solo sulla scheda scelta.
    await expect(page.getByRole('radiogroup', { name: 'Livello' })).toBeVisible();
    await expect(page.getByRole('radio', { name: /^Livello \d · / })).toHaveCount(5);
    await expect(page.locator('.scheda-scelta .icona')).toHaveCount(0);
    await page.getByRole('radio', { name: /^Livello 2 · 1000-1399/ }).click();
    await expect(page.getByRole('radio', { name: /^Livello 2/ })).toBeChecked();
    await expect(page.getByRole('radio', { name: /^Livello 3/ })).not.toBeChecked();
    await expect(page.locator('.scheda-scelta .icona')).toHaveCount(1);
    await expect.poll(() => profilo(page).then((p) => p?.level)).toBe(2); // salvato subito, prima di «Continua»
    await senzaScorrimento(page);
    await pulsante(page, 'Continua').click();

    await expect(titolo(page, /colore/)).toBeVisible();
    await page.getByRole('radio', { name: 'Nero' }).click();
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('b');
    await pulsante(page, 'Continua').click();

    // Analisi più forte: dimensione dai dati, consiglio Wi-Fi, «Più tardi» presente.
    await expect(titolo(page, 'Analisi più forte')).toBeVisible();
    await expect(page.getByTestId('pa-dettaglio-motore')).toHaveText(/^Circa \d+ MB\. (Meglio con il Wi-Fi\.|Stai usando i dati del telefono)/);
    await expect(pulsante(page, 'Più tardi')).toBeVisible();
    await expect(pulsante(page, 'Scarica il motore completo')).toBeFocused();
    await pulsante(page, 'Scarica il motore completo').dblclick(); // doppio tocco: il secondo non salta il passo successivo

    // Il download continua: si passa a Installa (c'era l'invito del browser) e poi alla persistenza.
    await expect(titolo(page, /Installa/)).toBeVisible();
    await page.waitForTimeout(600);
    await expect(titolo(page, /Installa/)).toBeVisible();
    await expect(page.getByTestId('indicatore-motore')).toBeVisible();
    await pulsante(page, 'Installa').dblclick();
    await expect(titolo(page, 'Conserva i tuoi progressi')).toBeVisible();
    await expect(pulsante(page, 'Proteggi i progressi')).toBeVisible();
    await pulsante(page, 'Proteggi i progressi').click();
    await expect(page.getByTestId('pa-persistenza')).toHaveText(/Fatto|non ha accettato/);
    await pulsante(page, 'Vai a Oggi').click();
    await oggi(page);
    await expect(titolo(page, 'Oggi')).toBeFocused(); // il fuoco non resta su BODY
    await senzaScorrimento(page);

    // Indicatore: area di tocco 44 px, apre foglio (telefono) o dialogo (tablet e PC) con barra, MB e «Annulla download».
    const ind = page.getByTestId('indicatore-motore');
    const b = (await ind.boundingBox())!;
    expect(b.width).toBeGreaterThanOrEqual(44);
    expect(b.height).toBeGreaterThanOrEqual(44);
    expect(page.viewportSize()!.width - (b.x + b.width)).toBeLessThanOrEqual(20); // a destra
    await ind.click();
    const largo = page.viewportSize()!.width >= 600;
    await expect(page.locator(largo ? '.dialogo' : '.foglio')).toBeVisible();
    await expect(page.locator(largo ? '.dialogo' : '.foglio')).toHaveAttribute('aria-modal', 'true');
    if (largo) await expect(pulsante(page, 'Chiudi')).toHaveClass(/pulsante-primario/); // «Chiudi» primario, «Annulla download» secondario
    await expect(pulsante(page, 'Annulla download')).toHaveClass(/pulsante-secondario/);
    await expect(page.getByRole('progressbar', { name: 'Avanzamento del download' })).toBeVisible();
    await expect(page.getByTestId('motore-mb')).toHaveText(/^[\d,]+ di \d+ MB \(\d+%\)$/);
    await senzaScorrimento(page);

    // Esc chiude; «Annulla download» ferma il download (senza pezzi già scaricati l'indicatore sparisce: si riparte da Impostazioni).
    await page.keyboard.press('Escape');
    await expect(page.locator('.dialogo, .foglio')).toHaveCount(0);
    await ind.click();
    await pulsante(page, 'Annulla download').click();
    await expect(page.locator('.dialogo, .foglio')).toHaveCount(0);
    await expect(ind).toHaveCount(0);

    // Le scelte sono nel profilo; dopo la ricarica il primo avvio non c'è più.
    expect(await profilo(page)).toMatchObject({ level: 2, color: 'b' });
    rilascia();
    await page.reload();
    await oggi(page);
    expect(await page.evaluate((k) => localStorage.getItem(k), CHIAVE)).toBe('1');
    expect(errori).toEqual([]);
  });

  test('«Più tardi» a ogni passo e nessuna scelta salvata', async ({ page }) => {
    const errori = ascolta(page);
    const rilascia = await fermaPezzi(page);
    await page.goto(BASE);
    await invitoInstallazione(page);
    await pulsante(page, 'Inizia').click();
    for (const t of [/Come giochi/, /colore/, 'Analisi più forte', /Installa/]) {
      await expect(titolo(page, t)).toBeVisible();
      await pulsante(page, 'Più tardi').click();
    }
    await expect(titolo(page, 'Conserva i tuoi progressi')).toBeVisible();
    await expect(page.getByTestId('pa-persistenza')).not.toHaveText(/Controllo/);
    await finePersistenza(page);
    await oggi(page);
    await expect(page.getByTestId('indicatore-motore')).toHaveCount(0); // nessun download partito
    expect(await profilo(page)).toBeUndefined();
    await page.reload();
    await oggi(page);
    rilascia();
    expect(errori).toEqual([]);
  });

  test('«Scarica il motore completo» seguito subito da «Più tardi» avanza di un solo passo', async ({ page }) => {
    const errori = ascolta(page);
    const rilascia = await fermaPezzi(page);
    await page.goto(BASE);
    await invitoInstallazione(page);
    await pulsante(page, 'Inizia').click();
    for (const t of [/Come giochi/, /colore/]) {
      await expect(titolo(page, t)).toBeVisible();
      await pulsante(page, 'Più tardi').click();
    }
    await expect(titolo(page, 'Analisi più forte')).toBeVisible();
    // I due tocchi cadono nello stesso istante: il timer dei 300 ms non deve far avanzare una seconda volta.
    await page.evaluate(() => {
      const bottoni = [...document.querySelectorAll('button')];
      bottoni.find((b) => b.textContent?.trim() === 'Scarica il motore completo')!.click();
      bottoni.find((b) => b.textContent?.trim() === 'Più tardi')!.click();
    });
    await expect(titolo(page, /Installa/)).toBeVisible();
    await page.waitForTimeout(700);
    await expect(titolo(page, /Installa/)).toBeVisible(); // un solo passo avanti, e il primo avvio non è finito
    expect(await page.evaluate((k) => localStorage.getItem(k), CHIAVE)).not.toBe('1');
    await pulsante(page, 'Più tardi').click();
    await expect(titolo(page, 'Conserva i tuoi progressi')).toBeVisible();
    rilascia();
    expect(errori).toEqual([]);
  });

  test('«Salta» al benvenuto chiude tutto', async ({ page }) => {
    await page.goto(BASE);
    await pulsante(page, 'Salta').click();
    await oggi(page);
    await expect(titolo(page, 'Oggi')).toBeFocused();
    await page.reload();
    await oggi(page);
  });

  test('risposta lenta sul motore: «Continua» di «Colore» aspetta al massimo 2 secondi, poi si prosegue senza il passo', async ({ page }) => {
    const errori = ascolta(page);
    await page.route('**/engine/full/manifest.json', () => undefined); // non risponde mai
    // Orologio comandato dal test: il tetto parte al montaggio, e sui dispositivi lenti i passi prima del tocco non lo consumano.
    let trascorsi = 0;
    const avanza = async (ms: number) => { trascorsi += ms; await page.clock.runFor(ms); };
    await page.clock.install({ time: 0 });
    await page.clock.pauseAt(1000);
    await page.goto(BASE);
    await avanza(100);
    await pulsante(page, 'Inizia').click();
    await avanza(100);
    await page.getByRole('radio', { name: /^Livello 2/ }).click();
    await avanza(100);
    await pulsante(page, 'Continua').click();
    await avanza(100);
    await page.getByRole('radio', { name: 'Bianco' }).click();
    await avanza(100);
    await pulsante(page, 'Continua').click();
    // Subito dopo il tocco si resta su «Colore», con il pulsante in attesa e i puntini non ancora mostrati.
    await avanza(100);
    await expect(titolo(page, /colore/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Un momento\u2026' })).toHaveAttribute('aria-busy', 'true');
    await expect(page.locator('.pa-progresso')).toHaveCSS('visibility', 'hidden');
    await avanza(1800 - trascorsi); // a 1,8 s dall'apertura si aspetta ancora
    await expect(titolo(page, /colore/)).toBeVisible();
    await avanza(2300 - trascorsi); // passati i 2 s si prosegue
    await expect(titolo(page, 'Conserva i tuoi progressi')).toBeVisible();
    await expect(page.getByText('Analisi più forte')).toHaveCount(0);
    await expect(page.locator('.pa-progresso [class="solo-lettori"]')).toHaveText(/^Passo \d di \d$/);
    expect(errori.filter((e) => !/Failed to load resource|net::ERR/.test(e))).toEqual([]);
  });

  test('ricarica a metà: si riparte dal passo e le scelte già fatte sono salvate', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(BASE);
    await pulsante(page, 'Inizia').click();
    await page.getByRole('radio', { name: /^Livello 4/ }).click();
    await pulsante(page, 'Continua').click();
    await expect(titolo(page, /colore/)).toBeVisible();
    await page.getByRole('radio', { name: 'Nero' }).click();
    await expect.poll(() => profilo(page)).toMatchObject({ level: 4, color: 'b' }); // subito, senza «Continua»
    await page.reload();
    await expect(titolo(page, /colore/)).toBeVisible();
    await expect(page.getByRole('radio', { name: 'Nero' })).toBeChecked();
    await page.evaluate(() => sessionStorage.setItem('scacchi-aperture:primo-avvio-passo', 'livello'));
    await page.reload();
    await expect(titolo(page, 'Come giochi oggi?')).toBeVisible();
    await expect(page.getByRole('radio', { name: /^Livello 4/ })).toBeChecked();
    for (const t of [/Come giochi/, /colore/, 'Analisi più forte']) {
      await expect(titolo(page, t)).toBeVisible();
      await pulsante(page, 'Più tardi').click();
    }
    await finePersistenza(page);
    await oggi(page);
    expect(await page.evaluate(() => sessionStorage.getItem('scacchi-aperture:primo-avvio-passo'))).toBeNull();
    await page.reload();
    await oggi(page);
    expect(await profilo(page)).toMatchObject({ level: 4, color: 'b' });
    expect(errori).toEqual([]);
  });

  test('livello: «Continua» a tutta colonna, «Più tardi» centrato, nota raggiungibile, una sola regione per i toast', async ({ page }) => {
    await page.goto(BASE);
    await pulsante(page, 'Inizia').click();
    await expect(titolo(page, 'Come giochi oggi?')).toBeVisible();
    const colonna = (await page.locator('.pa-colonna').boundingBox())!;
    const continua = (await pulsante(page, 'Continua').boundingBox())!;
    const dopo = (await pulsante(page, 'Più tardi').boundingBox())!;
    expect(Math.abs(continua.width - colonna.width)).toBeLessThanOrEqual(2);
    expect(Math.abs(continua.x - colonna.x)).toBeLessThanOrEqual(2);
    expect(Math.abs(dopo.x + dopo.width / 2 - (continua.x + continua.width / 2))).toBeLessThanOrEqual(2);
    const nota = page.getByText('Potrai cambiarlo quando vuoi in Impostazioni.');
    await nota.scrollIntoViewIfNeeded();
    const n = (await nota.boundingBox())!;
    const c2 = (await pulsante(page, 'Continua').boundingBox())!;
    expect(n.y + n.height).toBeLessThanOrEqual(c2.y + 1); // la barra dei pulsanti non copre la nota
    expect(n.y).toBeGreaterThanOrEqual(0);
    await senzaScorrimento(page);
    // Una sola regione per i toast (le altre `status` hanno testo proprio).
    await expect(page.locator('.toast-area')).toHaveCount(1);
    await expect(page.locator('.indicatore-motore ~ [role="status"], p.solo-lettori[role="status"]')).toHaveCount(0);
  });

  test('i toast, durante il primo avvio, stanno in alto', async ({ page }) => {
    await page.goto(BASE);
    await expect(titolo(page, 'Scacchi Aperture')).toBeVisible();
    const area = await page.locator('.toast-area').evaluate((e) => { const c = getComputedStyle(e); return { top: c.top, bottom: c.bottom }; });
    expect(area.top).not.toBe('auto');
    expect(parseFloat(area.top)).toBeLessThan(100);
  });

  test('errore di rete: toast con la frase del motore e «Riprendi» nell\u2019indicatore', async ({ page }) => {
    await page.route('**/engine/full/wasm-*.gz', (route) => route.abort());
    await page.goto(BASE);
    await pulsante(page, 'Inizia').click();
    await pulsante(page, 'Più tardi').click();
    await pulsante(page, 'Più tardi').click();
    await pulsante(page, 'Scarica il motore completo').click();
    await expect(page.getByText('Non riesco a scaricare il motore. Controlla la connessione a internet e riprova.')).toBeVisible();
    await expect(page.getByTestId('indicatore-motore')).toBeVisible();
    await finePersistenza(page);
    await oggi(page);
    await page.getByTestId('indicatore-motore').click();
    await expect(pulsante(page, 'Riprendi')).toBeVisible();
  });

  test('con il motore non disponibile il passo non compare e non c\u2019è nessun errore', async ({ page }) => {
    const errori = ascolta(page);
    await page.addInitScript(() => {
      // Browser senza Cache Storage: il motore completo non è disponibile.
      Object.defineProperty(window, 'caches', { value: undefined, configurable: true });
    });
    await page.goto(BASE);
    await pulsante(page, 'Inizia').click();
    await page.getByRole('radio', { name: /^Livello 1/ }).click();
    await pulsante(page, 'Continua').click();
    await page.getByRole('radio', { name: 'Entrambi' }).click();
    await pulsante(page, 'Continua').click();
    await expect(titolo(page, 'Conserva i tuoi progressi')).toBeVisible();
    await expect(page.getByText('Analisi più forte')).toHaveCount(0);
    expect(await profilo(page)).toMatchObject({ level: 1 });
    expect(errori).toEqual([]);
  });
});

test.describe('schermate per la revisione', () => {
  test.skip(!process.env.SCREENSHOT, 'solo su richiesta (SCREENSHOT=1)');
  test('ogni passo, telefono 360 px e PC', async ({ page }, info) => {
    const nome = info.project.name;
    test.skip(nome !== 'telefono-piccolo' && nome !== 'pc', 'solo telefono 360 px e PC');
    const rilascia = await fermaPezzi(page);
    const foto = (n: string) => page.screenshot({ path: `qa/screenshots/v1-037/${nome}-${n}.png`, animations: 'disabled' });
    await page.goto(BASE);
    await invitoInstallazione(page);
    await expect(titolo(page, 'Scacchi Aperture')).toBeVisible();
    await foto('1-benvenuto');
    await pulsante(page, 'Inizia').click();
    await foto('2-livello-vuoto');
    await page.getByRole('radio', { name: /^Livello 3/ }).click();
    await foto('2-livello-scelto');
    await pulsante(page, 'Continua').click();
    await page.getByRole('radio', { name: 'Bianco' }).click();
    await foto('3-colore');
    await pulsante(page, 'Continua').click();
    await expect(page.getByTestId('pa-dettaglio-motore')).toContainText('Circa');
    await foto('4-motore');
    await pulsante(page, 'Scarica il motore completo').click();
    await expect(titolo(page, /Installa/)).toBeVisible();
    await foto('5-installa');
    await pulsante(page, 'Più tardi').click();
    await expect(page.getByTestId('pa-persistenza')).not.toHaveText(/Controllo/);
    await foto('6-persistenza');
    await pulsante(page, 'Più tardi').click();
    await oggi(page);
    await page.getByTestId('indicatore-motore').click();
    await foto('7-indicatore-aperto');
    await page.keyboard.press('Escape');
    for (const tema of ['chiaro', 'scuro'] as const) {
      await page.evaluate((t) => { document.documentElement.dataset.tema = t; }, tema);
      await foto(`8-oggi-${tema}`);
    }
    rilascia();
  });
});
