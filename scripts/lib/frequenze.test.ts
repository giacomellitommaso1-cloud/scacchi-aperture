// @vitest-environment node
// Test della fonte delle frequenze: rete finta (fetch sostituito), cartelle temporanee, dati sintetici solo qui.
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { LevelStats } from '../../src/core/model';
import { ClientHttp } from './http';
import {
  ErroreLimite, ErroreRisposta, FonteExplorer, cacheValida, compatta, costruisciCheckpoint, leggiJson, costruisciFile, costruisciGrafoC1, espandi, fenDaChiave, figlioAmmesso, fonteLivello,
  leggiFileFrequenze, leggiOpzioniFrequenze, migraCacheVecchia, scriviFileFrequenze, statsDaRisposta, urlExplorer, visitaLivello,
} from './frequenze';
import type { FrequencySource } from './frequenze';
import { scriviSicuro } from './segreti';
import { applicaUci, positionKey } from '../../src/core/chess';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const K0 = positionKey(INIZIO);

let dir: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'freq-')); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

const mossa = (uci: string, w: number, d: number, b: number): { uci: string; white: number; draws: number; black: number } => ({ uci, white: w, draws: d, black: b });
const risposta = (w: number, d: number, b: number, moves: ReturnType<typeof mossa>[]): string => JSON.stringify({ white: w, draws: d, black: b, moves });
const stat = (moves: [string, number][], extra = 0): LevelStats => {
  const ms = moves.map(([uci, g]) => ({ uci, games: g, white: g, draws: 0, black: 0 }));
  const somma = ms.reduce((a, m) => a + m.games, 0);
  return { src: 'explorer-l2', games: somma + extra, white: somma + extra, draws: 0, black: 0, moves: ms, otherGames: extra };
};

describe('indirizzi', () => {
  it('stessa chiave, stesso indirizzo; parametri di params.ts; livello 2 = fasce 1000 e 1200', () => {
    const u = new URL(urlExplorer(K0, 2));
    expect(urlExplorer(K0, 2)).toBe(urlExplorer(K0, 2));
    expect(u.origin + u.pathname).toBe('https://explorer.lichess.ovh/lichess');
    expect(u.searchParams.get('fen')).toBe(fenDaChiave(K0));
    expect(u.searchParams.get('ratings')).toBe('1000,1200');
    expect(u.searchParams.get('speeds')).toBe('rapid,classical');
    expect(u.searchParams.get('since')).toBe('2025-12');
    expect(u.searchParams.get('until')).toBe('2026-11');
    expect(u.searchParams.get('moves')).toBe('20');
    expect(u.searchParams.get('topGames')).toBe('0');
    expect(u.searchParams.get('recentGames')).toBe('0');
    expect(new URL(urlExplorer(K0, 5)).searchParams.get('ratings')).toBe('2200,2500');
    expect(urlExplorer(K0, 5)).not.toContain('Bearer');
  });
});

describe('statsDaRisposta', () => {
  it('conteggi, somma delle mosse e otherGames', () => {
    const s = statsDaRisposta(risposta(60, 10, 30, [mossa('e2e4', 30, 5, 15), mossa('d2d4', 20, 3, 10)]), INIZIO, 'explorer-l2');
    expect(s).toMatchObject({ src: 'explorer-l2', games: 100, white: 60, draws: 10, black: 30, otherGames: 100 - 50 - 33 });
    expect(s.moves.map((m) => [m.uci, m.games])).toEqual([['e2e4', 50], ['d2d4', 33]]);
  });
  it('mossa illegale, mossa ripetuta, somma sopra il totale, numeri sbagliati: errore', () => {
    expect(() => statsDaRisposta(risposta(10, 0, 0, [mossa('e2e5', 1, 0, 0)]), INIZIO, 'x')).toThrow(/illegale/);
    expect(() => statsDaRisposta(risposta(10, 0, 0, [mossa('e2e4', 1, 0, 0), mossa('e2e4', 1, 0, 0)]), INIZIO, 'x')).toThrow(/ripetuta/);
    expect(() => statsDaRisposta(risposta(1, 0, 0, [mossa('e2e4', 2, 0, 0)]), INIZIO, 'x')).toThrow(/supera/);
    expect(() => statsDaRisposta('{"white":-1,"draws":0,"black":0,"moves":[]}', INIZIO, 'x')).toThrow(ErroreRisposta);
    expect(() => statsDaRisposta('no', INIZIO, 'x')).toThrow(/non JSON/);
  });
  it('arrocco "re sulla torre" diventa arrocco standard', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    const s = statsDaRisposta(risposta(5, 0, 0, [mossa('e1h1', 5, 0, 0)]), fen, 'x');
    expect(s.moves[0]!.uci).toBe('e1g1');
  });
  it('posizione senza partite: games 0, nessuna mossa', () => {
    expect(statsDaRisposta(risposta(0, 0, 0, []), INIZIO, 'x')).toMatchObject({ games: 0, moves: [], otherGames: 0 });
  });
});

