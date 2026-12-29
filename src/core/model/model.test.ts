// DATI DI PROVA SINTETICI: tutti i valori di questo file (fonti, mosse, valutazioni, statistiche, spiegazioni)
// sono inventati per provare solo il FORMATO dei validatori. Non sono contenuti scacchistici verificati e non
// finiscono mai in public/data o data/manual (Regola n.1, DECISIONS "dati di prova sintetici").
import { describe, expect, it } from 'vitest';
import * as M from './index';
import { MAX_FILE_NODES, MAX_VALIDATION_ERRORS, MIN_EVAL_DEPTH, maxExplanationChars } from '../params';

const T0 = '2026-12-17T10:00:00Z';
const KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const KEY2 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';
const FEN = `${KEY} 0 1`;
const UUID = '123e4567-e89b-42d3-a456-426614174000';
const UUID2 = '123e4567-e89b-42d3-a456-426614174001';
const SHA = 'a'.repeat(64);

const src = (id: string, kind: M.SourceKind, params: M.SourceRef['params'] = {}): M.SourceRef => ({
  id, kind, url: 'https://example.org/dato', retrievedAt: T0, version: 'v-sintetica', license: 'CC0-1.0', params,
});
const SOURCES: M.SourceRef[] = [
  src('S1', 'chess-openings'),
  src('S2', 'lichess-explorer', { ratings: ['1000', '1200'], speeds: ['rapid', 'classical'], since: '2025-12', until: '2026-11' }),
  src('S3', 'stockfish-pipeline', { engine: 'sintetico', nodes: 1000, multipv: 1, hash: 64 }),
  src('S4', 'team-text', { author: 'coach-writer' }),
  src('S5', 'lichess-puzzles'),
  src('S6', 'lichess-masters', { since: '2025-12', until: '2026-11' }),
];
const ctx: M.SourceCtx = { sources: M.registryFrom(SOURCES) };
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x)) as T;
const motivi = (e: M.Errors): string => e.map((x) => `${x.path}: ${x.reason}`).join(' | ');
function ok(e: M.Errors): void { expect(motivi(e)).toBe(''); }
function bad(e: M.Errors, path: string): void {
  expect(e.length, 'doveva fallire').toBeGreaterThan(0);
  expect(e.some((x) => x.path.includes(path)), `nessun errore su "${path}": ${motivi(e)}`).toBe(true);
}

const evaluation = (): M.Evaluation => ({ src: 'S3', depth: 20, multipv: 1, pvs: [{ moves: ['e2e4', 'e7e5'], cp: 20 }] });
const stats = (): M.LevelStats => ({
  src: 'S2', games: 100, white: 40, draws: 20, black: 40,
  moves: [{ uci: 'e2e4', games: 60, white: 30, draws: 10, black: 20 }, { uci: 'd2d4', games: 30, white: 10, draws: 10, black: 10 }], otherGames: 10,
});
const fact = (): M.Fact => ({ type: 'migliore', pos: KEY, uci: 'e2e4' });
const explanation = (): M.Explanation => ({
  pos: KEY, move: 'e2e4', type: 'mossa', author: 'auto', template: 'sintetico@1',
  base: 'Frase di prova con la linea [[l:P:e2e4 e7e5]] e il fatto [[f:1]].', deep: 'Altra frase di prova [[f:1]].',
  facts: [fact()], src: ['S3'],
});
const position = (): M.PositionRecord => ({ key: KEY, openings: ['abcdef0123'], stats: { 2: stats() }, eval: evaluation(), explanations: { e2e4: explanation() } });

describe('SourceRef e registro', () => {
  const s = (): M.SourceRef => clone(SOURCES[1]!);
  it('accetta fonti complete', () => { for (const x of SOURCES) ok(M.validateSourceRef(x)); });
  it('rifiuta ogni campo mancante', () => {
    for (const k of ['id', 'kind', 'url', 'retrievedAt', 'version', 'license', 'params']) {
      const x = s() as unknown as Record<string, unknown>;
      delete x[k];
      bad(M.validateSourceRef(x), k);
    }
  });
  it('rifiuta tipo sconosciuto, data non valida, url con token o http', () => {
    bad(M.validateSourceRef({ ...s(), kind: 'inventata' }), 'kind');
    bad(M.validateSourceRef({ ...s(), retrievedAt: '17/12/2026' }), 'retrievedAt');
    bad(M.validateSourceRef({ ...s(), retrievedAt: '2026-02-31T10:00:00Z' }), 'retrievedAt');
    bad(M.validateSourceRef({ ...s(), url: 'https://example.org/x?token=abc' }), 'url');
    bad(M.validateSourceRef({ ...s(), url: 'https://example.org/x?access_token=abc' }), 'url');
    bad(M.validateSourceRef({ ...s(), url: 'http://example.org/x' }), 'url');
    bad(M.validateSourceRef({ ...s(), url: 'https://utente:pw@example.org/x' }), 'url');
    bad(M.validateSourceRef({ ...s(), url: 'https://example.org/lip_FINTO_A1' }), 'url');
  });
  it('rifiuta parametri incompleti o con segreti', () => {
    bad(M.validateSourceRef({ ...s(), params: { ratings: ['1000'] } }), 'params.speeds');
    bad(M.validateSourceRef({ ...s(), params: 5 }), 'params');
    bad(M.validateSourceRef({ ...s(), params: { ...s().params, note: { a: 1 } } }), 'params.note');
    bad(M.validateSourceRef({ ...s(), params: { ...s().params, note: 'Bearer xyz' } }), 'params.note');
    bad(M.validateSourceRef({ ...s(), version: 'lip_FINTO_A2' }), 'version');
    bad(M.validateSourceRef({ ...src('S9', 'stockfish-pipeline'), params: { engine: 'x' } }), 'params.nodes');
  });
  it('file del registro: id duplicati e versione', () => {
    ok(M.validateSourcesFile({ formatVersion: 1, sources: SOURCES }));
    bad(M.validateSourcesFile({ formatVersion: 1, sources: [SOURCES[0], SOURCES[0]] }), 'sources[1]');
    bad(M.validateSourcesFile({ formatVersion: 2, sources: SOURCES }), 'formatVersion');
  });
});

