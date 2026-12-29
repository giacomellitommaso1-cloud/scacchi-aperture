import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync, zstdCompressSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { applicaUci, arroccoUciStandard } from '../../src/core/chess';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { Evaluation, SourceRef } from '../../src/core/model';
import { ClientHttp } from './http';
import {
  FiltroArchivio, FonteCloud, ID_FONTE, accettabile, applicaPassaggioArchivio, assicuraFonti, chiaveDaRiga, daArchivio, daCloud, fenMinaccia, filtraArchivio, fonteCloudAggiornata,
  leggiFileValutazioni, leggiValutazioniNote, letturaCompleta, limiteCloud, lineaUciStandard, migliore, ordinaLavoro, promuoviFigli, riepilogoValutazioni,
  scegliFonte, scriviFileValutazioni, stadioCloud, stadioMinacce, stadioStockfish, testoValutazioni, urlCloud, valutazioniVuote,
} from './valutazioni';
import type { FabbricheFonti } from './valutazioni';
import type { FonteValutazione, MotorePool, VoceInsieme } from './valutazioni';
import { nuovoStato, righeZstd } from './zstd';

const FEN_ROQUE = 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';
const K_ROQUE = FEN_ROQUE.split(' ').slice(0, 4).join(' ');
const K_INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const K_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';

const chiaveDopo = (...san: string[]): string => {
  const g = new Chess();
  for (const m of san) g.move(m);
  return g.fen().split(' ').slice(0, 4).join(' ');
};
const fonteRef = (id: string, kind: SourceRef['kind']): SourceRef => ({ id, kind, url: 'https://esempio.test/', retrievedAt: '2026-12-18T00:00:00Z', version: 'prova', license: 'CC0-1.0', params: kind === 'stockfish-pipeline' ? { engine: 'stockfish', nodes: 1, multipv: 1, hash: 16 } : {} });
const ev = (src: keyof typeof ID_FONTE, depth: number, linee: number, mossa = 'e2e4'): Evaluation => ({
  src: ID_FONTE[src], depth, multipv: linee,
  // Ogni linea ha la sua prima mossa: le linee doppie si tolgono alla lettura (V2-017).
  pvs: Array.from({ length: linee }, (_, i) => ({ moves: [i === 0 ? mossa : `a${i + 1}a${i + 2}`], cp: 20 - i })),
});
const riga = (k: string, evals: unknown[]): string => JSON.stringify({ fen: k, evals });
const grezza = (depth: number, linee: string[], knodes = 1000): unknown => ({ depth, knodes, pvs: linee.map((l, i) => ({ cp: 30 - i, line: l })) });
async function* daElenco(r: string[]): AsyncGenerator<string> { for (const x of r) yield x; }
async function* pezzi(b: Buffer, n: number): AsyncGenerator<Uint8Array> { for (let i = 0; i < b.length; i += n) yield b.subarray(i, i + n); }

