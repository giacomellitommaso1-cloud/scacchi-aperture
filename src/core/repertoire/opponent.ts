// Mosse dell'avversario: quali si preparano (SPEC 3.6.2). Funzioni pure: lavorano solo sui dati ricevuti.
// Regola n.1: senza valutazione utilizzabile la decisione è "mancante", mai un valore inventato.
import { applicaUci, materiale } from '../chess';
import type { Color, Evaluation, ExcludedMove, OppMove } from '../model/types';
import {
  ERROR_MIN_ADVANTAGE_CP, LEVELS, MAIN_LINE_MIN_MOVES, MAX_MOVES, MIN_EVAL_DEPTH, MIN_GAMES_MOVE, MIN_GAMES_POSITION,
  SOUND_LOSS_CP, TACTIC_GAIN, TRAP_LOSS_CP,
} from '../params';
import type { Level } from '../model/types';
import { reachedDepth } from './leaf';
import type { LeafReason } from './leaf';
import { atLeast } from './num';
import { moveFreq } from './reach';
import { findLine, lineScore, otherColor, povScore, usableEval } from './score';

/** Regole numeriche, tutte da `params.ts` (copia per livello, così i test e la pipeline le registrano nell'albero). */
export interface OppRules {
  freqMin: number;
  coverageMin: number;
  minGamesPosition: number;
  minGamesMove: number;
  soundLossCp: number;
  errorMinAdvantageCp: number;
  tacticPoints: number;
  tacticPlies: number;
  tacticMateMoves: number;
  trapLossCp: number;
  /** Fino a quale mia mossa la linea principale si estende anche sotto la copertura: `min(10, maxMoves)`. */
  mainLineMinMoves: number;
  maxMoves: number;
  minDepth: number;
}

export function oppRulesForLevel(level: Level, maxMoves: number = MAX_MOVES.default): OppRules {
  const l = LEVELS[level];
  return {
    freqMin: l.freqMin,
    coverageMin: l.coverageMin,
    minGamesPosition: MIN_GAMES_POSITION,
    minGamesMove: MIN_GAMES_MOVE,
    soundLossCp: SOUND_LOSS_CP,
    errorMinAdvantageCp: ERROR_MIN_ADVANTAGE_CP,
    tacticPoints: TACTIC_GAIN.points,
    tacticPlies: TACTIC_GAIN.plies,
    tacticMateMoves: TACTIC_GAIN.mateMoves,
    trapLossCp: TRAP_LOSS_CP,
    mainLineMinMoves: Math.min(MAIN_LINE_MIN_MOVES, maxMoves),
    maxMoves,
    minDepth: MIN_EVAL_DEPTH,
  };
}

export interface PositionStats {
  /** Partite della posizione al livello scelto (compreso "altre"). */
  games: number;
  moves: readonly { uci: string; games: number }[];
}

/** Dati della posizione `P+m` (tocca a me). */
export interface AfterData {
  eval?: Evaluation;
  /** Mossa più giocata dalla fascia in `P+m`, se nota. */
  mostPlayedUci?: string;
}

export type Why = NonNullable<OppMove['why']>[number];

/** Utilità di una mossa dell'avversario (condizione 2). */
export type Usefulness =
  | { status: 'si'; cls: 'solida'; lossCp: number; why: [] }
  | { status: 'si'; cls: 'errore-utile'; lossCp: number; why: Why[] }
  | { status: 'no'; lossCp: number }
  | { status: 'mancante'; why: 'valutazione-posizione' | 'valutazione-dopo-mossa' };

export interface UsefulnessInput {
  /** FEN di `P` (tocca all'avversario). */
  fen: string;
  myColor: Color;
  uci: string;
  evalP: Evaluation | undefined;
  after: AfterData | undefined;
  rules: Pick<OppRules, 'soundLossCp' | 'errorMinAdvantageCp' | 'tacticPoints' | 'tacticPlies' | 'tacticMateMoves' | 'trapLossCp' | 'minDepth'>;
}

/**
 * Perdita di `m` dal punto di vista dell'avversario: punteggio della migliore di `P` meno punteggio di `m`.
 * Usa la linea di `m` nella MultiPV di `P` se c'è, altrimenti la valutazione di `P+m`. Mai negativa.
 */
export function opponentLoss(
  evalP: Evaluation | undefined, afterEval: Evaluation | undefined, uci: string, myColor: Color, minDepth: number = MIN_EVAL_DEPTH,
): number | undefined {
  if (!usableEval(evalP, minDepth)) return undefined;
  const opp = otherColor(myColor);
  const best = povScore(lineScore(evalP.pvs[0])!, opp);
  const own = findLine(evalP, uci);
  let s: number | undefined;
  if (own) s = povScore(lineScore(own)!, opp);
  else if (usableEval(afterEval, minDepth)) s = povScore(lineScore(afterEval.pvs[0])!, opp);
  return s === undefined ? undefined : Math.max(0, best - s);
}

