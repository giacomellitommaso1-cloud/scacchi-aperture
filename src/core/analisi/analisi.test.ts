import { describe, expect, it } from 'vitest';
import type { Evaluation } from '../model';
import { caloDi, cambioMatto, giudica, precisioneMossa, precisionePartita, probabilita, valoreDa } from './formule';
import type { Valore } from './formule';
import { rigioca, valutaPartita } from './partita';
import type { PosizioneAnalizzata } from './partita';

const cp = (x: number): Valore => ({ cp: x });
const matto = (vince: 'w' | 'b', n = 3): Valore => ({ matto: n, vince });
/** Centipedoni che danno esattamente la probabilità `p` (−1..1). */
const da = (p: number) => cp(Math.log((1 + p) / (1 - p)) / 0.00368208);

describe('probabilità e calo', () => {
  it('valori calcolati a mano', () => {
    expect(probabilita(cp(0))).toBe(0);
    // 2 / (1 + e^-0,368208) − 1 = 0,18205
    expect(probabilita(cp(100))).toBeCloseTo(0.18205, 4);
    expect(probabilita(cp(-100))).toBeCloseTo(-0.18205, 4);
    // 2 / (1 + e^-3,68208) − 1 = 0,95089
    expect(probabilita(cp(1000))).toBeCloseTo(0.95089, 4);
    expect(probabilita(cp(5000))).toBe(probabilita(cp(1000)));
    expect(probabilita(matto('w'))).toBe(probabilita(cp(1000)));
    expect(probabilita(matto('b', 0))).toBe(probabilita(cp(-1000)));
  });
  it('calo dal lato di chi muove, Bianco e Nero', () => {
    expect(caloDi(cp(100), cp(0), 'w')).toBeCloseTo(0.18205, 4);
    expect(caloDi(cp(100), cp(0), 'b')).toBeCloseTo(-0.18205, 4);
    expect(caloDi(cp(0), cp(100), 'b')).toBeCloseTo(0.18205, 4);
  });
  it('valore da una valutazione', () => {
    const e = (l: object) => ({ src: 's', depth: 20, multipv: 1, pvs: [{ moves: [], ...l }] }) as Evaluation;
    expect(valoreDa(e({ cp: -30 }))).toEqual({ cp: -30 });
    expect(valoreDa(e({ mate: -2 }))).toEqual({ matto: 2, vince: 'b' });
    expect(valoreDa(e({}))).toBeNull();
  });
});

describe('giudizi', () => {
  it.each([
    [0.04, 'ottima', 'buona'],
    [0.1, 'buona', 'imprecisione'],
    [0.2, 'imprecisione', 'errore'],
    [0.3, 'errore', 'errore-grave'],
  ] as const)('soglia %f: appena sotto e appena sopra, Bianco e Nero', (soglia, sotto, sopra) => {
    for (const [d, atteso] of [[soglia - 1e-6, sotto], [soglia + 1e-6, sopra]] as const) {
      expect(giudica({ prima: cp(0), dopo: da(-d), chi: 'w' })).toBe(atteso);
      expect(giudica({ prima: cp(0), dopo: da(d), chi: 'b' })).toBe(atteso);
    }
  });
  it('unica mossa e repertorio', () => {
    expect(giudica({ prima: cp(0), dopo: cp(-500), chi: 'w', unica: true })).toBe('unica');
    expect(giudica({ prima: cp(0), dopo: cp(0), chi: 'w', repertorio: true })).toBe('repertorio');
    expect(giudica({ prima: cp(0), dopo: cp(-500), chi: 'w', repertorio: true })).toBe('errore-grave');
  });
  it.each(['w', 'b'] as const)('tutti i casi del matto (%s)', (chi) => {
    const altro = chi === 'w' ? 'b' : 'w';
    const s = chi === 'w' ? 1 : -1;
    const g = (prima: Valore, dopo: Valore) => giudica({ prima, dopo, chi });
    // Matto concesso: conta quanto si stava già male.
    expect(g(cp(s * -1000), matto(altro))).toBe('imprecisione');
    expect(g(cp(s * -999), matto(altro))).toBe('errore');
    expect(g(cp(s * -701), matto(altro))).toBe('errore');
    expect(g(cp(s * -700), matto(altro))).toBe('errore-grave');
    expect(g(cp(0), matto(altro))).toBe('errore-grave');
    // Matto mancato: conta quanto si sta ancora bene.
    expect(g(matto(chi), cp(s * 1000))).toBe('imprecisione');
    expect(g(matto(chi), cp(s * 999))).toBe('errore');
    expect(g(matto(chi), cp(s * 701))).toBe('errore');
    expect(g(matto(chi), cp(s * 700))).toBe('errore-grave');
    expect(g(matto(chi), cp(0))).toBe('errore-grave');
    expect(g(matto(chi), matto(altro))).toBe('errore-grave');
    // Nessun errore: matto allungato, dato, subito comunque, evitato.
    expect(g(matto(chi, 2), matto(chi, 5))).toBe('ottima');
    expect(g(matto(chi, 1), matto(chi, 0))).toBe('ottima');
    expect(g(matto(altro, 4), matto(altro, 1))).toBe('ottima');
    expect(g(matto(altro, 4), cp(0))).toBe('ottima');
    expect(cambioMatto(cp(0), matto(altro), chi)).toBe('concesso');
    expect(cambioMatto(matto(chi), cp(0), chi)).toBe('mancato');
    expect(cambioMatto(cp(0), matto(chi), chi)).toBeNull();
  });
});