describe('potatura per campione piccolo', () => {
  it('mossa elencata: conta le sue partite', () => {
    const p = stat([['e2e4', 100], ['d2d4', 19]]);
    expect(figlioAmmesso(p, 'e2e4')).toBe(true);
    expect(figlioAmmesso(p, 'd2d4')).toBe(false); // 19 < 20
    expect(figlioAmmesso(p, 'd2d4', 19)).toBe(true);
  });
  it('mossa non elencata: elenco non pieno = mai giocata; elenco pieno = conta la ventesima', () => {
    const poche = stat([['e2e4', 100]]);
    expect(figlioAmmesso(poche, 'g1f3')).toBe(false);
    const venti = (ultima: number): LevelStats => stat(Array.from({ length: 20 }, (_, i) => [`a${i}a${i}`, i === 19 ? ultima : 500 - i] as [string, number]));
    expect(figlioAmmesso(venti(25), 'g1f3')).toBe(true); // la ventesima ne ha 25 >= 20: la non elencata potrebbe averne 20
    expect(figlioAmmesso(venti(5), 'g1f3')).toBe(false);
  });
  it('padre senza dati: figlio non ammesso', () => {
    expect(figlioAmmesso(null, 'e2e4')).toBe(false);
  });
});

describe('grafo di C1', () => {
  const linee = [['e2e4'], ['e2e4', 'e7e5'], ['e2e4', 'e7e5', 'g1f3'], ['g1f3', 'e7e5', 'e2e4'], ['d2d4', 'd7d5']];
  const g = costruisciGrafoC1(linee, INIZIO);
  it('nodi distinti, trasposizioni unite, semimosse minime, figli in ordine', () => {
    // dopo 1.e4 e5 2.Nf3 e 1.Nf3 e5 2.e4 la posizione è la stessa
    expect(g.nodi.size).toBe(8); // iniziale, e4, e4 e5, e4 e5 Nf3 (= Nf3 e5 e4), Nf3, Nf3 e5, d4, d4 d5
    const dopoE4 = applicaUci(INIZIO, 'e2e4');
    expect(g.nodi.get(positionKey(dopoE4))!.ply).toBe(1);
    expect(g.nodi.get(g.radice)!.figli.map((f) => f.uci)).toEqual(['d2d4', 'e2e4', 'g1f3']);
    const comune = positionKey(applicaUci(applicaUci(applicaUci(INIZIO, 'e2e4'), 'e7e5'), 'g1f3'));
    expect(g.nodi.get(comune)!.ply).toBe(3);
  });
  it('mossa illegale in una linea: errore', () => {
    expect(() => costruisciGrafoC1([['e2e5']], INIZIO)).toThrow();
  });
});

/** Fonte finta: risposte da una tabella, conta le richieste. */
function fonteFinta(tabella: Record<string, LevelStats | null>): FrequencySource & { chiamate: string[] } {
  const chiamate: string[] = [];
  return {
    id: 'explorer', chiamate,
    stats: async (key) => { chiamate.push(key); return tabella[key] ?? null; },
    source: (l) => fonteLivello(l, '2026-12-18T00:00:00.000Z'),
  };
}

