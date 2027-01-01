import { gunzipSync } from 'node:zlib';
import { readdirSync, readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { expect, test, type Page, type TestInfo } from './csp';
import { premiRisolvi } from './partenza';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const CARTELLA = 'public/data/puzzles';

interface PuzzleDati { id: string; fen: string; moves: string[]; themes: string[]; rating: number }
const leggiFile = (f: string): PuzzleDati[] => JSON.parse(gunzipSync(readFileSync(`${CARTELLA}/${f}`)).toString()).puzzles;
let raccolta: Map<string, PuzzleDati> | null = null;
/** I puzzle degli stessi file che l'app legge: servono a conoscere la soluzione. */
function puzzleDi(id: string): PuzzleDati {
  if (!raccolta) raccolta = new Map(readdirSync(CARTELLA).filter((f) => f !== 'index.json.gz' && f.endsWith('.gz')).flatMap(leggiFile).map((p) => [p.id, p]));
  return raccolta.get(id)!;
}

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

const ingresso = async (page: Page): Promise<void> => {
  await page.goto(`${BASE}#/puzzle`);
  await expect(page.getByTestId('puz-inizia')).toBeVisible();
};
async function risolviInizia(page: Page): Promise<string> {
  await ingresso(page);
  await premiRisolvi(page);
  return pronto(page);
}
async function pronto(page: Page): Promise<string> {
  await expect(page.locator('.pz .scacchiera-tavola piece').first()).toBeVisible();
  await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
  return (await page.locator('.pz').getAttribute('data-puzzle-id'))!;
}

async function scrivi(page: Page, uci: string) {
  await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
  const campo = page.getByTestId('campo-mosse');
  if (!(await campo.isVisible())) await page.keyboard.press('/'); // dopo una mossa il campo può essere ancora aperto
  const dentro = campo.getByRole('textbox');
  await expect(dentro).toBeFocused();
  await dentro.fill(uci);
  await page.keyboard.press('Enter');
}

const mieMosse = (id: string) => puzzleDi(id).moves.slice(1).filter((_, i) => i % 2 === 0);
async function risolvi(page: Page, id: string) {
  for (const m of mieMosse(id)) await scrivi(page, m);
  await expect(page.locator('.pz')).toHaveAttribute('data-fase', 'risolto');
}

/** Una mossa legale che non è quella della soluzione e non dà matto (per sbagliare apposta). */
async function mossaSbagliata(page: Page, id: string): Promise<string> {
  // Dopo un errore il pezzo torna indietro: si guarda la posizione a scacchiera di nuovo libera.
  await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
  const fen = (await page.getByTestId('scacchiera').getAttribute('data-fen'))!;
  const giusta = puzzleDi(id).moves[1]!;
  for (const m of new Chess(fen).moves({ verbose: true })) {
    const uci = `${m.from}${m.to}`;
    if (m.promotion || giusta.startsWith(uci)) continue;
    const h = new Chess(fen);
    h.move(m);
    if (!h.isCheckmate()) return uci;
  }
  throw new Error('nessuna mossa sbagliata');
}

interface Tentativo { puzzleId: string; solved: boolean; score?: { r: number }; themes?: string[] }
const tentativi = (page: Page) => page.evaluate(() => new Promise<Tentativo[]>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const g = r.result.transaction('puzzleAttempts').objectStore('puzzleAttempts').getAll();
    g.onsuccess = () => { r.result.close(); ok(g.result as Tentativo[]); };
    g.onerror = () => ko(g.error);
  };
}));

const scrivi_dati = (page: Page, store: string, record: unknown[]) => page.evaluate(([s, dati]) => new Promise<void>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const t = r.result.transaction(s as string, 'readwrite');
    for (const d of dati as unknown[]) t.objectStore(s as string).put(d);
    t.oncomplete = () => { r.result.close(); ok(); };
    t.onerror = () => ko(t.error);
  };
}), [store, record] as const);

const scorre = (page: Page) => page.evaluate(() => ({
  lato: document.documentElement.scrollWidth - window.innerWidth,
  giu: document.documentElement.scrollHeight - window.innerHeight,
}));
const tavola = async (page: Page) => (await page.locator('.scacchiera-tavola').boundingBox())!;
const punti = async (page: Page) => Number(await page.getByTestId('puz-punti').locator('b').textContent());

