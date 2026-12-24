// DATI DI PROVA SINTETICI: frequenze e valutazioni inventate solo per verificare le regole (non sono dati scacchistici
// reali). Le posizioni si ottengono giocando mosse legali con chess.js; le linee dei motori di prova sono legali.
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import type { Evaluation } from '../model/types';
import { oppMoveUsefulness, oppRulesForLevel, opponentErrorKind, opponentLoss, selectOpponentMoves } from './opponent';
import type { AfterData, OpponentInput, PositionStats } from './opponent';

const gioca = (...mosse: string[]): string => {
  const g = new Chess();
  for (const m of mosse) g.move(m);
  return g.fen();
};
const ev = (depth: number, ...pvs: Evaluation['pvs']): Evaluation => ({ src: 'S-prova', depth, multipv: pvs.length, pvs });
const stats = (games: number, ...moves: [string, number][]): PositionStats => ({ games, moves: moves.map(([uci, g]) => ({ uci, games: g })) });

// P: dopo 1.e4 e5 2.Nf3, tocca al Nero (l'avversario); io sono il Bianco. Punteggi dal punto di vista del Bianco.
const P = gioca('e4', 'e5', 'Nf3');
const R3 = oppRulesForLevel(3);
const evP = ev(
  20,
  { moves: ['b8c6'], cp: 30 }, // migliore del Nero
  { moves: ['g8f6'], cp: 40 }, // perdita 10
  { moves: ['d7d6'], cp: 70 }, // perdita 40: solida
  { moves: ['f7f6'], cp: 130 }, // perdita 100: errore
);
const uso = (uci: string, evalP: Evaluation | undefined, after: AfterData | undefined, rules = R3) =>
  oppMoveUsefulness({ fen: P, myColor: 'w', uci, evalP, after, rules });

describe('regole per livello', () => {
  it('prendono i valori da params.ts', () => {
    expect(oppRulesForLevel(1)).toMatchObject({ freqMin: 0.1, coverageMin: 0.04, minGamesPosition: 50, minGamesMove: 20, soundLossCp: 50, errorMinAdvantageCp: 50, trapLossCp: 150, mainLineMinMoves: 10, maxMoves: 20 });
    expect(oppRulesForLevel(5)).toMatchObject({ freqMin: 0.03, coverageMin: 0.0025 });
  });
  it('la linea principale si estende fino a min(10, maxMoves)', () => {
    expect(oppRulesForLevel(2, 6).mainLineMinMoves).toBe(6);
    expect(oppRulesForLevel(2, 15).mainLineMinMoves).toBe(10);
  });
});

describe('perdita di una mossa dell\'avversario', () => {
  it('usa la linea della MultiPV di P se c\'è', () => {
    expect(opponentLoss(evP, undefined, 'd7d6', 'w')).toBe(40);
    expect(opponentLoss(evP, undefined, 'b8c6', 'w')).toBe(0);
  });
  it('altrimenti la valutazione di P+m', () => {
    const after = ev(20, { moves: ['f3h4'], cp: 800 });
    expect(opponentLoss(evP, after, 'd8h4', 'w')).toBe(770); // per il Nero: migliore -30, dopo la mossa -800
  });
  it('la linea di P ha la precedenza sulla valutazione di P+m', () => {
    const after = ev(20, { moves: ['d2d4'], cp: 500 });
    expect(opponentLoss(evP, after, 'd7d6', 'w')).toBe(40);
  });
  it('mai negativa; senza dati: undefined', () => {
    expect(opponentLoss(evP, ev(25, { moves: ['d2d4'], cp: -200 }), 'a7a6', 'w')).toBe(0);
    expect(opponentLoss(undefined, undefined, 'a7a6', 'w')).toBeUndefined();
    expect(opponentLoss(evP, undefined, 'a7a6', 'w')).toBeUndefined();
    expect(opponentLoss(evP, ev(10, { moves: ['d2d4'], cp: 0 }), 'a7a6', 'w')).toBeUndefined(); // profondità < 18
    expect(opponentLoss(ev(17, { moves: ['b8c6'], cp: 0 }), undefined, 'b8c6', 'w')).toBeUndefined();
  });
  it('per l\'avversario Bianco il segno è quello giusto', () => {
    const start = ev(20, { moves: ['e2e4'], cp: 30 }, { moves: ['f2f3'], cp: -100 });
    expect(opponentLoss(start, undefined, 'f2f3', 'b')).toBe(130);
  });
});

