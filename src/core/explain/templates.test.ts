// Test dei modelli di frase (V1-020). DATI DI PROVA: valutazioni, statistiche, alberi e puzzle qui sotto sono inventati per
// provare il codice, NON sono contenuti dell'app. Posizioni e mosse vengono da chess.js (play) e sono tutte legali.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { positionKey } from '../chess';
import type { Evaluation, Explanation, ExplanationType, Fact, Opening, PositionRecord, Puzzle, RepertoireTree, SourceRef } from '../model';
import { registryFrom, validateExplanation } from '../model';
import { FORBIDDEN_TEXT_WORDS } from '../params';
import {
  ANALISI_NON_DISPONIBILE, TEMPLATE_VERSION, composizioneMateriale, countSentences, factFavored, generaSpiegazione, hashDeterministico,
  indiceVariante, loadLexicon, nomeQuantita, pezziProvati, verifyExplanation,
} from './index';
import type { ContestoSpiegazione, ExplainData, FattiSpiegazione, Lexicon } from './index';

const TEAM: SourceRef = { id: 'team-text', kind: 'team-text', url: 'https://example.org/team', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0', params: { author: 'team' } };
const REG = { sources: registryFrom([TEAM]) };
const LEX: Lexicon = loadLexicon(JSON.parse(readFileSync(join(__dirname, '../../../data/manual/lessico-giudizi.json'), 'utf8')), REG);

/** Gioca le mosse SAN con chess.js e dà la chiave e le mosse UCI. */
function play(san: string): { key: string; uci: string[] } {
  const g = new Chess();
  const uci: string[] = [];
  for (const s of san.split(/\s+/).filter(Boolean)) {
    const m = g.move(s, { strict: true });
    uci.push(m.from + m.to + (m.promotion ?? ''));
  }
  return { key: positionKey(g.fen()), uci };
}
const ev = (pvs: Evaluation['pvs'], depth = 20): Evaluation => ({ src: 'prova', depth, multipv: pvs.length, pvs });
const stats = (moves: Record<string, number>, games = 1000): PositionRecord['stats'] => ({
  2: { src: 'prova', games, white: games / 2, draws: games / 5, black: games - games / 2 - games / 5, otherGames: 0, moves: Object.entries(moves).map(([uci, n]) => ({ uci, games: n, white: n / 2, draws: n / 5, black: n - n / 2 - n / 5 })) },
});

const TREES: Record<string, RepertoireTree> = {
  t1: { id: 't1', color: 'w', level: 2, params: {}, nodes: [], metrics: { solidityCp: -12, popularity: 0.1234, theoryLoad: 42, coverage5: 0.6, S: 0.7, T: 0.25 } },
  t2: { id: 't2', color: 'w', level: 2, params: {}, nodes: [], metrics: { solidityCp: 20, popularity: 0.3, theoryLoad: 80, coverage5: 0.5, S: 0.7, T: 0.4 } },
  // Differenze da t1 sotto PROS_CONS_MIN_DIFF (solidità e copertura): nessun pro né contro.
  t3: { id: 't3', color: 'w', level: 2, params: {}, nodes: [], metrics: { solidityCp: -11, popularity: 0.1234, theoryLoad: 42, coverage5: 0.62, S: 0.7, T: 0.25 } },
};
const PUZ = { id: 'abc12', themes: ['fork', 'short'] } as unknown as Puzzle;

const RECORDS = new Map<string, PositionRecord>();
const rec = (key: string, r: Partial<PositionRecord>): string => {
  RECORDS.set(key, { key, ...r });
  return key;
};
// Alcuni test riscrivono dei record: ogni test riparte da quelli degli scenari, così l'ordine di esecuzione non conta.
let scenari: [string, PositionRecord][] = [];
beforeAll(() => { scenari = [...RECORDS]; });
beforeEach(() => {
  RECORDS.clear();
  for (const [k, v] of scenari) RECORDS.set(k, v);
});
const OPENINGS: Record<string, Opening> = {};
const opn = (id: string, key: string, name: string, nameIt?: string): void => {
  OPENINGS[id] = { id, eco: 'A00', name, ...(nameIt ? { nameIt } : {}), family: 'prova', uci: [], key, firstMove: 'e4', src: 'prova' };
};
const DATA: ExplainData = {
  opening: (id) => OPENINGS[id],
  position: (k) => RECORDS.get(k),
  tree: (id) => TREES[id],
  puzzle: (id) => (id === 'abc12' ? PUZ : undefined),
};
const ctx = (pos: string, move?: string, extra: Partial<ContestoSpiegazione> = {}): ContestoSpiegazione => ({ pos, ...(move ? { move } : {}), data: DATA, lexicon: LEX, src: ['team-text'], ...extra });
const after = (pos: string, uci: string): string => {
  const g = new Chess(`${pos} 0 1`);
  g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), ...(uci[4] ? { promotion: uci[4] } : {}) });
  return positionKey(g.fen());
};

/** Il testo generato passa la verifica di V1-019 e il formato di `validateExplanation`. */
function controlla(x: Explanation): void {
  const r = verifyExplanation(x, DATA, LEX);
  expect(r.issues.map((i) => i.reason)).toEqual([]);
  expect(validateExplanation(x, REG)).toEqual([]);
  expect(x.template).toMatch(/^[a-z-]+@\d+$/);
  for (const w of FORBIDDEN_TEXT_WORDS) expect((x.base + x.deep).toLowerCase()).not.toContain(w);
}
function ok(tipo: ExplanationType, f: FattiSpiegazione, c: ContestoSpiegazione): Explanation {
  const r = generaSpiegazione(tipo, f, c);
  if (!r.ok) throw new Error(`non generata: ${r.motivo}`);
  controlla(r.spiegazione);
  return r.spiegazione;
}

// ---- scenari -------------------------------------------------------------------------------------