/** Come in `oggi.spec`: testi visibili con una lettera; esclusi mosse, scacchiera e solo-lettori. I temi sono nomi, come le aperture. */
const parole = (page: Page) => page.evaluate(() => {
  const fuori = '.solo-lettori, .scacchiera-radice, .pz-righe, .pz-temi, svg, nav, .salta';
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest(fuori) || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});
async function entroIlTetto(page: Page, tetto = 8) {
  const p = await parole(page);
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(tetto);
}
const foto = (page: Page, info: TestInfo, nome: string) => page.screenshot({ path: info.outputPath(`${nome}.png`) });

test.describe('puzzle', () => {
  test('al primo «Risolvi» una sola domanda, che scrive la partenza; poi non torna', async ({ page }) => {
    const errori = ascolta(page);
    await ingresso(page);
    await page.getByTestId('puz-inizia').press('Enter');
    await expect(page.getByRole('heading', { level: 1, name: 'Da quanti punti parti?' })).toBeFocused();
    await expect(page.locator('[data-partenza]')).toHaveText([/^600\s*Principiante$/, /^1\.000\s*Gioco ogni tanto$/, /^1\.400\s*Gioco spesso$/, /^1\.800\s*Esperto$/, /^Non lo so$/]);
    // La domanda ha una parola accanto a ogni numero, per chi non li conosce.
    await entroIlTetto(page, 14);
    for (const b of await page.locator('[data-partenza]').all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    expect((await scorre(page)).lato).toBeLessThanOrEqual(0);
    await page.goBack(); // senza rispondere non si salva niente
    await expect(page.getByTestId('puz-inizia')).toBeFocused();
    await page.getByTestId('puz-inizia').click();
    await page.locator('[data-partenza="1800"]').press('Enter');
    const id = await pronto(page);
    expect(Math.abs(puzzleDi(id).rating - 1800)).toBeLessThanOrEqual(400);
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-punti')).toHaveText('1800 punti');
    await page.reload();
    await page.getByTestId('puz-inizia').click();
    await pronto(page);
    await expect(page.locator('[data-partenza]')).toHaveCount(0);
    expect(errori).toEqual([]);
  });

  test('chi ha già un punteggio non vede la domanda', async ({ page }) => {
    await ingresso(page);
    await premiRisolvi(page);
    await risolvi(page, await pronto(page));
    // Si toglie la partenza: resta solo il punteggio dei puzzle fatti.
    await page.evaluate(() => new Promise<void>((ok) => {
      const r = indexedDB.open('scacchi-aperture');
      r.onsuccess = () => {
        const t = r.result.transaction('profile', 'readwrite');
        t.objectStore('profile').delete('profile');
        t.oncomplete = () => { r.result.close(); ok(); };
      };
    }));
    await ingresso(page);
    await page.getByTestId('puz-inizia').click();
    await pronto(page);
    await expect(page.locator('[data-partenza]')).toHaveCount(0);
  });

  test('ingresso: punteggio di partenza, «Risolvi», nessuna voce senza dati', async ({ page }) => {
    const errori = ascolta(page);
    await ingresso(page);
    await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
    await expect(page.getByTestId('puz-punti')).toHaveText('1000 punti');
    await expect(page.getByText('provvisorio')).toBeVisible();
    await expect(page.getByTestId('puz-tema')).toBeVisible();
    await expect(page.getByTestId('puz-aperture')).toHaveCount(0);
    await expect(page.getByTestId('puz-sbagliati')).toHaveCount(0);
    await expect(page.locator(page.viewportSize()!.width < 600 ? 'nav.nav-inferiore' : 'nav.nav-laterale')).toBeVisible();
    expect((await scorre(page)).lato).toBeLessThanOrEqual(0);
    expect(errori).toEqual([]);
  });

  test('risolto: punti in più, tema solo dopo, «Avanti» lo sceglie l’utente, la scacchiera non si sposta', async ({ page }, info) => {
    const errori = ascolta(page);
    const id = await risolviInizia(page);
    await expect(page.locator('nav.nav-inferiore, nav.nav-laterale')).toHaveCount(0);
    const lato = puzzleDi(id).fen.split(' ')[1] === 'w' ? 'Nero' : 'Bianco'; // la prima mossa è dell'avversario
    await expect(page.getByRole('heading', { level: 1, name: `Muove il ${lato}` })).toBeVisible();
    await expect(page.locator('.pz-riga')).toHaveCount(mieMosse(id).length);
    await expect(page.getByTestId('puz-temi')).toHaveCount(0);
    await entroIlTetto(page);
    const prima = await tavola(page);
    await foto(page, info, 'gioco');
    await risolvi(page, id);
    await expect(page.getByTestId('puz-timbro')).toHaveText('Risolto');
    await expect(page.getByTestId('puz-esito')).toContainText(/\+\d+ punti, ora \d+/);
    expect(await punti(page)).toBeGreaterThan(1000);
    await expect(page.getByTestId('puz-temi')).toBeVisible();
    await expect(page.getByTestId('puz-principale')).toBeFocused();
    await expect(page.locator('.pz-riga-fatta')).toHaveCount(mieMosse(id).length);
    expect(await tavola(page)).toEqual(prima);
    await entroIlTetto(page);
    await foto(page, info, 'risolto');
    await page.waitForTimeout(1500);
    await expect(page.locator('.pz')).toHaveAttribute('data-puzzle-id', id); // niente avanzamento da solo
    const salvati = await tentativi(page);
    expect(salvati).toHaveLength(1);
    expect(salvati[0]).toMatchObject({ puzzleId: id, solved: true });
    expect(salvati[0]!.score!.r).toBeGreaterThan(1000);
    await page.getByTestId('puz-principale').click();
    await expect(page.locator('.pz')).not.toHaveAttribute('data-puzzle-id', id);
    await pronto(page);
    expect(await tavola(page)).toEqual(prima);
    expect(errori).toEqual([]);
  });

  test('sbagliata: punti tolti subito e una volta sola, tema ancora nascosto, poi si può finire', async ({ page }) => {
    const errori = ascolta(page);
    const id = await risolviInizia(page);
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByTestId('puz-esito')).toContainText('Sbagliata');
    await expect(page.getByTestId('puz-esito')).toContainText(/−\d+/);
    await expect(page.getByTestId('puz-temi')).toHaveCount(0);
    await entroIlTetto(page);
    const dopoErrore = await punti(page);
    expect(dopoErrore).toBeLessThan(1000);
    await risolvi(page, id);
    expect(await punti(page)).toBe(dopoErrore);
    expect((await tentativi(page)).map((t) => [t.puzzleId, t.solved])).toEqual([[id, false]]);
    expect(errori).toEqual([]);
  });

  test('due errori: «Soluzione», le mie mosse sulle righe, spiegazione dai dati e linea sulla scacchiera', async ({ page }) => {
    const errori = ascolta(page);
    const id = await risolviInizia(page);
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByTestId('puz-esito')).toContainText('Sbagliata');
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.locator('.pz')).toHaveAttribute('data-fase', 'fallito');
    await expect(page.getByTestId('puz-temi')).toHaveCount(0);
    await expect(page.getByTestId('puz-aiuto')).toHaveCount(0);
    await page.getByTestId('puz-principale').click();
    await expect(page.locator('.pz')).toHaveAttribute('data-fase', 'soluzione');
    await expect(page.locator('.pz-riga-fatta')).toHaveCount(mieMosse(id).length);
    const p = puzzleDi(id);
    const fine = new Chess(p.fen);
    for (const m of p.moves) fine.move({ from: m.slice(0, 2), to: m.slice(2, 4), ...(m[4] ? { promotion: m[4] } : {}) });
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', fine.fen(), { timeout: 15_000 });
    expect(await tentativi(page)).toHaveLength(1);
    expect(errori).toEqual([]);
  });

  // Puzzle noti, presi dai file: si aprono da «Sbagliati», così non dipendono dal seme del dispositivo.
  const tuttoIlGioco = (p: PuzzleDati, mosse: readonly string[]) => {
    const c = new Chess(p.fen);
    for (const m of mosse) c.move({ from: m.slice(0, 2), to: m.slice(2, 4), ...(m[4] ? { promotion: m[4] } : {}) });
    return c.fen();
  };
  const sbagliato = (puzzleId: string, i = 0) => ({
    id: `00000000-0000-4000-8000-00000000001${i}`, puzzleId, ts: '2026-11-02T10:00:00.000Z', solved: false, firstTry: false, ms: 4000,
    puzzleRating: puzzleDi(puzzleId)?.rating, themes: puzzleDi(puzzleId)?.themes,
    createdAt: '2026-11-01T10:00:00.000Z', updatedAt: '2026-11-01T10:00:00.000Z', deleted: false,
  });
  async function apriSbagliato(page: Page, id: string) {
    await ingresso(page);
    await scrivi_dati(page, 'puzzleAttempts', [sbagliato(id)]);
    await page.reload();
    await page.getByTestId('puz-sbagliati').click();
    expect(await pronto(page)).toBe(id);
  }

  test('la spiegazione della soluzione: dai dati, con la linea sulla scacchiera', async ({ page }, info) => {
    const errori = ascolta(page);
    const p = puzzleDi('rDYc1');
    await apriSbagliato(page, p.id);
    await page.getByTestId('puz-soluzione').click();
    const fine = tuttoIlGioco(p, p.moves);
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', fine, { timeout: 15_000 });
    await page.waitForTimeout(400);
    await page.getByTestId('puz-perche').click();
    await expect(page.locator('.spiega-testo')).toContainText('La soluzione');
    await foto(page, info, 'spiegazione');
    await page.locator('.spiega-testo .chip-linea').first().click();
    await expect(page.getByTestId('puz-ripristina')).toBeVisible();
    await page.waitForTimeout(400);
    await page.getByTestId('puz-ripristina').click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', fine);
    expect(errori).toEqual([]);
  });

  test('un altro matto vale: lo dice, e «Ripristina» torna alla mia posizione', async ({ page }) => {
    const errori = ascolta(page);
    const p = puzzleDi('658Hx');
    const mia = 'b5c4';
    expect(p.moves[1]).not.toBe(mia);
    const raggiunta = tuttoIlGioco(p, [p.moves[0]!, mia]);
    await apriSbagliato(page, p.id);
    await scrivi(page, mia);
    await expect(page.locator('.pz')).toHaveAttribute('data-fase', 'risolto');
    await expect(page.getByTestId('puz-altro')).toHaveText('Anche il tuo matto vale.');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', raggiunta);
    expect(await scorre(page)).toEqual({ lato: 0, giu: 0 });
    await page.waitForTimeout(400);
    await page.getByTestId('puz-perche').click();
    await page.locator('.spiega-testo .chip-linea').first().click();
    await page.waitForTimeout(1500);
    await page.getByTestId('puz-ripristina').click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', raggiunta);
    expect(errori).toEqual([]);
  });

  test('promozione: si sceglie il pezzo sulla scacchiera', async ({ page }) => {
    const errori = ascolta(page);
    const p = puzzleDi('BGFVd');
    await apriSbagliato(page, p.id);
    const scacchiera = (await tavola(page));
    // Chi risolve qui è il Bianco: a1 in basso a sinistra.
    const casa = (c: string) => ({ x: scacchiera.x + (c.charCodeAt(0) - 97 + 0.5) * scacchiera.width / 8, y: scacchiera.y + (8 - Number(c[1]) + 0.5) * scacchiera.height / 8 });
    for (const c of ['g7', 'h8']) { const q = casa(c); await page.mouse.click(q.x, q.y); }
    await page.getByTestId('promozione').getByRole('button', { name: 'Donna' }).click();
    await expect(page.locator('.pz')).toHaveAttribute('data-fase', 'risolto');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', tuttoIlGioco(p, p.moves));
    expect(errori).toEqual([]);
  });

  test('il fuoco: sul titolo a ogni cambio di vista, al ritorno sulla voce di partenza', async ({ page }) => {
    await ingresso(page);
    await page.getByTestId('puz-tema').click();
    await expect(page.locator('#titolo-pagina')).toHaveText('Scegli un tema');
    await expect(page.locator('#titolo-pagina')).toBeFocused();
    await page.getByRole('button', { name: 'Indietro' }).click();
    await expect(page.getByTestId('puz-tema')).toBeFocused();
    await page.getByTestId('puz-tema').click();
    await page.getByRole('button', { name: 'Forchetta' }).click();
    await pronto(page);
    await expect(page.locator('#titolo-pagina')).toBeFocused();
    await page.goBack();
    await expect(page.getByTestId('puz-tema')).toBeFocused();
    await premiRisolvi(page);
    await pronto(page);
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-inizia')).toBeFocused();
  });

  test('sbagliati che i dati non hanno più: non si contano e non si propongono', async ({ page }) => {
    const errori = ascolta(page);
    await ingresso(page);
    const vero = leggiFile('t-fork.json.gz')[0]!.id;
    await scrivi_dati(page, 'puzzleAttempts', [sbagliato(vero), sbagliato('zzzzz', 1)]);
    await page.reload();
    await expect(page.getByTestId('puz-sbagliati').locator('.pz-voce-dato')).toHaveText('1');
    await page.getByTestId('puz-sbagliati').click();
    await risolvi(page, await pronto(page));
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    await expect(page.getByTestId('puz-sbagliati')).toHaveCount(0);
    expect(errori).toEqual([]);
  });

  test('rilettura del punteggio fallita a puzzle in corso: il gioco resta', async ({ page }) => {
    const id = await risolviInizia(page);
    // Dopo il salvataggio del tentativo il profilo non si legge più: solo la rilettura lo incontra.
    await page.evaluate(() => {
      let salvato = false;
      const put = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (this: IDBObjectStore, ...a: Parameters<IDBObjectStore['put']>) {
        if (this.name === 'puzzleAttempts') salvato = true;
        return put.apply(this, a);
      };
      for (const nome of ['get', 'getAll'] as const) {
        const vero = IDBObjectStore.prototype[nome] as (...a: unknown[]) => IDBRequest;
        (IDBObjectStore.prototype as unknown as Record<string, unknown>)[nome] = function (this: IDBObjectStore, ...a: unknown[]) {
          if (salvato && this.name === 'profile') throw new DOMException('rotto', 'UnknownError');
          return vero.apply(this, a);
        };
      }
    });
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByTestId('puz-esito')).toContainText('Sbagliata');
    await page.waitForTimeout(500);
    await expect(page.locator('.pz')).toHaveAttribute('data-puzzle-id', id);
  });

  test('tastiera: S dà l’aiuto (conta come errore), Invio va avanti', async ({ page }) => {
    const errori = ascolta(page);
    const id = await risolviInizia(page);
    await page.keyboard.press('s');
    await expect(page.getByTestId('puz-esito')).toContainText(/−\d+/);
    await expect(page.getByTestId('puz-esito')).toContainText(`muovi il pezzo in ${mieMosse(id)[0]!.slice(0, 2)}`);
    await risolvi(page, id);
    await expect(page.getByTestId('puz-principale')).toBeFocused();
    await page.locator('#titolo-pagina').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.pz')).not.toHaveAttribute('data-puzzle-id', id);
    expect(errori).toEqual([]);
  });

  test('doppio tocco o doppio clic su «Avanti»: il secondo non preme «Aiuto» (costerebbe punti)', async ({ page }, info) => {
    const id = await risolviInizia(page);
    await risolvi(page, id);
    const b = (await page.getByTestId('puz-principale').boundingBox())!;
    const [x, y] = [b.x + b.width / 2, b.y + b.height / 2];
    const tocco = info.project.name.startsWith('telefono');
    if (tocco) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
    await expect(page.locator('.pz')).not.toHaveAttribute('data-puzzle-id', id);
    const sotto = (await page.getByTestId('puz-aiuto').boundingBox())!;
    // Il comando nuovo sta sotto il dito (altrimenti la prova non direbbe niente).
    expect(x >= sotto.x && x <= sotto.x + sotto.width).toBe(true);
    if (tocco) await page.touchscreen.tap(x, y);
    else { await page.mouse.down({ clickCount: 2 }); await page.mouse.up({ clickCount: 2 }); }
    await page.waitForTimeout(400);
    expect(await tentativi(page)).toHaveLength(1);
  });

  test('uscita a metà: senza errori torna lo stesso puzzle, con un errore il punto è contato e se ne propone un altro', async ({ page }) => {
    const id = await risolviInizia(page);
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    await page.reload();
    expect(await risolviInizia(page)).toBe(id);
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByTestId('puz-esito')).toContainText('Sbagliata');
    await page.goBack(); // «Indietro» del telefono: all'ingresso, non alla sezione di prima
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    await expect(page.getByTestId('puz-sbagliati')).toContainText('1');
    await premiRisolvi(page);
    expect(await pronto(page)).not.toBe(id);
    expect(await tentativi(page)).toHaveLength(1);
  });

  test('un tema: senza punteggio, soltanto quel tema', async ({ page }) => {
    const errori = ascolta(page);
    await ingresso(page);
    await page.getByTestId('puz-tema').click();
    await expect(page.getByRole('heading', { level: 1, name: 'Scegli un tema' })).toBeVisible();
    expect((await scorre(page)).lato).toBeLessThanOrEqual(0);
    await page.getByRole('button', { name: 'Forchetta' }).click();
    const id = await pronto(page);
    expect(puzzleDi(id).themes).toContain('fork');
    await expect(page.getByTestId('puz-punti')).toHaveCount(0);
    await expect(page.locator('.pz-modo')).toHaveText('Forchetta');
    await risolvi(page, id);
    const t = await tentativi(page);
    expect(t).toHaveLength(1);
    expect(t[0]!.score).toBeUndefined();
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-punti')).toHaveText('1000 punti');
    expect(errori).toEqual([]);
  });

  test('«Dalle mie aperture»: con un repertorio, puzzle della sua famiglia, senza punteggio', async ({ page }) => {
    const errori = ascolta(page);
    await ingresso(page);
    const ts = '2026-12-20T10:00:00.000Z';
    await scrivi_dati(page, 'repertoires', [{
      id: '3f1c2b7e-5a4d-4e8b-9c1a-2d3e4f5a6b7c', createdAt: ts, updatedAt: ts, deleted: false, color: 'b', treeId: 'b-sicilian-defense-e2e4',
      choices: [{ key: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -', uci: 'c7c5' }], dataVersion: 'prova',
    }]);
    await page.reload();
    await page.getByTestId('puz-aperture').click();
    const id = await pronto(page);
    expect(leggiFile('f-sicilian_defense.json.gz').map((p) => p.id)).toContain(id);
    await expect(page.getByTestId('puz-punti')).toHaveCount(0);
    expect(errori).toEqual([]);
  });

  test('chi viene dalla versione 1: lo storico resta, non dà punti, gli sbagliati si rivedono', async ({ page }) => {
    const errori = ascolta(page);
    await ingresso(page);
    const vecchi = leggiFile('t-fork.json.gz').slice(0, 2);
    await scrivi_dati(page, 'puzzleAttempts', vecchi.map((p, i) => ({
      id: `00000000-0000-4000-8000-00000000000${i}`, puzzleId: p.id, ts: `2026-11-0${i + 1}T10:00:00.000Z`, solved: i === 0, firstTry: i === 0, ms: 4000,
      createdAt: '2026-11-01T10:00:00.000Z', updatedAt: '2026-11-01T10:00:00.000Z', deleted: false,
    })));
    await page.reload();
    await expect(page.getByTestId('puz-punti')).toHaveText('1000 punti');
    await expect(page.getByTestId('puz-statistiche')).toHaveText('Uno risolto');
    await page.getByTestId('puz-sbagliati').click();
    const id = await pronto(page);
    expect(id).toBe(vecchi[1]!.id);
    await risolvi(page, id);
    await page.getByTestId('puz-principale').click();
    await expect(page.getByText('Hai visto tutti questi puzzle.')).toBeVisible();
    await page.getByRole('button', { name: 'Indietro' }).last().click();
    await expect(page.getByTestId('puz-punti')).toHaveText('1000 punti');
    await expect(page.getByTestId('puz-statistiche')).toHaveText('2 risolti');
    await expect(page.getByTestId('puz-sbagliati')).toHaveCount(0);
    expect(errori).toEqual([]);
  });

  test('salvataggio fallito: lo dice, la posizione resta, si riprova', async ({ page }) => {
    const id = await risolviInizia(page);
    await page.evaluate(() => {
      const w = window as unknown as { rimetti: () => void };
      const vero = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (this: IDBObjectStore, ...a: Parameters<IDBObjectStore['put']>) {
        if (this.name === 'puzzleAttempts') throw new DOMException('pieno', 'QuotaExceededError');
        return vero.apply(this, a);
      };
      w.rimetti = () => { IDBObjectStore.prototype.put = vero; };
    });
    const fen = (await page.getByTestId('scacchiera').getAttribute('data-fen'))!;
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByRole('alert')).toHaveText('Non riesco a salvare questo risultato.');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', fen);
    await expect(page.getByTestId('puz-punti')).toContainText('1000');
    expect(await tentativi(page)).toEqual([]);
    await page.evaluate(() => (window as unknown as { rimetti: () => void }).rimetti());
    await risolvi(page, id);
    await expect(page.getByRole('alert')).toHaveCount(0);
    expect(await tentativi(page)).toHaveLength(1);
  });

  for (const [w, h] of [[360, 640], [360, 800], [1366, 768]] as const) {
    test(`${w}x${h}: senza scorrere durante il puzzle, scacchiera ferma, tocchi da 44 px`, async ({ page }, info) => {
      test.skip(info.project.name !== 'telefono', 'Il viewport si imposta qui: basta un progetto.');
      await page.setViewportSize({ width: w, height: h });
      const id = await risolviInizia(page);
      const prima = await tavola(page);
      const ferma = async () => {
        expect(await scorre(page)).toEqual({ lato: 0, giu: 0 });
        expect(await tavola(page)).toEqual(prima);
        for (const b of await page.locator('.pz button:visible:not(.scacchiera-tavola button)').all()) {
          const r = (await b.boundingBox())!;
          if (!(await b.evaluate((e) => !!e.closest('.scacchiera-radice')))) expect(Math.min(r.width, r.height)).toBeGreaterThanOrEqual(44);
          expect(r.y + r.height).toBeLessThanOrEqual(h);
        }
      };
      await ferma();
      await scrivi(page, await mossaSbagliata(page, id));
      await expect(page.getByTestId('puz-esito')).toContainText('Sbagliata');
      await ferma();
      await page.getByTestId('puz-soluzione').click();
      await expect(page.locator('.pz')).toHaveAttribute('data-fase', 'soluzione');
      await ferma();
      await foto(page, info, `${w}x${h}-soluzione`);
    });
  }

  test('telefono in orizzontale: scacchiera intera a sinistra e comandi visibili', async ({ page }, info) => {
    test.skip(info.project.name !== 'telefono', 'Il viewport si imposta qui: basta un progetto.');
    await page.setViewportSize({ width: 740, height: 360 });
    await risolviInizia(page);
    const t = await tavola(page);
    expect(t.width).toBeGreaterThanOrEqual(240);
    expect(t.y + t.height).toBeLessThanOrEqual(360);
    const aiuto = (await page.getByTestId('puz-aiuto').boundingBox())!;
    expect(aiuto.x).toBeGreaterThanOrEqual(t.x + t.width);
    expect(await scorre(page)).toEqual({ lato: 0, giu: 0 });
  });

  test('testo al 200%: nessuno scorrimento di lato e i comandi si raggiungono', async ({ page }) => {
    await ingresso(page);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    expect((await scorre(page)).lato).toBeLessThanOrEqual(0);
    await premiRisolvi(page);
    const id = await pronto(page);
    expect((await scorre(page)).lato).toBeLessThanOrEqual(0);
    await page.getByTestId('puz-soluzione').click();
    await expect(page.locator('.pz')).toHaveAttribute('data-puzzle-id', id);
    await page.getByTestId('puz-principale').scrollIntoViewIfNeeded();
    await expect(page.getByTestId('puz-principale')).toBeInViewport();
    expect((await scorre(page)).lato).toBeLessThanOrEqual(0);
  });

  test('in inglese, tema scuro e movimento ridotto', async ({ page }) => {
    const errori = ascolta(page);
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await ingresso(page);
    const ts = '2026-12-20T10:00:00.000Z';
    await scrivi_dati(page, 'profile', [{ id: 'profile', createdAt: ts, updatedAt: ts, deleted: false, prefs: { lingua: 'en' } }]);
    await page.evaluate(() => localStorage.setItem('scacchi-aperture:lingua', 'en'));
    await page.reload();
    await page.getByRole('button', { name: 'Solve' }).click();
    await expect(page.locator('[data-partenza="non-so"]')).toHaveText('Not sure');
    await entroIlTetto(page, 14);
    await page.locator('[data-partenza="non-so"]').click();
    const id = await pronto(page);
    await entroIlTetto(page);
    await risolvi(page, id);
    await expect(page.getByTestId('puz-timbro')).toHaveText('Solved');
    expect(await page.locator('.timbro').evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
    await entroIlTetto(page);
    expect(errori).toEqual([]);
  });
});

