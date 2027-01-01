// Partite (H34, SPEC_ANALISI 1). Nessun sito vero: le risposte di Chess.com e Lichess sono finte e i nomi inventati.
import { expect, test, type Page } from './csp';
import { inInglese } from './lingua';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const PARTITE = `${BASE}#/partite`;
const IMPORTA = `${BASE}#/partite/importa`;
const MOSSE = '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6';
const IO = 'Io_Prova';
const ALTRO = 'Altro-Prova';
const CORS = { 'access-control-allow-origin': '*' };

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

/** Gli errori di console, tolti quelli che il browser scrive da sé per le risposte 404/429 e le richieste fallite. */
function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

const chesscom = (n: number, altro: object = {}) => ({
  url: `https://www.chess.com/game/live/${n}`, rules: 'chess', end_time: 1_760_000_000 + n, time_class: 'blitz', time_control: '300',
  pgn: `[Result "1-0"]\n\n${MOSSE} 1-0`,
  white: { username: IO, rating: 1010, result: 'win' }, black: { username: ALTRO, rating: 1020, result: 'resigned' },
  ...altro,
});

/** Due partite da mostrare, una troppo corta e una con altre regole. */
const MESE = [chesscom(1), chesscom(2), chesscom(3, { pgn: '[Result "1-0"]\n\n1. e4 e5 1-0' }), chesscom(4, { rules: 'chess960' })];

async function fintoChesscom(page: Page, games: object[] = MESE): Promise<string[]> {
  const richieste: string[] = [];
  await page.route('https://api.chess.com/**', (route) => {
    const url = route.request().url();
    richieste.push(url);
    const json = url.endsWith('/archives') ? { archives: ['https://api.chess.com/pub/player/io_prova/games/2026/11'] } : { games };
    return route.fulfill({ headers: CORS, contentType: 'application/json', body: JSON.stringify(json) });
  });
  return richieste;
}

const titolo = (page: Page, nome: string) => page.getByRole('heading', { level: 1, name: nome, exact: true });
const righe = (page: Page) => page.locator('li.partita');
// Sul PC importazione ed elenco stanno affiancati (DESIGN_V3 4.23): si guarda la parte che serve.
const largo = (page: Page) => page.viewportSize()!.width >= 1024;
const salvate = (page: Page) => page.locator(largo(page) ? '.partite-lista li.partita' : 'li.partita');
const trovate = (page: Page) => page.locator('.importa-trovate li.partita');
/** Dall'elenco all'importazione: sul PC è già lì accanto. */
async function apriImporta(page: Page) {
  if (largo(page)) return;
  await page.getByRole('link', { name: 'Importa', exact: true }).last().click();
  await expect(titolo(page, 'Importa')).toBeFocused();
}
const nome = (page: Page) => page.getByRole('textbox', { name: 'Nome utente' });
const cerca = (page: Page) => page.getByRole('button', { name: 'Cerca partite' });
const radio = (page: Page, voce: string) => page.getByRole('radio', { name: voce });

async function senzaScorrimento(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
}

async function tocchiGrandi(page: Page) {
  const piccoli = await page.locator('main').locator('a.partita-apri, a.pulsante, button, select, input:not([type=file]), textarea, a.pulsante-icona').evaluateAll((els) =>
    els.filter((e) => e.checkVisibility()).map((e) => ({ h: e.getBoundingClientRect().height, w: e.getBoundingClientRect().width, t: e.outerHTML.slice(0, 80) }))
      .filter((b) => b.h < 43.5 || b.w < 43.5));
  expect(piccoli).toEqual([]);
}

/** Parole dell'interfaccia: con una lettera, esclusi i dati (nomi, aperture, date, cadenze) e ciò che non si vede. */
const parole = (page: Page) => page.evaluate(() => {
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest('.solo-lettori, [data-dato], svg, li.partita, [inert]') || !e.checkVisibility({ contentVisibilityAuto: true })) continue;
    if (e.closest('option') && !(e.closest('option') as HTMLOptionElement).selected) continue;
    if (e.closest('.comprimibile-corpo')) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});
