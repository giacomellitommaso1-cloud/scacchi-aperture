// Test di V7 (puzzle) e dei controlli dei puzzle in `src/core/model/content.ts` (V1-051).
// Dati piccoli costruiti a mano, con mosse vere: ogni test cambia un solo difetto.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { COURSE_THEMES, LEVELS } from '../../../src/core/params';
import { registryFrom, validatePuzzle, validatePuzzleIndex } from '../../../src/core/model';
import type { SourceCtx, SourceRef } from '../../../src/core/model';
import { eseguiValidazione } from './esegui';
import { conteggiRicalcolati, difficoltaRicalcolata, identificativoFamiglia, leggiRowHashCache, v7Puzzle } from './v7-puzzle';
import type { Contesto } from './tipi';

const FEN_DOPO_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1';
const MOSSE_OK = ['g8f6', 'e4e5', 'f6d5'];
const HASH = 'b'.repeat(40);

interface PuzzleProva {
  id: string; fen: string; moves: string[]; rating: number; themes: string[]; families: string[]; openingTags: string[]; rowHash: string;
}
const puzzle = (mod: Partial<PuzzleProva> = {}): PuzzleProva => ({
  id: 'abc12', fen: FEN_DOPO_E4, moves: MOSSE_OK, rating: 1000, themes: ['fork'], families: ['Caro-Kann Defense'], openingTags: ['Caro-Kann_Defense'], rowHash: HASH, ...mod,
});
const P1 = puzzle();
const P2 = puzzle({ id: 'abc13', rating: 1500, families: [], openingTags: [] });

const conteggi = (ratings: number[]): Record<string, unknown> => conteggiRicalcolati(ratings) as unknown as Record<string, unknown>;
const perCento = (ratings: number[]): Record<string, number> => ratings.reduce<Record<string, number>>((o, r) => ({ ...o, [String(r - (r % 100))]: (o[String(r - (r % 100))] ?? 0) + 1 }), {});

/** Dati validi: un'apertura, una famiglia (un puzzle) e un tema (due puzzle), con indice coerente. */
function datiValidi(): Record<string, unknown> {
  return {
    'public/data/openings.json.gz': { formatVersion: 1, openings: [{ family: 'Caro-Kann Defense' }] },
    'public/data/puzzles/index.json.gz': {
      formatVersion: 1,
      src: 'lichess-puzzles',
      families: [{ family: 'Caro-Kann Defense', id: 'caro_kann_defense', file: 'f-caro_kann_defense', count: 1, difficulty: conteggi([1000]), bands: perCento([1000]) }],
      themes: [{ theme: 'fork', file: 't-fork', count: 2, difficulty: conteggi([1000, 1500]), bands: perCento([1000, 1500]) }],
    },
    'public/data/puzzles/f-caro_kann_defense.json.gz': { formatVersion: 1, puzzles: [P1] },
    'public/data/puzzles/t-fork.json.gz': { formatVersion: 1, puzzles: [P1, P2] },
  };
}

/** Contesto finto per il controllo: solo i campi che V7 usa. */
function ctxDi(files: Record<string, unknown>, opz: { radice?: string; profondo?: boolean; ci?: boolean; locale?: boolean } = {}): Contesto {
  return {
    radice: opz.radice ?? '/inesistente',
    ci: opz.ci ?? false,
    file: Object.keys(files),
    byte: () => 0,
    leggiGrezzo: () => Buffer.alloc(0),
    // Un Error nel mock è un file illeggibile (motivo = messaggio); un valore qualsiasi è il contenuto.
    leggiJson: (rel: string) => (rel in files ? (files[rel] instanceof Error ? { ok: false, motivo: files[rel].message } : { ok: true, valore: files[rel] }) : { ok: false, motivo: 'assente' }),
    esiste: (rel: string) => rel in files,
    registro: {},
    registroOrigine: 'public',
    registroPercorso: '',
    registroErrori: [],
    registroInCache: false,
    locale: opz.locale ?? false,
    profondo: opz.profondo ?? false,
    idAperture: undefined,
  } as unknown as Contesto;
}

const esegui = (files: Record<string, unknown>, opz?: { radice?: string; profondo?: boolean; ci?: boolean; locale?: boolean }) => v7Puzzle.esegui(ctxDi(files, opz));

