// @vitest-environment node
// Test della modalità --pendenti: server finto (fetch sostituito), orologio finto, cartelle temporanee (mai data/checkpoint).
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../src/core/chess';
import type { LevelStats } from '../../src/core/model';
import { costruisciFile, fileCheckpoint, fonteLivello, leggiFileFrequenze, leggiOpzioniFrequenze, scriviFileFrequenze, urlExplorer } from './frequenze';
import { FonteExplorer } from './frequenze';
import { leggiElencoPendenti, scaricaPendenti, separaOpzioniPendenti } from './frequenze-pendenti';
import { ClientHttp } from './http';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const dopo = (...u: string[]): string => positionKey(u.reduce((f, m) => applicaUci(f, m), INIZIO));
const K1 = dopo('e2e4'), K2 = dopo('d2d4'), K3 = dopo('c2c4'), K4 = dopo('g1f3');

let dir: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'pend-')); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

const corpo = (w: number, d: number, b: number, mosse: string[] = []): string => JSON.stringify({ white: w, draws: d, black: b, moves: mosse.map((uci) => ({ uci, white: 1, draws: 0, black: 0 })) });

interface Finto { client: ClientHttp; richieste: string[]; attese: number[]; orologio: { t: number } }
function server(risp: (url: string, n: number) => { stato: number; corpo?: string }, o: { soloCache?: boolean } = {}): Finto {
  const richieste: string[] = [];
  const attese: number[] = [];
  const orologio = { t: Date.UTC(2027, 0, 1) };
  const fetchFn = (async (url: string | URL) => {
    const u = String(url);
    richieste.push(u);
    const r = risp(u, richieste.length);
    return new Response(r.corpo ?? '', { status: r.stato });
  }) as typeof fetch;
  const client = new ClientHttp({
    cartellaCache: join(dir, 'http'), fetchFn, token: () => 'lip_FINTO_T1', soloCache: o.soloCache,
    attendi: async (ms) => { attese.push(ms); orologio.t += ms; }, adesso: () => orologio.t,
  });
  return { client, richieste, attese, orologio };
}
const fenDi = (u: string): string => new URL(u).searchParams.get('fen')!;
const cartellaCp = (): string => join(dir, 'cp');

describe('elenco dei pendenti', () => {
  const scrivi = (contenuto: unknown): string => { const p = join(dir, 'pendenti.json.gz'); writeFileSync(p, gzipSync(JSON.stringify(contenuto))); return p; };
  it('legge frequenzeDaScaricare per livello, senza doppioni', () => {
    const p = scrivi({ formatVersion: 1, tipo: 'grafo-pendenti', frequenzeDaScaricare: { 2: [K1, K2, K1], 3: [K3] }, valutazioniPerGliAlberi: [] });
    expect(leggiElencoPendenti(p)).toEqual({ 2: [K1, K2], 3: [K3] });
  });
  it('file assente, di altro tipo o rovinato: errore chiaro', () => {
    expect(() => leggiElencoPendenti(join(dir, 'no.json.gz'))).toThrow(/data:grafo/);
    expect(() => leggiElencoPendenti(scrivi({ formatVersion: 1, tipo: 'altro' }))).toThrow(/non è un file di pendenti/);
    writeFileSync(join(dir, 'x.gz'), 'non gzip');
    expect(() => leggiElencoPendenti(join(dir, 'x.gz'))).toThrow(/rovinato/);
    expect(() => leggiElencoPendenti(scrivi({ formatVersion: 1, tipo: 'grafo-pendenti', frequenzeDaScaricare: { 9: [] } }))).toThrow(/livello/);
  });
});

describe('opzioni', () => {
  it('--pendenti e --elenco si separano; la corsa normale resta identica', () => {
    expect(separaOpzioniPendenti(['--pendenti', '--livelli=2', '--limite=5'])).toEqual({ pendenti: true, resto: ['--livelli=2', '--limite=5'] });
    expect(separaOpzioniPendenti(['--pendenti', '--elenco=/x/y'])).toEqual({ pendenti: true, elenco: '/x/y', resto: [] });
    expect(() => separaOpzioniPendenti(['--elenco=/x'])).toThrow(/--pendenti/);
    // senza --pendenti nulla cambia: gli argomenti passano tali e quali al lettore di sempre, che non conosce --pendenti
    expect(separaOpzioniPendenti(['--livelli=2'])).toEqual({ pendenti: false, resto: ['--livelli=2'] });
    expect(leggiOpzioniFrequenze([])).toEqual({ soloCache: false, potatura: true, livelli: [2, 3, 1, 4, 5], limite: undefined, pausaMs: undefined });
    expect(() => leggiOpzioniFrequenze(['--pendenti'])).toThrow(/sconosciuta/);
  });
});