describe('precisione', () => {
  it('di una mossa', () => {
    expect(precisioneMossa(0)).toBe(100);
    expect(precisioneMossa(-0.5)).toBe(100);
    // d = 10 punti: 103,1668·e^-0,4354 − 3,1669 + 1 = 64,58
    expect(precisioneMossa(0.2)).toBeCloseTo(64.58, 1);
    expect(precisioneMossa(2)).toBe(0);
  });
  it('della partita: media tra media pesata e armonica', () => {
    // Posizioni ferme: tutti i pesi al minimo (0,5), quindi media pesata = media aritmetica.
    const fermi = [cp(0), cp(0), cp(0), cp(0), cp(0)];
    const r = precisionePartita(fermi, [100, 40, 50, 80]);
    expect(r.w).toBeCloseTo((75 + 2 / (1 / 100 + 1 / 50)) / 2, 6);
    expect(r.b).toBeCloseTo((60 + 2 / (1 / 40 + 1 / 80)) / 2, 6);
    expect(precisionePartita([cp(0), cp(0)], [90]).b).toBeNull();
  });
  it('le mosse in posizioni instabili pesano di più', () => {
    const r = precisionePartita([cp(0), cp(0), cp(0), cp(800), cp(-800)], [100, 100, 20, 100]);
    const semplice = (60 + 2 / (1 / 100 + 1 / 20)) / 2;
    expect(r.w!).toBeLessThan(semplice);
  });
});

const ev = (x: number, depth = 20, src = 'm'): Evaluation => ({ src, depth, multipv: 1, pvs: [{ moves: [], cp: x }] });
const pos = (vals: (number | null)[], pass: 0 | 1 | 2 = 1, depth = 14): PosizioneAnalizzata[] =>
  vals.flatMap((v, ply) => (v === null ? [] : [{ ply, pass, eval: ev(v, depth) }]));

