// Una prova per ogni riga di SPEC_V2 6.6, con Bianco, Nero e matti. Valutazioni inventate solo per la logica.
import { describe, expect, it } from 'vitest';
import type { Evaluation, GuessQuestion, PvLine } from '../model/types';
import { giudicaIndovina } from './giudizio';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const NERO = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
const ev = (pvs: PvLine[], depth = 20): Evaluation => ({ src: 'x', depth, multipv: 5, pvs });
const linee = (...v: [string, number][]): PvLine[] => v.map(([m, cp]) => ({ moves: [m], cp }));
const domanda = (pvs: PvLine[], played?: Evaluation): GuessQuestion => ({ ply: 0, eval: ev(pvs), ...(played ? { played } : {}) });
const giudica = (d: GuessQuestion, uci: string, partita: string, fen = INIZIO) => giudicaIndovina({ fen, uci, partita, domanda: d });

describe('giudizio di «Indovina la mossa»', () => {
  const d = domanda(linee(['e2e4', 50], ['d2d4', 45], ['g1f3', 20], ['c2c4', 0], ['b1c3', -10]));
  it('stessa mossa, quasi equivalente, peggiore', () => {
    expect(giudica(d, 'e2e4', 'e2e4')).toEqual({ risultato: 'giusta', righe: { tua: { cp: 50 }, partita: { cp: 50 } } });
    expect(giudica(d, 'g1f3', 'e2e4')).toEqual({ risultato: 'equivalente', righe: { tua: { cp: 20 }, partita: { cp: 50 } } });
    expect(giudica(d, 'c2c4', 'e2e4').risultato).toBe('sbagliata');
    // Soglia = la mossa della partita, se è più bassa di B − 30.
    expect(giudica(d, 'c2c4', 'c2c4').risultato).toBe('giusta');
    expect(giudica(d, 'g1f3', 'c2c4').risultato).toBe('equivalente');
  });
  it('partita nettamente vinta: basta restare almeno a 500, anche con il Nero', () => {
    const n = domanda(linee(['e7e5', -900], ['c7c5', -850], ['e7e6', -600], ['c7c6', -499]));
    expect(giudica(n, 'e7e6', 'c7c5', NERO).risultato).toBe('equivalente');
    expect(giudica(n, 'c7c6', 'c7c5', NERO).risultato).toBe('sbagliata');
    // Se la partita dava matto, non vale più.
    const matto = domanda([{ moves: ['e7e5'], mate: -3 }, ...linee(['e7e6', -900])]);
    expect(giudica(matto, 'e7e6', 'e7e5', NERO).risultato).toBe('sbagliata');
  });
  it('non calcolata: sbagliata solo se l’ultima linea è sotto la soglia, senza righe', () => {
    expect(giudica(d, 'a2a3', 'e2e4')).toEqual({ risultato: 'sbagliata' });
    const strette = domanda(linee(['e2e4', 50], ['d2d4', 45]));
    expect(giudica(strette, 'a2a3', 'e2e4')).toEqual({ risultato: 'senza-analisi' });
    // Ultima linea sotto la soglia ma ancora da 500 in su: la mossa potrebbe esserlo pure.
    const vinta = domanda(linee(['e2e4', 900], ['d2d4', 700]));
    expect(giudica(vinta, 'a2a3', 'e2e4').risultato).toBe('senza-analisi');
  });
  it('matto immediato: sempre equivalente, anche senza analisi', () => {
    const fen = 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4';
    expect(giudicaIndovina({ fen, uci: 'h5f7', partita: 'd2d3', domanda: domanda([]) }).risultato).toBe('equivalente');
  });
  it('mossa della partita fuori dalle linee: vale `played`, con il matto riportato a prima della mossa', () => {
    const pvs = linee(['e2e4', 50], ['d2d4', 45], ['g1f3', 20]);
    const fuori = domanda(pvs, ev(linee(['e7e5', 10])));
    expect(giudica(fuori, 'g1f3', 'a2a3')).toEqual({ risultato: 'equivalente', righe: { tua: { cp: 20 }, partita: { cp: 10 } } });
    // Dopo la mossa «matto in 2» = matto in 3 prima: la stessa distanza dell'altra linea, quindi non è peggiore.
    const mate = domanda([{ moves: ['e2e4'], mate: 2 }, { moves: ['d2d4'], mate: 3 }], ev([{ moves: ['e7e5'], mate: 2 }]));
    expect(giudica(mate, 'd2d4', 'a2a3')).toEqual({ risultato: 'equivalente', righe: { tua: { mate: 3 }, partita: { mate: 3 } } });
    const nero = domanda([{ moves: ['e7e5'], mate: -3 }], ev([{ moves: ['d2d4'], mate: -2 }]));
    expect(giudica(nero, 'e7e5', 'a7a6', NERO).righe).toEqual({ tua: { mate: -3 }, partita: { mate: -3 } });
  });
  it('dati assenti o poco profondi: senza analisi', () => {
    const pvs = linee(['e2e4', 50], ['d2d4', 45]);
    expect(giudica({ ply: 0, eval: ev(pvs, 12) }, 'd2d4', 'e2e4')).toEqual({ risultato: 'senza-analisi' });
    expect(giudica(domanda(pvs), 'd2d4', 'a2a3').risultato).toBe('senza-analisi');
    expect(giudica(domanda(pvs, ev(linee(['e7e5', 0]), 10)), 'd2d4', 'a2a3').risultato).toBe('senza-analisi');
  });
});