describe('Evaluation', () => {
  it('valida', () => ok(M.validateEvaluation(evaluation(), ctx)));
  it('accetta il matto', () => ok(M.validateEvaluation({ ...evaluation(), pvs: [{ moves: ['e2e4'], mate: -3 }] }, ctx)));
  it('senza depth è rifiutata', () => {
    const x = evaluation() as unknown as Record<string, unknown>;
    delete x['depth'];
    bad(M.validateEvaluation(x, ctx), 'depth');
  });
  it('depth non valida o sotto il minimo', () => {
    bad(M.validateEvaluation({ ...evaluation(), depth: 0 }, ctx), 'depth');
    bad(M.validateEvaluation({ ...evaluation(), depth: 12.5 }, ctx), 'depth');
    bad(M.validateEvaluation({ ...evaluation(), depth: 17 }, { ...ctx, minDepth: 18 }), 'depth');
    ok(M.validateEvaluation({ ...evaluation(), depth: 18 }, { ...ctx, minDepth: 18 }));
  });
  it('senza src o con src inesistente è rifiutata', () => {
    const x = evaluation() as unknown as Record<string, unknown>;
    delete x['src'];
    bad(M.validateEvaluation(x, ctx), 'src');
    bad(M.validateEvaluation({ ...evaluation(), src: 'S99' }, ctx), 'src');
    bad(M.validateEvaluation({ ...evaluation(), src: 'S1' }, ctx), 'src'); // tipo di fonte sbagliato
  });
  it('linee rotte', () => {
    bad(M.validateEvaluation({ ...evaluation(), pvs: [] }, ctx), 'pvs');
    bad(M.validateEvaluation({ ...evaluation(), pvs: [{ moves: ['e2e4'] }] }, ctx), 'pvs[0]');
    bad(M.validateEvaluation({ ...evaluation(), pvs: [{ moves: ['e2e4'], cp: 1, mate: 2 }] }, ctx), 'pvs[0]');
    bad(M.validateEvaluation({ ...evaluation(), pvs: [{ moves: ['Nf3'], cp: 1 }] }, ctx), 'moves[0]');
    bad(M.validateEvaluation({ ...evaluation(), pvs: [{ moves: ['e2e4'], cp: 1.5 }] }, ctx), 'cp');
    bad(M.validateEvaluation({ ...evaluation(), pvs: [{ moves: Array(13).fill('e2e4'), cp: 1 }] }, ctx), 'moves');
    bad(M.validateEvaluation({ ...evaluation(), pvs: [{ moves: ['e2e4'], cp: 1 }, { moves: ['d2d4'], cp: 0 }] }, ctx), 'pvs');
    bad(M.validateEvaluation({ ...evaluation(), campoExtra: 1 }, ctx), 'campoExtra');
  });
});

describe('LevelStats e PositionRecord', () => {
  it('valida', () => { ok(M.validateLevelStats(stats(), ctx)); ok(M.validatePositionRecord(position(), ctx)); });
  it('rotti', () => {
    const a = stats(); a.white = 41; bad(M.validateLevelStats(a, ctx), 'stats');
    const b = stats(); b.moves[0]!.black = 99; bad(M.validateLevelStats(b, ctx), 'moves[0]');
    const c = stats(); c.otherGames = 50; bad(M.validateLevelStats(c, ctx), 'stats');
    const d = stats(); d.moves[1]!.uci = 'e2e4'; bad(M.validateLevelStats(d, ctx), 'moves');
    const e2 = stats() as unknown as Record<string, unknown>; delete e2['src']; bad(M.validateLevelStats(e2, ctx), 'src');
    bad(M.validateLevelStats({ ...stats(), src: 'S3' }, ctx), 'src');
    bad(M.validateLevelStats({ ...stats(), games: -1 }, ctx), 'games');
  });
  it('record rotti', () => {
    bad(M.validatePositionRecord({ ...position(), key: 'non una chiave' }, ctx), 'key');
    bad(M.validatePositionRecord({ ...position(), key: FEN }, ctx), 'key'); // FEN a 6 campi non è una chiave
    bad(M.validatePositionRecord({ ...position(), stats: { 7: stats() } }, ctx), 'stats.7');
    bad(M.validatePositionRecord({ ...position(), eval: { ...evaluation(), depth: undefined } }, ctx), 'eval.depth');
    bad(M.validatePositionRecord({ ...position(), explanations: { e2e4: { ...explanation(), pos: KEY2 } } }, ctx), 'explanations.e2e4.pos');
    bad(M.validatePositionRecord({ ...position(), explanations: { d2d4: explanation() } }, ctx), 'explanations.d2d4.move');
  });
  it('secchi: nome e appartenenza della chiave', () => {
    const b = M.bucketOf(KEY);
    expect(b).toMatch(/^[0-9a-f]{2}$/);
    ok(M.validatePositionBucket({ formatVersion: 1, bucket: b, records: [position()] }, ctx));
    const altro = b === '00' ? '01' : '00';
    bad(M.validatePositionBucket({ formatVersion: 1, bucket: altro, records: [position()] }, ctx), 'records[0].key');
    bad(M.validatePositionBucket({ formatVersion: 1, bucket: b, records: [position(), position()] }, ctx), 'records[1]');
    bad(M.validatePositionBucket({ formatVersion: 1, bucket: 'zz', records: [] }, ctx), 'bucket');
  });
  it('FNV-1a: vettori noti', () => {
    expect(M.fnv1a32('')).toBe(0x811c9dc5);
    expect(M.fnv1a32('a')).toBe(0xe40c292c);
    expect(M.fnv1a32('foobar')).toBe(0xbf9cf968);
    expect(M.ALL_BUCKETS).toHaveLength(256);
  });
});

describe('Confutazioni (conf/)', () => {
  const set = (): M.RefutationSet => ({ key: KEY, byMove: { e2e4: evaluation() } });
  it('valida', () => {
    ok(M.validateRefutationSet(set(), ctx));
    ok(M.validateRefutationBucket({ formatVersion: 1, bucket: M.bucketOf(KEY), sets: [set()] }, ctx));
  });
  it('rotte', () => {
    bad(M.validateRefutationSet({ key: KEY, byMove: {} }, ctx), 'byMove');
    bad(M.validateRefutationSet({ key: KEY, byMove: { nonUci: evaluation() } }, ctx), 'byMove.nonUci');
    bad(M.validateRefutationSet({ key: KEY, byMove: { e2e4: { ...evaluation(), depth: undefined } } }, ctx), 'depth');
    bad(M.validateRefutationSet({ key: KEY, byMove: { e2e4: { ...evaluation(), src: 'nope' } } }, ctx), 'src');
    bad(M.validateRefutationBucket({ formatVersion: 1, bucket: 'zz', sets: [] }, ctx), 'bucket');
  });
});

describe('Opening', () => {
  const op = (): M.Opening => ({ id: 'abcdef0123', eco: 'B10', name: 'Famiglia: Variante', family: 'Famiglia', uci: ['e2e4', 'c7c6'], key: KEY2, firstMove: 'e2e4', src: 'S1' });
  it('valida', () => { ok(M.validateOpening(op(), ctx)); ok(M.validateOpening({ ...op(), nameIt: 'Nome' }, ctx)); ok(M.validateOpeningsFile({ formatVersion: 1, openings: [op()] }, ctx)); });
  it('rotta', () => {
    bad(M.validateOpening({ ...op(), id: 'xyz' }, ctx), 'id');
    bad(M.validateOpening({ ...op(), eco: 'Z99' }, ctx), 'eco');
    bad(M.validateOpening({ ...op(), family: 'Altra' }, ctx), 'family');
    bad(M.validateOpening({ ...op(), firstMove: 'd2d4' }, ctx), 'firstMove');
    bad(M.validateOpening({ ...op(), uci: [] }, ctx), 'uci');
    bad(M.validateOpening({ ...op(), src: 'S2' }, ctx), 'src');
    const x = op() as unknown as Record<string, unknown>; delete x['src']; bad(M.validateOpening(x, ctx), 'src');
    bad(M.validateOpeningsFile({ formatVersion: 1, openings: [op(), op()] }, ctx), 'openings[1]');
  });
});

