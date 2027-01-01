import { render } from 'preact';
import { act } from 'preact/test-utils';
import { describe, expect, it, vi } from 'vitest';
import type { Explanation } from '../../core/model/types';
import { eDiChiHaMosso, usePubblicata } from './errore';

const pubblicata = vi.hoisted(() => ({ e: undefined as unknown }));
vi.mock('../../data', () => ({ dati: () => ({ posizione: async () => ({ explanations: { g2g4: pubblicata.e } }) }) }));

// Posizione iniziale: muove il Bianco.
const POS = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const x = (type: Explanation['type'], you?: 'w' | 'b') => ({ pos: POS, move: 'g2g4', type, ...(you ? { you } : {}) }) as Explanation;

describe('spiegazione pubblicata: di chi ha mosso', () => {
  it('su un errore mio solo la confutazione, su uno dell’avversario solo `errore-avversario`', () => {
    expect(eDiChiHaMosso(x('confutazione'), POS, true)).toBe(true);
    expect(eDiChiHaMosso(x('confutazione'), POS, false)).toBe(false);
    expect(eDiChiHaMosso(x('errore-avversario'), POS, false)).toBe(true);
    expect(eDiChiHaMosso(x('errore-avversario'), POS, true)).toBe(false);
    expect(eDiChiHaMosso(x('mossa'), POS, true)).toBe(false);
  });

  it('il «tu» del testo dev’essere il mio colore', () => {
    // Avversario = chi muove (Bianco): io sono il Nero.
    expect(eDiChiHaMosso(x('errore-avversario', 'b'), POS, false)).toBe(true);
    expect(eDiChiHaMosso(x('errore-avversario', 'w'), POS, false)).toBe(false);
    expect(eDiChiHaMosso(x('confutazione', 'b'), POS, true)).toBe(false);
  });
});

describe('usePubblicata', () => {
  async function presa(e: Explanation, mia: boolean): Promise<Explanation | null> {
    pubblicata.e = e;
    let ultima: Explanation | null = null;
    function Prova() {
      ultima = usePubblicata(POS, 'g2g4', mia);
      return null;
    }
    const dove = document.createElement('div');
    await act(async () => { render(<Prova />, dove); });
    await act(async () => { await new Promise((ok) => setTimeout(ok, 0)); });
    render(null, dove);
    return ultima;
  }

  it('«La tua mossa è un errore» non esce sull’errore dell’avversario, e viceversa', async () => {
    expect(await presa(x('confutazione'), false)).toBeNull();
    expect(await presa(x('errore-avversario'), true)).toBeNull();
    expect(await presa(x('confutazione'), true)).toMatchObject({ type: 'confutazione' });
    expect(await presa(x('errore-avversario'), false)).toMatchObject({ type: 'errore-avversario' });
  });
});