async function entroIlTetto(page: Page) {
  const p = await parole(page);
  // Sul PC l'elenco porta con sé anche le parole dell'importazione.
  const insieme = largo(page) && (await page.locator('.partite-pc').count()) > 0;
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(insieme ? 32 : 20);
}

/** Salva direttamente `n` partite (per elenchi lunghi e filtri). */
async function semina(page: Page, n: number) {
  await page.goto(PARTITE);
  await expect(page.getByText('Importa la prima partita.')).toBeVisible();
  await page.evaluate((n) => new Promise<void>((ok) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const t = a.result.transaction('games', 'readwrite');
      for (let i = 0; i < n; i++) {
        const ts = new Date(Date.UTC(2026, 0, 1) + i * 3_600_000).toISOString();
        t.objectStore('games').put({
          id: `lichess:p${i}`, source: 'lichess', playedAt: ts, createdAt: ts, updatedAt: ts, deleted: false,
          myColor: i % 2 ? 'b' : 'w', oppElo: 1000 + i, result: i % 3 === 0 ? '1/2-1/2' : '1-0', speed: 'rapid',
          moves: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'c2c3', 'g8f6', 'd2d3', 'd7d6'],
        });
      }
      t.oncomplete = () => { a.result.close(); ok(); };
    };
  }), n);
  await page.reload();
}

const account = (page: Page) => page.evaluate(() => new Promise<unknown>((ok) => {
  const a = indexedDB.open('scacchi-aperture');
  a.onsuccess = () => {
    const g = a.result.transaction('meta').objectStore('meta').getAll();
    g.onsuccess = () => { a.result.close(); ok((g.result[0] as { accounts?: unknown } | undefined)?.accounts ?? null); };
  };
}));

test('stato vuoto, poi Chess.com: parte solo col tocco, si salva solo la partita toccata, il nome resta', async ({ page }) => {
  const errori = ascolta(page);
  const richieste = await fintoChesscom(page);
  await page.goto(PARTITE);
  await expect(titolo(page, 'Partite')).toBeVisible();
  await expect(page.getByText('Importa la prima partita.')).toBeVisible();
  await entroIlTetto(page);
  await apriImporta(page);
  await entroIlTetto(page);
  await nome(page).fill(IO);
  expect(richieste).toEqual([]);
  await cerca(page).click();
  await expect(righe(page)).toHaveCount(3);
  await expect(page.getByText('1 partita con altre regole non mostrata.')).toBeVisible();
  await expect(page.getByText('Troppo corta da analizzare')).toBeVisible();
  await expect(righe(page).getByRole('button')).toHaveCount(2);
  await expect(righe(page).first()).toContainText(`contro ${ALTRO}`);
  await senzaScorrimento(page);
  await tocchiGrandi(page);

  await righe(page).getByRole('button').first().click();
  await expect(page).toHaveURL(/#\/analisi\/chesscom%3Alive-\d$/);
  await page.goBack();
  await expect(righe(page)).toHaveCount(3);
  await expect(page.getByText('Già salvata')).toHaveCount(1);

  await page.goto(PARTITE);
  await expect(salvate(page)).toHaveCount(1);
  for (const t of ['Vinta', 'Avversario 1020', 'Blitz', 'Da analizzare']) await expect(salvate(page)).toContainText(t);
  await expect(salvate(page).locator('.partita-apertura')).not.toBeEmpty();
  await expect(salvate(page)).not.toContainText(ALTRO); // i nomi non si salvano
  await expect(salvate(page).getByRole('link')).toHaveAccessibleName(/Con il Bianco/);

  const prima = richieste.length;
  await page.goto(IMPORTA);
  await page.reload();
  await expect(nome(page)).toHaveValue(IO);
  await page.waitForTimeout(500);
  expect(richieste).toHaveLength(prima);
  expect(errori).toEqual([]);
});

test('Lichess: elenco, e tastiera dal campo alla partita', async ({ page }) => {
  const errori = ascolta(page);
  await page.route('https://lichess.org/**', (route) => route.fulfill({
    headers: CORS, contentType: 'application/x-ndjson',
    body: `${JSON.stringify({ id: 'abcd1234', variant: 'standard', createdAt: 1_760_000_000_000, status: 'resign', speed: 'rapid', winner: 'black', moves: MOSSE.replace(/\d+\. /g, ''), players: { white: { user: { name: ALTRO }, rating: 990 }, black: { user: { name: IO }, rating: 1000 } } })}\n`,
  }));
  await page.goto(IMPORTA);
  await radio(page, 'Lichess').click();
  await nome(page).fill(IO);
  await page.keyboard.press('Enter');
  await expect(righe(page)).toHaveCount(1);
  await righe(page).getByRole('button').focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/analisi\/lichess%3Aabcd1234$/);
  await page.goto(PARTITE);
  await expect(salvate(page)).toContainText('Vinta');
  expect(errori).toEqual([]);
});