describe('Fact ed Explanation', () => {
  it('ogni tipo di fatto valido', () => {
    const facts: M.Fact[] = [
      { type: 'valutazione', pos: KEY, side: 'w', scale: 'equilibrio' }, fact(),
      { type: 'perdita', pos: KEY, uci: 'a2a3', minCp: 40 },
      { type: 'materiale', base: KEY, line: ['e2e4', 'd7d5'], side: 'w', points: 1 },
      { type: 'matto', base: KEY, side: 'b', inN: 3 },
      { type: 'minaccia', pos: KEY, uci: 'e2e4', effect: 'materiale' },
      { type: 'frequenza', pos: KEY, level: 2, uci: 'e2e4', percent: 45.5 },
      { type: 'risultati', pos: KEY, level: 2, white: 40, draws: 20, black: 40 },
      { type: 'statico', pos: KEY, kind: 'centro', params: { pedoni: 2 } },
      { type: 'principio', pos: KEY, id: 'p1', outcome: 'ok' },
      { type: 'nome', pos: KEY, openingId: 'abcdef0123' },
      { type: 'tema', puzzleId: 'abc12', theme: 'fork' },
    ];
    expect(facts).toHaveLength(12);
    for (const f of facts) ok(M.validateFact(f));
  });
  it('fatti rotti', () => {
    bad(M.validateFact({ type: 'inventato' }), 'type');
    bad(M.validateFact({ type: 'migliore', pos: KEY }), 'uci');
    bad(M.validateFact({ type: 'migliore', pos: 'x', uci: 'e2e4' }), 'pos');
    bad(M.validateFact({ type: 'perdita', pos: KEY, uci: 'e2e4', minCp: -3 }), 'minCp');
    bad(M.validateFact({ type: 'risultati', pos: KEY, level: 2, white: 10, draws: 10, black: 10 }), 'fact');
    bad(M.validateFact({ type: 'frequenza', pos: KEY, level: 9, uci: 'e2e4', percent: 10 }), 'level');
    bad(M.validateFact({ type: 'matto', base: KEY, side: 'x', inN: 1 }), 'side');
    bad(M.validateFact({ type: 'statico', pos: KEY, kind: 'boh', params: {} }), 'kind');
  });
  it('spiegazione valida', () => {
    ok(M.validateExplanation(explanation(), ctx));
    ok(M.validateExplanation({ ...explanation(), author: 'coach', template: undefined, src: ['S3', 'S4'] }, ctx));
    ok(M.validateExplanation({ ...explanation(), type: 'piano', move: undefined }, ctx));
  });
  it('spiegazione rotta', () => {
    const noSrc = explanation() as unknown as Record<string, unknown>; delete noSrc['src'];
    bad(M.validateExplanation(noSrc, ctx), 'src');
    bad(M.validateExplanation({ ...explanation(), src: [] }, ctx), 'src');
    bad(M.validateExplanation({ ...explanation(), src: ['S99'] }, ctx), 'src[0]');
    bad(M.validateExplanation({ ...explanation(), author: 'coach', template: undefined }, ctx), 'src'); // manca team-text
    const coach = { ...explanation(), author: 'coach' as const, template: undefined, src: ['S3', 'S4'] };
    ok(M.validateExplanation({ ...coach, you: 'b' }, ctx));
    bad(M.validateExplanation({ ...coach, you: 'x' } as unknown as M.Explanation, ctx), 'you');
    bad(M.validateExplanation({ ...explanation(), you: 'w' }, ctx), 'you'); // solo il coach
    // Nei dati pubblicati il colore è obbligatorio per il coach (nei file d'origine non c'è).
    bad(M.validatePositionRecord({ ...position(), explanations: { e2e4: coach } }, ctx), 'explanations.e2e4.you');
    const errore = { ...coach, type: 'errore-avversario' as const };
    bad(M.validatePositionRecord({ ...position(), explanations: { e2e4: errore } }, ctx), 'explanations.e2e4.you');
    ok(M.validatePositionRecord({ ...position(), explanations: { e2e4: { ...errore, you: 'b' } } }, ctx));
    bad(M.validateExplanation({ ...coach, type: 'piano', move: undefined, you: 'w' } as unknown as M.Explanation, ctx), 'you');
    ok(M.validatePositionRecord({ ...position(), explanations: { e2e4: { ...coach, you: 'w' } } }, ctx));
    bad(M.validateExplanation({ ...explanation(), template: undefined }, ctx), 'template');
    bad(M.validateExplanation({ ...explanation(), move: undefined }, ctx), 'move');
    bad(M.validateExplanation({ ...explanation(), type: 'pro' }, ctx), 'move');
    bad(M.validateExplanation({ ...explanation(), type: 'boh' }, ctx), 'type');
    bad(M.validateExplanation({ ...explanation(), facts: [{ type: 'x' }] }, ctx), 'facts[0]');
  });
  it('markup', () => {
    bad(M.validateExplanation({ ...explanation(), base: 'Gioca Nf3 [[f:1]].' }, ctx).concat(M.validateExplanation({ ...explanation(), base: 'Linea [[l:P:Nf3]]' }, ctx)), 'base');
    bad(M.validateExplanation({ ...explanation(), base: 'Fatto [[f:2]].' }, ctx), 'base'); // fuori intervallo
    bad(M.validateExplanation({ ...explanation(), base: 'Fatto [[f:0]].' }, ctx), 'base'); // si conta da 1
    bad(M.validateExplanation({ ...explanation(), base: 'Boh [[x:1]].' }, ctx), 'base');
    bad(M.validateExplanation({ ...explanation(), base: 'Aperta [[f:1' }, ctx), 'base');
    bad(M.validateExplanation({ ...explanation(), base: 'Linea [[l:P:]]' }, ctx), 'base');
    bad(M.validateExplanation({ ...explanation(), base: 'Base errata [[l:Z:e2e4]]' }, ctx), 'base');
    ok(M.validateExplanation({ ...explanation(), base: `Da una chiave [[l:${KEY2}:e7e5]].` }, ctx));
    bad(M.validateExplanation({ ...explanation(), deep: 'Secondo Lichess è buona [[f:1]].' }, ctx), 'deep');
    bad(M.validateExplanation({ ...explanation(), deep: 'Lo dice STOCKFISH [[f:1]].' }, ctx), 'deep');
  });
});

describe('Principle', () => {
  const pr = (): M.Principle => ({ id: 'sviluppo', text: 'Testo di prova.', status: 'bozza', check: 'sviluppo', src: 'S4' });
  it('valido', () => { ok(M.validatePrinciple(pr(), ctx)); ok(M.validatePrinciplesFile({ formatVersion: 1, principles: [pr()] }, ctx)); });
  it('rotto', () => {
    bad(M.validatePrinciple({ ...pr(), check: 'boh' }, ctx), 'check');
    bad(M.validatePrinciple({ ...pr(), status: 'finito' }, ctx), 'status');
    bad(M.validatePrinciple({ ...pr(), src: 'S3' }, ctx), 'src');
    bad(M.validatePrinciple({ ...pr(), text: 'Come dice Lichess' }, ctx), 'text');
    bad(M.validatePrinciple({ ...pr(), params: { a: 'x' } }, ctx), 'params.a');
    bad(M.validatePrinciplesFile({ formatVersion: 1, principles: [pr(), pr()] }, ctx), 'principles[1]');
  });
  it('copre tutti i controlli della SPEC 3.9', () => { expect(M.PRINCIPLE_CHECKS).toHaveLength(7); });
});