// A: mossa del Bianco con minaccia di matto (Cf1-c4 dopo e4 e5 Dh5 Cc6).
const A_P = rec(play('e4 e5 Qh5 Nc6').key, { eval: ev([{ moves: ['f1c4'], cp: 150 }]), stats: stats({ f1c4: 250 }) });
const A_Q = after(A_P, 'f1c4');
// La posizione dopo Ac4 è anche quella di B (stesso record): vale per entrambi gli scenari.
rec(A_Q, { eval: ev([{ moves: ['g7g6'], cp: 200 }, { moves: ['g8f6'], mate: 1 }]), stats: stats({ g8f6: 300 }), threat: ev([{ moves: ['h5f7'], mate: 1 }]), openings: ['prova-1'] });
opn('prova-1', A_Q, 'Apertura di prova');
const FATTI_A: FattiSpiegazione = {
  valutazione: { type: 'valutazione', pos: A_Q, side: 'w', scale: 'vantaggio-chiaro' },
  migliore: { type: 'migliore', pos: A_P, uci: 'f1c4' },
  minaccia: { type: 'minaccia', pos: A_Q, uci: 'h5f7', effect: 'matto' },
  frequenza: { type: 'frequenza', pos: A_P, level: 2, uci: 'f1c4', percent: 25 },
  statici: [{ type: 'statico', pos: A_Q, kind: 'attacca', params: { da: 'c4', a: 'f7' } }],
  nome: { type: 'nome', pos: A_Q, openingId: 'prova-1' },
  nomeTesto: 'Apertura di prova',
};

// B: errore dell'avversario (Cg8-f6?? permette il matto del Bianco).
const B_P = A_Q;
const B_Q = after(B_P, 'g8f6');
rec(B_Q, { eval: ev([{ moves: ['h5f7'], mate: 1 }]) });
const FATTI_B: FattiSpiegazione = {
  perdita: { type: 'perdita', pos: B_P, uci: 'g8f6', minCp: 1000 },
  frequenza: { type: 'frequenza', pos: B_P, level: 2, uci: 'g8f6', percent: 30 },
  migliore: { type: 'migliore', pos: B_Q, uci: 'h5f7' },
  matto: { type: 'matto', base: B_Q, side: 'w', inN: 1 },
  valutazione: { type: 'valutazione', pos: B_Q, side: 'w', scale: 'vantaggio-decisivo' },
};

// C: confutazione di una mossa del Nero (a7-a6 lascia vincere un pedone: dato di prova).
const C_P = rec(play('e4 e5 Nf3').key, { eval: ev([{ moves: ['b8c6'], cp: -30 }, { moves: ['a7a6'], cp: 180 }]), stats: stats({ a7a6: 40 }) });
const C_Q = after(C_P, 'a7a6');
rec(C_Q, { eval: ev([{ moves: ['f3e5', 'd7d6', 'e5f3'], cp: 60 }]) });
const FATTI_C: FattiSpiegazione = {
  perdita: { type: 'perdita', pos: C_P, uci: 'a7a6', minCp: 100 },
  materiale: { type: 'materiale', base: C_Q, line: ['f3e5', 'd7d6', 'e5f3'], side: 'w', points: 1 },
  valutazione: { type: 'valutazione', pos: C_Q, side: 'w', scale: 'leggero-vantaggio' },
  migliore: { type: 'migliore', pos: C_Q, uci: 'f3e5' },
  frequenza: { type: 'frequenza', pos: C_P, level: 2, uci: 'a7a6', percent: 4 },
};

// D: piano (dopo d4 d5): linea di esempio e frequenze.
const D_P = rec(play('d4 d5').key, { eval: ev([{ moves: ['g1f3'], cp: 25 }]), stats: stats({ g1f3: 700 }), openings: ['prova-2'] });
const D_L = ['g1f3', 'g8f6', 'c2c4'];
const D_K1 = after(D_P, 'g1f3');
const D_END = after(after(D_K1, 'g8f6'), 'c2c4');
rec(D_K1, { stats: stats({ g8f6: 800 }) });
rec(D_END, { eval: ev([{ moves: ['e7e6'], cp: 20 }]) });
opn('prova-2', D_P, 'Posizione di prova');
const FATTI_D: FattiSpiegazione = {
  valutazione: { type: 'valutazione', pos: D_P, side: 'w', scale: 'equilibrio' },
  valutazioneFine: { type: 'valutazione', pos: D_END, side: 'w', scale: 'equilibrio' },
  linea: D_L,
  frequenze: [{ type: 'frequenza', pos: D_P, level: 2, uci: 'g1f3', percent: 70 }, { type: 'frequenza', pos: D_K1, level: 2, uci: 'g8f6', percent: 80 }],
  statici: [{ type: 'statico', pos: D_P, kind: 'centro', params: { lato: 'bianco', casa: 'd4' } }, { type: 'statico', pos: D_P, kind: 'arrocco', params: { lato: 'nero', stato: 'diritto-corto' } }],
  nome: { type: 'nome', pos: D_P, openingId: 'prova-2' },
  nomeTesto: 'Posizione di prova',
};

// E: puzzle (matto del barbiere in una mossa; tema di prova).
const E_P = rec(play('e4 e5 Qh5 Nc6 Bc4 Nf6').key, { eval: ev([{ moves: ['h5f7'], mate: 1 }]) });
const FATTI_E: FattiSpiegazione = {
  tema: { type: 'tema', puzzleId: 'abc12', theme: 'fork' },
  matto: { type: 'matto', base: E_P, side: 'w', inN: 1 },
  linea: ['h5f7'],
  statici: [{ type: 'statico', pos: E_P, kind: 'attacca', params: { da: 'c4', a: 'f7' } }],
};

// F: fuori repertorio (nel repertorio c'è Af1-b5, l'utente ha giocato Af1-c4).
const F_P = rec(play('e4 e5 Nf3 Nc6').key, { eval: ev([{ moves: ['f1b5'], cp: 25 }]), stats: stats({ f1c4: 300, f1b5: 500 }) });
const F_Q = after(F_P, 'f1c4');
rec(F_Q, { eval: ev([{ moves: ['g8f6'], cp: 20 }]) });
const FATTI_F: FattiSpiegazione = {
  mossaRepertorio: 'f1b5',
  valutazione: { type: 'valutazione', pos: F_Q, side: 'w', scale: 'equilibrio' },
  frequenza: { type: 'frequenza', pos: F_P, level: 2, uci: 'f1c4', percent: 30 },
  migliore: { type: 'migliore', pos: F_P, uci: 'f1b5' },
};

