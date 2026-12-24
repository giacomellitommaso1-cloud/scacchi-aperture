import { expect, test, type Page } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
import { saltaPrimoAvvio } from './salta-primo-avvio';

// Impostazioni e Crediti (V1-038). Senza service worker, così `page.route` ferma i pezzi del motore: nessun download vero.
test.use({ serviceWorkers: 'block', deviceScaleFactor: 2 });

const BASE = '/scacchi-aperture/';
const IMPO = `${BASE}#/impostazioni`;

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const senzaScorrimento = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
const titolo = (page: Page, nome: string | RegExp) => page.getByRole('heading', { level: 1, name: nome });
const pulsante = (page: Page, nome: string | RegExp) => page.getByRole('button', { name: nome, exact: typeof nome === 'string' });
const radio = (page: Page, gruppo: string, nome: string) => page.getByRole('radiogroup', { name: gruppo, exact: true }).getByRole('radio', { name: nome, exact: true });

async function profilo(page: Page): Promise<Record<string, unknown> | undefined> {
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

/** Ferma i pezzi del motore finché non si chiama `rilascia` (poi il download fallisce: nessun byte vero). */
async function fermaPezzi(page: Page): Promise<() => void> {
  let rilascia: () => void = () => undefined;
  const attesa = new Promise<void>((r) => { rilascia = r; });
  await page.route('**/engine/full/wasm-*.gz', async (route) => {
    await attesa;
    await route.abort().catch(() => undefined);
  });
  return rilascia;
}

async function apri(page: Page) {
  await saltaPrimoAvvio(page);
  await page.goto(IMPO);
  await expect(titolo(page, 'Impostazioni')).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Analisi più forte' })).toBeVisible();
}

test.describe('impostazioni', () => {
  test('tutte le sezioni, nessuno scorrimento orizzontale, nessun errore in console', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    for (const nome of ['Livello e colore', 'Notazione delle mosse', 'Aspetto', 'Spiegazioni', 'Suoni', 'Piano di studio', 'Backup', 'Analisi più forte', 'Informazioni']) {
      await expect(page.getByRole('heading', { level: 2, name: nome, exact: true })).toBeVisible();
    }
    await expect(page.getByRole('button', { name: 'Avanzate (per esperti)' })).toHaveAttribute('aria-expanded', 'false'); // chiusa di default
    await expect(page.getByRole('radio', { name: /^Livello \d · / })).toHaveCount(5);
    // Valori predefiniti: nessun primo avvio fatto, quindi vale `scelteEffettive` (livello 2, Bianco).
    await expect(page.getByRole('radio', { name: /^Livello 2 · 1000-1399/ })).toBeChecked();
    await expect(radio(page, 'Colore da studiare', 'Bianco')).toHaveAttribute('aria-checked', 'true');
    await expect(radio(page, 'Notazione delle mosse', 'Simboli')).toHaveAttribute('aria-checked', 'true');
    await expect(radio(page, 'Tema', 'Automatico')).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByRole('radio', { name: 'Prato' })).toBeChecked();
    await expect(page.getByRole('switch', { name: 'Suoni' })).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByText('È una proposta: puoi sempre fare di più o di meno.')).toBeVisible();
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('ogni modifica vale subito e resta dopo la ricarica', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await radio(page, 'Notazione delle mosse', 'Lettere').click();
    await expect(page.getByTestId('impo-esempio')).toContainText('Nf3'); // anteprima viva, senza icone di pezzi
    await expect(page.getByTestId('impo-esempio').locator('.pezzo-icona')).toHaveCount(0);
    await radio(page, 'Tema', 'Scuro').click();
    await expect(page.locator('html')).toHaveAttribute('data-tema', 'scuro');
    await page.getByRole('radio', { name: 'Classico' }).check({ force: true });
    await radio(page, 'Spiegazione predefinita', 'Approfondita').click();
    await radio(page, 'Colore da studiare', 'Nero').click();
    await page.getByRole('switch', { name: 'Riduci animazioni' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-movimento', 'ridotto');
    await page.getByRole('switch', { name: 'Suoni' }).click();
    await expect(page.getByLabel('Volume')).toHaveCount(0); // il volume si vede solo con i suoni attivi
    await page.getByRole('switch', { name: 'Suoni' }).click();
    await expect(page.getByLabel('Volume')).toBeVisible();
    await page.getByRole('button', { name: 'Aumenta: Posizioni nuove al giorno' }).click();
    await page.getByRole('button', { name: 'Diminuisci: Ripassi al giorno' }).click();
    await expect(page.getByText('Salvato', { exact: true })).toBeVisible();
    await expect.poll(() => profilo(page)).toMatchObject({
      notation: 'lettere', theme: 'scuro', boardStyle: 'classico', explanation: 'approfondita', color: 'b', reducedMotion: true,
      sound: { enabled: true }, plan: { dailyNew: 11, dailyReviews: 90 },
    });

    await page.reload();
    await expect(titolo(page, 'Impostazioni')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-tema', 'scuro');
    await expect(radio(page, 'Notazione delle mosse', 'Lettere')).toHaveAttribute('aria-checked', 'true');
    await expect(radio(page, 'Tema', 'Scuro')).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByRole('radio', { name: 'Classico' })).toBeChecked();
    await expect(radio(page, 'Spiegazione predefinita', 'Approfondita')).toHaveAttribute('aria-checked', 'true');
    await expect(radio(page, 'Colore da studiare', 'Nero')).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByRole('switch', { name: 'Riduci animazioni' })).toHaveAttribute('aria-checked', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-movimento', 'ridotto');
    await expect(page.getByRole('group', { name: 'Posizioni nuove al giorno' }).locator('output')).toHaveText('11');
    await expect(page.getByRole('group', { name: 'Ripassi al giorno' }).locator('output')).toHaveText('90');
    expect(errori).toEqual([]);
  });

  test('«Entrambi» si ricorda anche se nel profilo il colore resta vuoto', async ({ page }) => {
    await apri(page);
    await radio(page, 'Colore da studiare', 'Entrambi').click();
    await expect.poll(() => profilo(page).then((p) => p && 'color' in p)).toBe(false);
    await page.reload();
    await expect(radio(page, 'Colore da studiare', 'Entrambi')).toHaveAttribute('aria-checked', 'true');
  });

  test('il livello si cambia solo dopo la conferma, che spiega l\'effetto', async ({ page }) => {
    await apri(page);
    await page.getByRole('radio', { name: /^Livello 3 · 1400-1799/ }).click();
    const d = page.getByRole('alertdialog', { name: 'Cambiare livello?' });
    await expect(d).toBeVisible();
    await expect(d).toContainText('Le nuove linee useranno la fascia 1400-1799; i tuoi progressi restano.');
    await expect(d.getByRole('button', { name: 'Annulla' })).toBeFocused();
    await d.getByRole('button', { name: 'Annulla' }).click();
    await expect(page.getByRole('radio', { name: /^Livello 2/ })).toBeChecked();
    expect(await profilo(page)).toBeUndefined();
    await page.waitForTimeout(500); // oltre il blocco anti doppio tocco
    await page.getByRole('radio', { name: /^Livello 3 · 1400-1799/ }).click();
    await d.getByRole('button', { name: 'Cambia livello' }).click();
    await expect(page.getByRole('radio', { name: /^Livello 3/ })).toBeChecked();
    await expect.poll(() => profilo(page).then((p) => p?.level)).toBe(3);
  });

  test('doppio clic su «Cambia livello»: il secondo clic non riapre il dialogo', async ({ page }) => {
    await apri(page);
    await page.getByRole('radio', { name: /^Livello 3 · 1400-1799/ }).click();
    const d = page.getByRole('alertdialog', { name: 'Cambiare livello?' });
    await d.getByRole('button', { name: 'Cambia livello' }).dblclick();
    await expect(page.getByRole('radio', { name: /^Livello 3/ })).toBeChecked();
    await page.waitForTimeout(600);
    await expect(page.getByRole('alertdialog')).toHaveCount(0);
  });

  test('doppio clic su «Annulla»: il secondo clic non apre un dialogo fantasma', async ({ page }) => {
    await apri(page);
    await page.getByRole('radio', { name: /^Livello 3 · 1400-1799/ }).click();
    const d = page.getByRole('alertdialog', { name: 'Cambiare livello?' });
    await d.getByRole('button', { name: 'Annulla' }).dblclick();
    await page.waitForTimeout(600);
    await expect(page.getByRole('alertdialog')).toHaveCount(0);
    await expect(page.getByRole('radio', { name: /^Livello 2/ })).toBeChecked();
  });

  for (const [salvato, sistema, atteso] of [['scuro', 'light', 'scuro'], ['chiaro', 'dark', 'chiaro']] as const) {
    test(`tema «${salvato}» con il sistema ${sistema}: già applicato al primo frame dopo la ricarica`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: sistema });
      await saltaPrimoAvvio(page);
      await page.addInitScript((t) => {
        localStorage.setItem('scacchi-aperture:tema', t);
        const visti: (string | undefined)[] = [];
        (window as unknown as { __temi: unknown }).__temi = visti;
        document.addEventListener('DOMContentLoaded', () => visti.push(document.documentElement.dataset.tema));
        requestAnimationFrame(() => visti.push(document.documentElement.dataset.tema));
      }, salvato);
      await page.goto(IMPO);
      await expect(titolo(page, 'Impostazioni')).toBeVisible();
      const visti = await page.evaluate(() => (window as unknown as { __temi: (string | undefined)[] }).__temi);
      expect(visti).toEqual([atteso, atteso]);
    });
  }

  test('«Avanzate»: chiusa, si apre, valori e «Ripristina i valori predefiniti»', async ({ page }) => {
    await apri(page);
    const testa = page.getByRole('button', { name: 'Avanzate (per esperti)' });
    await expect(page.getByText('Soglia di tolleranza').first()).toBeHidden();
    await testa.click();
    await expect(page.getByText('Cambiare questi valori ricalcola le linee del tuo repertorio.')).toBeVisible();
    const tol = page.getByRole('group', { name: 'Soglia di tolleranza' });
    await expect(tol.locator('output')).toHaveText('0,3 pedoni');
    await page.getByRole('button', { name: 'Aumenta: Soglia di tolleranza' }).click();
    await expect(tol.locator('output')).toHaveText('0,35 pedoni');
    await page.getByRole('button', { name: 'Diminuisci: Profondità massima delle linee' }).click();
    await expect.poll(() => profilo(page).then((p) => p?.advanced)).toMatchObject({ toleranceCp: 35, maxMoves: 19 });
    await expect(page.locator('.toast')).toHaveCount(0, { timeout: 10_000 }); // «Salvato» può coprire il pulsante
    await page.getByRole('button', { name: 'Ripristina i valori predefiniti' }).click();
    await expect(tol.locator('output')).toHaveText('0,3 pedoni');
    await expect.poll(() => profilo(page).then((p) => p && 'advanced' in p)).toBe(false);
    await senzaScorrimento(page);
  });

  test('backup: esporta, cambia, importa con anteprima e conferma', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await radio(page, 'Colore da studiare', 'Nero').click();
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('b');
    const [scaricato] = await Promise.all([page.waitForEvent('download'), pulsante(page, 'Esporta').click()]);
    expect(scaricato.suggestedFilename()).toMatch(/^scacchi-aperture-backup-\d{4}-\d{2}-\d{2}\.json$/);
    const percorso = await scaricato.path();
    await expect(page.getByText('Backup salvato', { exact: true })).toBeVisible();

    await radio(page, 'Colore da studiare', 'Bianco').click();
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('w');
    await page.locator('input[type=file]').setInputFiles(percorso);
    const d = page.getByRole('alertdialog', { name: 'Importare questo backup?' });
    await expect(d).toBeVisible();
    await expect(d).toContainText('Repertori: 0 nel file, 0 ora');
    await expect(d).toContainText('Backup del');
    await d.getByRole('button', { name: 'Importa' }).click();
    await expect(page.getByText('Backup importato', { exact: true })).toBeVisible();
    await expect(radio(page, 'Colore da studiare', 'Nero')).toHaveAttribute('aria-checked', 'true');

    // Un file che non è un backup non cambia nulla e lo dice.
    await page.locator('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('non è json') });
    await expect(page.getByRole('alert')).toContainText('Non è stato cambiato nulla.');
    await expect(radio(page, 'Colore da studiare', 'Nero')).toHaveAttribute('aria-checked', 'true');
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('backup: versione futura, hash sbagliato e anteprima annullata non cambiano nulla', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await radio(page, 'Colore da studiare', 'Nero').click();
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('b');
    const [scaricato] = await Promise.all([page.waitForEvent('download'), pulsante(page, 'Esporta').click()]);
    const originale = JSON.parse(readFileSync((await scaricato.path())!, 'utf8')) as Record<string, unknown>;
    await radio(page, 'Colore da studiare', 'Bianco').click();
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('w');
    const invia = (contenuto: object) => page.locator('input[type=file]').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(contenuto)) });
    const invariato = async () => {
      await expect(radio(page, 'Colore da studiare', 'Bianco')).toHaveAttribute('aria-checked', 'true');
      expect(await profilo(page).then((p) => p?.color)).toBe('w');
    };

    await invia({ ...originale, formatVersion: 99 });
    await expect(page.getByRole('alert')).toContainText('versione più nuova');
    await expect(page.getByRole('alertdialog')).toHaveCount(0);
    await invariato();

    await invia({ ...originale, app: { ...(originale['app'] as object), version: 'alterata' } });
    await expect(page.getByRole('alert')).toContainText('controllo di integrità');
    await expect(page.getByRole('alertdialog')).toHaveCount(0);
    await invariato();

    await invia(originale);
    const d = page.getByRole('alertdialog', { name: 'Importare questo backup?' });
    await expect(d).toBeVisible();
    await d.getByRole('button', { name: 'Annulla' }).click();
    await expect(d).toHaveCount(0);
    await invariato();
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('promemoria e archiviazione persistente', async ({ page }) => {
    await apri(page);
    const p = page.getByRole('switch', { name: 'Promemoria settimanale' });
    await expect(p).toHaveAttribute('aria-checked', 'true');
    await p.click();
    await page.reload();
    await expect(page.getByRole('switch', { name: 'Promemoria settimanale' })).toHaveAttribute('aria-checked', 'false');
    await expect(page.getByTestId('impo-persistenza')).not.toHaveText(/Controllo/);
  });

  test('«Analisi più forte»: scarica, annulla senza pezzi e si può riscaricare', async ({ page }) => {
    const errori = ascolta(page);
    const rilascia = await fermaPezzi(page);
    await apri(page);
    const scarica = page.getByTestId('analisi-scarica');
    await expect(scarica).toBeVisible();
    await expect(page.getByTestId('analisi-stato')).toHaveText('Per ora uso l\'analisi di base.');
    await expect(page.getByText(/Circa \d+ MB: meglio con il Wi-Fi\./)).toBeVisible();
    await scarica.click();
    await expect(page.getByRole('progressbar', { name: 'Avanzamento del download' })).toBeVisible();
    await expect(page.getByTestId('analisi-mb')).toHaveText(/^[\d,]+ di \d+ MB \(\d+%\)$/);
    await pulsante(page, 'Annulla').click();
    // Nessun pezzo salvato: l'indicatore globale sparisce, ma da qui si può riscaricare.
    await expect(page.getByTestId('analisi-scarica')).toBeVisible();
    await page.getByTestId('analisi-scarica').click();
    await expect(page.getByRole('progressbar', { name: 'Avanzamento del download' })).toBeVisible();
    await pulsante(page, 'Annulla').click();
    await expect(page.getByTestId('analisi-scarica')).toBeVisible();
    await senzaScorrimento(page);
    rilascia();
    expect(errori.filter((e) => !/Failed to load resource|net::ERR/.test(e))).toEqual([]);
  });

  test('«Analisi più forte»: stato pronto e rimozione con conferma', async ({ page }) => {
    await saltaPrimoAvvio(page);
    await page.goto(BASE);
    await expect(titolo(page, 'Oggi')).toBeVisible();
    // Simula un motore già scaricato: i due file nella cache del motore (nessun byte vero).
    await page.evaluate(async () => {
      const c = await caches.open('motore-completo-19.0.2');
      for (const f of ['stockfish-19-single.js', 'stockfish-19-single.wasm']) await c.put(`${location.pathname}engine/full/${f}`, new Response('x'));
    });
    await page.goto(IMPO);
    await expect(page.getByTestId('analisi-stato')).toHaveText('Analisi più forte attiva');
    await expect(pulsante(page, 'Scarica il motore completo')).toHaveCount(0);
    await pulsante(page, 'Rimuovi dal dispositivo').click();
    const d = page.getByRole('alertdialog', { name: 'Rimuovere il motore completo?' });
    await expect(d).toContainText('Userò l\'analisi di base. Potrai scaricarlo di nuovo quando vuoi.');
    await expect(d.getByRole('button', { name: 'Annulla' })).toBeFocused();
    await d.getByRole('button', { name: 'Annulla' }).click();
    await expect(page.getByTestId('analisi-stato')).toHaveText('Analisi più forte attiva');
    await pulsante(page, 'Rimuovi dal dispositivo').click();
    await d.getByRole('button', { name: 'Rimuovi', exact: true }).click();
    await expect(page.getByText('Motore rimosso', { exact: true })).toBeVisible();
    await expect(page.getByTestId('analisi-scarica')).toBeVisible();
  });

  test('avviso: un clic lo chiude; sotto un puntatore fermo scade, con il puntatore mosso sopra resta', async ({ page }) => {
    await page.clock.install();
    await apri(page);
    const avviso = page.locator('.toast');
    const suoni = page.getByRole('switch', { name: 'Suoni' });
    const salva = async () => { await suoni.press('Space'); await expect(avviso).toBeVisible(); };

    await salva();
    const riquadro = (await avviso.boundingBox())!;
    await avviso.click();
    await expect(avviso).toHaveCount(0, { timeout: 1500 }); // meno della durata dell'avviso

    // Il puntatore è fermo dove è avvenuto il clic: il nuovo avviso gli compare sotto e scade lo stesso.
    await salva();
    await page.clock.runFor(4000);
    await expect(avviso).toHaveCount(0);

    await salva();
    await page.mouse.move(riquadro.x + riquadro.width / 2 + 3, riquadro.y + riquadro.height / 2);
    await page.clock.runFor(10_000);
    await expect(avviso).toBeVisible();
    await page.mouse.move(1, 1);
    await page.clock.runFor(4000);
    await expect(avviso).toHaveCount(0);
  });

  test('tastiera su PC: Tab, Invio, Spazio e freccia sul segmentato', async ({ page }, info) => {
    test.skip(info.project.name !== 'pc', 'solo PC');
    await apri(page);
    const lettere = radio(page, 'Notazione delle mosse', 'Lettere');
    await radio(page, 'Notazione delle mosse', 'Simboli').focus();
    await page.keyboard.press('ArrowRight');
    await expect(lettere).toHaveAttribute('aria-checked', 'true');
    await page.keyboard.press('Home');
    await expect(radio(page, 'Notazione delle mosse', 'Simboli')).toHaveAttribute('aria-checked', 'true');
    await page.getByRole('switch', { name: 'Suoni' }).focus();
    await page.keyboard.press('Space');
    await expect(page.getByRole('switch', { name: 'Suoni' })).toHaveAttribute('aria-checked', 'false');
    // L'avviso «Salvato» sta sopra il pulsante delle scorciatoie: si aspetta che se ne vada.
    await expect.poll(() => profilo(page).then((p) => p?.sound)).toMatchObject({ enabled: false });
    await expect(page.locator('.toast')).toHaveCount(0, { timeout: 10_000 });
    // Indice delle sezioni a sinistra (solo PC) e scorciatoie.
    await expect(page.getByRole('navigation', { name: 'Sezioni delle impostazioni' })).toBeVisible();
    await page.getByRole('button', { name: 'Scorciatoie da tastiera' }).click();
    const foglio = page.getByRole('dialog', { name: 'Scorciatoie da tastiera' });
    await expect(foglio).toBeVisible();
    await expect(foglio.locator('.foglio-chiudi')).toBeFocused(); // il pannello è pronto: Esc è già ascoltato
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('telefono: nessuna scorciatoia e nessun indice', async ({ page }, info) => {
    test.skip(info.project.name === 'pc' || info.project.name === 'tablet', 'solo telefono');
    await apri(page);
    await expect(page.getByRole('button', { name: 'Scorciatoie da tastiera' })).toBeHidden();
    await expect(page.getByRole('navigation', { name: 'Sezioni delle impostazioni' })).toBeHidden();
  });
});