test('i messaggi dei siti: inesistente, nessuna, 429, bloccato, illeggibile, interrotta, nome sbagliato', async ({ page }) => {
  const errori = ascolta(page);
  let caso: 'inesistente' | 'nessuna' | 'bloccato' | 'illeggibile' | 'guasto' | 'lento' | 'troppe' = 'inesistente';
  await page.route('https://api.chess.com/**', async (route) => {
    if (caso === 'bloccato') return route.abort('failed');
    if (caso === 'inesistente') return route.fulfill({ status: 404, headers: CORS, body: '{}' });
    if (caso === 'troppe') return route.fulfill({ status: 429, headers: CORS, body: '' });
    if (caso === 'guasto') return route.fulfill({ status: 503, headers: CORS, body: '' });
    if (caso === 'illeggibile') return route.fulfill({ headers: CORS, body: '<html>verifica</html>' });
    if (caso === 'lento') { await new Promise((ok) => setTimeout(ok, 5000)); return route.abort('failed').catch(() => undefined); }
    return route.fulfill({ headers: CORS, body: '{"archives":[]}' });
  });
  await page.goto(IMPORTA);
  const avviso = page.getByRole('alert');
  await nome(page).fill('a b');
  await cerca(page).click();
  await expect(avviso).toHaveText('Da 2 a 30 lettere, numeri, _ o -.');
  await nome(page).fill(IO);
  await cerca(page).click();
  await expect(avviso).toContainText('Non trovo questo nome su Chess.com.');
  await expect(avviso).toContainText('il profilo potrebbe essere chiuso');
  caso = 'nessuna';
  await cerca(page).click();
  await expect(page.locator('.importa-trovate')).toContainText('Nessuna partita pubblica trovata.');
  await expect(avviso).toHaveCount(0);
  caso = 'illeggibile';
  await cerca(page).click();
  await expect(avviso).toHaveText('Chess.com non risponde. Incolla il PGN.');
  caso = 'guasto';
  await cerca(page).click();
  await expect(avviso).toContainText('ora non è disponibile');
  caso = 'lento';
  await cerca(page).click();
  await page.getByRole('button', { name: 'Ferma' }).click();
  await expect(avviso).toHaveText('Ricerca interrotta.');
  caso = 'bloccato';
  await cerca(page).click();
  await expect(avviso).toHaveText('Chess.com non risponde. Incolla il PGN.');
  await senzaScorrimento(page);
  await tocchiGrandi(page);
  await page.getByRole('button', { name: 'Incolla PGN' }).click();
  await expect(page.getByRole('textbox', { name: 'Testo PGN' })).toBeVisible();
  await radio(page, 'Chess.com').click();
  caso = 'troppe';
  await cerca(page).click();
  await expect(avviso).toHaveText('Chess.com chiede di aspettare.');
  await expect(page.getByText(/Riprova tra (60|59|58) secondi\./)).toBeVisible();
  await expect(cerca(page)).toHaveAttribute('aria-disabled', 'true');
  expect(errori).toEqual([]);
});