describe('opponentErrorKind: errore, non errore o non determinabile', () => {
  it('la soglia è soundLossCp: 50 esatto non è errore, 51 sì', () => {
    const e = (cp: number) => ev(20, { moves: ['b8c6'], cp: 30 }, { moves: ['f7f6'], cp: 30 + cp });
    expect(opponentErrorKind(e(50), undefined, 'f7f6', 'w')).toBe('no');
    expect(opponentErrorKind(e(51), undefined, 'f7f6', 'w')).toBe('si');
    expect(opponentErrorKind(e(51), undefined, 'f7f6', 'w', 60)).toBe('no');
  });
  it('senza dati (nessuna valutazione, poco profonda, mossa assente) il risultato è non-determinabile', () => {
    expect(opponentErrorKind(undefined, undefined, 'f7f6', 'w')).toBe('non-determinabile');
    expect(opponentErrorKind(evP, undefined, 'a7a6', 'w')).toBe('non-determinabile');
    expect(opponentErrorKind(ev(17, { moves: ['b8c6'], cp: 0 }), undefined, 'b8c6', 'w')).toBe('non-determinabile');
  });
  it('usa la valutazione di P+m se la mossa non è nella MultiPV di P', () => {
    expect(opponentErrorKind(evP, ev(20, { moves: ['f3h4'], cp: 800 }), 'd8h4', 'w')).toBe('si');
  });
});

