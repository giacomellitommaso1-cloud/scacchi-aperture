import { TITOLO_OGGI } from './allenare';
import { expect, test, type Page } from './csp';
import { readFileSync } from 'node:fs';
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

/** Apre una voce dell'elenco (il nome comincia così; a destra c'è il valore). */
async function voce(page: Page, nome: string) {
  const b = page.getByRole('main').getByRole('button', { name: new RegExp(`^${nome}`) });
  if ((await b.getAttribute('aria-expanded')) === 'false') await b.click();
}
const scrivi = async (page: Page) => expect(page.getByTestId('versione')).toBeVisible();

async function apri(page: Page) {
  await saltaPrimoAvvio(page);
  await page.goto(IMPO);
  await expect(titolo(page, 'Impostazioni')).toBeVisible();
  await scrivi(page);
}

const pagina = async (page: Page, quale: '' | 'backup' | 'analisi') => {
  await page.goto(quale ? `${IMPO}/${quale}` : IMPO);
  await expect(titolo(page, quale === 'backup' ? 'Backup' : quale === 'analisi' ? 'Analisi più forte' : 'Impostazioni')).toBeVisible();
};
const colore = async (page: Page, nome: string) => {
  await voce(page, 'Colore');
  await radio(page, 'Colore da studiare', nome).click();
};

