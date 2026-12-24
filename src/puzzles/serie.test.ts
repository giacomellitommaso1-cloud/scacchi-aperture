import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import type { PuzzleAttempt } from '../core/model';
import { openStorage } from '../storage';
import { DIMENSIONE_SERIE, prossimaSerie, registraTentativo, riepilogoTentativi, statoTentativi } from './serie';
import type { Puzzle } from './tipi';

const pz = (id: string): Puzzle => ({ id, fen: '', moves: [], rating: 1000, rd: 80, popularity: 90, plays: 500, themes: [], openingTags: [], families: [], rowHash: '', src: 'lichess-puzzles' });
const att = (puzzleId: string, solved: boolean, firstTry: boolean, deleted = false): PuzzleAttempt => ({
  id: '11111111-1111-4111-8111-111111111111', puzzleId, ts: '2026-12-20T10:00:00.000Z', solved, firstTry, ms: 1000, createdAt: '2026-12-20T10:00:00.000Z', updatedAt: '2026-12-20T10:00:00.000Z', deleted,
});

describe('serie da 5', () => {
  const ordinati = Array.from({ length: 12 }, (_, i) => pz(`p${i}`));
  it('prende i primi 5, poi «Ancora 5» i successivi senza ripetere', () => {
    const prima = prossimaSerie(ordinati, new Set());
    expect(prima.map((p) => p.id)).toEqual(['p0', 'p1', 'p2', 'p3', 'p4']);
    expect(DIMENSIONE_SERIE).toBe(5);
    const dopo = prossimaSerie(ordinati, new Set(prima.map((p) => p.id)));
    expect(dopo.map((p) => p.id)).toEqual(['p5', 'p6', 'p7', 'p8', 'p9']);
    const ultima = prossimaSerie(ordinati, new Set(ordinati.slice(0, 10).map((p) => p.id)));
    expect(ultima.map((p) => p.id)).toEqual(['p10', 'p11']);
    expect(prossimaSerie(ordinati, new Set(ordinati.map((p) => p.id)))).toEqual([]);
  });
});

describe('statistiche dei tentativi', () => {
  const t = [att('a', true, true), att('a', true, false), att('b', false, false), att('c', true, false), att('b', true, false), att('d', true, true, true)];
  it('puzzle risolti, al primo tentativo e provati (i cancellati non contano)', () => {
    expect(riepilogoTentativi(t)).toEqual({ risolti: 3, alPrimoTentativo: 1, provati: 3 });
    expect(riepilogoTentativi([])).toEqual({ risolti: 0, alPrimoTentativo: 0, provati: 0 });
  });
  it('stato per puzzle', () => {
    expect([...statoTentativi(t)]).toEqual([['a', 'risolto'], ['b', 'risolto'], ['c', 'risolto']]);
    expect(statoTentativi([att('b', false, false)]).get('b')).toBe('tentato');
  });
});

describe('tentativi salvati in IndexedDB', () => {
  it('si salvano e si rileggono; firstTry resta falso se non risolto', async () => {
    const archivio = await openStorage({ factory: new IDBFactory() });
    const a = await registraTentativo(archivio, { puzzleId: 'x1', solved: true, firstTry: true, ms: 4321.6 }, new Date('2026-12-21T09:00:00Z'));
    const b = await registraTentativo(archivio, { puzzleId: 'x2', solved: false, firstTry: true, ms: 10 });
    expect(a).toMatchObject({ puzzleId: 'x1', solved: true, firstTry: true, ms: 4322, ts: '2026-12-21T09:00:00.000Z' });
    expect(b.firstTry).toBe(false);
    const tutti = await archivio.puzzleAttempts.list();
    expect(tutti.map((x) => x.puzzleId).sort()).toEqual(['x1', 'x2']);
    expect(riepilogoTentativi(tutti)).toEqual({ risolti: 1, alPrimoTentativo: 1, provati: 2 });
    archivio.close();
  });
});
