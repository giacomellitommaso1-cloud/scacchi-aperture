import { gzipSync } from 'node:zlib';
import { describe, expect, it, vi } from 'vitest';
import { cartellaDati, creaDati, DatiError, lettoreFile } from '../data';
import { creaLettore, decodifica } from './lettore';

const risposta = (corpo: Uint8Array | string, ok = true): Response => new Response(typeof corpo === 'string' ? corpo : (corpo as BodyInit), { status: ok ? 200 : 404 });
const json = { formatVersion: 1, puzzles: [{ id: 'x' }] };

describe('lettore dei file dei puzzle', () => {
  it('decomprime il gzip (primi byte 1f 8b)', async () => {
    const g = gzipSync(JSON.stringify(json));
    expect([g[0], g[1]]).toEqual([0x1f, 0x8b]);
    expect(JSON.parse(await decodifica(new Uint8Array(g)))).toEqual(json);
  });
  it('legge il testo semplice se il server ha già decompresso', async () => {
    expect(JSON.parse(await decodifica(new TextEncoder().encode(JSON.stringify(json))))).toEqual(json);
  });
  it('un file solo una volta in memoria, nome giusto', async () => {
    const chiamate: string[] = [];
    const l = creaLettore({ base: '/d/p/', fetch: (async (u: string) => { chiamate.push(u); return risposta(gzipSync(JSON.stringify(json))); }) as never });
    expect(await l.file('f-sicilian_defense')).toEqual(json);
    expect(await l.file('f-sicilian_defense')).toEqual(json);
    await expect(l.indice()).rejects.toThrow(/inatteso/); // il file finto non ha la forma di un indice
    await expect(l.indice()).rejects.toThrow(/inatteso/); // non resta in memoria: si riscarica
    expect(chiamate).toEqual(['/d/p/f-sicilian_defense.json.gz', '/d/p/index.json.gz', '/d/p/index.json.gz']);
  });
  it('un errore non resta in memoria: si può riprovare; nomi strani rifiutati', async () => {
    let n = 0;
    const l = creaLettore({ base: '/d/', fetch: (async () => (++n === 1 ? risposta('', false) : risposta(JSON.stringify(json)))) as never });
    await expect(l.file('t-fork')).rejects.toThrow(/non trovato/);
    expect(await l.file('t-fork')).toEqual(json);
    await expect(l.file('../x')).rejects.toThrow(/non valido/);
  });
});

describe('lettore condiviso tra puzzle e dati: openings.json.gz', () => {
  const KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
  const buono = { formatVersion: 1, openings: [{ id: 'a', key: KEY, family: 'f' }] };
  it.each([
    ['senza openings', { formatVersion: 1 }],
    ['voci incomplete', { formatVersion: 1, openings: [{ key: KEY, family: 'f' }] }],
  ])('prima i puzzle e poi le aperture: un file rotto (%s) non resta in cache', async (_, rotto) => {
    let contenuto: unknown = rotto;
    const chiamate: string[] = [];
    vi.stubGlobal('fetch', (async (u: string) => { chiamate.push(u); return risposta(gzipSync(JSON.stringify(contenuto))); }) as never);
    lettoreFile().dimentica('openings.json.gz'); // la cache condivisa vive tra un caso e l'altro
    try {
      const puzzle = creaLettore();
      const dati = creaDati();
      await expect(puzzle.aperture()).rejects.toThrow(DatiError);
      await expect(dati.aperture()).rejects.toThrow(DatiError);
      contenuto = buono;
      expect(await dati.aperture()).toHaveLength(1);
      expect((await puzzle.aperture()).openings).toHaveLength(1);
      expect(chiamate).toEqual(Array(3).fill(`${cartellaDati()}openings.json.gz`));
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
