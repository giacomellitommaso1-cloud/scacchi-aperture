// DATI DI PROVA SINTETICI: valutazioni inventate solo per verificare le regole (non sono dati scacchistici reali).
import { describe, expect, it } from 'vitest';
import type { Evaluation } from '../model/types';
import { chooseMyMove } from './mine';
import { candidatesWithinTolerance, clampMaxMoves, clampToleranceCp, withinTolerance } from './tolerance';

const ev = (depth: number, ...pvs: Evaluation['pvs']): Evaluation => ({ src: 'S-prova', depth, multipv: pvs.length, pvs });

// Tocca al Bianco (dopo 1.e4 e5 2.Nf3 Nc6). Punteggi dal punto di vista del Bianco.
const evBianco = ev(
  20,
  { moves: ['f1b5'], cp: 30 }, // migliore
  { moves: ['f1c4'], cp: 20 }, // perdita 10
  { moves: ['d2d4'], cp: 0 }, // perdita 30 (esattamente la tolleranza)
  { moves: ['b1c3'], cp: -1 }, // perdita 31
);
// Tocca al Nero (dopo 1.e4): più alto = meglio per il Bianco.
const evNero = ev(
  20,
  { moves: ['e7e5'], cp: -30 },
  { moves: ['c7c5'], cp: -10 }, // perdita 20 per il Nero
  { moves: ['e7e6'], cp: 0 }, // perdita 30
  { moves: ['d7d6'], cp: 1 }, // perdita 31
);

describe('tolleranza', () => {
  it('confronto inclusivo', () => {
    expect(withinTolerance(30, 30)).toBe(true);
    expect(withinTolerance(31, 30)).toBe(false);
  });
  it('la tolleranza predefinita è 30 cp: 30 dentro, 31 fuori', () => {
    expect(candidatesWithinTolerance(evBianco, 'w', 30).map((c) => c.uci)).toEqual(['f1b5', 'f1c4', 'd2d4']);
  });
  it('con 10 cp restano solo le mosse con perdita <= 10; con 50 entrano tutte', () => {
    expect(candidatesWithinTolerance(evBianco, 'w', 10).map((c) => c.uci)).toEqual(['f1b5', 'f1c4']);
    expect(candidatesWithinTolerance(evBianco, 'w', 50).map((c) => c.uci)).toHaveLength(4);
  });
  it('per il Nero la perdita ha il segno invertito', () => {
    const c = candidatesWithinTolerance(evNero, 'b', 30);
    expect(c.map((x) => [x.uci, x.lossCp])).toEqual([['e7e5', 0], ['c7c5', 20], ['e7e6', 30]]);
    expect(c[0]!.score).toBe(30);
  });
  it('una linea migliore della prima ha perdita 0 (mai negativa); linee senza punteggio e ripetizioni si saltano', () => {
    const e = ev(20, { moves: ['a2a3'], cp: 10 }, { moves: ['a2a3'], cp: 5 }, { moves: ['b2b3'] }, { moves: ['c2c3'], cp: 40 });
    expect(candidatesWithinTolerance(e, 'w', 30).map((c) => [c.uci, c.lossCp])).toEqual([['a2a3', 0], ['c2c3', 0]]);
  });
  it('il matto conta come punteggio enorme', () => {
    const e = ev(20, { moves: ['h5f7'], mate: 1 }, { moves: ['d2d4'], cp: 300 });
    expect(candidatesWithinTolerance(e, 'w', 50).map((c) => c.uci)).toEqual(['h5f7']);
  });
  it('senza prima linea valida: nessun candidato', () => {
    expect(candidatesWithinTolerance(ev(20), 'w', 30)).toEqual([]);
    expect(candidatesWithinTolerance(ev(20, { moves: ['a2a3'] }), 'w', 30)).toEqual([]);
  });
  it('limiti delle impostazioni: tolleranza 10-50 passo 5, mosse 6-20 passo 1, valore non valido = predefinito', () => {
    expect(clampToleranceCp(undefined)).toBe(30);
    expect(clampToleranceCp(5)).toBe(10);
    expect(clampToleranceCp(70)).toBe(50);
    expect(clampToleranceCp(33)).toBe(35);
    expect(clampToleranceCp(Number.NaN)).toBe(30);
    expect(clampMaxMoves(undefined)).toBe(20);
    expect(clampMaxMoves(3)).toBe(6);
    expect(clampMaxMoves(99)).toBe(20);
    expect(clampMaxMoves(12.4)).toBe(12);
  });
});

