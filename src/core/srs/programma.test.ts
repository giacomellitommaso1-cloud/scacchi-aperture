import { describe, expect, it } from 'vitest';
import type { Card, Review } from '../model/types';
import { proponiProgramma } from './programma';
import type { IngressoProposta } from './programma';

const now = new Date('2026-03-20T12:00:00Z');
/** `n` schede: primo voto il 9 marzo, primo ripasso il 10; le prime `giuste` riuscite. */
function storia(n: number, giuste: number, secondo = '2026-03-10T09:00:00Z', log?: Review['log']): Review[] {
  return Array.from({ length: n }, (_, i) => i).flatMap((i) => {
    const r = (ts: string, correct: boolean) => ({ cardId: `c${i}`, ts, correct, ...(log && ts === secondo ? { log } : {}) }) as Review;
    return [r('2026-03-09T09:00:00Z', true), r(secondo, i < giuste)];
  }).sort((a, b) => Date.parse(a.ts) - Date.parse(b.ts));
}
const proponi = (reviews: Review[], extra: Partial<IngressoProposta> = {}) =>
  proponiProgramma({ reviews, cards: [], dailyNew: 5, now, timeZone: 'Europe/Rome', ...extra });

describe('proposta di programma', () => {
  it('servono almeno 20 primi ripassi', () => {
    expect(proponi(storia(19, 0))).toBeNull();
    expect(proponi(storia(20, 11))).toEqual({ tipo: 'nuove', minuti: 10, minutiAttuali: 10, nuove: 3, attuali: 5, ricordate: 11, su: 20, giorni: 14 });
  });
  it('sotto il 70% due in meno (minimo 2); sopra il 90% due in più, senza superare il tetto; in mezzo nulla', () => {
    expect(proponi(storia(20, 14))).toBeNull(); // 70% esatto
    expect(proponi(storia(20, 18))).toBeNull(); // 90% esatto
    expect(proponi(storia(20, 19))).toMatchObject({ tipo: 'minuti', nuove: 8, minuti: 20, minutiAttuali: 10 });
    expect(proponi(storia(20, 0), { dailyNew: 3 })).toMatchObject({ nuove: 2 });
    expect(proponi(storia(20, 0), { dailyNew: 2 })).toBeNull();
    expect(proponi(storia(20, 0), { dailyNew: 1 })).toBeNull(); // mai in su quando si ricorda poco
    expect(proponi(storia(20, 0), { dailyNew: 0 })).toBeNull();
    expect(proponi(storia(20, 20), { dailyNew: 20 })).toBeNull(); // nessun tetto ne propone di più
  });
  it('più nuove dentro il tetto, poi più minuti; mai oltre 30 minuti', () => {
    const su = (minutes: number, dailyNew: number) => proponi(storia(20, 20), { minutes, dailyNew });
    expect(su(20, 7)).toMatchObject({ tipo: 'nuove', nuove: 8, minuti: 20 }); // non oltre il massimo del tetto
    expect(su(5, 3)).toMatchObject({ tipo: 'minuti', nuove: 5, minuti: 10 });
    expect(su(20, 8)).toMatchObject({ tipo: 'minuti', nuove: 10, minuti: 30 });
    expect(su(30, 9)).toMatchObject({ tipo: 'nuove', nuove: 10 });
    expect(su(30, 10)).toBeNull();
    // Poco ricordo: si tolgono nuove, i minuti restano.
    expect(proponi(storia(20, 0), { minutes: 20, dailyNew: 8 })).toMatchObject({ tipo: 'nuove', nuove: 6, minuti: 20 });
  });
  it('niente «in più» con ripassi rimasti indietro', () => {
    const card = (due: string) => ({ due, deleted: false, suspended: false }) as Card;
    expect(proponi(storia(20, 20), { cards: [card('2026-03-19T12:00:00Z')] })).toBeNull();
    expect(proponi(storia(20, 20), { cards: [card('2026-03-20T08:00:00Z')] })).not.toBeNull();
  });
  it('solo gli ultimi 14 giorni locali, contando dalla mezzanotte del fuso', () => {
    // 6 marzo 23:30Z = 7 marzo a Roma: 13 giorni fa a Roma, 14 in UTC.
    const vecchie = storia(20, 0, '2026-03-06T23:30:00Z').map((r) => (r.ts.startsWith('2026-03-09') ? { ...r, ts: '2026-03-01T09:00:00Z' } : r))
      .sort((a, b) => Date.parse(a.ts) - Date.parse(b.ts));
    expect(proponi(vecchie)).not.toBeNull();
    expect(proponi(vecchie, { timeZone: 'UTC' })).toBeNull();
  });
  it('la nuova prova dello stesso giorno, le alternative e le non giudicate non contano', () => {
    expect(proponi(storia(20, 0, '2026-03-09T09:30:00Z'))).toBeNull();
    expect(proponi(storia(20, 0, '2026-03-10T09:00:00Z', { alternativa: 1 }))).toBeNull();
    expect(proponi(storia(20, 0, '2026-03-10T09:00:00Z', { nonGiudicata: 1 }))).toBeNull();
  });
  it('i passaggi sbagliati non contano, e nemmeno la risposta che li segue', () => {
    const passaggi = storia(20, 0, '2026-03-10T09:00:00Z', { passaggio: 1 });
    expect(proponi(passaggi)).toBeNull();
    const rifatte = passaggi.filter((r) => !r.correct).map((r) => ({ ...r, ts: '2026-03-10T09:05:00Z', correct: true, log: {} }));
    expect(proponi([...passaggi, ...rifatte])).toBeNull();
  });
  it('una proposta al massimo ogni 7 giorni', () => {
    expect(proponi(storia(20, 0), { ultimaProposta: '2026-03-14T12:00:00Z' })).toBeNull();
    expect(proponi(storia(20, 0), { ultimaProposta: '2026-03-13T12:00:00Z' })).not.toBeNull();
  });
});
