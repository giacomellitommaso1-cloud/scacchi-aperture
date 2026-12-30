// Errori dei puzzle per tema (SPEC_V2 5.3): conta il primo tentativo di ogni puzzle. Non scrive nulla.
import type { PuzzleAttempt } from '../core/model';
import { COURSE_THEMES, ERROR_MAP } from '../core/params';
import { giornoPrima, localDay } from '../core/srs/day';
import type { LettorePuzzle } from './lettore';
import { perStoria } from '../core/srs/ordine';

export interface VoceTema {
  tema: string;
  /** Puzzle diversi con questo tema, e quanti non risolti al primo colpo. */
  puzzle: number;
  sbagliati: number;
}

/** Il primo tentativo di ogni puzzle. */
function primi(tentativi: readonly PuzzleAttempt[]): PuzzleAttempt[] {
  const m = new Map<string, PuzzleAttempt>();
  for (const t of tentativi.filter((x) => !x.deleted).sort(perStoria)) {
    if (!m.has(t.puzzleId)) m.set(t.puzzleId, t);
  }
  return [...m.values()];
}

export function mappaTemi(o: {
  tentativi: readonly PuzzleAttempt[];
  now: Date;
  timeZone: string;
  /** `ultimi` = gli ultimi 30 giorni (predefinito). */
  periodo?: 'ultimi' | 'sempre';
  /** I temi che hanno un nome italiano approvato. */
  temi?: readonly string[];
  /** Per i tentativi vecchi senza `themes` (`temiMancanti`); chi non c'è non si conta. */
  temiPerPuzzle?: ReadonlyMap<string, readonly string[]>;
}): VoceTema[] {
  const ammessi = new Set<string>(o.temi ?? COURSE_THEMES);
  const oggi = localDay(o.now, o.timeZone);
  const da = (o.periodo ?? 'ultimi') === 'sempre' ? '' : giornoPrima(oggi, ERROR_MAP.windowDays - 1);
  const conto = new Map<string, VoceTema>();
  for (const t of primi(o.tentativi)) {
    const giorno = localDay(Date.parse(t.ts), o.timeZone);
    if (giorno < da || giorno > oggi) continue;
    for (const tema of new Set(t.themes ?? o.temiPerPuzzle?.get(t.puzzleId) ?? [])) {
      if (!ammessi.has(tema)) continue;
      const v = conto.get(tema) ?? { tema, puzzle: 0, sbagliati: 0 };
      v.puzzle++;
      if (!t.firstTry) v.sbagliati++;
      conto.set(tema, v);
    }
  }
  return [...conto.values()].filter((v) => v.puzzle >= ERROR_MAP.minPerTheme)
    .sort((a, b) => b.sbagliati / b.puzzle - a.sbagliati / a.puzzle || b.sbagliati - a.sbagliati || (a.tema < b.tema ? -1 : 1));
}

/** Cerca nei file dei temi quelli dei tentativi salvati senza `themes`. Legge solo se ce ne sono. */
export async function temiMancanti(
  lettore: Pick<LettorePuzzle, 'indice' | 'file'>, tentativi: readonly PuzzleAttempt[], temi: readonly string[] = COURSE_THEMES,
): Promise<Map<string, string[]>> {
  const out = new Map<string, string[]>();
  const cercati = new Set(primi(tentativi).filter((t) => !t.themes).map((t) => t.puzzleId));
  if (cercati.size === 0) return out;
  for (const v of (await lettore.indice()).themes.filter((x) => temi.includes(x.theme))) {
    for (const p of (await lettore.file(v.file)).puzzles) {
      if (cercati.has(p.id)) out.set(p.id, p.themes);
    }
  }
  return out;
}
