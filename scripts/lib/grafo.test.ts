// @vitest-environment node
// Test dell'insieme delle posizioni (V1-017). Tutti i dati qui sono SINTETICI (costruiti a mano per provare il codice, mai usati come dati scacchistici veri).
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../src/core/chess';
import type { Evaluation, LevelStats, Opening } from '../../src/core/model';
import { costruisciGrafoC1 } from './frequenze';
import { scriviFileValutazioni, valutazioniVuote } from './valutazioni';
import {
  aggiungiAllInsieme, applicaTetto, calcolaC3, chiaviCandidate, costruisciFileGrafo, identitaChiave, leggiValutazioniNote, nomiPerPosizione, partiteMossa, popolaritaLinea, quotaC4, scegliChiavi, sommaQuote,
} from './grafo';
import type { Insieme, MiaPosizione, VoceC4 } from './grafo';
import { buildTree } from '../../src/core/repertoire';
import type { BuildTreeResult, TreeDataProvider } from '../../src/core/repertoire';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const fenDopo = (uci: string[]): string => uci.reduce((f, u) => applicaUci(f, u), INIZIO);
const chiave = (uci: string[]): string => positionKey(fenDopo(uci));
const stat = (games: number, mosse: [string, number][]): LevelStats => ({
  src: 'explorer-l2', games, white: games, draws: 0, black: 0,
  moves: mosse.map(([uci, g]) => ({ uci, games: g, white: g, draws: 0, black: 0 })), otherGames: games - mosse.reduce((a, [, g]) => a + g, 0),
});
const richiesta = (e: BuildTreeResult, k: string): number | undefined => e.pendenti.valutazioni.find(([x]) => x === k)?.[1];
const ev = (cp: number[], mosse: string[], depth = 20): Evaluation => ({ src: 'sintetico', depth, multipv: cp.length, pvs: cp.map((c, i) => ({ moves: [mosse[i]!], cp: c })) });

