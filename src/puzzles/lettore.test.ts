import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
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
    await l.indice();
    expect(chiamate).toEqual(['/d/p/f-sicilian_defense.json.gz', '/d/p/index.json.gz']);
  });
  it('un errore non resta in memoria: si può riprovare; nomi strani rifiutati', async () => {
    let n = 0;
    const l = creaLettore({ base: '/d/', fetch: (async () => (++n === 1 ? risposta('', false) : risposta(JSON.stringify(json)))) as never });
    await expect(l.file('t-fork')).rejects.toThrow(/non trovato/);
    expect(await l.file('t-fork')).toEqual(json);
    await expect(l.file('../x')).rejects.toThrow(/non valido/);
  });
});
