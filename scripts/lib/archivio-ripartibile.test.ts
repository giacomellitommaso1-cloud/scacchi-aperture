// @vitest-environment node
// V1-070: lettura ripartibile dell'archivio con un server locale finto (Range, etag, cadute): niente rete vera.
import { createServer } from 'node:http';
import type { IncomingMessage, Server, ServerResponse } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { zstdCompressSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { Evaluation } from '../../src/core/model';
import { improntaChiavi, leggiArchivio } from './archivio-ripartibile';
import type { OpzioniLettura } from './archivio-ripartibile';
import { ClientHttp } from './http';
import { FiltroArchivio, filtraArchivio } from './valutazioni';
import type { LetturaParziale } from './valutazioni';

// ---- Archivio sintetico: posizioni vere (chess.js), righe nel formato dell'archivio, frame pzstd che tagliano le righe a metà ----
const u32 = (n: number): Buffer => { const b = Buffer.alloc(4); b.writeUInt32LE(n >>> 0); return b; };
function righeSintetiche(): { chiave: string; riga: string }[] {
  const chiavi: string[] = [];
  const g0 = new Chess();
  for (const m1 of g0.moves()) {
    const g1 = new Chess(g0.fen());
    g1.move(m1);
    for (const m2 of g1.moves()) {
      const g2 = new Chess(g1.fen());
      g2.move(m2);
      chiavi.push(g2.fen());
    }
  }
  return chiavi.map((fen) => {
    const g = new Chess(fen);
    const linee = g.moves({ verbose: true }).slice(0, 3).map((m, i) => {
      const h = new Chess(fen);
      const mosse: string[] = [];
      let p = m;
      for (let n = 0; n < 4; n++) {
        h.move(p);
        mosse.push(`${p.from}${p.to}${p.promotion ?? ''}`);
        const ok = h.moves({ verbose: true });
        if (ok.length === 0) break;
        p = ok[0]!;
      }
      return { cp: 30 - i, line: mosse.join(' ') };
    });
    const chiave = fen.split(' ').slice(0, 4).join(' ');
    return { chiave, riga: JSON.stringify({ fen: chiave, evals: [{ pvs: linee, knodes: 1000, depth: 30 }] }) };
  });
}
const SINTETICHE = righeSintetiche();
const testoArchivio = SINTETICHE.map((r) => r.riga).join('\n') + '\n';
const NUMERO_FRAME = 9;
function costruisciArchivio(testo: string): Buffer {
  const buf = Buffer.from(testo);
  const passo = Math.ceil(buf.length / NUMERO_FRAME);
  const pezzi: Buffer[] = [];
  for (let i = 0; i < buf.length; i += passo) {
    const f = zstdCompressSync(buf.subarray(i, i + passo));
    pezzi.push(Buffer.concat([u32(0x184d2a50), u32(4), u32(f.length), f]));
  }
  return Buffer.concat(pezzi);
}
const ARCHIVIO = costruisciArchivio(testoArchivio);
const CERCATE = new Set(SINTETICHE.filter((_, i) => i % 3 === 0).map((r) => r.chiave));
const IMPRONTA = improntaChiavi(CERCATE, 'test');

async function* daElenco(r: string[]): AsyncGenerator<string> { for (const x of r) yield x; }
let atteso: Map<string, Evaluation>;

// ---- Server finto ----
interface Config {
  archivio: Buffer;
  etag: string;
  range: boolean;
  /** Per le prime richieste: dopo quanti byte di corpo si taglia la connessione (undefined = intera). */
  tagli: (number | undefined)[];
  /** Il server non conosce If-Range: manda il 206 anche se l'etag è cambiato (il client deve accorgersene). */
  ignoraIfRange?: boolean;
  /** Il 206 arriva senza Content-Range. */
  senzaContentRange?: boolean;
  /** A ogni richiesta con Range risponde 416. */
  rifiutaRange?: boolean;
}
let server: Server;
let base = '';
let cfg: Config;
let richiesteViste: { range: string | undefined; ifRange: string | undefined }[] = [];
let dir = '';

function gestisci(req: IncomingMessage, res: ServerResponse): void {
  const n = richiesteViste.length;
  richiesteViste.push({ range: req.headers.range, ifRange: req.headers['if-range'] as string | undefined });
  const m = cfg.range ? /^bytes=(\d+)-$/.exec(req.headers.range ?? '') : null;
  let da = 0;
  if (m) {
    da = Number(m[1]);
    const ifRange = req.headers['if-range'];
    if (ifRange !== undefined && ifRange !== cfg.etag && !cfg.ignoraIfRange) da = 0; // file cambiato: si manda tutto con 200
  }
  if (cfg.rifiutaRange && m) {
    res.statusCode = 416;
    res.end();
    return;
  }
  const parziale = m !== null && da > 0;
  const corpo = cfg.archivio.subarray(da);
  res.setHeader('etag', cfg.etag);
  res.setHeader('last-modified', 'Wed, 02 Dec 2026 07:05:46 GMT');
  res.setHeader('content-length', String(corpo.length));
  if (parziale && m) {
    res.statusCode = 206;
    if (!cfg.senzaContentRange) res.setHeader('content-range', `bytes ${da}-${cfg.archivio.length - 1}/${cfg.archivio.length}`);
  }
  const taglio = cfg.tagli[n];
  if (taglio !== undefined) {
    res.write(corpo.subarray(0, taglio));
    setTimeout(() => res.socket?.destroy(), 20);
    return;
  }
  res.end(corpo);
}

beforeEach(async () => {
  dir = mkdtempSync(join(tmpdir(), 'archivio-rip-'));
  richiesteViste = [];
  cfg = { archivio: ARCHIVIO, etag: '"v1"', range: true, tagli: [] };
  server = createServer(gestisci);
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const a = server.address();
  base = `http://127.0.0.1:${typeof a === 'object' && a ? a.port : 0}/archivio.zst`;
  atteso = (await filtraArchivio(daElenco(SINTETICHE.map((r) => r.riga)), CERCATE)).trovate;
});
afterEach(async () => {
  server.closeAllConnections();
  await new Promise<void>((r) => server.close(() => r()));
  rmSync(dir, { recursive: true, force: true });
});

interface Prova {
  filtro: FiltroArchivio;
  trovate: Map<string, Evaluation>;
  salvataggi: { motivo: string; offset: number; resto: string }[];
  ultimo: LetturaParziale | null;
  log: string[];
  attese: number[];
}
function prepara(): Prova {
  return { filtro: new FiltroArchivio(CERCATE), trovate: new Map(), salvataggi: [], ultimo: null, log: [], attese: [] };
}
function opzioni(p: Prova, partenza: LetturaParziale | null, extra: Partial<OpzioniLettura> = {}): OpzioniLettura {
  return {
    client: new ClientHttp({ cartellaCache: join(dir, 'http'), hostConsentiti: ['127.0.0.1'], hostConPausa: () => false, tentativi: 1, attendi: () => Promise.resolve() }),
    url: base, filtro: p.filtro, partenza, impronta: IMPRONTA,
    salva: (l, motivo) => {
      for (const [k, e] of p.filtro.preleva()) p.trovate.set(k, e);
      p.ultimo = l;
      p.salvataggi.push({ motivo, offset: l.offset, resto: l.resto });
    },
    attendi: (ms) => { p.attese.push(ms); return Promise.resolve(); },
    log: (m) => p.log.push(m),
    logOgniMs: 1e12,
    ...extra,
  };
}
const raccogli = (p: Prova): Map<string, Evaluation> => { for (const [k, e] of p.filtro.preleva()) p.trovate.set(k, e); return p.trovate; };

describe('lettura ripartibile dell\'archivio pzstd', () => {
  it('lettura unica: completa, stesse valutazioni del filtro semplice, una sola richiesta senza Range', async () => {
    const p = prepara();
    const r = await leggiArchivio(opzioni(p, null));
    expect(r).toMatchObject({ completo: true, fine: 'fine-file', riprese: 0, ripartenzeDaCapo: 0, byteLetti: ARCHIVIO.length });
    expect(r.identita).toEqual({ contentLength: ARCHIVIO.length, etag: '"v1"', lastModified: 'Wed, 02 Dec 2026 07:05:46 GMT' });
    expect(raccogli(p)).toEqual(atteso);
    expect(atteso.size).toBe(CERCATE.size);
    expect(richiesteViste).toEqual([{ range: undefined, ifRange: undefined }]);
    expect(r.tempi.reteMs).toBeGreaterThanOrEqual(0);
  });

  it('caduta a metà: salva con motivo "caduta", riprende da sola con Range dall\'ultimo frame e dà lo stesso risultato', async () => {
    cfg.tagli = [Math.floor(ARCHIVIO.length * 0.55)];
    const p = prepara();
    const r = await leggiArchivio(opzioni(p, null));
    expect(r.completo).toBe(true);
    expect(r.riprese).toBe(1);
    expect(raccogli(p)).toEqual(atteso);
    const caduta = p.salvataggi.find((s) => s.motivo === 'caduta')!;
    expect(caduta).toBeDefined();
    expect(caduta.offset).toBeGreaterThan(0);
    expect(caduta.offset).toBeLessThan(cfg.tagli[0]!);
    expect(richiesteViste).toHaveLength(2);
    expect(richiesteViste[1]).toEqual({ range: `bytes=${caduta.offset}-`, ifRange: '"v1"' });
    expect(p.attese).toEqual([30_000]); // attesa prima della ripresa
    expect(p.log.join('\n')).toMatch(/Flusso caduto/);
    // le statistiche contano ogni riga una volta sola, come in una lettura unica
    const unica = await filtraArchivio(daElenco(SINTETICHE.map((x) => x.riga)), CERCATE);
    expect(p.filtro.stat).toEqual(unica.stat);
  });

  it('più cadute di fila: attese crescenti', async () => {
    const n = ARCHIVIO.length;
    cfg.tagli = [Math.floor(n * 0.3), Math.floor(n * 0.2), 5];
    const p = prepara();
    const r = await leggiArchivio(opzioni(p, null));
    expect(r.completo).toBe(true);
    expect(p.attese.length).toBe(3);
    expect(p.attese[1]).toBeGreaterThan(0);
    expect(raccogli(p)).toEqual(atteso);
  });

  it('troppi tentativi senza avanzare: si arrende con fine "errore", ma ha salvato; un nuovo avvio dal salvato finisce il lavoro', async () => {
    const n = ARCHIVIO.length;
    // la prima richiesta avanza, poi tutte le riprese cadono subito (prima di un frame intero)
    cfg.tagli = [Math.floor(n * 0.5), ...Array.from({ length: 10 }, () => 10)];
    const p = prepara();
    const r = await leggiArchivio(opzioni(p, null, { tentativiMax: 3 }));
    expect(r.completo).toBe(false);
    expect(r.fine).toBe('errore');
    expect(r.errore).toMatch(/3 tentativi/);
    const salvato = p.ultimo!;
    expect(salvato.offset).toBeGreaterThan(0);
    expect(p.trovate.size).toBeGreaterThan(0);
    expect(p.trovate.size).toBeLessThan(atteso.size);

    // nuovo processo: stato salvato in `partenza`, server di nuovo sano
    cfg.tagli = [];
    richiesteViste = [];
    const q = prepara();
    for (const [k, e] of p.trovate) q.trovate.set(k, e); // le valutazioni salvate nei dati
    const r2 = await leggiArchivio(opzioni(q, JSON.parse(JSON.stringify(salvato)) as LetturaParziale));
    expect(r2.completo).toBe(true);
    expect(richiesteViste[0]).toEqual({ range: `bytes=${salvato.offset}-`, ifRange: '"v1"' });
    expect(raccogli(q)).toEqual(atteso);
    const unica = await filtraArchivio(daElenco(SINTETICHE.map((x) => x.riga)), CERCATE);
    expect(q.filtro.stat).toEqual(unica.stat);
  });

  it('ripresa da ogni offset salvato: sempre lo stesso risultato di una lettura unica', async () => {
    // salvataggio a ogni fine di frame (ogniMs = 0): ognuno è un punto da cui ripartire
    const p = prepara();
    const punti: LetturaParziale[] = [];
    const base0 = opzioni(p, null, { ogniMs: 0 });
    const salva0 = base0.salva;
    await leggiArchivio({ ...base0, salva: (l, m) => { punti.push(JSON.parse(JSON.stringify(l)) as LetturaParziale); salva0(l, m); } });
    expect(punti.length).toBeGreaterThanOrEqual(NUMERO_FRAME - 2);
    expect(punti.some((x) => x.resto !== '')).toBe(true);
    for (const punto of punti.filter((x) => x.offset < ARCHIVIO.length)) {
      const q = prepara();
      // valutazioni già trovate fino a quel punto: quelle delle righe prima dell'offset
      const prima = await filtraArchivio(daElenco(testoArchivio.split('\n').slice(0, punto.stat.righe)), CERCATE);
      for (const [k, e] of prima.trovate) q.trovate.set(k, e);
      const r = await leggiArchivio(opzioni(q, punto));
      expect(r.completo).toBe(true);
      expect(raccogli(q)).toEqual(atteso);
    }
  });

  it('server senza Range: risponde 200 al Range, avviso chiaro e lettura da capo completa', async () => {
    const p0 = prepara();
    cfg.tagli = [Math.floor(ARCHIVIO.length * 0.5)];
    cfg.tagli.push(undefined);
    cfg.range = false;
    const r = await leggiArchivio(opzioni(p0, null));
    expect(r.completo).toBe(true);
    expect(r.ripartenzeDaCapo).toBe(1);
    expect(p0.log.join('\n')).toMatch(/AVVISO: il server ha risposto 200/);
    expect(raccogli(p0)).toEqual(atteso);
    const unica = await filtraArchivio(daElenco(SINTETICHE.map((x) => x.riga)), CERCATE);
    expect(p0.filtro.stat).toEqual(unica.stat); // la ripartenza azzera le statistiche: nessuna riga contata due volte
  });

  it('archivio cambiato fra due esecuzioni (etag e dimensione diversi): riparte da 0 con avviso', async () => {
    const p = prepara();
    cfg.tagli = [Math.floor(ARCHIVIO.length * 0.5)];
    cfg.tagli.push(10, 10, 10, 10, 10, 10, 10);
    const r = await leggiArchivio(opzioni(p, null, { tentativiMax: 1 }));
    expect(r.fine).toBe('errore');
    const salvato = p.ultimo!;
    expect(salvato.offset).toBeGreaterThan(0);
    // il server ora ha un'altra versione, con lo stesso testo ma byte diversi (altra dimensione)
    cfg = { archivio: costruisciArchivio(testoArchivio + '\n'), etag: '"v2"', range: true, tagli: [] };
    richiesteViste = [];
    const q = prepara();
    const r2 = await leggiArchivio(opzioni(q, salvato));
    expect(r2.completo).toBe(true);
    expect(r2.ripartenzeDaCapo).toBe(1);
    expect(r2.identita!.etag).toBe('"v2"');
    expect(q.log.join('\n')).toMatch(/versione nuova.*\n.*riparto dall'inizio|riparto dall'inizio/s);
    expect(richiesteViste).toHaveLength(1); // If-Range: il server ha risposto 200 con il file intero
    expect(raccogli(q)).toEqual(atteso);
  });

  it('server che ignora If-Range e manda un 206 di un\'altra versione: lo si capisce da etag e Content-Range, si riparte senza Range', async () => {
    const p = prepara();
    cfg.tagli = [Math.floor(ARCHIVIO.length * 0.5), 10, 10];
    const r = await leggiArchivio(opzioni(p, null, { tentativiMax: 1 }));
    const salvato = p.ultimo!;
    expect(r.fine).toBe('errore');
    cfg = { archivio: costruisciArchivio(testoArchivio + '\n'), etag: '"v2"', range: true, tagli: [], ignoraIfRange: true };
    richiesteViste = [];
    const q = prepara();
    const r2 = await leggiArchivio(opzioni(q, salvato));
    expect(r2.completo).toBe(true);
    expect(r2.ripartenzeDaCapo).toBe(1);
    expect(richiesteViste).toHaveLength(2);
    expect(richiesteViste[0]!.range).toBe(`bytes=${salvato.offset}-`);
    expect(richiesteViste[1]!.range).toBeUndefined();
    expect(q.log.join('\n')).toMatch(/archivio è cambiato/);
    expect(raccogli(q)).toEqual(atteso);
  });

  it.each([
    ['416 sulla ripresa', { rifiutaRange: true }, /\(416\)/],
    ['206 senza Content-Range', { senzaContentRange: true }, /Content-Range inatteso/],
  ] as const)('%s: riparte dall\'inizio e finisce', async (_nome, difetto, avviso) => {
    const p = prepara();
    cfg.tagli = [Math.floor(ARCHIVIO.length * 0.5), 10, 10];
    await leggiArchivio(opzioni(p, null, { tentativiMax: 1 }));
    const salvato = p.ultimo!;
    cfg = { archivio: ARCHIVIO, etag: '"v1"', range: true, tagli: [], ...difetto };
    const q = prepara();
    const r = await leggiArchivio(opzioni(q, salvato));
    expect(r.completo).toBe(true);
    expect(r.ripartenzeDaCapo).toBe(1);
    expect(q.log.join('\n')).toMatch(avviso);
    expect(raccogli(q)).toEqual(atteso);
  });

  it('etag debole: niente If-Range', async () => {
    const p = prepara();
    cfg.etag = 'W/"v1"';
    cfg.tagli = [Math.floor(ARCHIVIO.length * 0.5)];
    const r = await leggiArchivio(opzioni(p, null));
    expect(r.completo).toBe(true);
    expect(richiesteViste.length).toBeGreaterThan(1);
    expect(richiesteViste.map((x) => x.ifRange)).toEqual(richiesteViste.map(() => undefined));
    expect(richiesteViste[1]!.range).toBeDefined();
  });

  it('un frame che finisce con un carattere non ASCII non rovina le righe', async () => {
    const testo = `${'è'.repeat(1)}\n${testoArchivio}`;
    // Righe accentate (non cercate) prima di ogni riga vera: i tagli dei frame cadono dentro caratteri di più byte.
    const accentato = testo.split('\n').join(`\n${'é€'.repeat(40)}\n`);
    cfg.archivio = costruisciArchivio(accentato);
    const p = prepara();
    cfg.tagli = [Math.floor(cfg.archivio.length * 0.4)];
    const r = await leggiArchivio(opzioni(p, null));
    expect(r.completo).toBe(true);
    expect(raccogli(p)).toEqual(atteso);
  });

  it('dopo una caduta anche le chiavi «solo sotto la profondità» tornano al punto sicuro', () => {
    const chiave = [...CERCATE][0]!;
    const bassa = JSON.stringify({ fen: chiave, evals: [{ pvs: [{ cp: 1, line: 'a2a3' }], knodes: 1, depth: 2 }] });
    const filtro = new FiltroArchivio(CERCATE);
    filtro.segnaSicuro();
    const sicure = { ...filtro.stat };
    filtro.riga(bassa);
    filtro.ripristina(sicure);
    filtro.riga(bassa);
    expect(filtro.stat.soloSottoProfondita).toBe(1);
  });

  it('stop richiesto (Ctrl+C): salva con motivo "fine", non è completo, e si può riprendere', async () => {
    let righe = 0;
    const p = prepara();
    const f = p.filtro;
    const originale = f.riga.bind(f);
    f.riga = (r: string): void => { righe++; originale(r); };
    const r = await leggiArchivio(opzioni(p, null, { fermo: () => righe >= SINTETICHE.length / 2 }));
    expect(r.completo).toBe(false);
    expect(r.fine).toBe('interrotta');
    expect(p.salvataggi.at(-1)!.motivo).toBe('fine');
    const salvato = p.ultimo!;
    expect(salvato.offset).toBeGreaterThan(0);
    const q = prepara();
    for (const [k, e] of raccogli(p)) q.trovate.set(k, e);
    const r2 = await leggiArchivio(opzioni(q, salvato));
    expect(r2.completo).toBe(true);
    expect(raccogli(q)).toEqual(atteso);
  });

  it('salvataggio periodico: a un fine frame dopo ogniMs, con l\'offset in byte di un frame', async () => {
    let t = 0;
    const p = prepara();
    await leggiArchivio(opzioni(p, null, { ogniMs: 1000, adesso: () => (t += 400) }));
    const per = p.salvataggi.filter((s) => s.motivo === 'periodico');
    expect(per.length).toBeGreaterThan(0);
    for (const s of per) expect(ARCHIVIO.readUInt32LE(s.offset)).toBe(0x184d2a50);
  });

  it('limite di byte (prova): lettura incompleta, nessun errore', async () => {
    const p = prepara();
    const r = await leggiArchivio(opzioni(p, null, { maxByteLetti: Math.floor(ARCHIVIO.length / 3) }));
    expect(r.completo).toBe(false);
    expect(r.fine).toBe('limite-byte');
    expect(p.salvataggi.at(-1)!.motivo).toBe('fine');
  });
});

describe('impronta delle chiavi', () => {
  it('stesso insieme = stessa impronta (qualunque ordine), insieme o parametri diversi = impronta diversa', () => {
    expect(improntaChiavi(['a', 'b'], 'p')).toBe(improntaChiavi(['b', 'a'], 'p'));
    expect(improntaChiavi(['a', 'b'], 'p')).not.toBe(improntaChiavi(['a', 'b', 'c'], 'p'));
    expect(improntaChiavi(['a', 'b'], 'p')).not.toBe(improntaChiavi(['a', 'b'], 'q'));
  });
});