describe('conversione Chess960 -> UCI standard', () => {
  it('arrocco e1h1 diventa e1g1 e la linea è rigiocata', () => {
    const r = lineaUciStandard(FEN_ROQUE, 'e1h1 d7d6 d2d3');
    expect(r.moves).toEqual(['e1g1', 'd7d6', 'd2d3']);
    expect(r.arrocchi).toBe(1);
  });
  it('arrocco lungo del nero (e8a8) -> e8c8', () => {
    const fen = 'r3k2r/pppqbppp/2npbn2/4p3/4P3/2NPBN2/PPPQBPPP/R3K2R b KQkq - 0 1';
    expect(lineaUciStandard(fen, 'e8a8').moves).toEqual(['e8c8']);
  });
  it('una mossa già standard resta com\'è; una illegale lancia ErroreLinea', () => {
    expect(lineaUciStandard(FEN_ROQUE, 'e1g1').arrocchi).toBe(0);
    expect(() => lineaUciStandard(FEN_ROQUE, 'e1e5')).toThrow(/non legale/);
    expect(() => lineaUciStandard(FEN_ROQUE, '')).toThrow(/vuota/);
  });
  it('re che va verso una torre senza arroccare: mossa normale, non convertita', () => {
    // il re cattura una torre nemica adiacente: e1f1 resta e1f1
    const r = lineaUciStandard('k7/8/8/8/8/8/8/4Kr2 w - - 0 1', 'e1f1');
    expect(r).toEqual({ moves: ['e1f1'], arrocchi: 0 });
    // il re si sposta di una casa con la propria torre in h1 e i diritti di arrocco: non è l'arrocco
    expect(lineaUciStandard('k7/8/8/8/8/8/8/4K2R w K - 0 1', 'e1f1')).toEqual({ moves: ['e1f1'], arrocchi: 0 });
    // lo stesso e1h1 senza diritti di arrocco non è legale: errore, mai accettato
    expect(() => lineaUciStandard('k7/8/8/8/8/8/8/4K2R w - - 0 1', 'e1h1')).toThrow(/non legale/);
  });
  it('tronca a MAX_PV_PLIES semimosse', () => {
    expect(lineaUciStandard(K_INIZIO + ' 0 1', 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6', 3).moves).toHaveLength(3);
  });
});

describe('filtro dell\'archivio (pezzo zstd sintetico)', () => {
  const righe = [
    riga(K_ROQUE, [grezza(20, ['e1h1 d7d6'], 500), grezza(30, ['e1h1 d7d6', 'd2d3 d7d6', 'c2c3 d7d6'], 900)]),
    riga(K_INIZIO, [grezza(17, ['e2e4'])]), // solo sotto la profondità minima
    riga(K_E4, [grezza(25, ['e7e5', 'c7c5', 'e7e6'])]),
    riga('8/8/8/8/8/8/8/K6k w - -', [grezza(40, ['a1a2'])]), // non cercata
    riga(chiaveDopo('e4', 'e5'), [{ depth: 26, knodes: 1, pvs: [{ cp: 10, line: 'g1f3 e1e1' }, { cp: 9, line: 'f1c4' }, { cp: 8, line: 'b1c3' }] }]), // linea illegale
    'questa non è una riga',
  ];
  const chiavi = new Set([K_ROQUE, K_INIZIO, K_E4, chiaveDopo('e4', 'e5')]);

  it('legge da zstd a pezzetti, tiene solo le chiavi cercate e sceglie la valutazione più profonda con >= 3 linee', async () => {
    const z = zstdCompressSync(Buffer.from(righe.join('\n') + '\n'));
    const stato = nuovoStato();
    const r = await filtraArchivio(righeZstd(pezzi(z, 7), stato), chiavi);
    expect(stato.fine).toBe('fine-file');
    expect(stato.righe).toBe(righe.length);
    expect(r.stat.corrispondenze).toBe(4);
    expect(r.stat.righeMalformate).toBe(1);
    expect(r.stat.soloSottoProfondita).toBe(1);
    expect(r.stat.lineeIllegali).toBe(1);
    expect([...r.trovate.keys()].sort()).toEqual([K_E4, K_ROQUE].sort());
    const e = r.trovate.get(K_ROQUE)!;
    expect(e.depth).toBe(30);
    expect(e.src).toBe(ID_FONTE.archivio);
    expect(e.pvs).toHaveLength(3);
    expect(e.pvs[0]!.moves).toEqual(['e1g1', 'd7d6']); // Chess960 convertito
    expect(r.stat.arrocchiConvertiti).toBe(1);
  });
  it('profondità minima rispettata e chiave a 4 campi', async () => {
    const r = await filtraArchivio(daElenco([riga(K_E4, [grezza(18, ['e7e5'])])]), new Set([K_E4]), { minDepth: 19 });
    expect(r.trovate.size).toBe(0);
    await expect(filtraArchivio(daElenco([riga('a b c', [grezza(20, ['e7e5'])])]), new Set())).rejects.toThrow(/4 campi/);
    expect(chiaveDaRiga('{"fen":"x y z w","evals":[]}')).toBe('x y z w');
    expect(chiaveDaRiga('altro')).toBeNull();
  });
  it('una valutazione oltre la profondità massima del modello (200) non si salva ma si conta', async () => {
    const r = await filtraArchivio(daElenco([riga(K_E4, [grezza(245, ['e7e5']), grezza(150, ['c7c5'])])]), new Set([K_E4]));
    expect(r.trovate.get(K_E4)!.depth).toBe(150);
    expect(r.stat.oltreProfondita).toBe(1);
    const r2 = await filtraArchivio(daElenco([riga(K_E4, [grezza(245, ['e7e5'])])]), new Set([K_E4]));
    expect(r2.trovate.size).toBe(0);
  });
  it('un limite di righe ferma la lettura senza dichiararla completa', async () => {
    const z = zstdCompressSync(Buffer.from(righe.join('\n') + '\n'));
    const stato = nuovoStato();
    await filtraArchivio(righeZstd(pezzi(z, 50), stato, { maxRighe: 2 }), chiavi);
    expect(stato.fine).toBe('limite-righe');
  });
});

describe('ordine delle fonti', () => {
  const chiave = K_E4;
  const fonte = (nome: FonteValutazione['nome'], e: Evaluation | null | 'errore', chiamate: string[]): FonteValutazione => ({
    nome,
    ottieni: async () => { chiamate.push(nome); if (e === 'errore') throw new Error('rete'); return e; },
  });
  it('archivio vince su cloud e Stockfish, che non si interrogano', async () => {
    const c: string[] = [];
    const r = await scegliFonte(chiave, 3, [fonte('archivio', ev('archivio', 20, 3), c), fonte('cloud', ev('cloud', 30, 5), c), fonte('stockfish', ev('stockfish', 30, 3), c)]);
    expect(r.fonte).toBe('archivio');
    expect(c).toEqual(['archivio']);
  });
  it('assente o insufficiente (profondità o linee) passa alla fonte successiva; l\'errore non ferma', async () => {
    const c: string[] = [];
    const r = await scegliFonte(chiave, 3, [fonte('archivio', null, c), fonte('cloud', ev('cloud', 17, 5), c), fonte('stockfish', 'errore', c), fonte('stockfish', ev('stockfish', 22, 2), c)]);
    expect(r.evaluation).toBeUndefined();
    expect(r.tentativi.map((t) => t.motivo)).toEqual(['assente', 'insufficiente', 'errore', 'insufficiente']);
    const r2 = await scegliFonte(chiave, 3, [fonte('archivio', null, c), fonte('cloud', ev('cloud', 17, 5), c), fonte('stockfish', ev('stockfish', 20, 3), c)]);
    expect(r2.fonte).toBe('stockfish');
  });
  it('migliore: accettabile prima, poi priorità della fonte, poi profondità', () => {
    const legali = 20;
    expect(migliore(ev('stockfish', 40, 3), ev('archivio', 18, 3), 3, legali)!.src).toBe(ID_FONTE.archivio);
    expect(migliore(ev('archivio', 17, 3), ev('stockfish', 18, 3), 3, legali)!.src).toBe(ID_FONTE.stockfish);
    expect(migliore(ev('cloud', 20, 3), ev('cloud', 25, 3), 3, legali)!.depth).toBe(25);
    expect(accettabile(ev('archivio', 20, 1), 3, 1)).toBe(true); // una sola mossa legale
    expect(accettabile(ev('archivio', 20, 1), 3, 20)).toBe(false);
  });
  it('ordine di lavoro: pendenti, poi C2, C1, C3, C4 per peso', () => {
    const v = (chiave: string, gruppi: string[], pesoC4: number | null = null): VoceInsieme => ({ chiave, gruppi, linee: 1, pesoC4 });
    const voci = [v('d', ['C4'], 5), v('c', ['C3']), v('b', ['C1']), v('a', ['C2']), v('e', ['C4'], 9), v('z', ['C4'], 1)];
    expect(ordinaLavoro(voci, new Map([['z', 1]])).map((x) => x.chiave)).toEqual(['z', 'a', 'b', 'c', 'e', 'd']);
  });
});

describe('cloud eval con fetch finto', () => {
  const corpoCloud = (): string => JSON.stringify({ fen: 'x', knodes: 1234, depth: 40, pvs: [{ moves: 'e7e5 g1f3', cp: -20 }, { moves: 'c7c5', cp: -25 }, { moves: 'e7e6', cp: -30 }] });
  let dir: string;
  beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'cloud-')); });
  afterEach(() => { rmSync(dir, { recursive: true, force: true }); });
  const client = (fetchFn: typeof fetch, attese: number[]): ClientHttp => new ClientHttp({
    cartellaCache: dir, fetchFn, pausaMs: 0, attendi: async (ms) => { attese.push(ms); }, attesaRateLimitMs: 60_000, tentativi: 3,
  });
  const risposta = (stato: number, corpo = ''): Response => new Response(corpo, { status: stato });

  it('429: attende almeno 60 s e riprova; poi 200 diventa Evaluation (e il 404 è "assente")', async () => {
    const attese: number[] = [];
    const url: string[] = [];
    let n = 0;
    const f = (async (u: string | URL | Request) => {
      url.push(String(u));
      n++;
      if (n === 1) return risposta(429, 'troppe');
      if (n === 2) return risposta(200, corpoCloud());
      return risposta(404, '{"error":"Not found"}');
    }) as typeof fetch;
    const cloud = new FonteCloud(client(f, attese));
    const e = await cloud.ottieni(K_E4);
    expect(attese.length).toBe(1);
    expect(attese[0]).toBeGreaterThanOrEqual(60_000);
    expect(e).toMatchObject({ src: ID_FONTE.cloud, depth: 40, multipv: 3 });
    expect(url[0]).toContain('multiPv=5');
    expect(url[0]).toBe(urlCloud(K_E4));
    expect(await cloud.ottieni(K_INIZIO)).toBeNull();
    expect(cloud.assenti.has(K_INIZIO)).toBe(true);
    // la cache evita di richiedere due volte la stessa posizione
    const prima = n;
    await cloud.ottieni(K_E4);
    expect(n).toBe(prima);
  });
  it('una risposta con linea illegale è scartata, mai salvata', async () => {
    const f = (async () => risposta(200, JSON.stringify({ knodes: 1, depth: 30, pvs: [{ moves: 'e7e5 e1e8', cp: 1 }] }))) as typeof fetch;
    const cloud = new FonteCloud(client(f, []));
    expect(await cloud.ottieni(K_E4)).toBeNull();
    expect(cloud.stat.scartate).toBe(1);
    expect(() => daCloud(K_E4, { depth: 30, knodes: 1, pvs: [{ moves: 'e7e5', cp: 1, mate: 2 }] })).toThrow();
  });
  it('stadioCloud: al massimo `max` posizioni, una alla volta, già assenti saltate; 429 ripetuti = nessun "assente" falso', async () => {
    const attese: number[] = [];
    let inCorso = 0, massimo = 0;
    const chiamate: string[] = [];
    const f = (async (u: string | URL | Request) => {
      inCorso++; massimo = Math.max(massimo, inCorso);
      await new Promise((r) => setTimeout(r, 1));
      inCorso--;
      chiamate.push(String(u));
      return risposta(200, corpoCloud());
    }) as typeof fetch;
    const v = valutazioniVuote();
    const voci: VoceInsieme[] = [K_E4, chiaveDopo('d4'), chiaveDopo('c4'), chiaveDopo('Nf3')].map((chiave) => ({ chiave, gruppi: ['C2'], linee: 1, pesoC4: null }));
    v.cloudAssenti.add(voci[0]!.chiave);
    let salvataggi = 0;
    const e = await stadioCloud({ voci, v, cloud: new FonteCloud(client(f, attese)), max: 2, salva: () => { salvataggi++; } });
    expect(e).toMatchObject({ richieste: 2, trovate: 2, saltateGiaAssenti: 1 });
    expect(massimo).toBe(1);
    expect(salvataggi).toBeGreaterThan(0);

    const sempre429 = (async () => risposta(429)) as typeof fetch;
    const v2 = valutazioniVuote();
    const e2 = await stadioCloud({ voci, v: v2, cloud: new FonteCloud(client(sempre429, attese)), max: 5, salva: () => undefined });
    expect(e2.trovate).toBe(0);
    expect(e2.fermatoDaErrore).not.toBeNull();
    expect(v2.cloudAssenti.size).toBe(0);
    expect(attese.every((a) => a >= 60_000)).toBe(true);
  });
});

