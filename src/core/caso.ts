// Caso ripetibile (mulberry32) con soli numeri interi: stesso seme, stessa sequenza su ogni dispositivo (SPEC_HUB 6.1).

/** Generatore di interi senza segno a 32 bit. */
export function casuale32(seme: number): () => number {
  let a = seme >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return (t ^ (t >>> 14)) >>> 0;
  };
}

/** Intero tra 0 e `n - 1` (n intero positivo fino a 2^32), tutti con la stessa probabilità. */
export function intero(g: () => number, n: number): number {
  const limite = 4294967296 - (4294967296 % n);
  let x = g();
  while (x >= limite) x = g();
  return x % n;
}

/** Copia mescolata (Fisher-Yates). */
export function mescola<T>(voci: readonly T[], g: () => number): T[] {
  const out = [...voci];
  for (let i = out.length - 1; i > 0; i--) {
    const j = intero(g, i + 1);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Posto scelto in proporzione ai pesi, interi positivi. */
export function pesato(pesi: readonly number[], g: () => number): number {
  let x = intero(g, pesi.reduce((a, b) => a + b, 0));
  let i = 0;
  while (x >= pesi[i]!) x -= pesi[i++]!;
  return i;
}
