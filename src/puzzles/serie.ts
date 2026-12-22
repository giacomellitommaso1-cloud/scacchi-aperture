// Serie di puzzle e tentativi salvati (V1-052; archivio `puzzleAttempts` di SPEC 3.13).
import type { PuzzleAttempt } from '../core/model';
import type { Storage } from '../storage';
import type { StatoTentativi } from './filtri';
import type { Puzzle } from './tipi';

export const DIMENSIONE_SERIE = 5;

/** Per ogni puzzle: `risolto` se almeno un tentativo è riuscito, altrimenti `tentato`. */
export function statoTentativi(tentativi: readonly PuzzleAttempt[]): Map<string, 'risolto' | 'tentato'> {
  const m = new Map<string, 'risolto' | 'tentato'>();
  for (const t of tentativi) {
    if (t.deleted) continue;
    if (t.solved) m.set(t.puzzleId, 'risolto');
    else if (!m.has(t.puzzleId)) m.set(t.puzzleId, 'tentato');
  }
  return m;
}

export interface RiepilogoPuzzle {
  /** Puzzle diversi risolti. */
  risolti: number;
  /** Puzzle diversi risolti almeno una volta al primo tentativo (senza errori). */
  alPrimoTentativo: number;
  /** Puzzle diversi provati. */
  provati: number;
}

export function riepilogoTentativi(tentativi: readonly PuzzleAttempt[]): RiepilogoPuzzle {
  const provati = new Set<string>();
  const risolti = new Set<string>();
  const primo = new Set<string>();
  for (const t of tentativi) {
    if (t.deleted) continue;
    provati.add(t.puzzleId);
    if (t.solved) risolti.add(t.puzzleId);
    if (t.solved && t.firstTry) primo.add(t.puzzleId);
  }
  return { risolti: risolti.size, alPrimoTentativo: primo.size, provati: provati.size };
}

/** I prossimi `n` puzzle (già ordinati) che non sono tra gli `scartati` (quelli già visti in questa sessione). */
export function prossimaSerie(ordinati: readonly Puzzle[], scartati: ReadonlySet<string>, n = DIMENSIONE_SERIE): Puzzle[] {
  return ordinati.filter((p) => !scartati.has(p.id)).slice(0, n);
}

export interface EsitoPuzzle {
  puzzleId: string;
  solved: boolean;
  /** Risolto senza errori. */
  firstTry: boolean;
  ms: number;
}

/** Salva un tentativo (una riga per puzzle provato). `firstTry` non può essere vero se non è risolto. */
export function registraTentativo(archivio: Pick<Storage, 'puzzleAttempts'>, e: EsitoPuzzle, ora: Date = new Date()): Promise<PuzzleAttempt> {
  return archivio.puzzleAttempts.put({
    id: crypto.randomUUID(),
    puzzleId: e.puzzleId,
    ts: ora.toISOString(),
    solved: e.solved,
    firstTry: e.solved && e.firstTry,
    ms: Math.max(0, Math.round(e.ms)),
  });
}

export type { StatoTentativi };