// G: pro e contro (alberi t1 e t2).
const mt = (treeId: string, metric: 'solidity' | 'popularity' | 'theoryLoad' | 'coverage5' | 'S' | 'T'): Extract<Fact, { type: 'metrica' }> => {
  const m = TREES[treeId]!.metrics!;
  const v = { solidity: m.solidityCp, popularity: m.popularity, theoryLoad: m.theoryLoad, coverage5: m.coverage5, S: m.S, T: m.T }[metric];
  return { type: 'metrica', treeId, metric, value: v };
};
const G_POS = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';

type Caso = { tipo: ExplanationType; fatti: FattiSpiegazione; c: ContestoSpiegazione };
const CASI: Caso[] = [
  { tipo: 'mossa', fatti: FATTI_A, c: ctx(A_P, 'f1c4') },
  { tipo: 'errore-avversario', fatti: FATTI_B, c: ctx(B_P, 'g8f6') },
  { tipo: 'confutazione', fatti: FATTI_C, c: ctx(C_P, 'a7a6') },
  { tipo: 'piano', fatti: FATTI_D, c: ctx(D_P) },
  { tipo: 'pro', fatti: { metriche: { mia: mt('t1', 'theoryLoad'), altra: mt('t2', 'theoryLoad'), etichettaAltra: 'Altra proposta' } }, c: ctx(G_POS) },
  { tipo: 'contro', fatti: { metriche: { mia: mt('t1', 'solidity'), altra: mt('t2', 'solidity'), etichettaAltra: 'Altra proposta' } }, c: ctx(G_POS) },
  { tipo: 'puzzle', fatti: FATTI_E, c: ctx(E_P, 'h5f7') },
  { tipo: 'fuori-repertorio', fatti: FATTI_F, c: ctx(F_P, 'f1c4') },
];

describe('ogni tipo: fatti completi, verifica superata', () => {
  for (const { tipo, fatti, c } of CASI) {
    it(tipo, () => {
      const x = ok(tipo, fatti, c);
      expect(x.type).toBe(tipo);
      expect(x.author).toBe('auto');
      expect(x.template).toBe(`${tipo}@${TEMPLATE_VERSION}`);
      expect(x.facts.length).toBeGreaterThan(0);
    });
  }
  it('i modelli usano solo ciò che dicono i fatti: il testo del caso A', () => {
    const x = ok('mossa', FATTI_A, ctx(A_P, 'f1c4'));
    expect(x.deep).toContain('[[l:P:f1c4]]');
    expect(x.deep).toMatch(/minaccia di dare matto|minacciare il matto/);
    expect(x.deep).toMatch(/vantaggio chiaro|vantaggio del Bianco è chiaro/);
    expect(x.base.split(/(?<=\.)\s/).length).toBeLessThanOrEqual(3);
  });
  it('tutti i tipi: lunghezze (base 1-3 frasi, approfondita 2-8) e nomi dei pezzi in italiano', () => {
    for (const { tipo, fatti, c } of [...CASI, ...MATERIALE.map((m) => m.caso)]) {
      const x = ok(tipo, fatti, c);
      expect(countSentences(x.base), `${tipo} base`).toBeGreaterThanOrEqual(1);
      expect(countSentences(x.base), `${tipo} base`).toBeLessThanOrEqual(3);
      expect(countSentences(x.deep), `${tipo} deep`).toBeGreaterThanOrEqual(2);
      expect(countSentences(x.deep), `${tipo} deep`).toBeLessThanOrEqual(8);
      expect(x.base + x.deep).not.toMatch(/\b(?:Knight|Bishop|Rook|Queen|King|Pawn)\b/);
    }
  });
});

// ---- materiale: i nomi dei pezzi solo se provati dalla linea -------------------------------------------------------------

