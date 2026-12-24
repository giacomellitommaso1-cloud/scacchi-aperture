// Reach e copertura (SPEC 3.6.1).
import type { Color, TreeNode } from '../model/types';

/** Frequenza di una mossa: partite(P,m) / partite(P). Zero se la posizione non ha partite. */
export function moveFreq(gamesMove: number, gamesPosition: number): number {
  return gamesPosition > 0 ? gamesMove / gamesPosition : 0;
}

/** Dopo una mossa dell'avversario: `reach(P+m) = reach(P) × f(P,m)`. */
export function reachAfterOpponent(reachP: number, gamesMove: number, gamesPosition: number): number {
  return reachP * moveFreq(gamesMove, gamesPosition);
}

/** Dopo una mia mossa il reach resta invariato. */
export function reachAfterMine(reachP: number): number {
  return reachP;
}

/** Reach di una linea: prodotto delle frequenze delle sole mosse dell'avversario (le mie valgono 1). */
export function reachAlong(steps: readonly { mine: boolean; gamesMove: number; gamesPosition: number }[]): number {
  let r = 1;
  for (const s of steps) if (!s.mine) r = reachAfterOpponent(r, s.gamesMove, s.gamesPosition);
  return r;
}

/** Numero d'ordine (da 1) della mia mossa in un nodo a `ply` semimosse dalla partenza; `undefined` se non tocca a me. */
export function myMoveNumber(ply: number, color: Color): number | undefined {
  if (!Number.isInteger(ply) || ply < 0) return undefined;
  if (color === 'w') return ply % 2 === 0 ? ply / 2 + 1 : undefined;
  return ply % 2 === 1 ? (ply - 1) / 2 + 1 : undefined;
}

/**
 * Copertura alla mia mossa N: somma dei `reach` dei nodi in cui tocca a me alla mia N-esima mossa
 * (probabilità che una partita della fascia resti nel repertorio fino lì).
 */
export function coverageAtMove(nodes: readonly Pick<TreeNode, 'ply' | 'reach'>[], color: Color, n: number): number {
  let sum = 0;
  for (const nd of nodes) if (myMoveNumber(nd.ply, color) === n) sum += nd.reach;
  return sum;
}

/** Copertura per ogni mossa da 1 a `maxN` (indice 0 = prima mossa). */
export function coverageByMove(nodes: readonly Pick<TreeNode, 'ply' | 'reach'>[], color: Color, maxN: number): number[] {
  const out = new Array<number>(Math.max(0, maxN)).fill(0);
  for (const nd of nodes) {
    const n = myMoveNumber(nd.ply, color);
    if (n !== undefined && n >= 1 && n <= out.length) out[n - 1]! += nd.reach;
  }
  return out;
}
