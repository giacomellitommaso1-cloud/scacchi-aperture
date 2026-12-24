// DATI DI PROVA SINTETICI: alberi, frequenze e valutazioni inventati solo per verificare le regole
// (non sono dati scacchistici reali). Le posizioni si ottengono giocando mosse legali con chess.js.
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { positionKey } from '../chess';
import type { Evaluation, TreeNode } from '../model/types';
import {
  computeMetrics, coverage, opponentMovesWhy, pieceAt, popularity, scalePoints, solidity, systemIndex, tacticIndex, theoryLoad, toTreeMetrics,
} from './metrics';
import type { KeyStep } from './metrics';

const K = (...mosse: string[]): string => {
  const g = new Chess();
  for (const m of mosse) g.move(m);
  return positionKey(g.fen());
};
const ev = (depth: number, cp: number | undefined, mate?: number): Evaluation => ({
  src: 'S-prova', depth, multipv: 1, pvs: [{ moves: ['e2e4'], ...(cp !== undefined ? { cp } : {}), ...(mate !== undefined ? { mate } : {}) }],
});

// Albero di prova (io Bianco). Le chiavi sono quelle vere delle posizioni.
const W: TreeNode[] = [
  { key: K(), ply: 0, reach: 1, my: { uci: 'e2e4', rule: 'migliore' } },
  { key: K('e4'), ply: 1, reach: 1, parent: 0, via: 'e2e4', opp: [
    { uci: 'e7e5', freq: 0.5, games: 500, cls: 'solida' },
    { uci: 'c7c5', freq: 0.3, games: 300, cls: 'errore-utile', why: ['vantaggio'] },
    { uci: 'e7e6', freq: 0.2, games: 200, cls: 'errore-utile', why: ['trappola'] },
  ] },
  { key: K('e4', 'e5'), ply: 2, reach: 0.5, parent: 1, via: 'e7e5', my: { uci: 'g1f3', rule: 'migliore' } },
  { key: K('e4', 'e5', 'Nf3'), ply: 3, reach: 0.5, parent: 2, via: 'g1f3', leaf: 'copertura' },
  { key: K('e4', 'c5'), ply: 2, reach: 0.3, parent: 1, via: 'c7c5', my: { uci: 'g1f3', rule: 'punizione' } },
  { key: K('e4', 'c5', 'Nf3'), ply: 3, reach: 0.3, parent: 4, via: 'g1f3', leaf: 'profondita' },
  { key: K('e4', 'e6'), ply: 2, reach: 0.2, parent: 1, via: 'e7e6', my: { uci: 'd2d4', rule: 'migliore' } },
  { key: K('e4', 'e6', 'd4'), ply: 3, reach: 0.2, parent: 6, via: 'd2d4', leaf: 'copertura' },
];

describe('pieceAt', () => {
  it('legge il pezzo dalla chiave di posizione', () => {
    expect(pieceAt(K(), 'e2')).toBe('p');
    expect(pieceAt(K(), 'g1')).toBe('n');
    expect(pieceAt(K(), 'd8')).toBe('q');
    expect(pieceAt(K(), 'e4')).toBeUndefined();
    expect(pieceAt(K('e4'), 'e4')).toBe('p');
    expect(pieceAt(K(), 'z9')).toBeUndefined();
  });
});

describe('solidità', () => {
  it('Bianco: valutazione della chiave meno quella iniziale', () => {
    const r = solidity({ color: 'w', startPos: K(), startEval: ev(20, 20), keyPos: K('e4'), keyEval: ev(22, 5) });
    expect(r).toMatchObject({ available: true, value: -15 });
    expect(r.available && r.evidence).toEqual([
      { kind: 'eval', pos: K(), src: 'S-prova', depth: 20, whiteScore: 20 },
      { kind: 'eval', pos: K('e4'), src: 'S-prova', depth: 22, whiteScore: 5 },
    ]);
  });
  it('Nero: i punteggi si leggono dal suo punto di vista', () => {
    const r = solidity({ color: 'b', startPos: K(), startEval: ev(20, 20), keyPos: K('e4'), keyEval: ev(22, 5) });
    expect(r).toMatchObject({ available: true, value: 15 });
  });
  it('il matto conta come punteggio (SPEC 3.1)', () => {
    const r = solidity({ color: 'w', startPos: K(), startEval: ev(20, 0), keyPos: K('e4'), keyEval: ev(22, undefined, 3) });
    expect(r).toMatchObject({ available: true, value: 100_000 - 300 });
  });
  it('senza valutazione o con profondità < 18: non disponibile, mai una stima', () => {
    const base = { color: 'w' as const, startPos: K(), startEval: ev(20, 0), keyPos: K('e4'), keyEval: ev(20, 0) };
    expect(solidity({ ...base, startEval: undefined }).available).toBe(false);
    expect(solidity({ ...base, keyEval: undefined }).available).toBe(false);
    expect(solidity({ ...base, keyEval: ev(17, 0) }).available).toBe(false);
    expect(solidity({ ...base, keyEval: ev(18, 0) }).available).toBe(true);
    expect(solidity({ ...base, keyPos: undefined }).available).toBe(false);
    expect(solidity({ ...base, startEval: ev(20, undefined) }).available).toBe(false);
  });
});

