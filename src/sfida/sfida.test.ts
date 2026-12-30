import { positionKey } from '../core/chess';
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import type { Puzzle } from '../core/model/types';
import { createFsrsScheduler } from '../core/srs';
import { creaSessione as creaSessionePuzzle, prossimoPuzzle, puzzleVistiInSfida } from '../puzzles';
import type { IndicePuzzle } from '../puzzles';
import { openStorage } from '../storage';
import type { Storage } from '../storage';
import { alberoFinto, idFinto } from '../core/srs/alberi-finti';
import { creaCronometro, leggi, passa, pausa, riprendi, scaduto } from './cronometro';
import { preparaMazzo } from './mazzo';
import { creaSfida, type OpzioniSfida } from './sfida';

const LINEA = 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3 f8c5 c2c3 d7d6 b1d2';
const ALBERO = alberoFinto('aa', [LINEA]);
const mosse = LINEA.split(' ');
const POSIZIONI = [0, 2, 4, 6, 8, 10].map((i) => ({ id: idFinto('w', ...mosse.slice(0, i)), uci: mosse[i]! }));
const puzzle = (id: string, rating: number, extra: Partial<Puzzle> = {}): Puzzle => ({
  id, fen: '4k3/P7/8/8/8/8/8/R5K1 b - - 0 1', moves: ['e8e7', 'a7a8q', 'e7f6', 'a8f8'], rating, rd: 80,
  popularity: 90, plays: 500, themes: ['endgame'], openingTags: [], families: [], rowHash: '0'.repeat(40), src: 'x', ...extra,
});
function lettore(puzzles: Puzzle[]) {
  const bands = [...new Set(puzzles.map((p) => Math.floor(p.rating / 100) * 100))].sort((a, b) => a - b).map((rating) => ({ rating, file: `g-${rating}`, count: 1 }));
  const indice: IndicePuzzle = { formatVersion: 1, src: 'x', families: [], themes: [], general: { src: 'x', count: puzzles.length, bands, themes: {} } };
  return { indice: async () => indice, file: async (nome: string) => ({ formatVersion: 1, puzzles: puzzles.filter((p) => `g-${Math.floor(p.rating / 100) * 100}` === nome) }) };
}
let n = 0;
const ora = new Date('2026-05-30T12:00:00Z');
async function archivio(quante = POSIZIONI.length): Promise<Storage> {
  const s = await openStorage({ factory: new IDBFactory(), name: `s${n++}`, now: () => ora });
  const f = createFsrsScheduler();
  for (const p of POSIZIONI.slice(0, quante)) {
    const { card, log } = f.review(f.newCard(p.id, p.uci, ora), 'good', ora);
    await s.recordReview(card, { cardId: p.id, ts: ora.toISOString(), rating: 3, answerUci: p.uci, correct: true, hintUsed: false, ms: 1, log });
  }
  return s;
}
const run = () => crypto.randomUUID();
const mazzo = (s: Storage, extra: Partial<Parameters<typeof preparaMazzo>[0]> = {}) => preparaMazzo({ archivio: s, modo: 'repertorio', alberi: [ALBERO], run: 'seme', ...extra });
let t = 0;
const sfida = (s: Storage, carte: OpzioniSfida['carte'], extra: Partial<OpzioniSfida> = {}) => {
  t = 0;
  return creaSfida({ carte, minuti: 1, run: run(), storage: s, dati: { posizione: async () => null, confutazioni: async () => null }, orologio: () => t, now: () => ora, ...extra });
};
const attendi = (ms: number, c: ReturnType<typeof sfida>) => { for (let i = 0; i < ms; i += 500) { t += Math.min(500, ms - i); c.scatto(); } };
const giusta = (c: ReturnType<typeof sfida>): string => {
  const x = c.stato();
  if (x.fase !== 'domanda' || x.domanda.carta.tipo !== 'repertorio') throw new Error(x.fase);
  return x.domanda.carta.uci;
};
const foto = async (s: Storage) => JSON.stringify([await s.cards.list({ includeDeleted: true }), await s.reviews.list(), await s.puzzleAttempts.list({ includeDeleted: true }), await s.profile.get()]);

