// DATI DI PROVA SINTETICI: frequenze inventate solo per verificare le regole.
import { describe, expect, it } from 'vitest';
import { coverageAtMove, coverageByMove, moveFreq, myMoveNumber, reachAfterMine, reachAfterOpponent, reachAlong } from './reach';

describe('reach (SPEC 3.6.1)', () => {
  it('f(P,m) = partite(P,m) / partite(P); posizione senza partite = 0', () => {
    expect(moveFreq(250, 1000)).toBe(0.25);
    expect(moveFreq(5, 0)).toBe(0);
  });
  it('dopo una mossa dell\'avversario il reach si moltiplica per f; dopo una mia mossa resta invariato', () => {
    expect(reachAfterOpponent(0.5, 300, 1000)).toBeCloseTo(0.15, 12);
    expect(reachAfterMine(0.15)).toBe(0.15);
  });
  it('reach di una linea: la radice vale 1, le mie mosse non contano', () => {
    expect(reachAlong([])).toBe(1);
    const r = reachAlong([
      { mine: true, gamesMove: 900, gamesPosition: 1000 },
      { mine: false, gamesMove: 500, gamesPosition: 1000 },
      { mine: true, gamesMove: 1, gamesPosition: 2 },
      { mine: false, gamesMove: 200, gamesPosition: 500 },
    ]);
    expect(r).toBeCloseTo(0.2, 12);
  });
  it('numero della mia mossa: Bianco ai ply pari, Nero ai dispari', () => {
    expect(myMoveNumber(0, 'w')).toBe(1);
    expect(myMoveNumber(2, 'w')).toBe(2);
    expect(myMoveNumber(1, 'w')).toBeUndefined();
    expect(myMoveNumber(1, 'b')).toBe(1);
    expect(myMoveNumber(3, 'b')).toBe(2);
    expect(myMoveNumber(0, 'b')).toBeUndefined();
    expect(myMoveNumber(-1, 'b')).toBeUndefined();
  });
  const nodiBianco = [
    { ply: 0, reach: 1 },
    { ply: 1, reach: 1 },
    { ply: 2, reach: 0.5 },
    { ply: 2, reach: 0.25 },
    { ply: 4, reach: 0.4 },
    { ply: 3, reach: 0.9 },
  ];
  it('copertura alla mossa N = somma dei reach dei nodi in cui tocca a me alla mia N-esima mossa', () => {
    expect(coverageAtMove(nodiBianco, 'w', 1)).toBe(1);
    expect(coverageAtMove(nodiBianco, 'w', 2)).toBeCloseTo(0.75, 12);
    expect(coverageAtMove(nodiBianco, 'w', 3)).toBeCloseTo(0.4, 12);
    expect(coverageAtMove(nodiBianco, 'w', 4)).toBe(0);
  });
  it('copertura per il Nero e per tutte le mosse', () => {
    const nodiNero = [{ ply: 0, reach: 1 }, { ply: 1, reach: 1 }, { ply: 3, reach: 0.3 }, { ply: 3, reach: 0.2 }];
    expect(coverageAtMove(nodiNero, 'b', 1)).toBe(1);
    expect(coverageAtMove(nodiNero, 'b', 2)).toBeCloseTo(0.5, 12);
    expect(coverageByMove(nodiNero, 'b', 3)).toEqual([1, 0.5, 0].map((x) => expect.closeTo(x, 12)));
    expect(coverageByMove(nodiBianco, 'w', 2)).toHaveLength(2);
  });
});
