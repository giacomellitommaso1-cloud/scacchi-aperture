// V6, fasce nei testi automatici (V2-020 a.3): la frase con percentuale dice la fascia, e le frequenze vengono dalla fascia
// della mossa spiegata (il giro: la più bassa degli alberi in cui la mossa è mia o dell'avversario).
import { describe, expect, it } from 'vitest';
import type { Fact } from '../../../src/core/model';
import { controllaFasceTesti, fasciaScritta, frasiDi, giroDi } from './fasce-testi';

const frequenza = (level: 1 | 2 | 3 | 4 | 5, uci = 'g1f3', pos = 'P'): Fact => ({ type: 'frequenza', pos, level, uci, percent: 30 }) as Fact;
const alberi = [
  { level: 3, nodes: [{ key: 'P', my: { uci: 'e2e4' }, opp: [{ uci: 'g1f3' }] }] },
  { level: 1, nodes: [{ key: 'P', excluded: [{ uci: 'b1c3' }] }] },
];

describe('fasce nei testi automatici', () => {
  it('la frase con percentuale deve dire la fascia; senza, è un motivo', () => {
    expect(controllaFasceTesti('Il 30% sceglie questa mossa.', [], 3).motivi).toHaveLength(1);
    expect(controllaFasceTesti('Tra giocatori da 1000 a 1399 il 30% la sceglie.', [], 3).motivi).toEqual([]);
  });

  it('la frase senza percentuale non serve la fascia', () => {
    expect(controllaFasceTesti('La mossa è comune.', [], 3).motivi).toEqual([]);
  });

  it('il giro è la fascia più bassa in cui la mossa è mia o dell\'avversario; una mossa solo esclusa non conta', () => {
    const giro = giroDi(alberi);
    expect(giro('P', 'g1f3')).toBe(3);
    expect(giro('P', 'e2e4')).toBe(3);
    expect(giro('P', 'b1c3')).toBeUndefined();
    expect(giro('P', 'd2d4')).toBeUndefined();
  });

  it('le frequenze di una spiegazione devono venire dalla fascia della mossa spiegata', () => {
    expect(controllaFasceTesti('', [frequenza(3)], 3).motivi).toEqual([]);
    expect(controllaFasceTesti('', [frequenza(1)], 3).motivi.join(' ')).toMatch(/frequenza di g1f3 dalla fascia 1: la mossa spiegata è della fascia 3/);
  });

  it('mossa spiegata non negli alberi: le frequenze non si verificano, e si contano', () => {
    const r = controllaFasceTesti('', [frequenza(2, 'd2d4')], undefined);
    expect(r.motivi).toEqual([]);
    expect(r.nonVerificate).toBe(1);
  });

  it('la fascia scritta si riconosce in tutte e tre le forme', () => {
    expect(fasciaScritta('i giocatori sotto i 1000 fanno 3%')).toBe(1);
    expect(fasciaScritta('giocatori da 2200 in su: 4%')).toBe(5);
    expect(fasciaScritta('giocatori da 1200 a 1599: 4%')).toBeUndefined();
    expect(frasiDi('Una. Due! Tre? Quattro 1.e4 fine.')).toHaveLength(4);
  });
});