describe('Stockfish (motore finto), minacce e checkpoint', () => {
  const motore = (profondita = 20, chiamate: { fen: string; nodi: number; multipv: number }[] = []): MotorePool => ({
    analizza: async (fen, o) => {
      chiamate.push({ fen, nodi: o.nodi, multipv: o.multipv });
      const legali = new Chess(fen).moves({ verbose: true });
      const depth = o.nodi >= 2000 ? Math.max(profondita, 18) : profondita;
      const pvs = legali.slice(0, o.multipv).map((m, i) => ({ moves: [m.from + m.to + (m.promotion ?? '')], cp: 10 - i }));
      return { evaluation: { src: o.src, depth, multipv: pvs.length, pvs, nodes: o.nodi }, sufficiente: depth >= 18 };
    },
  });
  const voci: VoceInsieme[] = [
    { chiave: K_E4, gruppi: ['C2'], linee: 3, pesoC4: null },
    { chiave: chiaveDopo('d4'), gruppi: ['C4'], linee: 1, pesoC4: 0.5 },
    { chiave: chiaveDopo('c4'), gruppi: ['C1', 'C4'], linee: 1, pesoC4: 0.1 },
  ];
  let dir: string;
  beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'val-')); });
  afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

  it('3 linee dove muovo io, 1 per C4; raddoppia i nodi se la profondità è bassa; fallite non si riprovano', async () => {
    const c: { fen: string; nodi: number; multipv: number }[] = [];
    const v = valutazioniVuote();
    const e = await stadioStockfish({ voci, v, salva: () => undefined, motore: motore(10, c), concorrenza: 2, nodiNormali: 1000, nodiConfutazione: 1000, raddoppi: 1 });
    // con 1000 nodi la profondità finta è 10 -> raddoppio a 2000 -> 18
    expect(e).toMatchObject({ calcolate: 3, fallite: 0 });
    expect(v.evals.get(K_E4)!.pvs).toHaveLength(3);
    expect(v.evals.get(chiaveDopo('d4'))!.pvs).toHaveLength(1);
    expect(c.filter((x) => x.fen.startsWith(K_E4.split(' ')[0]!)).every((x) => x.multipv === 3)).toBe(true);
    // senza raddoppi: fallite, registrate, non riprovate
    const v2 = valutazioniVuote();
    const e2 = await stadioStockfish({ voci, v: v2, salva: () => undefined, motore: motore(10), concorrenza: 1, nodiNormali: 1000, nodiConfutazione: 500, raddoppi: 0 });
    expect(e2.fallite).toBe(3);
    expect(v2.evals.size).toBe(0);
    const e3 = await stadioStockfish({ voci, v: v2, salva: () => undefined, motore: motore(30), concorrenza: 1, nodiNormali: 1000, nodiConfutazione: 500, raddoppi: 0 });
    expect(e3.calcolate).toBe(0);
  });

  it('threat: fen con tratto passato, non calcolabile se sotto scacco', () => {
    expect(fenMinaccia(K_E4)).toBe('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1');
    expect(fenMinaccia(chiaveDopo('e4', 'e5'))).not.toBeNull();
    expect(fenMinaccia(chiaveDopo('f3', 'e5', 'g4', 'Qh4'))).toBeNull(); // matto/scacco: non si passa il tratto
  });

  it('checkpoint: stessi dati, stessi byte; rilettura identica; ripresa senza rifare il lavoro', async () => {
    const file = join(dir, 'ck', 'valutazioni.json.gz');
    const v = valutazioniVuote();
    v.fonti[ID_FONTE.stockfish] = fonteRef(ID_FONTE.stockfish, 'stockfish-pipeline');
    v.fonti[ID_FONTE.archivio] = fonteRef(ID_FONTE.archivio, 'lichess-eval-archive');
    v.evals.set(K_INIZIO, ev('archivio', 22, 3, 'e2e4'));
    v.cercate.add(K_INIZIO);
    v.fallite.set(K_E4, [12, 5000]);
    const prima = scriviFileValutazioni(file, v);
    const letto = leggiFileValutazioni(file);
    expect(testoValutazioni(letto)).toBe(testoValutazioni(v));
    const dopo = scriviFileValutazioni(file, letto);
    expect(dopo.sha256).toBe(prima.sha256);

    // ripresa: la posizione già valutata non si ricalcola, solo le altre
    let n = 0;
    const m = motore(20);
    const conta: MotorePool = { analizza: async (f, o) => { n++; return m.analizza(f, o); } };
    const voci2: VoceInsieme[] = [{ chiave: K_INIZIO, gruppi: ['C2'], linee: 3, pesoC4: null }, { chiave: K_E4, gruppi: ['C2'], linee: 3, pesoC4: null }, voci[1]!];
    const e = await stadioStockfish({ voci: voci2, v: letto, salva: () => undefined, motore: conta, concorrenza: 1, nodiNormali: 1000, nodiConfutazione: 500, raddoppi: 0 });
    expect(n).toBe(1); // K_INIZIO già valutata, K_E4 fra le fallite
    expect(e.calcolate).toBe(1);
  });

  it('salvataggi periodici e arresto pulito', async () => {
    let salvati = 0, richiesto = false;
    const v = valutazioniVuote();
    const e = await stadioStockfish({ voci, v, salva: () => { salvati++; }, ogniN: 1, fermo: () => richiesto, motore: { analizza: async (f, o) => { richiesto = true; return motore(20).analizza(f, o); } }, concorrenza: 1, nodiNormali: 1000, nodiConfutazione: 500, raddoppi: 0 });
    expect(e.interrotto).toBe(true);
    expect(e.calcolate).toBe(1);
    expect(salvati).toBeGreaterThanOrEqual(2);
  });

  it('file rovinato o valutazione sotto la profondità minima: rifiutati alla lettura; note per data:grafo', () => {
    const file = join(dir, 'x.json.gz');
    writeFileSync(file, 'non gzip');
    expect(() => leggiFileValutazioni(file)).toThrow(/rovinato/);
    rmSync(file);
    const v = valutazioniVuote();
    v.fonti[ID_FONTE.archivio] = fonteRef(ID_FONTE.archivio, 'lichess-eval-archive');
    v.evals.set(K_INIZIO, ev('archivio', 20, 3));
    scriviFileValutazioni(join(dir, 'a.json.gz'), v);
    expect(existsSync(join(dir, 'a.json.gz'))).toBe(true);
    expect(JSON.parse(gunzipSync(readFileSync(join(dir, 'a.json.gz'))).toString()).tipo).toBe('valutazioni');
    expect(leggiValutazioniNote(dir).get(K_INIZIO)!.depth).toBe(20);
  });

  it('riepilogo: quota per fonte e posizioni senza analisi con il motivo', () => {
    const v = valutazioniVuote();
    v.evals.set(K_E4, ev('archivio', 25, 3));
    v.evals.set(chiaveDopo('d4'), ev('stockfish', 20, 1));
    v.fallite.set(chiaveDopo('c4'), [12, 100]);
    const r = riepilogoValutazioni(voci, v, new Map()) as { perFonte: Record<string, { posizioni: number; quota: number }>; senzaAnalisi: number; motiviSenzaAnalisi: Record<string, number> };
    expect(r.perFonte['archivio']!.posizioni).toBe(1);
    expect(r.perFonte['stockfish']!.quota).toBeCloseTo(1 / 3, 5);
    expect(r.senzaAnalisi).toBe(1);
    expect(r.motiviSenzaAnalisi['motore-sotto-profondita-minima']).toBe(1);
  });
});

