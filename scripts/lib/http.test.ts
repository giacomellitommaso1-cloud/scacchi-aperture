// @vitest-environment node
// Test del client HTTP con un server locale finto: niente rete vera.
import { createServer } from 'node:http';
import type { IncomingMessage, Server, ServerResponse } from 'node:http';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { zstdCompressSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ErroreCacheAssente, ErroreConsumatore, ErroreHttp, ErroreTokenRifiutato, ClientHttp } from './http';
import type { OpzioniClient } from './http';
import { FILE_FONTI, leggiFonti, registraFonte, scriviRiepilogo } from './fonti';
import { ErroreSegreto, jsonStabile, scriviSicuro } from './segreti';
import { ErroreTokenMancante, leggiToken, richiediToken } from './token';
import { nuovoStato, righeZstd } from './zstd';

const TOKEN = 'lip_FINTO_A1';
type Gestore = (req: IncomingMessage, res: ServerResponse, n: number) => void | Promise<void>;

let server: Server;
let base = '';
let dir = '';
let richieste: { url: string; auth: string | undefined; t: number }[] = [];
let attiveMax = 0;
let attive = 0;
let gestore: Gestore;

beforeEach(async () => {
  dir = mkdtempSync(join(tmpdir(), 'client-http-'));
  richieste = [];
  attive = 0;
  attiveMax = 0;
  gestore = (_q, r) => void r.end('{"ok":true}');
  server = createServer((req, res) => {
    richieste.push({ url: req.url ?? '', auth: req.headers.authorization, t: Date.now() });
    attive++;
    attiveMax = Math.max(attiveMax, attive);
    res.on('close', () => attive--);
    void Promise.resolve(gestore(req, res, richieste.length));
  });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const a = server.address();
  base = `http://127.0.0.1:${typeof a === 'object' && a ? a.port : 0}`;
});
afterEach(async () => {
  await new Promise<void>((r) => server.close(() => r()));
  rmSync(dir, { recursive: true, force: true });
});

function client(o: OpzioniClient = {}): { c: ClientHttp; attese: number[] } {
  const attese: number[] = [];
  const c = new ClientHttp({
    cartellaCache: join(dir, 'http'),
    hostConsentiti: ['127.0.0.1'],
    hostToken: [new URL(base).host],
    hostConPausa: () => true,
    pausaMs: 0,
    token: () => TOKEN,
    attendi: (ms) => {
      attese.push(ms);
      return Promise.resolve();
    },
    ...o,
  });
  return { c, attese };
}
function tuttiIFile(d: string): string[] {
  if (!existsSync(d)) return [];
  return readdirSync(d).flatMap((n) => {
    const p = join(d, n);
    return statSync(p).isDirectory() ? tuttiIFile(p) : [p];
  });
}

describe('coda', () => {
  it('una richiesta alla volta per host, anche se lanciate insieme', async () => {
    gestore = async (_q, r) => {
      await new Promise((x) => setTimeout(x, 20));
      r.end('{}');
    };
    const { c } = client();
    await Promise.all([1, 2, 3, 4].map((i) => c.get(`${base}/a/${i}`)));
    expect(richieste).toHaveLength(4);
    expect(attiveMax).toBe(1);
  });
  it('rispetta la pausa minima tra richieste (tempo reale)', async () => {
    const { c } = client({ pausaMs: 60, attendi: (ms) => new Promise((r) => setTimeout(r, ms)) });
    await Promise.all([c.get(`${base}/p/1`), c.get(`${base}/p/2`), c.get(`${base}/p/3`)]);
    const [a, b, d] = richieste.map((r) => r.t);
    expect(b! - a!).toBeGreaterThanOrEqual(50);
    expect(d! - b!).toBeGreaterThanOrEqual(50);
  });
  it('la stessa richiesta lanciata due volte insieme va in rete una volta sola', async () => {
    const { c } = client();
    await Promise.all([c.get(`${base}/x`), c.get(`${base}/x`)]);
    expect(richieste).toHaveLength(1);
  });
  it('rifiuta host non consentiti e indirizzi con token', async () => {
    const { c } = client({ hostConsentiti: ['lichess.org'] });
    await expect(c.get(`${base}/x`)).rejects.toBeInstanceOf(ErroreHttp);
    const { c: c2 } = client();
    await expect(c2.get(`${base}/x?token=abc`)).rejects.toBeInstanceOf(ErroreHttp);
    expect(richieste).toHaveLength(0);
  });
});

