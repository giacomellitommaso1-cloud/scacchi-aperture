// «Indovina la mossa» (SPEC_V2 6): logica pura di `data:maestri` e di V15. Lettura del PGN delle trasmissioni,
// filtri misurabili, scelta delle partite, posizioni da chiedere e punteggi. Niente rete, niente file, niente motore.
import { Chess } from 'chess.js';
import { applicaUci, caricaPosizione, positionKey } from '../../src/core/chess';
import type { Color, Evaluation, GuessQuestion, Opening, PvLine } from '../../src/core/model/types';
import { GUESS, SOUND_LOSS_CP } from '../../src/core/params';
import { findLine, lineScore, povScore, sideToMove, usableEval } from '../../src/core/repertoire/score';

export const LICENZA_MAESTRI = 'CC-BY-SA-4.0';

// ---- Lettura del PGN ------------------------------------------------------------------------------
/** Raggruppa le righe di un PGN in partite (ogni partita comincia con `[Event `). */
export async function* partitePgn(righe: AsyncIterable<string> | Iterable<string>): AsyncGenerator<string> {
  let buf: string[] = [];
  for await (const r of righe) {
    if (r.startsWith('[Event ') && buf.length > 0) {
      yield buf.join('\n');
      buf = [];
    }
    if (buf.length > 0 || r.startsWith('[Event ')) buf.push(r);
  }
  if (buf.length > 0) yield buf.join('\n');
}