describe('valutazione della partita', () => {
  const moves = ['e2e4', 'e7e5', 'g1f3'];
  it('sicurezza: da controllare, provvisorio, certo, possibile', () => {
    const base = pos([0, -400, -400, -530]);
    let m = valutaPartita({ moves, result: '*', positions: base }).mosse;
    expect(m.map((x) => [x.giudizio, x.sicurezza])).toEqual([
      ['errore-grave', 'da-controllare'],
      ['ottima', 'provvisorio'],
      ['imprecisione', 'possibile'],
    ]);
    m = valutaPartita({ moves, result: '*', positions: [...base, ...pos([0, -400], 2, 17)] }).mosse;
    expect(m[0]!.sicurezza).toBe('provvisorio');
    m = valutaPartita({ moves, result: '*', positions: [...base, ...pos([0, -400], 2, 18)] }).mosse;
    expect(m[0]!.sicurezza).toBe('certo');
  });
  it('non confronta mai i dati dell’app con il motore', () => {
    const positions = [...pos([500, 500], 0, 30), ...pos([null, 0, 0, 0])];
    // Mossa 0: i due dati pronti. Mossa 1: le due analisi del motore, non il dato pronto della posizione 1.
    const m = valutaPartita({ moves, result: '*', positions }).mosse;
    expect(m[0]!.fonte).toBe('dati');
    expect(m[0]!.calo).toBe(0);
    expect(m[1]).toMatchObject({ fonte: 'motore', calo: 0 });
    const senza = valutaPartita({ moves, result: '*', positions: [...pos([500, 500], 0, 30), ...pos([null, null, 0, 0])] }).mosse;
    expect(senza[1]!.giudizio).toBeNull(); // un dato pronto e un'analisi del motore non si confrontano
  });
  it('`src` diversi: mai «certo», e due motori diversi non si confrontano', () => {
    const una = (ply: number, x: number, pass: 0 | 1 | 2, src: string) => ({ ply, pass, eval: ev(x, 30, src) });
    const uno = { moves: ['e2e4'], result: '*' };
    const giudizio = (...positions: PosizioneAnalizzata[]) => valutaPartita({ ...uno, positions }).mosse[0]!;
    expect(giudizio(una(0, 0, 0, 'a'), una(1, -400, 0, 'a')).sicurezza).toBe('certo');
    // Due dati pronti di motori diversi non fanno una coppia: senza il motore non c'è giudizio.
    expect(giudizio(una(0, 0, 0, 'a'), una(1, -400, 0, 'b')).giudizio).toBeNull();
    const motore = giudizio(una(0, 0, 0, 'a'), una(1, -400, 0, 'b'), una(0, 0, 1, 'c'), una(1, -400, 1, 'c'));
    expect([motore.fonte, motore.prima!.src, motore.dopo!.src]).toEqual(['motore', 'c', 'c']);
    expect(giudizio(una(0, 0, 2, 'a'), una(1, -400, 2, 'b')).giudizio).toBeNull();
    // Se c'è anche un'analisi meno profonda dello stesso motore, si usa quella coppia.
    const m = giudizio(una(0, 0, 2, 'a'), una(1, -400, 2, 'b'), { ply: 1, pass: 1, eval: ev(-300, 14, 'a') });
    expect([m.prima!.src, m.dopo!.src, m.sicurezza]).toEqual(['a', 'a', 'da-controllare']);
  });
  it('precisione assente se manca una posizione', () => {
    expect(valutaPartita({ moves, result: '*', positions: pos([0, 0, 0, null]) }).precisione).toEqual({ w: null, b: null });
    expect(valutaPartita({ moves, result: '*', positions: pos([0, 0, 0, 0]) }).precisione).toEqual({ w: 100, b: 100 });
  });
  it('patta per ripetizione: l’ultima mossa non si giudica', () => {
    const rip = ['g1f3', 'g8f6', 'f3g1', 'f6g8', 'g1f3', 'g8f6', 'f3g1', 'f6g8'];
    const v = valutaPartita({ moves: rip, result: '1/2-1/2', positions: pos([0, 0, 0, 0, 0, 0, 0, 0, 900]) });
    expect(v.mosse[7]).toMatchObject({ giudizio: null, critica: false });
    expect(v.precisione).toEqual({ w: 100, b: 100 });
  });
  it('matto sulla scacchiera e unica mossa decisi da chess.js', () => {
    const scemo = ['f2f3', 'e7e5', 'g2g4', 'd8h4'];
    const r = rigioca(scemo);
    expect(r.terminali[4]).toEqual({ matto: 0, vince: 'b' });
    const m = valutaPartita({ moves: scemo, result: '0-1', positions: pos([0, 0, 0, -1000]) }).mosse;
    expect(m[3]).toMatchObject({ giudizio: 'ottima', calo: 0 });
    expect(rigioca(['e2e4', 'f7f6', 'd1h5', 'g7g6']).uniche[3]).toBe(true);
  });
});
