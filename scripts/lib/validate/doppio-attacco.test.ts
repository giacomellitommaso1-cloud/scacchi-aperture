import { describe, expect, it } from 'vitest';
import { effettiDellaMossa } from '../../../src/core/explain/effetti';
import { frasiEffetti } from '../../../src/core/explain/effetti-testi';
import { verifyFact } from '../../../src/core/explain/facts';
import { controllaEffetto } from './effetti-indipendente';

const dati = { position: () => undefined };

describe('due minacce insieme', () => {
  // Posizione segnalata: Da4+ dà scacco e attacca il cavallo in a5, che nessuno protegge (il pedone in c4 è difeso dal cavallo).
  const DA4 = 'r1bqkbnr/ppp1pppp/8/n2P4/2p5/5N2/PP2PPPP/RNBQKB1R w KQkq -';
  it('la frase dice per prima cosa entrambe le minacce', () => {
    const prima = frasiEffetti(effettiDellaMossa(DA4, 'd1a4'))[0]!;
    expect(prima.id).toBe('doppio-attacco');
    expect(prima.varianti[0]).toContain('dà scacco al re e insieme attacca il cavallo in a5, che nessun pezzo protegge');
    expect(verifyFact(prima.fatti[0]!, dati)).toEqual({ ok: true });
    expect(controllaEffetto(prima.fatti[0]!)).toBeUndefined();
  });
  it('due bersagli senza scacco (forchetta di cavallo)', () => {
    const pos = 'r7/6k1/4q3/1N6/8/8/8/3K4 w - -';
    const f = effettiDellaMossa(pos, 'b5c7').find((x) => x.kind === 'doppio-attacco')!;
    expect(f.params).toMatchObject({ scacco: 'no', casa1: 'e6', casa2: 'a8' });
    expect(controllaEffetto(f)).toBeUndefined();
    expect(effettiDellaMossa(pos, 'b5c3').some((x) => x.kind === 'doppio-attacco')).toBe(false);
  });
  it('un bersaglio inventato è rifiutato', () => {
    const f = effettiDellaMossa(DA4, 'd1a4').find((x) => x.kind === 'doppio-attacco')!;
    expect(controllaEffetto({ ...f, params: { ...f.params, casa1: 'c4', pezzo1: 'p' } })).toBeDefined();
  });
});
