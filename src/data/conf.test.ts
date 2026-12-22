// Caricatore delle confutazioni (`conf/`, SPEC 3.10 e 3.15). Dati FINTI: i file veri non esistono ancora.
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { bucketOf } from '../core/model/bucket';
import { creaDati } from './dati';
import { DatiError } from './lettore';

const KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const HH = bucketOf(KEY);
const CONF = `conf/${HH}.json.gz`;

function dati(file: Record<string, unknown>) {
  const prendi = (async (u: string) => {
    const v = file[u.replace('/d/', '')];
    return v === undefined ? new Response('', { status: 404 }) : new Response(new Uint8Array(gzipSync(JSON.stringify(v))) as BodyInit);
  }) as typeof fetch;
  return creaDati({ base: '/d/', fetch: prendi });
}
const manifest = (...paths: string[]) => ({ formatVersion: 1, dataVersion: 'x', params: {}, files: paths.map((path) => ({ path })) });
const set = { key: KEY, byMove: { a2a3: { src: 'finto', depth: 20, multipv: 1, pvs: [{ moves: ['e7e5'], cp: 0 }] } } };

describe('confutazioni', () => {
  it('file non pubblicati (caso di oggi): null, non un errore', async () => {
    expect(await dati({ 'manifest.json': manifest() }).confutazioni(KEY)).toBeNull();
  });
  it('legge il secchio e trova la posizione', async () => {
    const d = dati({ 'manifest.json': manifest(CONF), [CONF]: { formatVersion: 1, bucket: HH, sets: [set] } });
    expect(await d.confutazioni(KEY)).toEqual(set);
    expect(await d.confutazioni(`${KEY}x`)).toBeNull();
  });
  it('contenuto inatteso: DatiError', async () => {
    const d = dati({ 'manifest.json': manifest(CONF), [CONF]: { formatVersion: 1, bucket: HH, sets: [{ key: KEY }] } });
    await expect(d.confutazioni(KEY)).rejects.toBeInstanceOf(DatiError);
  });
});