export function intestazioni(pgn: string): Record<string, string> {
  const h: Record<string, string> = {};
  for (const m of pgn.matchAll(/^\[(\w+) "(.*)"\]\s*$/gm)) h[m[1]!] = m[2]!.replace(/\\(["\\])/g, '$1');
  return h;
}

const testoMosse = (pgn: string): string => pgn.split('\n').filter((r) => !/^\[\w+ ".*"\]\s*$/.test(r)).join('\n');

/** Minuti sull'orologio alla prima mossa del Bianco e del Nero (le prime due annotazioni `%clk`). */
export function orologiIniziali(pgn: string): number[] {
  return [...testoMosse(pgn).matchAll(/%clk\s+(\d+):(\d+):(\d+)/g)].slice(0, 2).map((m) => Number(m[1]) * 60 + Number(m[2]) + Number(m[3]) / 60);
}

/** Mosse SAN della linea principale: senza commenti, varianti, NAG, numeri e risultato. */
export function mosseSan(pgn: string): string[] {
  let t = testoMosse(pgn).replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ');
  for (let prima = ''; prima !== t;) {
    prima = t;
    t = t.replace(/\([^()]*\)/g, ' ');
  }
  return t.replace(/\$\d+/g, ' ').replace(/\d+\.+/g, ' ').replace(/[!?]+/g, '').split(/\s+/).filter((x) => x !== '' && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(x));
}

/** Mosse UCI standard dalla posizione iniziale; `null` se una mossa non è legale per chess.js. */
export function uciDaSan(san: readonly string[]): string[] | null {
  const c = new Chess();
  const out: string[] = [];
  for (const s of san) {
    try {
      out.push(c.move(s).lan);
    } catch {
      return null;
    }
  }
  return out;
}

/** Posizioni della partita: `fens[i]` è quella prima di `moves[i]`; l'ultima è quella finale. Lancia se una mossa è illegale. */
export function fensDi(moves: readonly string[]): string[] {
  const out = [new Chess().fen()];
  for (const m of moves) out.push(applicaUci(out[out.length - 1]!, m));
  return out;
}

// ---- Filtri e candidate ---------------------------------------------------------------------------
export interface Candidata {
  id: string;
  url: string;
  white?: string;
  black?: string;
  whiteElo: number;
  blackElo: number;
  event: string;
  date: string;
  round?: string;
  winner: Color;
  moves: string[];
}

/** Criteri di SPEC_V2 6.2 che non dipendono dai dati dell'app, in ordine. */
export const PASSI = ['tutte', 'standard', 'vincitore', 'elo', 'gm', 'cadenza', 'mosse'] as const;
export type Passo = (typeof PASSI)[number];
export type Conteggi = Record<Passo | 'illeggibili', number>;
export const conteggiVuoti = (): Conteggi => ({ tutte: 0, standard: 0, vincitore: 0, elo: 0, gm: 0, cadenza: 0, mosse: 0, illeggibili: 0 });

export const mosseDelVincitore = (semimosse: number, winner: Color): number => (winner === 'w' ? Math.ceil(semimosse / 2) : Math.floor(semimosse / 2));

const presente = (v: string | undefined): v is string => v !== undefined && v.trim() !== '' && !/^[?\s.-]+$/.test(v);

/** Applica i criteri a una partita e aggiorna i conteggi; restituisce la candidata o `null`. */
export function filtra(pgn: string, n: Conteggi): Candidata | null {
  const h = intestazioni(pgn);
  if (h['Result'] === undefined) return null; // frammento senza risultato (riga «[Event» isolata nell'archivio)
  n.tutte++;
  if ((h['Variant'] !== undefined && h['Variant'] !== 'Standard') || h['FEN'] !== undefined) return null;
  n.standard++;
  const winner: Color | null = h['Result'] === '1-0' ? 'w' : h['Result'] === '0-1' ? 'b' : null;
  if (!winner) return null;
  n.vincitore++;
  const we = Number(h['WhiteElo']), be = Number(h['BlackElo']);
  if (!(we >= GUESS.minElo && be >= GUESS.minElo)) return null;
  n.elo++;
  if (h['WhiteTitle'] !== GUESS.title || h['BlackTitle'] !== GUESS.title) return null;
  n.gm++;
  const clk = orologiIniziali(pgn);
  if (clk.length < 2 || Math.min(...clk) < GUESS.minClockMinutes) return null;
  n.cadenza++;
  const url = h['GameURL'];
  const date = presente(h['Date']) && !h['Date'].includes('?') ? h['Date'] : h['UTCDate'];
  const event = presente(h['BroadcastName']) ? h['BroadcastName'] : undefined;
  const id = url?.split('/').pop();
  const moves = uciDaSan(mosseSan(pgn));
  if (!moves || !url?.startsWith('https://') || !id || !/^[A-Za-z0-9]{6,16}$/.test(id) || !date || !event) {
    n.illeggibili++;
    return null;
  }
  const mie = mosseDelVincitore(moves.length, winner);
  if (mie < GUESS.minWinnerMoves || mie > GUESS.maxWinnerMoves) return null;
  n.mosse++;
  return {
    id, url,
    ...(presente(h['White']) ? { white: h['White'].trim() } : {}),
    ...(presente(h['Black']) ? { black: h['Black'].trim() } : {}),
    whiteElo: we, blackElo: be, event: event.trim(), date,
    ...(presente(h['Round']) ? { round: h['Round'].trim() } : {}),
    winner, moves,
  };
}

// ---- Apertura, alberi, scelta ---------------------------------------------------------------------
export function aperturePerChiave(aperture: readonly Opening[]): Map<string, Opening> {
  const m = new Map<string, Opening>();
  for (const a of aperture) if (!m.has(a.key)) m.set(a.key, a);
  return m;
}

/** Ultima posizione con nome della partita: apertura e semimosse giocate per arrivarci. */
export function ultimaApertura(fens: readonly string[], perChiave: ReadonlyMap<string, Opening>): { apertura: Opening; semimosse: number } | undefined {
  for (let i = fens.length - 1; i >= 0; i--) {
    const apertura = perChiave.get(positionKey(fens[i]!));
    if (apertura) return { apertura, semimosse: i };
  }
  return undefined;
}

/** Famiglie dei repertori pubblicati, ricavate dalle chiavi degli alberi ("Famiglia" o "Famiglia: variante"). */
export const famigliaDiChiave = (chiave: string): string => chiave.split(':')[0]!.trim();

/** Semimosse dall'inizio per cui la partita resta nelle posizioni degli alberi (del colore del vincitore), al massimo `treePliesCap`. */
export function semimosseNegliAlberi(fens: readonly string[], nodi: ReadonlySet<string>): number {
  let n = 0;
  while (n < GUESS.treePliesCap && n + 1 < fens.length && nodi.has(positionKey(fens[n + 1]!))) n++;
  return n;
}

export interface DatiRepertorio {
  famiglie: ReadonlySet<string>;
  nodi: Record<Color, ReadonlySet<string>>;
  perChiave: ReadonlyMap<string, Opening>;
}

export interface Ammessa extends Candidata {
  family: string;
  opening: string;
  /** Semimosse giocate fino all'ultima posizione con nome. */
  semimosseNome: number;
  albero: number;
}

export function ammetti(c: Candidata, d: DatiRepertorio): Ammessa | null {
  const fens = fensDi(c.moves);
  const u = ultimaApertura(fens, d.perChiave);
  if (!u || !d.famiglie.has(u.apertura.family)) return null;
  return { ...c, family: u.apertura.family, opening: u.apertura.id, semimosseNome: u.semimosse, albero: semimosseNegliAlberi(fens, d.nodi[c.winner]) };
}

/** Toglie i doppioni (stesso id o stesse mosse), tenendo la prima nell'ordine dato. */
export function senzaDoppioni<T extends Candidata>(l: readonly T[]): T[] {
  const visti = new Set<string>();
  return l.filter((c) => {
    const mosse = c.moves.join(' ');
    if (visti.has(c.id) || visti.has(mosse)) return false;
    visti.add(c.id).add(mosse);
    return true;
  });
}

const eloBasso = (c: Candidata): number => Math.min(c.whiteElo, c.blackElo);
/** Prima chi segue più a lungo gli alberi, poi l'Elo più basso dei due (dal più alto), poi l'id. */
export function ordinaCandidate<T extends Ammessa>(l: readonly T[]): T[] {
  return [...l].sort((a, b) => b.albero - a.albero || eloBasso(b) - eloBasso(a) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

export const gruppoDi = (c: { family: string; winner: Color }): string => `${c.family}|${c.winner}`;

/** `si`: analizzata e pubblicabile; `no`: scartata dal motore; `da-fare`: non ancora nota (si considera presa). */
export type Stato = 'si' | 'no' | 'da-fare';

/** Scelta in ordine, con il tetto per (famiglia, colore del vincitore) e il massimo di partite. */
export function scegli<T extends Ammessa>(ordinate: readonly T[], stato: (c: T) => Stato, max: number = GUESS.maxGames): T[] {
  const perGruppo = new Map<string, number>();
  const out: T[] = [];
  for (const c of ordinate) {
    if (out.length >= max) break;
    const g = gruppoDi(c);
    const n = perGruppo.get(g) ?? 0;
    if (n >= GUESS.maxPerGroup || stato(c) === 'no') continue;
    perGruppo.set(g, n + 1);
    out.push(c);
  }
  return out;
}

// ---- Posizioni da chiedere e punteggi -------------------------------------------------------------
/** Numeri di mossa (da 1) del vincitore che si possono chiedere, come indici di semimossa (SPEC_V2 6.4). */
export function semimosseDaChiedere(semimosse: number, winner: Color, semimosseNome: number): number[] {
  const off = winner === 'w' ? 0 : 1;
  let dopoNome = 1;
  while (2 * (dopoNome - 1) + off < semimosseNome) dopoNome++;
  const da = Math.min(Math.max(GUESS.firstMove, dopoNome), GUESS.lastFirstMove);
  const out: number[] = [];
  for (let n = da; n < da + GUESS.maxQuestions; n++) {
    const ply = 2 * (n - 1) + off;
    if (ply >= semimosse) break;
    out.push(ply);
  }
  return out;
}

export const punteggioDi = (pv: PvLine, lato: Color): number => povScore(lineScore(pv)!, lato);

/** Punteggio (per chi muove) della mossa della partita: dalle linee, o da `played` riportato alla posizione prima. */
export function punteggioPartita(q: Pick<GuessQuestion, 'eval' | 'played'>, mossa: string, lato: Color): number | undefined {
  const linea = lineaPartita(q, mossa, lato);
  return linea && punteggioDi(linea, lato);
}

/**
 * La linea che dà il valore alla mossa della partita, con lo stesso tetto di `core/maestri/giudizio`: fuori dalle linee di
 * `eval` non vale più dell'ultima (la peggiore per chi muove).
 */
function lineaPartita(q: Pick<GuessQuestion, 'eval' | 'played'>, mossa: string, lato: Color): PvLine | undefined {
  const dentro = findLine(q.eval, mossa);
  if (dentro) return dentro;
  if (!q.played || !usableEval(q.played)) return undefined;
  const { cp, mate } = q.played.pvs[0]!;
  let linea: PvLine;
  if (cp !== undefined) linea = { moves: [mossa], cp };
  else {
    const segno = Math.sign(mate!);
    linea = { moves: [mossa], mate: povScore(segno, lato) > 0 ? mate! + segno : mate! };
  }
  return q.eval.pvs.reduce((a, b) => (punteggioDi(b, lato) < punteggioDi(a, lato) ? b : a), linea);
}

/** Vero se la mossa della partita perde al massimo `SOUND_LOSS_CP` rispetto alla migliore. */
export function mossaSolida(fen: string, mossa: string, q: Pick<GuessQuestion, 'eval' | 'played'>): boolean {
  const lato = sideToMove(fen);
  const p = punteggioPartita(q, mossa, lato);
  return p !== undefined && punteggioDi(q.eval.pvs[0]!, lato) - p <= SOUND_LOSS_CP;
}

/**
 * Serve il secondo passaggio (SPEC_V2 6.5): l'ultima linea è ancora «buona», quindi una mossa non calcolata
 * resterebbe `senza-analisi` (stessa regola di `core/maestri/giudizio`), e ci sono mosse non calcolate.
 */
export function servonoPiuLinee(fen: string, mossa: string, q: Pick<GuessQuestion, 'eval' | 'played'>): boolean {
  if (q.eval.pvs.length >= caricaPosizione(fen).moves().length) return false;
  const lato = sideToMove(fen);
  const P = punteggioPartita(q, mossa, lato);
  if (P === undefined) return false;
  const soglia = Math.min(punteggioDi(q.eval.pvs[0]!, lato) - GUESS.equivalentCp, P);
  const z = punteggioDi(q.eval.pvs[q.eval.pvs.length - 1]!, lato);
  const linea = lineaPartita(q, mossa, lato);
  const vintaSenzaMatto = linea?.mate === undefined && P >= GUESS.decisiveCp;
  return z >= soglia || (vintaSenzaMatto && z >= GUESS.decisiveCp);
}

/** Valutazione da pubblicare: linee in ordine di chi muove, la prima fino a 8 semimosse, le altre fino a 4. */
export function accorciaEval(e: Evaluation, fen: string, multipv: number, src: string): Evaluation {
  const lato = sideToMove(fen);
  const pvs = [...e.pvs].sort((a, b) => punteggioDi(b, lato) - punteggioDi(a, lato)).map((p, i) => ({ ...p, moves: p.moves.slice(0, i === 0 ? 8 : 4) }));
  return { src, depth: e.depth, ...(e.nodes !== undefined ? { nodes: e.nodes } : {}), multipv, pvs };
}

/** Vantaggio finale chiaro per il vincitore. */
export function vantaggioChiaro(e: Evaluation | undefined, winner: Color): boolean {
  return usableEval(e) && povScore(lineScore(e.pvs[0])!, winner) >= GUESS.finalAdvantageCp;
}