describe('segno di cp e mate con il Nero al tratto (punto di vista del Bianco, copiato senza cambiarlo)', () => {
  // K_E4: dopo 1.e4, tratto al Nero. Esito verificato con Stockfish locale (scripts/verifica-segno-archivio.ts, docs/DECISIONS.md).
  it('archivio: cp e mate negativi e positivi restano uguali, anche con il Nero al tratto', () => {
    const e = daArchivio(K_E4, { depth: 30, knodes: 5, pvs: [{ cp: -601, line: 'e7e5 g1f3' }, { cp: 40, line: 'c7c5' }, { mate: -5, line: 'e7e6' }, { mate: 7, line: 'd7d5' }] });
    expect(e.evaluation.pvs.map((p) => [p.cp, p.mate])).toEqual([[-601, undefined], [40, undefined], [undefined, -5], [undefined, 7]]);
  });
  it('cloud: cp e mate restano uguali con il Nero al tratto', () => {
    const e = daCloud(K_E4, { depth: 40, knodes: 9, pvs: [{ moves: 'e7e5', cp: -20 }, { moves: 'c7c5', cp: 55 }, { moves: 'e7e6', mate: -3 }, { moves: 'd7d5', mate: 4 }] });
    expect(e.pvs.map((p) => [p.cp, p.mate])).toEqual([[-20, undefined], [55, undefined], [undefined, -3], [undefined, 4]]);
  });
});