describe('429 e altri errori', () => {
  it('attende 60 s poi raddoppia fino al massimo, e poi riesce', async () => {
    gestore = (_q, r, n) => {
      if (n <= 4) { r.statusCode = 429; r.end('troppe'); } else r.end('{"ok":1}');
    };
    const { c, attese } = client({ attesaMassimaMs: 600_000 });
    const r = await c.get(`${base}/r`);
    expect(r.stato).toBe(200);
    expect(attese).toEqual([60_000, 120_000, 240_000, 480_000]);
    expect(richieste).toHaveLength(5);
  });
  it('il raddoppio si ferma al massimo', async () => {
    gestore = (_q, r, n) => {
      if (n <= 4) { r.statusCode = 429; r.end(); } else r.end('{}');
    };
    const { c, attese } = client({ attesaRateLimitMs: 100, attesaMassimaMs: 250 });
    await c.get(`${base}/r`);
    expect(attese).toEqual([100, 200, 250, 250]);
  });
  it('dopo 5 tentativi si arrende e non salva nulla in cache', async () => {
    gestore = (_q, r) => { r.statusCode = 429; r.end(); };
    const { c } = client({ attesaRateLimitMs: 5 });
    await expect(c.get(`${base}/r`)).rejects.toThrow(/5 tentativi/);
    expect(richieste).toHaveLength(5);
    expect(tuttiIFile(join(dir, 'http'))).toEqual([]);
  });
  it('riprova su 500, ma non su 403', async () => {
    gestore = (_q, r, n) => { if (n === 1) { r.statusCode = 500; r.end(); } else r.end('{}'); };
    const { c } = client({ attesaRateLimitMs: 5 });
    expect((await c.get(`${base}/e`)).stato).toBe(200);
    gestore = (_q, r) => { r.statusCode = 403; r.end(); };
    await expect(c.get(`${base}/f`)).rejects.toMatchObject({ stato: 403 });
  });
  it('su 401 con token si ferma con il messaggio chiaro, senza ritentare', async () => {
    gestore = (_q, r) => { r.statusCode = 401; r.end(); };
    const { c } = client();
    const e = await c.get(`${base}/u`).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(ErroreTokenRifiutato);
    expect(String((e as Error).message)).not.toContain(TOKEN);
    expect(richieste).toHaveLength(1);
  });
});

