// Impostazioni dell'utente in "Avanzate" e regole di tolleranza (SPEC 3.3, 3.6.3).
import type { Color, Evaluation } from '../model/types';
import { MAX_MOVES, TOLERANCE_CP } from '../params';
import { lineScore, povScore } from './score';

function clampStep(v: number, a: { default: number; min: number; max: number; step: number }): number {
  if (typeof v !== 'number' || !Number.isFinite(v)) return a.default;
  const snapped = a.min + Math.round((v - a.min) / a.step) * a.step;
  return Math.min(a.max, Math.max(a.min, snapped));
}

/** Tolleranza in cp: intervallo 10-50, passo 5; valore non valido = predefinito (30). */
export function clampToleranceCp(v: number | undefined): number {
  return v === undefined ? TOLERANCE_CP.default : clampStep(v, TOLERANCE_CP);
}

/** Numero massimo di mie mosse: intero 6-20; valore non valido = predefinito (20). */
export function clampMaxMoves(v: number | undefined): number {
  return v === undefined ? MAX_MOVES.default : clampStep(v, MAX_MOVES);
}

/** Una mossa è tra i candidati se la sua perdita è <= tolleranza (confronto inclusivo). */
export function withinTolerance(lossCp: number, toleranceCp: number): boolean {
  return lossCp <= toleranceCp;
}

export interface Candidate {
  uci: string;
  /** Perdita rispetto alla migliore (>= 0), dal mio punto di vista. */
  lossCp: number;
  /** Punteggio dal mio punto di vista. */
  score: number;
}

/**
 * Candidati della mia mossa: linee della MultiPV con perdita <= tolleranza rispetto alla prima linea.
 * Restano nell'ordine della MultiPV (la prima è la migliore). Ripetizioni della stessa prima mossa e linee
 * senza punteggio si saltano. Senza prima linea valida: elenco vuoto.
 */
export function candidatesWithinTolerance(e: Evaluation, myColor: Color, toleranceCp: number): Candidate[] {
  const best = lineScore(e.pvs[0]);
  if (best === undefined) return [];
  const bestPov = povScore(best, myColor);
  const out: Candidate[] = [];
  const seen = new Set<string>();
  for (const pv of e.pvs) {
    const s = lineScore(pv);
    const uci = pv.moves[0];
    if (s === undefined || uci === undefined || seen.has(uci)) continue;
    seen.add(uci);
    const sp = povScore(s, myColor);
    const lossCp = Math.max(0, bestPov - sp);
    if (withinTolerance(lossCp, toleranceCp)) out.push({ uci, lossCp, score: sp });
  }
  return out;
}
