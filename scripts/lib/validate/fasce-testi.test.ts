// V6, fasce nei testi automatici (V2-020 a.3): la frase con percentuale dice la fascia, e la fascia è la più bassa con la mossa.
import { describe, expect, it } from 'vitest';
import type { Fact } from '../../../src/core/model';
import { controllaFasceTesti, fasciaScritta, frasiDi, piuBassaDi } from './fasce-testi';

const frequenza = (level: 1 | 2 | 3 | 4 | 5, uci = 'g1f3', pos = 'P'): Fact => ({ type: 'frequenza', pos, level, uci, percent: 30 }) as Fact;
const alberi = [
  { level: 3, nodes: [{ key: 'P', opp: [{ uci: 'g1f3' }] }] },
  { level: 1, nodes: [{ key: 'P', excluded: [{ uci: 'b1c3' }] }] },
];

describe('fasce nei testi automatici', () => {
  it('la frase con percentuale deve dire la fascia; senza, è un motivo', () => {
    expect(controllaFasceTesti('Il 30% sceglie questa mossa.', [], () => undefined).motivi).toHaveLength(1);
    expect(controllaFasceTesti('Tra giocatori da 1000 a 1399 il 30% la sceglie.', [], () => undefined).motivi).toEqual([]);
  });

  it('la frase senza percentuale non serve la fascia', () => {
    expect(controllaFasceTesti('La mossa è comune.', [], () => undefined).motivi).toEqual([]);
  });

  it('la fascia della frequenza è la più bassa degli alberi che hanno la mossa', () => {
    const piu = piuBassaDi(alberi);
    expect(piu('P', 'g1f3')).toBe(3);
    expect(piu('P', 'b1c3')).toBe(1);
    expect(piu('P', 'd2d4')).toBeUndefined();
    // g1f3 sta solo nella fascia 3: la frequenza dalla fascia 3 va bene, quella dalla 1 no.
    expect(controllaFasceTesti('', [frequenza(3)], piu).motivi).toEqual([]);
    expect(controllaFasceTesti('', [frequenza(1, 'g1f3')], piu).motivi.join(' ')).toMatch(/la più bassa degli alberi che hanno la mossa è 3/);
  });

  it('una frequenza dalla fascia 4 quando la mossa è nella fascia 1: scartata', () => {
    const r = controllaFasceTesti('', [frequenza(4, 'b1c3')], piuBassaDi(alberi));
    expect(r.motivi.join(' ')).toMatch(/la più bassa degli alberi che hanno la mossa è 1/);
  });

  it('frequenza senza albero che abbia la mossa: non verificabile, contata', () => {
    const r = controllaFasceTesti('', [frequenza(2, 'd2d4')], piuBassaDi(alberi));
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