/** Copia profonda dei dati validi, con una modifica a un percorso. */
const clona = (): Record<string, any> => JSON.parse(JSON.stringify(datiValidi())) as Record<string, any>;

describe('V7: difficoltà e identificativi', () => {
  it('fasce di SPEC 3.11 con il centro del livello 1 (800)', () => {
    expect(difficoltaRicalcolata(500, 800)).toBe('easy'); // [400, 650)
    expect(difficoltaRicalcolata(700, 800)).toBe('medium'); // [650, 950)
    expect(difficoltaRicalcolata(1000, 800)).toBe('hard'); // [950, 1250)
    expect(difficoltaRicalcolata(1300, 800)).toBeNull();
    expect(difficoltaRicalcolata(300, 800)).toBeNull(); // sotto il minimo 400
  });

  it('identificativo di file come nell\'archivio', () => {
    expect(identificativoFamiglia('Caro-Kann Defense')).toBe('caro_kann_defense');
    expect(identificativoFamiglia("King's Gambit")).toBe('kings_gambit');
  });
});

describe('V7: dati validi', () => {
  it('nessuno scarto, e conta ogni puzzle di ogni file', () => {
    const r = esegui(datiValidi());
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(3);
  });
});

describe('V7: mosse e posizione mostrata', () => {
  it('mossa della soluzione illegale: scarto di legalità con l\'identificativo', () => {
    const d = clona();
    d['public/data/puzzles/f-caro_kann_defense.json.gz'].puzzles[0].moves = ['g8f6', 'e4e5', 'a1a2'];
    const r = esegui(d);
    expect(r.scarti).toEqual([expect.objectContaining({ id: 'abc12', tipo: 'legalita' })]);
    expect(r.scarti[0]!.motivo).toMatch(/soluzione/);
  });

  it('prima mossa illegale: la posizione mostrata non esiste', () => {
    const d = clona();
    d['public/data/puzzles/f-caro_kann_defense.json.gz'].puzzles[0].moves = ['e2e4', 'e4e5', 'f6d5'];
    const r = esegui(d);
    expect(r.scarti.some((s) => s.tipo === 'legalita' && /prima mossa/.test(s.motivo))).toBe(true);
  });

  it('FEN non valida: scarto di legalità', () => {
    const d = clona();
    d['public/data/puzzles/t-fork.json.gz'].puzzles[1].fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNX w KQkq - 0 1';
    const r = esegui(d);
    expect(r.scarti).toEqual([expect.objectContaining({ id: 'abc13', tipo: 'legalita', motivo: 'FEN non valida' })]);
  });

  it('puzzle con meno di due mosse: scarto (la prima mossa e la soluzione mancano)', () => {
    const d = clona();
    d['public/data/puzzles/t-fork.json.gz'].puzzles[0].moves = ['g8f6'];
    const r = esegui(d);
    expect(r.scarti.some((s) => s.id === 'abc12' && /meno di 2 mosse/.test(s.motivo))).toBe(true);
  });
});

describe('V7: famiglie e appartenenza', () => {
  it('famiglia collegata assente da openings.json.gz: scarto', () => {
    const d = clona();
    d['public/data/puzzles/t-fork.json.gz'].puzzles[0].families = ['Famiglia Inventata'];
    const r = esegui(d);
    expect(r.scarti).toEqual([expect.objectContaining({ id: 'abc12', tipo: 'puzzle' })]);
  });

  it('puzzle nel file di una famiglia senza quella famiglia: scarto', () => {
    const d = clona();
    d['public/data/puzzles/f-caro_kann_defense.json.gz'].puzzles[0].families = [];
    const r = esegui(d);
    expect(r.scarti.some((s) => s.id === 'abc12' && /non è collegato alla famiglia/.test(s.motivo))).toBe(true);
  });

  it('puzzle nel file di un tema senza quel tema: scarto', () => {
    const d = clona();
    d['public/data/puzzles/t-fork.json.gz'].puzzles[1].themes = ['pin'];
    const r = esegui(d);
    expect(r.scarti.some((s) => s.id === 'abc13' && /non ha il tema/.test(s.motivo))).toBe(true);
  });

  it('identificativo della famiglia non uguale al nome: scarto dell\'indice', () => {
    const d = clona();
    d['public/data/puzzles/index.json.gz'].families[0].id = 'caro';
    const r = esegui(d);
    expect(r.scarti.some((s) => s.file === 'public/data/puzzles/index.json.gz' && /identificativo "caro"/.test(s.motivo))).toBe(true);
  });

  it('tema dell\'indice che non è un tema del corso: scarto', () => {
    const d = clona();
    expect(COURSE_THEMES).toContain('fork');
    d['public/data/puzzles/index.json.gz'].themes.push({ theme: 'opening', file: 't-opening', count: 1, difficulty: conteggi([1000]), bands: perCento([1000]) });
    d['public/data/puzzles/t-opening.json.gz'] = { formatVersion: 1, puzzles: [{ ...P1, themes: ['opening'] }] };
    const r = esegui(d);
    expect(r.scarti.some((s) => /non è un tema del corso/.test(s.motivo))).toBe(true);
  });
});

