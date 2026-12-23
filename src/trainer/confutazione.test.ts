import { describe, expect, it } from 'vitest';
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
