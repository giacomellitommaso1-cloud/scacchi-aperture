import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../chess';
import type { Evaluation } from '../model';
import { fattiConfutazione } from './confutazione';

const analisi = (moves: string[], cp: number): Evaluation => ({ src: 'prova', depth: 20, multipv: 1, pvs: [{ cp, moves }] });
const fatti = (p: string, uci: string, pv: string[], cp: number) => fattiConfutazione({ p, uci, level: 2, valutazioneQ: analisi(pv, cp) }).fatti;

describe('confutazione: il materiale si conta rispetto a prima della mia mossa (V1-076)', () => {
  it('lascio un cavallo in presa: la linea vince un pezzo', () => {
    const p = positionKey(applicaUci(applicaUci('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', 'e2e4'), 'd7d6'));
    expect(fatti(p, 'g1f3', ['a7a6'], 0).materiale).toBeUndefined();
    expect(fatti('4k3/8/3p4/8/8/5N2/8/4K3 w - -', 'f3e5', ['d6e5'], -600).materiale?.side).toBe('b');
  });
  it('la semplice ripresa dopo la mia presa non è un guadagno', () => {
    // Nero: ...Cxd4 prende il cavallo, Dxd4 lo riprende.
    const f = fatti('4k3/8/2n5/8/3N4/8/8/3QK3 b - -', 'c6d4', ['d1d4'], 900);
    expect(f.materiale).toBeUndefined();
  });
});