describe('visita di un livello', () => {
  const linee = [['e2e4', 'e7e5'], ['e2e4', 'c7c5'], ['d2d4', 'd7d5'], ['g1f3', 'd7d5']];
  const g = costruisciGrafoC1(linee, INIZIO);
  const k = (...u: string[]): string => positionKey(u.reduce((f, m) => applicaUci(f, m), INIZIO));
  const tabella: Record<string, LevelStats | null> = {
    [K0]: stat([['e2e4', 600], ['d2d4', 300], ['g1f3', 10]]),
    [k('e2e4')]: stat([['e7e5', 400], ['c7c5', 5]]),
    [k('d2d4')]: stat([['d7d5', 100]]),
    [k('e2e4', 'e7e5')]: stat([]),
  };
  it('con potatura: prima i padri, poi i figli; i figli con meno di 20 partite non si chiedono', async () => {
    const f = fonteFinta(tabella);
    const e = await visitaLivello(g, f, 2, { potatura: true });
    expect(f.chiamate).toEqual([K0, k('d2d4'), k('e2e4'), k('d2d4', 'd7d5'), k('e2e4', 'e7e5')]);
    expect(e).toMatchObject({ chieste: 5, nonChieste: g.nodi.size - 5, completo: true });
    expect(e.conDati).toBe(3); // iniziale, e4, d4 hanno partite; le due foglie (d4 d5 e e4 e5) no o vuote
  });
  it('senza potatura: tutte le posizioni raggiungibili, una volta sola', async () => {
    const f = fonteFinta(tabella);
    const e = await visitaLivello(g, f, 2, { potatura: false });
    expect(f.chiamate).toHaveLength(g.nodi.size);
    expect(new Set(f.chiamate).size).toBe(g.nodi.size);
    expect(e.nonChieste).toBe(0);
  });
  it('è ripetibile: stesso ordine di richieste', async () => {
    const a = fonteFinta(tabella), b = fonteFinta(tabella);
    await visitaLivello(g, a, 2, { potatura: true });
    await visitaLivello(g, b, 2, { potatura: true });
    expect(a.chiamate).toEqual(b.chiamate);
  });
  it('limite o interruzione: livello incompleto con il motivo', async () => {
    const f: FrequencySource = { id: 'explorer', source: (l) => fonteLivello(l, 'x'), stats: async (key) => { if (key !== K0) throw new ErroreLimite('limite', 1); return tabella[key]!; } };
    const e = await visitaLivello(g, f, 2, { potatura: true });
    expect(e).toMatchObject({ completo: false, motivoStop: 'limite', chieste: 1 });
  });
});

// ---- Fonte con client e rete finta -------------------------------------------------------------
function clienteFinto(risp: (url: string) => { stato: number; corpo: string }): { client: ClientHttp; richieste: string[] } {
  const richieste: string[] = [];
  const fetchFn = (async (url: string | URL) => {
    const u = String(url);
    richieste.push(u);
    const r = risp(u);
    return new Response(r.corpo, { status: r.stato });
  }) as typeof fetch;
  const client = new ClientHttp({ cartellaCache: join(dir, 'http'), fetchFn, token: () => 'lip_FINTO_T1', attendi: async () => undefined, pausaMs: 0 });
  return { client, richieste };
}
const rispostaIniziale = risposta(100, 20, 80, [mossa('e2e4', 60, 10, 40), mossa('d2d4', 30, 5, 30)]);

