// @vitest-environment node
// Test del conteggio (V1-014): cache finta su disco temporaneo, dati sintetici solo qui.
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { positionKey, applicaUci } from '../../src/core/chess';
import type { LevelStats } from '../../src/core/model';
import { applicaMadre, costruisciConteggio, leggiGrezze, mosseSalvate, scriviConteggio } from './conteggio';
import { costruisciFile, costruisciGrafoC1, espandi, fenDaChiave, fonteLivello, scriviFileFrequenze, urlExplorer } from './frequenze';
import { ClientHttp } from './http';
import { scriviSicuro } from './segreti';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
let dir: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'cont-')); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

const fenDopo = (uci: string[]): string => uci.reduce((f, u) => applicaUci(f, u), INIZIO);
const chiave = (uci: string[]): string => positionKey(fenDopo(uci));
const client = (): ClientHttp => new ClientHttp({ cartellaCache: join(dir, 'http'), soloCache: true, token: () => 'x' });
/** Salva in cache la risposta di una posizione (partite totali = somma delle mosse + `extra`, tutte vinte dal bianco). */
function metti(uci: string[], mosse: [string, number][], extra = 0, quando = '2026-12-01T00:00:00.000Z'): void {
  const k = chiave(uci);
  const tot = mosse.reduce((a, [, g]) => a + g, 0) + extra;
  const corpo = JSON.stringify({ white: tot, draws: 0, black: 0, moves: mosse.map(([u, g]) => ({ uci: u, white: g, draws: 0, black: 0 })) });
  const url = urlExplorer(k, 2);
  scriviSicuro(new ClientHttp({ cartellaCache: join(dir, 'http'), token: () => 'x' }).percorsoCache(url), JSON.stringify({ url, stato: 200, corpo, intestazioni: {}, scaricataIl: quando }));
}
const LINEE = [['e2e4', 'e7e5', 'g1f3'], ['g1f3', 'e7e5', 'e2e4'], ['e2e4', 'c7c5'], ['d2d4', 'd7d5']];
function scenario(): void {
  metti([], [['e2e4', 500], ['g1f3', 30], ['d2d4', 10]], 4);
  metti(['e2e4'], [['e7e5', 400], ['c7c5', 100]]);
  // c7c5 non scaricata: mancante
  metti(['g1f3'], [['e7e5', 25]], 5);
  metti(['d2d4'], [['d7d5', 10]]);
  metti(['e2e4', 'e7e5'], [['g1f3', 300], ['b1c3', 6], ['f1c4', 3]], 91); // 3 partite < 5: non salvata; 6 e' < 1% di 400? 6*100>=400 si
  metti(['g1f3', 'e7e5'], [['e2e4', 20]], 5);
  metti(['e2e4', 'e7e5', 'g1f3'], [['b8c6', 200]], 100); // trasposizione: una sola chiave
}

describe('mosseSalvate', () => {
  it('tiene >=1% e >=5 partite e riporta il resto in otherGames', () => {
    const s: LevelStats = { src: 'explorer-l2', games: 1000, white: 1000, draws: 0, black: 0, otherGames: 0, moves: [['a', 900], ['b', 50], ['c', 9], ['d', 4], ['e', 1]].map(([u, g]) => ({ uci: u as string, games: g as number, white: g as number, draws: 0, black: 0 })) };
    const r = mosseSalvate(s);
    expect(r.moves.map((m) => m.uci)).toEqual(['a', 'b']); // c: 0,9% < 1%; d, e: meno di 5
    expect(r.otherGames).toBe(50);
    expect(r.moves.reduce((a, m) => a + m.games, 0) + r.otherGames).toBe(r.games);
  });
});

const stat = (games: number, mosse: [string, number][], level = 2): LevelStats => ({
  src: `explorer-l${level}`, games, white: games, draws: 0, black: 0,
  moves: mosse.map(([uci, g]) => ({ uci, games: g, white: g, draws: 0, black: 0 })), otherGames: games - mosse.reduce((a, [, g]) => a + g, 0),
});

describe('mosseSalvate: mosse obbligate', () => {
  it('tiene sempre le mosse verso posizioni tenute, anche < 1% o oltre il limite, con i conteggi reali', () => {
    const s = stat(6000, [['e2e4', 5900], ['g1f3', 30]]); // g1f3: 0,5% < 1%
    expect(mosseSalvate(s).moves.map((m) => m.uci)).toEqual(['e2e4']);
    const r = mosseSalvate(s, new Set(['g1f3']));
    expect(r.moves.map((m) => [m.uci, m.games])).toEqual([['e2e4', 5900], ['g1f3', 30]]);
    expect(r.otherGames).toBe(70);
  });
});