describe('popolarità', () => {
  it('prodotto delle frequenze delle mie mosse, con i dati citati', () => {
    const r = popularity([
      { pos: K(), uci: 'e2e4', mine: true, games: 400, gamesPosition: 1000 },
      { pos: K('e4'), uci: 'e7e5', mine: false, games: 1, gamesPosition: 2 }, // dell'avversario: non conta
      { pos: K('e4', 'e5'), uci: 'g1f3', mine: true, games: 50, gamesPosition: 100 },
    ]);
    expect(r.available && r.value).toBeCloseTo(0.2, 12);
    expect(r.available && r.evidence).toEqual([
      { kind: 'freq', pos: K(), uci: 'e2e4', games: 400, gamesPosition: 1000 },
      { kind: 'freq', pos: K('e4', 'e5'), uci: 'g1f3', games: 50, gamesPosition: 100 },
    ]);
  });
  it('dati mancanti o incoerenti: non disponibile', () => {
    expect(popularity([]).available).toBe(false);
    expect(popularity([{ pos: K(), uci: 'e2e4', mine: false, games: 1, gamesPosition: 2 }]).available).toBe(false); // nessuna mia mossa
    expect(popularity([{ pos: K(), uci: 'e2e4', mine: true }]).available).toBe(false);
    expect(popularity([{ pos: K(), uci: 'e2e4', mine: true, games: 5, gamesPosition: 0 }]).available).toBe(false);
    expect(popularity([{ pos: K(), uci: 'e2e4', mine: true, games: 11, gamesPosition: 10 }]).available).toBe(false);
    expect(popularity([{ pos: K(), uci: 'e2e4', mine: true, games: 1, gamesPosition: 2 }, { pos: K(), uci: 'd2d4', mine: true }]).available).toBe(false);
  });
});

describe('carico di teoria e copertura', () => {
  it('carico = posizioni in cui muovo io', () => {
    expect(theoryLoad(W)).toMatchObject({ available: true, value: 4 });
    expect(theoryLoad([]).available).toBe(false);
  });
  it('copertura alla mossa N = somma dei reach dei nodi in cui tocca a me alla mossa N', () => {
    const c1 = coverage(W, 'w', 1);
    const c2 = coverage(W, 'w', 2);
    expect(c1).toMatchObject({ available: true, value: 1 });
    expect(c2.available && c2.value).toBeCloseTo(1, 12);
    expect(coverage(W, 'w', 3)).toMatchObject({ available: true, value: 0 });
    expect(coverage(W, 'w')).toMatchObject({ available: true, value: 0 }); // predefinita: mossa 5
    expect(coverage([], 'w').available).toBe(false);
  });
  it('per il Nero la mia prima mossa è a ply 1', () => {
    const B: TreeNode[] = [
      { key: K(), ply: 0, reach: 1, opp: [{ uci: 'e2e4', freq: 1, games: 100, cls: 'solida' }] },
      { key: K('e4'), ply: 1, reach: 1, parent: 0, via: 'e2e4', my: { uci: 'c7c5', rule: 'migliore' } },
      { key: K('e4', 'c5'), ply: 2, reach: 1, parent: 1, via: 'c7c5', leaf: 'copertura' },
    ];
    expect(coverage(B, 'b', 1)).toMatchObject({ available: true, value: 1 });
    expect(coverage(B, 'b', 2)).toMatchObject({ available: true, value: 0 });
    expect(theoryLoad(B)).toMatchObject({ value: 1 });
  });
});

