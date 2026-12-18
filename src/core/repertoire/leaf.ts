// Motivi delle foglie (SPEC 3.6.2, "Profondità" e "La linea finisce").
import type { LEAF_REASONS } from '../model/types';

export type LeafReason = (typeof LEAF_REASONS)[number];

/** Dopo la mia mossa numero `maxMoves` la linea si ferma (`profondita`). */
export function reachedDepth(myMovesPlayed: number, maxMoves: number): boolean {
  return myMovesPlayed >= maxMoves;
}