describe('flusso: errori, timeout e redirect', () => {
  it('un errore del consumatore non si ritenta', async () => {
    const { c, attese } = client();
    let chiamate = 0;
    const e = await c.flusso(`${base}/q`, () => { chiamate++; return Promise.reject(new SyntaxError('parsing')); }).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(ErroreConsumatore);
    expect(chiamate).toBe(1);
    expect(richieste).toHaveLength(1);
    expect(attese).toEqual([]);
  });
  it('flusso lento ma attivo non interrotto; flusso fermo interrotto', async () => {
    gestore = async (q, r) => {
      r.write('a');
      if (q.url === '/lento') {
        for (let i = 0; i < 6; i++) { await new Promise((x) => setTimeout(x, 40)); r.write('b'); }
        r.end();
      } else {
        await new Promise((x) => setTimeout(x, 2000));
        r.end();
      }
    };
    const leggi = async (corpo: ReadableStream<Uint8Array>): Promise<number> => {
      let n = 0;
      for await (const p of corpo as unknown as AsyncIterable<Uint8Array>) n += p.length;
      return n;
    };
    const { c } = client({ timeoutMs: 100, inattivitaMs: 100 });
    expect(await c.flusso(`${base}/lento`, leggi)).toBe(7); // dura ~240 ms > 100 ms, ma non è mai fermo
    const e = await c.flusso(`${base}/fermo`, leggi).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(ErroreHttp);
    expect(String((e as Error).message)).toMatch(/fermo/);
    expect(richieste.filter((r) => r.url === '/fermo')).toHaveLength(1);
  });
  it('chiude la richiesta se il consumatore non legge tutto il corpo', async () => {
    let chiusoPresto = false;
    gestore = (_q, r) => {
      r.on('close', () => { chiusoPresto = !r.writableFinished; });
      r.write('x'.repeat(1000));
      const t = setInterval(() => r.write('y'.repeat(1000)), 20);
      r.on('close', () => clearInterval(t));
    };
    const { c } = client();
    const letto = async (corpo: ReadableStream<Uint8Array>): Promise<number> => {
      const lett = corpo.getReader();
      const { value } = await lett.read();
      return value?.length ?? 0; // non rilascia il lettore e non legge il resto
    };
    expect(await c.flusso(`${base}/lungo`, letto)).toBeGreaterThan(0);
    await new Promise((x) => setTimeout(x, 300));
    expect(chiusoPresto).toBe(true);
    chiusoPresto = false;
    const e = await c.flusso(`${base}/lungo2`, async (corpo) => { await corpo.getReader().read(); throw new Error('basta'); }).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(ErroreConsumatore);
    await new Promise((x) => setTimeout(x, 300));
    expect(chiusoPresto).toBe(true);
  });
  it('404 senza uso del corpo: il corpo viene annullato', async () => {
    let chiusoPresto = false;
    gestore = (_q, r) => {
      r.statusCode = 404;
      r.on('close', () => { chiusoPresto = !r.writableFinished; });
      r.write('x'.repeat(1000));
      const t = setInterval(() => r.write('y'.repeat(1000)), 20);
      r.on('close', () => clearInterval(t));
    };
    const { c } = client();
    await expect(c.flusso(`${base}/no`, () => Promise.resolve(1))).rejects.toBeInstanceOf(ErroreHttp);
    await new Promise((x) => setTimeout(x, 300));
    expect(chiusoPresto).toBe(true);
  });
  it('lip_ in un corpo arrivato dopo un redirect verso l\'host del token è rifiutato', async () => {
    const porta = new URL(base).port;
    gestore = (q, r) => {
      if (q.url === '/va') { r.statusCode = 302; r.setHeader('location', `http://localhost:${porta}/dest`); r.end(); }
      else r.end('{"testo":"lip_FINTO_A2"}');
    };
    const { c } = client({ hostConsentiti: ['127.0.0.1', 'localhost'], hostToken: [`localhost:${porta}`] });
    await expect(c.get(`${base}/va`)).rejects.toBeInstanceOf(ErroreSegreto);
    expect(tuttiIFile(join(dir, 'http'))).toEqual([]);
  });
  it('redirect consentito seguito; senza token verso un altro host', async () => {
    const porta = new URL(base).port;
    gestore = (q, r) => {
      if (q.url === '/same') { r.statusCode = 302; r.setHeader('location', '/dest'); r.end(); }
      else if (q.url === '/altro') { r.statusCode = 302; r.setHeader('location', `http://localhost:${porta}/dest2`); r.end(); }
      else r.end('{"ok":1}');
    };
    const { c } = client({ hostConsentiti: ['127.0.0.1', 'localhost'] });
    expect((await c.get(`${base}/same`)).corpo).toBe('{"ok":1}');
    expect(richieste.map((r) => [r.url, r.auth])).toEqual([['/same', `Bearer ${TOKEN}`], ['/dest', `Bearer ${TOKEN}`]]);
    richieste.length = 0;
    await c.get(`${base}/altro`);
    expect(richieste.map((r) => [r.url, r.auth])).toEqual([['/altro', `Bearer ${TOKEN}`], ['/dest2', undefined]]);
  });
  it('redirect verso host non consentito: rifiutato, senza ritentare', async () => {
    gestore = (_q, r) => { r.statusCode = 302; r.setHeader('location', 'https://example.com/x'); r.end(); };
    const { c, attese } = client();
    await expect(c.get(`${base}/r`)).rejects.toBeInstanceOf(ErroreHttp);
    await expect(c.flusso(`${base}/r2`, () => Promise.resolve(1))).rejects.toBeInstanceOf(ErroreHttp);
    expect(richieste).toHaveLength(2);
    expect(attese).toEqual([]);
  });
  it('troppi redirect: rifiutato, senza ritentare', async () => {
    gestore = (_q, r) => { r.statusCode = 302; r.setHeader('location', '/ancora'); r.end(); };
    const { c } = client();
    await expect(c.get(`${base}/loop`)).rejects.toThrow(/Troppi redirect/);
    expect(richieste).toHaveLength(4);
  });
  it('rifiuta indirizzi con credenziali', async () => {
    const { c } = client();
    await expect(c.get(`http://utente:pw@${new URL(base).host}/x`)).rejects.toBeInstanceOf(ErroreHttp);
    await expect(c.get(`http://utente@${new URL(base).host}/x`)).rejects.toBeInstanceOf(ErroreHttp);
    expect(richieste).toHaveLength(0);
  });
});