test.describe('crediti e licenze', () => {
  const NOMI_FONTE = /lichess|stockfish/i;

  test('la pagina elenca fonti e librerie con licenza e link, e si torna alle impostazioni', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await page.getByRole('link', { name: 'Crediti e licenze' }).click();
    await expect(titolo(page, 'Crediti e licenze')).toBeVisible();
    await expect(titolo(page, 'Crediti e licenze')).toBeFocused();
    const corpo = page.locator('main');
    await expect(corpo).toContainText('Lichess');
    await expect(corpo).toContainText('Stockfish');
    await expect(corpo).toContainText('GPL-3.0-or-later');
    await expect(corpo).toContainText('CC0-1.0');
    const link = page.locator('main a.crediti-link');
    expect(await link.count()).toBeGreaterThanOrEqual(10);
    for (const h of await link.evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).href))) expect(h).toMatch(/^https:\/\//);
    await expect(page.locator('.crediti-voce')).toHaveCount(await page.locator('.crediti-voce h3').count());
    await senzaScorrimento(page);
    await page.getByRole('link', { name: 'Impostazioni' }).filter({ hasText: /^Impostazioni$/ }).first().click();
    await expect(titolo(page, 'Impostazioni')).toBeVisible();
    expect(errori).toEqual([]);
  });

  test('i nomi delle fonti compaiono solo nella pagina dei crediti', async ({ page }) => {
    await saltaPrimoAvvio(page);
    const testoVisibile = () => page.evaluate(() => {
      const attr = [...document.querySelectorAll('[aria-label],[title],[alt],[placeholder]')].flatMap((e) => ['aria-label', 'title', 'alt', 'placeholder'].map((a) => e.getAttribute(a) ?? ''));
      return `${document.title}\n${document.body.innerText}\n${attr.join('\n')}`;
    });
    for (const r of ['oggi', 'esplora', 'repertorio', 'puzzle', 'corso', 'statistiche', 'impostazioni']) {
      await page.goto(`${BASE}#/${r}`);
      await expect(page.locator('h1')).toBeVisible();
      if (r === 'impostazioni') {
        await expect(page.getByRole('heading', { level: 2, name: 'Analisi più forte' })).toBeVisible();
        await page.getByRole('button', { name: 'Avanzate (per esperti)' }).click(); // anche con tutto aperto
      }
      expect(await testoVisibile(), `pagina ${r}`).not.toMatch(NOMI_FONTE);
    }
    await page.goto(`${BASE}#/impostazioni/crediti`);
    await expect(titolo(page, 'Crediti e licenze')).toBeVisible();
    expect(await testoVisibile()).toMatch(NOMI_FONTE);
  });
});