describe('cloud: profondità fuori dai limiti del modello', () => {
  it('daCloud scarta profondità sopra 200 (e sotto 1); 200 è ammessa', () => {
    const corpo = (depth: number): unknown => ({ depth, knodes: 1, pvs: [{ moves: 'e7e5', cp: 1 }] });
    expect(() => daCloud(K_E4, corpo(201))).toThrow(/fuori dai limiti/);
    expect(() => daCloud(K_E4, corpo(0))).toThrow();
    expect(daCloud(K_E4, corpo(200)).depth).toBe(200);
  });
  it('FonteCloud: la risposta con profondità 245 non diventa una valutazione ma si conta come scartata', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'cloud245-'));
    try {
      const f = (async () => new Response(JSON.stringify({ depth: 245, knodes: 1, pvs: [{ moves: 'e7e5', cp: 1 }] }), { status: 200 })) as typeof fetch;
      const cloud = new FonteCloud(new ClientHttp({ cartellaCache: dir, fetchFn: f, pausaMs: 0, attendi: async () => undefined }));
      expect(await cloud.ottieni(K_E4)).toBeNull();
      expect(cloud.stat.scartate).toBe(1);
      expect(cloud.date.size).toBe(0);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
});

describe('registro delle fonti e checkpoint a metà stadio', () => {
  let dir: string;
  beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'ck-')); });
  afterEach(() => { rmSync(dir, { recursive: true, force: true }); });
  const fabbriche = (date: () => string[] = () => []): FabbricheFonti => ({
    [ID_FONTE.cloud]: (es) => fonteCloudAggiornata(es, date()),
    [ID_FONTE.stockfish]: (es) => es ?? fonteRef(ID_FONTE.stockfish, 'stockfish-pipeline'),
  });
  const voci4: VoceInsieme[] = [K_E4, chiaveDopo('d4'), chiaveDopo('c4'), chiaveDopo('Nf3')].map((chiave) => ({ chiave, gruppi: ['C2'], linee: 1, pesoC4: null }));

  it('cloud: ogni salvataggio a metà stadio si può rileggere (la fonte è già nel registro)', async () => {
    const file = join(dir, 'valutazioni.json.gz');
    const v = valutazioniVuote();
    const date = new Map<string, string>();
    const cloud: FonteValutazione & { date: Map<string, string> } = {
      nome: 'cloud', date,
      ottieni: async (k) => { date.set(k, `2026-12-1${date.size + 1}T10:00:00.000Z`); return ev('cloud', 30, 1, 'e7e5'); },
    };
    let riletti = 0;
    const salva = (): void => {
      assicuraFonti(v, fabbriche(() => [...date.values()]));
      scriviFileValutazioni(file, v);
      const letto = leggiFileValutazioni(file); // lancia se la fonte manca dal registro
      expect(letto.evals.size).toBe(v.evals.size);
      riletti++;
    };
    // si ferma dopo 2 posizioni: il salvataggio avviene a metà, prima della fine dello stadio
    let n = 0;
    const e = await stadioCloud({ voci: voci4, v, cloud, max: 4, salva, ogniN: 1, fermo: () => n++ >= 2 });
    expect(e.trovate).toBe(2);
    expect(riletti).toBeGreaterThanOrEqual(2);
    // ripresa: il checkpoint riletto ha la fonte e le due valutazioni; retrievedAt = data minima delle risposte usate
    const ripreso = leggiFileValutazioni(file);
    expect(ripreso.evals.size).toBe(2);
    expect(ripreso.fonti[ID_FONTE.cloud]!.retrievedAt).toBe('2026-12-11T10:00:00Z');
    expect(ripreso.fonti[ID_FONTE.cloud]!.params['scaricateAl']).toBe('2026-12-12T10:00:00Z');
  });

  it('Stockfish e minacce: salvataggio a metà stadio rileggibile, anche se nessuna valutazione di posizione è stata calcolata', async () => {
    const file = join(dir, 'valutazioni.json.gz');
    const v = valutazioniVuote();
    const motore: MotorePool = { analizza: async (fen, o) => ({ evaluation: { src: o.src, depth: 20, multipv: 1, pvs: [{ moves: [new Chess(fen).moves({ verbose: true })[0]!.lan], cp: 5 }], nodes: o.nodi }, sufficiente: true }) };
    let riletti = 0;
    const salva = (): void => {
      assicuraFonti(v, fabbriche());
      scriviFileValutazioni(file, v);
      leggiFileValutazioni(file);
      riletti++;
    };
    const m = await stadioMinacce({ v, chiavi: [K_E4, chiaveDopo('d4')], motore, concorrenza: 1, nodi: 1000, raddoppi: 0, salva, ogniN: 1 });
    expect(m.calcolate).toBe(2);
    expect(riletti).toBeGreaterThanOrEqual(2);
    expect(leggiFileValutazioni(file).threat.size).toBe(2);
    expect(leggiFileValutazioni(file).fonti[ID_FONTE.stockfish]).toBeDefined();
  });

  it('senza il registro un file con valutazioni non si rilegge; senza fabbrica né voce, assicuraFonti lancia', () => {
    const file = join(dir, 'x.json.gz');
    const v = valutazioniVuote();
    v.evals.set(K_E4, ev('cloud', 30, 1));
    expect(() => assicuraFonti(v, {})).toThrow(/senza voce nel registro/);
    scriviFileValutazioni(file, v);
    expect(() => leggiFileValutazioni(file)).toThrow(/non valida/);
  });

  it('fonteCloudAggiornata: data minima e massima, unite a quelle già nel checkpoint; senza date né voce lancia', () => {
    const a = fonteCloudAggiornata(undefined, ['2026-12-15T10:00:00.123Z', '2026-12-13T08:00:00.000Z']);
    expect(a.retrievedAt).toBe('2026-12-13T08:00:00Z');
    expect(a.params['scaricateAl']).toBe('2026-12-15T10:00:00Z');
    const b = fonteCloudAggiornata(a, ['2026-12-18T09:00:00Z']);
    expect(b.retrievedAt).toBe('2026-12-13T08:00:00Z');
    expect(b.params['scaricateAl']).toBe('2026-12-18T09:00:00Z');
    expect(fonteCloudAggiornata(b, []).retrievedAt).toBe('2026-12-13T08:00:00Z');
    expect(() => fonteCloudAggiornata(undefined, [])).toThrow();
  });

  it('i 404 non entrano nelle date della fonte', async () => {
    const f = (async () => new Response('{"error":"Not found"}', { status: 404 })) as typeof fetch;
    const cloud = new FonteCloud(new ClientHttp({ cartellaCache: join(dir, 'http'), fetchFn: f, pausaMs: 0, attendi: async () => undefined }));
    expect(await cloud.ottieni(K_E4)).toBeNull();
    expect(cloud.date.size).toBe(0);
    expect(cloud.assenti.has(K_E4)).toBe(true);
  });
});