test.describe('puzzle senza service worker', () => {
  test.use({ serviceWorkers: 'block' });

  test('file non ancora scaricato: «senza rete», con «Riprova»', async ({ page }) => {
    await ingresso(page);
    await page.route('**/data/puzzles/g-*', (r) => r.abort());
    await premiRisolvi(page);
    await expect(page.getByText('Non è ancora sul dispositivo. Collegati una volta.')).toBeVisible();
    await page.unroute('**/data/puzzles/g-*');
    await page.getByRole('button', { name: 'Riprova' }).click();
    await pronto(page);
  });

  test('tema che arriva piano: «Carico…», un secondo tocco non avvia altro, «Indietro» annulla', async ({ page }) => {
    const errori = ascolta(page);
    await ingresso(page);
    await page.getByTestId('puz-tema').click();
    let richieste = 0;
    let sblocca!: () => void;
    const attesa = new Promise<void>((ok) => { sblocca = ok; });
    await page.route('**/data/puzzles/g-*', async (r) => { richieste++; await attesa; await r.continue(); });
    const forchetta = page.getByRole('button', { name: 'Forchetta' });
    await forchetta.click();
    await expect(forchetta).toHaveAttribute('aria-busy', 'true');
    await expect(forchetta.getByRole('status')).toHaveText('Carico…');
    await page.getByRole('button', { name: 'Inchiodatura' }).click({ force: true });
    await expect(page.locator('.pz-scelte [aria-busy="true"]')).toHaveCount(1);
    expect(richieste).toBe(1);
    sblocca();
    await pronto(page);
    await expect(page.locator('.pz-modo')).toHaveText('Forchetta');
    expect(errori).toEqual([]);
  });

  test('raccolta mancante nei dati: nessun puzzle inventato', async ({ page }) => {
    const indice = JSON.parse(gunzipSync(readFileSync(`${CARTELLA}/index.json.gz`)).toString());
    delete indice.general;
    await page.route('**/data/puzzles/index.json.gz', (r) => r.fulfill({ body: JSON.stringify(indice) }));
    await ingresso(page);
    await premiRisolvi(page);
    await expect(page.getByText('Nessun puzzle disponibile.')).toBeVisible();
    await expect(page.locator('.pz')).toHaveCount(0);
  });
});

