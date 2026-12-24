// DATI DI PROVA SINTETICI: i conteggi dei Maestri sono inventati solo per provare il calcolo (non sono dati scacchistici reali).
// Ogni valore atteso si ricava dalla definizione (soglie di PLANS) applicata ai numeri qui sotto.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../chess';
import { PARAMETRI_PIANI, calcolaFattiPiano } from './fatti';
import type { FornitoreMaestri, PosizioneMaestri } from './fatti';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const fenDopo = (uci: string[]): string => uci.reduce((f, u) => applicaUci(f, u), INIZIALE);
const chiave = (uci: string[]): string => positionKey(fenDopo(uci));
const pos = (games: number, mosse: [string, number][]): PosizioneMaestri => ({ games, moves: mosse.map(([uci, g]) => ({ uci, games: g })) });

// Linea spagnola chiusa: ogni passo ha almeno il 25% e 50 partite; il nodo a 12 semimosse ha reach >= 5%.
const RUY = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'b5a4', 'g8f6', 'e1g1', 'f8e7', 'f1e1', 'b7b5'];
const FIXTURE = (): Map<string, PosizioneMaestri> => new Map([
  [chiave([]), pos(100000, [['e2e4', 70000], ['d2d4', 25000], ['g1f3', 5000]])],
  [chiave(['e2e4']), pos(70000, [['e7e5', 35000], ['c7c5', 14000], ['d7d5', 14000]])],
  [chiave(['e2e4', 'd7d5']), pos(14000, [['e4d5', 10000], ['e4e5', 2000]])],
  [chiave(RUY.slice(0, 2)), pos(35000, [['g1f3', 30000], ['f1c4', 3000]])],
  [chiave(RUY.slice(0, 3)), pos(30000, [['b8c6', 24000]])],
  [chiave(RUY.slice(0, 4)), pos(24000, [['f1b5', 12000], ['f1c4', 8000]])],
  [chiave(RUY.slice(0, 5)), pos(12000, [['a7a6', 10000]])],
  [chiave(RUY.slice(0, 6)), pos(10000, [['b5a4', 9000]])],
  [chiave(RUY.slice(0, 7)), pos(9000, [['g8f6', 7000]])],
  [chiave(RUY.slice(0, 8)), pos(7000, [['e1g1', 6000]])],
  [chiave(RUY.slice(0, 9)), pos(6000, [['f8e7', 5500]])],
  [chiave(RUY.slice(0, 10)), pos(5500, [['f1e1', 5300]])],
  [chiave(RUY.slice(0, 11)), pos(5300, [['b7b5', 5200]])],
  [chiave(['d2d4']), pos(25000, [['d7d5', 15000]])],
  [chiave(['d2d4', 'd7d5']), pos(15000, [['c2c4', 9000], ['g1f3', 3000]])],
]);
/** Posizione non nel fixture = nessuna partita (dato noto, vuoto). */
const daMappa = (m: Map<string, PosizioneMaestri>): FornitoreMaestri => (k) => m.get(k) ?? null;