describe('la mia mossa (SPEC 3.6.3)', () => {
  const nomi = (m: Record<string, string[]>) => (uci: string) => m[uci] ?? [];

  it('regola 4: senza altro gioco la migliore', () => {
    const r = chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'no' });
    expect(r).toMatchObject({ ok: true, uci: 'f1b5', rule: 'migliore', lossCp: 0 });
  });
  it('regola 1: dopo un errore dell\'avversario la migliore, anche contro la scelta dell\'utente e l\'identità', () => {
    const r = chooseMyMove({
      myColor: 'w', evalP: evBianco, opponentError: 'si', userChoice: 'f1c4',
      identityKey: 'Italian', namesAfter: nomi({ f1c4: ['Italian Game'] }),
    });
    expect(r).toMatchObject({ ok: true, uci: 'f1b5', rule: 'punizione' });
  });
  it('regola 2: la scelta dell\'utente se è candidata (anche la perdita di 30 esatta)', () => {
    expect(chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'no', userChoice: 'f1c4' }))
      .toMatchObject({ uci: 'f1c4', rule: 'scelta', lossCp: 10 });
    expect(chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'no', userChoice: 'd2d4' }))
      .toMatchObject({ uci: 'd2d4', rule: 'scelta', lossCp: 30 });
  });
  it('regola 2: la scelta fuori tolleranza o inesistente si ignora e si passa alle regole successive', () => {
    expect(chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'no', userChoice: 'b1c3' }))
      .toMatchObject({ uci: 'f1b5', rule: 'migliore' });
    const r = chooseMyMove({
      myColor: 'w', evalP: evBianco, opponentError: 'no', userChoice: 'b1c3',
      identityKey: 'Italian', namesAfter: nomi({ f1c4: ['Italian Game'] }),
    });
    expect(r).toMatchObject({ uci: 'f1c4', rule: 'identita' });
  });
  it('con tolleranza più larga la scelta prima fuori diventa valida', () => {
    expect(chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'no', userChoice: 'b1c3', toleranceCp: 50 }))
      .toMatchObject({ uci: 'b1c3', rule: 'scelta' });
  });
  it('regola 3: identità, il primo candidato (ordine del motore) il cui nome contiene la chiave', () => {
    const n = nomi({ f1c4: ['Italian Game: Giuoco Piano'], d2d4: ['Italian Game: Scotch Gambit'] });
    expect(chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'no', identityKey: 'Italian Game', namesAfter: n }))
      .toMatchObject({ uci: 'f1c4', rule: 'identita' });
  });
  it('regola 3: un candidato fuori tolleranza non conta; nessun nome corrispondente = migliore', () => {
    const n = nomi({ b1c3: ['Four Knights'] });
    expect(chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'no', identityKey: 'Four Knights', namesAfter: n }))
      .toMatchObject({ uci: 'f1b5', rule: 'migliore' });
  });
  it('regola 3: se la migliore ha già il nome giusto è identità (la regola resta quella)', () => {
    const n = nomi({ f1b5: ['Ruy Lopez'] });
    expect(chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'no', identityKey: 'Ruy Lopez', namesAfter: n }))
      .toMatchObject({ uci: 'f1b5', rule: 'identita' });
  });
  it('funziona per il Nero', () => {
    expect(chooseMyMove({ myColor: 'b', evalP: evNero, opponentError: 'no', userChoice: 'e7e6' }))
      .toMatchObject({ uci: 'e7e6', rule: 'scelta', lossCp: 30 });
    expect(chooseMyMove({ myColor: 'b', evalP: evNero, opponentError: 'no', userChoice: 'd7d6' }))
      .toMatchObject({ uci: 'e7e5', rule: 'migliore' });
  });
  it('senza analisi, con analisi troppo poco profonda o senza punteggio: foglia analisi-non-disponibile', () => {
    const foglia = { ok: false, leaf: 'analisi-non-disponibile' };
    expect(chooseMyMove({ myColor: 'w', evalP: undefined, opponentError: 'no' })).toEqual(foglia);
    expect(chooseMyMove({ myColor: 'w', evalP: { ...evBianco, depth: 12 }, opponentError: 'si' })).toEqual(foglia);
    expect(chooseMyMove({ myColor: 'w', evalP: ev(20, { moves: ['a2a3'] }), opponentError: 'no' })).toEqual(foglia);
  });
  it('errore dell\'avversario non determinabile: nessuna mossa inventata, foglia analisi-non-disponibile', () => {
    const foglia = { ok: false, leaf: 'analisi-non-disponibile' };
    expect(chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'non-determinabile' })).toEqual(foglia);
    expect(chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'non-determinabile', userChoice: 'f1c4' })).toEqual(foglia);
  });
  it('il risultato elenca i candidati', () => {
    const r = chooseMyMove({ myColor: 'w', evalP: evBianco, opponentError: 'no' });
    expect(r.ok && r.candidates.map((c) => c.uci)).toEqual(['f1b5', 'f1c4', 'd2d4']);
  });
});

describe('identità sulla linea della chiave (keyLineNext, V1-066)', () => {
  const base = { myColor: 'w' as const, evalP: evBianco, opponentError: 'no' as const };
  it('gioca la mossa della linea se è candidata, anche se il nome non contiene la chiave', () => {
    const r = chooseMyMove({ ...base, keyLineNext: 'f1c4', identityKey: 'X', namesAfter: () => ['Altro'] });
    expect(r).toMatchObject({ ok: true, uci: 'f1c4', rule: 'identita' });
  });
  it('mossa della linea fuori tolleranza: la migliore, senza guardare il nome', () => {
    const r = chooseMyMove({ ...base, keyLineNext: 'b1c3', identityKey: 'X', namesAfter: (u) => (u === 'd2d4' ? ['X Game'] : []) });
    expect(r).toMatchObject({ ok: true, uci: 'f1b5', rule: 'migliore' });
  });
  it('la punizione e la scelta dell\'utente vengono prima', () => {
    expect(chooseMyMove({ ...base, opponentError: 'si', keyLineNext: 'f1c4' })).toMatchObject({ uci: 'f1b5', rule: 'punizione' });
    expect(chooseMyMove({ ...base, userChoice: 'd2d4', keyLineNext: 'f1c4' })).toMatchObject({ uci: 'd2d4', rule: 'scelta' });
  });
});

