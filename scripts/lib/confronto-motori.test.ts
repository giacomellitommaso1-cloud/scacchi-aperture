import { describe, expect, it } from 'vitest';
import type { Evaluation } from '../../src/core/model';
import { mediana, mulberry32, perditaMossa, scegliPosizioni, semeDaTesto, statisticheConfronto, trovaErrori } from './confronto-motori';
import type { Coppia, VoceFreq } from './confronto-motori';

const ev = (cp: number, depth = 20): Evaluation => ({ src: 's', depth, multipv: 1, pvs: [{ moves: ['e2e4'], cp }] });
const P_B = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
// Dopo 1.f3 (chiave calcolata da chess.js: nessuna casa en passant)
const F3 = 'rnbqkbnr/pppppppp/8/8/8/5P2/PPPPP1PP/RNBQKBNR b KQkq -';
const E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';

describe('perditaMossa', () => {
  it('guarda dal lato di chi ha mosso', () => {
    expect(perditaMossa(ev(30), ev(-40), 'w')).toBe(70);
    expect(perditaMossa(ev(-30), ev(40), 'b')).toBe(70);
    expect(perditaMossa(ev(30), ev(50), 'w')).toBe(-20);
  });
  it('senza valutazione dà undefined', () => {
    expect(perditaMossa(undefined, ev(0), 'w')).toBeUndefined();
    expect(perditaMossa(ev(0), undefined, 'b')).toBeUndefined();
  });
  it('conta il matto come valore enorme', () => {
    const matto: Evaluation = { src: 's', depth: 20, multipv: 1, pvs: [{ moves: ['a1a2'], mate: -3 }] };
    expect(perditaMossa(ev(20), matto, 'w')).toBeGreaterThan(90_000);
  });
});

describe('trovaErrori', () => {
  const voce = (mosse: [string, number][]): VoceFreq => {
    const tot = mosse.reduce((a, [, n]) => a + n, 0);
    return [tot, 0, 0, mosse.map(([u, n]) => [u, n, 0, 0] as [string, number, number, number])];
  };
  const evals = new Map<string, Evaluation>([[P_B, ev(30)], [F3, ev(-40)], [E4, ev(35)]]);
  const l2 = new Map<string, VoceFreq>([[P_B, voce([['e2e4', 80], ['f2f3', 20]])]]);

  it('trova la mossa che perde almeno 50 cp e non quella buona', () => {
    const r = trovaErrori(new Map([[2, l2]]), evals);
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ key: F3, padre: P_B, uci: 'f2f3', perdita: 70, lato: 'w', partite: 20, livelli: [2] });
    expect(r[0]!.quota).toBeCloseTo(0.2);
  });
  it('rispetta soglia e frequenza minima', () => {
    expect(trovaErrori(new Map([[2, l2]]), evals, 80)).toHaveLength(0);
    const rara = new Map<string, VoceFreq>([[P_B, voce([['e2e4', 9990], ['f2f3', 9]])]]);
    expect(trovaErrori(new Map([[2, rara]]), evals)).toHaveLength(0); // meno di 10 partite
    const unPercento = new Map<string, VoceFreq>([[P_B, voce([['e2e4', 5000], ['f2f3', 20]])]]);
    expect(trovaErrori(new Map([[2, unPercento]]), evals)).toHaveLength(0); // meno dell'1%
  });
  it('ignora le posizioni senza valutazione e unisce i livelli', () => {
    expect(trovaErrori(new Map([[2, l2]]), new Map([[P_B, ev(30)]]))).toHaveLength(0);
    expect(trovaErrori(new Map([[2, l2]]), new Map([[F3, ev(-40)]]))).toHaveLength(0);
    const r = trovaErrori(new Map([[2, l2], [3, l2]]), evals);
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ livelli: [2, 3], partite: 40 });
  });
  it('è deterministica', () => {
    expect(trovaErrori(new Map([[3, l2], [2, l2]]), evals)).toEqual(trovaErrori(new Map([[2, l2], [3, l2]]), evals));
  });
});

