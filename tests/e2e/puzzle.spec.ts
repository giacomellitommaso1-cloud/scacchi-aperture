import { gunzipSync } from 'node:zlib';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { expect, test, type Page } from '@playwright/test';
import { LEVELS } from '../../src/core/params';
import { difficoltaDi } from '../../src/puzzles/filtri';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const FAMIGLIA = 'sicilian_defense';

interface PuzzleDati { id: string; fen: string; moves: string[]; themes: string[]; rating: number }
const caricati = new Map<string, PuzzleDati[]>();
/** I puzzle dello stesso file che l'app legge (public/data/puzzles): servono a conoscere la soluzione. */
function puzzleDi(file: string): PuzzleDati[] {
  if (!caricati.has(file)) caricati.set(file, JSON.parse(gunzipSync(readFileSync(`public/data/puzzles/${file}.json.gz`)).toString()).puzzles);
  return caricati.get(file)!;
}

/** Il rating di un puzzle: si cerca nei file dei temi e delle famiglie (a richiesta, uno alla volta). */
function ratingDi(id: string): number {
  const cartella = 'public/data/puzzles';
  const file = readdirSync(cartella).filter((f) => /^[tf]-.*\.json\.gz$/.test(f)).map((f) => f.replace('.json.gz', ''));
  for (const f of file) {
    if (!existsSync(`${cartella}/${f}.json.gz`)) continue;
    const p = puzzleDi(f).find((x) => x.id === id);
    if (p) return p.rating;
  }
  throw new Error(`puzzle ${id} non trovato`);
}

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

