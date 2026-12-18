// Punteggi delle valutazioni (SPEC 3.1): centipedoni o matto, dal punto di vista del Bianco.
// Regola n.1: se un dato manca o non è abbastanza profondo il risultato è `undefined`, mai un valore inventato.
import type { Color, Evaluation, PvLine } from '../model/types';
import { MATE_PLY_COST, MATE_SCORE, MIN_EVAL_DEPTH } from '../params';

/** Punteggio di una linea dal punto di vista del Bianco: `cp`, oppure `±(100000 − 100·|mate|)`. */
export function lineScore(pv: PvLine | undefined): number | undefined {
  if (!pv) return undefined;
  if (typeof pv.cp === 'number' && Number.isFinite(pv.cp)) return pv.cp;
  if (typeof pv.mate === 'number' && Number.isInteger(pv.mate) && pv.mate !== 0) {
    const v = MATE_SCORE - MATE_PLY_COST * Math.abs(pv.mate);
    return pv.mate > 0 ? v : -v;
  }
  return undefined; // anche `mate: 0` (segno non noto): nessun valore inventato
}

/** Punteggio dal punto di vista di `color` (segno invertito per il Nero). */
export function povScore(whiteScore: number, color: Color): number {
  return color === 'w' ? whiteScore : -whiteScore;
}

/** Vero se la valutazione si può usare: profondità registrata >= minimo, almeno una linea con punteggio. */
export function usableEval(e: Evaluation | undefined, minDepth: number = MIN_EVAL_DEPTH): e is Evaluation {
  if (!e || typeof e.depth !== 'number' || !(e.depth >= minDepth)) return false;
  return Array.isArray(e.pvs) && e.pvs.length > 0 && lineScore(e.pvs[0]) !== undefined;
}

export function otherColor(c: Color): Color {
  return c === 'w' ? 'b' : 'w';
}

/** Colore che muove in una FEN (o chiave di posizione). */
export function sideToMove(fenOrKey: string): Color {
  return fenOrKey.split(' ')[1] === 'b' ? 'b' : 'w';
}

/** Linea della valutazione che comincia con `uci`, se c'è e ha un punteggio. */
export function findLine(e: Evaluation, uci: string): PvLine | undefined {
  return e.pvs.find((pv) => pv.moves[0] === uci && lineScore(pv) !== undefined);
}