test('senza rete: messaggio chiaro, il PGN funziona e le partite salvate si aprono', async ({ page, context }) => {
  const errori = ascolta(page);
  await page.goto(BASE);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 30_000 }).toBe(true);
  await expect.poll(() => page.evaluate(async () => {
    let n = 0;
    for (const k of (await caches.keys()).filter((k) => k.includes('precache'))) n += (await (await caches.open(k)).keys()).length;
    return n;
  }), { timeout: 60_000, intervals: [500] }).toBeGreaterThan(100);
  await semina(page, 2);
  await expect(righe(page)).toHaveCount(2);
  await context.setOffline(true);
  await page.reload();
  await expect(righe(page)).toHaveCount(2);
  if (!largo(page)) await page.getByRole('link', { name: 'Importa', exact: true }).click();
  await page.route('https://api.chess.com/**', (route) => route.abort('internetdisconnected'));
  await nome(page).fill(IO);
  await cerca(page).click();
  await expect(page.getByRole('alert')).toHaveText('Per cercare serve internet. Le partite salvate si aprono lo stesso.');
  await page.getByRole('button', { name: 'Incolla PGN' }).click();
  await page.getByRole('textbox', { name: 'Testo PGN' }).fill(MOSSE);
  await page.getByRole('button', { name: 'Leggi partite' }).click();
  await expect(trovate(page)).toHaveCount(1);
  await context.setOffline(false);
  expect(errori.filter((e) => !/ERR_INTERNET_DISCONNECTED/.test(e))).toEqual([]);
});