/** Esito della domanda "l'ultima mossa dell'avversario è un errore?": tre valori, il dato mancante non diventa un sì o un no. */
export type OpponentError = 'si' | 'no' | 'non-determinabile';

/**
 * Applica `soundLossCp` a `opponentLoss`: perdita > soglia = errore (`si`), <= soglia = `no`.
 * Con dati mancanti (valutazione assente o troppo poco profonda, linea e figlia senza punteggio) è `non-determinabile`.
 */
export function opponentErrorKind(
  evalP: Evaluation | undefined, afterEval: Evaluation | undefined, uci: string, myColor: Color,
  soundLossCp: number = SOUND_LOSS_CP, minDepth: number = MIN_EVAL_DEPTH,
): OpponentError {
  const loss = opponentLoss(evalP, afterEval, uci, myColor, minDepth);
  if (loss === undefined) return 'non-determinabile';
  return loss > soundLossCp ? 'si' : 'no';
}

/** Materiale (io meno avversario) dopo aver giocato fino a `plies` semimosse della linea. */
function materialAfterLine(fen: string, line: readonly string[], plies: number, me: Color): number {
  let f = fen;
  for (const u of line.slice(0, plies)) f = applicaUci(f, u); // lancia ErroreScacchi se la linea ha una mossa illegale
  const m = materiale(f);
  return me === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
}

/** Tattica: la linea migliore da `P+m` porta al matto entro `tacticMateMoves` o guadagna `tacticPoints` entro `tacticPlies`. */
function isTactic(fenAfter: string, e: Evaluation, me: Color, r: UsefulnessInput['rules']): boolean {
  const pv = e.pvs[0]!;
  if (typeof pv.mate === 'number' && pv.mate !== 0 && (pv.mate > 0) === (me === 'w') && Math.abs(pv.mate) <= r.tacticMateMoves) return true;
  const gain = materialAfterLine(fenAfter, pv.moves, r.tacticPlies, me) - materialAfterLine(fenAfter, [], 0, me);
  return gain >= r.tacticPoints;
}

/** Trappola da evitare: in `P+m` la mossa più giocata non è la migliore e perde almeno `trapLossCp`. */
function isTrap(e: Evaluation, a: AfterData, me: Color, trapLossCp: number): boolean {
  const played = a.mostPlayedUci;
  if (!played) return false;
  const bestPv = e.pvs[0]!;
  if (bestPv.moves[0] === played) return false;
  const line = findLine(e, played);
  if (!line) return false; // la sua perdita non è nei dati: non si afferma nulla
  const loss = povScore(lineScore(bestPv)!, me) - povScore(lineScore(line)!, me);
  return loss >= trapLossCp;
}

/** Condizione 2 (SPEC 3.6.2): solida, oppure errore con vantaggio, tattica o trappola. */
export function oppMoveUsefulness(i: UsefulnessInput): Usefulness {
  const loss = opponentLoss(i.evalP, i.after?.eval, i.uci, i.myColor, i.rules.minDepth);
  if (loss === undefined) return { status: 'mancante', why: 'valutazione-posizione' };
  if (loss <= i.rules.soundLossCp) return { status: 'si', cls: 'solida', lossCp: loss, why: [] };
  const e = i.after?.eval;
  if (!usableEval(e, i.rules.minDepth)) return { status: 'mancante', why: 'valutazione-dopo-mossa' };
  const why: Why[] = [];
  if (povScore(lineScore(e.pvs[0])!, i.myColor) >= i.rules.errorMinAdvantageCp) why.push('vantaggio');
  const fenAfter = applicaUci(i.fen, i.uci);
  if (isTactic(fenAfter, e, i.myColor, i.rules)) why.push('tattica');
  if (isTrap(e, i.after!, i.myColor, i.rules.trapLossCp)) why.push('trappola');
  return why.length > 0 ? { status: 'si', cls: 'errore-utile', lossCp: loss, why } : { status: 'no', lossCp: loss };
}

export interface OpponentInput {
  fen: string;
  myColor: Color;
  /** reach(P). */
  reach: number;
  stats: PositionStats | undefined;
  evalP: Evaluation | undefined;
  /** Dati di `P+m` per mossa UCI. */
  after: Readonly<Record<string, AfterData | undefined>>;
  /** `P` sta sulla linea principale (SPEC 3.6.2, punto 4). */
  onMainLine: boolean;
  /** Mie mosse già giocate sulla linea fino a `P`. */
  myMovesPlayed: number;
  rules: OppRules;
}