describe('cache e --solo-cache', () => {
  it('salva 200 e 404 e non li richiede più', async () => {
    gestore = (q, r) => { if (q.url === '/no') { r.statusCode = 404; r.end('nd'); } else r.end('{"v":1}'); };
    const { c } = client();
    expect((await c.get(`${base}/si`)).daCache).toBe(false);
    expect((await c.get(`${base}/no`)).stato).toBe(404);
    const c2 = client().c; // nuova istanza: legge dal disco
    const a = await c2.get(`${base}/si`);
    const b = await c2.get(`${base}/no`);
    expect(a.daCache && b.daCache).toBe(true);
    expect(a.corpo).toBe('{"v":1}');
    expect(await c2.getJson(`${base}/no`)).toBeNull();
    expect(richieste).toHaveLength(2);
  });
  it('--solo-cache: usa la cache e non fa mai richieste di rete', async () => {
    await client().c.get(`${base}/c`);
    const n = richieste.length;
    const { c } = client({ soloCache: true });
    expect((await c.get(`${base}/c`)).daCache).toBe(true);
    await expect(c.get(`${base}/mai-visto`)).rejects.toBeInstanceOf(ErroreCacheAssente);
    await expect(c.flusso(`${base}/mai-visto`, () => Promise.resolve(1))).rejects.toBeInstanceOf(ErroreCacheAssente);
    expect(richieste).toHaveLength(n);
  });
  it('la chiave di cache non dipende dal token', () => {
    const a = client({ token: () => 'lip_FINTO_A3' }).c.percorsoCache(`${base}/k`);
    const b = client({ token: () => undefined }).c.percorsoCache(`${base}/k`);
    expect(a).toBe(b);
    expect(a).not.toContain('lip_');
  });
});

