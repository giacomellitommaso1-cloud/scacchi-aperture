// Test di V9 (corso) con file rotti in memoria: un difetto per test. Il contesto finto è `ctxProva` (contesto-prova.ts).
// Fonti di prova: `T1` (team-text) è nel registro; `FANTASMA` no. Lo schema dei file di corso è di V1: qui non compare mai `corso-schema`.
import { describe, expect, it } from 'vitest';
import { ctxProva } from './contesto-prova';
import { v9Corso, CORSO_BUNDLE } from './v9-corso';
import type { Scarto } from './tipi';

const FEN_A = 'k7/8/8/8/8/8/8/4K2R w - - 0 1';
const FEN_B = '8/k7/8/8/8/8/8/4K2R w - - 1 2';
const H1_TUTTE = ['h1h2', 'h1h3', 'h1h4', 'h1h5', 'h1h6', 'h1h7', 'h1h8', 'h1g1', 'h1f1'];
const MANUALE = 'data/manual/corso/prova.json';
const TEMA = 'public/data/puzzles/t-mateIn1.json.gz';

/** Puzzle di prova: dalla posizione prima della mossa dell'avversario (a8a7), la soluzione è h1h7. */
const PUZZLE_A = { id: 'pzA', fen: 'k7/8/8/8/8/8/8/4K2R b - - 0 1', moves: ['a8a7', 'h1h7'], rating: 1000, themes: ['mateIn1'], families: [] };
const FILE_PUZZLE = { [TEMA]: { formatVersion: 1, puzzles: [PUZZLE_A] } };

const esempio = (mod: Record<string, unknown> = {}): Record<string, unknown> => ({
  type: 'esempio', fen: FEN_A, prompt: 'Dai scacco al re nero con la torre.', expect: ['h1h8'], check: 'scacco', src: 'T1', ...mod,
});
const lezione = (mod: Record<string, unknown> = {}, passi?: unknown[]): Record<string, unknown> => ({
  id: 'prova-scacco', module: 'basi', order: 1, title: 'Prova della torre', status: 'bozza',
  steps: passi ?? [
    { type: 'concetto', text: 'La torre dà scacco al re in linea retta.' },
    esempio(),
    esempio({ check: 'mosse-legali', expect: H1_TUTTE, prompt: 'Muovi la torre.' }),
    { type: 'esercizi', theme: 'mateIn1', count: 1 },
  ],
  ...mod,
});
const corso = (ls: Record<string, unknown>[]): Record<string, unknown> => ({ formatVersion: 1, lessons: ls });

/** Esegue V9 su un insieme di file; `FILE_PUZZLE` è sempre presente, così i temi esistono. */
function esegui(file: Record<string, unknown>): Scarto[] {
  return v9Corso.esegui(ctxProva({ ...FILE_PUZZLE, ...file })).scarti;
}
const tipi = (s: Scarto[]): string[] => s.map((x) => `${x.tipo}: ${x.motivo}`);

describe('V9 corso: file di lavoro e bundle', () => {
  it('una lezione giusta, in bozza nel file di lavoro, non dà scarti', () => {
    const r = v9Corso.esegui(ctxProva({ ...FILE_PUZZLE, [MANUALE]: corso([lezione()]) }));
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(1);
  });
  it('una lezione in bozza nel bundle di produzione è uno scarto; quella approvata no', () => {
    const bozzaNelBundle = esegui({ [CORSO_BUNDLE]: corso([lezione()]) });
    expect(bozzaNelBundle).toEqual([
      expect.objectContaining({ file: CORSO_BUNDLE, id: 'prova-scacco', tipo: 'bozza-nel-bundle' }),
    ]);
    expect(esegui({ [CORSO_BUNDLE]: corso([lezione({ status: 'approvato' })]) })).toEqual([]);
  });
  it('lo stato bozza del file di lavoro non conta: lo conta solo il bundle', () => {
    const misto = esegui({ [MANUALE]: corso([lezione()]), [CORSO_BUNDLE]: corso([lezione({ status: 'approvato' })]) });
    expect(misto).toEqual([]);
  });
  it('un file che non passa lo schema non dà scarti in V9: lo scarto di schema è di V1', () => {
    expect(esegui({ [MANUALE]: corso([lezione({ module: 'xxx' })]) })).toEqual([]);
  });
  it('un file illeggibile non dà scarti in V9 e non blocca gli altri file: lo segnala V1', () => {
    const r = v9Corso.esegui(ctxProva({ ...FILE_PUZZLE, [MANUALE]: new Error('JSON non valido'), [CORSO_BUNDLE]: corso([lezione({ status: 'bozza' })]) }));
    expect(r.scarti.map((x) => x.tipo)).toEqual(['bozza-nel-bundle']);
  });
  it('bundle assente: nessuno scarto, ma un avviso; con il bundle presente nessun avviso', () => {
    const r = v9Corso.esegui(ctxProva({ ...FILE_PUZZLE }));
    expect(r.scarti).toEqual([]);
    expect(r.avvisi).toEqual([expect.stringContaining(CORSO_BUNDLE)]);
    const conBundle = v9Corso.esegui(ctxProva({ ...FILE_PUZZLE, [CORSO_BUNDLE]: corso([lezione({ status: 'approvato' })]) }));
    expect(conBundle.avvisi).toEqual([]);
  });
});

