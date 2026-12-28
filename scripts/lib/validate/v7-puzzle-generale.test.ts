// Test di V7 per la raccolta generale (V2-003): un difetto alla volta deve far fallire il controllo.
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { registryFrom, validatePuzzleIndex } from '../../../src/core/model';
import type { SourceRef } from '../../../src/core/model';
import { GENERALE } from '../puzzle-generale';
import { COLONNE } from '../puzzle';
import { CACHE_GENERALE, v7Puzzle } from './v7-puzzle';
import type { Contesto } from './tipi';

const FEN = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1';
const RIGA = `abc12,${FEN},g8f6 e4e5 f6d5,1042,75,95,1000,fork short,https://example.invalid/x,,`;
const HASH = createHash('sha1').update(RIGA).digest('hex');
const G = {
  id: 'abc12', fen: FEN, moves: ['g8f6', 'e4e5', 'f6d5'], rating: 1042, rd: 75, popularity: 95, plays: 1000,
  themes: ['fork', 'short'], openingTags: [], families: [], rowHash: HASH, src: 'lichess-puzzles-generale',
};
const INDICE = 'public/data/puzzles/index.json.gz';
const FILE = 'public/data/puzzles/g-1000.json.gz';

const dati = (): Record<string, any> => JSON.parse(JSON.stringify({
  'public/data/openings.json.gz': { formatVersion: 1, openings: [] },
  [INDICE]: {
    formatVersion: 1, src: 'lichess-puzzles', families: [], themes: [],
    general: { src: 'lichess-puzzles-generale', count: 1, bands: [{ rating: 1000, file: 'g-1000', count: 1 }], themes: { fork: 1, short: 1 } },
  },
  [FILE]: { formatVersion: 1, puzzles: [G] },
}));

function ctxDi(files: Record<string, unknown>, o: { radice?: string; profondo?: boolean; byte?: number; locale?: boolean } = {}): Contesto {
  return {
    radice: o.radice ?? '/inesistente', ci: false, file: Object.keys(files), byte: () => o.byte ?? 100, leggiGrezzo: () => Buffer.alloc(0),
    leggiJson: (rel: string) => (rel in files ? { ok: true, valore: files[rel] } : { ok: false, motivo: 'assente' }),
    esiste: (rel: string) => rel in files, registro: {}, locale: o.locale ?? false, profondo: o.profondo ?? false,
  } as unknown as Contesto;
}
const motivi = (d: Record<string, unknown>, o?: Parameters<typeof ctxDi>[1]): string[] => (v7Puzzle.esegui(ctxDi(d, o)) as { scarti: { motivo: string }[] }).scarti.map((s) => s.motivo);

describe('V7: raccolta generale', () => {
  it('dati validi: nessuno scarto', () => {
    expect(motivi(dati())).toEqual([]);
  });

  const casi: [string, (d: Record<string, any>) => void, RegExp][] = [
    ['rating fuori fascia', (d) => { d[FILE].puzzles[0].rating = 1100; }, /fuori dalla fascia 1000/],
    ['mossa illegale', (d) => { d[FILE].puzzles[0].moves = ['g8f6', 'e4e5', 'a1a2']; }, /soluzione/],
    ['filtro di qualità', (d) => { d[FILE].puzzles[0].popularity = 10; }, /filtro di qualità/],
    ['fonte diversa', (d) => { d[FILE].puzzles[0].src = 'lichess-puzzles'; }, /fonte/],
    ['conteggio della fascia', (d) => { d[INDICE].general.bands[0].count = 2; }, /conteggio nell'indice 2/],
    ['conteggio totale', (d) => { d[INDICE].general.count = 7; }, /conteggio totale/],
    ['conteggio per tema', (d) => { d[INDICE].general.themes.fork = 3; }, /conteggi per tema/],
    ['tema mancante', (d) => { delete d[INDICE].general.themes.short; }, /conteggi per tema/],
    ['file mancante', (d) => { delete d[FILE]; }, /assente/],
    ['file non elencato', (d) => { d['public/data/puzzles/g-1100.json.gz'] = { formatVersion: 1, puzzles: [] }; }, /non elencato/],
    ['doppione tra fasce', (d) => {
      d['public/data/puzzles/g-1100.json.gz'] = { formatVersion: 1, puzzles: [{ ...G }] };
      d[INDICE].general.bands.push({ rating: 1100, file: 'g-1100', count: 1 });
    }, /doppio/],
  ];
  it.each(casi)('%s: scarto', (_nome, rompi, atteso) => {
    const d = dati();
    rompi(d);
    expect(motivi(d).some((m) => atteso.test(m))).toBe(true);
  });

  it('file troppo grande: scarto', () => {
    expect(motivi(dati(), { byte: GENERALE.byteFile + 1 }).some((m) => /oltre il limite/.test(m))).toBe(true);
  });

  it('schema dell\'indice: la voce general è accettata, un nome di file sbagliato no', () => {
    const fonte = (id: string): SourceRef => ({ id, kind: 'lichess-puzzles', url: 'https://database.lichess.org/x', retrievedAt: '2026-12-28T00:00:00.000Z', version: 'v', license: 'CC0-1.0', params: {} });
    const ctx = { sources: registryFrom([fonte('lichess-puzzles'), fonte('lichess-puzzles-generale')]) };
    const indice = dati()[INDICE];
    expect(validatePuzzleIndex(indice, ctx)).toEqual([]);
    indice.general.bands[0].file = 'g-1100';
    expect(validatePuzzleIndex(indice, ctx)).not.toEqual([]);
  });
});

describe('V7: raccolta generale con --profondo', () => {
  let radice: string;
  beforeEach(() => {
    radice = mkdtempSync(join(tmpdir(), 'v7g-'));
    const p = join(radice, CACHE_GENERALE);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, gzipSync(`${COLONNE.join(',')}\n${RIGA}\n`));
  });
  afterEach(() => rmSync(radice, { recursive: true, force: true }));

  it('riga uguale all\'archivio: nessuno scarto', () => {
    expect(motivi(dati(), { radice, profondo: true })).toEqual([]);
  });
  it('rowHash diverso: scarto', () => {
    const d = dati();
    d[FILE].puzzles[0].rowHash = 'c'.repeat(40);
    expect(motivi(d, { radice, profondo: true }).some((m) => /rowHash diverso/.test(m))).toBe(true);
  });
  it('campo alterato con il rowHash giusto: scarto', () => {
    const d = dati();
    d[FILE].puzzles[0].rating = 1043;
    expect(motivi(d, { radice, profondo: true }).some((m) => /campi diversi dall'archivio: rating/.test(m))).toBe(true);
  });
  it('cache assente in modalità severa: scarto', () => {
    expect(motivi(dati(), { radice: '/inesistente', profondo: true }).some((m) => /assente/.test(m))).toBe(true);
  });
});