/** Scenario di materiale: posizione P (FEN di prova), mossa spiegata, linea e fatto. Le posizioni sono giocate con chess.js. */
function scenarioMateriale(fen: string, uci: string, pv: string[], line: string[], side: 'w' | 'b', points: number): Caso {
  const g = new Chess(fen);
  for (const m of line) g.move({ from: m.slice(0, 2), to: m.slice(2, 4) }); // controlla che la linea sia legale
  const P = rec(positionKey(fen), { eval: ev([{ moves: pv, cp: 200 }]) });
  return {
    tipo: 'mossa',
    fatti: { materiale: { type: 'materiale', base: P, line, side, points }, migliore: { type: 'migliore', pos: P, uci } },
    c: ctx(P, uci),
  };
}
const FEN_PEZZO = '4k3/8/8/3n4/8/8/8/3QK3 w - - 0 1'; // Dxd5: il Bianco prende un cavallo e non perde niente
const FEN_MISTO = '3qk3/8/8/3n4/4P3/8/8/4K3 w - - 0 1'; // exd5 Dxd5: +3 -1 = +2, ma con perdite da entrambe le parti
const FEN_PEDONI = '4k3/ppp5/8/8/8/8/8/R3K3 w - - 0 1'; // tre pedoni presi senza perdite: +3, ma non è un pezzo
const MATERIALE: { nome: string; caso: Caso; atteso: RegExp }[] = [
  { nome: 'un pezzo', caso: scenarioMateriale(FEN_PEZZO, 'd1d5', ['d1d5'], ['d1d5'], 'w', 3), atteso: /il Bianco vince un pezzo/ },
  { nome: 'lo stesso fatto scritto dal lato opposto', caso: scenarioMateriale(FEN_PEZZO, 'd1d5', ['d1d5'], ['d1d5'], 'b', -3), atteso: /il Nero perde un pezzo/ },
  { nome: 'tre pedoni', caso: scenarioMateriale(FEN_PEDONI, 'a1a7', ['a1a7', 'e8d8', 'a7b7', 'd8e8', 'b7c7'], ['a1a7', 'e8d8', 'a7b7', 'd8e8', 'b7c7'], 'w', 3), atteso: /il Bianco vince tre pedoni/ },
  { nome: 'saldo +2 con perdite da entrambe le parti: formula neutra', caso: scenarioMateriale(FEN_MISTO, 'e4d5', ['e4d5', 'd8d5'], ['e4d5', 'd8d5'], 'w', 2), atteso: /il Bianco guadagna materiale.*l'equivalente di 2 pedoni/ },
  { nome: 'formula neutra per chi perde', caso: scenarioMateriale(FEN_MISTO, 'e4d5', ['e4d5', 'd8d5'], ['e4d5', 'd8d5'], 'b', -2), atteso: /il Nero perde materiale.*l'equivalente di 2 pedoni/ },
];
const QTY = /\b(?:un|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci)\s+(?:pedon[ei]|pezz[oi]|torr[ei]|donn[ae]|cavall[oi]|alfier[ei])\b(?!\s+in\s+[a-h][1-8])|\bla donna\b/gi;

describe('materiale: il nome dei pezzi è provato dalla composizione della linea', () => {
  for (const m of MATERIALE) {
    it(m.nome, () => {
      const x = ok(m.caso.tipo, m.caso.fatti, m.caso.c);
      expect(x.deep.replace(/\[\[[lf]:[^\]]*\]\]/g, '')).toMatch(m.atteso);
    });
  }
  it('ogni quantità con il nome del pezzo nei testi generati è quella che la composizione prova', () => {
    for (const { tipo, fatti, c } of [...CASI, ...MATERIALE.map((m) => m.caso)]) {
      const x = ok(tipo, fatti, c);
      const ammessi = new Set<string>();
      for (const f of x.facts) {
        if (f.type !== 'materiale') continue;
        const n = nomeQuantita(pezziProvati(composizioneMateriale(f.base, f.line), factFavored(f)));
        if (n) ammessi.add(n.toLowerCase());
      }
      const testo = (x.base + ' ' + x.deep).replace(/\[\[[lf]:[^\]]*\]\]/g, '').replace(/l'equivalente di \d+ pedon[ei]/g, '').replace(/cento punti per un pedone/g, '');
      for (const q of testo.match(QTY) ?? []) expect(ammessi.has(q.toLowerCase()), `${tipo}: «${q}» non provato`).toBe(true);
    }
  });
  it('+3 punti non sono «un pezzo»: con tre pedoni la verifica rifiuta «un pezzo», accetta «tre pedoni»', () => {
    const caso = MATERIALE[2]!.caso;
    const f = caso.fatti.materiale!;
    const prova = (testo: string) => verifyExplanation({ pos: caso.c.pos, type: 'mossa', move: 'a1a7', author: 'coach', base: testo, deep: testo, facts: [f], src: ['team-text'] } as Explanation, DATA, LEX);
    expect(prova('Il Bianco vince un pezzo [[f:1]].').issues.map((i) => i.reason).join('|')).toMatch(/pezzi provati/);
    expect(prova('Il Bianco vince tre pedoni [[f:1]].').issues.filter((i) => /materiale/.test(i.reason))).toEqual([]);
    expect(prova('Il Bianco guadagna materiale, l\'equivalente di 3 pedoni [[f:1]].').issues.filter((i) => /materiale/.test(i.reason))).toEqual([]);
  });
  it('«circa un pezzo», «circa una torre», «circa due pezzi» non sono esenti: la composizione (tre pedoni) non li prova', () => {
    const caso = MATERIALE[2]!.caso;
    const f = caso.fatti.materiale!;
    const prova = (testo: string) => verifyExplanation({ pos: caso.c.pos, type: 'mossa', move: 'a1a7', author: 'coach', base: testo, deep: testo, facts: [f], src: ['team-text'] } as Explanation, DATA, LEX);
    for (const t of ['Il Bianco guadagna circa un pezzo [[f:1]].', 'Il Bianco guadagna circa una torre [[f:1]].', 'Il Bianco guadagna circa due pezzi [[f:1]].', 'Il Bianco guadagna l\'equivalente di un pezzo [[f:1]].']) {
      expect(prova(t).issues.map((i) => i.reason).join('|'), t).toMatch(/materiale/);
    }
    // «circa 3 pedoni» non è più la formula esente: con la composizione giusta (tre pedoni) passa comunque come «3 pedoni» provati
    expect(prova('Il Bianco guadagna circa 3 pedoni [[f:1]].').issues.filter((i) => /materiale/.test(i.reason))).toEqual([]);
  });
  it('saldo +2 con perdite da entrambe le parti: nessun nome di pezzo è accettato dalla verifica', () => {
    const caso = MATERIALE[3]!.caso;
    const f = caso.fatti.materiale!;
    const prova = (testo: string) => verifyExplanation({ pos: caso.c.pos, type: 'mossa', move: 'e4d5', author: 'coach', base: testo, deep: testo, facts: [f], src: ['team-text'] } as Explanation, DATA, LEX);
    expect(prova('Il Bianco vince due pedoni [[f:1]].').issues.map((i) => i.reason).join('|')).toMatch(/pezzi provati/);
    expect(composizioneMateriale(f.type === 'materiale' ? f.base : '', ['e4d5', 'd8d5'])?.persi.w.p).toBe(1);
  });
});

// Ogni variante ricalcola i fatti con chess.js (attacchi e difese di tutta la scacchiera): con molti file di test in parallelo
// superava i 5 s predefiniti. Ora il calcolo ha memoria (`attacchiDifese`); il tempo più largo resta come margine.
describe('ogni variante di ogni frase passa la verifica', { timeout: 60_000 }, () => {
  // Scenari con i fatti statici, per provare le frasi di ogni genere (con il lato, il pezzo, l'arrocco).
  const SQ_Q2 = rec(play('e4 d5 exd5 Qxd5 Nc3').key, { eval: ev([{ moves: ['d5a5'], cp: -20 }]) });
  const SQ_P2 = rec(play('e4 d5 exd5 Qxd5').key, { eval: ev([{ moves: ['b1c3'], cp: 30 }]) });
  const staticoCaso = (_pos: string, statici: Fact[], move: string, P: string): Caso => ({
    tipo: 'mossa',
    fatti: { migliore: { type: 'migliore', pos: P, uci: move }, statici: statici as Extract<Fact, { type: 'statico' }>[] },
    c: ctx(P, move),
  });
  const st = (pos: string, kind: Extract<Fact, { type: 'statico' }>['kind'], params: Record<string, string | number>): Fact => ({ type: 'statico', pos, kind, params });
  const STATICI: Caso[] = [
    staticoCaso(A_Q, [st(A_Q, 'attacca', { da: 'c4', a: 'f7' })], 'f1c4', A_P),
    staticoCaso(A_Q, [st(A_Q, 'non-ripreso', { casa: 'f7', da: 'h5', motivo: 'scacco' })], 'f1c4', A_P), // pedone: maschile
    staticoCaso(SQ_Q2, [st(SQ_Q2, 'indifeso', { casa: 'd5' })], 'b1c3', SQ_P2), // donna: femminile
    staticoCaso(A_Q, [st(A_Q, 'centro', { lato: 'bianco', casa: 'e4' }), st(A_Q, 'centro', { lato: 'nero', casa: 'e5' })], 'f1c4', A_P),
    staticoCaso(A_Q, [st(A_Q, 'sviluppo', { lato: 'bianco', sviluppati: 1 }), st(A_Q, 'sviluppo', { lato: 'nero', sviluppati: 1 })], 'f1c4', A_P),
    staticoCaso(A_Q, [st(A_Q, 'arrocco', { lato: 'bianco', stato: 'diritto-corto' }), st(A_Q, 'arrocco', { lato: 'nero', stato: 'diritto-lungo' }), st(A_Q, 'arrocco', { lato: 'nero', stato: 'casa-iniziale' })], 'f1c4', A_P),
  ];
  // Alcune posizioni hanno un numero di pezzi sviluppati diverso da quello scritto: la frase del caso va sostituita dal valore vero.
  const ZERO = rec(play('e4').key, { eval: ev([{ moves: ['e7e5'], cp: 20 }]) });
  const ZERO_P = rec(new Chess().fen().split(' ').slice(0, 4).join(' '), { eval: ev([{ moves: ['e2e4'], cp: 20 }]) });
  STATICI.push(staticoCaso(ZERO, [st(ZERO, 'sviluppo', { lato: 'nero', sviluppati: 0 })], 'e2e4', ZERO_P));

  const TUTTI: { nome: string; caso: Caso }[] = [
    ...CASI.map((c) => ({ nome: c.tipo, caso: c })),
    ...MATERIALE.map((m) => ({ nome: `materiale: ${m.nome}`, caso: m.caso })),
    ...STATICI.map((c, i) => ({ nome: `statico ${i}`, caso: c })),
  ];
  for (const { nome, caso } of TUTTI) {
    it(`${nome}: tutte le varianti`, () => {
      for (const v of [0, 1, 2]) {
        const r = generaSpiegazione(caso.tipo, caso.fatti, { ...caso.c, varianteForzata: v });
        if (!r.ok) throw new Error(`variante ${v}: ${r.motivo}`);
        controlla(r.spiegazione);
        // Il dettaglio si calcola solo se serve: è una verifica intera.
        if (r.frasiRifiutate !== 0) throw new Error(`variante ${v}: ${r.frasiRifiutate} frasi rifiutate (${JSON.stringify(verifyExplanation(r.spiegazione, DATA, LEX).issues)})`);
      }
    });
  }
  it('le due varianti di una frase sono davvero due testi diversi', () => {
    const t = [0, 1].map((v) => {
      const r = generaSpiegazione('mossa', FATTI_A, { ...ctx(A_P, 'f1c4'), varianteForzata: v });
      if (!r.ok) throw new Error(r.motivo);
      return r.spiegazione.deep;
    });
    expect(t[0]).not.toBe(t[1]);
  });
  it('ogni metrica, pro e contro, in ogni variante', () => {
    for (const m of ['solidity', 'popularity', 'theoryLoad', 'coverage5', 'T'] as const) {
      const a = mt('t1', m), b = mt('t2', m);
      const tipo: ExplanationType = (m === 'theoryLoad' ? a.value < b.value : a.value > b.value) ? 'pro' : 'contro';
      for (const v of [0, 1]) {
        const r = generaSpiegazione(tipo, { metriche: { mia: a, altra: b, etichettaAltra: 'Altra proposta' } }, { ...ctx(G_POS), varianteForzata: v });
        if (!r.ok) throw new Error(`${m} ${tipo} ${v}: ${r.motivo}`);
        controlla(r.spiegazione);
        expect(r.spiegazione.deep).not.toMatch(/\bcp\b|mossa chiave|punti|Un numero da confrontare|Confronto con/);
        expect(r.spiegazione.deep).toMatch(/contro /);
        expect(r.frasiRifiutate).toBe(0);
      }
    }
  });
});

describe('piano: frasi agganciate alla linea di esempio', () => {
  const gen = (f: FattiSpiegazione) => {
    const r = generaSpiegazione('piano', f, ctx(D_P));
    if (!r.ok) throw new Error(r.motivo);
    controlla(r.spiegazione);
    return r.spiegazione.deep;
  };
  it('con la linea e la posizione finale giusta: «Alla fine» e «più avanti» ci sono', () => {
    const d = gen(FATTI_D);
    expect(d).toMatch(/Alla fine di questa linea/);
    expect(d).toMatch(/Più avanti|Poco dopo/);
  });
  it('valutazione finale di un\'altra posizione, o senza linea: la frase si toglie', () => {
    expect(gen({ ...FATTI_D, valutazioneFine: { type: 'valutazione', pos: D_K1, side: 'w', scale: 'equilibrio' } })).not.toMatch(/Alla fine/);
    const { linea: _l, ...senzaLinea } = FATTI_D;
    expect(gen({ ...senzaLinea, frequenze: [FATTI_D.frequenze![0]!] })).not.toMatch(/Alla fine|Una linea possibile|Da qui si può/);
  });
  it('frequenza di una posizione fuori dalla linea: niente «più avanti»', () => {
    const fuori = after(D_P, 'b1c3');
    rec(fuori, { stats: stats({ g8f6: 100 }) });
    const f: FattiSpiegazione = { ...FATTI_D, frequenze: [FATTI_D.frequenze![0]!, { type: 'frequenza', pos: fuori, level: 2, uci: 'g8f6', percent: 50 }] };
    expect(gen(f)).not.toMatch(/Più avanti|Poco dopo/);
    const { linea: _l, ...senzaLinea } = f;
    expect(gen(senzaLinea)).not.toMatch(/Più avanti|Poco dopo/);
  });
});

describe('piano: «più avanti» richiede che la mossa del fatto sia la mossa successiva della linea', () => {
  it('posizione sulla linea ma mossa diversa da quella della linea: niente «più avanti»', () => {
    const r0 = generaSpiegazione('piano', { ...FATTI_D, frequenze: [FATTI_D.frequenze![0]!, { type: 'frequenza', pos: D_K1, level: 2, uci: 'e7e6', percent: 10 }] }, ctx(D_P));
    if (!r0.ok) throw new Error(r0.motivo);
    expect(r0.spiegazione.deep).not.toMatch(/Più avanti|Poco dopo/);
    const r1 = generaSpiegazione('piano', FATTI_D, ctx(D_P)); // g8f6 è davvero la mossa successiva (D_L[1])
    if (!r1.ok) throw new Error(r1.motivo);
    expect(r1.spiegazione.deep).toMatch(/Più avanti|Poco dopo/);
  });
});

describe('nome dell\'apertura: testo controllato', () => {
  const nome = (id: string, testo: string | undefined, pos = A_Q) => {
    const f: FattiSpiegazione = { ...FATTI_A, nome: { type: 'nome', pos, openingId: id }, ...(testo !== undefined ? { nomeTesto: testo } : {}) };
    if (testo === undefined) delete f.nomeTesto;
    const r = generaSpiegazione('mossa', f, ctx(A_P, 'f1c4'));
    return r.ok ? r.spiegazione.deep : undefined;
  };
  it('con i dati dell\'apertura il nome viene dai dati; un testo diverso è rifiutato', () => {
    expect(nome('prova-1', undefined)).toContain('«Apertura di prova»');
    expect(nome('prova-1', 'apertura di PROVA')).toContain('«Apertura di prova»');
    expect(nome('prova-1', 'Un altro nome')).not.toContain('«');
  });
  it('il nome italiano ha la precedenza, il testo originale resta accettato', () => {
    opn('prova-it', A_Q, 'Test Opening', 'Apertura di test');
    RECORDS.set(A_Q, { ...RECORDS.get(A_Q)!, openings: ['prova-1', 'prova-it'] });
    expect(nome('prova-it', 'Test Opening')).toContain('«Apertura di test»');
    expect(nome('prova-it', undefined)).toContain('«Apertura di test»');
  });
  it('senza i dati dell\'apertura il testo libero è ammesso solo se pulito', () => {
    RECORDS.set(A_Q, { ...RECORDS.get(A_Q)!, openings: ['prova-1', 'prova-it', 'prova-x'] });
    expect(nome('prova-x', 'Difesa Immaginaria')).toContain('«Difesa Immaginaria»');
    for (const cattivo of ['Variante Bc4', 'Gambetto 1.e4', 'Sistema Stockfish', 'Difesa Lichess', 'Mossa e2e4', 'Linea O-O']) {
      expect(nome('prova-x', cattivo), cattivo).not.toContain('«');
    }
    expect(nome('prova-x', '  ')).not.toContain('«');
  });
});

describe('fuori repertorio e puzzle: la frase sola non dà il senso', () => {
  it('«repertorio» e «soluzione» non sono frasi di giudizio', () => {
    NIENTE_(generaSpiegazione('fuori-repertorio', { mossaRepertorio: 'f1b5', frequenza: FATTI_F.frequenza! }, ctx(F_P, 'f1c4')));
    NIENTE_(generaSpiegazione('puzzle', { linea: ['h5f7'], statici: [] }, ctx(E_P, 'h5f7')));
  });
});

function NIENTE_(r: ReturnType<typeof generaSpiegazione>): void {
  expect(r.ok).toBe(false);
  if (!r.ok) expect(r.testo).toBe(ANALISI_NON_DISPONIBILE);
}

describe('fatto mancante: analisi non disponibile', () => {
  const NIENTE = (r: ReturnType<typeof generaSpiegazione>): void => {
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.testo).toBe(ANALISI_NON_DISPONIBILE);
  };
  it('senza fatti, per ogni tipo', () => {
    for (const { tipo, c } of CASI) NIENTE(generaSpiegazione(tipo, {}, c));
  });
  it('senza il fatto che dà il senso (resta una frase sola o nessun giudizio)', () => {
    NIENTE(generaSpiegazione('mossa', { frequenza: FATTI_A.frequenza!, nome: FATTI_A.nome!, nomeTesto: 'Prova' }, ctx(A_P, 'f1c4')));
    NIENTE(generaSpiegazione('errore-avversario', { frequenza: FATTI_B.frequenza! }, ctx(B_P, 'g8f6')));
    NIENTE(generaSpiegazione('confutazione', { frequenza: FATTI_C.frequenza! }, ctx(C_P, 'a7a6')));
    NIENTE(generaSpiegazione('puzzle', { linea: ['h5f7'] }, ctx(E_P, 'h5f7')));
    NIENTE(generaSpiegazione('fuori-repertorio', { mossaRepertorio: 'f1b5' }, ctx(F_P, 'f1c4'))); // una sola frase: la approfondita ne vuole 2
    NIENTE(generaSpiegazione('piano', { linea: D_L }, ctx(D_P)));
  });
  it('pro/contro: manca una delle due metriche, oppure il confronto va nel verso opposto', () => {
    const m = { mia: mt('t1', 'theoryLoad'), altra: mt('t2', 'theoryLoad'), etichettaAltra: 'Altra' };
    NIENTE(generaSpiegazione('pro', { metriche: { ...m, altra: mt('t2', 'solidity') } }, ctx(G_POS)));
    NIENTE(generaSpiegazione('contro', { metriche: m }, ctx(G_POS))); // 42 contro 80: è un pro
    NIENTE(generaSpiegazione('pro', { metriche: { ...m, etichettaAltra: ' ' } }, ctx(G_POS)));
    NIENTE(generaSpiegazione('pro', { metriche: { mia: { ...m.mia, treeId: 'sconosciuto' }, altra: m.altra, etichettaAltra: 'Altra' } }, ctx(G_POS)));
  });
  it('dato assente o troppo poco profondo: il fatto non si conferma e la frase sparisce', () => {
    const poco = rec(play('d4 d5 c4').key, { eval: ev([{ moves: ['e7e6'], cp: 30 }], 10) });
    const pp = play('d4 d5').key;
    rec(pp, { eval: ev([{ moves: ['c2c4'], cp: 30 }], 10) });
    NIENTE(generaSpiegazione('mossa', {
      valutazione: { type: 'valutazione', pos: poco, side: 'w', scale: 'leggero-vantaggio' },
      migliore: { type: 'migliore', pos: pp, uci: 'c2c4' },
    }, ctx(pp, 'c2c4')));
  });
  it('mossa illegale o mancante', () => {
    NIENTE(generaSpiegazione('mossa', FATTI_A, ctx(A_P, 'a1a8')));
    NIENTE(generaSpiegazione('mossa', FATTI_A, ctx(A_P)));
    NIENTE(generaSpiegazione('piano', FATTI_D, ctx(D_P, 'e2e4')));
  });
  it('nessuna fonte indicata', () => {
    NIENTE(generaSpiegazione('mossa', FATTI_A, ctx(A_P, 'f1c4', { src: [] })));
  });
});

