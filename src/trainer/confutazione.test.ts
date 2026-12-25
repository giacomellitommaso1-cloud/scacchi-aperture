import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../core/chess';
import type { PositionRecord } from '../core/model/types';
import { calcolaConfutazione } from './confutazione';
import { lessicoGiudizi } from './lessico';

// Posizione di forma: dopo 1.e4 e5 2.Ac4 Cc6 3.Dh5 il pedone f7 ha un difensore (il re), che però non può riprendere.
const FEN = 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3';

describe('confutazione dal vivo: pezzo protetto che non si può riprendere (V1-077)', () => {
  it('dice «non ripreso», non «indifeso»', async () => {
    const c = await calcolaConfutazione({
      fen: FEN, uci: 'g8f6', level: 2, lessico: lessicoGiudizi,
      dati: { posizione: async () => null, confutazioni: async () => null },
      motore: {
        analizza: async () => ({ tipo: 'ok', evaluation: { src: 'finto', depth: 20, multipv: 1, pvs: [{ moves: ['h5f7'], mate: 1 }] } }),
      },
    });
    if (c.stato !== 'pronta') throw new Error(c.stato);
    const statici = (c.spiegazione?.facts ?? []).flatMap((f) => (f.type === 'statico' ? [f.kind] : []));
    expect(statici).not.toContain('indifeso');
    expect(statici).toContain('non-ripreso');
  });
});

// Valutazioni inventate solo per la prova (posizioni di forma): `cp` dal punto di vista del Bianco.
describe('`grave`: quando la mossa sbagliata «non funziona» (V1-059)', () => {
  const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  // Dopo 1.e4 e5 2.Cf3 Cc6: il pedone e5 è difeso, prenderlo col cavallo lo perde.
  const ITALIANA = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';
  const analisi = (...pvs: { cp: number; moves: string[] }[]) => ({ src: 'finto', depth: 20, multipv: pvs.length, pvs });

  async function grave(fen: string, uci: string, dopo: { cp: number; moves: string[] }, migliore?: { cp: number; moves: string[] }) {
    const p = positionKey(fen);
    const record = migliore
      ? { key: p, eval: analisi(migliore, { cp: dopo.cp, moves: [uci, ...dopo.moves] }) } as unknown as PositionRecord
      : null;
    const c = await calcolaConfutazione({
      fen, uci, level: 2, lessico: lessicoGiudizi, motore: null,
      dati: { posizione: async (k) => (k === p ? record : null), confutazioni: async () => ({ key: p, byMove: { [uci]: analisi(dopo) } }) },
    });
    if (c.stato !== 'pronta') throw new Error(c.stato);
    return c.grave;
  }

  it('perdita fino a 50: lieve', async () => {
    expect(await grave(INIZIO, 'a2a3', { cp: -10, moves: ['e7e5'] }, { cp: 30, moves: ['e2e4'] })).toBe(false);
  });
  it('perdita oltre 50: grave', async () => {
    expect(await grave(INIZIO, 'a2a3', { cp: -40, moves: ['e7e5'] }, { cp: 30, moves: ['e2e4'] })).toBe(true);
  });
  it('perdita ignota: grave solo con un vantaggio chiaro dell’avversario', async () => {
    expect(await grave(INIZIO, 'a2a3', { cp: 0, moves: ['e7e5'] })).toBe(false);
    expect(await grave(INIZIO, 'a2a3', { cp: -200, moves: ['e7e5'] })).toBe(true);
  });
  it('prende un pedone e poi perde il cavallo: grave, anche con perdita non nota', async () => {
    expect(await grave(ITALIANA, 'f3e5', { cp: -220, moves: ['c6e5', 'd2d4', 'e5g6'] })).toBe(true);
  });
  it('lo stesso con una perdita dichiarata piccola: la punizione basta', async () => {
    expect(await grave(ITALIANA, 'f3e5', { cp: -220, moves: ['c6e5', 'd2d4', 'e5g6'] }, { cp: -180, moves: ['f1b5'] })).toBe(true);
  });
  it('pezzo lasciato indifeso che la risposta prende subito: grave anche se l’analisi dà una perdita piccola', async () => {
    // Valutazioni volutamente «piatte»: senza materiale, punizione o perdita oltre soglia, resta solo il fatto statico.
    expect(await grave(ITALIANA, 'f3h4', { cp: 0, moves: ['d8h4'] }, { cp: 30, moves: ['f1b5'] })).toBe(true);
  });
  it('uno scambio alla pari non è grave', async () => {
    const scambio = applicaUci(INIZIO, 'e2e4');
    const fen = applicaUci(scambio, 'd7d5');
    expect(await grave(fen, 'e4d5', { cp: 0, moves: ['d8d5'] }, { cp: 30, moves: ['b1c3'] })).toBe(false);
  });
});
