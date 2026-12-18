import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { validateManifest, validateSourceRef } from '../../src/core/model';
import type { SourceRef, SourcesFile } from '../../src/core/model';
import { citazioni, confrontaManifest, contienePercorsoLocale, controllaTestoPubblico, costruisciManifest, citazioniCartella, descriviFile, elencaFile, fonteTeamText, fontiPubblicate, leggiContenuto, sha256, versioneDati } from './bundle';
import { jsonStabile } from './segreti';

let dir = '';
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'bundle-'));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const scrivi = (rel: string, c: string | Buffer): void => {
  mkdirSync(join(dir, rel.split('/').slice(0, -1).join('/')), { recursive: true });
  writeFileSync(join(dir, rel), c);
};

const fonte = (id: string): SourceRef => ({ id, kind: 'chess-openings', url: 'https://example.org/x', retrievedAt: '2026-01-01T00:00:00.000Z', version: 'v', license: 'CC0-1.0', params: {} });

describe('manifest', () => {
  it('ordine stabile e SHA-256 corretto', () => {
    scrivi('b.json.gz', 'bbb');
    scrivi('a/z.json', 'zz');
    scrivi('a/c.json', 'c');
    const percorsi = elencaFile(dir);
    expect(percorsi).toEqual(['a/c.json', 'a/z.json', 'b.json.gz']);
    const m1 = costruisciManifest(descriviFile(dir, percorsi));
    const m2 = costruisciManifest(descriviFile(dir, [...percorsi].reverse()));
    expect(jsonStabile(m1)).toBe(jsonStabile(m2));
    expect(m1.files.map((f) => f.path)).toEqual(['a/c.json', 'a/z.json', 'b.json.gz']);
    expect(m1.files[2]).toEqual({ path: 'b.json.gz', bytes: 3, sha256: sha256('bbb') });
    expect(validateManifest(m1)).toEqual([]);
  });
  it('SHA-256 noto', () => {
    expect(sha256('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });
  it('dataVersion dipende dal contenuto, non dall\'ordine né dalla data', () => {
    const f = [{ path: 'a', bytes: 1, sha256: sha256('1') }, { path: 'b', bytes: 1, sha256: sha256('2') }];
    expect(versioneDati(f)).toBe(versioneDati([...f].reverse()));
    expect(versioneDati(f)).toMatch(/^[0-9a-f]{16}$/);
    expect(versioneDati(f)).not.toBe(versioneDati([f[0]!, { ...f[1]!, sha256: sha256('3') }]));
  });
  it('esclude manifest.json e sources.json dall\'elenco', () => {
    scrivi('manifest.json', '{}');
    scrivi('sources.json', '{}');
    scrivi('x.json', '{}');
    expect(elencaFile(dir)).toEqual(['x.json']);
  });
  it('file mancante, in più o cambiato', () => {
    scrivi('a.json', '1');
    scrivi('b.json', '2');
    const m = costruisciManifest(descriviFile(dir, elencaFile(dir)));
    expect(confrontaManifest(m, dir)).toEqual({ mancanti: [], inPiu: [], diversi: [] });
    rmSync(join(dir, 'a.json'));
    scrivi('c.json', '3');
    scrivi('b.json', '22');
    expect(confrontaManifest(m, dir)).toEqual({ mancanti: ['a.json'], inPiu: ['c.json'], diversi: ['b.json'] });
  });
  it('rifiuta percorsi non validi', () => {
    expect(() => costruisciManifest([{ path: '../x', bytes: 1, sha256: sha256('x') }])).toThrow(/Manifest non valido/);
  });
});

describe('fonti pubblicate', () => {
  const lavoro: SourcesFile = { formatVersion: 1, sources: [fonte('z'), { ...fonte('a'), extra: 'interno' } as SourceRef, fonte('m')] };
  it('tiene solo le fonti citate, in ordine di id, senza campi interni', () => {
    const out = fontiPubblicate(lavoro, new Set(['z', 'a']));
    expect(out.sources.map((s) => s.id)).toEqual(['a', 'z']);
    expect(Object.keys(out.sources[0]!).sort()).toEqual(['id', 'kind', 'license', 'params', 'retrievedAt', 'url', 'version']);
  });
  it('una citazione senza fonte è un errore', () => {
    expect(() => fontiPubblicate(lavoro, new Set(['a', 'ignota']))).toThrow(/ignota/);
  });
  it('citazioni: src testuali e a elenco, anche annidati e dentro file gz', () => {
    const c = citazioni({ openings: [{ src: 'S1' }, { stats: { 2: { src: 'S2' } }, x: [{ src: ['S3', 'S1'] }] }], altro: 'src' });
    expect([...c].sort()).toEqual(['S1', 'S2', 'S3']);
    scrivi('o.json.gz', gzipSync(Buffer.from(JSON.stringify({ a: [{ src: 'S9' }] }))));
    scrivi('p.json', JSON.stringify({ src: 'S8' }));
    scrivi('q.bin', 'xx');
    expect([...citazioni(leggiContenuto(dir, 'o.json.gz'))]).toEqual(['S9']);
    expect([...citazioni(leggiContenuto(dir, 'p.json'))]).toEqual(['S8']);
    expect(leggiContenuto(dir, 'q.bin')).toBeUndefined();
  });
});

describe('token e percorsi locali', () => {
  it('rifiuta token e percorsi locali', () => {
    expect(() => controllaTestoPubblico('x', `{"a":"lip_FINTO_BUNDLE1"}`)).toThrow(/token/);
    expect(() => controllaTestoPubblico('x', '{"a":"/home/user/progetto"}')).toThrow(/percorso locale/);
    expect(() => controllaTestoPubblico('x', '{"a":"https://github.com/lichess-org/chess-openings"}')).not.toThrow();
    expect(contienePercorsoLocale('.cache/fonti')).toBe(true);
  });
});

describe('team-text', () => {
  it('la fonte è valida e stabile', () => {
    expect(validateSourceRef(fonteTeamText())).toEqual([]);
    expect(fonteTeamText()).toEqual(fonteTeamText());
    expect(fonteTeamText().params).toEqual({ author: 'coach-writer' });
  });
  it('citazioniCartella legge i json e ignora il resto; cartella assente = vuoto', () => {
    scrivi('m/principi.json', JSON.stringify({ principles: [{ src: 'team-text' }] }));
    scrivi('m/nomi.tsv', 'src');
    expect([...citazioniCartella(join(dir, 'm'))]).toEqual(['team-text']);
    expect(citazioniCartella(join(dir, 'assente')).size).toBe(0);
  });
});
