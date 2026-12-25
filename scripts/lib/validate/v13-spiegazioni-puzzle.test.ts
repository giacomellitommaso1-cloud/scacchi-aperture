// Test di V13 (spiegazioni dei puzzle, V1-072): campione deterministico, puzzle alterati che devono essere scartati,
// confronto della soluzione con la cache dell'archivio (--profondo). Dati piccoli costruiti a mano, con mosse vere.
import { readFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fattiDelPuzzle, generaSpiegazione, loadLexicon } from '../../../src/core/explain';
import type { Puzzle, SourceRef } from '../../../src/core/model';
import { registryFrom } from '../../../src/core/model';
import type { Contesto } from './tipi';
import { campioneDeterministico, esaminaPuzzle, v13SpiegazioniPuzzle } from './v13-spiegazioni-puzzle';

// Il generatore è quello vero; si sostituisce solo nel test del puzzle senza spiegazione.
vi.mock('../../../src/core/explain', async (importOriginal) => {
  const vero = await importOriginal<typeof import('../../../src/core/explain')>();
  return { ...vero, generaSpiegazione: vi.fn(vero.generaSpiegazione) };
});

const TEAM: SourceRef = { id: 'team-text', kind: 'team-text', url: 'https://example.org/team', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0', params: { author: 'team' } };
const PUZ_SRC: SourceRef = { id: 'lichess-puzzles', kind: 'lichess-puzzles', url: 'https://database.lichess.org/lichess_db_puzzle.csv.zst', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0-1.0', params: {} };
const REG = registryFrom([TEAM, PUZ_SRC]);
const LESSICO_JSON = JSON.parse(readFileSync(join(__dirname, '../../../data/manual/lessico-giudizi.json'), 'utf8')) as unknown;
const LESSICO = loadLexicon(LESSICO_JSON, { sources: REG });

const base = { rating: 800, rd: 80, popularity: 100, plays: 1000, openingTags: [], families: [], rowHash: 'x', src: 'lichess-puzzles' };
const pz = (id: string, fen: string, moves: string[], themes: string[]): Puzzle => ({ id, fen, moves, themes, ...base });
const MATTO1 = pz('V91TC', '1r2R1k1/p4ppp/8/3p1P2/QP3q2/2B5/P1P3Pn/6K1 b - - 1 29', ['b8e8', 'a4e8'], ['endgame', 'mate', 'mateIn1', 'oneMove']);
const FORCHETTA = pz('lCNWs', 'r7/r6k/2p2ppp/np1p4/3P4/1qN1P2P/2Q2PP1/R1R3K1 w - - 0 31', ['c2b3', 'a5b3', 'a1a7', 'a8a7'], ['advantage', 'fork', 'middlegame', 'short']);
const SICURO = pz('t2', '6k1/p4r2/8/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6', 'd1d5', 'g8g7', 'd5b3'], ['advantage']);
// Riga vera dell'archivio (2UeyV): la soluzione finisce con una cattura (d6g3) che il Bianco può ricatturare. Il verificatore
// (V1-052) non prova il saldo di una linea così: il generatore non produce il fatto `materiale` (V1-072), quindi nessuna frase tolta.
const RICATTURA = pz('2UeyV', 'r3r1k1/pp3ppp/3b4/4q3/1P6/P4Q1P/4PPBP/R4RK1 w - - 3 18', ['f3g3', 'e5a1', 'f1a1', 'd6g3'], ['advantage', 'discoveredAttack', 'master', 'middlegame', 'short']);

/** Contesto finto per V13: solo i campi che il controllo usa; la radice serve alla cache (`.cache/puzzle`). */
function ctxDi(files: Record<string, unknown>, opz: { radice?: string; profondo?: boolean } = {}): Contesto {
  return {
    radice: opz.radice ?? '/inesistente',
    ci: false,
    file: Object.keys(files),
    byte: () => 0,
    leggiGrezzo: () => Buffer.alloc(0),
    leggiJson: (rel: string) => (rel in files ? { ok: true, valore: files[rel] } : { ok: false, motivo: 'assente' }),
    esiste: (rel: string) => rel in files,
    registro: REG,
    registroOrigine: 'public',
    registroPercorso: '',
    registroErrori: [],
    registroInCache: false,
    locale: false,
    profondo: opz.profondo ?? false,
    idAperture: undefined,
    tokenLichess: undefined,
  } as unknown as Contesto;
}

/** File di puzzle nel formato pubblicato: `{ formatVersion, puzzles: [...] }`, come in public/data/puzzles. */
const fileDi = (puzzles: Puzzle[]): Record<string, unknown> => ({ formatVersion: 1, puzzles });
const FILE_FORCHETTE = 'public/data/puzzles/t-fork.json.gz';
const FILE_LESSICO = 'data/manual/lessico-giudizi.json';

describe('campione deterministico', () => {
  it('stesso seme, stessi puzzle, nell\'ordine originale', () => {
    const voci = Array.from({ length: 50 }, (_, i) => i);
    const a = campioneDeterministico(voci, 10);
    expect(a).toHaveLength(10);
    expect(campioneDeterministico(voci, 10)).toEqual(a);
    expect([...a].sort((x, y) => x - y)).toEqual(a);
    expect(new Set(a).size).toBe(10);
  });

  it('se i puzzle sono meno del campione, si controllano tutti', () => {
    expect(campioneDeterministico([1, 2, 3], 1000)).toEqual([1, 2, 3]);
  });
});

describe('esaminaPuzzle: una spiegazione dall\'app', () => {
  it('una spiegazione vera non dà motivi', () => {
    expect(esaminaPuzzle(MATTO1, LESSICO, REG)).toEqual({ motivi: [] });
  });

  it('una soluzione con una mossa illegale non ha spiegazione: è uno scarto', () => {
    const rotto = pz('rotto', MATTO1.fen, ['b8e8', 'a4a9'], ['mate']);
    const e = esaminaPuzzle(rotto, LESSICO, REG);
    expect(e.motivi[0]).toMatch(/nessuna spiegazione possibile/);
  });

  it('ricattura in fondo alla soluzione: nessun fatto materiale, nessuna frase tolta, nessun motivo', () => {
    expect(fattiDelPuzzle(RICATTURA)?.materiale).toBeUndefined();
    expect(esaminaPuzzle(RICATTURA, LESSICO, REG).motivi).toEqual([]);
  });

  it('una fonte fuori dal registro è segnalata', () => {
    const e = esaminaPuzzle({ ...MATTO1, src: 'fonte-inventata' }, LESSICO, REG);
    expect(e.motivi.some((m) => /non presente nel registro/.test(m))).toBe(true);
  });
});

describe('V13 nel controllo (esegui)', () => {
  it('puzzle veri: nessuno scarto, tutti controllati', async () => {
    const files = { [FILE_FORCHETTE]: fileDi([MATTO1, FORCHETTA]), [FILE_LESSICO]: LESSICO_JSON };
    const r = v13SpiegazioniPuzzle.esegui(ctxDi(files));
    expect(r.controllati).toBe(2);
    expect(r.scarti).toEqual([]);
  });

  it('un puzzle con una mossa illegale è scartato, con id e file', () => {
    const rotto = { ...FORCHETTA, moves: ['c2b3', 'a5b3', 'a1a7', 'h8h1'] };
    const files = { [FILE_FORCHETTE]: fileDi([MATTO1, rotto]), [FILE_LESSICO]: LESSICO_JSON };
    const r = v13SpiegazioniPuzzle.esegui(ctxDi(files));
    expect(r.scarti).toHaveLength(1);
    expect(r.scarti[0]).toMatchObject({ file: FILE_FORCHETTE, id: 'lCNWs', tipo: 'spiegazione' });
  });

  it('ricattura in fondo alla soluzione: nessuno scarto (la frase non si genera più, non si toglie)', () => {
    const files = { [FILE_FORCHETTE]: fileDi([RICATTURA]), [FILE_LESSICO]: LESSICO_JSON };
    const r = v13SpiegazioniPuzzle.esegui(ctxDi(files));
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(1);
  });

  it.each(['verifica non superata: x', 'fatti insufficienti dopo aver tolto le frasi non confermate (x)', 'errore nel modello: x'])(
    'un puzzle senza spiegazione è uno scarto con il motivo (%s)',
    (motivo) => {
      vi.mocked(generaSpiegazione).mockReturnValueOnce({ ok: false, testo: 'Analisi non disponibile', motivo });
      const files = { [FILE_FORCHETTE]: fileDi([FORCHETTA]), [FILE_LESSICO]: LESSICO_JSON };
      const r = v13SpiegazioniPuzzle.esegui(ctxDi(files));
      expect(r.scarti).toHaveLength(1);
      expect(r.scarti[0]).toMatchObject({ file: FILE_FORCHETTE, id: 'lCNWs', tipo: 'spiegazione' });
      expect(r.scarti[0]!.motivo).toContain(motivo);
    },
  );

  it.each([
    ['assente', {}, /non leggibile/],
    ['rotto', { [FILE_LESSICO]: { rotto: true } }, /non valido/],
  ])('con dei puzzle, un lessico %s è uno scarto', (_nome, lessico, motivo) => {
    const r = v13SpiegazioniPuzzle.esegui(ctxDi({ [FILE_FORCHETTE]: fileDi([MATTO1]), ...lessico }));
    expect(r.controllati).toBe(0);
    expect(r.scarti.map((s) => [s.file, s.tipo])).toEqual([[FILE_LESSICO, 'lessico']]);
    expect(r.scarti[0]!.motivo).toMatch(motivo);
  });

  it('gruppi «t-<tema>»: controlla anche la frase con il tema della lezione', async () => {
    const { generaSpiegazione: vero } = await vi.importActual<typeof import('../../../src/core/explain')>('../../../src/core/explain');
    // Si guasta solo la frase che nomina l'inchiodatura: compare soltanto se la lezione è «pin».
    const due = { ...FORCHETTA, themes: ['fork', 'pin'] };
    vi.mocked(generaSpiegazione).mockImplementation((...a) => (a[1].tema?.theme === 'pin'
      ? { ok: false, testo: 'Analisi non disponibile', motivo: 'guasto di prova' }
      : vero(...a)));
    try {
      const esegui = (file: string) => v13SpiegazioniPuzzle.esegui(ctxDi({ [file]: fileDi([due]), [FILE_LESSICO]: LESSICO_JSON })).scarti;
      expect(esegui(FILE_FORCHETTE)).toEqual([]);
      expect(esegui('public/data/puzzles/f-caro_kann_defense.json.gz')).toEqual([]);
      const s = esegui('public/data/puzzles/t-pin.json.gz');
      expect(s).toHaveLength(1);
      expect(s[0]!.motivo).toMatch(/tema della lezione «pin».*guasto di prova/);
    } finally {
      vi.mocked(generaSpiegazione).mockImplementation(vero);
    }
  });

  it('senza puzzle, un lessico assente non dà scarti', () => {
    expect(v13SpiegazioniPuzzle.esegui(ctxDi({})).scarti).toEqual([]);
  });
});

describe('V13 --profondo: soluzione contro l\'archivio', () => {
  let radice: string;
  beforeEach(() => {
    radice = mkdtempSync(join(tmpdir(), 'v13-cache-'));
  });
  afterEach(() => {
    rmSync(radice, { recursive: true, force: true });
  });

  /** Scrive una cache dell'archivio con le mosse dei puzzle dati (come `.cache/puzzle/passata.json`). */
  function scriviCache(puzzle: { id: string; moves: string[] }[]): void {
    mkdirSync(join(radice, '.cache', 'puzzle'), { recursive: true });
    const secchi = { 'f:fork:1000': puzzle.map((p) => ({ id: p.id, rowHash: 'a'.repeat(40), moves: p.moves })) };
    writeFileSync(join(radice, '.cache', 'puzzle', 'passata.json'), JSON.stringify({ formatVersion: 1, prova: false, secchi }));
  }

  it('la soluzione uguale all\'archivio non dà scarti', () => {
    scriviCache([{ id: 'lCNWs', moves: FORCHETTA.moves }, { id: 'V91TC', moves: MATTO1.moves }]);
    const files = { [FILE_FORCHETTE]: fileDi([MATTO1, FORCHETTA]), [FILE_LESSICO]: LESSICO_JSON };
    const r = v13SpiegazioniPuzzle.esegui(ctxDi(files, { radice, profondo: true }));
    expect(r.scarti).toEqual([]);
  });

  it('una soluzione cambiata rispetto all\'archivio è scartata come «archivio»', () => {
    // Nel file la forchetta ha un'altra ultima mossa (h7h8, legale): la spiegazione resta coerente con il file, ma non con l'archivio.
    const cambiata = { ...FORCHETTA, moves: ['c2b3', 'a5b3', 'a1a7', 'h7h8'] };
    expect(esaminaPuzzle(cambiata, LESSICO, REG).motivi).toEqual([]); // la linea alterata è legale: a rivelarla è solo l'archivio
    scriviCache([{ id: 'lCNWs', moves: FORCHETTA.moves }, { id: 'V91TC', moves: MATTO1.moves }]);
    const files = { [FILE_FORCHETTE]: fileDi([MATTO1, cambiata]), [FILE_LESSICO]: LESSICO_JSON };
    const r = v13SpiegazioniPuzzle.esegui(ctxDi(files, { radice, profondo: true }));
    expect(r.scarti.map((s) => [s.id, s.tipo])).toEqual([['lCNWs', 'archivio']]);
    expect(r.scarti[0]!.motivo).toMatch(/soluzione diversa dall'archivio/);
  });

  it('un puzzle che la cache non conosce non si confronta: è uno scarto di archivio', () => {
    scriviCache([{ id: 'V91TC', moves: MATTO1.moves }]);
    const files = { [FILE_FORCHETTE]: fileDi([MATTO1, FORCHETTA]), [FILE_LESSICO]: LESSICO_JSON };
    const r = v13SpiegazioniPuzzle.esegui(ctxDi(files, { radice, profondo: true }));
    expect(r.scarti.map((s) => [s.id, s.tipo])).toEqual([['lCNWs', 'archivio']]);
  });

  it('senza cache, in modalità severa --profondo segnala la cache come scarto', () => {
    const files = { [FILE_FORCHETTE]: fileDi([MATTO1]), [FILE_LESSICO]: LESSICO_JSON };
    const r = v13SpiegazioniPuzzle.esegui(ctxDi(files, { radice, profondo: true }));
    expect(r.scarti.some((s) => s.file === '.cache/puzzle/passata.json')).toBe(true);
  });
});