describe('logica di data-valutazioni: completo, prova, clamp a 500, linee', () => {
  it('letturaCompleta: serve fine file, content-length noto e tutti i byte', () => {
    expect(letturaCompleta({ fine: 'fine-file', byteLetti: 100 }, 100)).toBe(true);
    expect(letturaCompleta({ fine: 'fine-file', byteLetti: 100 }, 0)).toBe(false); // manca content-length
    expect(letturaCompleta({ fine: 'fine-file', byteLetti: 90 }, 100)).toBe(false);
    for (const fine of ['interrotta', 'limite-righe', 'limite-byte', 'in-corso']) expect(letturaCompleta({ fine, byteLetti: 100 }, 100)).toBe(false);
  });
  it('limiteCloud: mai oltre 500', () => {
    expect(limiteCloud(undefined)).toBe(500);
    expect(limiteCloud(100)).toBe(100);
    expect(limiteCloud(5000)).toBe(500);
    expect(limiteCloud(0)).toBe(0);
  });
  const trovate = new Map<string, Evaluation>([[K_E4, ev('archivio', 25, 3)], [chiaveDopo('d4'), ev('archivio', 25, 1)], [chiaveDopo('c4'), ev('archivio', 25, 3)]]);
  const linee = new Map([[K_E4, 3], [chiaveDopo('d4'), 3]]); // d4: ne servono 3 ma l'archivio ne ha 1; c4 è un figlio
  const dati = (completo: boolean) => {
    const v = valutazioniVuote(), figli = valutazioniVuote();
    const r = applicaPassaggioArchivio({ v, figli, trovate, linee, daRegistrare: [K_E4, chiaveDopo('d4')], conFigli: true, completo, archivio: { etag: 'x' } });
    return { v, figli, r };
  };
  it('lettura incompleta: le valutazioni trovate si salvano, la copertura no', () => {
    const { v, figli, r } = dati(false);
    expect([...v.evals.keys()]).toEqual([K_E4]);
    expect([...figli.evals.keys()]).toEqual([chiaveDopo('c4')]);
    expect(r).toMatchObject({ salvateInsieme: 1, salvateFigli: 1, scartatePerLinee: 1, registrato: false });
    expect(v.cercate.size).toBe(0);
    expect(figli.genitori.size).toBe(0);
    expect(v.archivio).toBeNull();
  });
  it('lettura completa: registra cercate, genitori e archivio', () => {
    const { v, figli, r } = dati(true);
    expect(r.registrato).toBe(true);
    expect([...v.cercate].sort()).toEqual([K_E4, chiaveDopo('d4')].sort());
    expect([...figli.genitori].sort()).toEqual([K_E4, chiaveDopo('d4')].sort());
    expect(v.archivio).toEqual({ etag: 'x' });
  });
  it('promuoviFigli: passa all\'insieme solo se bastano le linee', () => {
    const v = valutazioniVuote(), figli = valutazioniVuote();
    figli.evals.set(K_E4, ev('archivio', 25, 1));
    figli.evals.set(chiaveDopo('d4'), ev('archivio', 25, 3));
    expect(promuoviFigli(v, figli, new Map([[K_E4, 3], [chiaveDopo('d4'), 3]]))).toBe(1);
    expect([...v.evals.keys()]).toEqual([chiaveDopo('d4')]);
  });
});