describe('token', () => {
  it('viene inviato solo all\'host del token', async () => {
    const { c } = client();
    await c.get(`${base}/t`);
    expect(richieste[0]!.auth).toBe(`Bearer ${TOKEN}`);
    const senza = client({ hostToken: ['explorer.lichess.ovh'] }).c;
    await senza.get(`${base}/t2`);
    expect(richieste[1]!.auth).toBeUndefined();
  });
  it('se manca e serve, si ferma prima di ogni richiesta', async () => {
    const { c } = client({ token: () => undefined });
    await expect(c.get(`${base}/t`)).rejects.toBeInstanceOf(ErroreTokenMancante);
    expect(richieste).toHaveLength(0);
    expect(() => richiediToken({ env: {}, radice: dir })).toThrow(/Manca LICHESS_TOKEN/);
  });
  it('legge prima l\'ambiente, poi .env', async () => {
    const { writeFileSync } = await import('node:fs');
    writeFileSync(join(dir, '.env'), `# commento\nLICHESS_TOKEN=${TOKEN}_FILE\nALTRO=1\n`);
    expect(leggiToken({ env: {}, radice: dir })).toBe(`${TOKEN}_FILE`);
    expect(leggiToken({ env: { LICHESS_TOKEN: TOKEN }, radice: dir })).toBe(TOKEN);
    expect(leggiToken({ env: {}, radice: join(dir, 'vuota') })).toBeUndefined();
  });
  it('il token non compare in nessun file scritto (cache, registro, riepiloghi)', async () => {
    gestore = (_q, r) => { r.end('{"moves":[]}'); };
    const { c } = client();
    await c.get(`${base}/s1`);
    gestore = (_q, r) => { r.statusCode = 404; r.end(); };
    await c.get(`${base}/s2`);
    const fonti = join(dir, 'fonti', 'sources.json');
    registraFonte({ id: 'S1', kind: 'lichess-explorer', url: 'https://explorer.lichess.ovh/lichess', retrievedAt: '2026-12-17T10:00:00Z', version: 'v1', license: 'CC0-1.0', params: { ratings: ['1000'], speeds: ['rapid'], since: '2025-12', until: '2026-11' } }, fonti);
    const rep = scriviRiepilogo({ passo: 'prova', fonti: ['S1'], dati: { richieste: richieste.length } }, join(dir, 'rep'));
    const file = [...tuttiIFile(join(dir, 'http')), fonti, rep];
    expect(file.length).toBe(4);
    for (const f of file) {
      const t = readFileSync(f, 'utf8');
      expect(t).not.toContain(TOKEN);
      expect(t).not.toMatch(/lip_|bearer/i);
    }
  });
  it('un errore di rete non rivela il token', async () => {
    const { c } = client({ tentativi: 1, fetchFn: () => Promise.reject(new Error(`boom ${TOKEN}`)) });
    const e = (await c.get(`${base}/z`).catch((x: unknown) => x)) as Error;
    expect(e.message).not.toContain(TOKEN);
  });
  it('lip_ nel corpo di un host senza token è accettato; il token esatto no', async () => {
    gestore = (_q, r) => { r.end('{"testo":"lip_FINTO_A2"}'); };
    const { c } = client({ hostToken: ['explorer.lichess.ovh'] });
    expect((await c.get(`${base}/l`)).corpo).toContain('lip_FINTO_A2');
    expect(tuttiIFile(join(dir, 'http'))).toHaveLength(1);
    gestore = (_q, r) => { r.end(`{"t":"${TOKEN}"}`); };
    await expect(client({ hostToken: ['explorer.lichess.ovh'] }).c.get(`${base}/l2`)).rejects.toBeInstanceOf(ErroreSegreto);
    // sull'host del token il pattern vale ancora
    gestore = (_q, r) => { r.end('{"testo":"lip_FINTO_A2"}'); };
    await expect(client().c.get(`${base}/l3`)).rejects.toBeInstanceOf(ErroreSegreto);
  });
  it('se la scrittura fallisce il temporaneo viene rimosso', () => {
    const bersaglio = join(dir, 'occupato');
    mkdirSync(bersaglio); // il rename su una cartella fallisce
    expect(() => scriviSicuro(bersaglio, 'x')).toThrow();
    expect(readdirSync(dir).filter((n) => n.includes('.tmp-'))).toEqual([]);
  });
  it('scriviSicuro rifiuta il token e le parole riservate nei metadati', () => {
    expect(() => scriviSicuro(join(dir, 'a'), `x ${TOKEN}`)).toThrow(ErroreSegreto);
    expect(() => scriviSicuro(join(dir, 'b'), 'Authorization: x', { rigido: true })).toThrow(ErroreSegreto);
    expect(existsSync(join(dir, 'a'))).toBe(false);
  });
});