describe('FonteExplorer', () => {
  it('una richiesta in rete, poi memoria; nuova istanza: cache del disco, nessuna richiesta', async () => {
    const { client, richieste } = clienteFinto(() => ({ stato: 200, corpo: rispostaIniziale }));
    const f = new FonteExplorer({ client });
    const a = await f.stats(K0, INIZIO, 2);
    expect(a).toMatchObject({ src: 'explorer-l2', games: 200 });
    await f.stats(K0, INIZIO, 2);
    expect(richieste).toHaveLength(1);
    expect(f.contatori).toMatchObject({ rete: 1, cache: 0 });
    const f2 = new FonteExplorer({ client });
    expect(await f2.stats(K0, INIZIO, 2)).toEqual(a);
    expect(richieste).toHaveLength(1);
    expect(f2.contatori).toMatchObject({ rete: 0, cache: 1 });
    // la FEN deve corrispondere alla chiave
    await expect(f.stats(K0, 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1', 2)).rejects.toThrow(/non corrisponde/);
  });
  it('il token non finisce mai su disco', async () => {
    const { client } = clienteFinto(() => ({ stato: 200, corpo: rispostaIniziale }));
    await new FonteExplorer({ client }).stats(K0, INIZIO, 2);
    const tutti = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? tutti(join(d, e.name)) : [join(d, e.name)]));
    for (const p of tutti(dir)) expect(readFileSync(p, 'utf8')).not.toContain('lip_');
  });
  it('checkpoint: se manca in cache si usa senza richiesta; la cache ha la precedenza', async () => {
    const { client, richieste } = clienteFinto(() => ({ stato: 200, corpo: rispostaIniziale }));
    const cp = stat([['e2e4', 7]]);
    const f = new FonteExplorer({ client, checkpoint: { 2: new Map([[K0, cp]]) } });
    expect(await f.stats(K0, INIZIO, 2)).toEqual(cp);
    expect(richieste).toHaveLength(0);
    expect(f.contatori.checkpoint).toBe(1);
    // altro livello: il checkpoint del livello 2 non vale
    await f.stats(K0, INIZIO, 3);
    expect(richieste).toHaveLength(1);
    // ora la cache c'è anche per il livello 2? no: la risposta del livello 2 non è mai stata scaricata, quindi resta il checkpoint
    const g = new FonteExplorer({ client, checkpoint: { 3: new Map([[K0, cp]]) } });
    expect((await g.stats(K0, INIZIO, 3))!.games).toBe(200); // cache del disco, non il checkpoint
    expect(richieste).toHaveLength(1);
  });
  it('limite di richieste in rete e interruzione', async () => {
    const { client } = clienteFinto(() => ({ stato: 200, corpo: rispostaIniziale }));
    const f = new FonteExplorer({ client, limiteRete: 1 });
    await f.stats(K0, INIZIO, 2);
    await expect(f.stats(K0, INIZIO, 3)).rejects.toThrow(ErroreLimite);
    await expect(f.stats(K0, INIZIO, 2)).resolves.toBeTruthy(); // già in memoria: non conta
    let stop = false;
    const h = new FonteExplorer({ client, fermare: () => stop });
    stop = true;
    await expect(h.stats(K0, INIZIO, 4)).rejects.toMatchObject({ motivo: 'interrotto' });
  });
  it('--solo-cache: cache assente = null senza richieste, contato', async () => {
    const { client: c1 } = clienteFinto(() => ({ stato: 200, corpo: rispostaIniziale }));
    const solo = new ClientHttp({ cartellaCache: join(dir, 'http'), soloCache: true, fetchFn: (() => { throw new Error('rete vietata'); }) as unknown as typeof fetch, token: () => 'x' });
    const f = new FonteExplorer({ client: solo });
    expect(await f.stats(K0, INIZIO, 2)).toBeNull();
    expect(f.contatori.assenti).toBe(1);
    expect(c1).toBeTruthy();
  });
  it('404 = senza dati (null); risposta storta = errore', async () => {
    const { client } = clienteFinto((u) => (u.includes('ratings=1000') ? { stato: 404, corpo: '' } : { stato: 200, corpo: '{"x":1}' }));
    const f = new FonteExplorer({ client });
    expect(await f.stats(K0, INIZIO, 2)).toBeNull();
    await expect(f.stats(K0, INIZIO, 3)).rejects.toThrow(ErroreRisposta);
  });
  it('visteConDati è in ordine di chiave e source() ha i parametri', async () => {
    const { client } = clienteFinto((u) => ({ stato: 200, corpo: u.includes('4P3') ? risposta(10, 0, 0, [mossa('e7e5', 10, 0, 0)]) : rispostaIniziale }));
    const f = new FonteExplorer({ client });
    await f.stats(K0, INIZIO, 2);
    const k1 = positionKey(applicaUci(INIZIO, 'e2e4'));
    await f.stats(k1, applicaUci(INIZIO, 'e2e4'), 2);
    expect([...f.visteConDati(2).keys()]).toEqual([K0, k1].sort());
    expect(f.source(2).params).toMatchObject({ ratings: '1000,1200', speeds: 'rapid,classical', since: '2025-12', until: '2026-11', moves: 20 });
    expect(f.source(2).kind).toBe('lichess-explorer');
  });
});

describe('migrazione della cache vecchia', () => {
  it('copia le risposte con la FEN completa sotto l\'indirizzo attuale, una sola volta', async () => {
    const { client } = clienteFinto(() => ({ stato: 500, corpo: '' }));
    const host = join(dir, 'http', 'explorer.lichess.ovh');
    mkdirSync(host, { recursive: true });
    const fenVecchia = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1';
    const vecchio = urlExplorer(positionKey(fenVecchia), 2).replace(encodeURIComponent(fenDaChiave(positionKey(fenVecchia))).replace(/%20/g, '+'), encodeURIComponent(fenVecchia).replace(/%20/g, '+'));
    expect(vecchio).not.toBe(urlExplorer(positionKey(fenVecchia), 2));
    writeFileSync(join(host, 'vecchia.json'), JSON.stringify({ url: vecchio, stato: 200, corpo: risposta(5, 0, 0, []), intestazioni: {}, scaricataIl: '2026-12-18T10:00:00.000Z' }));
    // altri parametri (fasce diverse da ogni livello): ignorata
    writeFileSync(join(host, 'altra.json'), JSON.stringify({ url: vecchio.replace('ratings=1000%2C1200', 'ratings=1000'), stato: 200, corpo: '{}', intestazioni: {}, scaricataIl: '2026-12-18T10:00:00.000Z' }));
    expect(migraCacheVecchia(client, host)).toBe(1);
    expect(migraCacheVecchia(client, host)).toBe(0);
    const f = new FonteExplorer({ client });
    expect(await f.stats(positionKey(fenVecchia), fenVecchia, 2)).toMatchObject({ games: 5 });
    expect(f.contatori.rete).toBe(0);
  });
});