export interface OpponentSelection {
  included: OppMove[];
  excluded: ExcludedMove[];
  /** Mosse con campione e copertura sufficienti ma senza dati per decidere (non incluse, non escluse). */
  missing: string[];
  /** Mossa principale inclusa (anche per estensione): la posizione che ne risulta sta sulla linea principale. */
  mainUci?: string;
  /** Presente se nessuna mossa entra: motivo della foglia. */
  leaf?: LeafReason;
}

const byGamesThenUci = (a: { uci: string; games: number }, b: { uci: string; games: number }): number =>
  b.games - a.games || (a.uci < b.uci ? -1 : a.uci > b.uci ? 1 : 0);

/**
 * Decide per ogni mossa della fascia se entra nell'albero (condizioni 1, 2, 3 e linea principale, SPEC 3.6.2)
 * e il motivo della foglia se nessuna entra. Ordine dei motivi di esclusione quando ne valgono più d'uno:
 * `campione-piccolo`, poi `rara`, poi `non-utile` (DECISIONS).
 */
export function selectOpponentMoves(inp: OpponentInput): OpponentSelection {
  const r = inp.rules;
  const empty: OpponentSelection = { included: [], excluded: [], missing: [] };
  if (reachedDepth(inp.myMovesPlayed, r.maxMoves)) return { ...empty, leaf: 'profondita' };
  const stats = inp.stats;
  if (!stats || !(stats.games >= r.minGamesPosition)) {
    // Condizione 1 non soddisfatta per l'intera posizione: nessuna mossa si può usare.
    const ex: ExcludedMove[] = (stats?.moves ?? []).slice().sort(byGamesThenUci).map((m) => ({
      uci: m.uci, freq: moveFreq(m.games, stats?.games ?? 0), reason: 'campione-piccolo' as const,
    }));
    return { ...empty, excluded: ex, leaf: 'dati-insufficienti' };
  }

  const nextMyMove = inp.myMovesPlayed + 1;
  const extAllowed = inp.onMainLine && nextMyMove <= r.mainLineMinMoves;
  const sorted = stats.moves.slice().sort(byGamesThenUci);

  interface Ev { uci: string; games: number; freq: number; sample: boolean; covered: boolean; use?: Usefulness }
  const evs: Ev[] = sorted.map((m) => {
    const freq = moveFreq(m.games, stats.games);
    return { uci: m.uci, games: m.games, freq, sample: m.games >= r.minGamesMove, covered: atLeast(freq, r.freqMin) && atLeast(inp.reach * freq, r.coverageMin) };
  });
  const needUse = (e: Ev): boolean => e.sample && (e.covered || inp.onMainLine);
  for (const e of evs) {
    if (needUse(e)) {
      e.use = oppMoveUsefulness({ fen: inp.fen, myColor: inp.myColor, uci: e.uci, evalP: inp.evalP, after: inp.after[e.uci], rules: r });
    }
  }

  // Mossa principale: tra quelle che soddisfano 1 e 2, la più giocata (l'elenco è già ordinato per partite, poi UCI).
  let main: Ev | undefined;
  let mainUnknown = false;
  if (inp.onMainLine) {
    for (const e of evs) {
      if (!e.sample) continue;
      if (e.use?.status === 'si') { main = e; break; }
      if (e.use?.status === 'mancante') { mainUnknown = true; break; } // una mossa con più partite potrebbe essere la principale
    }
  }

  const included: OppMove[] = [];
  const excluded: ExcludedMove[] = [];
  const missing: string[] = [];
  let mainUci: string | undefined;
  for (const e of evs) {
    const u = e.use;
    if (!e.sample) { excluded.push({ uci: e.uci, freq: e.freq, reason: 'campione-piccolo' }); continue; }
    const isMain = main === e;
    const extension = isMain && !e.covered && extAllowed;
    if (!e.covered && !extension) {
      excluded.push({ uci: e.uci, freq: e.freq, reason: 'rara' });
      continue;
    }
    if (!u || u.status === 'mancante') { missing.push(e.uci); continue; }
    if (u.status === 'no') { excluded.push({ uci: e.uci, freq: e.freq, reason: 'non-utile' }); continue; }
    const om: OppMove = { uci: e.uci, freq: e.freq, games: e.games, cls: u.cls };
    if (u.cls === 'errore-utile') om.why = u.why;
    if (extension) om.ext = true;
    included.push(om);
    if (isMain) mainUci = e.uci;
  }
  // Una mossa principale che non entra (non coperta e fuori dall'estensione) è `rara`, come le altre.

  const sel: OpponentSelection = { included, excluded, missing };
  if (mainUci !== undefined) sel.mainUci = mainUci;
  if (included.length === 0) {
    if (missing.length > 0 || mainUnknown) sel.leaf = 'analisi-non-disponibile';
    else if (!evs.some((e) => e.sample)) sel.leaf = 'dati-insufficienti';
    else sel.leaf = 'copertura';
  }
  return sel;
}