describe('cronometro', () => {
  it('scende solo nella domanda; salto di tempo tagliato; orologio indietro non aggiunge', () => {
    let c = creaCronometro(1, 1000);
    c = leggi(c, 2999);
    expect(c.restanteMs).toBe(58_001);
    c = leggi(c, 60_000);
    expect(c.restanteMs).toBe(56_001);
    c = leggi(c, 10);
    expect(c.restanteMs).toBe(56_001);
    c = passa(c, 'esito', 10);
    c = leggi(c, 1000);
    expect(c.restanteMs).toBe(56_001);
    c = pausa(c, 1000);
    expect(passa(c, 'domanda', 1000)).toMatchObject({ fase: 'pausa', prima: 'domanda' });
    expect(riprendi(c, 90_000)).toMatchObject({ fase: 'esito', restanteMs: 56_001 });
  });
  it('appena prima e appena dopo la fine; senza limite', () => {
    let c: ReturnType<typeof creaCronometro> = { ...creaCronometro(1, 0), restanteMs: 1000 };
    expect(scaduto(leggi(c, 999))).toBe(false);
    c = leggi(c, 1500);
    expect(c).toMatchObject({ restanteMs: 0, spesoMs: 1000 });
    expect(scaduto(c)).toBe(true);
    expect(leggi(creaCronometro(0, 0), 500)).toMatchObject({ restanteMs: null, spesoMs: 500 });
  });
});

describe('mazzo', () => {
  it('zero dati', async () => {
    const s = await archivio(0);
    expect(await mazzo(s, { modo: 'misto', lettore: lettore([]) })).toEqual({ carte: [], posizioni: 0, puzzle: 0 });
  });
  it('4 posizioni non bastano, 5 sì; sospese e con mossa cambiata escluse; stesso seme stesso ordine', async () => {
    expect(await mazzo(await archivio(4))).toMatchObject({ carte: [], posizioni: 4 });
    const s = await archivio(5);
    const a = await mazzo(s);
    expect(a.carte).toHaveLength(5);
    expect((await mazzo(s)).carte).toEqual(a.carte);
    await s.cards.put({ ...(await s.cards.get(POSIZIONI[0]!.id))!, suspended: true });
    expect((await mazzo(s)).posizioni).toBe(4);
    await s.cards.put({ ...(await s.cards.get(POSIZIONI[1]!.id))!, uci: 'a2a3' });
    expect((await mazzo(s)).posizioni).toBe(3);
  });
  it('puzzle: tra r-300 e r-50, mai visti, al massimo 2 mosse; se pochi si scende', async () => {
    const s = await archivio();
    const dentro = Array.from({ length: 10 }, (_, i) => puzzle(`d${i}`, 700 + i * 27));
    const fuori = [puzzle('alto', 951), puzzle('basso', 699), puzzle('lungo', 800, { moves: ['e8e7', 'a7a8q', 'e7f6', 'a8f8', 'f6e5', 'f8e8'] })];
    const soli = await mazzo(s, { modo: 'puzzle', lettore: lettore([...dentro, ...fuori]) });
    expect(soli.carte.map((c) => c.item).sort()).toEqual(dentro.map((p) => `p:${p.id}`).sort());
    // Con 9 si scende di 200 e si prende anche quello sotto.
    const meno = await mazzo(s, { modo: 'puzzle', lettore: lettore([...dentro.slice(1), ...fuori]) });
    expect(meno.carte.map((c) => c.item)).toContain('p:basso');
    await s.puzzleAttempts.put({ id: crypto.randomUUID(), puzzleId: 'd1', ts: ora.toISOString(), solved: true, firstTry: true, ms: 1 });
    await s.answers.add({ ts: ora.toISOString(), kind: 'sfida', run: run(), item: 'p:d2', result: 'giusta', ms: 1 });
    const dopo = await mazzo(s, { modo: 'puzzle', lettore: lettore(dentro) });
    expect(dopo.puzzle).toBe(8);
    const misto = await mazzo(s, { modo: 'misto', lettore: lettore(dentro) });
    expect(misto.carte.slice(0, 4).map((c) => c.tipo)).toEqual(['repertorio', 'puzzle', 'repertorio', 'puzzle']);
    expect(misto.carte).toHaveLength(6 + 8);
  });
});

describe('mazzo: casi limite', () => {
  it('con punteggio 400 la finestra resta larga', async () => {
    const s = await archivio();
    await s.profile.put({ puzzleStart: 400 });
    const l = lettore([puzzle('minimo', 400), puzzle('mezzo', 520), puzzle('orlo', 650), puzzle('oltre', 651)]);
    const m = await mazzo(s, { modo: 'puzzle', lettore: l });
    expect(m.carte.map((c) => c.item).sort()).toEqual(['p:mezzo', 'p:minimo', 'p:orlo']);
  });
  it('le soluzioni si controllano alla pesca, non preparando il mazzo', async () => {
    const s = await archivio();
    const rotto = puzzle('rotto', 800, { moves: ['e8e7', 'a1h8'] });
    const m = await mazzo(s, { modo: 'puzzle', lettore: lettore([rotto]) });
    expect(m.puzzle).toBe(1);
    expect(sfida(s, m.carte).stato()).toMatchObject({ fase: 'finita', riepilogo: { motivo: 'contenuti' } });
  });
});

