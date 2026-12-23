// Test di V9 (corso) con file rotti in memoria: un difetto per test. Il contesto finto è `ctxProva` (contesto-prova.ts).
// Fonti di prova: `T1` (team-text) è nel registro; `FANTASMA` no. Lo schema dei file di corso è di V1: qui non compare mai `corso-schema`.
import { describe, expect, it } from 'vitest';
import { ctxProva } from './contesto-prova';
import { v9Corso, CORSO_BUNDLE } from './v9-corso';
import type { Scarto } from './tipi';
import { positionKey } from '../../../src/core/chess';
import { FILE_VALUTAZIONI_CORSO, fenDopo } from '../corso-valutazioni';

const FEN_A = 'k7/8/8/8/8/8/8/4K2R w - - 0 1';
const FEN_B = '8/k7/8/8/8/8/8/4K2R w - - 1 2';
const H1_TUTTE = ['h1h2', 'h1h3', 'h1h4', 'h1h5', 'h1h6', 'h1h7', 'h1h8', 'h1g1', 'h1f1'];
const MANUALE = 'data/manual/corso/prova.json';
const TEMA = 'public/data/puzzles/t-mateIn1.json.gz';

/** Puzzle di prova: dalla posizione prima della mossa dell'avversario (a8a7), la soluzione è h1h7. */
const PUZZLE_A = { id: 'pzA', fen: 'k7/8/8/8/8/8/8/4K2R b - - 0 1', moves: ['a8a7', 'h1h7'], rating: 1000, themes: ['mateIn1'], families: [] };
const PRINCIPI = 'data/manual/principi.json';
const ARROCCO_CORTO = 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1';
const FILE_PRINCIPI = { [PRINCIPI]: { formatVersion: 1, principles: [
  { id: 'sicurezza-re', check: 'sicurezzaRe' }, { id: 'stesso-pezzo', check: 'stessoPezzo' },
] } };
/** Valutazioni di prova (fonte S3, del motore): la posizione e quella dopo l'arrocco, con i cp dati dal lato del Bianco. */
const voce = (cp: number, depth = 20): unknown => ({ data: '2026-12-18T01:00:00Z', eval: { src: 'S3', depth, nodes: 1, multipv: 1, pvs: [{ moves: [], cp }] } });
const valutazioni = (voci: Record<string, unknown>): Record<string, unknown> => ({ [FILE_VALUTAZIONI_CORSO]: { formatVersion: 1, parametri: {}, valutazioni: voci } });
const PRIMA = positionKey(ARROCCO_CORTO);
const DOPO = positionKey(fenDopo(ARROCCO_CORTO, 'e1g1'));
const conLinea = (cp: number, mossa: string, depth = 20): unknown => ({ data: '2026-12-18T01:00:00Z', eval: { src: 'S3', depth, nodes: 1, multipv: 1, pvs: [{ moves: [mossa], cp }] } });
const BUONE = { [PRIMA]: conLinea(30, 'e1g1'), [DOPO]: conLinea(30, 'd7d6') };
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

