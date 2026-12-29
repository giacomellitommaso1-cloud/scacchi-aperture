// Logica della schermata Posizione. Numeri e testi di prova: non sono dati di studio.
import { describe, expect, it } from 'vitest';
import type { Evaluation, Explanation, LevelStats } from '../core/model/types';
import { alternative, lineeConcrete, righeMosse, SEMIMOSSE_LINEA, testoPercento, valutazioneMossa } from './posizione-dati';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const mossa = (uci: string, games: number) => ({ uci, games, white: games, draws: 0, black: 0 });
const stats = (games: number, moves: ReturnType<typeof mossa>[]): LevelStats => ({ src: 's', games, white: games, draws: 0, black: 0, moves, otherGames: 0 });
const eva = (pvs: Evaluation['pvs']): Evaluation => ({ src: 's', depth: 20, multipv: pvs.length, pvs });

describe('mosse più giocate', () => {
  it('ordine per frequenza, percentuale sul totale, mosse illegali scartate', () => {
    const r = righeMosse(INIZIALE, stats(200, [mossa('d2d4', 50), mossa('e2e4', 120), mossa('e2e5', 30)]));
    expect(r.map((x) => [x.san, x.percento])).toEqual([['e4', 60], ['d4', 25]]);
  });
  it('«poche partite»: mossa sotto 20, o posizione sotto 50', () => {
    expect(righeMosse(INIZIALE, stats(100, [mossa('e2e4', 19)]))[0]!.percento).toBeNull();
    expect(righeMosse(INIZIALE, stats(49, [mossa('e2e4', 40)]))[0]!.percento).toBeNull();
  });
  it('percentuale scritta', () => {
    expect([testoPercento(0.2), testoPercento(21.7)]).toEqual(['<1%', '22%']);
  });
});

describe('valutazioni e linee', () => {
  const qui = eva([{ moves: ['e2e4', 'e7e5'], cp: 20 }, { moves: ['d2d4'], cp: 10 }]);
  it('quella della posizione raggiunta, poi la linea del motore, altrimenti niente', () => {
    expect(valutazioneMossa(eva([{ moves: ['e7e5'], cp: 33 }]), qui, 'e2e4')).toEqual({ cp: 33 });
    expect(valutazioneMossa(undefined, qui, 'd2d4')).toEqual({ cp: 10 });
    expect(valutazioneMossa(undefined, qui, 'c2c4')).toBeNull();
  });
  it('alternative senza la mossa giocata; linee tagliate e solo con mosse legali', () => {
    expect(alternative(INIZIALE, qui, 'e2e4').map((l) => l.mosse[0]!.san)).toEqual(['d4']);
    expect(alternative(INIZIALE, undefined, 'e2e4')).toEqual([]);
    const lunga = eva([{ moves: ['g1f3', 'g8f6', 'f3g1', 'f6g8', 'g1f3', 'g8f6', 'f3g1', 'f6g8', 'e2e4'], cp: 0 }]);
    expect(lineeConcrete(INIZIALE, lunga)[0]!.mosse).toHaveLength(SEMIMOSSE_LINEA);
    expect(lineeConcrete(INIZIALE, eva([{ moves: ['e2e4', 'e2e4'], cp: 0 }]))[0]!.mosse).toHaveLength(1);
  });
});