describe('indice di sistema S', () => {
  it('quota (pesata con reach) delle foglie con le stesse prime mosse come insieme di (pezzo, casa)', () => {
    const r = systemIndex(W);
    expect(r.available && r.value).toBeCloseTo(0.8, 12); // {e4, Cf3}: 0,5 + 0,3 su 1,0; {e4, d4}: 0,2
    expect(r.available && r.evidence).toEqual([{ kind: 'insieme-prime-mosse', moves: ['nf3', 'pe4'], leaves: 2, share: r.available ? r.value : 0 }]);
  });
  it('l\'ordine delle mosse non conta: è un insieme', () => {
    const t: TreeNode[] = [
      { key: K(), ply: 0, reach: 1, my: { uci: 'e2e4', rule: 'migliore' } },
      { key: K('e4'), ply: 1, reach: 1, parent: 0, via: 'e2e4', opp: [{ uci: 'e7e5', freq: 0.5, games: 5, cls: 'solida' }, { uci: 'c7c5', freq: 0.5, games: 5, cls: 'solida' }] },
      { key: K('e4', 'e5'), ply: 2, reach: 0.5, parent: 1, via: 'e7e5', my: { uci: 'g1f3', rule: 'migliore' } },
      { key: K('e4', 'e5', 'Nf3'), ply: 3, reach: 0.5, parent: 2, via: 'g1f3', leaf: 'copertura' },
      { key: K('e4', 'c5'), ply: 2, reach: 0.5, parent: 1, via: 'c7c5', my: { uci: 'g1f3', rule: 'migliore' } },
      { key: K('e4', 'c5', 'Nf3'), ply: 3, reach: 0.5, parent: 4, via: 'g1f3', leaf: 'copertura' },
    ];
    expect(systemIndex(t)).toMatchObject({ available: true, value: 1 });
  });
  it('conta solo le prime 5 mie mosse', () => {
    const g = new Chess();
    const mosse = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O', 'Nbd2'];
    const nodes: TreeNode[] = [];
    mosse.forEach((m, i) => {
      const key = positionKey(g.fen());
      const mine = i % 2 === 0;
      const uci = (() => { const mv = g.move(m); return mv.from + mv.to; })();
      nodes.push({ key, ply: i, reach: 1, ...(i > 0 ? { parent: i - 1 } : {}), ...(mine ? { my: { uci, rule: 'migliore' as const } } : { opp: [{ uci, freq: 1, games: 9, cls: 'solida' as const }] }) });
    });
    nodes.push({ key: positionKey(g.fen()), ply: mosse.length, reach: 1, parent: mosse.length - 1, leaf: 'profondita' });
    const r = systemIndex(nodes);
    expect(r.available && (r.evidence[0] as { moves: string[] }).moves).toEqual(['bc4', 'nf3', 'pc3', 'pd3', 'pe4']); // la 6a (O-O) e la 7a restano fuori
  });
  it('parità tra insiemi: vince il primo in ordine alfabetico, sempre (anche cambiando l\'ordine delle foglie)', () => {
    const mk = (a: string, b: string): TreeNode[] => [
      { key: K(), ply: 0, reach: 1, my: { uci: 'e2e4', rule: 'migliore' } },
      { key: K('e4'), ply: 1, reach: 1, parent: 0, via: 'e2e4', opp: [{ uci: 'e7e5', freq: 0.5, games: 5, cls: 'solida' }, { uci: 'c7c5', freq: 0.5, games: 5, cls: 'solida' }] },
      { key: K('e4', 'e5'), ply: 2, reach: 0.5, parent: 1, via: 'e7e5', my: { uci: a, rule: 'migliore' } },
      { key: K('e4', 'e5', 'Nf3'), ply: 3, reach: 0.5, parent: 2, via: a, leaf: 'copertura' },
      { key: K('e4', 'c5'), ply: 2, reach: 0.5, parent: 1, via: 'c7c5', my: { uci: b, rule: 'migliore' } },
      { key: K('e4', 'c5', 'Nf3'), ply: 3, reach: 0.5, parent: 4, via: b, leaf: 'copertura' },
    ];
    const r1 = systemIndex(mk('g1f3', 'd2d4'));
    const r2 = systemIndex(mk('d2d4', 'g1f3'));
    expect(r1).toMatchObject({ available: true, value: 0.5 });
    expect(r1).toEqual(r2);
    expect(r1.available && r1.evidence[0]).toMatchObject({ moves: ['nf3', 'pe4'] });
  });
  it('senza foglie, o con una mossa senza pezzo sulla casa di partenza: non disponibile', () => {
    expect(systemIndex([]).available).toBe(false);
    expect(systemIndex(W.slice(0, 3)).available).toBe(false);
    const bad: TreeNode[] = [{ key: K(), ply: 0, reach: 1, my: { uci: 'e4e5', rule: 'migliore' } }, { key: K('e4'), ply: 1, reach: 1, parent: 0, leaf: 'copertura' }];
    expect(systemIndex(bad).available).toBe(false);
  });
});