describe('RepertoireTree, Proposal, file dei repertori', () => {
  const tree = (): M.RepertoireTree => ({
    id: 't1', color: 'w', level: 2, key: 'famiglia', firstMove: 'e2e4', params: { toleranceCp: 30, maxMoves: 20 },
    nodes: [
      { key: KEY, ply: 0, reach: 1, main: true, my: { uci: 'e2e4', rule: 'migliore' } },
      { key: KEY2, ply: 1, reach: 1, parent: 0, via: 'e2e4', main: true,
        opp: [{ uci: 'e7e5', freq: 0.5, games: 100, cls: 'solida' }, { uci: 'a7a6', freq: 0.1, games: 20, cls: 'errore-utile', why: ['vantaggio'] }],
        excluded: [{ uci: 'h7h6', freq: 0.01, reason: 'rara' }] },
      { key: KEY, ply: 2, reach: 0.5, parent: 1, via: 'e7e5', leaf: 'copertura' },
    ],
    metrics: { solidityCp: -5, popularity: 0.3, theoryLoad: 12, coverage5: 0.4, S: 0.7, T: 0.1 },
  });
  const prop = (): M.Proposal => ({
    id: 'p1', treeId: 't1', category: 'sistema',
    pros: [{ ...explanation(), type: 'pro', move: undefined }], cons: [{ ...explanation(), type: 'contro', move: undefined }],
  });
  it('validi', () => {
    ok(M.validateRepertoireTree(tree()));
    ok(M.validateProposal(prop(), ctx));
    ok(M.validateRepertoireFile({ formatVersion: 1, level: 2, trees: [tree()], proposals: [prop()] }, ctx));
  });
  it('albero rotto', () => {
    const t1 = tree(); t1.nodes[1]!.parent = 5; bad(M.validateRepertoireTree(t1), 'nodes[1].parent');
    const t2 = tree(); t2.nodes[0]!.reach = 0.9; bad(M.validateRepertoireTree(t2), 'nodes[0].reach');
    const t3 = tree(); t3.nodes[1]!.opp![0]!.freq = 1.5; bad(M.validateRepertoireTree(t3), 'freq');
    const t4 = tree(); t4.nodes[1]!.opp![1]!.why = []; bad(M.validateRepertoireTree(t4), 'opp[1]');
    const t5 = tree(); t5.nodes[0]!.my!.rule = 'a-caso' as M.MyMoveRule; bad(M.validateRepertoireTree(t5), 'rule');
    const t6 = tree(); t6.nodes[2]!.leaf = 'boh' as 'copertura'; bad(M.validateRepertoireTree(t6), 'leaf');
    const t7 = tree(); t7.nodes[0]!.opp = [{ uci: 'e7e5', freq: 0.5, games: 1, cls: 'solida' }]; bad(M.validateRepertoireTree(t7), 'nodes[0]');
    const t8 = tree(); t8.nodes[2]!.my = { uci: 'e2e4', rule: 'scelta' }; bad(M.validateRepertoireTree(t8), 'leaf');
    const t9 = tree() as unknown as Record<string, unknown>; delete t9['metrics']; bad(M.validateRepertoireTree(t9), 'metrics');
    const t10 = tree(); t10.nodes = []; bad(M.validateRepertoireTree(t10), 'nodes');
    const t11 = tree(); t11.level = 9 as M.Level; bad(M.validateRepertoireTree(t11), 'level');
    const t12 = tree(); t12.nodes[1]!.opp![0]!.uci = 'Nf3'; bad(M.validateRepertoireTree(t12), 'uci');
  });
  it('proposta e file rotti', () => {
    bad(M.validateProposal({ ...prop(), category: 'altro' }, ctx), 'category');
    ok(M.validateProposal({ ...prop(), pros: [] }, ctx)); // una lista vuota è ammessa se l'altra ha qualcosa
    ok(M.validateProposal({ ...prop(), cons: [] }, ctx));
    bad(M.validateProposal({ ...prop(), pros: [], cons: [] }, ctx), 'pros');
    bad(M.validateProposal({ ...prop(), pros: [{ ...explanation(), type: 'contro', move: undefined }] }, ctx), 'pros[0].type');
    bad(M.validateRepertoireFile({ formatVersion: 1, level: 3, trees: [tree()], proposals: [] }, ctx), 'trees[0].level');
    bad(M.validateRepertoireFile({ formatVersion: 1, level: 2, trees: [tree()], proposals: [{ ...prop(), treeId: 'zz' }] }, ctx), 'treeId');
  });
});

describe('Obiettivo e piani', () => {
  const plan = (): M.PlanRecord => ({
    id: 'pl1', key: KEY, src: ['S6'], mainLine: ['e2e4', 'e7e5'], pawnPushes: [{ uci: 'd2d4', weight: 0.3 }],
    castling: { w: 0.8, b: 0.7 },
    castlingReach: 0.4,
    structure: { centralPawns: 2, openFiles: [], halfOpenFiles: ['e'], isolated: [], doubled: [], passed: [] },
    pieceSquares: [{ piece: 'N', color: 'w', square: 'f3', weight: 0.9 }], evalKey: evaluation(), evalEnd: evaluation(),
    explanation: { ...explanation(), type: 'piano', move: undefined },
  });
  it('valido e rotto', () => {
    ok(M.validatePlanRecord(plan(), ctx));
    ok(M.validatePlansFile({ formatVersion: 1, plans: [plan()] }, ctx));
    bad(M.validatePlanRecord({ ...plan(), src: ['S2'] }, ctx), 'src[0]'); // solo Maestri
    bad(M.validatePlanRecord({ ...plan(), castling: { w: 2, b: 0 } }, ctx), 'castling.w');
    ok(M.validatePlanRecord({ ...plan(), castling: null, castlingReach: undefined } as unknown as M.PlanRecord, ctx)); // scheda parziale
    bad(M.validatePlanRecord({ ...plan(), castling: null }, ctx), 'castlingReach');
    bad(M.validatePlanRecord({ ...plan(), castlingReach: undefined } as unknown as M.PlanRecord, ctx), 'castlingReach');
    bad(M.validatePlanRecord({ ...plan(), castlingReach: 1.2 }, ctx), 'castlingReach');
    bad(M.validatePlanRecord({ ...plan(), castling: undefined } as unknown as M.PlanRecord, ctx), 'castling');
    bad(M.validatePlanRecord({ ...plan(), mainLine: Array(13).fill('e2e4') }, ctx), 'mainLine');
    bad(M.validatePlanRecord({ ...plan(), evalEnd: { ...evaluation(), depth: undefined } }, ctx), 'evalEnd.depth');
    bad(M.validatePlanRecord({ ...plan(), pieceSquares: [{ piece: 'N', square: 'f3', weight: 0.9 }] } as unknown as M.PlanRecord, ctx), 'pieceSquares[0].color');
  });
});