describe('file di indice e checkpoint', () => {
  const dati = new Map<string, LevelStats>([
    ['b', stat([['e2e4', 30], ['d2d4', 20]], 5)],
    ['a', stat([['g1f3', 40]])],
  ]);
  it('compatta e espandi sono inversi', () => {
    const s = stat([['e2e4', 30], ['d2d4', 20]], 5);
    expect(espandi(compatta(s), 'explorer-l2')).toEqual(s);
  });
  it('stessi dati, stessi byte; si rilegge; chiavi in ordine', () => {
    const f = fonteLivello(2, '2026-12-18T10:00:00.000Z');
    const p1 = join(dir, 'a', 'l2.json.gz'), p2 = join(dir, 'b', 'l2.json.gz');
    const r1 = scriviFileFrequenze(p1, costruisciFile(2, f, dati, true));
    const r2 = scriviFileFrequenze(p2, costruisciFile(2, f, new Map([...dati].reverse()), true));
    expect(r1).toEqual(r2);
    expect(readFileSync(p1).equals(readFileSync(p2))).toBe(true);
    const letto = leggiFileFrequenze(p1, 2);
    expect(Object.keys(letto.entries)).toEqual(['a', 'b']);
    expect(letto).toMatchObject({ completo: true, posizioni: 2, livello: 2, src: 'explorer-l2' });
    expect(espandi(letto.entries['b']!, letto.src)).toEqual(dati.get('b'));
  });
  it('livello o parametri diversi: rifiutato', () => {
    const p = join(dir, 'l2.json.gz');
    scriviFileFrequenze(p, costruisciFile(2, fonteLivello(2, '2026-12-18T10:00:00.000Z'), dati, true));
    expect(() => leggiFileFrequenze(p, 3)).toThrow(/livello/);
    const altro = fonteLivello(2, '2026-12-18T10:00:00.000Z');
    (altro.params as Record<string, unknown>)['since'] = '2024-01';
    const q = join(dir, 'altro.json.gz');
    scriviFileFrequenze(q, costruisciFile(2, altro, dati, true));
    expect(() => leggiFileFrequenze(q, 2)).toThrow(/parametri della fonte/);
  });
  it('un file non gzip è illeggibile', () => {
    const p = join(dir, 'x.json.gz');
    writeFileSync(p, 'non gzip');
    expect(() => leggiFileFrequenze(p, 2)).toThrow(/illeggibile/);
  });
});