describe('V7: indice, conteggi e difficoltà', () => {
  it('conteggio nell\'indice diverso dai puzzle del file: scarto', () => {
    const d = clona();
    d['public/data/puzzles/index.json.gz'].families[0].count = 2;
    const r = esegui(d);
    expect(r.scarti.some((s) => /conteggio nell'indice 2, puzzle nel file 1/.test(s.motivo))).toBe(true);
  });

  it('difficoltà salvata diversa da quella ricalcolata dal rating: scarto', () => {
    const d = clona();
    d['public/data/puzzles/index.json.gz'].themes[0].difficulty['1'].easy = 5;
    const r = esegui(d);
    expect(r.scarti.some((s) => /difficoltà non uguale al rating/.test(s.motivo) && s.id === 't-fork')).toBe(true);
  });

  it('rating cambiato nel file senza aggiornare l\'indice: scarto di difficoltà', () => {
    const d = clona();
    d['public/data/puzzles/t-fork.json.gz'].puzzles[1].rating = 2400;
    const r = esegui(d);
    expect(r.scarti.some((s) => /difficoltà non uguale al rating/.test(s.motivo))).toBe(true);
  });

  it('file dell\'indice assente: scarto', () => {
    const d = clona();
    d['public/data/puzzles/index.json.gz'].themes.push({ theme: 'pin', file: 't-pin', count: 1, difficulty: conteggi([1000]), bands: perCento([1000]) });
    const r = esegui(d);
    expect(r.scarti.some((s) => /file indicato dall'indice assente/.test(s.motivo))).toBe(true);
  });

  it('file di puzzle non elencato nell\'indice: scarto', () => {
    const d = clona();
    d['public/data/puzzles/t-pin.json.gz'] = { formatVersion: 1, puzzles: [] };
    const r = esegui(d);
    expect(r.scarti.some((s) => s.file === 'public/data/puzzles/t-pin.json.gz' && /non elencato/.test(s.motivo))).toBe(true);
  });

  it('famiglia dell\'indice assente da openings.json.gz: scarto', () => {
    const d = clona();
    d['public/data/openings.json.gz'].openings = [];
    const r = esegui(d);
    expect(r.scarti.some((s) => /assente da openings.json.gz/.test(s.motivo))).toBe(true);
  });

  it('conteggi per livello ricalcolati: un valore per ogni livello della tabella', () => {
    const c = conteggiRicalcolati([1000]);
    expect(Object.keys(c)).toEqual(['1', '2', '3', '4', '5']);
    expect(LEVELS[1].puzzleCenter).toBe(800);
  });
});

describe('V7: confronto con l\'archivio (--profondo)', () => {
  let radice: string;
  beforeEach(() => {
    radice = mkdtempSync(join(tmpdir(), 'v7-test-'));
  });
  afterEach(() => {
    rmSync(radice, { recursive: true, force: true });
  });
  const scriviCache = (contenuto: unknown): void => {
    const p = join(radice, '.cache/puzzle/passata.json');
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, JSON.stringify(contenuto));
  };
  const cacheCon = (hashP1: string, prova = false): unknown => ({
    formatVersion: 1, prova, secchi: { 'f:caro_kann_defense:1000': [{ ...P1, rowHash: hashP1 }], 't:fork:1000': [{ ...P1, rowHash: hashP1 }, { ...P2 }] },
  });

  it('cache assente in modalità severa: scarto, non avviso', () => {
    const r = esegui(datiValidi(), { radice, profondo: true });
    expect(r.scarti.some((s) => s.tipo === 'archivio' && /assente/.test(s.motivo))).toBe(true);
  });

  it('cache assente con --locale: avviso chiaro, nessuno scarto', () => {
    const r = esegui(datiValidi(), { radice, profondo: true, locale: true });
    expect(r.scarti).toEqual([]);
    expect(r.avvisi.join(' ')).toMatch(/--profondo.*assente/);
  });
  it('senza --profondo il confronto non si fa e non c\'è avviso', () => {
    scriviCache(cacheCon('c'.repeat(40)));
    const r = esegui(datiValidi(), { radice });
    expect(r.scarti).toEqual([]);
    expect(r.avvisi).toEqual([]);
  });

  it('rowHash uguale alla cache: nessuno scarto e conteggio nell\'avviso', () => {
    scriviCache(cacheCon(HASH));
    const r = esegui(datiValidi(), { radice, profondo: true });
    expect(r.scarti).toEqual([]);
    expect(r.avvisi.join(' ')).toMatch(/3 puzzle confrontati/);
  });

  it('rowHash diverso dall\'archivio: scarto', () => {
    scriviCache(cacheCon('c'.repeat(40)));
    const r = esegui(datiValidi(), { radice, profondo: true });
    expect(r.scarti.some((s) => s.tipo === 'archivio' && s.id === 'abc12' && /rowHash diverso/.test(s.motivo))).toBe(true);
  });

  it('puzzle non presente nella cache: scarto esplicito, non silenzioso', () => {
    const c = cacheCon(HASH) as { secchi: Record<string, unknown[]> };
    c.secchi = { 'f:caro_kann_defense:1000': [{ ...P1, rowHash: HASH }] };
    scriviCache(c);
    const r = esegui(datiValidi(), { radice, profondo: true });
    expect(r.scarti.some((s) => s.id === 'abc13' && /non presente nella cache/.test(s.motivo))).toBe(true);
  });

  it('cache di prova in modalità severa: scarto', () => {
    scriviCache(cacheCon('c'.repeat(40), true));
    const r = esegui(datiValidi(), { radice, profondo: true });
    expect(r.scarti.some((s) => s.tipo === 'archivio' && /di prova/.test(s.motivo))).toBe(true);
  });
  it('in CI la cache non si usa: scarto in modalità severa', () => {
    scriviCache(cacheCon('c'.repeat(40)));
    const r = esegui(datiValidi(), { radice, profondo: true, ci: true });
    expect(r.scarti.some((s) => s.tipo === 'archivio' && /CI/.test(s.motivo))).toBe(true);
  });
  it('leggiRowHashCache: legge id e rowHash dai secchi', () => {
    scriviCache(cacheCon(HASH));
    const l = leggiRowHashCache(ctxDi(datiValidi(), { radice, profondo: true }));
    expect(l.ok && l.mappa.get('abc12')).toBe(HASH);
  });
});

describe('V7 nell\'esecuzione completa', () => {
  it('lo scarto di V7 arriva al rapporto con il suo tipo e il file', async () => {
    const d = clona();
    d['public/data/puzzles/t-fork.json.gz'].puzzles[0].moves = ['g8f6', 'e4e5', 'a1a2'];
    const r = await eseguiValidazione(ctxDi(d), [v7Puzzle]);
    expect(r.esito).toBe('non-superata');
    expect(r.scartiPerTipo['legalita']).toBe(1);
    expect(r.scarti[0]).toEqual(expect.objectContaining({ file: 'public/data/puzzles/t-fork.json.gz', id: 'abc12' }));
  });
});

describe('V7: manifest che dichiara puzzle senza indice né file (V1-068 (d))', () => {
  const manifest = (paths: string[]) => ({ formatVersion: 1, dataVersion: 'test', params: {}, files: paths.map((path) => ({ path, bytes: 1, sha256: '0'.repeat(64) })) });

  it('manifest con file di puzzle, senza indice e senza file: scarto dell\'indice', () => {
    const r = esegui({ 'public/data/manifest.json': manifest(['puzzles/f-alekhine_defense.json.gz']) });
    expect(r.scarti.some((s) => s.file === 'public/data/puzzles/index.json.gz' && /il manifest dichiara 1 file di puzzle/.test(s.motivo))).toBe(true);
  });

  it('manifest senza puzzle, senza indice e senza file: nessuno scarto di V7', () => {
    const r = esegui({ 'public/data/manifest.json': manifest(['openings.json.gz']) });
    expect(r.scarti.filter((s) => /il manifest dichiara/.test(s.motivo))).toEqual([]);
  });

  it('con --locale il caso è un avviso, non uno scarto', () => {
    const r = esegui({ 'public/data/manifest.json': manifest(['puzzles/f-alekhine_defense.json.gz']) }, { locale: true });
    expect(r.scarti).toEqual([]);
    expect(r.avvisi.some((a) => /il manifest dichiara 1 file di puzzle/.test(a))).toBe(true);
  });
});

// ---- Schemi di puzzle e indice (src/core/model/content.ts) -----------------------------------------
const sorgente = (): SourceRef => ({
  id: 'S5', kind: 'lichess-puzzles', url: 'https://database.lichess.org/lichess_db_puzzle.csv.zst', retrievedAt: '2026-12-17T10:00:00Z', version: 'etag x', license: 'CC0-1.0', params: {},
});
const ctxSchema: SourceCtx = { sources: registryFrom([sorgente()]) };
const indiceValido = (): Record<string, any> => ({
  formatVersion: 1, src: 'S5',
  families: [{ family: 'Caro-Kann Defense', id: 'caro_kann_defense', file: 'f-caro_kann_defense', count: 1, difficulty: conteggi([1000]), bands: perCento([1000]) }],
  themes: [{ theme: 'fork', file: 't-fork', count: 2, difficulty: conteggi([1000, 1500]), bands: perCento([1000, 1500]) }],
});
const motiviIndice = (v: unknown): string => validatePuzzleIndex(v, ctxSchema).map((e) => `${e.path}: ${e.reason}`).join(' | ');

describe('schemi dei puzzle (V1-051 dalla revisione di V1-050)', () => {
  it('indice valido: nessun errore', () => {
    expect(validatePuzzleIndex(indiceValido(), ctxSchema)).toEqual([]);
  });

  it('indice con un livello di difficoltà mancante: errore', () => {
    const v = indiceValido();
    delete v['families'][0].difficulty['5'];
    expect(motiviIndice(v)).toMatch(/livello mancante/);
  });

  it('file che non corrisponde all\'identificativo della famiglia: errore', () => {
    const v = indiceValido();
    v['families'][0].file = 'f-altro';
    expect(motiviIndice(v)).toMatch(/deve essere "f-caro_kann_defense"/);
  });

  it('file che non corrisponde al tema: errore', () => {
    const v = indiceValido();
    v['themes'][0].file = 't-pin';
    expect(motiviIndice(v)).toMatch(/deve essere "t-fork"/);
  });

  it('openingTags e families devono essere elenchi di testi', () => {
    const p = { id: 'abc12', fen: FEN_DOPO_E4, moves: MOSSE_OK, rating: 1000, rd: 80, popularity: 90, plays: 1000, themes: ['fork'], openingTags: ['Caro-Kann_Defense'], families: ['Caro-Kann Defense'], rowHash: HASH, src: 'S5' };
    expect(validatePuzzle(p, ctxSchema)).toEqual([]);
    expect(validatePuzzle({ ...p, openingTags: [1] }, ctxSchema).length).toBeGreaterThan(0);
    expect(validatePuzzle({ ...p, families: [{}] }, ctxSchema).length).toBeGreaterThan(0);
  });
});

describe('V7: revisione di V1-051 (modalità severa)', () => {
  const FAMIGLIE = 'public/data/puzzles/f-caro_kann_defense.json.gz';
  const APERTURE = 'public/data/openings.json.gz';
  const INDICE = 'public/data/puzzles/index.json.gz';

  it('openings.json.gz assente in modalità severa: scarto, non avviso', () => {
    const d = datiValidi();
    delete d[APERTURE];
    const r = esegui(d);
    expect(r.scarti.some((s) => s.file === APERTURE && s.tipo === 'puzzle')).toBe(true);
    expect(r.avvisi).toEqual([]);
  });

  it('openings.json.gz illeggibile in modalità severa: scarto con il motivo', () => {
    const d = datiValidi();
    d[APERTURE] = new Error('gzip non valido');
    const r = esegui(d);
    expect(r.scarti.some((s) => s.file === APERTURE && /illeggibile.*gzip non valido/.test(s.motivo))).toBe(true);
  });

  it('openings.json.gz illeggibile con --locale: solo avviso', () => {
    const d = datiValidi();
    d[APERTURE] = new Error('gzip non valido');
    const r = esegui(d, { locale: true });
    expect(r.scarti.filter((s) => s.file === APERTURE)).toEqual([]);
    expect(r.avvisi.join(' ')).toMatch(/openings\.json\.gz/);
  });

  it('rating mancante: scarto del puzzle', () => {
    const d = datiValidi();
    delete (d[FAMIGLIE] as { puzzles: Record<string, unknown>[] }).puzzles[0]!['rating'];
    const r = esegui(d);
    expect(r.scarti.some((s) => s.file === FAMIGLIE && s.id === 'abc12' && /rating mancante/.test(s.motivo))).toBe(true);
  });

  it('rating non numerico: scarto del puzzle', () => {
    const d = datiValidi();
    (d[FAMIGLIE] as { puzzles: Record<string, unknown>[] }).puzzles[0]!['rating'] = 'alto';
    const r = esegui(d);
    expect(r.scarti.some((s) => s.file === FAMIGLIE && s.id === 'abc12' && /non numerico/.test(s.motivo))).toBe(true);
  });

  it('indice illeggibile in modalità severa con file di puzzle: scarto dell\'indice, e i puzzle si controllano lo stesso', () => {
    const d = datiValidi();
    d['public/data/puzzles/index.json.gz'] = new Error('indice non leggibile');
    (d[FAMIGLIE] as { puzzles: Record<string, unknown>[] }).puzzles[0]!['moves'] = ['g8f6', 'a1a8'];
    const r = esegui(d);
    expect(r.scarti.some((s) => s.file === INDICE && s.tipo === 'puzzle' && /illeggibile.*indice non leggibile/.test(s.motivo))).toBe(true);
    expect(r.scarti.some((s) => s.tipo === 'legalita' && s.file === FAMIGLIE && s.id === 'abc12')).toBe(true);
    expect(r.scarti.some((s) => /file di puzzle non elencato/.test(s.motivo))).toBe(false);
  });

  it('indice assente in modalità severa con file di puzzle: scarto', () => {
    const d = datiValidi();
    delete d[INDICE];
    const r = esegui(d);
    expect(r.scarti.some((s) => s.file === INDICE && /illeggibile o assente/.test(s.motivo))).toBe(true);
    expect(r.avvisi).toEqual([]);
  });

  it('indice senza un oggetto valido in modalità severa: scarto', () => {
    const d = datiValidi();
    d[INDICE] = ['non', 'un', 'oggetto'];
    const r = esegui(d);
    expect(r.scarti.some((s) => s.file === INDICE && /senza un oggetto valido/.test(s.motivo))).toBe(true);
  });

  it('indice assente con --locale: solo avviso, nessuno scarto dell\'indice', () => {
    const d = datiValidi();
    delete d[INDICE];
    const r = esegui(d, { locale: true });
    expect(r.scarti.filter((s) => s.file === INDICE)).toEqual([]);
    expect(r.avvisi.join(' ')).toMatch(/indice dei puzzle/);
  });

  it('indice assente senza file di puzzle: nessuno scarto (non c\'è nulla da confrontare)', () => {
    const r = esegui({ 'public/data/openings.json.gz': { formatVersion: 1, openings: [{ family: 'Caro-Kann Defense' }] } });
    expect(r.scarti.filter((s) => s.file === INDICE)).toEqual([]);
    expect(r.controllati).toBe(0);
  });
});
