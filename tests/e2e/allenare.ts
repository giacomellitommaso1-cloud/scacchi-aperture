// Passi comuni alle prove di Oggi e Statistiche: scegliere un repertorio e giocare in Allenamento.
import { expect, type Page } from './csp';
import { caricaPosizione, positionKey } from '../../src/core/chess';
import type { AlberoUnito } from '../../src/core/model/types';
import { ALBERI } from './alberi';

export const BASE = '/scacchi-aperture/';

export function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
/** Si confronta con la finestra chiesta: sul telefono un contenuto largo allarga anche `innerWidth`. */
export const senzaScorrimentoDiLato = async (page: Page) =>
  expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth))).toBeLessThanOrEqual(page.viewportSize()!.width);
/** Raddoppia il testo (non la scacchiera). */
export const testoDoppio = (page: Page) => page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });

export const all = (page: Page) => page.getByTestId('all');
const scacchiera = (page: Page) => page.locator('.all .scacchiera');
const messaggio = (page: Page) => page.getByTestId('all-messaggio');
const fase = (page: Page) => all(page).getAttribute('data-fase');
export const inPiedi = async (page: Page) => expect(all(page)).toHaveAttribute('data-armato', 'si');
export const giocabile = async (page: Page) => {
  await expect(scacchiera(page)).toHaveAttribute('data-bloccata', 'no', { timeout: 10_000 });
  await inPiedi(page);
};
const leggi = <T>(page: Page, archivio: string) => page.evaluate((nome) => new Promise<unknown[]>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const g = r.result.transaction(nome).objectStore(nome).getAll();
    g.onsuccess = () => { r.result.close(); ok(g.result); };
  };
}), archivio) as Promise<T[]>;

/** Sceglie il primo repertorio del colore dalla schermata Repertorio e restituisce il suo albero e l'indirizzo dell'allenamento. */
export async function scegliRepertorio(page: Page, colore: 'Bianco' | 'Nero' = 'Bianco'): Promise<{ albero: AlberoUnito; id: string }> {
  await page.goto(`${BASE}#/repertorio`);
  // Senza aperture, Aperture propone le tre «Per cominciare»: l'id dell'albero comincia con il colore.
  const carta = page.locator(`.rep-carta[data-albero^="${colore === 'Nero' ? 'b' : 'w'}-"]`).first();
  const idAlbero = await carta.getAttribute('data-albero');
  await carta.getByTestId('rep-scegli').click();
  await expect(page.getByTestId('rep-mio')).toHaveCount(1);
  const [r] = await leggi<{ id: string }>(page, 'repertoires');
  return { albero: ALBERI.find((a) => a.id === idAlbero)!, id: r!.id };
}

export async function posizione(page: Page): Promise<string> {
  return (await scacchiera(page).getAttribute('data-fen'))!;
}
const nodoDi = (albero: AlberoUnito, fen: string) => albero.nodes.find((n) => n.key === positionKey(fen) && n.my)!;
export const giusta = async (page: Page, albero: AlberoUnito) => nodoDi(albero, await posizione(page)).my!.uci;
const mosseLegali = (fen: string) => caricaPosizione(fen).moves({ verbose: true }).map((m) => m.from + m.to + (m.promotion ?? ''));
/** Una mossa legale diversa da quella del repertorio; `rara` = tra le ultime, che non sono mosse giocate. */
export async function sbagliata(page: Page, albero: AlberoUnito): Promise<string> {
  const g = await giusta(page, albero);
  const tutte = mosseLegali(await posizione(page)).filter((u) => u !== g && !u.startsWith('e1') && u.length === 4);
  return tutte.find((u) => u[0] === 'a' || u[0] === 'h') ?? tutte[0]!;
}

export async function centro(page: Page, casa: string) {
  // Dopo un cambio di misura chessground ridisegna le caselle: si aspetta che ci siano.
  let misura = null as null | { x: number; y: number; width: number; height: number };
  await expect.poll(async () => (misura = await page.locator('.all cg-board').boundingBox()) !== null).toBe(true);
  const b = misura!;
  const bianco = (await scacchiera(page).getAttribute('data-orientamento')) !== 'nero';
  const x = casa.charCodeAt(0) - 97;
  const y = Number(casa[1]) - 1;
  return { x: b.x + ((bianco ? x : 7 - x) + 0.5) * (b.width / 8), y: b.y + ((bianco ? 7 - y : y) + 0.5) * (b.height / 8) };
}
export async function muovi(page: Page, uci: string) {
  const da = await centro(page, uci.slice(0, 2));
  await page.mouse.click(da.x, da.y);
  const a = await centro(page, uci.slice(2, 4));
  await page.mouse.click(a.x, a.y);
}

