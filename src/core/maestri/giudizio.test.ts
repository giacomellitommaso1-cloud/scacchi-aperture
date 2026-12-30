// Una prova per ogni riga di SPEC_V2 6.6, con Bianco, Nero e matti. Valutazioni inventate solo per la logica.
import { describe, expect, it } from 'vitest';
import type { Evaluation, GuessQuestion, PvLine } from '../model/types';
import { giudicaIndovina, ricercheContraddittorie } from './giudizio';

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

describe('le due ricerche (`eval` e `played`)', () => {
  const pvs = linee(['e2e4', 50], ['d2d4', 45], ['g1f3', 10], ['c2c4', 0]);
  const con = (cp: number) => domanda(pvs, ev(linee(['e7e5', cp])));
  const contro = (d: GuessQuestion, partita = 'a2a3', fen = INIZIO) => ricercheContraddittorie({ fen, partita, domanda: d });
  it('`played` poco sopra l’ultima linea: la partita vale quanto l’ultima, senza righe capovolte', () => {
    expect(giudica(con(25), 'g1f3', 'a2a3')).toEqual({ risultato: 'equivalente' });
    expect(giudica(con(25), 'd2d4', 'a2a3')).toEqual({ risultato: 'equivalente', righe: { tua: { cp: 45 }, partita: { cp: 25 } } });
    expect(contro(con(30))).toBe(false);
  });
  it('contraddizione: nessun giudizio negativo e nessuna riga', () => {
    expect(contro(con(31))).toBe(true);
    expect(giudica(con(200), 'c2c4', 'a2a3')).toEqual({ risultato: 'senza-analisi' });
    expect(giudica(con(200), 'h2h3', 'a2a3')).toEqual({ risultato: 'senza-analisi' });
    expect(giudica(con(200), 'd2d4', 'a2a3')).toEqual({ risultato: 'equivalente' });
    expect(giudica(con(200), 'a2a3', 'a2a3')).toEqual({ risultato: 'giusta' });
  });
  it('contraddizione in partita vinta: resta equivalente chi è da 500 in su come la partita', () => {
    const d = domanda(linee(['e2e4', 600], ['d2d4', 510], ['g1f3', 480]), ev(linee(['e7e5', 560])));
    expect(giudica(d, 'd2d4', 'a2a3')).toEqual({ risultato: 'equivalente' });
    expect(giudica(d, 'g1f3', 'a2a3')).toEqual({ risultato: 'senza-analisi' });
  });
  it('vincitore Nero: stesso criterio con i punteggi del Bianco', () => {
    const nero = (cp: number) => domanda(linee(['e7e5', -50], ['c7c5', -10], ['e7e6', 0]), ev(linee(['d2d4', cp])));
    expect(contro(nero(-100), 'a7a6', NERO)).toBe(true);
    expect(contro(nero(40), 'a7a6', NERO)).toBe(false);
    expect(giudica(nero(-25), 'e7e6', 'a7a6', NERO)).toEqual({ risultato: 'equivalente' });
    expect(giudica(nero(40), 'c7c5', 'a7a6', NERO)).toEqual({ risultato: 'equivalente', righe: { tua: { cp: -10 }, partita: { cp: 40 } } });
    expect(giudica(nero(-100), 'c7c5', 'a7a6', NERO)).toEqual({ risultato: 'senza-analisi' });
  });
  it('mossa dentro `eval` (anche con tutte le mosse legali) o dati insufficienti: nessuna contraddizione', () => {
    // Re in a1: tre mosse legali, tutte in `eval`.
    const fen = '7k/8/8/8/8/8/8/K7 w - - 0 1';
    const tutte = domanda(linee(['a1a2', 0], ['a1b1', 0], ['a1b2', 0]));
    expect(contro(tutte, 'a1b2', fen)).toBe(false);
    expect(giudicaIndovina({ fen, uci: 'a1a2', partita: 'a1b2', domanda: tutte }).risultato).toBe('equivalente');
    expect(contro(domanda(pvs))).toBe(false);
    expect(contro(domanda(pvs, ev(linee(['e7e5', 900]), 10)))).toBe(false);
  });
});

describe('matto, promozione e arrocco', () => {
  it('promozione: conta il pezzo scelto; quella che dà matto è equivalente', () => {
    const fen = '8/P6k/8/8/8/8/8/K7 w - - 0 1';
    const d = domanda(linee(['a7a8q', 900], ['a1b2', 100], ['a7a8n', 0]));
    expect(giudicaIndovina({ fen, uci: 'a7a8q', partita: 'a7a8q', domanda: d }).risultato).toBe('giusta');
    expect(giudicaIndovina({ fen, uci: 'a7a8n', partita: 'a7a8q', domanda: d }).risultato).toBe('sbagliata');
    const matto = '6k1/P4ppp/8/8/8/8/8/K7 w - - 0 1';
    expect(giudicaIndovina({ fen: matto, uci: 'a7a8q', partita: 'a1b2', domanda: domanda([]) }).risultato).toBe('equivalente');
  });
  it('arrocco del vincitore Nero, in UCI standard', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 0 1';
    const d = domanda(linee(['e8g8', -40], ['e8c8', -30], ['a8b8', 80]));
    expect(giudicaIndovina({ fen, uci: 'e8g8', partita: 'e8g8', domanda: d }).risultato).toBe('giusta');
    expect(giudicaIndovina({ fen, uci: 'e8c8', partita: 'e8g8', domanda: d }).risultato).toBe('equivalente');
    expect(giudicaIndovina({ fen, uci: 'a8b8', partita: 'e8g8', domanda: d }).risultato).toBe('sbagliata');
  });
  it('matto immediato del Nero', () => {
    const fen = 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2';
    expect(giudicaIndovina({ fen, uci: 'd8h4', partita: 'b8c6', domanda: domanda([]) }).risultato).toBe('equivalente');
  });
});

describe('tra due matti a mio favore non c’è errore', () => {
  const lunghi = domanda([{ moves: ['e2e4'], mate: 3 }, { moves: ['d2d4'], mate: 5 }, { moves: ['g1f3'], mate: 9 }]);
  it('mossa calcolata con un matto più lungo: equivalente', () => {
    expect(giudica(lunghi, 'd2d4', 'e2e4').risultato).toBe('equivalente');
    expect(giudica(lunghi, 'g1f3', 'e2e4').risultato).toBe('equivalente');
  });
  it('mossa non calcolata con l’ultima linea ancora matto: senza analisi', () => {
    expect(giudica(lunghi, 'a2a3', 'e2e4').risultato).toBe('senza-analisi');
  });
  it('lo stesso con il Nero', () => {
    const d = domanda([{ moves: ['e7e5'], mate: -3 }, { moves: ['c7c5'], mate: -7 }]);
    expect(giudica(d, 'c7c5', 'e7e5', NERO).risultato).toBe('equivalente');
    expect(giudica(d, 'a7a6', 'e7e5', NERO).risultato).toBe('senza-analisi');
  });
});