describe('frasi non confermate: si tolgono', () => {
  it('un fatto falso toglie la sua frase e non passa nel risultato', () => {
    const falso: FattiSpiegazione = { ...FATTI_A, valutazione: { type: 'valutazione', pos: A_Q, side: 'b', scale: 'vantaggio-decisivo' } };
    const r = generaSpiegazione('mossa', falso, ctx(A_P, 'f1c4'));
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.frasiRifiutate).toBeGreaterThanOrEqual(1);
      expect(r.spiegazione.facts.some((f) => f.type === 'valutazione')).toBe(false);
      controlla(r.spiegazione);
    }
  });
  it('un nome d\'apertura che il verificatore rifiuta (mossa scritta nel nome) toglie solo quella frase', () => {
    const r = generaSpiegazione('mossa', { ...FATTI_A, nomeTesto: 'Variante con Nc3' }, ctx(A_P, 'f1c4'));
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.spiegazione.deep).not.toContain('Nc3');
  });
});

describe('determinismo e varianti', () => {
  it('stessa entrata, stesso testo', () => {
    for (const { tipo, fatti, c } of CASI) {
      const a = ok(tipo, fatti, c);
      const b = ok(tipo, JSON.parse(JSON.stringify(fatti)) as FattiSpiegazione, c);
      expect(b).toEqual(a);
    }
  });
  it('hash: stabile e con valori noti', () => {
    expect(hashDeterministico('')).toBe(0x811c9dc5);
    expect(hashDeterministico('a')).toBe(0xe40c292c);
    expect(indiceVariante('p', 'm', 'x', 2)).toBe(indiceVariante('p', 'm', 'x', 2));
  });
  it('entrate diverse scelgono varianti diverse', () => {
    const base = ['e4 e5', 'd4 d5', 'c4 e5', 'e4 c5', 'd4 Nf6', 'e4 e6', 'Nf3 d5', 'c4 c5', 'e4 d5', 'd4 e6', 'e4 c6', 'd4 f5'];
    const testi = new Set<string>();
    for (const s of base) {
      const p = rec(play(s).key, {});
      const g = new Chess(`${p} 0 1`);
      const m = g.moves({ verbose: true })[0]!;
      const uci = m.from + m.to;
      const q = after(p, uci);
      rec(p, { eval: ev([{ moves: [uci], cp: 10 }]) });
      rec(q, { eval: ev([{ moves: ['a7a6'], cp: 10 }]) });
      const x = ok('mossa', { valutazione: { type: 'valutazione', pos: q, side: 'w', scale: 'equilibrio' }, migliore: { type: 'migliore', pos: p, uci } }, ctx(p, uci));
      testi.add(x.deep.replace(/\[\[l:P:[a-h0-9]+\]\]/g, '').replace(/\[\[f:\d\]\]/g, ''));
    }
    expect(testi.size).toBeGreaterThan(1);
  });
});