describe('leggiValutazioniNote sceglie con migliore (linee richieste, fonte, profondità)', () => {
  let dir: string;
  beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'note-')); });
  afterEach(() => { rmSync(dir, { recursive: true, force: true }); });
  const scrivi = (nome: string, e: Evaluation): void => {
    const v = valutazioniVuote();
    v.fonti[ID_FONTE.archivio] = fonteRef(ID_FONTE.archivio, 'lichess-eval-archive');
    v.fonti[ID_FONTE.cloud] = fonteRef(ID_FONTE.cloud, 'lichess-cloud-eval');
    v.fonti[ID_FONTE.stockfish] = fonteRef(ID_FONTE.stockfish, 'stockfish-pipeline');
    v.evals.set(K_E4, e);
    scriviFileValutazioni(join(dir, nome), v);
  };
  it('una valutazione più profonda con 1 linea non sostituisce una con 3 linee', () => {
    scrivi('a.json.gz', ev('stockfish', 20, 3));
    scrivi('b.json.gz', ev('stockfish', 40, 1));
    expect(leggiValutazioniNote(dir).get(K_E4)).toMatchObject({ depth: 20, multipv: 3 });
  });
  it('a parità di linee vale la fonte di priorità più alta, poi la profondità', () => {
    scrivi('a.json.gz', ev('stockfish', 40, 3));
    scrivi('b.json.gz', ev('archivio', 19, 3));
    expect(leggiValutazioniNote(dir).get(K_E4)!.src).toBe(ID_FONTE.archivio);
  });
});

describe('errori che non si perdono', () => {
  const motoreRotto: MotorePool = { analizza: async () => { throw new Error('motore morto'); } };
  it('minacce: l\'errore si registra, dopo 5 di seguito lo stadio si ferma', async () => {
    const v = valutazioniVuote();
    const log: string[] = [];
    const chiavi = [K_E4, chiaveDopo('d4'), chiaveDopo('c4'), chiaveDopo('Nf3'), chiaveDopo('g3'), chiaveDopo('b3'), chiaveDopo('a3')];
    const m = await stadioMinacce({ v, chiavi, motore: motoreRotto, concorrenza: 1, nodi: 10, raddoppi: 0, salva: () => undefined, log: (x) => log.push(x) });
    expect(m).toMatchObject({ calcolate: 0, errori: 5, primoErrore: 'motore morto' });
    expect(m.fermatoDaErrore).toMatch(/motore morto/);
    expect(log.length).toBe(5);
  });
  it('minacce: una minaccia sotto la profondità minima va in minacceFallite e non si riprova (salvo ritenta)', async () => {
    const v = valutazioniVuote();
    let n = 0;
    const basso: MotorePool = { analizza: async (fen, o) => { n++; return { evaluation: { src: o.src, depth: 10, multipv: 1, pvs: [{ moves: [new Chess(fen).moves({ verbose: true })[0]!.lan], cp: 0 }] }, sufficiente: false }; } };
    const o = { v, chiavi: [K_E4], motore: basso, concorrenza: 1, nodi: 10, raddoppi: 0, salva: () => undefined };
    expect((await stadioMinacce(o)).fallite).toBe(1);
    expect(v.minacceFallite.has(K_E4)).toBe(true);
    await stadioMinacce(o);
    expect(n).toBe(1);
    await stadioMinacce({ ...o, ritenta: true });
    expect(n).toBe(2);
  });
  it('Stockfish con profondità sopra 200: non si salva, finisce in fallite; ritenta la riprova', async () => {
    const v = valutazioniVuote();
    let n = 0;
    const alto: MotorePool = { analizza: async (fen, o) => { n++; return { evaluation: { src: o.src, depth: 250, multipv: 1, pvs: [{ moves: [new Chess(fen).moves({ verbose: true })[0]!.lan], mate: 3 }] }, sufficiente: true }; } };
    const voce: VoceInsieme = { chiave: K_E4, gruppi: ['C2'], linee: 1, pesoC4: null };
    const o = { voci: [voce], v, motore: alto, concorrenza: 1, nodiNormali: 10, nodiConfutazione: 10, raddoppi: 0, salva: () => undefined };
    expect(await stadioStockfish(o)).toMatchObject({ calcolate: 0, fallite: 1 });
    expect(v.evals.size).toBe(0);
    await stadioStockfish(o);
    expect(n).toBe(1);
    await stadioStockfish({ ...o, ritenta: true });
    expect(n).toBe(2);
  });
  it('cloud: la causa dell\'errore (429 esaurito) resta nell\'esito', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'c429-'));
    try {
      const cloud = new FonteCloud(new ClientHttp({ cartellaCache: dir, fetchFn: (async () => new Response('', { status: 429 })) as typeof fetch, pausaMs: 0, attendi: async () => undefined, attesaRateLimitMs: 60_000, tentativi: 2 }));
      const e = await stadioCloud({ voci: [{ chiave: K_E4, gruppi: ['C2'], linee: 1, pesoC4: null }], v: valutazioniVuote(), cloud, max: 5, salva: () => undefined });
      expect(e.fermatoDaErrore).toMatch(/429|richieste|Troppe/i);
      expect(e.fermatoDaErrore).toContain(K_E4);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
  it('scegliFonte conserva il messaggio dell\'errore', async () => {
    const r = await scegliFonte(K_E4, 1, [{ nome: 'cloud', ottieni: async () => { throw new Error('rete giù'); } }]);
    expect(r.tentativi[0]).toEqual({ fonte: 'cloud', motivo: 'errore', errore: 'rete giù' });
  });
});

