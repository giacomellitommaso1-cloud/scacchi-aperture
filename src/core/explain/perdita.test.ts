// «Perdi» e «guadagna» valgono solo per ciò che resta alla fine tranquilla della linea intera (partite vere, linee dei dati).
import { describe, expect, it } from 'vitest';
import { materialePerso } from './quiete';

const m = (s: string): string[] => s.split(' ');

describe('materialePerso', () => {
  // La linea tagliata a 7 mosse finisce su Dxe7+ prima della ripresa: il pezzo è perso davvero.
  const P = 'rnb1kb1r/ppppqppp/8/8/2BQn3/5N2/PPP2PPP/RNB1K2R w KQkq -';
  const dopo = m('e4g5 d4e3 g5f3 g2f3 c7c6 e3e7 f8e7 b1d2 d7d5 c4b3 b8a6 c2c3');
  const meglio = m('e1g1 b8c6 d4d1 c6e5 f3e5 e7e5 b1d2 f8e7 f1e1 d7d5');
  it('un pezzo che resta perso', () => {
    expect(materialePerso(P, 'c1g5', dopo, meglio)).toMatchObject({ netto: 3, adesso: 3, pezzi: ['b'] });
  });
  it('la stessa perdita anche con la linea tagliata a metà dello scambio', () => {
    expect(materialePerso(P, 'c1g5', dopo.slice(0, 6), meglio)).toMatchObject({ netto: 3 });
  });
  it('il materiale già sotto prima della mossa non si conta', () => {
    const Q = 'r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq -';
    expect(materialePerso(Q, 'f8b4', m('a2a3 b4a5 c4d5 c6e7 d5a2 d7d5 f3e5 e7g6 e5g6'), m('d7d5 c4d3 d5e4 d3e4 f8d6 d2d4 e5d4 e1g1 e8g8 c1g5'))).toBeUndefined();
  });
  it('se la prima scelta è la mossa giocata non c’è perdita da rimproverare', () => {
    expect(materialePerso(P, 'c1g5', dopo, ['c1g5'])).toBeUndefined();
  });
});
