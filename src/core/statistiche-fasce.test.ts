import { describe, expect, it } from 'vitest';
import type { LevelStats } from './model/types';
import { statisticheDi } from './statistiche-fasce';

// Numeri finti.
const s = (src: string, mosse: [string, number, number, number][], other: number): LevelStats => {
  const moves = mosse.map(([uci, white, draws, black]) => ({ uci, white, draws, black, games: white + draws + black }));
  const tot = moves.reduce((a, m) => a + m.games, 0) + other;
  return { src, games: tot, white: tot, draws: 0, black: 0, moves, otherGames: other };
};
const record = { stats: { 3: s('tre', [['d2d4', 5, 1, 0], ['e2e4', 2, 0, 2]], 3), 1: s('uno', [['e2e4', 7, 0, 1]], 2) } };

describe('statisticheDi', () => {
  it('«tutti» somma le fasce presenti e dice quali; le mosse dalla più giocata', () => {
    const t = statisticheDi(record, 'tutti')!;
    expect(t).toMatchObject({ fasce: [1, 3], completo: false, src: ['uno', 'tre'], games: 23, white: 23, otherGames: 5 });
    expect(t.moves).toEqual([
      { uci: 'e2e4', white: 9, draws: 0, black: 3, games: 12 },
      { uci: 'd2d4', white: 5, draws: 1, black: 0, games: 6 },
    ]);
    // La somma non modifica i dati di partenza.
    expect(record.stats[1].moves[0]!.games).toBe(8);
  });
  it('una fascia sola: solo quella', () => {
    expect(statisticheDi(record, 3)).toMatchObject({ fasce: [3], games: 13, src: ['tre'] });
  });
  it('completo solo con tutte e cinque', () => {
    const una = s('x', [], 1);
    expect(statisticheDi({ stats: { 1: una, 2: una, 3: una, 4: una, 5: una } }, 'tutti')).toMatchObject({ completo: true, games: 5 });
  });
  it('senza dati è null, non zero', () => {
    expect(statisticheDi(record, 5)).toBeNull();
    expect(statisticheDi({}, 'tutti')).toBeNull();
    expect(statisticheDi(null, 'tutti')).toBeNull();
  });
});
