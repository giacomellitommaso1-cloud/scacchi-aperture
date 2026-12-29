// V2-019: pesi delle risposte dell'avversario. Dati FINTI (frequenze inventate per la prova, non contenuti).
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../core/chess';
import type { AlberoUnito, NodoUnito } from '../core/model/types';
import { conFreqTutti, INITIAL_FEN, pesiRisposte } from '../core/repertoire';
import { scegliUscita } from './fuori';
import { casuale, indicizza, scendi } from './indice';

const fen = (...m: string[]) => m.reduce((f, u) => applicaUci(f, u), INITIAL_FEN);
const key = (...m: string[]) => positionKey(fen(...m));

/** `e7e5` viene dalla fascia 1 (0,9 lì), `c7c5` dalla 4 (0,8 lì): su tutte le partite valgono 0,2 e 0,6. */
const albero = (tutti: boolean): AlberoUnito => {
  const f = (v: number) => (tutti ? { freqTutti: v } : {});
  return {
    id: 'w-finto', color: 'w', bands: [1, 4], params: {},
    nodes: [
      { key: key(), ply: 0, reach: 1, giro: 1, fasce: [1, 4], my: { uci: 'e2e4', rule: 'migliore' } },
      {
        key: key('e2e4'), ply: 1, reach: 1, giro: 1, fasce: [1, 4], parent: 0, via: 'e2e4',
        opp: [{ uci: 'e7e5', freq: 0.9, games: 90, cls: 'solida', da: 1, ...f(0.2) }, { uci: 'c7c5', freq: 0.8, games: 80, cls: 'solida', da: 4, ...f(0.6) }],
        excluded: [{ uci: 'd7d5', freq: 0.7, reason: 'rara', da: 1, ...f(0.1) }, { uci: 'c7c6', freq: 0.6, reason: 'rara', da: 4, ...f(0.05) }],
      },
      { key: key('e2e4', 'e7e5'), ply: 2, reach: 0.9, giro: 1, fasce: [1], parent: 1, via: 'e7e5', my: { uci: 'g1f3', rule: 'migliore' } },
      { key: key('e2e4', 'c7c5'), ply: 2, reach: 0.8, giro: 4, fasce: [4], parent: 1, via: 'c7c5', my: { uci: 'g1f3', rule: 'migliore' } },
    ],
    metrics: { solidityCp: 0, popularity: 1, positions: [] },
  };
};
/** Quota delle discese che passano da e7e5. */
function quotaE5(a: AlberoUnito): number {
  const indice = indicizza([a]);
  const richieste = new Set([...indice.values()].filter((p) => p.occorrenze[0]!.nodo >= 2).map((p) => p.cardId));
  const rnd = casuale(7);
  let e5 = 0;
  for (let i = 0; i < 4000; i++) if (scendi(indice, richieste, a, rnd)!.nodo === 2) e5++;
  return e5 / 4000;
}

describe('pesi delle risposte', () => {
  it('sorelle di fasce diverse: conta la frequenza su tutte le partite', () => {
    expect(quotaE5(albero(true))).toBeCloseTo(0.25, 1);
  });
  it('senza `freqTutti` si usa `freq`', () => {
    expect(quotaE5(albero(false))).toBeCloseTo(0.9 / 1.7, 1);
  });
  it('mai i due tipi insieme: se manca a una sorella, `freq` per tutte', () => {
    const peso = pesiRisposte([{ uci: 'a', freq: 0.9, freqTutti: 0.1 }, { uci: 'b', freq: 0.3 }]);
    expect([peso('a'), peso('b'), peso('c')]).toEqual([0.9, 0.3, undefined]);
  });
  it('uscita dal repertorio: soglia e peso con `freqTutti`, e la somma non supera 1', () => {
    const a = albero(true);
    const q = (soglia: number, scelta = 0) => {
      const v = [soglia, scelta];
      return scegliUscita(a, fen('e2e4'), () => v.shift()!);
    };
    expect(q(0.149, 0.6)).toBe('d7d5');
    expect(q(0.149, 0.7)).toBe('c7c6');
    expect(q(0.151)).toBeNull();
    const n = a.nodes[1]!;
    expect([...n.opp!, ...n.excluded!].reduce((s, m) => s + m.freqTutti!, 0)).toBeLessThanOrEqual(1);
  });
  it('`conFreqTutti` somma le fasce della posizione; senza partite non scrive numeri', () => {
    const fascia = (games: number, moves: [string, number][]) => ({
      src: 'finto', games, white: 0, draws: 0, black: 0, otherGames: 0,
      moves: moves.map(([uci, g]) => ({ uci, games: g, white: 0, draws: 0, black: 0 })),
    });
    const nodo: NodoUnito = albero(false).nodes[1]!;
    const n = conFreqTutti(nodo, { stats: { 1: fascia(100, [['e7e5', 90]]), 4: fascia(300, [['c7c5', 240], ['d7d5', 30]]) } });
    expect(n.opp!.map((m) => m.freqTutti)).toEqual([90 / 400, 240 / 400]);
    expect(n.excluded!.map((m) => m.freqTutti)).toEqual([30 / 400, undefined]);
    expect(n.opp![0]!.freq).toBe(0.9);
    expect(conFreqTutti(nodo, null)).toBe(nodo);
  });
});
