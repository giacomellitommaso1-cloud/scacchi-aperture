// Confronti tra decimali con una piccola tolleranza (SPEC 3.6: le soglie sono inclusive).
// Esempio: reach 1/3 per frequenza 0,03 vale esattamente 0,01, ma in virgola mobile viene 0,009999999999999998.

/** Tolleranza dei confronti con le soglie. Molto più piccola di ogni differenza reale tra frazioni di partite. */
export const EPS = 1e-12;

/** `a >= soglia`, inclusivo anche per l'errore di arrotondamento. */
export function atLeast(a: number, threshold: number): boolean {
  return a >= threshold - EPS;
}

/** `a <= soglia`, inclusivo anche per l'errore di arrotondamento. */
export function atMost(a: number, threshold: number): boolean {
  return a <= threshold + EPS;
}

/** Uguaglianza entro la tolleranza. */
export function approxEq(a: number, b: number): boolean {
  return Math.abs(a - b) <= EPS;
}