describe('scegliPosizioni', () => {
  const tutte = Array.from({ length: 200 }, (_, i) => ({ key: `k${String(i).padStart(3, '0')}` }));
  it('stessa scelta con stesso seme e qualunque ordine di ingresso', () => {
    const a = scegliPosizioni(tutte, 50, 'seme');
    const b = scegliPosizioni([...tutte].reverse(), 50, 'seme');
    expect(a).toEqual(b);
    expect(a).toHaveLength(50);
    expect(new Set(a.map((x) => x.key)).size).toBe(50);
  });
  it('restituisce l\'ordine di chiave e cambia con un altro seme', () => {
    const a = scegliPosizioni(tutte, 50, 'seme');
    expect(a.map((x) => x.key)).toEqual([...a.map((x) => x.key)].sort());
    expect(scegliPosizioni(tutte, 50, 'altro')).not.toEqual(a);
  });
  it('con meno candidati del richiesto li prende tutti', () => {
    expect(scegliPosizioni(tutte.slice(0, 7), 500)).toHaveLength(7);
    expect(scegliPosizioni([], 500)).toEqual([]);
  });
  it('generatore e seme sono stabili', () => {
    const r = mulberry32(semeDaTesto('V1-064'));
    const x = [r(), r(), r()];
    const r2 = mulberry32(semeDaTesto('V1-064'));
    expect([r2(), r2(), r2()]).toEqual(x);
    expect(x.every((v) => v >= 0 && v < 1)).toBe(true);
  });
});

describe('statisticheConfronto', () => {
  const e = (mossa: string, punteggio: number, depth = 18) => ({ mossa, punteggio, depth });
  const coppie: Coppia[] = [
    { key: 'a', leggero: e('e2e4', 30), completo: e('e2e4', 40), leggeroMs: 1000 }, // diff -10
    { key: 'b', leggero: e('d2d4', 100), completo: e('c2c4', 20), leggeroMs: 2000 }, // diff 80, mossa diversa
    { key: 'c', leggero: e('g1f3', 10), completo: e('g1f3', -30), leggeroMs: 3000 }, // diff 40, segno opposto
    { key: 'd', leggero: null, completo: e('a2a3', 0), leggeroMs: 5000 },
    { key: 'e', leggero: e('h2h3', 100_000 - 300), completo: e('h2h3', 400), leggeroMs: 1000 }, // matto: fuori dalle differenze
  ];
  const s = statisticheConfronto(coppie);
  it('conta le mosse uguali solo dove ci sono entrambi', () => {
    expect(s).toMatchObject({ posizioni: 5, conEntrambi: 4, leggeroNonDisponibile: 1, completoNonDisponibile: 0, stessaMossa: 3, quotaStessaMossa: 0.75 });
  });
  it('calcola le differenze di valutazione', () => {
    expect(s.valutazione.confrontate).toBe(3);
    expect(s.valutazione.conMatto).toBe(1);
    expect(s.valutazione.differenzaMediaCp).toBe(36.67);
    expect(s.valutazione.differenzaAssolutaMediaCp).toBe(43.33);
    expect(s.valutazione.differenzaAssolutaMedianaCp).toBe(40);
    expect(s.valutazione.oltreSoglia).toBe(1);
    expect(s.valutazione.quotaOltreSoglia).toBeCloseTo(0.3333, 4);
    expect(s.valutazione.segnoOppostoN).toBe(1);
    expect(s.valutazione.quotaSegnoOpposto).toBe(0.25);
  });
  it('media i tempi del motore leggero', () => {
    expect(s.tempoLeggeroMs).toMatchObject({ medio: 2400, mediana: 2000, max: 5000, misurate: 5 });
  });
  it('la mediana con n pari è la media dei due centrali', () => {
    expect(mediana([4, 1, 3, 2])).toBe(2.5);
    expect(mediana([5, 1, 3])).toBe(3);
  });
  it('segno opposto: un punteggio 0 non conta', () => {
    const v = statisticheConfronto([
      { key: 'z1', leggero: e('e2e4', 0), completo: e('e2e4', -40) },
      { key: 'z2', leggero: e('e2e4', 30), completo: e('e2e4', 0) },
      { key: 'z3', leggero: e('e2e4', 0), completo: e('e2e4', 0) },
      { key: 'z4', leggero: e('e2e4', 20), completo: e('e2e4', -20) },
    ]);
    expect(v.valutazione.segnoOppostoN).toBe(1);
    expect(v.valutazione.quotaSegnoOpposto).toBe(0.25);
    expect(v.valutazione.differenzaAssolutaMedianaCp).toBe(35); // 40, 30, 0, 40 -> centrali 30 e 40
  });
  it('senza dati non inventa numeri', () => {
    const v = statisticheConfronto([]);
    expect(v.quotaStessaMossa).toBeNull();
    expect(v.valutazione.differenzaMediaCp).toBeNull();
    expect(mediana([])).toBeNull();
  });
});