describe('Puzzle', () => {
  const pz = (): M.Puzzle => ({ id: 'ab12C', fen: FEN, moves: ['e2e4', 'e7e5'], rating: 1500, rd: 80, popularity: 90, plays: 1000, themes: ['fork'], openingTags: [], families: [], rowHash: 'b'.repeat(40), src: 'S5' });
  it('valido', () => { ok(M.validatePuzzle(pz(), ctx)); ok(M.validatePuzzlesFile({ formatVersion: 1, puzzles: [pz()] }, ctx)); });
  it('rotto', () => {
    bad(M.validatePuzzle({ ...pz(), fen: KEY }, ctx), 'fen');
    bad(M.validatePuzzle({ ...pz(), fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNX w KQkq - 0 1' }, ctx), 'fen');
    bad(M.validatePuzzle({ ...pz(), moves: ['e2e4'] }, ctx), 'moves');
    bad(M.validatePuzzle({ ...pz(), rowHash: 'xyz' }, ctx), 'rowHash');
    bad(M.validatePuzzle({ ...pz(), src: 'S1' }, ctx), 'src');
    const x = pz() as unknown as Record<string, unknown>; delete x['src']; bad(M.validatePuzzle(x, ctx), 'src');
    bad(M.validatePuzzle({ ...pz(), themes: [1] }, ctx), 'themes');
    bad(M.validatePuzzlesFile({ formatVersion: 1, puzzles: [pz(), pz()] }, ctx), 'puzzles[1]');
  });
});

describe('Lezioni e passi', () => {
  const lesson = (): M.Lesson => ({
    id: 'basi-1', module: 'basi', order: 1, title: 'Titolo di prova', status: 'bozza',
    steps: [{ type: 'concetto', text: 'Testo di prova.' }, { type: 'esempio', fen: FEN, prompt: 'Prova.', expect: ['e2e4'], check: 'mosse-legali', src: 'S4' }, { type: 'esercizi', theme: 'fork', count: 5 }],
  });
  it('valida', () => { ok(M.validateLesson(lesson(), ctx)); ok(M.validateCourseFile({ formatVersion: 1, lessons: [lesson()] }, ctx)); });
  it('rotta', () => {
    bad(M.validateLesson({ ...lesson(), steps: [] }, ctx), 'steps');
    bad(M.validateLesson({ ...lesson(), module: 'altro' }, ctx), 'module');
    bad(M.validateLesson({ ...lesson(), steps: [{ type: 'boh' }] }, ctx), 'steps[0].type');
    bad(M.validateStep({ type: 'esempio', fen: KEY, prompt: 'x', expect: ['e2e4'], check: 'matto', src: 'S4' }, ctx), 'fen');
    bad(M.validateStep({ type: 'esempio', fen: FEN, prompt: 'x', expect: ['e2e4'], check: 'scacco' }, ctx), 'src');
    bad(M.validateStep({ type: 'esempio', fen: FEN, prompt: 'x', expect: ['e2e4'], check: 'boh', src: 'S4' }, ctx), 'check');
    const es = { type: 'esempio', fen: FEN, prompt: 'x', expect: ['e2e4'], check: 'mosse-legali', src: 'S4' };
    ok(M.validateStep({ ...es, puzzleId: 'ab12C' }, ctx));
    bad(M.validateStep({ ...es, puzzleId: '' }, ctx), 'puzzleId');
    bad(M.validateStep({ ...es, puzzleId: 7 }, ctx), 'puzzleId');
    ok(M.validateStep({ ...es, check: 'principio', principle: 'sviluppo' }, ctx));
    bad(M.validateStep({ ...es, check: 'principio' }, ctx), 'principle');
    bad(M.validateStep({ ...es, principle: 'sviluppo' }, ctx), 'principle');
    bad(M.validateStep({ ...es, check: 'principio', principle: 3 }, ctx), 'principle');
    const pr = { ...es, check: 'principio', principle: 'sviluppo' };
    const altra = 'a1a2';
    ok(M.validateStep({ ...pr, avoid: [altra] }, ctx));
    bad(M.validateStep({ ...pr, avoid: [] }, ctx), 'avoid');
    bad(M.validateStep({ ...pr, avoid: 'a1a2' }, ctx), 'avoid');
    bad(M.validateStep({ ...pr, avoid: es.expect }, ctx), 'avoid');
    bad(M.validateStep({ ...es, avoid: [altra] }, ctx), 'avoid');
    bad(M.validateStep({ type: 'esercizi', theme: 'fork', count: 0 }, ctx), 'count');
    bad(M.validateStep({ type: 'concetto', text: 'Vedi il database' }, ctx), 'text');
    bad(M.validateCourseFile({ formatVersion: 1, lessons: [lesson(), lesson()] }, ctx), 'lessons[1]');
  });
});

describe('Manifest dei dati', () => {
  const man = (): M.DataManifest => ({ formatVersion: 1, dataVersion: '2026-12-17.1', params: { toleranceCp: 30 }, files: [{ path: 'pos/00.json.gz', bytes: 10, sha256: SHA }] });
  it('valido', () => ok(M.validateManifest(man())));
  it('rotto', () => {
    bad(M.validateManifest({ ...man(), files: [{ path: '../x', bytes: 1, sha256: SHA }] }), 'path');
    bad(M.validateManifest({ ...man(), files: [{ path: '/x', bytes: 1, sha256: SHA }] }), 'path');
    bad(M.validateManifest({ ...man(), files: [{ path: 'a', bytes: -1, sha256: SHA }] }), 'bytes');
    bad(M.validateManifest({ ...man(), files: [{ path: 'a', bytes: 1, sha256: 'abc' }] }), 'sha256');
    bad(M.validateManifest({ ...man(), files: [man().files[0], man().files[0]] }), 'files[1]');
    bad(M.validateManifest({ ...man(), dataVersion: '' }), 'dataVersion');
    bad(M.validateManifest({ ...man(), formatVersion: 7 }), 'formatVersion');
  });
});

describe('Dati dell\'utente', () => {
  const base = { createdAt: T0, updatedAt: T0, deleted: false };
  const profile = (): M.Profile => ({ id: 'profile', ...base, level: 2, notation: 'simboli', plan: { dailyNew: 10, dailyReviews: 100 }, advanced: { toleranceCp: 30, maxMoves: 20 } });
  const card = (): M.Card => ({ id: `w:${KEY}`, ...base, uci: 'e2e4', due: T0, stability: 1, difficulty: 5, elapsed_days: 0, scheduled_days: 1, reps: 1, lapses: 0, state: 2, last_review: T0, suspended: false });
  const review = (): M.Review => ({ id: UUID, cardId: `w:${KEY}`, ts: T0, rating: 3, answerUci: 'e2e4', correct: true, hintUsed: false, ms: 4000, deviceId: UUID2 });
  const repRec = (): M.RepertoireRecord => ({ id: UUID, ...base, color: 'w', level: 2, choices: [{ key: KEY, uci: 'e2e4' }], dataVersion: '1' });
  const attempt = (): M.PuzzleAttempt => ({ id: UUID, ...base, puzzleId: 'ab12C', ts: T0, solved: true, firstTry: true, ms: 9000 });
  const prog = (): M.CourseProgress => ({ ...base, lessonId: 'basi-1', state: 'completata', completedAt: T0 });

  it('record validi', () => {
    ok(M.validateProfile(profile()));
    ok(M.validateProfile({ id: 'profile', ...base })); // valori assenti = predefiniti
    ok(M.validateCard(card())); ok(M.validateReview(review())); ok(M.validateRepertoireRecord(repRec()));
    ok(M.validatePuzzleAttempt(attempt())); ok(M.validateCourseProgress(prog()));
    ok(M.validateMeta({ id: 'meta', deviceId: UUID, schemaVersion: 1, sessions: 3, engineFull: { state: 'in-corso', piecesPresent: [0, 1] }, strongAnalysis: false }));
    ok(M.validateDailyPlan({ date: '2026-12-17', reviewIds: [`w:${KEY}`], newIds: [`b:${KEY2}`], estimatedMinutes: 7, extraBlocks: 0 }));
  });
  it('profilo rotto: avanzate e piano fuori intervallo', () => {
    bad(M.validateProfile({ ...profile(), advanced: { toleranceCp: 5 } }), 'toleranceCp');
    bad(M.validateProfile({ ...profile(), advanced: { toleranceCp: 33 } }), 'toleranceCp');
    bad(M.validateProfile({ ...profile(), advanced: { maxMoves: 21 } }), 'maxMoves');
    bad(M.validateProfile({ ...profile(), advanced: { maxMoves: 5 } }), 'maxMoves');
    bad(M.validateProfile({ ...profile(), plan: { dailyNew: 31 } }), 'dailyNew');
    bad(M.validateProfile({ ...profile(), plan: { dailyReviews: 105 } }), 'dailyReviews');
    bad(M.validateProfile({ ...profile(), notation: 'italiano' }), 'notation');
    bad(M.validateProfile({ ...profile(), id: 'altro' }), 'id');
    bad(M.validateProfile({ ...profile(), updatedAt: '2020-01-01T00:00:00Z' }), 'updatedAt');
  });
  it('altri record rotti', () => {
    bad(M.validateCard({ ...card(), id: 'x:' + KEY }), 'id');
    bad(M.validateCard({ ...card(), id: 'w:abc' }), 'id');
    bad(M.validateCard({ ...card(), state: 4 }), 'state');
    bad(M.validateCard({ ...card(), due: 'ieri' }), 'due');
    bad(M.validateReview({ ...review(), rating: 5 }), 'rating');
    bad(M.validateReview({ ...review(), id: 'nonuuid' }), 'id');
    bad(M.validateReview({ ...review(), createdAt: T0 }), 'createdAt');
    bad(M.validateRepertoireRecord({ ...repRec(), choices: [{ key: 'x', uci: 'e2e4' }] }), 'choices[0].key');
    bad(M.validatePuzzleAttempt({ ...attempt(), solved: false }), 'firstTry');
    bad(M.validateCourseProgress({ ...prog(), completedAt: undefined }), 'completedAt');
    bad(M.validateMeta({ id: 'meta', deviceId: UUID, schemaVersion: 1, sessions: 0, engineFull: { state: 'boh', piecesPresent: [] } }), 'state');
    bad(M.validateDailyPlan({ date: '2026-12-17', reviewIds: [`w:${KEY}`], newIds: [`w:${KEY}`], estimatedMinutes: 1, extraBlocks: 0 }), 'dailyPlan');
  });
});

describe('Backup', () => {
  const base = { createdAt: T0, updatedAt: T0, deleted: false };
  const backup = (): M.Backup => ({
    format: 'scacchi-aperture-backup', formatVersion: 2, exportedAt: T0, app: { version: '1.0.0', dataVersion: '1' }, deviceId: UUID,
    stores: {
      profile: [{ id: 'profile', ...base }],
      repertoires: [{ id: UUID, ...base, color: 'w', level: 2, choices: [], dataVersion: '1' }],
      cards: [{ id: `w:${KEY}`, ...base, uci: 'e2e4', due: T0, stability: 1, difficulty: 5, elapsed_days: 0, scheduled_days: 1, reps: 0, lapses: 0, state: 0, suspended: false }],
      reviews: [{ id: UUID, cardId: `w:${KEY}`, ts: T0, rating: 3, answerUci: 'e2e4', correct: true, hintUsed: false, ms: 1000, deviceId: UUID }],
      puzzleAttempts: [], courseProgress: [], answers: [], games: [], mistakes: [],
    },
    sha256: SHA,
  });
  it('valido', () => ok(M.validateBackup(backup())));
  it('rotto', () => {
    bad(M.validateBackup('non un oggetto'), 'backup');
    bad(M.validateBackup({ ...backup(), format: 'altro' }), 'format');
    bad(M.validateBackup({ ...backup(), formatVersion: 3 }), 'formatVersion');
    bad(M.validateBackup({ ...backup(), sha256: 'abc' }), 'sha256');
    bad(M.validateBackup({ ...backup(), exportedAt: 'oggi' }), 'exportedAt');
    const b1 = backup(); (b1.stores as unknown as Record<string, unknown>)['meta'] = []; bad(M.validateBackup(b1), 'stores.meta'); // meta non va nel backup
    const b2 = backup(); (b2.stores as unknown as Record<string, unknown>)['treeCache'] = []; bad(M.validateBackup(b2), 'stores.treeCache');
    const b3 = backup(); b3.stores.cards[0]!.state = 9 as 0; bad(M.validateBackup(b3), 'stores.cards[0].state');
    const b4 = backup(); b4.stores.reviews.push({ ...b4.stores.reviews[0]! }); bad(M.validateBackup(b4), 'stores.reviews[1]');
    const b5 = backup() as unknown as { stores: Record<string, unknown> }; delete b5.stores['cards']; bad(M.validateBackup(b5), 'stores.cards');
    const b6 = backup(); b6.stores.profile.push({ ...b6.stores.profile[0]!, id: 'profile' }); bad(M.validateBackup(b6), 'stores.profile');
  });
});

describe('Helper di formato', () => {
  it('isKey / isFen / isUci', () => {
    expect(M.isKey(KEY)).toBe(true);
    expect(M.isKey(KEY2)).toBe(true);
    expect(M.isKey(FEN)).toBe(false);
    expect(M.isKey('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR x KQkq -')).toBe(false);
    expect(M.isKey('rnbqkbnr/pppppppp/9/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -')).toBe(false);
    expect(M.isKey('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP w KQkq -')).toBe(false);
    expect(M.isKey('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KK -')).toBe(false);
    expect(M.isKey('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq e4')).toBe(false);
    expect(M.isFen(FEN)).toBe(true);
    expect(M.isFen(`${KEY} 0 0`)).toBe(false);
    expect(M.isUci('e7e8q')).toBe(true);
    expect(M.isUci('e7e8k')).toBe(false);
    expect(M.isIso('2026-12-17T10:00:00Z')).toBe(true);
    expect(M.isIso('2026-12-17')).toBe(false);
  });
});

// ---- Test ostili: i validatori non lanciano mai eccezioni e rifiutano i dati malevoli --------------
describe('Dati ostili', () => {
  const base = { createdAt: T0, updatedAt: T0, deleted: false };
  const hostileKeys = ['__proto__', 'constructor', 'prototype'];
  const noThrow = (f: () => M.Errors): M.Errors => {
    let r: M.Errors = [];
    expect(() => { r = f(); }).not.toThrow();
    return r;
  };

  it('__proto__, constructor e prototype come chiavi di stats, explanations, byMove e params', () => {
    for (const k of hostileKeys) {
      const st = JSON.parse(`{"${k}": ${JSON.stringify(stats())}}`) as Record<string, unknown>;
      bad(noThrow(() => M.validatePositionRecord({ ...position(), stats: st }, ctx)), `stats.${k}`);
      const ex = JSON.parse(`{"${k}": ${JSON.stringify(explanation())}}`) as Record<string, unknown>;
      bad(noThrow(() => M.validatePositionRecord({ ...position(), explanations: ex }, ctx)), `explanations.${k}`);
      const by = JSON.parse(`{"${k}": ${JSON.stringify(evaluation())}}`) as Record<string, unknown>;
      bad(noThrow(() => M.validateRefutationSet({ key: KEY, byMove: by }, ctx)), `byMove.${k}`);
      const pr = JSON.parse(`{"${k}": "testo"}`) as Record<string, unknown>;
      bad(noThrow(() => M.validateRepertoireTree({ id: 't', color: 'w', level: 1, params: pr, nodes: [], metrics: {} })), `params.${k}`);
      bad(noThrow(() => M.validateSourceRef({ ...clone(SOURCES[0]!), params: JSON.parse(`{"${k}": {"a": 1}}`) as unknown })), `params.${k}`);
      // una fonte con questo nome non esiste nel registro, nemmeno attraverso il prototipo
      bad(noThrow(() => M.validateEvaluation({ ...evaluation(), src: k }, ctx)), 'src');
    }
  });

  it('NaN e Infinity in fNum e fInt', () => {
    const o = { a: NaN, b: Infinity, c: -Infinity };
    for (const k of ['a', 'b', 'c']) {
      const e1: M.Errors = [];
      expect(M.fNum(o, '', k, e1)).toBeUndefined();
      expect(e1.length).toBe(1);
      const e2: M.Errors = [];
      expect(M.fInt(o, '', k, e2)).toBeUndefined();
      expect(e2.length).toBe(1);
    }
    bad(M.validateEvaluation({ ...evaluation(), knodes: NaN }, ctx), 'knodes');
    bad(M.validateEvaluation({ ...evaluation(), nodes: Infinity }, ctx), 'nodes');
    bad(M.validateEvaluation({ ...evaluation(), pvs: [{ moves: ['e2e4'], cp: NaN }] }, ctx), 'cp');
    bad(M.validateEvaluation({ ...evaluation(), pvs: [{ moves: ['e2e4'], cp: Infinity }] }, ctx), 'cp');
  });

  it('fBool accetta solo booleani', () => {
    for (const v of [0, 1, 'true', 'false', null, {}, []]) {
      const e: M.Errors = [];
      expect(M.fBool({ x: v }, '', 'x', e)).toBeUndefined();
      expect(e.length).toBe(1);
    }
    const e: M.Errors = [];
    expect(M.fBool({ x: false }, '', 'x', e)).toBe(false);
    expect(M.fBool({}, '', 'x', e, true)).toBeUndefined();
    expect(e.length).toBe(0);
    bad(M.validateProfile({ id: 'profile', ...base, reducedMotion: 'si' }), 'reducedMotion');
  });

  it('parametri di fonte non finiti', () => {
    const s = clone(SOURCES[1]!);
    bad(M.validateSourceRef({ ...s, params: { ...s.params, extra: NaN } }), 'params.extra');
    bad(M.validateSourceRef({ ...s, params: { ...s.params, extra: Infinity } }), 'params.extra');
    bad(M.validateSourceRef({ ...s, params: { ...s.params, extra: -Infinity } }), 'params.extra');
  });

  it('array enormi: errori, mai eccezioni', () => {
    const big = new Array<unknown>(300_000).fill(1);
    bad(noThrow(() => M.validatePuzzlesFile({ formatVersion: 1, puzzles: big }, ctx)), 'puzzles');
    bad(noThrow(() => M.validateOpeningsFile({ formatVersion: 1, openings: big }, ctx)), 'openings');
    bad(noThrow(() => M.validateEvaluation({ ...evaluation(), pvs: [{ moves: new Array<string>(100_000).fill('e2e4'), cp: 1 }] }, ctx)), 'moves');
    bad(noThrow(() => M.validateEvaluation({ ...evaluation(), pvs: big }, ctx)), 'pvs');
    bad(noThrow(() => M.validateExplanation({ ...explanation(), src: new Array<string>(100_000).fill('S3') }, ctx)), 'src');
    bad(noThrow(() => M.validateExplanation({ ...explanation(), facts: big }, ctx)), 'facts');
    bad(noThrow(() => M.validateRepertoireTree({ id: 't', color: 'w', level: 1, params: {}, nodes: new Array<unknown>(150_000).fill(1), metrics: {} })), 'nodes');
  });

  it('backup con 200.000 voci sbagliate: nessuna eccezione e errori limitati', () => {
    const wrong = new Array<unknown>(200_000).fill({ id: 'x' });
    const b = {
      format: 'scacchi-aperture-backup', formatVersion: 1, exportedAt: T0, app: { version: '1', dataVersion: '1' }, deviceId: UUID, sha256: SHA,
      stores: { profile: [], repertoires: [], cards: wrong, reviews: wrong, puzzleAttempts: [], courseProgress: [] },
    };
    const e = noThrow(() => M.validateBackup(b));
    expect(e.length).toBeGreaterThan(0);
    expect(e.length).toBeLessThanOrEqual(MAX_VALIDATION_ERRORS + 1);
    expect(e[e.length - 1]!.reason).toMatch(/^altri \d+ errori omessi$/);
    // anche sotto il tetto dell'elenco: 150.000 voci sbagliate in uno store solo
    const e2 = noThrow(() => M.validateBackup({ ...b, stores: { ...b.stores, cards: wrong.slice(0, 150_000), reviews: [] } }));
    expect(e2.length).toBeLessThanOrEqual(MAX_VALIDATION_ERRORS + 1);
    expect(e2.some((x) => /omessi/.test(x.reason))).toBe(true);
  });

  it('date impossibili e updatedAt precedente a createdAt', () => {
    const card = { id: `w:${KEY}`, ...base, uci: 'e2e4', due: T0, stability: 1, difficulty: 5, elapsed_days: 0, scheduled_days: 1, reps: 1, lapses: 0, state: 2, suspended: false };
    ok(M.validateCard(card));
    for (const d of ['2026-02-30T10:00:00Z', '2026-13-01T10:00:00Z', '2026-04-31T10:00:00Z', '2025-02-29T10:00:00Z', '2026-12-17T25:00:00Z', '2026-12-17T10:61:00Z', '0000-00-00T00:00:00Z']) {
      bad(M.validateCard({ ...card, createdAt: d }), 'createdAt');
      bad(M.validateCard({ ...card, due: d }), 'due');
      bad(M.validateReview({ id: UUID, cardId: `w:${KEY}`, ts: d, rating: 3, answerUci: 'e2e4', correct: true, hintUsed: false, ms: 1, deviceId: UUID2 }), 'ts');
    }
    ok(M.validateCard({ ...card, createdAt: '2024-02-29T10:00:00Z', updatedAt: '2024-02-29T10:00:01Z' })); // bisestile
    bad(M.validateCard({ ...card, createdAt: '2026-12-17T10:00:00Z', updatedAt: '2026-12-17T09:59:59Z' }), 'updatedAt');
    bad(M.validateCard({ ...card, createdAt: '2026-12-17T10:00:00Z', updatedAt: '2025-12-17T10:00:00Z' }), 'updatedAt');
    for (const d of ['2026-02-30', '2026-13-01', '2026-00-10', '2026-12-32']) {
      bad(M.validateDailyPlan({ date: d, reviewIds: [], newIds: [], estimatedMinutes: 0, extraBlocks: 0 }), 'date');
    }
    ok(M.validateDailyPlan({ date: '2024-02-29', reviewIds: [], newIds: [], estimatedMinutes: 0, extraBlocks: 0 }));
  });

  it('profondità minima: senza minDepth vale 18 (Regola n.1)', () => {
    bad(M.validateEvaluation({ ...evaluation(), depth: 1 }, ctx), 'depth');
    bad(M.validateEvaluation({ ...evaluation(), depth: 17 }, ctx), 'depth');
    ok(M.validateEvaluation({ ...evaluation(), depth: MIN_EVAL_DEPTH }, ctx));
    ok(M.validateEvaluation({ ...evaluation(), depth: 10 }, { ...ctx, minDepth: 10 })); // dichiarato esplicitamente
  });

  it('markup: linea [[l:...]] spezzata su più righe è rifiutata con un messaggio chiaro', () => {
    const e: M.Errors = [];
    M.checkMarkup('Prova [[l:P:e2e4\ne7e5]] fine', 0, 'base', e);
    expect(motivi(e)).toMatch(/una sola riga/);
    const ok1: M.Errors = [];
    M.checkMarkup('Prova [[l:P:e2e4 e7e5]] fine', 0, 'base', ok1);
    expect(ok1.length).toBe(0);
  });

  it('markup ostile: tempo lineare e testo troppo lungo rifiutato', () => {
    const timed = (text: string): M.Errors => {
      const e: M.Errors = [];
      const t0 = performance.now();
      M.checkMarkup(text, 0, 'base', e);
      expect(performance.now() - t0).toBeLessThan(2_000);
      return e;
    };
    for (const hostile of ['[['.repeat(1e6), '[[]'.repeat(1e6), `${'[[]'.repeat(5e5)}]]`, `${'[['.repeat(5e5)}]`, '[[l:'.repeat(2.5e5)]) {
      const e = timed(hostile);
      expect(motivi(e)).toMatch(/troppo lungo/);
    }
    // sotto il tetto, ma ostile: nessuna eccezione, errori limitati
    const n = maxExplanationChars / 3;
    for (const hostile of ['[['.repeat(n), '[[]'.repeat(n), `${'[[]'.repeat(n - 1)}]]`, '[[f:1]]'.repeat(1000)]) {
      const e = timed(hostile.slice(0, maxExplanationChars));
      expect(e.length).toBeLessThanOrEqual(MAX_VALIDATION_ERRORS + 1);
    }
    const okMsg: M.Errors = [];
    M.checkMarkup('a'.repeat(maxExplanationChars), 0, 'base', okMsg);
    expect(okMsg.length).toBe(0);
    bad(M.validateExplanation({ ...explanation(), base: 'a'.repeat(maxExplanationChars + 1) }, ctx), 'base');
  });

  it('clip: messaggi corti anche con valori da 1 MB', () => {
    expect(M.clip('abc', 80)).toBe('abc');
    expect(M.clip('x'.repeat(200), 80)).toBe(`${'x'.repeat(80)}…`);
    const huge = 'z'.repeat(1_000_000);
    const all: M.Errors[] = [
      M.validateExplanation({ ...explanation(), src: [huge] }, ctx),
      M.validateExplanation({ ...explanation(), base: `[[${huge}]]` }, ctx),
      M.validateExplanation({ ...explanation(), base: `[[f:${huge}]]` }, ctx),
      M.validatePuzzlesFile({ formatVersion: 1, puzzles: [{ [huge]: 1 }] }, ctx),
    ];
    const dup: M.Errors = [];
    M.unique([huge, huge], 'x', dup, 'id');
    all.push(dup);
    for (const e of all) {
      expect(e.length).toBeGreaterThan(0);
      for (const x of e) expect(x.path.length + x.reason.length).toBeLessThan(700);
    }
  });

  it('tetto sul totale dei nodi del file di repertorio', () => {
    const per = Math.floor(MAX_FILE_NODES / 3) + 1;
    const mk = (id: string) => ({ id, color: 'w', level: 2, params: {}, metrics: {}, nodes: new Array<unknown>(per).fill(1) });
    const e = noThrow(() => M.validateRepertoireFile({ formatVersion: 1, level: 2, trees: [mk('a'), mk('b'), mk('c'), mk('d')], proposals: [] }, ctx));
    expect(motivi(e)).toMatch(/troppi nodi nel file/);
    expect(e.length).toBe(1);
  });

  it('riga "altri N errori omessi": una sola, in coda, anche passando da pushAll', () => {
    const sub: M.Errors = [];
    for (let i = 0; i < MAX_VALIDATION_ERRORS + 50; i++) M.add(sub, `s${i}`, 'x');
    const e: M.Errors = [];
    for (let i = 0; i < MAX_VALIDATION_ERRORS - 3; i++) M.add(e, `a${i}`, 'x');
    M.pushAll(e, sub);
    M.pushAll(e, sub);
    M.add(e, 'z', 'x');
    expect(e.length).toBe(MAX_VALIDATION_ERRORS + 1);
    expect(e.filter((x) => /omessi/.test(x.reason)).length).toBe(1);
    expect(e[MAX_VALIDATION_ERRORS]!.reason).toMatch(/^altri \d+ errori omessi$/);
    expect(e.slice(0, MAX_VALIDATION_ERRORS).some((x) => /omessi/.test(x.reason))).toBe(false);
  });

  it('prestazioni: 50.000 record validati in tempo ragionevole', () => {
    const recs = new Array<unknown>(50_000).fill(0).map((_, i) => ({ ...position(), key: KEY, openings: [`${i}`] }));
    const t0 = performance.now();
    const e = noThrow(() => M.validatePositionBucket({ formatVersion: 1, bucket: M.bucketOf(KEY), records: recs }, ctx));
    const ms = performance.now() - t0;
    expect(e.length).toBeGreaterThan(0); // chiavi duplicate: errori limitati
    expect(e.length).toBeLessThanOrEqual(MAX_VALIDATION_ERRORS + 1);
    expect(ms).toBeLessThan(5_000); // di solito ~1 s
  });
});
