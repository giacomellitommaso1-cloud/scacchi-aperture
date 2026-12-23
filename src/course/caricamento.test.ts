// @vitest-environment node
// Percorso di produzione (senza VITE_CORSO_BOZZE): l'app legge solo `corso.json.gz`, se il manifest lo elenca.
import { gzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const lezione = (id: string, status: 'bozza' | 'approvato') => ({ id, module: 'basi', order: 1, title: id, status, steps: [] });

/** File finti al posto della rete; `corso` assente = non è nel manifest (nessuna lezione approvata). */
async function carica(corso?: Uint8Array) {
  const chiamate: string[] = [];
  const manifest = { formatVersion: 1, dataVersion: 'prova', files: corso ? [{ path: 'corso.json.gz' }] : [] };
  vi.stubGlobal('fetch', async (url: string) => {
    chiamate.push(url.split('/data/')[1]!);
    const byte = url.endsWith('manifest.json') ? new TextEncoder().encode(JSON.stringify(manifest)) : corso;
    return byte ? new Response(byte.slice()) : new Response(null, { status: 404 });
  });
  const { caricaLezioni } = await import('./caricamento');
  return { lezioni: caricaLezioni(), chiamate };
}
const file = (...lessons: unknown[]): Uint8Array => gzipSync(JSON.stringify({ formatVersion: 1, lessons }));

describe('caricamento del corso (build di produzione)', () => {
  beforeEach(() => {
    vi.resetModules(); // il lettore dei dati tiene una cache: ogni prova parte pulita
    vi.stubEnv('VITE_CORSO_BOZZE', '');
  });
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

  it('lezione approvata: si vede', async () => {
    const { lezioni } = await carica(file(lezione('a', 'approvato')));
    expect((await lezioni).map((l) => l.id)).toEqual(['a']);
  });
  it('una bozza finita per errore nel file non si mostra', async () => {
    const { lezioni } = await carica(file(lezione('b', 'bozza'), lezione('a', 'approvato')));
    expect((await lezioni).map((l) => l.id)).toEqual(['a']);
  });
  it('file assente dal manifest: nessuna lezione, senza chiederlo', async () => {
    const { lezioni, chiamate } = await carica();
    expect(await lezioni).toEqual([]);
    expect(chiamate).toEqual(['manifest.json']);
  });
  it('file rovinato: errore (la schermata offre «Riprova»), non un elenco vuoto', async () => {
    for (const rovinato of [new TextEncoder().encode('non è un file'), gzipSync('{'), gzipSync(JSON.stringify({ formatVersion: 1, lessons: [{}] }))]) {
      vi.resetModules();
      const { lezioni } = await carica(rovinato);
      await expect(lezioni).rejects.toMatchObject({ tipo: 'rovinato', file: 'corso.json.gz' });
    }
  });
});
