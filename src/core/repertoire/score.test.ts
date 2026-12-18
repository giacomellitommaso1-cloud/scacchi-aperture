// DATI DI PROVA SINTETICI: valutazioni inventate solo per verificare le regole (non sono dati scacchistici reali).
import { describe, expect, it } from 'vitest';
import { findLine, lineScore, otherColor, povScore, sideToMove, usableEval } from './score';

describe('punteggi (SPEC 3.1)', () => {
  it('cp passa invariato, dal punto di vista del Bianco', () => {
    expect(lineScore({ moves: [], cp: -35 })).toBe(-35);
    expect(lineScore({ moves: [], cp: 0 })).toBe(0);
  });
  it('matto: ±(100000 − 100·|mate|)', () => {
    expect(lineScore({ moves: [], mate: 3 })).toBe(99_700);
    expect(lineScore({ moves: [], mate: -1 })).toBe(-99_900);
  });
  it('matto vale più di qualunque cp e un matto più vicino vale di più', () => {
    expect(lineScore({ moves: [], mate: 8 })!).toBeGreaterThan(5000);
    expect(lineScore({ moves: [], mate: 2 })!).toBeGreaterThan(lineScore({ moves: [], mate: 5 })!);
  });
  it('senza cp né matto, o con mate 0 (segno ignoto): undefined, nessun valore inventato', () => {
    expect(lineScore({ moves: [] })).toBeUndefined();
    expect(lineScore({ moves: [], mate: 0 })).toBeUndefined();
    expect(lineScore(undefined)).toBeUndefined();
    expect(lineScore({ moves: [], cp: Number.NaN })).toBeUndefined();
  });
  it('punto di vista: il Nero inverte il segno', () => {
    expect(povScore(40, 'w')).toBe(40);
    expect(povScore(40, 'b')).toBe(-40);
    expect(otherColor('w')).toBe('b');
    expect(sideToMove('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -')).toBe('b');
  });
  it('valutazione utilizzabile solo con profondità >= 18 e una linea con punteggio', () => {
    const pvs = [{ moves: ['e2e4'], cp: 10 }];
    expect(usableEval({ src: 'S', depth: 18, multipv: 1, pvs })).toBe(true);
    expect(usableEval({ src: 'S', depth: 17, multipv: 1, pvs })).toBe(false);
    expect(usableEval({ src: 'S', depth: 30, multipv: 1, pvs: [] })).toBe(false);
    expect(usableEval({ src: 'S', depth: 30, multipv: 1, pvs: [{ moves: ['e2e4'] }] })).toBe(false);
    expect(usableEval(undefined)).toBe(false);
  });
  it('findLine trova la linea per prima mossa, ignorando quelle senza punteggio', () => {
    const e = { src: 'S', depth: 20, multipv: 2, pvs: [{ moves: ['a2a3'], cp: 1 }, { moves: ['b2b3'] }] };
    expect(findLine(e, 'a2a3')?.cp).toBe(1);
    expect(findLine(e, 'b2b3')).toBeUndefined();
    expect(findLine(e, 'c2c3')).toBeUndefined();
  });
});
