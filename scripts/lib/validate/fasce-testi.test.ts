// V6, fasce nei testi automatici (V2-020 a.3): la frase con percentuale dice la fascia, e le frequenze vengono dalla fascia
// della mossa spiegata (il giro: la più bassa degli alberi in cui la mossa è mia o dell'avversario).
import { describe, expect, it } from 'vitest';
import type { Fact } from '../../../src/core/model';
import { controllaFasceTesti, controllaFrequenzeScritte, fasciaScritta, frasiDi, giroDi } from './fasce-testi';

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

describe('testi scritti a mano: ogni affermazione sulla frequenza è vera', () => {
  /** e2e4 con `n` partite su 1000; le altre mosse in `altre`. Stesse statistiche in ogni fascia chiesta. */
  const posizione = (n: number, altre: number[] = []) => (): never => ({
    stats: { 1: { src: 'S', games: 1000, white: 0, draws: 0, black: 0, otherGames: 0, moves: [n, ...altre].map((games, i) => ({ uci: i === 0 ? 'e2e4' : `a2a${i + 2}`, games, white: 0, draws: 0, black: 0 })) } },
  }) as never;
  const esito = (frase: string, n: number, altre: number[] = [], top = false): number =>
    controllaFrequenzeScritte([frase], [{ type: 'frequenza', pos: 'P', level: 1, uci: 'e2e4', percent: n / 10, ...(top ? { top: true } : {}) } as Fact], 1, posizione(n, altre)).length;

  it.each([
    ['Arriva quasi sempre [[f:1]].', 900, 890],
    ['Succede in nove partite su dieci [[f:1]].', 850, 840],
    ['Più di quattro volte su cinque [[f:1]].', 810, 800],
    ['Più di una volta su due [[f:1]].', 510, 500],
    ['Si gioca poco meno di una volta su due [[f:1]].', 450, 510],
    ['Il Nero di solito la sceglie [[f:1]].', 510, 500],
    ['La si vede di rado [[f:1]].', 90, 100],
    ['Molti giocano questa [[f:1]].', 150, 140],
  ])('%s', (frase, vera, falsa) => {
    expect(esito(frase, vera)).toBe(0);
    expect(esito(frase, falsa)).toBeGreaterThan(0);
  });

  it('il posto: la più giocata, non la più giocata, tra le più comuni, soprattutto', () => {
    expect(esito('È la più frequente [[f:1]].', 300, [200], true)).toBe(0);
    expect(esito('È la più frequente [[f:1]].', 200, [300], true)).toBeGreaterThan(0);
    expect(esito('Non è la mossa che si gioca più spesso [[f:1]].', 200, [300])).toBe(0);
    expect(esito('Non è la mossa che si gioca più spesso [[f:1]].', 300, [200])).toBeGreaterThan(0);
    expect(esito('Tra le risposte più comuni c\'è questa [[f:1]].', 200, [300, 250])).toBe(0);
    expect(esito('Tra le risposte più comuni c\'è questa [[f:1]].', 100, [300, 250, 200])).toBeGreaterThan(0);
    expect(esito('Aspettati soprattutto questa [[f:1]].', 200, [300])).toBeGreaterThan(0);
  });

  it('frase neutra: basta che la mossa sia giocata', () => {
    expect(esito('Il Nero può rispondere così [[f:1]].', 1)).toBe(0);
    expect(esito('Il Nero può rispondere così [[f:1]].', 0)).toBeGreaterThan(0);
  });
});