describe('indice tattico T', () => {
  it('somma dei reach delle mosse incluse come errore con vantaggio o tattica (la trappola da sola non conta)', () => {
    const r = tacticIndex(W);
    expect(r.available && r.value).toBeCloseTo(0.3, 12);
    expect(r.available && r.evidence).toEqual([{ kind: 'mossa-avversario', pos: K('e4'), uci: 'c7c5', freq: 0.3, reach: 0.3, why: ['vantaggio'] }]);
  });
  it('il reach della mossa è reach(P) × frequenza; una mossa con più motivi conta una volta', () => {
    const t: TreeNode[] = [{ key: K('e4'), ply: 1, reach: 0.4, opp: [{ uci: 'c7c5', freq: 0.5, games: 9, cls: 'errore-utile', why: ['vantaggio', 'tattica', 'trappola'] }] }];
    const r = tacticIndex(t);
    expect(r.available && r.value).toBeCloseTo(0.2, 12);
    expect(r.available && r.evidence).toHaveLength(1);
  });
  it('le mosse solide e quelle senza motivi non contano; l\'estensione conta se è un errore con motivo', () => {
    const t: TreeNode[] = [{ key: K('e4'), ply: 1, reach: 1, opp: [
      { uci: 'e7e5', freq: 0.5, games: 9, cls: 'solida' },
      { uci: 'c7c5', freq: 0.1, games: 9, cls: 'errore-utile', why: ['tattica'], ext: true },
    ] }];
    expect(tacticIndex(t)).toMatchObject({ available: true, value: 0.1 });
    expect(opponentMovesWhy(t, ['trappola'])).toEqual([]);
  });
  it('albero senza errori: T vale 0 (dato presente, non mancante); albero vuoto: non disponibile', () => {
    expect(tacticIndex(W.slice(0, 1))).toMatchObject({ available: true, value: 0 });
    expect(tacticIndex([]).available).toBe(false);
  });
});

describe('tutte le metriche insieme', () => {
  const keyLine: KeyStep[] = [{ pos: K(), uci: 'e2e4', mine: true, games: 400, gamesPosition: 1000 }];
  it('forma salvata nell\'albero se tutto è disponibile', () => {
    const m = computeMetrics({ color: 'w', nodes: W, startPos: K(), startEval: ev(20, 20), keyPos: K('e4'), keyEval: ev(20, 10), keyLine });
    expect(toTreeMetrics(m)).toEqual({ solidityCp: -10, popularity: 0.4, theoryLoad: 4, coverage5: 0, S: m.S.available ? m.S.value : NaN, T: m.T.available ? m.T.value : NaN });
  });
  it('se manca anche solo una metrica, niente forma salvata', () => {
    const m = computeMetrics({ color: 'w', nodes: W, startPos: K(), startEval: undefined, keyPos: K('e4'), keyEval: ev(20, 10), keyLine });
    expect(m.solidity.available).toBe(false);
    expect(m.theoryLoad.available).toBe(true);
    expect(toTreeMetrics(m)).toBeUndefined();
  });
});

describe('scale a 5 punti (soglie inclusive)', () => {
  it('solidità', () => {
    const p = (v: number) => scalePoints('solidity', v);
    expect([p(0), p(-10), p(-11), p(-25), p(-26), p(-50), p(-51), p(-80), p(-81)]).toEqual([5, 5, 4, 4, 3, 3, 2, 2, 1]);
  });
  it('popolarità, anche con i decimali di un prodotto (0,5 · 0,4 = 0,2)', () => {
    const p = (v: number) => scalePoints('popularity', v);
    expect([p(0.2), p(0.5 * 0.4), p(0.19), p(0.1), p(0.0999), p(0.05), p(0.02), p(0.0199)]).toEqual([5, 5, 4, 4, 3, 3, 2, 1]);
    expect(p(0.1 + 0.1 - 0.1)).toBe(4);
  });
  it('carico di teoria: meno è meglio', () => {
    const p = (v: number) => scalePoints('theoryLoad', v);
    expect([p(0), p(15), p(16), p(20), p(21), p(25), p(26), p(40), p(41)]).toEqual([5, 5, 4, 4, 3, 3, 2, 2, 1]);
    // Due alberi veri molto diversi non hanno gli stessi pallini.
    expect(p(11)).not.toBe(p(27));
  });
  it('valore mancante: nessun punteggio', () => {
    expect(scalePoints('solidity', undefined)).toBeUndefined();
    expect(scalePoints('popularity', NaN)).toBeUndefined();
  });
});
