import { describe, expect, it } from 'vitest';
import type { PuzzleAttempt, Review } from '../model/types';
import { fattiOggi, fissaProgramma, programmaOggi, puzzleMinimi, righeProgramma, riservaPuzzle, secondiPuzzle } from './programma-oggi';

const niente = { ripassi: 0, novita: 0, puzzle: 0 };

describe('quantità', () => {
  it('nessun ripasso, nessuna novità, nessun repertorio: 5 puzzle', () => {
    expect(programmaOggi({ ripassi: 0, novita: 0 })).toEqual({ ripassi: 0, novita: 0, puzzle: 5 });
    expect(programmaOggi({ ripassi: 0, novita: 0, minuti: 5 }).puzzle).toBe(5);
  });
  it('tetto di 5 minuti, primo giorno: 3 novità + 2 puzzle', () => {
    expect(programmaOggi({ ripassi: 0, novita: 3, minuti: 5 })).toEqual({ ripassi: 0, novita: 3, puzzle: 2 });
  });
  it('3 puzzle (2 col tetto da 5) oppure quanti ne mancano a 5; la somma è sempre almeno 5', () => {
    expect([puzzleMinimi(), puzzleMinimi(5), puzzleMinimi(10), puzzleMinimi(30)]).toEqual([3, 2, 3, 3]);
    for (let r = 0; r < 8; r++) for (let n = 0; n < 8; n++) for (const minuti of [5, 10]) {
      const q = programmaOggi({ ripassi: r, novita: n, minuti });
      expect(q.puzzle).toBe(Math.max(puzzleMinimi(minuti), 5 - r - n));
      expect(q.ripassi + q.novita + q.puzzle).toBeGreaterThanOrEqual(5);
    }
  });
  it('tempo dei puzzle: 40 s, poi la media personale', () => {
    expect(riservaPuzzle(10)).toBe(120);
    expect(riservaPuzzle(5)).toBe(80);
    const t = (n: number, ms: number) => Array.from({ length: n }, () => ({ ms, deleted: false }));
    expect(secondiPuzzle(t(19, 10_000))).toBe(40);
    expect(secondiPuzzle(t(20, 10_000))).toBe(10);
    expect(secondiPuzzle(t(20, 999_000))).toBe(60);
  });
});

describe('quantità fissate e righe', () => {
  const inCoda = { ripassi: 7, novita: 3 };
  it('si fissano alla prima apertura del giorno e non calano studiando', () => {
    const a = fissaProgramma({ giorno: '2026-12-31', inCoda, fatti: niente });
    expect(a).toEqual({ giorno: '2026-12-31', ripassi: 7, novita: 3, puzzle: 3 });
    expect(fissaProgramma({ giorno: '2026-12-31', salvato: a, inCoda: { ripassi: 0, novita: 0 }, fatti: niente })).toBe(a);
    expect(fissaProgramma({ giorno: '2027-01-01', salvato: a, inCoda: { ripassi: 0, novita: 0 }, fatti: niente }))
      .toEqual({ giorno: '2027-01-01', ripassi: 0, novita: 0, puzzle: 5 });
  });
  it('memo persa a metà giornata o rotta: coda più già fatto', () => {
    const atteso = { giorno: 'g', ripassi: 9, novita: 4, puzzle: 3 };
    const o = { giorno: 'g', inCoda, fatti: { ripassi: 2, novita: 1, puzzle: 1 } };
    expect(fissaProgramma(o)).toEqual(atteso);
    expect(fissaProgramma({ ...o, salvato: { giorno: 'g', ripassi: -1, novita: 0, puzzle: 0 } })).toEqual(atteso);
  });
  it('una riga vuota non compare; «fatto per oggi» quando sono finite tutte', () => {
    const memo = { giorno: 'g', ripassi: 2, novita: 0, puzzle: 3 };
    expect(righeProgramma(memo, { ripassi: 1, novita: 0, puzzle: 9 })).toEqual({
      finito: false, righe: [{ voce: 'ripassi', totale: 2, fatti: 1, finita: false }, { voce: 'puzzle', totale: 3, fatti: 3, finita: true }],
    });
    expect(righeProgramma(memo, { ripassi: 2, novita: 0, puzzle: 3 }).finito).toBe(true);
  });
  it('coda svuotata (repertorio tolto, tetto esaurito): la riga non resta impossibile, i puzzle salgono fino a 5 risposte', () => {
    const memo = { giorno: 'g', ripassi: 2, novita: 0, puzzle: 3 };
    const vuota = { ripassi: 0, novita: 0 };
    expect(righeProgramma(memo, { ripassi: 0, novita: 0, puzzle: 3 }, vuota)).toEqual({
      finito: false, righe: [{ voce: 'ripassi', totale: 2, fatti: 0, finita: true }, { voce: 'puzzle', totale: 5, fatti: 3, finita: false }],
    });
    expect(righeProgramma(memo, { ripassi: 0, novita: 0, puzzle: 5 }, vuota).finito).toBe(true);
    expect(righeProgramma(memo, { ripassi: 1, novita: 0, puzzle: 4 }, vuota).finito).toBe(true);
    // Senza riga di puzzle nel programma fissato: compare.
    expect(righeProgramma({ giorno: 'g', ripassi: 6, novita: 0, puzzle: 0 }, { ripassi: 4, novita: 0, puzzle: 0 }, vuota).righe[1])
      .toEqual({ voce: 'puzzle', totale: 1, fatti: 0, finita: false });
  });
  it('finché c\'è da ripassare i puzzle restano quelli fissati', () => {
    const memo = { giorno: 'g', ripassi: 5, novita: 0, puzzle: 3 };
    expect(righeProgramma(memo, { ripassi: 0, novita: 0, puzzle: 0 }, { ripassi: 5, novita: 0 }).righe[1]!.totale).toBe(3);
  });
});

it('fatto oggi: novità, ripassi (una volta per scheda, senza passaggi) e puzzle con punteggio', () => {
  const r = (cardId: string, ts: string, extra: Partial<Review> = {}): Review =>
    ({ id: cardId + ts, cardId, ts, rating: 3, answerUci: 'e2e4', correct: true, hintUsed: false, ms: 1, deviceId: 'd', ...extra });
  const p = (ts: string, extra: Partial<PuzzleAttempt> = {}): PuzzleAttempt => ({
    id: ts, createdAt: ts, updatedAt: ts, deleted: false, puzzleId: 'x', ts, solved: true, firstTry: true, ms: 1,
    score: { r: 800, rd: 80, vol: 0.06 }, ...extra,
  });
  const ieri = '2026-12-30T12:00:00Z', oggi = '2026-12-31T12:00:00Z';
  expect(fattiOggi({
    giorno: '2026-12-31', timeZone: 'Europe/Rome',
    reviews: [
      r('vecchia', ieri), r('solo-passata', ieri), r('vecchia', oggi), r('vecchia', '2026-12-31T13:00:00Z'),
      r('solo-passata', oggi, { log: { passaggio: 1 } }), r('nuova', oggi), r('nuova', '2026-12-31T13:00:00Z'), r('saputa', oggi, { log: { partenza: 1 } }),
      // 23:30 UTC del 30 = 31 a Roma.
      r('notte', '2026-12-30T23:30:00Z'),
    ],
    puzzleAttempts: [p(oggi), p(oggi, { deleted: true }), p(ieri), p(oggi, { score: undefined }), p(ieri, { day: '2026-12-31' })],
  })).toEqual({ ripassi: 1, novita: 2, puzzle: 2 });
});