describe('condizione 2: solida o errore utile', () => {
  it('perdita <= 50 è solida (50 esatto), > 50 è errore', () => {
    const e50 = ev(20, { moves: ['b8c6'], cp: 0 }, { moves: ['d7d6'], cp: 50 });
    expect(uso('d7d6', e50, undefined)).toMatchObject({ status: 'si', cls: 'solida', lossCp: 50, why: [] });
    const e51 = ev(20, { moves: ['b8c6'], cp: 0 }, { moves: ['d7d6'], cp: 51 });
    expect(uso('d7d6', e51, { eval: ev(20, { moves: ['d2d4'], cp: 0 }) })).toMatchObject({ status: 'no', lossCp: 51 });
  });
  it('vantaggio: dopo la mia risposta migliore almeno 50 cp (Q4); 49 non basta', () => {
    expect(uso('f7f6', evP, { eval: ev(20, { moves: ['d2d4'], cp: 50 }) })).toEqual({ status: 'si', cls: 'errore-utile', lossCp: 100, why: ['vantaggio'] });
    expect(uso('f7f6', evP, { eval: ev(20, { moves: ['d2d4'], cp: 49 }) })).toMatchObject({ status: 'no' });
  });
  it('vantaggio: contano anche matti a mio favore, non quelli contro di me', () => {
    expect(uso('f7f6', evP, { eval: ev(20, { moves: ['d2d4'], mate: 4 }) })).toMatchObject({ status: 'si', why: expect.arrayContaining(['vantaggio']) });
    expect(uso('f7f6', evP, { eval: ev(20, { moves: ['d2d4'], mate: -4 }) })).toMatchObject({ status: 'no' });
  });
  // Io già in svantaggio: l'errore dell'avversario non mi dà 0,5 pedoni e restano solo tattica e trappola.
  const evSvantaggio = ev(20, { moves: ['d7d6'], cp: -100 }, { moves: ['b8c6'], cp: -20 }); // perdita di Nc6: 80
  it('errore senza vantaggio, tattica o trappola: non utile', () => {
    expect(uso('b8c6', evSvantaggio, { eval: ev(20, { moves: ['d2d4'], cp: -20 }) })).toEqual({ status: 'no', lossCp: 80 });
  });
  it('tattica per materiale: guadagno >= 2 punti entro 6 semimosse della linea migliore', () => {
    const after: AfterData = { eval: ev(20, { moves: ['f3h4'], cp: 800 }) };
    const u = uso('d8h4', evP, after);
    expect(u).toMatchObject({ status: 'si', cls: 'errore-utile' });
    expect((u as { why: string[] }).why).toEqual(['vantaggio', 'tattica']);
  });
  it('tattica: soglia di punti e finestra di semimosse', () => {
    const after: AfterData = { eval: ev(20, { moves: ['d2d3', 'b8c6', 'f3h4'], cp: -20 }) };
    const base = ev(20, { moves: ['d7d6'], cp: -100 }, { moves: ['d8h4'], cp: -20 });
    const w = (r: Partial<typeof R3>) => (uso('d8h4', base, after, { ...R3, ...r }) as { why?: string[] }).why;
    expect(w({ tacticPlies: 6 })).toEqual(['tattica']);
    expect(w({ tacticPlies: 3 })).toEqual(['tattica']);
    expect(w({ tacticPlies: 2 })).toBeUndefined(); // la presa è alla terza semimossa
    expect(w({ tacticPoints: 9 })).toEqual(['tattica']);
    expect(w({ tacticPoints: 10 })).toBeUndefined();
  });
  it('tattica per matto: il matto in 5 conta, in 6 no (il vantaggio resta)', () => {
    const pm = gioca('e4', 'e5', 'Qh5', 'Nc6', 'Bc4');
    const base = ev(20, { moves: ['d7d6'], cp: -300 }, { moves: ['g8f6'], cp: 600 }); // Nf6?? perde 900
    const why = (mate: number) => {
      const u = oppMoveUsefulness({ fen: pm, myColor: 'w', uci: 'g8f6', evalP: base, after: { eval: ev(20, { moves: ['h5f7'], mate }) }, rules: R3 });
      return u.status === 'si' && u.cls === 'errore-utile' ? u.why : u;
    };
    expect(why(5)).toEqual(['vantaggio', 'tattica']);
    expect(why(6)).toEqual(['vantaggio']);
    expect(why(1)).toEqual(['vantaggio', 'tattica']);
  });
  it('trappola: la mossa più giocata in P+m non è la migliore e perde >= 150 cp (150 esatto sì, 149 no)', () => {
    const mk = (cp: number, mostPlayedUci = 'd2d3') =>
      uso('b8c6', evSvantaggio, { mostPlayedUci, eval: ev(20, { moves: ['d2d4'], cp: -20 }, { moves: ['d2d3'], cp }) });
    expect(mk(-170)).toEqual({ status: 'si', cls: 'errore-utile', lossCp: 80, why: ['trappola'] });
    expect(mk(-169)).toMatchObject({ status: 'no' });
    expect(mk(-500, 'd2d4')).toMatchObject({ status: 'no' }); // la più giocata è la migliore
  });
  it('trappola: se la perdita della mossa più giocata non è nei dati non si afferma nulla', () => {
    expect(uso('b8c6', evSvantaggio, { mostPlayedUci: 'g1f3', eval: ev(20, { moves: ['d2d4'], cp: -20 }) })).toMatchObject({ status: 'no' });
    expect(uso('b8c6', evSvantaggio, { eval: ev(20, { moves: ['d2d4'], cp: -20 }, { moves: ['d2d3'], cp: -900 }) })).toMatchObject({ status: 'no' });
  });
  it('un errore può avere più motivi insieme (anche tattica e trappola, Q4)', () => {
    const after: AfterData = { mostPlayedUci: 'h2h3', eval: ev(20, { moves: ['f3h4'], cp: 800 }, { moves: ['h2h3'], cp: 0 }) };
    const u = oppMoveUsefulness({ fen: P, myColor: 'w', uci: 'd8h4', evalP: evP, after, rules: R3 });
    expect(u).toMatchObject({ status: 'si', why: ['vantaggio', 'tattica', 'trappola'] });
  });
  it('per il Nero (io) i segni sono invertiti', () => {
    const start = new Chess().fen();
    const e = ev(20, { moves: ['e2e4'], cp: 30 }, { moves: ['f2f3'], cp: -100 });
    const u = oppMoveUsefulness({ fen: start, myColor: 'b', uci: 'f2f3', evalP: e, after: { eval: ev(20, { moves: ['e7e5'], cp: -130 }) }, rules: R3 });
    expect(u).toMatchObject({ status: 'si', cls: 'errore-utile', lossCp: 130, why: ['vantaggio'] });
  });
  describe('tattica quando io gioco col Nero', () => {
    // P: 1.e4 e5 2.Bc4 Nf6, tocca al Bianco (l'avversario). Punteggi dal punto di vista del Bianco.
    const PN = gioca('e4', 'e5', 'Bc4', 'Nf6');
    const evPN = ev(20, { moves: ['b1c3'], cp: 30 }, { moves: ['c4f7'], cp: -40 }); // Bxf7+ perde 70 cp: errore
    const unoN = (uci: string, e: Evaluation, after: Evaluation, fen = PN) =>
      oppMoveUsefulness({ fen, myColor: 'b', uci, evalP: e, after: { eval: after }, rules: R3 });
    it('materiale: dopo Bxf7+ Kxf7 il Nero guadagna 3 punti entro 6 semimosse (solo tattica, vantaggio < 50 cp)', () => {
      const u = unoN('c4f7', evPN, ev(20, { moves: ['e8f7'], cp: -40 }));
      expect(u).toEqual({ status: 'si', cls: 'errore-utile', lossCp: 70, why: ['tattica'] });
    });
    it('materiale: la soglia di punti e la finestra valgono anche per il Nero', () => {
      const after = ev(20, { moves: ['e8f7'], cp: -40 });
      const w = (r: Partial<typeof R3>) => {
        const u = oppMoveUsefulness({ fen: PN, myColor: 'b', uci: 'c4f7', evalP: evPN, after: { eval: after }, rules: { ...R3, ...r } });
        return u.status === 'si' && u.cls === 'errore-utile' ? u.why : u.status;
      };
      expect(w({ tacticPoints: 3 })).toEqual(['tattica']);
      expect(w({ tacticPoints: 4 })).toBe('no');
      expect(w({ tacticPlies: 1 })).toEqual(['tattica']); // la presa dell'alfiere è la prima semimossa della linea
      expect(w({ tacticPlies: 0 })).toBe('no');
    });
    it('matto a favore del Nero (mate negativo): in 5 conta, in 6 no; il vantaggio resta', () => {
      const P2 = gioca('f3', 'e5'); // tocca al Bianco
      const e2 = ev(20, { moves: ['e2e4'], cp: 20 }, { moves: ['g2g4'], cp: -150 });
      const why = (mate: number) => {
        const u = unoN('g2g4', e2, ev(20, { moves: ['d8h4'], mate }), P2);
        return u.status === 'si' && u.cls === 'errore-utile' ? u.why : u;
      };
      expect(why(-1)).toEqual(['vantaggio', 'tattica']);
      expect(why(-5)).toEqual(['vantaggio', 'tattica']);
      expect(why(-6)).toEqual(['vantaggio']);
    });
    it('un matto a favore del Bianco (mate positivo) non è né vantaggio né tattica per il Nero', () => {
      const P2 = gioca('f3', 'e5');
      const e2 = ev(20, { moves: ['e2e4'], cp: 20 }, { moves: ['g2g4'], cp: -150 });
      expect(unoN('g2g4', e2, ev(20, { moves: ['d8h4'], mate: 3 }), P2)).toEqual({ status: 'no', lossCp: 170 });
    });
  });
  it('dati mancanti: decisione "mancante", mai un valore inventato', () => {
    expect(uso('d7d6', undefined, undefined)).toEqual({ status: 'mancante', why: 'valutazione-posizione' });
    expect(uso('a7a6', evP, undefined)).toEqual({ status: 'mancante', why: 'valutazione-posizione' }); // né linea né P+m
    expect(uso('f7f6', evP, undefined)).toEqual({ status: 'mancante', why: 'valutazione-dopo-mossa' });
    expect(uso('f7f6', evP, { eval: ev(12, { moves: ['d2d4'], cp: 500 }) })).toEqual({ status: 'mancante', why: 'valutazione-dopo-mossa' });
    expect(uso('d7d6', { ...evP, depth: 10 }, undefined)).toMatchObject({ status: 'mancante' });
  });
  it('la solida non ha bisogno della valutazione di P+m', () => {
    expect(uso('d7d6', evP, undefined)).toMatchObject({ status: 'si', cls: 'solida' });
  });
});