describe('ripartenza e file rovinati', () => {
  const linee = [['e2e4', 'e7e5'], ['d2d4']];
  it('ripartenza da un checkpoint parziale: niente doppioni, nessuna posizione persa, solo le mancanti in rete', async () => {
    const grafo = costruisciGrafoC1(linee, INIZIO);
    // prima corsa: limite di 2 richieste, livello incompleto, checkpoint parziale
    const a = clienteFinto((u) => ({ stato: 200, corpo: u.includes('rnbqkbnr%2Fpppppppp%2F8%2F8%2F8%2F8%2FPPPPPPPP') ? rispostaIniziale : risposta(7, 0, 0, []) }));
    const f1 = new FonteExplorer({ client: a.client, limiteRete: 2 });
    const e1 = await visitaLivello(grafo, f1, 2, { potatura: false });
    expect(e1).toMatchObject({ completo: false, motivoStop: 'limite' });
    const p = join(dir, 'cp', 'frequenze-l2.json.gz');
    scriviFileFrequenze(p, costruisciCheckpoint(2, f1, undefined, false));
    const letto = leggiFileFrequenze(p, 2);
    expect(letto).toMatchObject({ completo: false, posizioni: 2 });
    // seconda corsa: cache del disco nuova (persa), parte dal checkpoint
    const b = new ClientHttp({
      cartellaCache: join(dir, 'http2'), token: () => 'lip_FINTO_T1', attendi: async () => undefined, pausaMs: 0,
      fetchFn: (async (url: string | URL) => { b2.push(String(url)); return new Response(String(url).includes('rnbqkbnr%2Fpppppppp%2F8%2F8%2F8%2F8%2FPPPPPPPP') ? rispostaIniziale : risposta(7, 0, 0, []), { status: 200 }); }) as typeof fetch,
    });
    const b2: string[] = [];
    const cp = new Map(Object.entries(letto.entries).map(([k, v]) => [k, espandi(v, letto.src)]));
    const f2 = new FonteExplorer({ client: b, checkpoint: { 2: cp }, dataCheckpoint: { 2: letto.fonte.retrievedAt } });
    const e2 = await visitaLivello(grafo, f2, 2, { potatura: false });
    expect(e2.completo).toBe(true);
    expect(b2).toHaveLength(grafo.nodi.size - 2); // solo le posizioni che mancavano
    expect(f2.contatori).toMatchObject({ checkpoint: 2, rete: grafo.nodi.size - 2 });
    const finale = costruisciCheckpoint(2, f2, cp, true);
    expect(finale.posizioni).toBe(grafo.nodi.size);
    expect(Object.keys(finale.entries)).toEqual([...grafo.nodi.keys()].sort());
    for (const k of Object.keys(letto.entries)) expect(finale.entries[k]).toEqual(letto.entries[k]); // le vecchie restano uguali
    expect(finale.fonte.retrievedAt).toBe(letto.fonte.retrievedAt <= f2.source(2).retrievedAt ? letto.fonte.retrievedAt : f2.source(2).retrievedAt);
  });
  it('cache rovinata: conta come assente, limite e interruzione valgono', async () => {
    const { client, richieste } = clienteFinto(() => ({ stato: 200, corpo: rispostaIniziale }));
    const url = urlExplorer(K0, 2);
    mkdirSync(join(client.percorsoCache(url), '..'), { recursive: true });
    writeFileSync(client.percorsoCache(url), '{rotto');
    expect(cacheValida(client, url)).toBe(false);
    const f = new FonteExplorer({ client, limiteRete: 0 });
    await expect(f.stats(K0, INIZIO, 2)).rejects.toThrow(ErroreLimite);
    expect(richieste).toHaveLength(0);
    const g = new FonteExplorer({ client, fermare: () => true });
    await expect(g.stats(K0, INIZIO, 2)).rejects.toMatchObject({ motivo: 'interrotto' });
    expect(richieste).toHaveLength(0);
    await new FonteExplorer({ client }).stats(K0, INIZIO, 2);
    expect(cacheValida(client, url)).toBe(true);
  });
  it('JSON di lavoro rovinato: messaggio chiaro', () => {
    const p = join(dir, 'statistiche.json');
    writeFileSync(p, '{rotto');
    expect(() => leggiJson(p)).toThrow(/rovinato: cancellalo e rilancia/);
    writeFileSync(p, '{"a":1}');
    expect(leggiJson(p)).toEqual({ a: 1 });
  });
});

describe('scriviSicuro con file binari', () => {
  it('richiede il testo da controllare e rifiuta un token nel testo', () => {
    const p = join(dir, 'b.gz');
    expect(() => scriviSicuro(p, Buffer.from('abc'))).toThrow(/controllo/);
    expect(() => scriviSicuro(p, Buffer.from('abc'), { controllo: 'ecco lip_FINTO_T2' })).toThrow(/token/);
    scriviSicuro(p, Buffer.from('abc'), { controllo: 'testo pulito' });
    expect(readFileSync(p, 'utf8')).toBe('abc');
  });
});

describe('opzioni della riga di comando', () => {
  it('predefiniti, livelli sempre nell\'ordine 2,3,1,4,5, errori chiari', () => {
    expect(leggiOpzioniFrequenze([])).toEqual({ soloCache: false, potatura: true, livelli: [2, 3, 1, 4, 5], limite: undefined, pausaMs: undefined });
    expect(leggiOpzioniFrequenze(['--livelli=5,2', '--limite=30', '--senza-potatura', '--solo-cache', '--pausa=1500'])).toEqual({ soloCache: true, potatura: false, livelli: [2, 5], limite: 30, pausaMs: 1500 });
    expect(() => leggiOpzioniFrequenze(['--livelli=6'])).toThrow(/livelli/);
    expect(() => leggiOpzioniFrequenze(['--limite=0'])).toThrow(/intero positivo/);
    expect(() => leggiOpzioniFrequenze(['--boh'])).toThrow(/sconosciuta/);
  });
});
