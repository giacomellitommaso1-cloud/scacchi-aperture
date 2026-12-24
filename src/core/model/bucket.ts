// Secchi dei file `pos/` e `conf/` (SPEC 3.15): primi 2 caratteri esadecimali di FNV-1a a 32 bit della chiave.
import { BUCKET_COUNT } from '../params';

export function fnv1a32(text: string): number {
  // FNV-1a sui byte UTF-8 della chiave (le chiavi EPD sono ASCII).
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i) & 0xff;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}
/** Nome del secchio ("00".."ff") per una chiave: le prime due cifre dell'hash scritto con 8 cifre esadecimali. */
export function bucketOf(key: string): string {
  return fnv1a32(key).toString(16).padStart(8, '0').slice(0, 2);
}
export const ALL_BUCKETS: readonly string[] = Array.from({ length: BUCKET_COUNT }, (_, i) => i.toString(16).padStart(2, '0'));