describe('spiegazione dal vivo (SPEC 3.10.3)', () => {
  const live = (f: FattiSpiegazione, c: ContestoSpiegazione) => generaSpiegazione('confutazione', f, { ...c, modo: 'dal-vivo' });
  it('usa solo materiale, matto, valutazione e statico', () => {
    const r = live(FATTI_C, ctx(C_P, 'a7a6'));
    expect(r.ok).toBe(true);
    if (r.ok) {
      controlla(r.spiegazione);
      for (const f of r.spiegazione.facts) expect(['materiale', 'matto', 'valutazione', 'statico']).toContain(f.type);
      expect(r.spiegazione.facts.map((f) => f.type)).toEqual(expect.arrayContaining(['materiale', 'valutazione']));
      expect(r.spiegazione.deep).not.toMatch(/errore|peggiora|migliore|%/);
    }
  });
  it('con soli fatti non ammessi (perdita, migliore, frequenza) è "analisi non disponibile"', () => {
    const r = live({ perdita: FATTI_C.perdita!, migliore: FATTI_C.migliore!, frequenza: FATTI_C.frequenza! }, ctx(C_P, 'a7a6'));
    expect(r.ok).toBe(false);
  });
  it('anche mossa ed errore dell\'avversario ignorano minaccia, nome, frequenza, perdita e migliore', () => {
    const r = generaSpiegazione('mossa', FATTI_A, { ...ctx(A_P, 'f1c4'), modo: 'dal-vivo' });
    expect(r.ok).toBe(true);
    if (r.ok) for (const f of r.spiegazione.facts) expect(['materiale', 'matto', 'valutazione', 'statico']).toContain(f.type);
    const e = generaSpiegazione('errore-avversario', FATTI_B, { ...ctx(B_P, 'g8f6'), modo: 'dal-vivo' });
    expect(e.ok).toBe(true);
    if (e.ok) for (const f of e.spiegazione.facts) expect(['materiale', 'matto', 'valutazione', 'statico']).toContain(f.type);
  });
  it('piani e pro/contro non esistono dal vivo', () => {
    expect(generaSpiegazione('piano', FATTI_D, { ...ctx(D_P), modo: 'dal-vivo' }).ok).toBe(false);
    expect(generaSpiegazione('pro', { metriche: { mia: mt('t1', 'theoryLoad'), altra: mt('t2', 'theoryLoad'), etichettaAltra: 'Altra' } }, { ...ctx(G_POS), modo: 'dal-vivo' }).ok).toBe(false);
  });
});