describe('calcolaFattiPiano: fatti dai soli conteggi', () => {
  it('linea più giocata: segue la mossa più frequente (>= 25% e >= 50 partite) fino a 12 semimosse', async () => {
    const r = await calcolaFattiPiano(INIZIALE, daMappa(FIXTURE()));
    expect(r.stato).toBe('completo');
    if (r.stato !== 'completo') return;
    expect(r.fatti.partite).toBe(100000);
    expect(r.fatti.mainLine).toEqual(RUY);
    expect(r.fatti.mainLineEnd).toBe(chiave(RUY));
  });

  it('spinte di pedone: cattura di pedone o attacco a un pedone nemico, peso = reach dello spigolo', async () => {
    const r = await calcolaFattiPiano(INIZIALE, daMappa(FIXTURE()));
    if (r.stato !== 'completo') throw new Error('atteso completo');
    const w = Object.fromEntries(r.fatti.pawnPushes.map((p) => [p.uci, p.weight]));
    expect(Object.keys(w).sort()).toEqual(['c2c4', 'd7d5', 'e4d5']);
    expect(w['d7d5']).toBeCloseTo(0.7 * (14000 / 70000), 6); // 1.e4 d5: il pedone d5 attacca e4
    expect(w['e4d5']).toBeCloseTo(0.7 * (14000 / 70000) * (10000 / 14000), 6); // cattura di un pedone
    expect(w['c2c4']).toBeCloseTo(0.25 * (15000 / 25000) * (9000 / 15000), 6); // 1.d4 d5 2.c4: attacca d5
    expect(r.fatti.pawnPushes.map((p) => p.uci)).toEqual(['d7d5', 'e4d5', 'c2c4']); // peso decrescente
    // e2e4, e7e5 e simili non attaccano né catturano pedoni; e4e5 (reach .7*.2*.1429 = 0,02) è sotto il 5%
    expect(w['e2e4']).toBeUndefined();
    expect(w['e4e5']).toBeUndefined();
  });

  it('case dei pezzi leggeri: cavalli e alfieri, pesi sommati per casa', async () => {
    const r = await calcolaFattiPiano(INIZIALE, daMappa(FIXTURE()));
    if (r.stato !== 'completo') throw new Error('atteso completo');
    const q = (piece: string, sq: string, color = 'w'): number | undefined => r.fatti.pieceSquares.find((p) => p.piece === piece && p.color === color && p.square === sq)?.weight;
    const rE4E5 = 0.7 * 0.5;
    expect(q('N', 'f3')).toBeCloseTo(5000 / 100000 + rE4E5 * (30000 / 35000), 6); // 1.Cf3 (esattamente 5%: soglia inclusiva) e 1.e4 e5 2.Cf3
    expect(q('N', 'c6')).toBeUndefined(); // il cavallo in c6 è del Nero
    expect(q('N', 'c6', 'b')).toBeCloseTo(rE4E5 * (30000 / 35000) * (24000 / 30000), 6);
    expect(q('B', 'b5')).toBeCloseTo(rE4E5 * (30000 / 35000) * (24000 / 30000) * (12000 / 24000), 6);
    expect(q('B', 'c4')).toBeCloseTo(rE4E5 * (30000 / 35000) * (24000 / 30000) * (8000 / 24000), 6);
    expect(q('N', 'g1')).toBeUndefined();
    // Cf3 dopo 1.e4 e5 con 3000 su 35000 per Ac4 al secondo: sotto il 5%, fuori
    expect(r.fatti.pieceSquares.every((p) => p.weight >= 0.05 - 1e-9 && p.weight <= 1)).toBe(true);
    const ordine = r.fatti.pieceSquares.map((p) => p.weight);
    expect([...ordine].sort((a, b) => b - a)).toEqual(ordine);
  });

  it('arrocco: quota pesata sui nodi a 12 semimosse; struttura sulla fine della linea', async () => {
    const r = await calcolaFattiPiano(INIZIALE, daMappa(FIXTURE()));
    if (r.stato !== 'completo') throw new Error('atteso completo');
    expect(r.fatti.castlingHorizon.nodes).toBe(1);
    expect(r.fatti.castling).toEqual({ w: 1, b: 0 }); // Bianco arrocca (O-O), il Nero ha ancora il re in e8
    expect(r.fatti.structure.key).toBe(chiave(RUY));
    expect(r.fatti.structure.centralPawns).toBe(4); // d2, e4, d7, e5
    expect(r.fatti.structure.openFiles).toEqual([]);
    expect(r.fatti.structure.halfOpenFiles).toEqual([]);
    expect(r.fatti.structure.doubled).toEqual([]);
  });

  it('senza nodi a 12 semimosse l\'arrocco non esiste (null), non è zero', async () => {
    const corto = FIXTURE();
    corto.delete(chiave(RUY.slice(0, 9))); // la catena si ferma a 9 semimosse
    const r = await calcolaFattiPiano(INIZIALE, daMappa(corto));
    if (r.stato !== 'completo') throw new Error('atteso completo');
    expect(r.fatti.castling).toBeNull();
    expect(r.fatti.castlingHorizon).toEqual({ nodes: 0, reach: 0 });
    expect(r.fatti.mainLine).toEqual(RUY.slice(0, 9));
  });

  it('meno di 50 partite dei Maestri nella chiave: «non disponibile», nessun fatto', async () => {
    const poche = new Map([[chiave([]), pos(49, [['e2e4', 40]])]]);
    expect(await calcolaFattiPiano(INIZIALE, daMappa(poche))).toEqual({ stato: 'non-disponibile', motivo: 'poche-partite', partite: 49 });
    expect(await calcolaFattiPiano(INIZIALE, () => null)).toEqual({ stato: 'non-disponibile', motivo: 'poche-partite', partite: 0 });
    const giuste = new Map([[chiave([]), pos(50, [['e2e4', 50]])]]);
    expect((await calcolaFattiPiano(INIZIALE, daMappa(giuste))).stato).toBe('completo');
  });

  it('un dato non disponibile (undefined) dà «incompleto» con le posizioni mancanti, mai fatti parziali', async () => {
    const m = FIXTURE();
    const mancante = chiave(RUY.slice(0, 5));
    const f: FornitoreMaestri = (k) => (k === mancante ? undefined : (m.get(k) ?? null));
    const r = await calcolaFattiPiano(INIZIALE, f);
    expect(r).toEqual({ stato: 'incompleto', mancanti: [mancante] });
    expect(await calcolaFattiPiano(INIZIALE, () => undefined)).toEqual({ stato: 'incompleto', mancanti: [chiave([])] });
  });

  it('linea più giocata: la mossa deve avere almeno il 25% e almeno 50 partite', async () => {
    const quasi = new Map([[chiave([]), pos(1000, [['e2e4', 249], ['d2d4', 248]])]]);
    const a = await calcolaFattiPiano(INIZIALE, daMappa(quasi));
    expect(a.stato === 'completo' && a.fatti.mainLine).toEqual([]);
    const esatto = new Map([[chiave([]), pos(1000, [['e2e4', 250]])], [chiave(['e2e4']), pos(250, [['e7e5', 49]])]]);
    const b = await calcolaFattiPiano(INIZIALE, daMappa(esatto));
    expect(b.stato === 'completo' && b.fatti.mainLine).toEqual(['e2e4']); // 25% esatto: inclusivo; la risposta con 49 partite no
    expect(b.stato === 'completo' && b.fatti.mainLineEnd).toBe(chiave(['e2e4']));
  });

  it('parità di partite: l\'UCI in ordine alfabetico; stesso risultato con l\'ordine delle mosse cambiato', async () => {
    const m = FIXTURE();
    m.set(chiave([]), pos(1000, [['e2e4', 400], ['d2d4', 400]]));
    const a = await calcolaFattiPiano(INIZIALE, daMappa(m));
    const rovesciato = new Map([...m].map(([k, v]) => [k, { games: v.games, moves: [...v.moves].reverse() }] as const));
    const b = await calcolaFattiPiano(INIZIALE, daMappa(rovesciato));
    expect(b).toEqual(a);
    expect(a.stato === 'completo' && a.fatti.mainLine[0]).toBe('d2d4');
  });

  it('stessi dati, stesso risultato; le posizioni usate sono elencate in ordine e senza doppioni', async () => {
    const a = await calcolaFattiPiano(INIZIALE, daMappa(FIXTURE()));
    const b = await calcolaFattiPiano(INIZIALE, daMappa(FIXTURE()));
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
    if (a.stato !== 'completo') throw new Error('atteso completo');
    expect(a.fatti.posizioni).toEqual([...new Set(a.fatti.posizioni)].sort());
    expect(a.fatti.posizioni).toContain(chiave([]));
    expect(a.fatti.posizioni).toContain(chiave(RUY.slice(0, 11)));
  });

  it('una mossa illegale nei conteggi è un errore (dati rovinati), non un fatto', async () => {
    const m = new Map([[chiave([]), pos(1000, [['e2e5', 900]])]]);
    await expect(calcolaFattiPiano(INIZIALE, daMappa(m))).rejects.toThrow(/illegal|legale/i);
  });

  it('parametri: le soglie vengono da PLANS e da MIN_GAMES_POSITION', () => {
    expect(PARAMETRI_PIANI).toEqual({ mainLineMinShare: 0.25, mainLineMinGames: 50, maxPlies: 12, pawnPushMinReach: 0.05, minGamesPosition: 50 });
  });
});