describe('scaricaPendenti', () => {
  it('richiede ogni chiave pendente con lo stesso indirizzo della corsa normale, una alla volta, e conta', async () => {
    const f = server(() => ({ stato: 200, corpo: corpo(10, 0, 0, ['e7e5']) }));
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [K1, K2] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(f.richieste).toEqual([urlExplorer(K1, 2), urlExplorer(K2, 2)]);
    expect(f.richieste.map(fenDi)).toEqual([`${K1} 0 1`, `${K2} 0 1`]);
    expect(e.livelli[0]).toMatchObject({ livello: 2, pendenti: 2, giaInCache: 0, scaricate: 2, nonOttenibiliSenzaPartite: 0, restanti: 0, conPartite: 2 });
    expect(e.rete).toBe(2);
  });

  it('ripresa dalla cache e nessuna richiesta per le posizioni già presenti', async () => {
    const f = server(() => ({ stato: 200, corpo: corpo(10, 0, 0) }));
    await scaricaPendenti({ client: f.client, elenco: { 2: [K1] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(f.richieste).toHaveLength(1);
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [K1, K2, K3] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(f.richieste).toHaveLength(3); // solo K2 e K3 in più
    expect(e.livelli[0]).toMatchObject({ pendenti: 3, giaInCache: 1, scaricate: 2 });
    const di = await scaricaPendenti({ client: f.client, elenco: { 2: [K1, K2, K3] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(f.richieste).toHaveLength(3); // tutto in cache: nessuna richiesta
    expect(di.livelli[0]).toMatchObject({ giaInCache: 3, scaricate: 0, restanti: 0 });
    expect(di.rete).toBe(0);
  });

  it('chiave filtrata (solo nel checkpoint): richiesta senza filtro, il checkpoint aggiornato ha la risposta intera e resta completo', async () => {
    mkdirSync(cartellaCp(), { recursive: true });
    const filtrata: LevelStats = { src: 'explorer-l2', games: 100, white: 100, draws: 0, black: 0, moves: [{ uci: 'e7e5', games: 100, white: 100, draws: 0, black: 0 }], otherGames: 0 };
    const dati = new Map<string, LevelStats>([[K1, filtrata], [K4, filtrata]]);
    scriviFileFrequenze(fileCheckpoint(2, cartellaCp()), costruisciFile(2, fonteLivello(2, '2026-01-01T00:00:00.000Z'), dati, true));
    const f = server(() => ({ stato: 200, corpo: corpo(300, 0, 0, ['e7e5', 'c7c5']) }));
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [K1] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(f.richieste).toEqual([urlExplorer(K1, 2)]); // il checkpoint non ha sostituito la richiesta
    expect(e.livelli[0]).toMatchObject({ soloInCheckpointFiltrato: 1, scaricate: 1, checkpoint: 'aggiornato' });
    const cp = leggiFileFrequenze(fileCheckpoint(2, cartellaCp()), 2);
    expect(cp.completo).toBe(true);
    expect(cp.entries[K1]![0]).toBe(300); // risposta intera
    expect(cp.entries[K4]![0]).toBe(100); // le altre restano uguali
    expect(cp.fonte.retrievedAt).toBe('2026-01-01T00:00:00.000Z'); // la data più vecchia
    // una seconda corsa: ora c'è in cache, niente richieste, e data:grafo la leggerebbe dalla cache e non dal checkpoint
    const f2 = server(() => ({ stato: 500 }));
    const fonte = new FonteExplorer({ client: f.client, checkpoint: { 2: new Map([[K1, filtrata]]) } });
    expect((await fonte.stats(K1, `${K1} 0 1`, 2))!.games).toBe(300);
    expect(f2.richieste).toHaveLength(0);
  });

  it('senza checkpoint esistente non ne crea uno (la cache basta)', async () => {
    const f = server(() => ({ stato: 200, corpo: corpo(5, 0, 0) }));
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [K1] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(e.livelli[0]!.checkpoint).toBe('assente-non-creato');
    expect(() => readFileSync(fileCheckpoint(2, cartellaCp()))).toThrow();
  });

  it('0 partite e 404: non ottenibili, contate a parte', async () => {
    const f = server((u) => (fenDi(u).startsWith(K2) ? { stato: 404 } : { stato: 200, corpo: corpo(0, 0, 0) }));
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [K1, K2] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(e.livelli[0]).toMatchObject({ scaricate: 2, nonOttenibiliSenzaPartite: 2, conPartite: 0 });
    // già in cache: contano ancora tra le non ottenibili e non si richiedono
    const e2 = await scaricaPendenti({ client: f.client, elenco: { 2: [K1, K2] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(f.richieste).toHaveLength(2);
    expect(e2.livelli[0]).toMatchObject({ giaInCache: 2, nonOttenibiliSenzaPartite: 2 });
  });

  it('elenco pieno (20 mosse): segnalato come informazione', async () => {
    // le 20 mosse legali della posizione iniziale (16 di pedone e 4 di cavallo)
    const mosseIniziali = ['a2a3', 'a2a4', 'b2b3', 'b2b4', 'c2c3', 'c2c4', 'd2d3', 'd2d4', 'e2e3', 'e2e4', 'f2f3', 'f2f4', 'g2g3', 'g2g4', 'h2h3', 'h2h4', 'b1a3', 'b1c3', 'g1f3', 'g1h3'];
    const f = server(() => ({ stato: 200, corpo: corpo(40, 0, 0, mosseIniziali) }));
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [positionKey(INIZIO)] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(e.livelli[0]!.conElencoPieno).toBe(1);
  });

  it('429: aspetta almeno 60 s (orologio finto), poi riprova e scarica; una richiesta alla volta', async () => {
    let n429 = 0;
    let inVolo = 0, massimo = 0;
    const f = server((_u, n) => { if (n === 1 && n429 === 0) { n429++; return { stato: 429 }; } return { stato: 200, corpo: corpo(10, 0, 0) }; });
    const fetchOriginale = (f.client as unknown as { fetchFn: typeof fetch }).fetchFn;
    (f.client as unknown as { fetchFn: typeof fetch }).fetchFn = (async (...a: Parameters<typeof fetch>) => { inVolo++; massimo = Math.max(massimo, inVolo); try { return await fetchOriginale(...a); } finally { inVolo--; } }) as typeof fetch;
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [K1, K2] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(f.richieste).toHaveLength(3); // 429, poi K1 riuscita, poi K2
    expect(f.richieste[0]).toBe(f.richieste[1]);
    expect(f.attese.some((ms) => ms >= 60_000)).toBe(true);
    expect(massimo).toBe(1);
    expect(e.livelli[0]).toMatchObject({ scaricate: 2, restanti: 0 });
    expect(f.orologio.t - Date.UTC(2027, 0, 1)).toBeGreaterThanOrEqual(60_000);
  });

  it('limite di richieste: si ferma e dice quante restano; i livelli seguenti restano da scaricare', async () => {
    const f = server(() => ({ stato: 200, corpo: corpo(10, 0, 0) }));
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [K1, K2, K3], 3: [K4] }, livelli: [2, 3], limiteRete: 2, cartellaCheckpoint: cartellaCp() });
    expect(f.richieste).toHaveLength(2);
    expect(e.motivoStop).toBe('limite');
    expect(e.livelli[0]).toMatchObject({ livello: 2, scaricate: 2, restanti: 1 });
    expect(e.livelli[1]).toMatchObject({ livello: 3, scaricate: 0, restanti: 1 });
  });

  it('--solo-cache: nessuna richiesta, conta già presenti e restanti', async () => {
    const f = server(() => ({ stato: 200, corpo: corpo(10, 0, 0) }));
    await scaricaPendenti({ client: f.client, elenco: { 2: [K1] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    const vietata = new ClientHttp({ cartellaCache: join(dir, 'http'), soloCache: true, token: () => 'x', fetchFn: (() => { throw new Error('rete vietata'); }) as unknown as typeof fetch });
    const e = await scaricaPendenti({ client: vietata, elenco: { 2: [K1, K2, K3] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(f.richieste).toHaveLength(1);
    expect(e.livelli[0]).toMatchObject({ pendenti: 3, giaInCache: 1, scaricate: 0, restanti: 2 });
  });

  it('la scrittura del checkpoint di un livello non tocca il file di un altro livello', async () => {
    mkdirSync(cartellaCp(), { recursive: true });
    const voce = (src: string): LevelStats => ({ src, games: 100, white: 100, draws: 0, black: 0, moves: [{ uci: 'e7e5', games: 100, white: 100, draws: 0, black: 0 }], otherGames: 0 });
    for (const l of [2, 3] as const) scriviFileFrequenze(fileCheckpoint(l, cartellaCp()), costruisciFile(l, fonteLivello(l, '2026-01-01T00:00:00.000Z'), new Map([[K4, voce(`explorer-l${l}`)]]), true));
    const prima3 = readFileSync(fileCheckpoint(3, cartellaCp()));
    const f = server(() => ({ stato: 200, corpo: corpo(300, 0, 0, ['e7e5']) }));
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [K1] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(e.livelli[0]!.checkpoint).toBe('aggiornato');
    expect(readFileSync(fileCheckpoint(3, cartellaCp())).equals(prima3)).toBe(true);
    expect(leggiFileFrequenze(fileCheckpoint(2, cartellaCp()), 2).entries[K1]![0]).toBe(300);
  });

  it('checkpoint rovinato o con parametri diversi: si ferma prima di qualsiasi richiesta (anche se è di un livello successivo)', async () => {
    mkdirSync(cartellaCp(), { recursive: true });
    writeFileSync(fileCheckpoint(3, cartellaCp()), 'non gzip');
    const f = server(() => ({ stato: 200, corpo: corpo(10, 0, 0) }));
    await expect(scaricaPendenti({ client: f.client, elenco: { 2: [K1], 3: [K2] }, livelli: [2, 3], cartellaCheckpoint: cartellaCp() })).rejects.toThrow(/rovinato/);
    expect(f.richieste).toHaveLength(0);
    // parametri diversi da quelli di params.ts
    const diverso = costruisciFile(3, fonteLivello(3, '2026-01-01T00:00:00.000Z'), new Map(), true);
    diverso.fonte = { ...diverso.fonte, params: { ...diverso.fonte.params, moves: 999 } };
    scriviFileFrequenze(fileCheckpoint(3, cartellaCp()), diverso);
    await expect(scaricaPendenti({ client: f.client, elenco: { 2: [K1], 3: [K2] }, livelli: [2, 3], cartellaCheckpoint: cartellaCp() })).rejects.toThrow(/parametri/);
    expect(f.richieste).toHaveLength(0);
  });

  it('chiave con 404 o 0 partite: la vecchia voce filtrata resta nel checkpoint', async () => {
    mkdirSync(cartellaCp(), { recursive: true });
    const filtrata: LevelStats = { src: 'explorer-l2', games: 100, white: 100, draws: 0, black: 0, moves: [{ uci: 'e7e5', games: 100, white: 100, draws: 0, black: 0 }], otherGames: 0 };
    scriviFileFrequenze(fileCheckpoint(2, cartellaCp()), costruisciFile(2, fonteLivello(2, '2026-01-01T00:00:00.000Z'), new Map([[K1, filtrata], [K2, filtrata], [K4, filtrata]]), true));
    const f = server((u) => (fenDi(u).startsWith(K1) ? { stato: 404 } : fenDi(u).startsWith(K2) ? { stato: 200, corpo: corpo(0, 0, 0) } : { stato: 200, corpo: corpo(300, 0, 0, ['e7e5']) }));
    const e = await scaricaPendenti({ client: f.client, elenco: { 2: [K1, K2, K3] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    expect(e.livelli[0]).toMatchObject({ scaricate: 3, nonOttenibiliSenzaPartite: 2, conPartite: 1, checkpoint: 'aggiornato' });
    const cp = leggiFileFrequenze(fileCheckpoint(2, cartellaCp()), 2);
    expect(cp.entries[K1]![0]).toBe(100); // 404: resta la voce filtrata
    expect(cp.entries[K2]![0]).toBe(100); // 0 partite: idem
    expect(cp.entries[K3]![0]).toBe(300); // nuova
    expect(cp.entries[K4]![0]).toBe(100);
  });

  it('il token non finisce su disco', async () => {
    const f = server(() => ({ stato: 200, corpo: corpo(10, 0, 0) }));
    await scaricaPendenti({ client: f.client, elenco: { 2: [K1] }, livelli: [2], cartellaCheckpoint: cartellaCp() });
    const p = f.client.percorsoCache(urlExplorer(K1, 2));
    expect(readFileSync(p, 'utf8')).not.toContain('lip_');
  });
});
