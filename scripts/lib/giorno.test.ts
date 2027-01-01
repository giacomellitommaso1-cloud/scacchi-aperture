// Composizione della sfida del giorno (H09): regole di scelta, su esempi inventati.
import { describe, expect, it } from 'vitest';
import type { Puzzle } from '../../src/core/model';
import { scegliPuzzle } from './giorno';

const puzzle = (id: string, rating: number, popularity: number, themes: string[], moves = 2): Puzzle => ({
  id, fen: `8/8/8/8/8/8/8/${id} w - - 0 1`, moves: Array.from({ length: moves }, () => 'a1a2'), rating, rd: 75, popularity,
  plays: 100, themes, openingTags: [], families: [], rowHash: id, src: 'S',
});

describe('scegliPuzzle', () => {
  const tutti = [
    puzzle('m1', 900, 99, ['mateIn1']), puzzle('m2', 900, 98, ['mateIn1']), puzzle('t1', 950, 90, ['fork']),
    puzzle('fuori', 1100, 100, ['fork']), puzzle('lungo', 900, 100, ['fork'], 10), puzzle('t2', 820, 80, ['pin']),
  ];
  it('a turno per tipo, i più apprezzati; fuori fascia e troppo lunghi no', () => {
    expect(scegliPuzzle(tutti, [800, 1000], 3, () => true).map((p) => p.id)).toEqual(['m1', 't1', 'm2']);
  });
  it('salta i rifiutati e quelli già presi', () => {
    expect(scegliPuzzle(tutti, [800, 1000], 2, (p) => p.id !== 'm1', new Set(['t1'])).map((p) => p.id)).toEqual(['m2', 't2']);
  });
  it('se non bastano si ferma', () => {
    expect(() => scegliPuzzle(tutti, [800, 1000], 5, () => true)).toThrow(/solo 4 puzzle su 5/);
  });
});