describe('correzioni V1-020 (validazione scacchistica)', () => {
  it('solidità: il testo dice la differenza di valutazione, non il valore della posizione', () => {
    const r = ok('contro', { metriche: { mia: mt('t1', 'solidity'), altra: mt('t2', 'solidity'), etichettaAltra: 'Altra proposta' } }, ctx(G_POS));
    expect(r.deep).toContain('dopo le mosse di partenza la valutazione del computer per te cambia di -0,12 pedoni, contro +0,2 con «Altra proposta»');
    expect(r.deep).not.toMatch(/la posizione vale|punti/);
  });
  it('nessuna frase «a favore/a sfavore» (il lessico non le conferma)', () => {
    for (const v of [0, 1]) {
      const r = ok('pro', { metriche: { mia: mt('t1', 'theoryLoad'), altra: mt('t2', 'theoryLoad'), etichettaAltra: 'Altra' } }, { ...ctx(G_POS), varianteForzata: v });
      expect(r.base + r.deep).not.toMatch(/favore|sfavore/i);
    }
  });
  it('pro/contro come in proposals.ts: differenza sotto la soglia = nessuna frase', () => {
    const NO = (r: ReturnType<typeof generaSpiegazione>): void => expect(r.ok).toBe(false);
    for (const tipo of ['pro', 'contro'] as const) {
      NO(generaSpiegazione(tipo, { metriche: { mia: mt('t1', 'solidity'), altra: mt('t3', 'solidity'), etichettaAltra: 'Altra' } }, ctx(G_POS))); // 1 cp < 30
      NO(generaSpiegazione(tipo, { metriche: { mia: mt('t1', 'coverage5'), altra: mt('t3', 'coverage5'), etichettaAltra: 'Altra' } }, ctx(G_POS))); // 0,02 < 0,05
    }
  });
  it('puzzle: materiale e linea verificati sulla valutazione del motore (senza puzzleId e senza il fatto soluzione) non producono nessuna frase su materiale, matto o linea', () => {
    const conMateriale: FattiSpiegazione = { ...FATTI_E, materiale: { type: 'materiale', base: E_P, side: 'w', line: ['h5f7'], points: 1 } };
    for (const v of [0, 1]) {
      const r = ok('puzzle', conMateriale, { ...ctx(E_P, 'h5f7'), varianteForzata: v });
      const t = r.base + ' ' + r.deep;
      expect(t).toMatch(/tema|forchetta/i);
      expect(t).not.toMatch(/soluzione|giusta|corretta|matto|vince|perde|guadagna|materiale|equivalente|Una linea di gioco|Da qui si può/i);
      expect(t).not.toContain('h5f7');
      expect(r.facts.map((f) => f.type)).toEqual(['tema', 'statico']);
    }
  });
  it('frequenza: il numero stampato è quello dei dati; un fatto oltre 0,05 punti dal dato non produce la frase', () => {
    const f = (percent: number): FattiSpiegazione => ({ ...FATTI_A, frequenza: { ...FATTI_A.frequenza!, percent } });
    const giusto = ok('mossa', f(25), ctx(A_P, 'f1c4'));
    expect(giusto.deep).toMatch(/25% /);
    const vicino = ok('mossa', f(25.04), ctx(A_P, 'f1c4')); // dato 25: si stampa 25
    expect(vicino.deep).toMatch(/25% /);
    expect(vicino.deep).not.toContain('25,04');
    const lontano = ok('mossa', f(25.3), ctx(A_P, 'f1c4')); // il verificatore (±0,5) lo accetterebbe: il modello no
    expect(lontano.deep).not.toMatch(/25(,3)?% /);
    expect(lontano.facts.some((x) => x.type === 'frequenza')).toBe(false);
  });
});