/** All'inizio di una tappa si sceglie tra «Impara» e «La so già»: le prove imparano. */
export async function impara(page: Page) {
  await expect(all(page)).toHaveAttribute('data-fase', /offerta|presentazione|domanda/);
  if ((await fase(page)) === 'offerta') {
    await inPiedi(page);
    await page.getByTestId('all-tappa-impara').click();
    await expect(all(page)).toHaveAttribute('data-fase', 'presentazione');
  }
}

export async function allaDomanda(page: Page) {
  await expect(all(page)).toBeVisible();
  await impara(page);
  await inPiedi(page);
  if ((await fase(page)) === 'presentazione') await page.getByTestId('all-provo').click();
  await expect(all(page)).toHaveAttribute('data-fase', 'domanda');
  await giocabile(page);
}


// ---- Metodo nuovo (SPEC_MEMORIA): il voto nasce solo al richiamo finale o in un ripasso ----------

/** Le mie prime `n` posizioni lungo la linea principale dell'albero. */
export function posizioniPrincipali(albero: AlberoUnito, n: number): { cardId: string; uci: string }[] {
  const out: { cardId: string; uci: string }[] = [];
  for (let i = 0; out.length < n;) {
    const nodo = albero.nodes[i]!;
    if (nodo.my) out.push({ cardId: `${albero.color}:${nodo.key}`, uci: nodo.my.uci });
    const figli = albero.nodes.map((x, k) => ({ x, k })).filter(({ x }) => x.parent === i && (!nodo.my || x.via === nodo.my.uci));
    if (!figli.length) break;
    i = (figli.find(({ x }) => x.main) ?? figli[0]!).k;
  }
  return out;
}

/** Schede già studiate tre giorni fa e in scadenza da ieri: la sessione `modo=ripassa` le chiede con il voto. */
export async function seminaRipassi(page: Page, albero: AlberoUnito, n = 8): Promise<void> {
  await page.evaluate((posizioni) => new Promise<void>((ok, ko) => {
    const r = indexedDB.open('scacchi-aperture');
    r.onerror = () => ko(r.error);
    r.onsuccess = () => {
      const tx = r.result.transaction(['cards', 'reviews'], 'readwrite');
      const giorni = (g: number) => new Date(Date.now() - g * 86_400_000).toISOString();
      posizioni.forEach(({ cardId, uci }, i) => {
        tx.objectStore('cards').put({
          id: cardId, uci, createdAt: giorni(3), updatedAt: giorni(3), deleted: false, due: giorni(1), stability: 2.3, difficulty: 2.1,
          elapsed_days: 0, scheduled_days: 2, reps: 1, lapses: 0, state: 2, suspended: false, last_review: giorni(3),
        });
        tx.objectStore('reviews').put({
          id: `00000000-0000-4000-8300-${String(i + 1).padStart(12, '0')}`, deviceId: '00000000-0000-4000-8300-000000000000',
          cardId, ts: giorni(3), rating: 3, answerUci: uci, correct: true, hintUsed: false, ms: 1000,
        });
      });
      tx.oncomplete = () => { r.result.close(); ok(); };
      tx.onerror = () => ko(tx.error);
    };
  }), posizioniPrincipali(albero, n));
}

export interface Risposta { cardId: string; correct: boolean; hintUsed: boolean; ts: string }
/** Le risposte salvate dall'app nel test (quelle seminate, di giorni prima, no). */
export async function risposte(page: Page): Promise<Risposta[]> {
  const tutte = await leggi<Risposta>(page, 'reviews');
  const da = await page.evaluate(() => Date.now() - 86_400_000);
  return tutte.filter((r) => Date.parse(r.ts) > da).sort((a, b) => a.ts.localeCompare(b.ts));
}

/**
 * «Impara» dall'inizio (presentazione, prova, richiamo) fino al primo voto del richiamo finale; resta su «Giusto!».
 * Serve `tieniAvanzamento`: si va avanti con il pulsante.
 */
export async function imparaFinoAlVoto(page: Page, albero: AlberoUnito): Promise<void> {
  for (let i = 0; i < 60; i++) {
    await allaDomanda(page);
    const scheda = await all(page).getAttribute('data-scheda');
    await muovi(page, await giusta(page, albero));
    // Un passaggio giusto va subito alla posizione dopo; le altre risposte si fermano su «Giusto!».
    const altra = page.locator(`[data-testid="all"]:not([data-scheda="${scheda}"])`);
    await expect(page.locator('[data-testid="all"][data-fase="giusta"]').or(altra)).toBeVisible({ timeout: 10_000 });
    if ((await risposte(page)).length > 0) return;
    if ((await fase(page)) === 'giusta') {
      await inPiedi(page);
      await page.getByTestId('all-avanti').click();
    }
  }
  throw new Error('nessun voto');
}

/** Il titolo di Oggi è il giorno («Mercoledì 30»). */
export const TITOLO_OGGI = /^\p{L}+ \d{1,2}$/u;