describe('madre per livello', () => {
  const grafo = costruisciGrafoC1([['e2e4', 'e7e5']], INIZIO);
  const kE4 = chiave(['e2e4']), kE5 = chiave(['e2e4', 'e7e5']);
  it('una posizione tenuta solo grazie agli altri livelli viene scartata (la vecchia somma dei livelli falliva)', () => {
    const radice2 = stat(100, [['e2e4', 100]]);
    const e4_2 = stat(100, [['e7e5', 10]]), e4_3 = stat(100, [['e7e5', 30]], 3);
    const m = applicaMadre(grafo, {
      2: new Map([[chiave([]), radice2], [kE4, e4_2], [kE5, stat(10, [])]]),
      3: new Map([[chiave([]), stat(100, [['e2e4', 100]], 3)], [kE4, e4_3], [kE5, stat(30, [], 3)]]),
    });
    expect(m.tenute[2]!.has(kE5)).toBe(false); // 10 partite < 20 a livello 2, anche se 10 + 30 >= 20
    expect(m.scartate[2]).toEqual([kE5]);
    expect(m.tenute[3]!.has(kE5)).toBe(true); // 30 >= 20 al livello 3
  });
  it('risposta del padre con meno di 20 mosse: una mossa non elencata non ammette il figlio', () => {
    const g = costruisciGrafoC1([['e2e4'], ['d2d4']], INIZIO);
    const m = applicaMadre(g, { 2: new Map([[chiave([]), stat(500, [['e2e4', 400]])], [chiave(['e2e4']), stat(50, [])], [chiave(['d2d4']), stat(50, [])]]) });
    expect([...m.tenute[2]!.keys()].sort()).toEqual([chiave([]), chiave(['e2e4'])].sort());
    expect(m.scartate[2]).toEqual([chiave(['d2d4'])]);
  });
});

describe('conteggio: mosse verso posizioni tenute', () => {
  it('la mossa con >= 20 partite ma < 1% resta tra le salvate del padre', () => {
    const g = costruisciGrafoC1([['e2e4'], ['g1f3']], INIZIO);
    const radice = stat(6000, [['e2e4', 5900], ['g1f3', 30]]);
    const dati = new Map([[chiave([]), radice], [chiave(['e2e4']), stat(50, [])], [chiave(['g1f3']), stat(30, [])]]);
    const m = applicaMadre(g, { 2: dati });
    const grezze = { livello: 2 as const, dati, senzaPartite: [], risposte404: [], mancanti: [], daCache: 3, daCheckpoint: 0, fuoriGrafo: 0, scaricatoIl: '2026-12-01T00:00:00.000Z', checkpointCompleto: true };
    const c = costruisciConteggio(g, grezze, m.tenute[2]!, 0);
    const r = espandi(c.file.entries[chiave([])]!, 'explorer-l2');
    expect(r.moves.map((x) => [x.uci, x.games])).toEqual([['e2e4', 5900], ['g1f3', 30]]);
    expect(r.otherGames).toBe(70);
    expect(c.file.completo).toBe(true);
  });
});