describe('filtro veloce (V1-070): stessa scelta di righe del filtro con JSON.parse', () => {
  // FEN con casa en passant (e3 dopo 1.e4 con presa possibile: d4xe3), diritti d'arrocco di ogni tipo e nessuno.
  const FEN_EP = 'rnbqkbnr/ppp1pppp/8/8/3pP3/5N2/PPPP1PPP/RNBQKB1R b KQkq e3';
  const chiaviTutte = [K_INIZIO, K_E4, K_ROQUE, FEN_EP, '4k3/8/8/8/8/8/8/4K2R w K -', '4k3/8/8/8/8/8/8/R3K2R w Qk -', 'r3k2r/8/8/8/8/8/8/R3K2R b - -', '8/8/8/8/8/8/8/K6k w - -'];
  const treLinee = (k: string): string[] => new Chess(`${k} 0 1`).moves({ verbose: true }).slice(0, 3).map((m) => `${m.from}${m.to}${m.promotion ?? ''}`);
  const righe = chiaviTutte.map((k) => riga(k, [grezza(30, treLinee(k))]));
  const cercate = new Set([K_E4, FEN_EP, K_ROQUE, '4k3/8/8/8/8/8/8/R3K2R w Qk -', 'r3k2r/8/8/8/8/8/8/R3K2R b - -']);

  it('la chiave estratta con le stringhe è quella di JSON.parse, per ogni riga', () => {
    for (const r of righe) expect(chiaveDaRiga(r)).toBe((JSON.parse(r) as { fen: string }).fen);
    // anche con un escape JSON nella FEN: si ripiega su JSON.parse
    expect(chiaveDaRiga('{"fen":"a\\/b c d e","evals":[]}')).toBe('a/b c d e'); // JSON.parse legge l'escape
    expect(chiaveDaRiga('{"fen":"unita')).toBeNull();
    expect(chiaveDaRiga('{"evals":[],"fen":"x y z w"}')).toBeNull(); // altro formato: si segnala come riga malformata
  });
  it('le righe che passano il filtro veloce sono esattamente quelle che passerebbero con JSON.parse', () => {
    const veloci = righe.filter((r) => { const k = chiaveDaRiga(r); return k !== null && cercate.has(k); });
    const lente = righe.filter((r) => cercate.has((JSON.parse(r) as { fen: string }).fen));
    expect(veloci).toEqual(lente);
    expect(veloci).toHaveLength(cercate.size);
  });
  it('filtraArchivio dà lo stesso risultato sulle righe filtrate a mano con JSON.parse', async () => {
    const completo = await filtraArchivio(daElenco(righe), cercate);
    const lente = righe.filter((r) => cercate.has((JSON.parse(r) as { fen: string }).fen));
    const soloLente = await filtraArchivio(daElenco(lente), cercate);
    expect(completo.trovate).toEqual(soloLente.trovate);
    expect(completo.stat.corrispondenze).toBe(lente.length);
    expect(completo.stat.righe).toBe(righe.length);
    expect(completo.trovate.size).toBe(lente.length);
  });
  it('il filtro a stato esterno (preleva) dà le stesse valutazioni di filtraArchivio', () => {
    const f = new FiltroArchivio(cercate);
    const viste = new Map<string, unknown>();
    for (const r of righe) {
      f.riga(r);
      for (const [k, e] of f.preleva()) viste.set(k, e);
    }
    return filtraArchivio(daElenco(righe), cercate).then((r) => {
      expect(viste).toEqual(r.trovate);
      expect(f.stat).toEqual({ ...r.stat });
    });
  });
});

describe('lineaUciStandard con una sola istanza di chess.js (V1-070): stesso esito della versione per mossa', () => {
  const vecchia = (fen: string, linea: string): { moves: string[]; arrocchi: number } => {
    const moves: string[] = [];
    let arrocchi = 0;
    let f = fen;
    for (const m of linea.split(' ')) {
      const u = arroccoUciStandard(f, m);
      if (u !== m) arrocchi++;
      f = applicaUci(f, u);
      moves.push(u);
    }
    return { moves, arrocchi };
  };
  it('su linee reali, con arrocchi, en passant e promozioni', () => {
    const casi: [string, string][] = [
      [FEN_ROQUE, 'e1h1 d7d6 d2d3 g8f6 c2c3 e8h8'],
      ['r3k2r/pppqbppp/2npbn2/4p3/4P3/2NPBN2/PPPQBPPP/R3K2R b KQkq - 0 1', 'e8a8 e1h1 d6d5'],
      ['rnbqkbnr/ppp1pppp/8/8/3pP3/5N2/PPPP1PPP/RNBQKB1R b KQkq e3 0 3', 'd4e3 d2e3 d8d1 e1d1'],
      ['8/P6k/8/8/8/8/p6K/8 w - - 0 1', 'a7a8q a2a1n a8a1 h7h6'],
      [K_INIZIO + ' 0 1', 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6 e1g1'],
    ];
    for (const [fen, linea] of casi) expect(lineaUciStandard(fen, linea)).toEqual(vecchia(fen, linea));
  });
  it('rifiuta come prima: mossa illegale, promozione superflua, UCI malformato', () => {
    for (const [fen, linea] of [[K_INIZIO + ' 0 1', 'e2e5'], [K_INIZIO + ' 0 1', 'e2e4q'], [K_INIZIO + ' 0 1', 'e2e4 e7e5 z9z9'], [K_INIZIO + ' 0 1', 'e2e4 e2e4']] as [string, string][]) {
      expect(() => vecchia(fen, linea)).toThrow();
      expect(() => lineaUciStandard(fen, linea)).toThrow(/non legale/);
    }
    expect(() => lineaUciStandard('non è una fen', 'e2e4')).toThrow(/non legale/);
  });
});