describe('copertura dei tipi di fatto e delle metriche', () => {
  it('ogni metrica, pro o contro, produce un testo che passa la verifica', () => {
    const metriche = ['solidity', 'popularity', 'theoryLoad', 'coverage5', 'S', 'T'] as const;
    for (const m of metriche) {
      const a = mt('t1', m), b = mt('t2', m);
      const piuMeglio = m !== 'theoryLoad';
      const mioMigliore = piuMeglio ? a.value > b.value : a.value < b.value;
      const peggiore = piuMeglio ? a.value < b.value : a.value > b.value;
      if (mioMigliore) ok('pro', { metriche: { mia: a, altra: b, etichettaAltra: 'Altra proposta' } }, ctx(G_POS));
      else if (peggiore) ok('contro', { metriche: { mia: a, altra: b, etichettaAltra: 'Altra proposta' } }, ctx(G_POS));
      else {
        expect(generaSpiegazione('pro', { metriche: { mia: a, altra: b, etichettaAltra: 'Altra' } }, ctx(G_POS)).ok).toBe(false); // pari: nessun pro né contro (S)
      }
    }
  });
  it('fatti statici nella verifica completa: sviluppo e arrocco (indifeso e attacca sono nei test delle varianti)', () => {
    const k = rec(play('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O').key, {});
    const hist = play('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O').uci;
    const p = play('e4 e5 Nf3 Nc6 Bc4 Bc5').key;
    rec(p, { eval: ev([{ moves: ['e1g1'], cp: 20 }]) });
    rec(k, { eval: ev([{ moves: ['g8f6'], cp: 20 }]) });
    const data: ExplainData = { ...DATA, history: (key) => (key === k ? hist : undefined) };
    const f: FattiSpiegazione = {
      valutazione: { type: 'valutazione', pos: k, side: 'w', scale: 'equilibrio' },
      statici: [
        { type: 'statico', pos: k, kind: 'arrocco', params: { lato: 'bianco', stato: 'ha-arroccato' } },
        { type: 'statico', pos: k, kind: 'sviluppo', params: { lato: 'bianco', sviluppati: 2 } },
        { type: 'statico', pos: k, kind: 'sviluppo', params: { lato: 'nero', sviluppati: 2 } },
      ],
    };
    const r = generaSpiegazione('mossa', f, { ...ctx(p, 'e1g1'), data });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(verifyExplanation(r.spiegazione, data, LEX).ok).toBe(true);
      expect(r.spiegazione.deep).toMatch(/ha arroccato/);
    }
  });
});