test('PGN: rotto, più partite, varianti, doppioni, colore chiesto, testo mai interpretato', async ({ page }) => {
  const errori = ascolta(page);
  await page.goto(IMPORTA);
  await radio(page, 'Incolla PGN').click();
  const campo = page.getByRole('textbox', { name: 'Testo PGN' });
  const leggi = page.getByRole('button', { name: 'Leggi partite' });
  await campo.fill(`[White "A"]\n\n${MOSSE} 1-0\n\n[White "B"]\n\n1. xx yy 0-1`);
  await leggi.click();
  await expect(page.getByRole('alert')).toHaveText('Non riesco a leggere la partita 2.');
  await expect(righe(page)).toHaveCount(0);

  const una = `[White "<img src=x onerror=alert(1)>"]\n[Black "${ALTRO}"]\n\n${MOSSE} 1-0`;
  await campo.fill(`${una}\n\n${una}\n\n[Variant "Atomic"]\n\n1. e4 e5 0-1\n\n[White "C"]\n\n1. d4 d5 0-1`);
  await leggi.click();
  await expect(righe(page)).toHaveCount(2); // la copia non si ripete
  await expect(page.getByText('1 partita con altre regole non mostrata.')).toBeVisible();
  await expect(righe(page).first()).toContainText('<img src=x onerror=alert(1)>');
  await expect(page.locator('main img[src="x"]')).toHaveCount(0);
  await senzaScorrimento(page);

  await righe(page).first().getByRole('button').click();
  const foglio = page.getByRole('dialog', { name: 'Con che colore giocavi?' });
  await expect(foglio).toBeVisible();
  await foglio.getByRole('button', { name: `Nero: ${ALTRO}` }).click();
  await expect(page).toHaveURL(/#\/analisi\/pgn%3A[0-9a-f]{64}$/);
  await page.goto(PARTITE);
  await expect(salvate(page)).toContainText('Persa');

  await page.goto(IMPORTA);
  await radio(page, 'Incolla PGN').click();
  await page.getByTestId('file-pgn').setInputFiles({ name: 'a.pgn', mimeType: 'application/x-chess-pgn', buffer: Buffer.from(una) });
  await expect(righe(page)).toHaveCount(1);
  await expect(righe(page)).toContainText('Già salvata');
  await page.getByTestId('file-pgn').setInputFiles({ name: 'b.pgn', mimeType: 'application/x-chess-pgn', buffer: Buffer.alloc(1024 * 1024 + 1, 'a') });
  await expect(page.getByRole('alert')).toHaveText('Testo troppo grande: al massimo 1 MB.');
  expect(errori).toEqual([]);
});

test('elenco lungo, filtri, togliere una partita ed eliminare tutto con conferma', async ({ page }) => {
  const errori = ascolta(page);
  await semina(page, 120);
  await expect(righe(page)).toHaveCount(30);
  await entroIlTetto(page);
  await senzaScorrimento(page);
  await tocchiGrandi(page);
  await page.getByRole('button', { name: 'Mostra altre' }).click();
  await expect(righe(page)).toHaveCount(60);

  await page.getByRole('combobox', { name: 'Risultato' }).selectOption('patta');
  await page.getByRole('combobox', { name: 'Colore' }).selectOption('w');
  await expect(page.getByRole('status').filter({ hasText: '20 partite trovate.' })).toHaveCount(1);
  await expect(righe(page)).toHaveCount(20);
  await expect(righe(page).first()).toContainText('Patta');

  await righe(page).first().getByRole('button', { name: 'Togli la partita' }).click();
  const d = page.getByRole('alertdialog', { name: 'Togliere la partita?' });
  await expect(d).toContainText('analisi');
  await d.getByRole('button', { name: 'Annulla' }).click();
  await expect(righe(page)).toHaveCount(20);
  await righe(page).first().getByRole('button', { name: 'Togli la partita' }).click();
  await d.getByRole('button', { name: 'Togli' }).click();
  await expect(righe(page)).toHaveCount(19);

  await page.getByRole('button', { name: 'Elimina partite e nomi' }).click();
  await page.getByRole('alertdialog', { name: 'Eliminare tutto?' }).getByRole('button', { name: 'Elimina' }).click();
  await expect(page.getByText('Importa la prima partita.')).toBeVisible();
  expect(await account(page)).toBeNull();
  expect(errori).toEqual([]);
});

test('testo al 200%, inglese e parole', async ({ page }) => {
  const errori = ascolta(page);
  await fintoChesscom(page);
  await semina(page, 3);
  const grande = () => page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
  await grande();
  await expect(righe(page)).toHaveCount(3);
  await senzaScorrimento(page);
  await tocchiGrandi(page);
  await page.goto(IMPORTA);
  await nome(page).fill(IO);
  await cerca(page).click();
  await expect(righe(page)).toHaveCount(3);
  await senzaScorrimento(page);
  await radio(page, 'Incolla PGN').click();
  await senzaScorrimento(page);
  await page.goto(PARTITE);
  await inInglese(page);
  await expect(titolo(page, 'Games')).toBeVisible();
  await expect(salvate(page).first()).toContainText('Opponent');
  await entroIlTetto(page);
  await page.goto(IMPORTA);
  await expect(titolo(page, 'Import')).toBeVisible();
  await entroIlTetto(page);
  expect(errori).toEqual([]);
});

test('i riquadri di Oggi leggono le partite salvate', async ({ page }) => {
  await semina(page, 2);
  await page.goto(`${BASE}#/personalizza`);
  await page.getByRole('button', { name: /^Altri/ }).click();
  for (const n of ['Ultima partita', 'Errori gravi']) {
    const c = page.getByRole('switch', { name: n });
    if ((await c.getAttribute('aria-checked')) !== 'true') await c.click();
  }
  await page.goto(`${BASE}#/oggi`);
  await expect(page.locator('a.riquadro[href="#/analisi/lichess%3Ap1"]')).toBeVisible();
  await expect(page.locator('a.riquadro[href="#/partite"]')).toContainText('Errori gravi');
});
