// Statistiche finte: provano solo il calcolo.
import { describe, expect, it } from 'vitest';
import type { AlberoUnito, LevelStats, PositionRecord } from '../../src/core/model';
import { conFrequenzeTutti, frequenzaTutti } from './pesi';

const fascia = (games: number, moves: [string, number][]): LevelStats => ({
  src: 's', games, white: games, draws: 0, black: 0, otherGames: games - moves.reduce((a, [, n]) => a + n, 0),
  moves: moves.map(([uci, n]) => ({ uci, games: n, white: n, draws: 0, black: 0 })),
});
const record: Pick<PositionRecord, 'stats'> = { stats: { 1: fascia(100, [['e7e5', 60], ['c7c5', 20]]), 3: fascia(300, [['e7e5', 60], ['c7c5', 180]]) } };

describe('frequenza su tutte le partite', () => {
  it('somma le fasce presenti, stesso denominatore per le mosse sorelle', () => {
    expect(frequenzaTutti(record, 'e7e5')).toBe(0.3);
    expect(frequenzaTutti(record, 'c7c5')).toBe(0.5);
    expect(frequenzaTutti(record, 'e7e6')).toBeUndefined();
    expect(frequenzaTutti(undefined, 'e7e5')).toBeUndefined();
  });
  it('aggiunge `freqTutti`, lascia `freq`, toglie un valore senza più dati', () => {
    const albero = { nodes: [{ key: 'k', opp: [{ uci: 'e7e5', freq: 0.6, da: 1 }], excluded: [{ uci: 'a7a6', freq: 0.01, da: 1, freqTutti: 0.9 }] }] } as unknown as AlberoUnito;
    const n = conFrequenzeTutti(albero, new Map([['k', record]])).nodes[0]!;
    expect(n.opp![0]).toEqual({ uci: 'e7e5', freq: 0.6, da: 1, freqTutti: 0.3 });
    expect(n.excluded![0]).toEqual({ uci: 'a7a6', freq: 0.01, da: 1 });
  });
});