describe('registro delle fonti e riepiloghi', () => {
  const fonte = { id: 'S2', kind: 'chess-openings' as const, url: 'https://github.com/lichess-org/chess-openings', retrievedAt: '2026-12-17T10:00:00Z', version: 'abc123', license: 'CC0-1.0', params: {} };
  it('registra, ordina, sostituisce e rilegge in modo identico', () => {
    const f = join(dir, 'sources.json');
    registraFonte({ ...fonte, id: 'S9' }, f);
    registraFonte(fonte, f);
    registraFonte({ ...fonte, version: 'def456' }, f);
    const reg = leggiFonti(f);
    expect(reg.sources.map((s) => s.id)).toEqual(['S2', 'S9']);
    expect(reg.sources[0]!.version).toBe('def456');
    const prima = readFileSync(f, 'utf8');
    registraFonte({ ...fonte, version: 'def456' }, f);
    expect(readFileSync(f, 'utf8')).toBe(prima);
  });
  it('rifiuta fonti non valide o con dati riservati', () => {
    const f = join(dir, 'sources.json');
    expect(() => registraFonte({ ...fonte, url: 'https://x.org/?token=1' }, f)).toThrow();
    expect(() => registraFonte({ ...fonte, kind: 'lichess-explorer' }, f)).toThrow(/obbligatorio/);
    expect(existsSync(f)).toBe(false);
  });
  it('il percorso predefinito è in .cache (ignorata da git)', () => {
    expect(FILE_FONTI).toMatch(/\.cache/);
  });
  it('il riepilogo è deterministico e ordina le chiavi', () => {
    const p = scriviRiepilogo({ passo: 'p-1', fonti: ['S2', 'S1'], dati: { b: 1, a: 2 } }, join(dir, 'rep'));
    const t1 = readFileSync(p, 'utf8');
    scriviRiepilogo({ passo: 'p-1', fonti: ['S1', 'S2'], dati: { a: 2, b: 1 } }, join(dir, 'rep'));
    expect(readFileSync(p, 'utf8')).toBe(t1);
    expect(jsonStabile({ b: 1, a: [{ d: 1, c: 2 }] })).toBe(jsonStabile({ a: [{ c: 2, d: 1 }], b: 1 }));
    expect(() => scriviRiepilogo({ passo: '../x', fonti: [], dati: {} }, join(dir, 'rep'))).toThrow();
  });
});

describe('flusso e lettore zstd', () => {
  const righe = Array.from({ length: 1000 }, (_, i) => `riga ${i} è`);
  const zst = zstdCompressSync(Buffer.from(righe.join('\n') + '\n'));
  async function tutte(g: AsyncGenerator<string>): Promise<string[]> {
    const o: string[] = [];
    for await (const r of g) o.push(r);
    return o;
  }
  it('legge tutte le righe e conta i byte', async () => {
    const stato = nuovoStato();
    const out = await tutte(righeZstd((async function* () { for (let i = 0; i < zst.length; i += 7) yield zst.subarray(i, i + 7); })(), stato));
    expect(out).toEqual(righe);
    expect(stato).toMatchObject({ righe: 1000, byteLetti: zst.length, fine: 'fine-file' });
    expect(stato.byteDecompressi).toBe(Buffer.byteLength(righe.join('\n') + '\n'));
  });
  it('ultima riga senza fine riga e \\r\\n', async () => {
    const z = zstdCompressSync(Buffer.from('a\r\nb\nc'));
    expect(await tutte(righeZstd((async function* () { yield z; })()))).toEqual(['a', 'b', 'c']);
  });
  it('si ferma al limite di righe e chiude la fonte', async () => {
    let chiusa = false;
    async function* fonte() { try { for (let i = 0; i < zst.length; i += 50) yield zst.subarray(i, i + 50); } finally { chiusa = true; } }
    const stato = nuovoStato();
    const out = await tutte(righeZstd(fonte(), stato, { maxRighe: 10 }));
    expect(out).toEqual(righe.slice(0, 10));
    expect(stato.fine).toBe('limite-righe');
    await new Promise((r) => setTimeout(r, 20));
    expect(chiusa).toBe(true);
  });
  it('arresto anticipato di chi consuma (break) e limite di byte', async () => {
    const s1 = nuovoStato();
    for await (const r of righeZstd((async function* () { yield zst; })(), s1)) { if (r) break; }
    expect(s1.fine).toBe('interrotta');
    const grande = zstdCompressSync(Buffer.from(Array.from({ length: 200000 }, (_, i) => `r${i}`).join('\n')));
    const s2 = nuovoStato();
    await tutte(righeZstd((async function* () { for (let i = 0; i < grande.length; i += 100) yield grande.subarray(i, i + 100); })(), s2, { maxByteLetti: 500 }));
    expect(s2.fine).toBe('limite-byte');
  });
  it('legge un file zstd scaricato dal server finto, in streaming', async () => {
    gestore = (_q, r) => { r.setHeader('content-type', 'application/zstd'); r.end(zst); };
    const { c } = client();
    const stato = nuovoStato();
    const out = await c.flusso(`${base}/f.zst`, async (corpo) => tutte(righeZstd(corpo as unknown as AsyncIterable<Uint8Array>, stato)));
    expect(out).toHaveLength(1000);
    expect(stato.byteLetti).toBe(zst.length);
    expect(tuttiIFile(join(dir, 'http'))).toEqual([]); // il flusso non va in cache
  });
  it('legge il formato pzstd (frame saltabili con la dimensione), anche a pezzettini', async () => {
    const parte = (da: number): Buffer => zstdCompressSync(Buffer.from(Array.from({ length: 500 }, (_, i) => `riga${da + i}`).join('\n') + '\n'));
    const saltabile = (dim: number): Buffer => { const b = Buffer.alloc(12); b.writeUInt32LE(0x184d2a50, 0); b.writeUInt32LE(4, 4); b.writeUInt32LE(dim, 8); return b; };
    const a = parte(0), b = parte(500), c3 = parte(1000);
    const file = Buffer.concat([saltabile(a.length), a, saltabile(b.length), b, saltabile(c3.length), c3]);
    for (const passo of [file.length, 7, 1]) {
      const stato = nuovoStato();
      const righe = await tutte(righeZstd((async function* () { for (let i = 0; i < file.length; i += passo) yield file.subarray(i, i + passo); })(), stato));
      expect(righe).toHaveLength(1500);
      expect(righe[0]).toBe('riga0');
      expect(righe[1499]).toBe('riga1499');
      expect(stato.byteLetti).toBe(file.length);
    }
  });
  it('un file corrotto dà errore', async () => {
    await expect(tutte(righeZstd((async function* () { yield Buffer.from('non è zstd'); })()))).rejects.toThrow();
  });
});