describe('V9 corso: esempi', () => {
  it('posizione illegale: scarto legalita', () => {
    const s = esegui({ [MANUALE]: corso([lezione({}, [esempio({ fen: '7k/8/5QK1/8/8/8/8/8 w - - 0 1' })])]) });
    expect(tipi(s)).toEqual(['legalita: passo 1: il lato che non muove è sotto scacco']);
  });
  it('expect incompleto, con una mossa in più, vuoto', () => {
    expect(tipi(esegui({ [MANUALE]: corso([lezione({}, [esempio({ check: 'mosse-legali', expect: H1_TUTTE.slice(1) })])]) }))[0]).toMatch(/^expect: .*mancano h1h2/);
    expect(tipi(esegui({ [MANUALE]: corso([lezione({}, [esempio({ expect: ['h1h8', 'h1g1'] })])]) }))[0]).toMatch(/in più h1g1/);
    expect(tipi(esegui({ [MANUALE]: corso([lezione({}, [esempio({ expect: [] })])]) }))).toEqual(['expect: passo 1: expect vuoto']);
  });
  it('check falso (dichiarato «matto» con una mossa che dà solo scacco) e check sconosciuto', () => {
    expect(tipi(esegui({ [MANUALE]: corso([lezione({}, [esempio({ check: 'matto' })])]) }))[0]).toMatch(/«matto»/);
    expect(tipi(esegui({ [MANUALE]: corso([lezione({}, [esempio({ check: 'boh' })])]) }))).toEqual(['check: passo 1: check sconosciuto: boh']);
  });
  it('fonte assente dal registro', () => {
    expect(tipi(esegui({ [MANUALE]: corso([lezione({}, [esempio({ src: 'FANTASMA' })])]) }))).toEqual([
      'fonte: passo 1: src "FANTASMA" non presente nel registro delle fonti',
    ]);
  });
  it('puzzleId facoltativo: assente va bene; giusto va bene; sbagliato è uno scarto', () => {
    expect(esegui({ [MANUALE]: corso([lezione({}, [esempio({ fen: FEN_B, expect: ['h1h7'] })])]) })).toEqual([]);
    expect(esegui({ [MANUALE]: corso([lezione({}, [esempio({ fen: FEN_B, expect: ['h1h7'], puzzleId: 'pzA' })])]) })).toEqual([]);
    const sbagliato = esegui({ [MANUALE]: corso([lezione({}, [esempio({ puzzleId: 'pzA' })])]) });
    expect(sbagliato.map((x) => x.tipo)).toContain('puzzle');
    expect(tipi(esegui({ [MANUALE]: corso([lezione({}, [esempio({ fen: FEN_B, expect: ['h1h7'], puzzleId: 'nessuno' })])]) }))).toEqual([
      'puzzle: passo 1: puzzle "nessuno" non trovato nell\'archivio',
    ]);
  });
  it('puzzleId: la soluzione dell\'archivio deve stare tra le mosse di expect', () => {
    const s = esegui({
      [MANUALE]: corso([lezione({}, [esempio({ fen: FEN_B, check: 'mosse-legali', expect: ['h1h2'], puzzleId: 'pzA' })])]),
    });
    expect(tipi(s)).toContain("puzzle: passo 1: la soluzione dell'archivio (h1h7) non è tra le mosse di expect");
  });
});

describe('V9 corso: esercizi', () => {
  it('tema senza file di puzzle è uno scarto', () => {
    const s = esegui({ [MANUALE]: corso([lezione({}, [{ type: 'esercizi', theme: 'fork', count: 1 }])]) });
    expect(s.map((x) => x.tipo)).toEqual(['esercizi']);
    expect(s[0]!.motivo).toMatch(/senza file di puzzle/);
  });
  it('count più alto dei puzzle del file è uno scarto', () => {
    const s = esegui({ [MANUALE]: corso([lezione({}, [{ type: 'esercizi', theme: 'mateIn1', count: 2 }])]) });
    expect(s.map((x) => x.motivo)).toEqual(['passo 1: count 2 più alto dei puzzle del tema "mateIn1" (1)']);
  });
  it('tema del file con count giusto non dà scarti', () => {
    expect(esegui({ [MANUALE]: corso([lezione({}, [{ type: 'esercizi', theme: 'mateIn1', count: 1 }])]) })).toEqual([]);
  });
});

describe('V9 corso: lezione con più difetti', () => {
  it('ogni difetto è uno scarto con file e id della lezione', () => {
    const rotta = lezione({ status: 'bozza' }, [esempio({ src: 'FANTASMA', expect: [] })]);
    const s = esegui({ [CORSO_BUNDLE]: corso([rotta]) });
    expect(s.every((x) => x.file === CORSO_BUNDLE && x.id === 'prova-scacco')).toBe(true);
    // `expect` vuoto e fonte sconosciuta: due scarti di V9, più quello del bundle; nessuno scarto di schema
    expect(new Set(s.map((x) => x.tipo))).toEqual(new Set(['bozza-nel-bundle', 'expect', 'fonte']));
  });
});