test.describe('impostazioni', () => {
  test('le voci con il loro valore, nessuno scorrimento orizzontale, nessun errore in console', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    const elenco = page.locator('main .voci');
    for (const [nome, valore] of [['Lingua', 'Italiano'], ['Minuti al giorno', '10'], ['Colore', 'Bianco'], ['Spiegazioni', 'Base']] as const) {
      await expect(elenco.getByRole('button', { name: new RegExp(`^${nome} ${valore}$`) })).toHaveAttribute('aria-expanded', 'false');
    }
    await expect(page.getByRole('switch', { name: 'Suoni' })).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByRole('switch', { name: 'Riduci animazioni' })).toHaveAttribute('aria-checked', 'false');
    for (const nome of ['Da dove parti', 'Backup', 'Crediti']) await expect(elenco.getByRole('link', { name: nome })).toBeVisible();
    await expect(elenco.getByRole('button', { name: 'Avanzate' })).toHaveAttribute('aria-expanded', 'false');
    // Colori, tema, maestro e notazione stanno solo in Aspetto.
    await expect(page.getByRole('radio', { name: /Registro|Scuro|Lettere/ })).toHaveCount(0);
    // Parole (DESIGN_V3 4.5): al massimo 25.
    // A preparazione finita (qui il service worker è bloccato, quindi lo stato si imposta a mano).
    await page.evaluate(() => window.__pwaProva!.impostaOffline('pronta'));
    await expect(page.getByTestId('impo-offline')).toHaveClass('solo-lettori');
    const parole = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('main .solo-lettori')].reduce((t, e) => t.replace(e.innerText, ''), document.querySelector('main')!.innerText));
    expect(parole.split(/\s+/).filter((p) => /\p{L}/u.test(p)).length, parole).toBeLessThanOrEqual(25);
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('«Ripassi»: tutta la linea o solo la posizione, e resta dopo la ricarica', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await voce(page, 'Ripassi');
    await expect(page.getByRole('radio', { name: 'Tutta la linea' })).toHaveAttribute('aria-checked', 'true');
    await page.getByRole('radio', { name: 'Solo la posizione' }).click();
    // La scrittura è asincrona: si ricarica solo a salvataggio fatto.
    await expect(page.getByText('Salvato', { exact: true })).toBeVisible();
    await page.reload();
    await voce(page, 'Ripassi');
    await expect(page.getByRole('radio', { name: 'Solo la posizione' })).toHaveAttribute('aria-checked', 'true');
    expect(errori).toEqual([]);
  });

  test('ogni modifica vale subito e resta dopo la ricarica', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await voce(page, 'Spiegazioni');
    await radio(page, 'Spiegazione predefinita', 'Approfondita').click();
    await voce(page, 'Colore');
    await radio(page, 'Colore da studiare', 'Nero').click();
    await page.getByRole('switch', { name: 'Riduci animazioni' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-movimento', 'ridotto');
    await page.getByRole('switch', { name: 'Suoni' }).click();
    await expect(page.getByLabel('Volume')).toHaveCount(0); // il volume si vede solo con i suoni attivi
    await page.getByRole('switch', { name: 'Suoni' }).click();
    await expect(page.getByLabel('Volume')).toBeVisible();
    await voce(page, 'Minuti al giorno');
    await page.getByRole('button', { name: 'Aumenta: Posizioni nuove al giorno' }).click();
    await page.getByRole('button', { name: 'Diminuisci: Ripassi al giorno' }).click();
    await expect(page.getByText('Salvato', { exact: true })).toBeVisible();
    await expect.poll(() => profilo(page)).toMatchObject({
      explanation: 'approfondita', color: 'b', reducedMotion: true, sound: { enabled: true }, plan: { dailyNew: 6, dailyReviews: 90 },
    });

    await page.reload();
    await scrivi(page);
    await voce(page, 'Spiegazioni');
    await expect(radio(page, 'Spiegazione predefinita', 'Approfondita')).toHaveAttribute('aria-checked', 'true');
    await voce(page, 'Colore');
    await expect(radio(page, 'Colore da studiare', 'Nero')).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByRole('switch', { name: 'Riduci animazioni' })).toHaveAttribute('aria-checked', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-movimento', 'ridotto');
    await voce(page, 'Minuti al giorno');
    await expect(page.getByRole('group', { name: 'Posizioni nuove al giorno' }).locator('output')).toHaveText('6');
    await expect(page.getByRole('group', { name: 'Ripassi al giorno' }).locator('output')).toHaveText('90');
    expect(errori).toEqual([]);
  });

  test('lingua: inglese e ritorno, con la scelta ricordata', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await voce(page, 'Lingua');
    await radio(page, 'Lingua', 'English').click();
    await expect(titolo(page, 'Settings')).toBeVisible();
    await expect.poll(() => profilo(page).then((p) => p?.prefs)).toMatchObject({ lingua: 'en' });
    await page.reload();
    await expect(titolo(page, 'Settings')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await voce(page, 'Language');
    await radio(page, 'Language', 'Italiano').click();
    await expect(titolo(page, 'Impostazioni')).toBeVisible();
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('«Entrambi» si ricorda anche se nel profilo il colore resta vuoto', async ({ page }) => {
    await apri(page);
    await voce(page, 'Colore');
    await radio(page, 'Colore da studiare', 'Entrambi').click();
    await expect.poll(() => profilo(page).then((p) => p && 'color' in p)).toBe(false);
    await page.reload();
    await voce(page, 'Colore');
    await expect(radio(page, 'Colore da studiare', 'Entrambi')).toHaveAttribute('aria-checked', 'true');
  });

  test('i minuti al giorno si salvano e portano le mosse nuove al massimo del tetto', async ({ page }) => {
    await apri(page);
    await voce(page, 'Minuti al giorno');
    await radio(page, 'Minuti al giorno', '20').click();
    await expect.poll(() => profilo(page).then((p) => p?.plan)).toEqual({ minutes: 20, dailyNew: 8 });
    await page.reload();
    await voce(page, 'Minuti al giorno');
    await expect(radio(page, 'Minuti al giorno', '20')).toHaveAttribute('aria-checked', 'true');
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
    const testa = page.getByRole('button', { name: 'Avanzate', exact: true });
    await expect(page.getByText('Soglia di tolleranza').first()).toBeHidden();
    await expect(page.getByRole('link', { name: 'Analisi più forte' })).toHaveCount(0);
    await testa.click();
    await expect(page.getByRole('link', { name: 'Analisi più forte' })).toHaveAttribute('href', '#/impostazioni/analisi');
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
    await colore(page, 'Nero');
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('b');
    await pagina(page, 'backup');
    const [scaricato] = await Promise.all([page.waitForEvent('download'), pulsante(page, 'Esporta').click()]);
    expect(scaricato.suggestedFilename()).toMatch(/^scacchi-aperture-backup-\d{4}-\d{2}-\d{2}\.json$/);
    const percorso = await scaricato.path();
    await expect(page.getByText('Backup salvato', { exact: true })).toBeVisible();

    await pagina(page, '');
    await colore(page, 'Bianco');
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('w');
    await pagina(page, 'backup');
    await page.locator('input[type=file]').setInputFiles(percorso);
    const d = page.getByRole('alertdialog', { name: 'Importare questo backup?' });
    await expect(d).toBeVisible();
    await expect(d).toContainText('Repertori: 0 nel file, 0 ora');
    await expect(d).toContainText('Backup del');
    await d.getByRole('button', { name: 'Importa' }).click();
    await expect(page.getByText('Backup importato', { exact: true })).toBeVisible();
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('b');

    // Un file che non è un backup non cambia nulla e lo dice.
    await page.locator('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('non è json') });
    await expect(page.getByRole('alert')).toContainText('Non è stato cambiato nulla.');
    expect(await profilo(page).then((p) => p?.color)).toBe('b');
    await pagina(page, '');
    await expect(page.getByRole('button', { name: 'Colore Nero' })).toBeVisible();
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('backup: versione futura, hash sbagliato e anteprima annullata non cambiano nulla', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await colore(page, 'Nero');
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('b');
    await pagina(page, 'backup');
    const [scaricato] = await Promise.all([page.waitForEvent('download'), pulsante(page, 'Esporta').click()]);
    const originale = JSON.parse(readFileSync((await scaricato.path())!, 'utf8')) as Record<string, unknown>;
    await pagina(page, '');
    await colore(page, 'Bianco');
    await expect.poll(() => profilo(page).then((p) => p?.color)).toBe('w');
    await pagina(page, 'backup');
    const invia = (contenuto: object) => page.locator('input[type=file]').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(contenuto)) });
    const invariato = async () => {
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
    await pagina(page, 'backup');
    const p = page.getByRole('switch', { name: 'Promemoria settimanale' });
    await expect(p).toHaveAttribute('aria-checked', 'true');
    await p.click();
    await page.reload();
    await expect(page.getByRole('switch', { name: 'Promemoria settimanale' })).toHaveAttribute('aria-checked', 'false');
    await expect(page.getByTestId('impo-persistenza')).not.toHaveText(/Controllo/);
  });

  test('«+» premuto più volte di fila: conta ogni pressione e si salva l’ultimo valore', async ({ page }) => {
    await apri(page);
    await voce(page, 'Minuti al giorno');
    const piu = page.getByRole('button', { name: 'Aumenta: Ripassi al giorno' });
    await piu.focus();
    for (let n = 0; n < 4; n++) await page.keyboard.press('Enter');
    await expect(page.getByRole('group', { name: 'Ripassi al giorno' }).locator('output')).toHaveText('140');
    await expect.poll(() => profilo(page).then((p) => p?.plan)).toMatchObject({ dailyReviews: 140 });
  });

  test('«Analisi più forte»: scarica, annulla senza pezzi e si può riscaricare', async ({ page }) => {
    const errori = ascolta(page);
    const rilascia = await fermaPezzi(page);
    await apri(page);
    await pagina(page, 'analisi');
    const scarica = page.getByTestId('analisi-scarica');
    await expect(scarica).toBeVisible();
    await expect(page.getByTestId('analisi-stato')).toHaveText('Per ora uso l’analisi di base.');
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
    await expect(titolo(page, TITOLO_OGGI)).toBeVisible();
    // Simula un motore già scaricato: i due file nella cache del motore (nessun byte vero).
    await page.evaluate(async () => {
      const c = await caches.open('motore-completo-19.0.2');
      for (const f of ['stockfish-19-single.js', 'stockfish-19-single.wasm']) await c.put(`${location.pathname}engine/full/${f}`, new Response('x'));
    });
    await pagina(page, 'analisi');
    await expect(page.getByTestId('analisi-stato')).toHaveText('Analisi più forte attiva');
    await expect(pulsante(page, 'Scarica il motore completo')).toHaveCount(0);
    await pulsante(page, 'Rimuovi dal dispositivo').click();
    const d = page.getByRole('alertdialog', { name: 'Rimuovere il motore completo?' });
    await expect(d).toContainText('Userò l’analisi di base. Potrai scaricarlo di nuovo quando vuoi.');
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

  test('tastiera: le voci si aprono con Invio, frecce sul segmentato, Spazio sugli interruttori', async ({ page }) => {
    await apri(page);
    const colore = page.getByRole('button', { name: /^Colore/ });
    await colore.focus();
    await page.keyboard.press('Enter');
    await expect(colore).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(radio(page, 'Colore da studiare', 'Bianco')).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(radio(page, 'Colore da studiare', 'Nero')).toHaveAttribute('aria-checked', 'true');
    await page.keyboard.press('Home');
    await expect(radio(page, 'Colore da studiare', 'Bianco')).toHaveAttribute('aria-checked', 'true');
    await page.getByRole('switch', { name: 'Suoni' }).focus();
    await page.keyboard.press('Space');
    await expect(page.getByRole('switch', { name: 'Suoni' })).toHaveAttribute('aria-checked', 'false');
    await expect.poll(() => profilo(page).then((p) => p?.sound)).toMatchObject({ enabled: false });
  });

  test('scorciatoie da tastiera su PC', async ({ page }, info) => {
    test.skip(info.project.name !== 'pc', 'solo PC');
    await apri(page);
    await page.getByRole('button', { name: 'Scorciatoie da tastiera' }).click();
    const foglio = page.getByRole('dialog', { name: 'Scorciatoie da tastiera' });
    await expect(foglio).toBeVisible();
    await expect(foglio.locator('.foglio-chiudi')).toBeFocused(); // il pannello è pronto: Esc è già ascoltato
    // Lo stesso elenco del tasto «?».
    await expect(foglio.getByTestId('scorciatoie')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('telefono: nessuna scorciatoia', async ({ page }, info) => {
    test.skip(info.project.name === 'pc' || info.project.name === 'tablet', 'solo telefono');
    await apri(page);
    await expect(page.getByRole('button', { name: 'Scorciatoie da tastiera' })).toBeHidden();
  });
});

test.describe('crediti e licenze', () => {
  const NOMI_FONTE = /lichess|stockfish/i;

  test('la pagina elenca fonti e librerie con licenza e link, e si torna alle impostazioni', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await page.getByRole('link', { name: 'Crediti', exact: true }).click();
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
    for (const r of ['oggi', 'esplora', 'repertorio', 'puzzle', 'corso', 'statistiche', 'personalizza', 'personalizza/aspetto', 'impostazioni', 'impostazioni/backup', 'impostazioni/analisi']) {
      await page.goto(`${BASE}#/${r}`);
      await expect(page.locator('h1')).toBeVisible();
      if (r === 'impostazioni') await page.getByRole('button', { name: 'Avanzate', exact: true }).click(); // anche con tutto aperto
      expect(await testoVisibile(), `pagina ${r}`).not.toMatch(NOMI_FONTE);
    }
    await page.goto(`${BASE}#/impostazioni/crediti`);
    await expect(titolo(page, 'Crediti e licenze')).toBeVisible();
    expect(await testoVisibile()).toMatch(NOMI_FONTE);
  });
});