describe('conteggio completo', () => {
  async function esegui(): Promise<{ c: ReturnType<typeof costruisciConteggio>; mancanti: string[]; scartate: string[] }> {
    const grafo = costruisciGrafoC1(LINEE, INIZIO);
    const g = await leggiGrezze(grafo, 2, client(), join(dir, 'ck'));
    const m = applicaMadre(grafo, { 2: g.dati });
    return { c: costruisciConteggio(grafo, g, m.tenute[2]!, m.scartate[2]!.length), mancanti: g.mancanti, scartate: m.scartate[2]! };
  }

  it('mancanti, madre, trasposizioni e somme coerenti', async () => {
    scenario();
    expect(costruisciGrafoC1(LINEE, INIZIO).nodi.size).toBe(9); // la trasposizione e4 e5 Nf3 / Nf3 e5 e4 e' un nodo solo
    const { c, mancanti, scartate } = await esegui();
    expect(mancanti.sort()).toEqual([chiave(['e2e4', 'c7c5']), chiave(['d2d4', 'd7d5'])].sort()); // mai "0 partite"
    expect(scartate).toEqual([chiave(['d2d4'])]); // mossa d4 con 10 partite < 20: madre insufficiente
    expect(c.numeri).toMatchObject({ nelGrafo: 9, conDati: 7, mancanti: 2, scartateMadre: 1, tenute: 6, partiteRadice: 544 });
    const voci = Object.entries(c.file.entries);
    expect(voci).toHaveLength(6);
    expect(c.file.entries[chiave(['e2e4', 'e7e5', 'g1f3'])]).toBeDefined();
    for (const [, v] of voci) {
      const s = espandi(v, 'explorer-l2');
      expect(s.moves.reduce((a, m) => a + m.games, 0) + s.otherGames).toBe(s.games); // somma mosse + altre = partite
    }
    const e5 = espandi(c.file.entries[chiave(['e2e4', 'e7e5'])]!, 'x');
    expect(e5.moves.map((m) => m.uci)).toEqual(['g1f3', 'b1c3']);
    expect(e5.otherGames).toBe(94);
    expect(c.file.completo).toBe(false); // ci sono posizioni mancanti
    expect(c.fonte.retrievedAt).toBe('2026-12-01T00:00:00.000Z');
    expect(fenDaChiave(chiave([]))).toContain(' 0 1');
  });

  it('rieseguendo si ottengono gli stessi conteggi e gli stessi byte', async () => {
    scenario();
    const a = await esegui(), b = await esegui();
    expect(a.c.numeri).toEqual(b.c.numeri);
    const pa = join(dir, 'a.json.gz'), pb = join(dir, 'b.json.gz');
    const ra = scriviConteggio(pa, a.c.file), rb = scriviConteggio(pb, b.c.file);
    expect(ra).toEqual(rb);
    expect(readFileSync(pa).equals(readFileSync(pb))).toBe(true);
  });

  it('una risposta con mossa illegale ferma tutto', async () => {
    metti([], [['e2e4', 50]]);
    const url = urlExplorer(chiave([]), 2);
    const p = new ClientHttp({ cartellaCache: join(dir, 'http'), token: () => 'x' }).percorsoCache(url);
    scriviSicuro(p, JSON.stringify({ url, stato: 200, corpo: JSON.stringify({ white: 5, draws: 0, black: 0, moves: [{ uci: 'e2e5', white: 5, draws: 0, black: 0 }] }), intestazioni: {}, scaricataIl: '2026-12-01T00:00:00.000Z' }));
    await expect(leggiGrezze(costruisciGrafoC1(LINEE, INIZIO), 2, client(), join(dir, 'ck'))).rejects.toThrow(/illegale/);
  });

  it('cache vuota: tutto mancante, nessuna voce', async () => {
    const grafo = costruisciGrafoC1(LINEE, INIZIO);
    const g = await leggiGrezze(grafo, 2, client(), join(dir, 'ck'));
    expect(g.dati.size).toBe(0);
    expect(g.mancanti).toHaveLength(9);
  });

  it('legge anche dal checkpoint quando la cache non c\'e\'', async () => {
    const s: LevelStats = { src: 'explorer-l2', games: 60, white: 60, draws: 0, black: 0, otherGames: 0, moves: [{ uci: 'e2e4', games: 60, white: 60, draws: 0, black: 0 }] };
    scriviFileFrequenze(join(dir, 'ck', 'frequenze-l2.json.gz'), costruisciFile(2, fonteLivello(2, '2026-12-02T00:00:00.000Z'), new Map([[chiave([]), s]]), false));
    const g = await leggiGrezze(costruisciGrafoC1(LINEE, INIZIO), 2, client(), join(dir, 'ck'));
    expect(g).toMatchObject({ daCheckpoint: 1, daCache: 0, scaricatoIl: '2026-12-02T00:00:00.000Z', checkpointCompleto: false });
    expect(g.dati.get(chiave([]))).toEqual(s);
  });

  it('404 = mancante (mai zero); solo 200 con 0 partite e\' zero vero', async () => {
    metti([], [['e2e4', 50]]);
    const url404 = urlExplorer(chiave(['e2e4']), 2);
    scriviSicuro(new ClientHttp({ cartellaCache: join(dir, 'http'), token: () => 'x' }).percorsoCache(url404), JSON.stringify({ url: url404, stato: 404, corpo: '', intestazioni: {}, scaricataIl: '2026-12-01T00:00:00.000Z' }));
    metti(['g1f3'], [], 0); // 200 con 0 partite
    const g = await leggiGrezze(costruisciGrafoC1(LINEE, INIZIO), 2, client(), join(dir, 'ck'));
    expect(g.risposte404).toEqual([chiave(['e2e4'])]);
    expect(g.senzaPartite).toEqual([chiave(['g1f3'])]);
    expect(g.mancanti).not.toContain(chiave(['e2e4']));
    expect(g.dati.has(chiave(['e2e4']))).toBe(false);
    const grafo = costruisciGrafoC1(LINEE, INIZIO);
    const m = applicaMadre(grafo, { 2: g.dati });
    expect(costruisciConteggio(grafo, g, m.tenute[2]!, 0).file.completo).toBe(false);
    expect(costruisciConteggio(grafo, g, m.tenute[2]!, 0).numeri).toMatchObject({ risposte404: 1, senzaPartite: 1 });
  });

  it('cache e checkpoint che non coincidono fermano tutto', async () => {
    metti([], [['e2e4', 60]]);
    const s = stat(70, [['e2e4', 70]]);
    scriviFileFrequenze(join(dir, 'ck', 'frequenze-l2.json.gz'), costruisciFile(2, fonteLivello(2, '2026-12-02T00:00:00.000Z'), new Map([[chiave([]), s]]), false));
    await expect(leggiGrezze(costruisciGrafoC1(LINEE, INIZIO), 2, client(), join(dir, 'ck'))).rejects.toThrow(/non coincidono/);
  });

  it('risposta con meno di 20 mosse: tutte le mosse elencate sono quelle giocate', async () => {
    metti([], [['e2e4', 50], ['d2d4', 30]]);
    const g = await leggiGrezze(costruisciGrafoC1(LINEE, INIZIO), 2, client(), join(dir, 'ck'));
    expect(g.dati.get(chiave([]))!.moves).toHaveLength(2);
    expect(g.dati.get(chiave([]))!.otherGames).toBe(0);
  });
});