describe('albero con dati sintetici', () => {
  const statsMap = new Map<string, LevelStats>([
    [chiave(['e2e4']), stat(1000, [['e7e5', 600], ['c7c5', 300], ['e7e6', 60], ['a7a6', 15]])],
    [chiave(['e2e4', 'e7e5']), stat(500, [['g1f3', 300], ['b1c3', 100], ['f1c4', 50], ['d2d3', 30], ['h2h3', 5]])],
  ]);
  const evalMap = new Map<string, Evaluation>([
    [chiave([]), ev([30, 25, 20], ['e2e4', 'd2d4', 'g1f3'])],
    [chiave(['e2e4']), ev([20], ['e7e5'])],
    [chiave(['e2e4', 'e7e5']), ev([25, 20, 15], ['g1f3', 'b1c3', 'f1c4'])],
    [chiave(['e2e4', 'c7c5']), ev([40], ['g1f3'])], // dopo c7c5: solo una linea, non basta dove muovo io
  ]);
  const dati: TreeDataProvider = { stats: async (k) => statsMap.get(k) ?? null, valutazione: (k) => evalMap.get(k), nomi: () => [] };

  it('costruisce i nodi, sceglie la mia mossa e raccoglie C4 (tutte le mosse frequenti diverse dalla mia)', async () => {
    const e = await buildTree({ color: 'w', level: 2 }, dati);
    const chiavi = e.nodes.map((n) => n.key);
    expect(chiavi).toContain(chiave(['e2e4', 'e7e5']));
    expect(chiavi).toContain(chiave(['e2e4', 'c7c5']));
    expect(chiavi).not.toContain(chiave(['e2e4', 'e7e6'])); // 6% < 7%: rara
    expect(e.nodes[0]!.my?.uci).toBe('e2e4');
    const p2 = e.nodes.find((n) => n.key === chiave(['e2e4', 'e7e5']))!;
    expect(p2.my?.uci).toBe('g1f3');
    // C4 in P2: b1c3 (20%), f1c4 (10%), d2d3 (6%); non h2h3 (5 partite < 10) e non la mia g1f3
    expect(e.c4.filter((v) => v.padre === p2.key).map((v) => v.w).sort()).toEqual(['b1c3', 'd2d3', 'f1c4']);
    const v = e.c4.find((x) => x.w === 'f1c4')!;
    expect(v.key).toBe(chiave(['e2e4', 'e7e5', 'f1c4']));
    expect(v.games).toBe(50);
    expect(v.reach).toBeCloseTo(0.6, 12); // 600/1000 dopo 1.e4 e5
    expect(v.freq).toBeCloseTo(0.1, 12); // 50/500
    expect(e.mie.find((m) => m.padre === p2.key)).toEqual({ padre: p2.key, mia: 'g1f3', partitePadre: 500, partiteMia: 300 });
    // P dopo c7c5: valutazione con una sola linea e nessuna statistica: nessuna mossa inventata, richiesta di 3 linee
    const pc = e.nodes.find((n) => n.key === chiave(['e2e4', 'c7c5']))!;
    expect(pc.my).toBeUndefined();
    expect(pc.leaf).toBe('analisi-non-disponibile');
    expect(richiesta(e, pc.key)).toBe(3);
    expect(e.mieSenzaMossa).toBeGreaterThanOrEqual(1);
    expect(e.appoggio.has(chiave(['e2e4', 'e7e6']))).toBe(true); // sulla linea principale si valutano tutte le mosse con campione sufficiente
    expect(e.appoggio.has(chiave(['e2e4', 'a7a6']))).toBe(false); // 15 partite: campione piccolo
  });

  it('senza valutazioni l\'albero si ferma alla radice e chiede la valutazione', async () => {
    const vuoti: TreeDataProvider = { ...dati, valutazione: () => undefined };
    const e = await buildTree({ color: 'w', level: 2 }, vuoti);
    expect(e.nodes).toHaveLength(1);
    expect(e.nodes[0]!.leaf).toBe('analisi-non-disponibile');
    expect(richiesta(e, chiave([]))).toBe(3);
    expect(e.c4).toEqual([]);
  });

  it('una valutazione troppo poco profonda non conta', async () => {
    const poco: TreeDataProvider = { ...dati, valutazione: (k) => (k === chiave([]) ? ev([30, 25, 20], ['e2e4', 'd2d4', 'g1f3'], 12) : undefined) };
    const e = await buildTree({ color: 'w', level: 2 }, poco);
    expect(e.nodes).toHaveLength(1);
    expect(e.nodes[0]!.my).toBeUndefined();
  });

  it('nessuna voce C4 (e nessuna mia posizione registrata) dove manca la valutazione della mia posizione', async () => {
    const senzaP2: TreeDataProvider = { ...dati, valutazione: (k) => (k === chiave(['e2e4', 'e7e5']) ? undefined : evalMap.get(k)) };
    const e = await buildTree({ color: 'w', level: 2 }, senzaP2);
    const p2 = chiave(['e2e4', 'e7e5']);
    expect(e.c4.filter((v) => v.padre === p2)).toEqual([]);
    expect(e.mie.filter((m) => m.padre === p2)).toEqual([]);
    expect(richiesta(e, p2)).toBe(3);
  });

  it('Nero per prima mossa: la radice ammette solo quella mossa', async () => {
    const stRadice = new Map(statsMap);
    stRadice.set(chiave([]), stat(2000, [['e2e4', 1000], ['d2d4', 900]]));
    const ds: TreeDataProvider = {
      stats: async (k) => stRadice.get(k) ?? null,
      valutazione: (k) => (k === chiave(['d2d4']) ? ev([10, 5, 0], ['d7d5', 'g8f6', 'e7e6']) : evalMap.get(k) ?? (k === chiave([]) ? ev([20], ['e2e4']) : undefined)),
      nomi: () => [],
    };
    const e = await buildTree({ color: 'b', level: 2, firstMove: 'd2d4' }, ds);
    expect(e.nodes[0]!.via).toBeUndefined();
    expect(e.nodes.filter((n) => n.ply === 1).map((n) => n.via)).toEqual(['d2d4']);
    expect(e.nodes.some((n) => n.key === chiave(['e2e4']))).toBe(false);
  });

  it('è ripetibile: stessi dati, stesso risultato', async () => {
    const a = await buildTree({ color: 'w', level: 2 }, dati);
    const b = await buildTree({ color: 'w', level: 2 }, dati);
    expect(JSON.stringify(a.nodes)).toBe(JSON.stringify(b.nodes));
    expect(JSON.stringify(a.c4)).toBe(JSON.stringify(b.c4));
  });
});