// Posizione con 1000 partite: tre mosse frequenti, una abbastanza frequente per errore, una rara, una con pochi dati.
const stBase = stats(1000, ['b8c6', 500], ['g8f6', 300], ['d7d6', 100], ['f7f6', 60], ['d8h4', 25], ['a7a6', 15]);
const afterBase: Record<string, AfterData> = {
  f7f6: { eval: ev(20, { moves: ['d2d4'], cp: 130 }) },
  d8h4: { eval: ev(20, { moves: ['f3h4'], cp: 800 }) },
};
const inp = (o: Partial<OpponentInput> = {}): OpponentInput => ({
  fen: P, myColor: 'w', reach: 1, stats: stBase, evalP: evP, after: afterBase, onMainLine: false, myMovesPlayed: 1, rules: R3, ...o,
});

describe('inclusione, esclusioni e linea principale (SPEC 3.6.2)', () => {
  it('entrano frequenti (solide) e errori utili; le altre restano registrate con il motivo', () => {
    const s = selectOpponentMoves(inp());
    expect(s.included.map((m) => [m.uci, m.cls, m.why])).toEqual([
      ['b8c6', 'solida', undefined],
      ['g8f6', 'solida', undefined],
      ['d7d6', 'solida', undefined],
      ['f7f6', 'errore-utile', ['vantaggio']],
    ]);
    expect(s.included[0]).toMatchObject({ freq: 0.5, games: 500 });
    expect(s.excluded).toEqual([
      { uci: 'd8h4', freq: 0.025, reason: 'rara' },
      { uci: 'a7a6', freq: 0.015, reason: 'campione-piccolo' },
    ]);
    expect(s.leaf).toBeUndefined();
    expect(s.mainUci).toBeUndefined(); // P non è sulla linea principale
  });
  it('condizione 1: 20 partite bastano per la mossa, 19 no', () => {
    const s = selectOpponentMoves(inp({ stats: stats(1000, ['b8c6', 500], ['g8f6', 20], ['d7d6', 19]), rules: { ...R3, freqMin: 0.01 } }));
    expect(s.included.map((m) => m.uci)).toEqual(['b8c6', 'g8f6']);
    expect(s.excluded).toEqual([{ uci: 'd7d6', freq: 0.019, reason: 'campione-piccolo' }]);
  });
  it('condizione 1: nella posizione 50 partite bastano, 49 no (dati-insufficienti)', () => {
    const ok = selectOpponentMoves(inp({ stats: stats(50, ['b8c6', 40], ['g8f6', 10]) }));
    expect(ok.included.map((m) => m.uci)).toEqual(['b8c6']);
    const no = selectOpponentMoves(inp({ stats: stats(49, ['b8c6', 40]) }));
    expect(no.included).toEqual([]);
    expect(no.excluded).toEqual([{ uci: 'b8c6', freq: 40 / 49, reason: 'campione-piccolo' }]);
    expect(no.leaf).toBe('dati-insufficienti');
  });
  it('senza statistiche: foglia dati-insufficienti', () => {
    expect(selectOpponentMoves(inp({ stats: undefined }))).toEqual({ included: [], excluded: [], missing: [], leaf: 'dati-insufficienti' });
  });
  it('condizione 3: frequenza minima inclusiva (5% sì, 4,9% no)', () => {
    const s = selectOpponentMoves(inp({ stats: stats(1000, ['b8c6', 500], ['g8f6', 50], ['d7d6', 49]) }));
    expect(s.included.map((m) => m.uci)).toEqual(['b8c6', 'g8f6']);
    expect(s.excluded).toEqual([{ uci: 'd7d6', freq: 0.049, reason: 'rara' }]);
  });
  it('condizione 3: la copertura reach·f >= τ (1% al livello 3) è inclusiva', () => {
    const st = stats(1000, ['b8c6', 500], ['g8f6', 100]);
    const r = { ...R3, freqMin: 0.05 };
    expect(selectOpponentMoves(inp({ stats: st, rules: r, reach: 0.1 })).included.map((m) => m.uci)).toEqual(['b8c6', 'g8f6']); // 0,1·0,1 = 0,01
    const s = selectOpponentMoves(inp({ stats: st, rules: r, reach: 0.099 }));
    expect(s.included.map((m) => m.uci)).toEqual(['b8c6']);
    expect(s.excluded).toEqual([{ uci: 'g8f6', freq: 0.1, reason: 'rara' }]);
  });
  it('condizione 3: confine esatto in virgola mobile (1/3 · 0,03 vale 0,01 ma in decimali viene 0,009999999999999998)', () => {
    expect((1 / 3) * 0.03).toBeLessThan(0.01); // il caso che prima sbagliava
    const st = stats(1000, ['b8c6', 500], ['g8f6', 30]);
    const r = { ...R3, freqMin: 0.03 };
    expect(selectOpponentMoves(inp({ stats: st, rules: r, reach: 1 / 3 })).included.map((m) => m.uci)).toEqual(['b8c6', 'g8f6']);
    // appena sotto il confine (differenza reale molto più grande della tolleranza) resta fuori
    const s = selectOpponentMoves(inp({ stats: st, rules: r, reach: 0.333 }));
    expect(s.included.map((m) => m.uci)).toEqual(['b8c6']);
    expect(s.excluded).toEqual([{ uci: 'g8f6', freq: 0.03, reason: 'rara' }]);
  });
  it('condizione 3: 0,1 · 0,1 contro 0,01 è incluso', () => {
    const st = stats(1000, ['b8c6', 500], ['g8f6', 100]);
    expect(selectOpponentMoves(inp({ stats: st, rules: { ...R3, freqMin: 0.05 }, reach: 0.1 })).included.map((m) => m.uci)).toEqual(['b8c6', 'g8f6']);
  });
  it('i livelli cambiano la frequenza minima (livello 1: 10%)', () => {
    const s = selectOpponentMoves(inp({ rules: oppRulesForLevel(1) }));
    expect(s.included.map((m) => m.uci)).toEqual(['b8c6', 'g8f6', 'd7d6']);
    expect(s.excluded.map((m) => [m.uci, m.reason])).toEqual([['f7f6', 'rara'], ['d8h4', 'rara'], ['a7a6', 'campione-piccolo']]);
  });
  it('condizione 2: un errore frequente ma non utile è escluso come non-utile', () => {
    const e = ev(20, { moves: ['d7d6'], cp: -100 }, { moves: ['b8c6'], cp: -20 });
    const s = selectOpponentMoves(inp({
      stats: stats(1000, ['b8c6', 600], ['d7d6', 300]), evalP: e, after: { b8c6: { eval: ev(20, { moves: ['d2d4'], cp: -20 }) } },
    }));
    expect(s.included.map((m) => m.uci)).toEqual(['d7d6']);
    expect(s.excluded).toEqual([{ uci: 'b8c6', freq: 0.6, reason: 'non-utile' }]);
  });
  it('ordine dei motivi: campione-piccolo prima di rara, rara prima di non-utile', () => {
    const e = ev(20, { moves: ['d7d6'], cp: -100 }, { moves: ['b8c6'], cp: -20 });
    const s = selectOpponentMoves(inp({
      stats: stats(1000, ['d7d6', 600], ['b8c6', 30], ['g8f6', 5]), evalP: e, after: { b8c6: { eval: ev(20, { moves: ['d2d4'], cp: -20 }) } },
    }));
    expect(s.excluded).toEqual([{ uci: 'b8c6', freq: 0.03, reason: 'rara' }, { uci: 'g8f6', freq: 0.005, reason: 'campione-piccolo' }]);
  });
  it('mosse con lo stesso numero di partite: ordine alfabetico UCI', () => {
    const s = selectOpponentMoves(inp({ stats: stats(1000, ['g8f6', 200], ['d7d6', 200], ['b8c6', 200]) }));
    expect(s.included.map((m) => m.uci)).toEqual(['b8c6', 'd7d6', 'g8f6']);
  });

  describe('linea principale (punto 4)', () => {
    const stMain = stats(1000, ['b8c6', 30], ['d7d6', 25]); // 3% e 2,5%: sotto f_min del livello 3
    it('la mossa principale è la più giocata tra quelle che soddisfano 1 e 2', () => {
      const s = selectOpponentMoves(inp({ onMainLine: true }));
      expect(s.mainUci).toBe('b8c6');
      expect(s.included.find((m) => m.uci === 'b8c6')!.ext).toBeUndefined();
    });
    it('a parità di partite vince la prima in ordine alfabetico UCI', () => {
      const s = selectOpponentMoves(inp({ onMainLine: true, stats: stats(1000, ['g8f6', 300], ['d7d6', 300]) }));
      expect(s.mainUci).toBe('d7d6');
    });
    it('la principale salta le mosse che non sono utili anche se più giocate', () => {
      const e = ev(20, { moves: ['d7d6'], cp: -100 }, { moves: ['b8c6'], cp: -20 });
      const s = selectOpponentMoves(inp({
        onMainLine: true, evalP: e, stats: stats(1000, ['b8c6', 600], ['d7d6', 300]),
        after: { b8c6: { eval: ev(20, { moves: ['d2d4'], cp: -20 }) } },
      }));
      expect(s.mainUci).toBe('d7d6');
    });
    it('estensione: entra anche sotto la copertura se la mia prossima mossa è <= 10, con ext', () => {
      const s = selectOpponentMoves(inp({ onMainLine: true, stats: stMain, myMovesPlayed: 9 }));
      expect(s.included).toEqual([{ uci: 'b8c6', freq: 0.03, games: 30, cls: 'solida', ext: true }]);
      expect(s.mainUci).toBe('b8c6');
      expect(s.excluded).toEqual([{ uci: 'd7d6', freq: 0.025, reason: 'rara' }]); // le diramazioni restano governate dalla copertura
      expect(s.leaf).toBeUndefined();
    });
    it('oltre la mia 10a mossa la principale prosegue solo se soddisfa la copertura', () => {
      const s = selectOpponentMoves(inp({ onMainLine: true, stats: stMain, myMovesPlayed: 10 }));
      expect(s.included).toEqual([]);
      expect(s.mainUci).toBeUndefined();
      expect(s.excluded.map((m) => m.reason)).toEqual(['rara', 'rara']);
      expect(s.leaf).toBe('copertura');
      const ok = selectOpponentMoves(inp({ onMainLine: true, myMovesPlayed: 10 }));
      expect(ok.mainUci).toBe('b8c6');
    });
    it('l\'estensione usa min(10, maxMoves): con maxMoves 6 si ferma alla mia 6a mossa', () => {
      const r = oppRulesForLevel(3, 6);
      const s5 = selectOpponentMoves(inp({ onMainLine: true, stats: stMain, myMovesPlayed: 5, rules: r }));
      expect(s5.included[0]).toMatchObject({ uci: 'b8c6', ext: true });
      const s6 = selectOpponentMoves(inp({ onMainLine: true, stats: stMain, myMovesPlayed: 6, rules: r }));
      expect(s6.leaf).toBe('profondita');
    });
    it('fuori dalla linea principale non c\'è estensione', () => {
      const s = selectOpponentMoves(inp({ onMainLine: false, stats: stMain, myMovesPlayed: 3 }));
      expect(s.included).toEqual([]);
      expect(s.leaf).toBe('copertura');
    });
    it('l\'estensione vale anche per un errore utile (Q4) e conserva il motivo', () => {
      const s = selectOpponentMoves(inp({
        onMainLine: true, stats: stats(1000, ['f7f6', 40]), evalP: evP, after: afterBase, myMovesPlayed: 4,
      }));
      expect(s.included).toEqual([{ uci: 'f7f6', freq: 0.04, games: 40, cls: 'errore-utile', why: ['vantaggio'], ext: true }]);
    });
    it('con pochi dati la principale si ferma con dati-insufficienti, senza riempire il vuoto', () => {
      const s = selectOpponentMoves(inp({ onMainLine: true, stats: stats(60, ['b8c6', 15], ['g8f6', 12]), myMovesPlayed: 3 }));
      expect(s.included).toEqual([]);
      expect(s.leaf).toBe('dati-insufficienti');
    });
    it('se la principale non ha valutazione utilizzabile (e una mossa con meno partite sì) non si sceglie un\'altra', () => {
      const e = ev(20, { moves: ['d7d6'], cp: 30 }); // niente linea per b8c6 né valutazione di P+b8c6
      const s = selectOpponentMoves(inp({
        onMainLine: true, evalP: e, stats: stats(1000, ['b8c6', 30], ['d7d6', 25]), myMovesPlayed: 3, after: {},
      }));
      expect(s.mainUci).toBeUndefined();
      expect(s.included).toEqual([]);
      expect(s.leaf).toBe('analisi-non-disponibile');
    });
  });

  describe('motivi delle foglie', () => {
    it('profondita: dopo la mia mossa numero maxMoves (prima di ogni altro controllo)', () => {
      expect(selectOpponentMoves(inp({ myMovesPlayed: 20 })).leaf).toBe('profondita');
      expect(selectOpponentMoves(inp({ myMovesPlayed: 19 })).leaf).toBeUndefined();
      expect(selectOpponentMoves(inp({ myMovesPlayed: 6, rules: oppRulesForLevel(3, 6), stats: undefined })).leaf).toBe('profondita');
    });
    it('copertura: niente supera frequenza o copertura minime', () => {
      const s = selectOpponentMoves(inp({ stats: stats(1000, ['b8c6', 40], ['g8f6', 30], ['d7d6', 25]) }));
      expect(s.included).toEqual([]);
      expect(s.leaf).toBe('copertura');
    });
    it('copertura: tutte le mosse coperte sono non utili', () => {
      const e = ev(20, { moves: ['d7d6'], cp: -100 }, { moves: ['b8c6'], cp: -20 });
      const s = selectOpponentMoves(inp({ stats: stats(1000, ['b8c6', 600]), evalP: e, after: { b8c6: { eval: ev(20, { moves: ['d2d4'], cp: -20 }) } } }));
      expect(s.leaf).toBe('copertura');
    });
    it('dati-insufficienti: la posizione ha partite ma nessuna mossa raggiunge il minimo', () => {
      const s = selectOpponentMoves(inp({ stats: stats(100, ['b8c6', 19], ['g8f6', 10]) }));
      expect(s.leaf).toBe('dati-insufficienti');
    });
    it('analisi-non-disponibile: mossa coperta senza valutazione, indicata in `missing`', () => {
      const s = selectOpponentMoves(inp({ evalP: undefined, after: {} }));
      expect(s.included).toEqual([]);
      expect(s.missing).toEqual(['b8c6', 'g8f6', 'd7d6', 'f7f6']);
      expect(s.leaf).toBe('analisi-non-disponibile');
    });
    it('analisi-non-disponibile: valutazione troppo poco profonda', () => {
      expect(selectOpponentMoves(inp({ evalP: { ...evP, depth: 12 } })).leaf).toBe('analisi-non-disponibile');
    });
    it('senza valutazione una mossa rara è comunque `rara`, non analisi mancante', () => {
      const s = selectOpponentMoves(inp({ evalP: undefined, stats: stats(1000, ['b8c6', 30]) }));
      expect(s.excluded).toEqual([{ uci: 'b8c6', freq: 0.03, reason: 'rara' }]);
      expect(s.leaf).toBe('copertura');
    });
    it('se alcune mosse entrano e un\'altra manca di dati, non è una foglia', () => {
      const s = selectOpponentMoves(inp({ after: {} })); // f7f6 è un errore ma manca P+m
      expect(s.included.map((m) => m.uci)).toEqual(['b8c6', 'g8f6', 'd7d6']);
      expect(s.missing).toEqual(['f7f6']);
      expect(s.leaf).toBeUndefined();
    });
  });
});