test('«Indietro» mentre si salva la partenza: si torna all’ingresso e nessun puzzle parte', async ({ page }) => {
  const errori = ascolta(page);
  await ingresso(page);
  await page.getByTestId('puz-inizia').click();
  await expect(page.locator('[data-partenza="1400"]')).toBeVisible();
  // Da qui ogni scrittura finisce dopo un secondo e mezzo.
  await page.evaluate(() => {
    const vero = IDBTransaction.prototype.addEventListener;
    IDBTransaction.prototype.addEventListener = function (this: IDBTransaction, tipo: string, f: EventListenerOrEventListenerObject, o?: boolean | AddEventListenerOptions) {
      const lento = tipo === 'complete' && this.mode === 'readwrite' && typeof f === 'function' ? (e: Event) => { setTimeout(() => f.call(this, e), 1500); } : f;
      vero.call(this, tipo, lento, o);
    } as typeof vero;
  });
  await page.locator('[data-partenza="1400"]').click();
  await expect(page.locator('[data-partenza="1400"]')).toHaveAttribute('aria-busy', 'true');
  await expect(page.locator('[data-partenza="1400"]')).toContainText('Carico');
  await page.getByRole('button', { name: 'Indietro' }).click();
  await expect(page.getByTestId('puz-inizia')).toBeVisible();
  await page.waitForTimeout(3000);
  await expect(page.locator('.pz')).toHaveCount(0);
  await expect(page.getByTestId('puz-inizia')).toBeVisible();
  expect(errori).toEqual([]);
});
