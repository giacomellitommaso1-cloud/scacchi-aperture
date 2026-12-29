import { describe, expect, it } from 'vitest';
import { FASCIA_UTENTE, controllaFasce, senzaFasce } from './fasce';
import type { Fact } from '../model';

const freq: Fact = { type: 'frequenza', pos: 'x', level: 2, uci: 'e2e4', percent: 10 };

describe('la fascia a parole', () => {
  it('deve essere quella del fatto della frase', () => {
    expect(controllaFasce('Tra giocatori da 1000 a 1399 si vede', [freq])).toEqual([]);
    expect(controllaFasce('Tra giocatori sotto i 1000 si vede', [freq])).toHaveLength(1);
    expect(controllaFasce('Tra giocatori da 1200 a 1599 si vede', [freq])).toHaveLength(1);
    expect(controllaFasce('Tra giocatori da 2200 in su si vede', [])).toHaveLength(1);
    expect(controllaFasce('i giocatori da 1800 a 2199 fanno', [], [4, 4])).toEqual([]);
    expect(controllaFasce('i giocatori da 1800 a 2199 fanno', [], [3])).toHaveLength(1);
  });
  it('toglie i numeri della fascia e riconosce le espressioni vietate', () => {
    expect(senzaFasce('i giocatori da 1000 a 1399 fanno il 5%')).toBe('i giocatori fanno il 5%');
    expect(FASCIA_UTENTE.test('Nella tua fascia')).toBe(true);
    expect(FASCIA_UTENTE.test('al tuo livello')).toBe(true);
    expect(FASCIA_UTENTE.test('quasi allo stesso livello')).toBe(false);
  });
});