const SCHEMA = '2026-12-20T10:00:00.000Z';
/** Scrive nel database dell'app (dopo che l'app l'ha creato) e ricarica: punteggio di partenza dei puzzle e, se serve, un repertorio vero. */
async function preparaDati(page: Page, livello: 1 | 2 | 3 | 4 | 5, repertorio = false) {
  await page.goto(`${BASE}#/puzzle`);
  await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
  await page.evaluate(
    ([punteggio, rep, ts]) => new Promise<void>((ok, ko) => {
      const r = indexedDB.open('scacchi-aperture');
      r.onerror = () => ko(r.error);
      r.onsuccess = () => {
        const db = r.result;
        const t = db.transaction(['profile', 'repertoires'], 'readwrite');
        t.objectStore('profile').put({ id: 'profile', createdAt: ts, updatedAt: ts, deleted: false, puzzleStart: punteggio });
        if (rep) {
          // Scelte come in `RepertoireRecord`: dopo 1.e4 il Nero gioca c5 (Difesa Siciliana).
          t.objectStore('repertoires').put({
            id: '3f1c2b7e-5a4d-4e8b-9c1a-2d3e4f5a6b7c', createdAt: ts, updatedAt: ts, deleted: false, color: 'b', treeId: 'b-sicilian-defense-e2e4',
            choices: [{ key: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -', uci: 'c7c5' }], dataVersion: 'prova',
          });
        }
        t.oncomplete = () => { db.close(); ok(); };
        t.onerror = () => ko(t.error);
      };
    }),
    [LEVELS[livello].puzzleCenter, repertorio, SCHEMA] as const,
  );
  await page.reload();
  await expect(page.getByTestId('puz-inizia')).toBeVisible();
}

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

async function senzaScorrimento(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
}

async function scegliFamiglia(page: Page, ricerca: string, nome: string) {
  await page.getByRole('searchbox', { name: "Cerca un'apertura" }).fill(ricerca);
  await page.getByRole('radio', { name: new RegExp(`(^|\\s)${nome}`) }).check({ force: true });
}

async function inizia(page: Page, ricerca = 'Sicilian', nome = 'Sicilian Defense') {
  await page.goto(`${BASE}#/puzzle`);
  await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
  await scegliFamiglia(page, ricerca, nome);
  await page.getByTestId('puz-inizia').click();
  await expect(page.locator('.puz-gioco')).toBeVisible();
  await expect(page.locator('cg-board piece').first()).toBeVisible();
}

const idCorrente = (page: Page) => page.locator('.puz-gioco').getAttribute('data-puzzle-id');
const soluzione = (id: string) => puzzleDi(`f-${FAMIGLIA}`).find((p) => p.id === id)!;

async function scrivi(page: Page, uci: string) {
  await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
  const campo = page.getByTestId('campo-mosse');
  if (!(await campo.isVisible())) await page.keyboard.press('/'); // dopo una mossa il campo può essere ancora aperto
  const ingresso = campo.getByRole('textbox');
  await expect(ingresso).toBeFocused();
  await ingresso.fill(uci);
  await page.keyboard.press('Enter');
}

/** Gioca tutte le mosse di chi risolve (quelle in posizione pari dopo la prima mossa dell'archivio). */
async function risolvi(page: Page, id: string) {
  const p = soluzione(id);
  const mie = p.moves.slice(1).filter((_, i) => i % 2 === 0);
  for (const [i, m] of mie.entries()) {
    await scrivi(page, m);
    if (i < mie.length - 1) {
      // Mossa giusta: risponde l'avversario, poi tocca di nuovo a chi risolve (la scacchiera è bloccata nel frattempo).
      await expect(page.getByTestId('puz-messaggio')).toHaveText('Giusto! Continua.');
      await expect(page.getByTestId('puz-messaggio')).toContainText(/^Tocca al (Bianco|Nero)/);
    }
  }
  await expect(page.getByTestId('puz-messaggio')).toHaveText('Giusto! Puzzle risolto.');
}

/** Una mossa legale che non è quella della soluzione e non dà matto (per sbagliare apposta). */
async function mossaSbagliata(page: Page, id: string): Promise<string> {
  const fen = (await page.getByTestId('scacchiera').getAttribute('data-fen'))!;
  const giusta = soluzione(id).moves[1]!;
  const g = new Chess(fen);
  for (const m of g.moves({ verbose: true })) {
    const uci = `${m.from}${m.to}${m.promotion ?? ''}`;
    if (uci === giusta || m.promotion) continue;
    const h = new Chess(fen);
    h.move(m);
    if (!h.isCheckmate()) return uci;
  }
  throw new Error('nessuna mossa sbagliata');
}

test.describe('puzzle', () => {
  test('risolto giusto: «Perché» si apre a richiesta, «Prossimo» resta il pulsante principale', async ({ page }) => {
    const errori = ascolta(page);
    await inizia(page);
    await risolvi(page, (await idCorrente(page))!);
    const prossimo = page.getByTestId('puz-principale');
    await expect(prossimo).toBeFocused();
    const perche = page.getByTestId('puz-perche');
    const pannello = page.getByRole('region', { name: 'Perché' });
    await expect(pannello).toHaveCount(0);
    await perche.click();
    await expect(perche).toHaveAttribute('aria-expanded', 'true');
    await expect(pannello.getByTestId('pannello-corpo')).toContainText(/\S/);
    await expect(prossimo).toBeInViewport();
    await prossimo.click();
    await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 2 di 5');
    await expect(pannello).toHaveCount(0);
    expect(errori).toEqual([]);
  });

  test('«Le mie aperture» con un repertorio vero: i puzzle sono della famiglia del repertorio', async ({ page }) => {
    const errori = ascolta(page);
    await preparaDati(page, 3, true);
    await expect(page.getByRole('heading', { name: 'Le mie aperture' })).toBeVisible();
    await page.getByRole('radio', { name: /^Tutte le mie aperture/ }).check({ force: true });
    await page.getByRole('radiogroup', { name: 'Difficoltà' }).getByRole('radio', { name: 'Facile' }).click();
    await page.getByTestId('puz-inizia').click();
    await expect(page.locator('.puz-gioco')).toBeVisible();
    const id = (await idCorrente(page))!;
    const famiglie = new Set(puzzleDi('f-sicilian_defense').map((p) => p.id));
    expect(famiglie.has(id)).toBe(true);
    expect(difficoltaDi(ratingDi(id), LEVELS[3].puzzleCenter)).toBe('easy');
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  for (const [livello, diff, chiave] of [[3, 'Facile', 'easy'], [3, 'Difficile', 'hard'], [4, 'Medio', 'medium'], [4, 'Difficile', 'hard'], [5, 'Medio', 'medium'], [5, 'Difficile', 'hard']] as const) {
    test(`«Qualsiasi apertura», punteggio attorno a ${LEVELS[livello].puzzleCenter}, ${diff}: mostra puzzle veri di quella difficoltà`, async ({ page }) => {
      const errori = ascolta(page);
      await preparaDati(page, livello);
      await page.getByRole('radiogroup', { name: 'Difficoltà' }).getByRole('radio', { name: diff }).click();
      await page.getByTestId('puz-inizia').click();
      await expect(page.locator('.puz-gioco')).toBeVisible();
      await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 1 di 5');
      await expect(page.locator('cg-board piece').first()).toBeVisible();
      const id = (await idCorrente(page))!;
      expect(difficoltaDi(ratingDi(id), LEVELS[livello].puzzleCenter)).toBe(chiave);
      await senzaScorrimento(page);
      expect(errori).toEqual([]);
    });
  }

  test('«Esci» a metà puzzle dopo una mossa: tentativo salvato come non risolto', async ({ page }) => {
    await inizia(page);
    const id = (await idCorrente(page))!;
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByTestId('puz-messaggio')).toHaveText('Non è questa. Prova ancora.');
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    const tentativi = () => page.evaluate(
      () => new Promise<[string, boolean][]>((ok, ko) => {
        const r = indexedDB.open('scacchi-aperture');
        r.onerror = () => ko(r.error);
        r.onsuccess = () => {
          const g = r.result.transaction('puzzleAttempts').objectStore('puzzleAttempts').getAll();
          g.onsuccess = () => { r.result.close(); ok((g.result as { puzzleId: string; solved: boolean }[]).map((t) => [t.puzzleId, t.solved])); };
          g.onerror = () => ko(g.error);
        };
      }),
    );
    // Il salvataggio è in sottofondo: si attende che arrivi, e dopo una ricarica deve essercene ancora uno solo.
    await expect.poll(tentativi).toEqual([[id, false]]);
    await page.reload();
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    expect(await tentativi()).toEqual([[id, false]]);
    await expect(page.getByTestId('puz-statistiche')).toHaveText('Non hai ancora risolto nessun puzzle.');
  });

  test('scelta dei filtri: apertura, difficoltà, nessun gruppo «Le mie aperture» senza repertorio', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(`${BASE}#/puzzle`);
    await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
    const larghezza = page.viewportSize()!.width;
    await expect(page.locator(larghezza < 600 ? 'nav.nav-inferiore' : 'nav.nav-laterale')).toBeVisible();
    await expect(page.getByTestId('puz-statistiche')).toHaveText('Non hai ancora risolto nessun puzzle.');
    await expect(page.getByRole('radio', { name: /^Qualsiasi apertura/ })).toBeChecked();
    await expect(page.getByRole('heading', { name: 'Le mie aperture' })).toHaveCount(0);
    const diff = page.getByRole('radiogroup', { name: 'Difficoltà' });
    await expect(diff.getByRole('radio')).toHaveCount(3);
    await expect(diff.getByRole('radio', { name: 'Medio' })).toBeChecked();
    await diff.getByRole('radio', { name: 'Facile' }).click();
    await expect(diff.getByRole('radio', { name: 'Facile' })).toBeChecked();
    await page.getByRole('searchbox', { name: "Cerca un'apertura" }).fill('sicil');
    await expect(page.getByRole('radio', { name: /Sicilian Defense/ })).toBeVisible();
    await expect(page.getByRole('radio', { name: /^Qualsiasi apertura/ })).toHaveCount(0);
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('nessun puzzle con questi filtri', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(`${BASE}#/puzzle`);
    await scegliFamiglia(page, 'Amsterdam', 'Amsterdam Attack');
    await page.getByTestId('puz-inizia').click();
    await expect(page.getByText('Nessun puzzle con questi filtri. Prova una difficoltà diversa.')).toBeVisible();
    await page.getByRole('button', { name: 'Cambia i filtri' }).click();
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    await senzaScorrimento(page);
    expect(errori).toEqual([]);
  });

  test('serie da 5 risolta mossa per mossa, «Ancora 5», tentativi salvati', async ({ page }) => {
    test.setTimeout(120_000);
    const errori = ascolta(page);
    await inizia(page);
    const primi: string[] = [];
    // Durante il puzzle la barra non c'è e resta «Esci».
    await expect(page.locator('nav.nav-inferiore, nav.nav-laterale')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Esci' })).toBeVisible();
    await expect(page.getByTestId('puz-messaggio')).toContainText(/^Tocca al (Bianco|Nero): trova la mossa migliore$/);
    for (let i = 1; i <= 5; i++) {
      await expect(page.getByTestId('puz-progresso')).toHaveText(`Puzzle ${i} di 5`);
      const id = (await idCorrente(page))!;
      primi.push(id);
      await risolvi(page, id);
      await page.getByTestId('puz-principale').click();
    }
    await expect(page.getByTestId('puz-riepilogo')).toHaveText('Hai risolto 5 puzzle su 5.');
    expect(new Set(primi).size).toBe(5);
    await senzaScorrimento(page);
    await page.getByTestId('puz-ancora').click();
    await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 1 di 5');
    const nuovo = (await idCorrente(page))!;
    expect(primi).not.toContain(nuovo);
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-statistiche')).toHaveText('Puzzle risolti: 5, di cui 5 al primo tentativo.');
    // I tentativi sono salvati: dopo aver ricaricato la pagina ci sono ancora.
    await page.reload();
    await expect(page.getByTestId('puz-statistiche')).toHaveText('Puzzle risolti: 5, di cui 5 al primo tentativo.');
    expect(errori).toEqual([]);
  });

  test('due errori: «Vedi la soluzione» con la soluzione animata e la spiegazione', async ({ page }) => {
    const errori = ascolta(page);
    await inizia(page);
    const id = (await idCorrente(page))!;
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByTestId('puz-messaggio')).toHaveText('Non è questa. Prova ancora.');
    await expect(page.getByTestId('puz-principale')).toHaveCount(0);
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByTestId('puz-messaggio')).toHaveText('Non è questa. Puoi vedere la soluzione.');
    await page.getByTestId('puz-principale').click();
    await expect(page.getByTestId('puz-messaggio')).toHaveText('Ecco la soluzione.');
    // La spiegazione viene solo dai fatti verificati: dice «La soluzione è» e cita le mosse dell'archivio.
    const corpo = page.getByTestId('pannello-corpo');
    await expect(corpo).toContainText('La soluzione');
    await expect(corpo).not.toContainText('Analisi non disponibile');
    const mosse = soluzione(id).moves.slice(1);
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /./);
    await expect(page.locator('.chip-linea').first()).toBeVisible();
    // La linea si ferma sull'ultima posizione della soluzione.
    const finale = new Chess(soluzione(id).fen);
    finale.move({ from: soluzione(id).moves[0]!.slice(0, 2), to: soluzione(id).moves[0]!.slice(2, 4), promotion: soluzione(id).moves[0]![4] });
    for (const m of mosse) finale.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', finale.fen(), { timeout: 15_000 });
    await senzaScorrimento(page);
    await expect(page.getByTestId('puz-principale')).toHaveText(/Prossimo/);
    await page.getByTestId('puz-principale').click();
    await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 2 di 5');
    expect(errori).toEqual([]);
  });

  test('«Vedi la soluzione» durante il puzzle: soluzione mostrata, puzzle non risolto', async ({ page }) => {
    const errori = ascolta(page);
    await inizia(page);
    const id = (await idCorrente(page))!;
    const tentativi = () => page.evaluate(() => new Promise<{ puzzleId: string; solved: boolean }[]>((ok, ko) => {
      const r = indexedDB.open('scacchi-aperture');
      r.onerror = () => ko(r.error);
      r.onsuccess = () => {
        const g = r.result.transaction('puzzleAttempts').objectStore('puzzleAttempts').getAll();
        g.onsuccess = () => { r.result.close(); ok(g.result.map(({ puzzleId, solved }: { puzzleId: string; solved: boolean }) => ({ puzzleId, solved }))); };
      };
    }));
    await page.getByTestId('puz-soluzione').click();
    await expect(page.getByTestId('puz-messaggio')).toHaveText('Ecco la soluzione.');
    await expect(page.getByTestId('pannello-corpo')).toBeVisible();
    await expect(page.getByTestId('puz-soluzione')).toHaveCount(0);
    await page.waitForTimeout(500);
    await page.getByTestId('puz-principale').click();
    await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 2 di 5');
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-statistiche')).toHaveText('Non hai ancora risolto nessun puzzle.');
    // Un solo tentativo, non risolto: né «Prossimo» né «Esci» ne aggiungono.
    expect(await tentativi()).toEqual([{ puzzleId: id, solved: false }]);
    expect(errori).toEqual([]);
  });

  test('doppio tocco su «Vedi la soluzione»: la soluzione non viene saltata', async ({ page }) => {
    await inizia(page);
    const id = (await idCorrente(page))!;
    await scrivi(page, await mossaSbagliata(page, id));
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByTestId('puz-messaggio')).toHaveText('Non è questa. Puoi vedere la soluzione.');
    await page.getByTestId('puz-principale').dblclick();
    await expect(page.getByTestId('puz-messaggio')).toHaveText('Ecco la soluzione.');
    await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 1 di 5');
    await expect(page.getByTestId('pannello-corpo')).toBeVisible();
    await page.waitForTimeout(500);
    await page.getByTestId('puz-principale').click();
    await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 2 di 5');
  });

  // Telefono orizzontale (DESIGN, layout generale): scacchiera intera a sinistra (>= 240 px), pulsante principale visibile, nessuno scorrimento.
  for (const [w, h] of [[740, 360], [844, 390]] as const) {
    test(`telefono in orizzontale ${w}x${h}: scacchiera intera, pulsante visibile, pagina ferma (in corso, soluzione, riepilogo)`, async ({ page }, info) => {
      test.skip(info.project.name !== 'telefono', 'Il viewport si imposta qui: basta un progetto.');
      test.setTimeout(120_000);
      await page.setViewportSize({ width: w, height: h });
      await inizia(page);
      const controlla = async (principale: boolean) => {
        const tavola = (await page.locator('.scacchiera-tavola').boundingBox())!;
        expect(tavola.width).toBeGreaterThanOrEqual(240);
        expect(tavola.height).toBeGreaterThanOrEqual(240);
        expect(tavola.x).toBeGreaterThanOrEqual(0);
        expect(tavola.y).toBeGreaterThanOrEqual(0);
        expect(tavola.y + tavola.height).toBeLessThanOrEqual(h);
        expect(tavola.x + tavola.width).toBeLessThanOrEqual(w);
        if (principale) {
          const b = (await page.getByTestId('puz-principale').boundingBox())!;
          expect(b.y).toBeGreaterThanOrEqual(0);
          expect(b.y + b.height).toBeLessThanOrEqual(h);
          expect(b.x + b.width).toBeLessThanOrEqual(w);
          expect(b.x).toBeGreaterThanOrEqual(tavola.x + tavola.width);
        }
        await senzaScorrimento(page);
        expect(await page.evaluate(() => document.documentElement.scrollHeight > window.innerHeight)).toBe(false);
      };
      await controlla(false); // puzzle in corso
      const id = (await idCorrente(page))!;
      await scrivi(page, await mossaSbagliata(page, id));
      await scrivi(page, await mossaSbagliata(page, id));
      await expect(page.getByTestId('puz-principale')).toHaveText('Vedi la soluzione');
      await controlla(true);
      await page.getByTestId('puz-principale').click();
      await expect(page.getByTestId('puz-messaggio')).toHaveText('Ecco la soluzione.');
      await expect(page.getByTestId('pannello-corpo')).toBeVisible();
      await page.waitForTimeout(500);
      await controlla(true); // «Vedi la soluzione» con il pannello
      await page.getByTestId('puz-principale').click();
      for (let i = 2; i <= 5; i++) {
        await expect(page.getByTestId('puz-progresso')).toHaveText(`Puzzle ${i} di 5`);
        await risolvi(page, (await idCorrente(page))!);
        await page.getByTestId('puz-principale').click();
      }
      await expect(page.getByTestId('puz-riepilogo')).toBeVisible();
      await senzaScorrimento(page);
      expect(await page.evaluate(() => document.documentElement.scrollHeight > window.innerHeight)).toBe(false);
      for (const b of [page.getByTestId('puz-ancora'), page.getByRole('button', { name: 'Fatto' })]) {
        const r = (await b.boundingBox())!;
        expect(r.y + r.height).toBeLessThanOrEqual(h);
      }
    });
  }

  test('secondo tentativo giusto dopo un errore: il puzzle è risolto ma non al primo tentativo', async ({ page }) => {
    await inizia(page);
    const id = (await idCorrente(page))!;
    await scrivi(page, await mossaSbagliata(page, id));
    await expect(page.getByTestId('puz-messaggio')).toHaveText('Non è questa. Prova ancora.');
    await risolvi(page, id);
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-statistiche')).toHaveText('Puzzle risolti: 1, di cui 0 al primo tentativo.');
  });

  test('«Esci» torna alla scelta con la navigazione', async ({ page }) => {
    await inizia(page);
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByTestId('puz-inizia')).toBeVisible();
    await expect(page.locator(page.viewportSize()!.width < 600 ? 'nav.nav-inferiore' : 'nav.nav-laterale')).toBeVisible();
  });

  test('disposizione: scacchiera a filo sul telefono, spiegazione accanto sul PC, nessuno scorrimento orizzontale', async ({ page }) => {
    await inizia(page);
    const larghezza = page.viewportSize()!.width;
    const id = (await idCorrente(page))!;
    const tavola = (await page.locator('.scacchiera-tavola').boundingBox())!;
    if (larghezza < 600) expect(tavola.width).toBeGreaterThanOrEqual(larghezza - 16);
    else expect(tavola.width).toBeLessThanOrEqual(640);
    expect(tavola.x).toBeGreaterThanOrEqual(0);
    await scrivi(page, await mossaSbagliata(page, id));
    await scrivi(page, await mossaSbagliata(page, id));
    await page.getByTestId('puz-principale').click();
    await expect(page.getByTestId('pannello-corpo')).toBeVisible();
    const pannello = (await page.locator('.puz-colonna-pannello').boundingBox())!;
    const scacchiera = (await page.locator('.puz-colonna-scacchiera').boundingBox())!;
    if (larghezza >= 900) expect(pannello.x).toBeGreaterThanOrEqual(scacchiera.x + scacchiera.width - 1);
    else expect(pannello.y).toBeGreaterThanOrEqual(scacchiera.y + scacchiera.height - 1);
    await senzaScorrimento(page);
  });
});