describe('C3', () => {
  it('prende i figli di C1 con mossa >= 10% e >= 50 partite, non già in C1', () => {
    const grafo = costruisciGrafoC1([['e2e4', 'e7e5']], INIZIO);
    const t = new Map([[grafo.radice, stat(600, [['e2e4', 480], ['d2d4', 60], ['g1f3', 40], ['c2c4', 20]])]]);
    const c3 = calcolaC3(grafo, { 2: t });
    expect([...c3.keys()]).toEqual([chiave(['d2d4'])]); // e2e4 è in C1; g1f3 è 6,7%; c2c4 ha 20 partite
    expect(c3.get(chiave(['d2d4']))!.peso).toBe(60);
  });
});

describe('tetto e quota', () => {
  const mk = (): Insieme => {
    const ins: Insieme = new Map();
    for (const k of ['a', 'b']) aggiungiAllInsieme(ins, k, k, 'C1', 3);
    aggiungiAllInsieme(ins, 'c', 'c', 'C2', 1);
    aggiungiAllInsieme(ins, 'a', 'a', 'C3', 3, 5); // già in C1: non si toglie
    for (const [k, p] of [['d', 9], ['e', 1], ['f', 5]] as const) aggiungiAllInsieme(ins, k, k, 'C3', 3, p);
    for (const [k, p] of [['g', 0.5], ['h', 0.1], ['i', 0.3]] as const) aggiungiAllInsieme(ins, k, k, 'C4', 1, p);
    return ins;
  };
  it('sotto il tetto non cambia nulla', () => {
    const ins = mk();
    expect(applicaTetto(ins, 100)).toEqual([]);
    expect(ins.size).toBe(9);
  });
  it('prima toglie C3 (peso più basso), poi C4 (peso più basso)', () => {
    const ins = mk();
    expect(applicaTetto(ins, 8)).toEqual([{ passo: 'C3', rimosse: 1 }]);
    expect([...ins.keys()]).not.toContain('e');
    const ins2 = mk();
    const r = applicaTetto(ins2, 4); // 9 -> via d,e,f (3) -> 6 -> via h,i (2) -> 4
    expect(r).toEqual([{ passo: 'C3', rimosse: 3 }, { passo: 'C4', rimosse: 2 }]);
    expect([...ins2.keys()].sort()).toEqual(['a', 'b', 'c', 'g']);
  });
  it('se non basta toglie C3 e C4, errore (mai riduzione silenziosa delle chiavi)', () => {
    expect(() => applicaTetto(mk(), 2)).toThrow(/Tetto/);
  });
  it('applicaTetto con parità di peso: si tolgono prima le chiavi in ordine alfabetico', () => {
    const ins: Insieme = new Map();
    aggiungiAllInsieme(ins, 'a', 'a', 'C1', 3);
    for (const k of ['z', 'm', 'b']) aggiungiAllInsieme(ins, k, k, 'C3', 3, 7);
    for (const k of ['y', 'c', 'x']) aggiungiAllInsieme(ins, k, k, 'C4', 1, 0.2);
    expect(applicaTetto(ins, 3)).toEqual([{ passo: 'C3', rimosse: 3 }, { passo: 'C4', rimosse: 1 }]);
    expect([...ins.keys()].sort()).toEqual(['a', 'x', 'y']); // 'c' tolto per primo tra i C4 a pari peso
    const ins2: Insieme = new Map();
    aggiungiAllInsieme(ins2, 'a', 'a', 'C1', 3);
    for (const k of ['z', 'm', 'b']) aggiungiAllInsieme(ins2, k, k, 'C3', 3, 7);
    applicaTetto(ins2, 3);
    expect([...ins2.keys()].sort()).toEqual(['a', 'm', 'z']); // 'b' tolto per primo
  });
  const v = (padre: string, mia: string, w: string, games: number): VoceC4 => ({ padre, mia, w, key: `${padre}+${w}`, fen: '', reach: 1, freq: 0, games });
  const mp = (padre: string, mia: string, partitePadre: number | null, partiteMia: number | null): MiaPosizione => ({ padre, mia, partitePadre, partiteMia });
  it('quota delle partite coperte (SPEC 3.10): duplicati contati una volta', () => {
    const voci = [v('P', 'm', 'x', 150), v('P', 'm', 'y', 50), v('P', 'm', 'x', 150)];
    const mie = [mp('P', 'm', 1000, 700), mp('P', 'm', 1000, 700)];
    expect(quotaC4(voci, mie, new Set(['P+x', 'P+y']))).toEqual({ partiteAltreMosse: 300, partiteCoperte: 200, quota: 200 / 300, posizioniConDati: 1, posizioniSenzaDato: 0 });
    expect(quotaC4(voci, mie, new Set(['P+x'])).quota).toBe(0.5);
  });
  it('quota: una P senza mosse sopra soglia entra nel denominatore', () => {
    const voci = [v('P', 'm', 'x', 150)];
    const mie = [mp('P', 'm', 1000, 700), mp('Q', 'n', 400, 390)]; // Q: 10 partite di altre mosse, nessuna sopra soglia
    const q = quotaC4(voci, mie, new Set(['P+x']));
    expect(q.partiteAltreMosse).toBe(310);
    expect(q.quota).toBe(150 / 310);
  });
  it('quota: P con partite non note restano fuori da numeratore e denominatore e sono contate', () => {
    const voci = [v('P', 'm', 'x', 150), v('R', 'k', 'y', 80)];
    const mie = [mp('P', 'm', 1000, 700), mp('R', 'k', 500, null), mp('S', 'j', null, null)];
    const q = quotaC4(voci, mie, new Set(['P+x', 'R+y']));
    expect(q).toEqual({ partiteAltreMosse: 300, partiteCoperte: 150, quota: 0.5, posizioniConDati: 1, posizioniSenzaDato: 2 });
  });
  it('quota: una P conta una volta anche se due alberi vi scelgono mosse diverse (V1-066)', () => {
    // P: 1000 partite; albero A gioca m (700), albero B gioca n (200); fascia: x 60, y 40
    const voci = [v('P', 'm', 'n', 200), v('P', 'm', 'x', 60), v('P', 'n', 'm', 700), v('P', 'n', 'x', 60), v('P', 'n', 'y', 40)];
    const mie = [mp('P', 'm', 1000, 700), mp('P', 'n', 1000, 200)];
    const q = quotaC4(voci, mie, new Set(['P+m', 'P+n', 'P+x', 'P+y']));
    expect(q.partiteAltreMosse).toBe(100); // 1000 - 700 - 200, una sola volta
    expect(q.partiteCoperte).toBe(100); // x 60 + y 40; n e m sono mie mosse: non sono confutazioni
    expect(q.quota).toBe(1);
    expect(q.posizioniConDati).toBe(1);
    // se una delle mie mosse ha partite non note, la P resta fuori
    expect(quotaC4(voci, [mp('P', 'm', 1000, 700), mp('P', 'n', 1000, null)], new Set(['P+x'])).posizioniSenzaDato).toBe(1);
  });
  it('quota con più livelli sulla stessa P: si sommano numeratori e denominatori dei livelli', () => {
    const l1 = quotaC4([v('P', 'm', 'x', 100)], [mp('P', 'm', 1000, 800)], new Set(['P+x'])); // 100 / 200
    const l2 = quotaC4([v('P', 'm', 'x', 30), v('P', 'm', 'y', 20)], [mp('P', 'm', 400, 300)], new Set(['P+x'])); // 30 / 100
    const t = sommaQuote([l1, l2]);
    expect(t.partiteAltreMosse).toBe(300);
    expect(t.partiteCoperte).toBe(130);
    expect(t.quota).toBe(130 / 300);
    expect(t.posizioniConDati).toBe(2);
  });
  it('partiteMossa: elencata, otherGames 0, elenco grezzo completo, checkpoint filtrato = non nota', () => {
    const base = stat(100, [['e2e4', 60], ['d2d4', 30]]); // otherGames 10
    expect(partiteMossa(base, 'e2e4', false)).toBe(60);
    expect(partiteMossa(base, 'c2c4', false)).toBe(0); // grezza, 2 mosse < 20: elenco completo
    expect(partiteMossa(base, 'c2c4', true)).toBeUndefined(); // checkpoint filtrato
    expect(partiteMossa({ ...base, otherGames: 0 }, 'c2c4', true)).toBe(0);
    const venti = { ...base, moves: Array.from({ length: 20 }, (_, i) => ({ uci: `u${i}`, games: 1, white: 1, draws: 0, black: 0 })), otherGames: 5 };
    expect(partiteMossa(venti, 'c2c4', false)).toBeUndefined();
  });
  it('file di uscita: stessi dati in ordine diverso, stessi byte', () => {
    const a: Insieme = new Map();
    aggiungiAllInsieme(a, 'k1', 'f1', 'C1', 3);
    aggiungiAllInsieme(a, 'k2', 'f2', 'C4', 1, 0.123456789123);
    aggiungiAllInsieme(a, 'k2', 'f2', 'C2', 1);
    const b: Insieme = new Map();
    aggiungiAllInsieme(b, 'k2', 'f2', 'C2', 1);
    aggiungiAllInsieme(b, 'k2', 'f2', 'C4', 1, 0.123456789123);
    aggiungiAllInsieme(b, 'k1', 'f1', 'C1', 3);
    const par = { tetto: 10 };
    const fa = costruisciFileGrafo(a, par, { 2: ['x', 'y'], 1: [] }, new Map([['k1', 3], ['k2', 1], ['fuori', 1]]));
    const fb = costruisciFileGrafo(b, par, { 1: [], 2: ['x', 'y'] }, new Map([['k2', 1], ['fuori', 1], ['k1', 3]]));
    expect(fa.posizioni.buf.equals(fb.posizioni.buf)).toBe(true);
    expect(fa.pendenti.buf.equals(fb.pendenti.buf)).toBe(true);
    expect(fa.pendValutazioni).toEqual([['k1', 3], ['k2', 1]]); // 'fuori' non è nell'insieme
  });
});