test.describe('screenshot per la revisione di design', () => {
  test.skip(!process.env.SCREENSHOT, 'solo con SCREENSHOT=1');
  test('Impostazioni e Crediti, chiaro e scuro', async ({ page }, info) => {
    test.skip(!['telefono-piccolo', 'pc'].includes(info.project.name), 'solo 360 px e PC');
    const dir = 'qa/screenshots/v1-038';
    mkdirSync(dir, { recursive: true });
    const larghezza = info.project.name === 'pc' ? 'pc' : '360';
    await apri(page);
    await page.getByRole('button', { name: 'Avanzate (per esperti)' }).click();
    for (const tema of ['Chiaro', 'Scuro'] as const) {
      await radio(page, 'Tema', tema).click();
      await expect(page.locator('html')).toHaveAttribute('data-tema', tema.toLowerCase());
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${dir}/impostazioni-${larghezza}-${tema.toLowerCase()}.png`, fullPage: true });
      await page.getByRole('link', { name: 'Crediti e licenze' }).click();
      await expect(titolo(page, 'Crediti e licenze')).toBeVisible();
      await page.screenshot({ path: `${dir}/crediti-${larghezza}-${tema.toLowerCase()}.png`, fullPage: true });
      await page.getByRole('link', { name: 'Impostazioni' }).filter({ hasText: /^Impostazioni$/ }).first().click();
      await expect(titolo(page, 'Impostazioni')).toBeVisible();
    }
  });
});