describe('sfida', () => {
  it('non scrive mai in cards, reviews, puzzleAttempts o profilo; salva una risposta per posizione', async () => {
    const s = await archivio();
    const { carte } = await mazzo(s, { modo: 'misto', lettore: lettore([puzzle('p1', 800), puzzle('p2', 800)]) });
    const prima = await foto(s);
    const c = sfida(s, carte);
    for (let i = 0; i < 20 && c.stato().fase !== 'finita'; i++) {
      const x = c.stato();
      if (x.fase === 'domanda') {
        if (x.domanda.carta.tipo === 'repertorio') await c.rispondi(x.domanda.carta.uci);
        else if (x.domanda.carta.puzzle.id === 'p1') { await c.rispondi('a7a8q'); await c.rispondi('a8f8'); } else await c.rispondi('a7a8n');
      } else c.avanti();
    }
    const x = c.stato();
    expect(x.fase === 'finita' && x.riepilogo).toMatchObject({ risposte: 8, giuste: 7, motivo: 'contenuti' });
    expect(await foto(s)).toBe(prima);
    const risposte = await s.answers.list({ kind: 'sfida' });
    expect(risposte).toHaveLength(8);
    expect(puzzleVistiInSfida(risposte)).toEqual(new Set(['p1', 'p2']));
    // Il puzzle visto in sfida non si propone come nuovo e non dà punteggio.
    const nuovo = await prossimoPuzzle(lettore([puzzle('p1', 1000), puzzle('p3', 1000)]), { tentativi: [], seme: 'x', giaVisti: puzzleVistiInSfida(risposte) });
    expect(nuovo!.puzzle.id).toBe('p3');
    const vista = (await creaSessionePuzzle(s, puzzle('p1', 1000), { conPunteggio: true }))!;
    expect(vista.vista().conPunteggio).toBe(false);
  });
  it('il tempo finisce durante la domanda: si può chiudere, conta, poi riepilogo', async () => {
    const s = await archivio();
    const c = sfida(s, (await mazzo(s)).carte);
    attendi(59_999, c);
    expect(c.stato().restanteMs).toBe(1);
    attendi(5000, c);
    expect(c.stato()).toMatchObject({ fase: 'domanda', restanteMs: 0 });
    await c.rispondi(giusta(c));
    c.avanti();
    const x = c.stato();
    expect(x.fase === 'finita' && x.riepilogo).toMatchObject({ risposte: 1, giuste: 1, motivo: 'tempo' });
  });
  it('pausa: il tempo non scende e non si risponde; si riprende solo con riprendi', async () => {
    const s = await archivio();
    const c = sfida(s, (await mazzo(s)).carte);
    const mossa = giusta(c);
    c.pausa();
    t += 100_000;
    c.scatto();
    expect(c.stato()).toEqual({ fase: 'pausa', restanteMs: 60_000 });
    expect(await c.rispondi(mossa)).toBeNull();
    c.riprendi();
    expect(c.stato()).toMatchObject({ fase: 'domanda', restanteMs: 60_000 });
  });
  it('illegale ignorata; doppio tocco salva una volta; dati assenti = senza analisi, non contata; uscita', async () => {
    const s = await archivio();
    const c = sfida(s, (await mazzo(s)).carte);
    expect(await c.rispondi('a1a8')).toBeNull();
    await Promise.all([c.rispondi('a2a3'), c.rispondi('a2a3')]);
    expect(c.stato()).toMatchObject({ fase: 'esito', attesaMs: 600, esito: { risultato: 'senza-analisi' } });
    expect(await s.answers.count()).toBe(1);
    c.chiudi();
    const x = c.stato();
    expect(x.fase === 'finita' && x.riepilogo).toMatchObject({ risposte: 0, giuste: 0, motivo: 'chiusa' });
  });
  it('mossa fuori tolleranza = sbagliata; mazzo vuoto = finita subito', async () => {
    const s = await archivio();
    const carte = (await mazzo(s)).carte;
    let chiesta = '';
    const c = sfida(s, carte, {
      // Solo la posizione della domanda è analizzata: per quella dopo la mossa non ci sono dati.
      dati: { posizione: async (k) => (k !== chiesta ? null : { eval: { src: 's', depth: 20, multipv: 2, pvs: [{ moves: ['h2h4'], cp: 500 }, { moves: ['g2g4'], cp: 400 }] } }) as never, confutazioni: async () => null },
    });
    const x = c.stato();
    chiesta = x.fase === 'domanda' ? positionKey(x.domanda.fen) : '';
    await c.rispondi('a2a3');
    expect(c.stato()).toMatchObject({ fase: 'esito', attesaMs: 1500, esito: { risultato: 'sbagliata' } });
    expect(sfida(s, []).stato()).toMatchObject({ fase: 'finita', riepilogo: { motivo: 'contenuti' } });
  });
});