describe('chiavi candidate', () => {
  const op = (name: string, family: string, uci: string[]): Opening => ({ id: name, eco: 'A00', name, family, uci, key: chiave(uci), firstMove: uci[0]!, src: 'chess-openings' });
  const aperture = [
    op('Sicilian Defense', 'Sicilian Defense', ['e2e4', 'c7c5']),
    op('Sicilian Defense: Alapin Variation, Smith-Morra', 'Sicilian Defense', ['e2e4', 'c7c5', 'c2c3', 'd7d5']),
    op('Italian Game', 'Italian Game', ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4']),
  ];
  it('famiglie e varianti di primo livello con la linea più corta e il colore dell\'ultima mossa', () => {
    const c = chiaviCandidate(aperture);
    expect(c.map((x) => [x.nome, x.color, x.linea.length])).toEqual([
      ['Italian Game', 'w', 5], ['Sicilian Defense', 'b', 2], ['Sicilian Defense: Alapin Variation', 'b', 4],
    ]);
  });
  it('popolarità = prodotto delle frequenze delle mie mosse; dato mancante = non disponibile', async () => {
    const [italiana] = chiaviCandidate(aperture).filter((x) => x.nome === 'Italian Game');
    const m = new Map<string, LevelStats>([
      [chiave([]), stat(1000, [['e2e4', 500]])],
      [chiave(['e2e4', 'e7e5']), stat(400, [['g1f3', 200]])],
      [chiave(['e2e4', 'e7e5', 'g1f3', 'b8c6']), stat(100, [['f1c4', 50]])],
    ]);
    const st = async (k: string): Promise<LevelStats | null> => m.get(k) ?? null;
    expect(await popolaritaLinea(italiana!, INIZIO, st)).toBeCloseTo(0.5 * 0.5 * 0.5, 12);
    m.delete(chiave(['e2e4', 'e7e5']));
    expect(await popolaritaLinea(italiana!, INIZIO, st)).toBeUndefined();
    // mossa non elencata: grezza (elenco completo) = 0; da checkpoint filtrato = non nota
    m.set(chiave(['e2e4', 'e7e5']), stat(400, [['g1f3', 200]]));
    m.set(chiave([]), stat(1000, [['d2d4', 500]]));
    expect(await popolaritaLinea(italiana!, INIZIO, st)).toBe(0);
    expect(await popolaritaLinea(italiana!, INIZIO, st, () => true)).toBeUndefined();
  });
  it('sceglie per colore e prima mossa >= 10%, al più 12 chiavi per popolarità decrescente', async () => {
    const m = new Map<string, LevelStats>([
      [chiave([]), stat(1000, [['e2e4', 600], ['d2d4', 350], ['g1f3', 50]])],
      [chiave(['e2e4', 'e7e5']), stat(400, [['g1f3', 200]])],
      [chiave(['e2e4', 'e7e5', 'g1f3', 'b8c6']), stat(100, [['f1c4', 50]])],
      [chiave(['e2e4']), stat(600, [['c7c5', 300]])],
    ]);
    const sc = await scegliChiavi(chiaviCandidate(aperture), 2, INIZIO, async (k) => m.get(k) ?? null);
    const nero = sc.find((s) => s.gruppo.color === 'b' && s.gruppo.primaMossa === 'e2e4')!;
    expect(nero.chiavi.map((c) => c.nome)).toEqual(['Sicilian Defense']); // la variante Alapin non ha i dati lungo la linea
    expect(nero.chiavi[0]!.popolarita).toBeCloseTo(0.5, 12);
    expect(nero.senzaDati).toBe(1);
    expect(nero.maiGiocate).toBe(0);
    expect(sc.find((s) => s.gruppo.color === 'w')!.chiavi.map((c) => c.nome)).toEqual(['Italian Game']);
  });
  // V1-073: identità delle mie mosse, nomi che descrivono una scelta mia.
  const ap2 = [
    op("King's Pawn Game", "King's Pawn Game", ['e2e4']),
    op("King's Pawn Game", "King's Pawn Game", ['e2e4', 'e7e5']),
    op('Four Knights Game', 'Four Knights Game', ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'b1c3', 'g8f6']),
    op("Bishop's Opening", "Bishop's Opening", ['e2e4', 'e7e5', 'f1c4']),
    op("Bishop's Opening: Berlin Defense", "Bishop's Opening", ['e2e4', 'e7e5', 'f1c4', 'g8f6']),
    op('Sicilian Defense', 'Sicilian Defense', ['e2e4', 'c7c5']),
    op('Sicilian Defense: Closed', 'Sicilian Defense', ['e2e4', 'c7c5', 'b1c3']),
    op('Italian Game', 'Italian Game', ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4']),
  ];
  it('un nome del Nero in più per la sola risposta; fuori i nomi di una scelta dell\'avversario', () => {
    const c = chiaviCandidate(ap2).map((x) => `${x.color} ${x.nome} ${x.linea.length}`);
    expect(c).toContain("b King's Pawn Game 2");
    expect(c).toContain("w King's Pawn Game 1");
    expect(c).not.toContain('w Sicilian Defense: Closed 3'); // la Siciliana la sceglie il Nero
    expect(c).not.toContain("b Bishop's Opening: Berlin Defense 4"); // l'Apertura d'alfiere la sceglie il Bianco
    expect(c).toContain('b Four Knights Game 6'); // la famiglia nasce da una mossa del Nero
    expect(c).toContain('w Italian Game 5');
  });
  it('identità: le mie prime mosse (Nero 1, Bianco 3), senza ordine', () => {
    expect(identitaChiave({ color: 'b', linea: ['e2e4', 'e7e5', 'g1f3', 'b8c6'] })).toBe('e7e5');
    expect(identitaChiave({ color: 'w', linea: ['d2d4', 'd7d5', 'c2c4'] })).toBe(identitaChiave({ color: 'w', linea: ['c2c4', 'd7d5', 'd2d4'] }));
    expect(identitaChiave({ color: 'w', linea: ['d2d4'] })).not.toBe(identitaChiave({ color: 'w', linea: ['d2d4', 'd7d5', 'c1f4'] }));
  });
  it('una sola chiave per identità, la più popolare: due aperture 1...e5 non sono due repertori', async () => {
    const m = new Map<string, LevelStats>([
      [chiave([]), stat(1000, [['e2e4', 600]])],
      [chiave(['e2e4']), stat(600, [['e7e5', 300], ['c7c5', 200]])],
      [chiave(['e2e4', 'e7e5', 'g1f3']), stat(100, [['b8c6', 60]])],
      [chiave(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'b1c3']), stat(100, [['g8f6', 50]])],
    ]);
    const sc = await scegliChiavi(chiaviCandidate(ap2), 2, INIZIO, async (k) => m.get(k) ?? null);
    expect(sc.find((s) => s.gruppo.color === 'b')!.chiavi.map((c) => [c.nome, c.linea.length])).toEqual([["King's Pawn Game", 2], ['Sicilian Defense', 2]]);
  });
  it('nomi per posizione', () => {
    expect(nomiPerPosizione(aperture).get(chiave(['e2e4', 'c7c5']))).toEqual(['Sicilian Defense']);
  });
});