describe('flusso con Range (V1-070)', () => {
  it('manda Range e If-Range, accetta 206 e passa lo stato a chi consuma; il comportamento senza Range non cambia', async () => {
    const viste: { range?: string; ifRange?: string; ae?: string }[] = [];
    gestore = (q, r) => {
      viste.push({ range: q.headers.range, ifRange: q.headers['if-range'] as string | undefined, ae: q.headers['accept-encoding'] as string | undefined });
      if (q.headers.range) { r.statusCode = 206; r.setHeader('content-range', 'bytes 5-9/10'); r.end('56789'); } else r.end('0123456789');
    };
    const { c } = client();
    const leggi = async (corpo: ReadableStream<Uint8Array>, _h: Headers, stato: number): Promise<[number, string]> => [stato, Buffer.concat(await tutti(corpo)).toString()];
    expect(await c.flusso(`${base}/r`, leggi, { range: 5, ifRange: '"abc"' })).toEqual([206, '56789']);
    expect(viste[0]).toEqual({ range: 'bytes=5-', ifRange: '"abc"' , ae: expect.stringContaining('identity') });
    expect(await c.flusso(`${base}/r`, leggi)).toEqual([200, '0123456789']);
    expect(viste[1]!.range).toBeUndefined();
  });
  it('un 206 senza che si sia chiesto un Range resta un errore; un 416 è un errore con lo stato', async () => {
    gestore = (_q, r) => { r.statusCode = 206; r.end('x'); };
    const { c } = client();
    await expect(c.flusso(`${base}/s`, () => Promise.resolve(1))).rejects.toBeInstanceOf(ErroreHttp);
    gestore = (_q, r) => { r.statusCode = 416; r.end(); };
    const e = await c.flusso(`${base}/t`, () => Promise.resolve(1), { range: 99 }).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(ErroreHttp);
    expect((e as ErroreHttp).stato).toBe(416);
  });
});
async function tutti(corpo: ReadableStream<Uint8Array>): Promise<Buffer[]> {
  const out: Buffer[] = [];
  for await (const x of corpo as unknown as AsyncIterable<Uint8Array>) out.push(Buffer.from(x));
  return out;
}
