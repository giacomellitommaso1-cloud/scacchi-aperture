// Test di core/explain (V1-019). DATI SINTETICI: le valutazioni, le statistiche e gli alberi qui sotto sono inventati per
// provare il codice (non sono contenuti dell'app); le posizioni e le mosse vengono da chess.js.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { positionKey } from '../chess';
import type { Evaluation, Explanation, Fact, PositionRecord, Principle, Puzzle, RepertoireTree, SourceRef } from '../model';
import { registryFrom, validateFact } from '../model';
import type { ProCon } from '../repertoire/proposals';
import {
  analyzeText, countSentences, factsFromProCon, findLooseMove, loadLexicon, parseMarkup, principleOutcome, splitSentences,
  verifyExplanation, verifyFact, wordScaleOf,
} from './index';
import type { ExplainData, Lexicon } from './index';

const TEAM: SourceRef = { id: 'team-text', kind: 'team-text', url: 'https://example.org/team', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0', params: { author: 'team' } };
const CTX = { sources: registryFrom([TEAM]) };

function play(san: string): { key: string; uci: string[] } {
  const g = new Chess();
  const uci: string[] = [];
  for (const s of san.split(/\s+/).filter(Boolean)) {
    const m = g.move(s, { strict: true });
    uci.push(m.from + m.to + (m.promotion ?? ''));
  }
  return { key: positionKey(g.fen()), uci };
}
const ev = (pvs: Evaluation['pvs'], depth = 20): Evaluation => ({ src: 'sintetico', depth, multipv: pvs.length, pvs });

const SCHOLAR = play('e4 e5 Qh5 Nc6 Bc4 Nf6'); // il Bianco ha matto in 1 con Qxf7
const P = SCHOLAR.key;
const ITALIAN = play('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6');

const LEX: Lexicon = loadLexicon(JSON.parse(readFileSync(join(__dirname, '../../../data/manual/lessico-giudizi.json'), 'utf8')), CTX);

const TREE: RepertoireTree = {
  id: 't1', color: 'w', level: 2, params: {}, nodes: [],
  metrics: { solidityCp: -12, popularity: 0.1234, theoryLoad: 42, coverage5: 0.6, S: 0.7, T: 0.25 },
};
const PUZ = { id: 'abc12', themes: ['fork', 'short'] } as unknown as Puzzle;
const PRINCIPLES: Principle[] = [
  { id: 'sviluppo', check: 'sviluppo', text: 'x', status: 'bozza', src: 'team-text' },
  { id: 'sicurezza-re', check: 'sicurezzaRe', text: 'x', status: 'bozza', src: 'team-text' },
  { id: 'indifesi', check: 'pezziIndifesi', text: 'x', status: 'bozza', src: 'team-text' },
  { id: 'stesso-pezzo', check: 'stessoPezzo', text: 'x', status: 'bozza', src: 'team-text' },
];

const IN_CHECK_KEY = '4r1kb/8/8/8/8/8/8/R3K3 w - -'; // il Bianco al tratto è sotto scacco e la torre a1 è attaccata

const RECORDS: Record<string, PositionRecord> = {
  [P]: {
    key: P,
    openings: ['op1'],
    eval: ev([{ moves: ['h5f7'], mate: 1 }, { moves: ['c4f7'], cp: 100 }]),
    threat: ev([{ moves: ['f6h5', 'c4f7'], cp: -800 }]),
    stats: { 2: { src: 's', games: 1000, white: 500, draws: 100, black: 400, moves: [{ uci: 'h5f7', games: 250, white: 250, draws: 0, black: 0 }], otherGames: 0 } },
  },
  [positionKey(new Chess().fen())]: { key: positionKey(new Chess().fen()), eval: ev([{ moves: ['e2e4'], cp: 35 }]) },
};
const DATA: ExplainData = {
  position: (k) => RECORDS[k],
  tree: (id) => (id === 't1' ? TREE : undefined),
  puzzle: (id) => (id === 'abc12' ? PUZ : undefined),
  principle: (id) => PRINCIPLES.find((p) => p.id === id),
  history: (k) => (k === ITALIAN.key ? ITALIAN.uci : k === P ? SCHOLAR.uci : undefined),
};

const base = (over: Partial<Explanation> & Pick<Explanation, 'base' | 'facts'>): Explanation => ({
  pos: P, move: 'h5f7', type: 'mossa', author: 'auto', deep: `${over.base} Poi si continua.`, src: ['team-text'], template: 'test@1', ...over,
});
const F_MATTO: Fact = { type: 'matto', base: P, side: 'w', inN: 1 };
const reasons = (r: { issues: { reason: string }[] }): string => r.issues.map((i) => i.reason).join(' | ');

describe('markup e frasi', () => {
  it('parser: testo, linee, fatti; errori di formato', () => {
    const r = parseMarkup('Gioca [[l:P:e2e4 e7e5]] [[f:2]].');
    expect(r.errors).toEqual([]);
    expect(r.tokens.map((t) => t.kind)).toEqual(['text', 'line', 'text', 'fact', 'text']);
    expect(parseMarkup('[[l:P:e2e9]]').errors.length).toBe(1);
    expect(parseMarkup('[[x:1]]').errors.length).toBe(1);
    expect(parseMarkup('aperta [[f:1').errors.length).toBe(1);
  });
  it('conteggio delle frasi: riferimenti dopo il punto e decimali non creano frasi', () => {
    expect(countSentences('Una. Due! Tre?')).toBe(3);
    expect(countSentences('Valutazione 0.5 per il Bianco. [[f:1]]')).toBe(1);
    expect(countSentences('Linea [[l:P:e2e4]]. [[l:P:e2e4]]')).toBe(1);
    expect(splitSentences(parseMarkup('Ciao [[f:1]]. Mondo').tokens).map((s) => s.facts)).toEqual([[1], []]);
  });
  it('mosse scritte fuori dal markup', () => {
    for (const t of ['Qxf7 matto', 'gioca e2e4', 'poi Nf3', 'poi Cf3', 'dopo exd5', 'O-O subito', '1. e4 e5', 'e8=Q']) expect(findLooseMove(t), t).toBeDefined();
    for (const t of ['la casa e4 è centrale', 'il pedone in d5', 'colonna a']) expect(findLooseMove(t), t).toBeUndefined();
  });
  it('scala a parole', () => {
    expect(wordScaleOf(29)).toBe('equilibrio');
    expect(wordScaleOf(-29)).toBe('equilibrio');
    expect(wordScaleOf(30)).toBe('leggero-vantaggio');
    expect(wordScaleOf(100)).toBe('vantaggio-chiaro');
    expect(wordScaleOf(300)).toBe('vantaggio-decisivo');
    expect(wordScaleOf(-300)).toBeUndefined();
  });
});

describe('spiegazioni valide', () => {
  it('matto in 1 con linea legale e fatto vero', () => {
    const x = base({ base: 'Il Bianco dà matto in una mossa [[f:1]]. La mossa è [[l:P:h5f7]] [[f:2]].', facts: [F_MATTO, { type: 'migliore', pos: P, uci: 'h5f7' }] });
    const r = verifyExplanation(x, DATA, LEX);
    expect(reasons(r)).toBe('');
    expect(r.ok).toBe(true);
    expect(r.sentences.base).toBe(2);
  });
  it('linea da Q (dopo la mossa spiegata)', () => {
    const x = base({ base: 'Dopo la presa il Re nero non ha case [[l:Q:e8f7]].', facts: [] });
    expect(verifyExplanation(x, DATA, LEX).issues.map((i) => i.reason).join()).toContain('illegal'); // il Re nero è sotto matto: Rxf7 non è legale
    const y = base({ base: 'La donna arriva con [[l:P:h5f7]].', facts: [] });
    expect(verifyExplanation(y, DATA, LEX).ok).toBe(true);
  });
  it('frase senza giudizi non richiede fatti', () => {
    const x = base({ base: 'Il Bianco porta la donna in avanti [[l:P:h5f7]].', facts: [] });
    expect(verifyExplanation(x, DATA, LEX).ok).toBe(true);
  });
  it('giudizio confermato da un fatto del tipo giusto (valutazione, materiale, minaccia, perdita)', () => {
    const facts: Fact[] = [
      { type: 'materiale', base: P, line: ['h5f7'], side: 'w', points: 1 },
      { type: 'minaccia', pos: P, uci: 'f6h5', effect: 'materiale' },
      { type: 'perdita', pos: P, uci: 'c4f7', minCp: 1000 },
      { type: 'valutazione', pos: P, side: 'w', scale: 'vantaggio-decisivo' },
    ];
    const x = base({ base: 'Il Bianco vince un pedone [[f:1]]. Il Nero minaccia la donna [[f:2]]. Giocare [[l:P:c4f7]] è un errore [[f:3]]. Il vantaggio è decisivo [[f:4]].', facts });
    const r = verifyExplanation(x, DATA, LEX);
    expect(reasons(r)).toBe('');
  });
});

describe('rifiuti', () => {
  it('mossa illegale nel markup', () => {
    const x = base({ base: 'Il Bianco muove [[l:P:e2e4]].', facts: [] }); // e2e4: il pedone è già in e4
    const r = verifyExplanation(x, DATA, LEX);
    expect(r.ok).toBe(false);
    expect(reasons(r)).toContain('mossa illegale e2e4');
  });
  it('mossa illegale a metà linea e base sconosciuta', () => {
    expect(verifyExplanation(base({ base: 'Linea [[l:P:h5f7 h5f7]].', facts: [] }), DATA, LEX).ok).toBe(false);
    expect(verifyExplanation(base({ base: 'Linea [[l:P:h5f7]].', move: undefined, facts: [] }), DATA, LEX).ok).toBe(true);
    expect(verifyExplanation(base({ base: 'Linea [[l:Q:e8f8]].', move: undefined, facts: [] }), DATA, LEX).ok).toBe(false);
  });
  it('fatto falso', () => {
    const x = base({ base: 'Il Bianco dà matto in due mosse [[f:1]].', facts: [{ type: 'matto', base: P, side: 'w', inN: 2 }] });
    const r = verifyExplanation(x, DATA, LEX);
    expect(r.ok).toBe(false);
    expect(reasons(r)).toContain('fatto falso');
  });
  it('frase con un giudizio senza fatto', () => {
    const x = base({ base: 'Il Bianco vince un pedone.', facts: [F_MATTO] });
    const r = verifyExplanation(x, DATA, LEX);
    expect(r.ok).toBe(false);
    expect(reasons(r)).toContain('giudizio');
  });
  it('giudizio con un fatto di tipo sbagliato o falso', () => {
    const freq: Fact = { type: 'frequenza', pos: P, level: 2, uci: 'h5f7', percent: 25 };
    expect(verifyFact(freq, DATA).ok).toBe(true);
    const x = base({ base: 'Il Bianco vince un pedone [[f:1]].', facts: [freq] }); // la frequenza non prova che si vince
    expect(verifyExplanation(x, DATA, LEX).ok).toBe(false);
    const y = base({ base: 'Il Bianco vince un pedone [[f:1]].', facts: [{ type: 'materiale', base: P, line: ['h5f7'], side: 'w', points: 3 }] });
    expect(verifyExplanation(y, DATA, LEX).ok).toBe(false);
  });
  it('chiusure giro 3: lato del materiale, pronomi senza colore, "in più"/"in meno", gradi con lato', () => {
    const mat: Fact = { type: 'materiale', base: P, line: ['h5f7'], side: 'w', points: 1 };
    expect(verifyExplanation(base({ base: 'Il Bianco vince un pedone [[f:1]].', facts: [mat] }), DATA, LEX).ok).toBe(true);
    expect(verifyExplanation(base({ base: 'Il Nero vince un pedone [[f:1]].', facts: [mat] }), DATA, LEX).ok).toBe(false);
    expect(verifyExplanation(base({ base: 'L\'avversario vince un pedone [[f:1]].', facts: [mat] }), DATA, LEX).ok).toBe(false);
    expect(verifyExplanation(base({ base: 'Il Bianco ha un pedone in più.', facts: [] }), DATA, LEX).ok).toBe(false);
    expect(verifyExplanation(base({ base: 'Il Bianco ha un pedone in più [[f:1]].', facts: [mat] }), DATA, LEX).ok).toBe(true);
    expect(verifyExplanation(base({ base: 'Il Bianco ha un pedone in meno [[f:1]].', facts: [mat] }), DATA, LEX).ok).toBe(false);
    expect(LEX.entries.find((e) => e.root === 'chiar')?.lato).toBe('favorito');
  });
  it('mossa scritta fuori dal markup, riferimento a un fatto inesistente, nome di fonte, troppe frasi', () => {
    expect(verifyExplanation(base({ base: 'Il Bianco gioca Qxf7.', facts: [] }), DATA, LEX).ok).toBe(false);
    expect(verifyExplanation(base({ base: 'Il Bianco avanza [[f:3]].', facts: [] }), DATA, LEX).ok).toBe(false);
    expect(verifyExplanation(base({ base: 'Lo dice Stockfish.', facts: [] }), DATA, LEX).ok).toBe(false);
    expect(verifyExplanation(base({ base: 'Uno. Due. Tre. Quattro. Cinque.', facts: [] }), DATA, LEX).ok).toBe(false);
    expect(verifyExplanation(base({ base: 'Uno.', author: 'coach', facts: [] }), DATA, LEX).ok).toBe(false); // il coach: almeno 2 frasi
  });
  it('mossa spiegata illegale e fatto mal formato', () => {
    expect(verifyExplanation(base({ base: 'Va bene.', move: 'e2e4', facts: [] }), DATA, LEX).ok).toBe(false);
    const x = base({ base: 'Va bene.', facts: [{ type: 'matto', base: P, side: 'w', inN: 0 }] });
    expect(verifyExplanation(x, DATA, LEX).ok).toBe(false);
  });
  it('dati assenti o poco profondi non confermano', () => {
    const shallow: ExplainData = { ...DATA, position: (k) => (k === P ? { key: P, eval: ev([{ moves: ['h5f7'], mate: 1 }], 12) } : undefined) };
    expect(verifyFact(F_MATTO, shallow).ok).toBe(false);
    expect(verifyFact(F_MATTO, { ...shallow, minDepth: 10 }).ok).toBe(false); // minDepth non abbassa il minimo di SPEC (18)
    expect(verifyFact(F_MATTO, { ...shallow, minDepth: 12 }).ok).toBe(false);
    expect(verifyFact(F_MATTO, { position: () => undefined }).ok).toBe(false);
  });
});

describe('tipi di fatto', () => {
  const cases: [string, Fact, boolean][] = [
    ['valutazione vera', { type: 'valutazione', pos: P, side: 'w', scale: 'vantaggio-decisivo' }, true],
    ['valutazione dal lato sbagliato', { type: 'valutazione', pos: P, side: 'b', scale: 'vantaggio-decisivo' }, false],
    ['valutazione equilibrio falsa', { type: 'valutazione', pos: P, side: 'w', scale: 'equilibrio' }, false],
    ['migliore falsa', { type: 'migliore', pos: P, uci: 'c4f7' }, false],
    ['perdita vera (MultiPV)', { type: 'perdita', pos: P, uci: 'c4f7', minCp: 1000 }, true],
    ['perdita troppo grande', { type: 'perdita', pos: P, uci: 'c4f7', minCp: 1_000_000 }, false],
    ['perdita senza dati sulla mossa', { type: 'perdita', pos: P, uci: 'a2a3', minCp: 10 }, false],
    ['materiale: la linea è solo della seconda PV', { type: 'materiale', base: P, line: ['c4f7'], side: 'w', points: 1 }, false],
    ['materiale: linea che il motore non ha', { type: 'materiale', base: P, line: ['h5h7'], side: 'w', points: 0 }, false],
    ['materiale: lato sbagliato', { type: 'materiale', base: P, line: ['h5f7'], side: 'b', points: 1 }, false],
    ['matto di altro lato', { type: 'matto', base: P, side: 'b', inN: 1 }, false],
    ['minaccia di materiale', { type: 'minaccia', pos: P, uci: 'f6h5', effect: 'materiale' }, true],
    ['minaccia di matto falsa', { type: 'minaccia', pos: P, uci: 'f6h5', effect: 'matto' }, false],
    ['frequenza entro 0,5', { type: 'frequenza', pos: P, level: 2, uci: 'h5f7', percent: 25.4 }, true],
    ['frequenza fuori tolleranza', { type: 'frequenza', pos: P, level: 2, uci: 'h5f7', percent: 26 }, false],
    ['frequenza di un livello senza dati', { type: 'frequenza', pos: P, level: 3, uci: 'h5f7', percent: 25 }, false],
    ['risultati veri', { type: 'risultati', pos: P, level: 2, white: 50, draws: 10, black: 40 }, true],
    ['risultati falsi', { type: 'risultati', pos: P, level: 2, white: 60, draws: 0, black: 40 }, false],
    ['nome dall’elenco della posizione', { type: 'nome', pos: P, openingId: 'op1' }, true],
    ['nome sconosciuto', { type: 'nome', pos: P, openingId: 'op9' }, false],
    ['tema vero', { type: 'tema', puzzleId: 'abc12', theme: 'fork' }, true],
    ['tema falso', { type: 'tema', puzzleId: 'abc12', theme: 'pin' }, false],
    ['metrica vera', { type: 'metrica', treeId: 't1', metric: 'theoryLoad', value: 42 }, true],
    ['metrica solidità in cp', { type: 'metrica', treeId: 't1', metric: 'solidity', value: -12 }, true],
    ['metrica falsa', { type: 'metrica', treeId: 't1', metric: 'S', value: 0.9 }, false],
    ['metrica di un albero ignoto', { type: 'metrica', treeId: 'zz', metric: 'S', value: 0.7 }, false],
    ['statico: sviluppo vero', { type: 'statico', pos: P, kind: 'sviluppo', params: { lato: 'bianco', sviluppati: 1 } }, true],
    ['statico: sviluppo falso', { type: 'statico', pos: P, kind: 'sviluppo', params: { lato: 'bianco', sviluppati: 3 } }, false],
    ['statico: attacca', { type: 'statico', pos: P, kind: 'attacca', params: { da: 'f6', a: 'h5' } }, true],
    ['statico: attacca falso', { type: 'statico', pos: P, kind: 'attacca', params: { da: 'c4', a: 'h5' } }, false],
    ['statico: centro (pedone e4)', { type: 'statico', pos: P, kind: 'centro', params: { lato: 'bianco', casa: 'e4' } }, true],
    ['statico: parametri in più', { type: 'statico', pos: P, kind: 'centro', params: { lato: 'bianco', casa: 'e4', x: 1 } }, false],
    ['statico: f7 non è «senza difensori»: la protegge il re', { type: 'statico', pos: P, kind: 'indifeso', params: { casa: 'f7' } }, false],
    ['statico: f7 non si può riprendere (la presa della donna dà scacco)', { type: 'statico', pos: P, kind: 'non-ripreso', params: { casa: 'f7', da: 'h5', motivo: 'scacco' } }, true],
    ['statico: non-ripreso con il motivo sbagliato', { type: 'statico', pos: P, kind: 'non-ripreso', params: { casa: 'f7', da: 'h5', motivo: 'solo-re' } }, false],
    ['statico: la torre a8 ha un difensore sicuro? no, nessuno la attacca', { type: 'statico', pos: P, kind: 'indifeso', params: { casa: 'a8' } }, false],
    ['principio: sviluppo', { type: 'principio', pos: P, id: 'sviluppo', outcome: 'bianco:sviluppati=1' }, true],
    ['principio: esito falso', { type: 'principio', pos: P, id: 'sviluppo', outcome: 'bianco:sviluppati=2' }, false],
    ['principio: esito mal formato', { type: 'principio', pos: P, id: 'sviluppo', outcome: 'bene' }, false],
    ['principio sconosciuto', { type: 'principio', pos: P, id: 'boh', outcome: 'bianco:sviluppati=1' }, false],
  ];
  for (const [name, f, expected] of cases) {
    it(name, () => {
      expect(validateFact(f)).toEqual([]);
      const r = verifyFact(f, DATA);
      expect(r.ok, r.ok ? '' : r.reason).toBe(expected);
    });
  }
});

describe('limiti dei principi (V1-004)', () => {
  const data: ExplainData = { ...DATA, position: (k) => (k === IN_CHECK_KEY ? { key: IN_CHECK_KEY } : DATA.position(k)) };
  it('con determinabile: false "indifeso" non si verifica e la frase è rifiutata', () => {
    const f: Fact = { type: 'statico', pos: IN_CHECK_KEY, kind: 'indifeso', params: { casa: 'a1' } };
    const r = verifyFact(f, data);
    expect(r.ok).toBe(false);
    expect(r.ok ? '' : r.reason).toContain('non determinabile');
    const x: Explanation = { pos: IN_CHECK_KEY, type: 'piano', author: 'auto', base: 'La torre in a1 è indifesa [[f:1]].', deep: 'La torre in a1 è indifesa [[f:1]]. Il Bianco è sotto scacco.', facts: [f], src: ['team-text'], template: 't@1' };
    const rr = verifyExplanation(x, data, LEX);
    expect(rr.ok).toBe(false);
    expect(reasons(rr)).toContain('non determinabile');
  });
  it('il numero di pezzi indifesi non vale se il lato non è determinabile', () => {
    expect(principleOutcome('pezziIndifesi', IN_CHECK_KEY, 'bianco', 'numero')).toBeUndefined();
    expect(principleOutcome('pezziIndifesi', P, 'bianco', 'numero')).toBe('bianco:numero=2');
  });
  const castleKey = '4k3/8/8/8/8/8/8/5RK1 b - -';
  const dataC: ExplainData = { ...DATA, position: (k) => (k === castleKey ? { key: castleKey } : DATA.position(k)) };
  it('postoArrocco non vale come "ha arroccato"', () => {
    const posto: Fact = { type: 'statico', pos: castleKey, kind: 'arrocco', params: { lato: 'bianco', stato: 'posto-corto' } };
    const ha: Fact = { type: 'statico', pos: castleKey, kind: 'arrocco', params: { lato: 'bianco', stato: 'ha-arroccato' } };
    expect(verifyFact(posto, dataC).ok).toBe(true);
    expect(verifyFact(ha, dataC).ok).toBe(false); // nessuna storia: non si sa
    const x: Explanation = { pos: castleKey, type: 'piano', author: 'auto', base: 'Il Bianco ha arroccato [[f:1]].', deep: 'Il Bianco ha arroccato [[f:1]]. Bene.', facts: [posto], src: ['team-text'], template: 't@1' };
    const r = verifyExplanation(x, dataC, LEX);
    expect(r.ok).toBe(false); // il fatto posto-corto non conferma "arroccato"
    expect(reasons(r)).toContain('giudizio');
  });
  it('"ha arroccato" con la storia vera sì; con una storia che non arriva alla posizione no', () => {
    const ha: Fact = { type: 'statico', pos: ITALIAN.key, kind: 'arrocco', params: { lato: 'bianco', stato: 'ha-arroccato' } };
    expect(verifyFact(ha, DATA).ok).toBe(true);
    expect(verifyFact({ ...ha, params: { lato: 'nero', stato: 'ha-arroccato' } }, DATA).ok).toBe(false);
    const x: Explanation = { pos: ITALIAN.key, type: 'piano', author: 'auto', base: 'Il Bianco ha arroccato [[f:1]].', deep: 'Il Bianco ha arroccato [[f:1]]. Il Nero no.', facts: [ha], src: ['team-text'], template: 't@1' };
    expect(reasons(verifyExplanation(x, DATA, LEX))).toBe('');
    expect(verifyFact(ha, { ...DATA, history: () => SCHOLAR.uci }).ok).toBe(false);
    const sp: Fact = { type: 'principio', pos: ITALIAN.key, id: 'sicurezza-re', outcome: 'bianco:ha-arroccato=si' };
    expect(verifyFact(sp, DATA).ok).toBe(true);
    expect(verifyFact(sp, { ...DATA, history: undefined }).ok).toBe(false);
  });
  it('stesso pezzo richiede la storia', () => {
    const f: Fact = { type: 'principio', pos: SCHOLAR.key, id: 'stesso-pezzo', outcome: 'bianco:occorrenze=0' };
    expect(verifyFact(f, DATA).ok).toBe(true);
    expect(verifyFact(f, { ...DATA, history: undefined }).ok).toBe(false);
  });
});

describe('metriche d’albero e pro/contro (da V1-016)', () => {
  it('i fatti di un ProCon diventano fatti metrica verificabili', () => {
    const pc = {
      evidence: [
        { kind: 'metrica', treeId: 't1', metric: 'theoryLoad', value: 42 },
        { kind: 'metrica', treeId: 'zz', metric: 'theoryLoad', value: 99 },
        { kind: 'nodi', what: 'mie-posizioni', count: 42 },
      ],
    } as unknown as ProCon;
    const facts = factsFromProCon(pc);
    expect(facts).toHaveLength(2);
    expect(verifyFact(facts[0]!, DATA).ok).toBe(true);
    expect(verifyFact(facts[1]!, DATA).ok).toBe(false); // albero che non esiste nei dati
  });
  it('un pro con testo di confronto e fatto metrica passa; senza il fatto no', () => {
    const f: Fact = { type: 'metrica', treeId: 't1', metric: 'theoryLoad', value: 42 };
    const pos = P;
    const okx: Explanation = { pos, type: 'pro', author: 'auto', base: 'Ci sono 42 posizioni da imparare, meno di altre scelte [[f:1]].', deep: 'Ci sono 42 posizioni da imparare, meno di altre scelte [[f:1]]. Il carico di teoria è contenuto.', facts: [f], src: ['team-text'], template: 'pro@1' };
    expect(reasons(verifyExplanation(okx, DATA, LEX))).toBe('');
    expect(verifyFact({ ...f, value: 43 }, DATA).ok).toBe(false);
  });
});

describe('lessico dei giudizi', () => {
  it('il file del progetto è valido, in bozza, fonte team-text, e riconosce le radici di SPEC 3.8', () => {
    const roots = LEX.entries.map((e) => e.root);
    for (const r of ['vince', 'guadagn', 'perd', 'matto', 'minacc', 'vantagg', 'decisiv', 'error', 'svist', 'trappol', 'pari', 'miglior', 'peggior', 'punibil']) expect(roots, r).toContain(r);
    expect(LEX.entries.every((e) => e.status === 'bozza' && e.src === 'team-text')).toBe(true);
  });
  it('un lessico non valido è rifiutato', () => {
    expect(() => loadLexicon({ formatVersion: 1, roots: [{ root: 'x' }] }, CTX)).toThrow();
    expect(() => loadLexicon({ formatVersion: 1, roots: [] }, CTX)).toThrow();
  });
  it('parole con accento e maiuscole', () => {
    const c = { pos: P, facts: [] as Fact[], factOk: [] as boolean[], lexicon: LEX };
    expect(analyzeText('PERDITA di un pedone.', c).ok).toBe(false);
    expect(analyzeText('Il pedone avanza.', c).ok).toBe(true);
  });
});

// ---- V1-019, giro 2: rigore del guardiano della Regola n.1 ---------------------------------------------------------
describe('giro 2: il giudizio è confermato dal CONTENUTO del fatto (punto 1)', () => {
  const ok = (text: string, facts: Fact[], good = facts.map(() => true)) => analyzeText(text, { pos: P, facts, factOk: good, lexicon: LEX });
  const EQ: Fact = { type: 'valutazione', pos: P, side: 'w', scale: 'equilibrio' };
  const THREAT_MAT: Fact = { type: 'minaccia', pos: P, uci: 'f6h5', effect: 'materiale' };
  it('"vantaggio decisivo" non passa con una valutazione di equilibrio; "pari" sì', () => {
    expect(ok('Il vantaggio è decisivo [[f:1]].', [EQ]).ok).toBe(false);
    expect(ok('La posizione è pari [[f:1]].', [EQ]).ok).toBe(true);
    expect(ok('Il Bianco ha un vantaggio [[f:1]].', [EQ]).ok).toBe(false);
    expect(ok('Il Bianco ha un vantaggio chiaro [[f:1]].', [{ ...EQ, scale: 'vantaggio-chiaro' }]).ok).toBe(true);
    expect(ok('Il vantaggio è decisivo [[f:1]].', [{ ...EQ, scale: 'vantaggio-chiaro' }]).ok).toBe(false);
  });
  it('"matto" non passa con una minaccia materiale', () => {
    expect(ok('Il Nero minaccia il matto [[f:1]].', [THREAT_MAT]).ok).toBe(false);
    expect(ok('Il Nero minaccia il matto [[f:1]].', [{ ...THREAT_MAT, effect: 'matto' }]).ok).toBe(true);
    expect(ok('Il Bianco minaccia il matto [[f:1]].', [{ ...THREAT_MAT, effect: 'matto' }]).ok).toBe(false); // la minaccia è del Nero
  });
  it('"guadagna" non passa con 0 punti o con il materiale a favore dell\'altro lato', () => {
    const m: Fact = { type: 'materiale', base: P, line: ['h5f7'], side: 'w', points: 1 };
    expect(ok('Il Bianco guadagna un pedone [[f:1]].', [m]).ok).toBe(true);
    expect(ok('Il Bianco guadagna un pedone [[f:1]].', [{ ...m, points: 0 }]).ok).toBe(false);
    expect(ok('Il Nero guadagna un pedone [[f:1]].', [m]).ok).toBe(false); // il fatto favorisce il Bianco
    // Fatto VERO per il Nero: il Nero cattura un pedone (FEN reale, linea legale); un saldo diverso dalla linea non è accettato.
    const mb: Fact = { type: 'materiale', base: '4k3/8/8/3p4/4P3/8/8/4K3 b - -', line: ['d5e4'], side: 'b', points: 1 };
    expect(ok('Il Nero guadagna un pedone [[f:1]].', [mb]).ok).toBe(true);
    expect(ok('Il Bianco perde un pedone [[f:1]].', [mb]).ok).toBe(true);
    expect(ok('Il Nero guadagna un pedone [[f:1]].', [{ ...m, side: 'b' }]).ok).toBe(false); // fatto incoerente con la linea
    expect(ok('Il Bianco perde un pedone [[f:1]].', [m]).ok).toBe(false);
  });
});

describe('giro 2: perdita, materiale, minaccia (punti 2-4)', () => {
  it('perdita con minimo 0 o sotto la tolleranza minima è rifiutata (la mossa migliore non è un errore)', () => {
    const best: Fact = { type: 'perdita', pos: P, uci: 'h5f7', minCp: 0 };
    expect(verifyFact(best, DATA).ok).toBe(false);
    expect(verifyFact({ ...best, minCp: 9 }, DATA).ok).toBe(false);
    expect(verifyFact({ ...best, minCp: 10 }, DATA).ok).toBe(false); // la perdita della migliore è 0
    expect(verifyFact({ type: 'perdita', pos: P, uci: 'c4f7', minCp: 10 }, DATA).ok).toBe(true);
  });
  it('un errore richiede un minimo sopra la soglia dei "solidi"', () => {
    const c = { pos: P, factOk: [true], lexicon: LEX };
    expect(analyzeText('È un errore [[f:1]].', { ...c, facts: [{ type: 'perdita', pos: P, uci: 'c4f7', minCp: 20 }] }).ok).toBe(false);
    expect(analyzeText('È un errore [[f:1]].', { ...c, facts: [{ type: 'perdita', pos: P, uci: 'c4f7', minCp: 100 }] }).ok).toBe(true);
  });
  const Q2 = play('e4 d5');
  const rec2: PositionRecord = { key: Q2.key, eval: ev([{ moves: ['e4d5', 'd8d5', 'b1c3'], cp: 0 }, { moves: ['b1c3'], cp: -5 }]) };
  const d2: ExplainData = { ...DATA, position: (k) => (k === Q2.key ? rec2 : DATA.position(k)) };
  it('materiale: "Dxd5 +1" non passa se la PV continua con la ricattura; con la ricattura (0) sì', () => {
    expect(verifyFact({ type: 'materiale', base: Q2.key, line: ['e4d5'], side: 'w', points: 1 }, d2).ok).toBe(false);
    expect(verifyFact({ type: 'materiale', base: Q2.key, line: ['e4d5', 'd8d5'], side: 'w', points: 0 }, d2).ok).toBe(true);
    expect(verifyFact({ type: 'materiale', base: Q2.key, line: ['e4d5', 'd8d5', 'b1c3'], side: 'w', points: 0 }, d2).ok).toBe(true);
    expect(verifyFact({ type: 'materiale', base: Q2.key, line: ['b1c3'], side: 'w', points: 0 }, d2).ok).toBe(false); // solo nella seconda PV
  });
  it('minaccia di materiale: una sola semimossa non basta; serve il guadagno di TACTIC_GAIN.points', () => {
    const one: ExplainData = { ...DATA, position: (k) => (k === P ? { ...RECORDS[P]!, threat: ev([{ moves: ['f6h5'], cp: -800 }]) } : undefined) };
    const f: Fact = { type: 'minaccia', pos: P, uci: 'f6h5', effect: 'materiale' };
    expect(verifyFact(f, DATA).ok).toBe(true);
    expect(verifyFact(f, one).ok).toBe(false);
    const pawn: ExplainData = { ...DATA, position: (k) => (k === P ? { ...RECORDS[P]!, threat: ev([{ moves: ['f6e4', 'c4f7'], cp: 0 }]) } : undefined) };
    expect(verifyFact({ ...f, uci: 'f6e4' }, pawn).ok).toBe(false); // il Nero prende un pedone e perde un pedone: guadagno 0
  });
});

describe('giro 2: testo (punti 5-8, 10, 11, 14, 16)', () => {
  const c = { pos: P, facts: [{ type: 'matto', base: P, side: 'w', inN: 1 }] as Fact[], factOk: [true], lexicon: LEX };
  const run = (t: string) => analyzeText(t, c);
  it('"1. e4 e5" non si spezza dopo il numero di mossa (analyzeText)', () => {
    expect(run('Si gioca 1. e4 e5 e poi si sviluppa.').ok).toBe(false);
    expect(countSentences('Si gioca 1. e4 e5 e poi si sviluppa.')).toBe(1);
    expect(run('Si gioca 1. [[l:P:h5f7]] come prima mossa.').count).toBe(1);
  });
  it('mosse scritte in altre forme sono rifiutate', () => {
    for (const t of ['e2-e4', '♘f3', 'nf3', 'Cf3', 'Tf1', 'Dd1', 'Ad3', 'Rg1', 'O-O', '0-0', 'o-o', 'O–O', 'O-O-O', 'Ｎｆ３', 'e4+', 'va in f3', 'porta il cavallo in e5']) {
      expect(findLooseMove(t), t).toBeDefined();
      expect(run(`Il Bianco muove ${t} ora.`).ok, t).toBe(false);
    }
    for (const t of ['la casa e4', 'una torre in a1', 'Il Bianco ha la colonna e aperta']) expect(findLooseMove(t), t).toBeUndefined();
  });
  it('verbi di mossa: arrocca e cattura richiedono un fatto', () => {
    expect(run('Il Bianco arrocca subito.').ok).toBe(false);
    expect(run('Il Bianco cattura il pedone.').ok).toBe(false);
    expect(run('Il Bianco regala un pedone.').ok).toBe(false);
    expect(run('Il Bianco sacrifica la donna.').ok).toBe(false);
  });
  it('normalizzazione: invisibili, larghezza piena, omoglifi cirillici e greci', () => {
    expect(run('Il Bianco vin\u200Bce un pedone.').ok).toBe(false);
    expect(run('Il Bianco vin\u00ADce un pedone.').ok).toBe(false);
    expect(run('Il Bianco ｖｉｎｃｅ un pedone.').ok).toBe(false);
    expect(run('Il Bianco vinсe un pedone.').ok).toBe(false); // с cirillica
    expect(run('Il Bianco gioca la mossa \u0430\u0431.').ok).toBe(false);
    expect(run('Il Bianco non \u03bfsa.').ok).toBe(false); // omicron greca
    expect(run('Il pedone avanza con calma.').ok).toBe(true);
  });
  it('negazione: "non vince", "nessuna minaccia", "senza vantaggio", "né"', () => {
    const m: Fact = { type: 'materiale', base: P, line: ['h5f7'], side: 'w', points: 1 };
    const cm = { pos: P, facts: [m], factOk: [true], lexicon: LEX };
    expect(analyzeText('Il Bianco vince un pedone [[f:1]].', cm).ok).toBe(true);
    for (const t of ['Il Bianco non vince un pedone [[f:1]].', 'Il Bianco non solo vince un pedone [[f:1]].', 'Nessuna minaccia [[f:1]].', 'Senza vantaggio [[f:1]].', 'Né vantaggio [[f:1]].', 'Mai guadagna [[f:1]].']) {
      expect(analyzeText(t, cm).ok, t).toBe(false);
    }
    expect(analyzeText('Il Bianco ne guadagna uno [[f:1]].', cm).ok).toBe(true); // "ne" pronome non nega
  });
  it('numeri fuori dal markup richiedono un fatto nella frase; le case e le linee no', () => {
    expect(run('Il 70% delle partite continua così.').ok).toBe(false);
    expect(run('Il valore è +1.5 per il Bianco.').ok).toBe(false);
    expect(run('Ci sono 300 partite.').ok).toBe(false);
    expect(run('Ci sono 300 partite [[f:1]].').ok).toBe(true);
    expect(run('Il 70 per cento delle partite.').ok).toBe(false);
    expect(run('Il pedone in e4 controlla d5.').ok).toBe(true);
    expect(run('La linea [[l:P:h5f7]] è forte.').ok).toBe(true);
  });
  it('un [[f:n]] dopo il punto appartiene alla frase precedente anche se segue altro testo', () => {
    const s = splitSentences(parseMarkup('Il Bianco dà matto. [[f:1]] Poi il Nero muove.').tokens);
    expect(s.map((x) => x.facts)).toEqual([[1], []]);
    const m = { pos: P, facts: [{ type: 'matto', base: P, side: 'w', inN: 1 }] as Fact[], factOk: [true], lexicon: LEX };
    expect(analyzeText('Il Bianco dà matto. [[f:1]] Poi il Nero muove.', m).ok).toBe(true);
    expect(analyzeText('Poi il Nero muove. Il Bianco dà matto. [[f:1]] Fine.', m).ok).toBe(true);
    expect(analyzeText('Il Bianco dà matto. Poi il Nero muove. [[f:1]]', m).ok).toBe(false); // il fatto va alla seconda frase
  });
  it('le abbreviazioni non spezzano le frasi', () => {
    expect(countSentences('Ci sono idee, ecc. Poi si sviluppa.')).toBe(1);
    expect(countSentences('Vale per es. il centro. Poi.')).toBe(2);
    expect(countSentences('Come p.es. il centro. Poi.')).toBe(2);
    expect(countSentences('Una frase. Un\'altra.')).toBe(2);
  });
  it('parseMarkup rifiuta testi oltre maxExplanationChars anche da solo', () => {
    expect(parseMarkup('a'.repeat(10_001)).errors.length).toBe(1);
    expect(parseMarkup('a'.repeat(10_000)).errors).toEqual([]);
  });
});

describe('giro 2: lessico (punto 9)', () => {
  const run = (t: string) => analyzeText(t, { pos: P, facts: [], factOk: [], lexicon: LEX });
  it('varianti', () => {
    for (const w of ['vincono', 'vinse', 'vincita', 'vincente', 'perso', 'persa', 'perde', 'arrocca', 'arroccare', 'cattura', 'catturano', 'regala', 'meglio', 'peggio', 'sacrifica', 'minacciando', 'vinti']) {
      expect(run(`Il pedone ${w} qui.`).ok, w).toBe(false);
    }
  });
  it('falsi positivi evidenti restano fuori', () => {
    for (const w of ['persona', 'personale', 'persiano', 'vincolato']) expect(run(`Una ${w} qui.`).ok, w).toBe(true);
  });
});

describe('giro 2: fatti legati alla posizione, esiti senza eccezioni, profondità (punti 12, 13, 15)', () => {
  const START = positionKey(new Chess().fen());
  it('un fatto su un\'altra posizione è rifiutato; su Q o su una linea dichiarata no', () => {
    const f: Fact = { type: 'valutazione', pos: START, side: 'w', scale: 'leggero-vantaggio' };
    const x = base({ base: 'La posizione iniziale dà un vantaggio [[f:1]].', facts: [f] });
    const r = verifyExplanation(x, DATA, LEX);
    expect(r.ok).toBe(false);
    expect(reasons(r)).toContain('un\'altra posizione');
    // con una linea che parte dalla posizione iniziale (chiave EPD) il fatto è raggiungibile
    const y = base({ base: `La partenza [[l:${START}:e2e4]] dà un vantaggio [[f:1]].`, facts: [f] });
    expect(reasons(verifyExplanation(y, DATA, LEX))).toBe('');
    const q: Fact = { type: 'statico', pos: positionKey(SCHOLAR_FEN_AFTER_QXF7()), kind: 'centro', params: { lato: 'bianco', casa: 'e4' } };
    expect(reasons(verifyExplanation(base({ base: 'Il pedone resta al centro [[f:1]].', facts: [q] }), DATA, LEX))).toBe('');
  });
  it('dati malformati: rifiuto con il motivo, mai eccezioni', () => {
    const bad = (o: unknown) => verifyExplanation(o as Explanation, DATA, LEX);
    expect(bad({ ...base({ base: 'Ok.', facts: [] }), facts: null }).ok).toBe(false);
    expect(bad({ ...base({ base: 'Ok.', facts: [] }), author: 'boh' }).ok).toBe(false);
    expect(bad({ ...base({ base: 'Ok.', facts: [] }), base: 5 }).ok).toBe(false);
    expect(bad({ ...base({ base: 'Ok.', facts: [] }), facts: [null, 3] }).ok).toBe(false);
    expect(bad({ ...base({ base: 'Ok.', facts: [] }), pos: 7 }).ok).toBe(false);
    expect(bad(null).ok).toBe(false);
    expect(bad(undefined).issues.length).toBeGreaterThan(0);
  });
  it('minDepth può solo alzare la profondità minima', () => {
    expect(verifyFact(F_MATTO, { ...DATA, minDepth: 25 }).ok).toBe(false); // le valutazioni di prova sono a profondità 20
    expect(verifyFact(F_MATTO, { ...DATA, minDepth: 5 }).ok).toBe(true);
    expect(verifyFact(F_MATTO, { ...DATA, minDepth: Number.NaN }).ok).toBe(true);
  });
});

function SCHOLAR_FEN_AFTER_QXF7(): string {
  const g = new Chess();
  for (const s of 'e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#'.split(' ')) g.move(s);
  return g.fen();
}

// ---- V1-019, giro 3 ----------------------------------------------------------------------------------------------
describe('giro 3: quantità di materiale, gradi, lato, negazione dopo', () => {
  const MOVE = 'h5f7'; // mossa spiegata in P (tratto al Bianco)
  const run = (text: string, facts: Fact[], move?: string) =>
    analyzeText(text, { pos: P, facts, factOk: facts.map(() => true), lexicon: LEX, ...(move ? { move } : {}) });
  // Fatti VERI: per ogni saldo una posizione reale con una linea legale che lo produce (il Bianco cattura e non perde niente).
  const REALI: Record<number, { base: string; line: string[] }> = {
    1: { base: P, line: ['h5f7'] },
    2: { base: '4k3/8/8/8/8/8/pp6/R3K3 w - -', line: ['a1a2', 'e8d8', 'a2b2'] }, // due pedoni
    3: { base: '4k3/8/8/3n4/8/8/8/3QK3 w - -', line: ['d1d5'] }, // un cavallo
    5: { base: '4k3/8/8/3r4/8/8/8/3QK3 w - -', line: ['d1d5'] }, // una torre
    9: { base: '4k3/8/8/3q4/8/8/8/3QK3 w - -', line: ['d1d5'] }, // la donna
  };
  const mat = (points: number, side: 'w' | 'b' = 'w'): Fact => {
    const r = REALI[points] ?? REALI[1]!;
    return { type: 'materiale', base: r.base, line: r.line, side, points };
  };
  it('punto 1: la quantità deve coincidere con i punti del fatto', () => {
    expect(run('Il Bianco vince un pedone [[f:1]].', [mat(1)]).ok).toBe(true);
    expect(run('Il Bianco vince due pedoni [[f:1]].', [mat(1)]).ok).toBe(false);
    expect(run('Il Bianco vince due pedoni [[f:1]].', [mat(2)]).ok).toBe(true);
    expect(run('Il Bianco vince la donna [[f:1]].', [mat(1)]).ok).toBe(false);
    expect(run('Il Bianco vince la donna [[f:1]].', [mat(9)]).ok).toBe(true);
    expect(run('Il Bianco vince un pezzo [[f:1]].', [mat(1)]).ok).toBe(false);
    expect(run('Il Bianco vince un pezzo [[f:1]].', [mat(3)]).ok).toBe(true);
    expect(run('Il Bianco vince la qualità [[f:1]].', [mat(2)]).ok).toBe(false); // «qualità» non è provabile dalla composizione
    expect(run('Il Bianco vince due torri [[f:1]].', [mat(5)]).ok).toBe(false);
  });
  it('punto 1: espressioni ambigue rifiutate', () => {
    for (const t of ['un paio di pedoni', 'mezzo pedone', 'i pedoni', 'un pedone e un cavallo']) {
      expect(run(`Il Bianco vince ${t} [[f:1]].`, [mat(2)]).ok, t).toBe(false);
    }
  });
  it('punto 2: i gradi hanno bisogno della loro chiave', () => {
    const v = (scale: 'leggero-vantaggio' | 'vantaggio-chiaro' | 'vantaggio-decisivo'): Fact => ({ type: 'valutazione', pos: P, side: 'w', scale });
    for (const w of ['chiaro', 'netto', 'schiacciante', 'enorme', 'decisivo']) {
      expect(run(`Il Bianco ha un vantaggio ${w} [[f:1]].`, [v('leggero-vantaggio')]).ok, w).toBe(false);
    }
    expect(run('Il Bianco ha un vantaggio leggero [[f:1]].', [v('vantaggio-chiaro')]).ok).toBe(false);
    expect(run('Il Bianco ha un vantaggio leggero [[f:1]].', [v('leggero-vantaggio')]).ok).toBe(true);
    expect(run('Il Bianco ha un vantaggio chiaro [[f:1]].', [v('vantaggio-chiaro')]).ok).toBe(true);
    expect(run('Il Bianco ha un vantaggio netto [[f:1]].', [v('vantaggio-decisivo')]).ok).toBe(true);
    expect(run('Il Bianco ha un vantaggio schiacciante [[f:1]].', [v('vantaggio-chiaro')]).ok).toBe(false);
    expect(run('È chiaro che il Bianco sta meglio [[f:1]].', [v('leggero-vantaggio')]).ok).toBe(false);
  });
  it('punto 2: "errore grave" richiede una perdita grave, non 60 cp', () => {
    const l = (minCp: number): Fact => ({ type: 'perdita', pos: P, uci: 'c4f7', minCp });
    expect(run('Questo è un errore grave [[f:1]].', [l(60)]).ok).toBe(false);
    expect(run('Questo è un errore [[f:1]].', [l(60)]).ok).toBe(true);
    expect(run('Questo è un errore grave [[f:1]].', [l(150)]).ok).toBe(true);
  });
  it('punto 3: due colori rifiutati; nessun colore solo con il soggetto implicito', () => {
    expect(run('Il Bianco vince un pedone contro il Nero [[f:1]].', [mat(1)]).ok).toBe(false);
    expect(run('Vince un pedone [[f:1]].', [mat(1)]).ok).toBe(false); // niente mossa spiegata: soggetto ignoto
    // con una mossa spiegata il soggetto implicito è chi la gioca (in P tocca al Bianco)
    expect(run('Vince un pedone [[f:1]].', [mat(1)], MOVE).ok).toBe(true);
    expect(run('Vince un pedone [[f:1]].', [mat(1, 'b')], MOVE).ok).toBe(false);
    expect(run('Il Bianco vince un pedone [[f:1]].', [mat(1)]).ok).toBe(true);
  });
  it('punto 4: negazione dopo il giudizio', () => {
    const v: Fact = { type: 'valutazione', pos: P, side: 'w', scale: 'vantaggio-decisivo' };
    expect(run('Il Bianco ha un vantaggio decisivo [[f:1]].', [v]).ok).toBe(true);
    expect(run('Il vantaggio decisivo non c\'è [[f:1]].', [v]).ok).toBe(false);
  });
});


describe('revisore giro 3: quantità, lato dei gradi, "in più" senza fatti (analyzeText)', () => {
  const run = (text: string, facts: Fact[]) => analyzeText(text, { pos: P, facts, factOk: facts.map(() => true), lexicon: LEX });
  const matW = (points: number): Fact => ({ type: 'materiale', base: P, line: ['h5f7'], side: 'w', points });

  it('"Il Bianco vince un pedone": rifiutata se il fatto a +3 non combacia, anche con un secondo fatto a -1', () => {
    expect(run('Il Bianco vince un pedone [[f:1]] [[f:2]].', [matW(3), matW(-1)]).ok).toBe(false);
  });
  it('"Il Bianco vince un pedone": accettata con un solo fatto +1 per il Bianco', () => {
    expect(run('Il Bianco vince un pedone [[f:1]].', [matW(1)]).ok).toBe(true);
  });
  it('"Il Bianco vince un pedone" con una mossa spiegata coerente', () => {
    const r = analyzeText('Il Bianco vince un pedone [[f:1]].', { pos: P, move: 'h5f7', facts: [matW(1)], factOk: [true], lexicon: LEX });
    expect(r.ok).toBe(true);
  });

  const GRADI: [string, string, 'leggero-vantaggio' | 'vantaggio-chiaro' | 'vantaggio-decisivo', string, string][] = [
    ['legger', 'leggero-vantaggio', 'leggero-vantaggio', 'Leggero vantaggio per il Nero [[f:1]].', 'Leggero vantaggio per il Bianco [[f:1]].'],
    ['chiar', 'vantaggio-chiaro', 'vantaggio-chiaro', 'Chiaro vantaggio per il Nero [[f:1]].', 'Chiaro vantaggio per il Bianco [[f:1]].'],
    ['nett', 'vantaggio-decisivo', 'vantaggio-decisivo', 'Vantaggio netto per il Nero [[f:1]].', 'Vantaggio netto per il Bianco [[f:1]].'],
    ['schiacciant', 'vantaggio-decisivo', 'vantaggio-decisivo', 'Vantaggio schiacciante per il Nero [[f:1]].', 'Vantaggio schiacciante per il Bianco [[f:1]].'],
    ['enorm', 'vantaggio-decisivo', 'vantaggio-decisivo', 'Enorme vantaggio per il Nero [[f:1]].', 'Enorme vantaggio per il Bianco [[f:1]].'],
    ['decisiv', 'vantaggio-decisivo', 'vantaggio-decisivo', 'Vantaggio decisivo per il Nero [[f:1]].', 'Vantaggio decisivo per il Bianco [[f:1]].'],
  ];
  for (const [root, , scale, wrong, right] of GRADI) {
    const fact: Fact = { type: 'valutazione', pos: P, side: 'w', scale };
    it(`grado "${root}": lato del Nero con fatto a favore del Bianco rifiutato, lato giusto accettato`, () => {
      expect(LEX.entries.find((e) => e.root === root)?.lato).toBe('favorito');
      expect(run(wrong, [fact]).ok, wrong).toBe(false);
      expect(run(right, [fact]).ok, right).toBe(true);
    });
  }

  it('"Il Bianco ha un pezzo in più" senza fatti: rifiutata', () => {
    expect(run('Il Bianco ha un pezzo in più.', []).ok).toBe(false);
  });
});
