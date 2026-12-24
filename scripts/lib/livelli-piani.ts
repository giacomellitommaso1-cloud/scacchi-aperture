// `data:piani` scrive il file intero: con livelli parziali vanno ricalcolati anche quelli già pubblicati, o le loro schede sparirebbero.
import { existsSync, readdirSync } from 'node:fs';

export function livelliPerPiani(richiesti: readonly number[], cartellaRep: string): number[] {
  const pubblicati = existsSync(cartellaRep) ? readdirSync(cartellaRep).flatMap((n) => (/^[1-5]\.json\.gz$/.test(n) ? [Number(n[0])] : [])) : [];
  return [...new Set([...richiesti, ...pubblicati])].sort((a, b) => a - b);
}
