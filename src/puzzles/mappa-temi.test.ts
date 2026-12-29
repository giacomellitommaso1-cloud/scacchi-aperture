import { describe, expect, it } from 'vitest';
import type { Puzzle, PuzzleAttempt } from '../core/model';
import { mappaTemi, temiMancanti } from './mappa-temi';
import type { IndicePuzzle } from './tipi';

const T = '2026-05-01T10:00:00Z';
const t = (i: number, extra: Partial<PuzzleAttempt> = {}): PuzzleAttempt => ({
  id: `a${i}`, puzzleId: `p${i}`, ts: T, solved: false, firstTry: false, ms: 1, themes: ['fork', 'endgame'],
  createdAt: T, updatedAt: T, deleted: false, ...extra,
});
const calcola = (tentativi: PuzzleAttempt[], extra = {}) => mappaTemi({ tentativi, now: new Date('2026-05-30T10:00:00Z'), timeZone: 'Europe/Rome', ...extra });
const n = (k: number, extra: Partial<PuzzleAttempt> = {}) => Array.from({ length: k }, (_, i) => t(i, extra));

describe('errori dei puzzle per tema', () => {
  it('zero dati; 4 puzzle no, 5 sì; solo temi con nome', () => {
    expect(calcola([])).toEqual([]);
    expect(calcola(n(4))).toEqual([]);
    expect(calcola(n(5))).toEqual([{ tema: 'fork', puzzle: 5, sbagliati: 5 }]);
  });
  it('conta il primo tentativo; cancellati e fuori periodo esclusi', () => {
    const primi = n(5, { firstTry: true, solved: true });
    const dopo = n(5).map((x, i) => ({ ...x, id: `b${i}`, ts: '2026-05-02T10:00:00Z' }));
    expect(calcola([...dopo, ...primi])).toEqual([{ tema: 'fork', puzzle: 5, sbagliati: 0 }]);
    expect(calcola(n(5, { deleted: true }))).toEqual([]);
    expect(calcola(n(5, { ts: '2026-04-30T10:00:00Z' }))).toEqual([]);
    expect(calcola(n(5, { ts: '2026-04-30T10:00:00Z' }), { periodo: 'sempre' })).toHaveLength(1);
  });
  it('tentativi vecchi senza temi: si cercano nei file dei temi', async () => {
    const vecchi = n(5).map(({ themes: _, ...x }) => x);
    expect(calcola(vecchi)).toEqual([]);
    const indice = { formatVersion: 1, src: 'x', families: [], themes: [{ theme: 'fork', file: 't-fork', count: 5, difficulty: {} }] } as IndicePuzzle;
    const lettore = {
      indice: async () => indice,
      file: async () => ({ formatVersion: 1, puzzles: vecchi.map((x) => ({ id: x.puzzleId, themes: ['fork'] }) as Puzzle) }),
    };
    expect(calcola(vecchi, { temiPerPuzzle: await temiMancanti(lettore, vecchi) })).toHaveLength(1);
    expect((await temiMancanti(lettore, n(5))).size).toBe(0);
  });
});