describe('valutazioni note', () => {
  let dir: string;
  beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'graf-')); });
  afterEach(() => { rmSync(dir, { recursive: true, force: true }); });
  const fonte = { id: 'lichess-eval-archive', kind: 'lichess-eval-archive' as const, url: 'https://database.lichess.org/lichess_db_eval.jsonl.zst', retrievedAt: '2026-12-18T00:00:00Z', version: 'prova sintetica', license: 'CC0-1.0', params: {} };
  const evA = (cp: number, depth: number): Evaluation => ({ src: fonte.id, depth, multipv: 1, pvs: [{ moves: ['e2e4'], cp }] });
  const scrivi = (nome: string, evals: Record<string, Evaluation>): void => {
    const v = valutazioniVuote();
    v.fonti[fonte.id] = fonte;
    for (const [k, e] of Object.entries(evals)) v.evals.set(k, e);
    scriviFileValutazioni(join(dir, nome), v);
  };
  it('cartella e checkpoint assenti: nessuna valutazione; file con voce non valida o formato sconosciuto: errore', () => {
    expect(leggiValutazioniNote(join(dir, 'no'), join(dir, 'no.json.gz')).size).toBe(0);
    writeFileSync(join(dir, 'a.json'), JSON.stringify({ evals: { k: { src: 's', pvs: [] } } }));
    expect(() => leggiValutazioniNote(dir)).toThrow(/formato non riconosciuto/);
    rmSync(join(dir, 'a.json'));
    scrivi('b.json.gz', { k: evA(5, 17) }); // sotto la profondità minima: rifiutata alla lettura
    expect(() => leggiValutazioniNote(dir)).toThrow(/depth|non valida/);
  });
  it('fra cache e checkpoint tiene la migliore (a parità di linee e fonte, la più profonda)', () => {
    const K = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
    scrivi('a.json.gz', { [K]: evA(1, 18) });
    scrivi('b.json.gz', { [K]: evA(2, 25) });
    expect(leggiValutazioniNote(dir).get(K)!.depth).toBe(25);
    scrivi('ck.json.gz', { [K]: evA(3, 30) });
    expect(leggiValutazioniNote(dir, join(dir, 'ck.json.gz')).get(K)!.depth).toBe(30);
  });
});