describe("V9 corso: check 'principio'", () => {
  const principio = (mod: Record<string, unknown> = {}): Record<string, unknown> => esempio({ fen: ARROCCO_CORTO, check: 'principio', principle: 'sicurezza-re', expect: ['e1g1'], ...mod });
  const prova = (passo: Record<string, unknown>, extra: Record<string, unknown> = FILE_PRINCIPI, voci: Record<string, unknown> = BUONE): string[] => tipi(esegui({ ...valutazioni(voci), ...extra, [MANUALE]: corso([lezione({}, [passo])]) }));
  it('legge i principi da data/manual/principi.json', () => {
    expect(prova(principio())).toEqual([]);
    expect(prova(principio({ principle: 'boh' }))).toEqual(['check: passo 1: principio "boh" non presente in principi.json']);
    expect(prova(principio({ principle: 'stesso-pezzo' }))[0]).toMatch(/escluso dal check 'principio'/);
    expect(prova(principio({ expect: ['e1g1', 'e1f1'] }))[0]).toMatch(/^expect: passo 1: .*in più e1f1/);
  });
  it('senza il file dei principi nessun principio esiste', () => {
    expect(prova(principio(), {})).toEqual(['check: passo 1: principi.json assente: non si può controllare il principio "sicurezza-re"']);
  });
  it('principi.json illeggibile o senza principles: il messaggio dice che il problema è il file', () => {
    expect(prova(principio(), { [PRINCIPI]: new Error('JSON non valido') })).toEqual([
      'check: passo 1: principi.json illeggibile: non si può controllare il principio "sicurezza-re"',
    ]);
    for (const rotto of [{ formatVersion: 1 }, { principles: 'no' }, []]) {
      expect(prova(principio(), { [PRINCIPI]: rotto })).toEqual([
        'check: passo 1: principi.json senza un elenco "principles": non si può controllare il principio "sicurezza-re"',
      ]);
    }
  });
  it('avoid: obbligatorio se una mossa che migliora perde troppo, e mai in expect', () => {
    const cattive = { ...BUONE, [DOPO]: conLinea(-200, 'd7d6') };
    // L'unica mossa che migliora perde 230 cp: va in avoid, e expect con quella mossa è sbagliato.
    const r = prova(principio(), FILE_PRINCIPI, cattive);
    expect(r).toEqual([
      expect.stringMatching(/^expect: passo 1: expect non coincide .*in più e1g1/),
      expect.stringMatching(/^expect: passo 1: avoid non coincide .*mancano e1g1/),
    ]);
    expect(prova(principio({ avoid: ['e1g1'] }))[0]).toMatch(/avoid non coincide .*in più e1g1/);
    expect(prova(principio({ avoid: [] }))).toEqual(['expect: passo 1: avoid deve essere un elenco non vuoto di mosse in UCI']);
    expect(tipi(esegui({ [MANUALE]: corso([lezione({}, [esempio({ avoid: ['h1g1'] })])]) }))).toEqual(["check: passo 1: avoid si usa solo con check 'principio'"]);
  });
  it('valutazione mancante, poco profonda, senza fonte, senza data, di un\'altra posizione: scarto e nessun confronto', () => {
    const scarti = (voci: Record<string, unknown>): string => {
      const r = prova(principio(), FILE_PRINCIPI, voci);
      expect(r).toHaveLength(1);
      expect(r[0]).toMatch(/^valutazione: passo 1: /);
      return r[0]!;
    };
    expect(scarti({ [PRIMA]: BUONE[PRIMA] })).toMatch(/dopo e1g1: valutazione mancante/);
    expect(scarti({ [DOPO]: BUONE[DOPO] })).toMatch(/posizione: valutazione mancante/);
    expect(scarti({ ...BUONE, [DOPO]: conLinea(30, 'd7d6', 17) })).toMatch(/rifiutata .*depth/);
    expect(scarti({ ...BUONE, [DOPO]: voce(30) })).toMatch(/rifiutata/);
    const rotta = (mod: Record<string, unknown>): Record<string, unknown> => ({ ...BUONE, [DOPO]: { data: '2026-12-18T01:00:00Z', eval: { src: 'S3', depth: 20, nodes: 1, multipv: 1, pvs: [{ moves: ['d7d6'], cp: 30 }], ...mod } } });
    expect(scarti(rotta({ src: 'FANTASMA' }))).toMatch(/assente dal registro/);
    expect(scarti(rotta({ src: 'T1' }))).toMatch(/rifiutata .*T1|fonte non del motore/);
    expect(scarti(rotta({ pvs: [{ moves: ['a7a1'], cp: 30 }] }))).toMatch(/non è legale/);
    expect(scarti({ ...BUONE, [DOPO]: { eval: (BUONE[DOPO] as { eval: unknown }).eval } })).toMatch(/senza data/);
    expect(prova(principio(), FILE_PRINCIPI, {})[0]).toMatch(/^valutazione: /);
    expect(tipi(esegui({ ...FILE_PRINCIPI, [MANUALE]: corso([lezione({}, [principio()])]) }))[0]).toMatch(/assente: valutazione mancante/);
  });
});

describe('V9 corso: mostra del passo concetto', () => {
  const concetto = (mostra: unknown): Record<string, unknown> => ({ type: 'concetto', text: 'La torre dà scacco al re.', mostra });
  const con = (...passi: unknown[]): Scarto[] => esegui({ [MANUALE]: corso([lezione({}, passi)]) });
  it('"prima" e una mossa di expect dell’esempio precedente vanno bene, anche con un altro concetto in mezzo', () => {
    expect(con(esempio(), concetto('prima'))).toEqual([]);
    expect(con(esempio(), { type: 'concetto', text: 'Testo.' }, concetto('h1h8'))).toEqual([]);
  });
  it('una mossa fuori da expect è uno scarto', () => {
    expect(tipi(con(esempio(), concetto('h1h2')))).toEqual([expect.stringContaining('passo 2: mostra "h1h2"')]);
  });
  it('senza un esempio prima, o con gli esercizi in mezzo, è uno scarto', () => {
    expect(tipi(con(concetto('prima'), esempio()))).toEqual([expect.stringContaining('mostra senza un esempio prima')]);
    expect(tipi(con(esempio(), { type: 'esercizi', theme: 'mateIn1', count: 1 }, concetto('prima')))).toEqual([expect.stringContaining('mostra senza un esempio prima')]);
  });
});
