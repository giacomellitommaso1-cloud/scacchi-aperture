import { describe, expect, it } from 'vitest';
import { fnv1a32 } from '../model/bucket';
import { giornoPrima, localDay } from './day';
import { calcolaSerie, eventiDiStudio, obiettivoAppenaRaggiunto } from './serie';
import type { EventoStudio } from './serie';

const ROMA = 'Europe/Rome';
const ev = (...ts: string[]): EventoStudio[] => ts.map((t) => ({ ts: t, conta: true }));
const serie = (eventi: EventoStudio[], now: string, timeZone = ROMA, obiettivo?: number) =>
  calcolaSerie({ eventi, now: new Date(now), timeZone, ...(obiettivo !== undefined ? { obiettivo } : {}) });

describe('serie di giorni', () => {
  it('zero dati', () => {
    const s = serie([], '2026-10-01T10:00:00Z');
    expect(s).toMatchObject({ serie: 0, fatte: 0, studiatoOggi: false, obiettivo: 5, raggiunto: false });
    expect(s.settimana.map((g) => g.studiato)).toEqual(Array(7).fill(false));
    expect(s.settimana[0]!.giorno).toBe('2026-09-25');
    expect(s.settimana[6]!.giorno).toBe('2026-10-01');
  });
  it('ora legale che finisce (25 ore) e che comincia (23 ore): un giorno vale uno', () => {
    // 23:30 del 24, del 25 e del 26 ottobre a Roma (il 25 passa da +2 a +1).
    expect(serie(ev('2026-10-24T21:30:00Z', '2026-10-25T22:30:00Z', '2026-10-26T22:30:00Z'), '2026-10-26T22:45:00Z').serie).toBe(3);
    // 00:30 del 27, 28 e 29 marzo 2027 (il 28 passa da +1 a +2).
    expect(serie(ev('2027-03-26T23:30:00Z', '2027-03-27T23:30:00Z', '2027-03-28T22:30:00Z'), '2027-03-28T22:45:00Z').serie).toBe(3);
  });
  it('mezzanotte: 23:59 e 00:01 sono due giorni', () => {
    const s = serie(ev('2026-06-01T21:59:00Z', '2026-06-01T22:01:00Z'), '2026-06-02T10:00:00Z');
    expect(s).toMatchObject({ serie: 2, fatte: 1 });
  });
  it('oggi vuoto: vale fino a ieri; un buco azzera', () => {
    const due = ev('2026-06-01T10:00:00Z', '2026-06-02T10:00:00Z');
    expect(serie(due, '2026-06-03T10:00:00Z')).toMatchObject({ serie: 2, studiatoOggi: false });
    expect(serie(due, '2026-06-04T10:00:00Z').serie).toBe(0);
  });
  it('orologio indietro: i giorni dopo oggi non contano', () => {
    const s = serie(ev('2026-06-02T10:00:00Z', '2026-06-09T10:00:00Z', 'rotta'), '2026-06-03T10:00:00Z');
    expect(s).toMatchObject({ serie: 1, fatte: 0 });
  });
  it('cambio di fuso: la storia si rilegge nel fuso nuovo', () => {
    const e = ev('2026-06-01T02:00:00Z', '2026-06-02T02:00:00Z');
    expect(serie(e, '2026-06-02T03:00:00Z', ROMA)).toMatchObject({ serie: 2, fatte: 1, oggi: '2026-06-02' });
    expect(serie(e, '2026-06-02T03:00:00Z', 'America/New_York')).toMatchObject({ serie: 2, fatte: 1, oggi: '2026-06-01' });
    // Nepal: +5:45, il confine cade a un quarto d'ora.
    const n = ev('2026-06-01T18:14:59Z', '2026-06-01T18:15:00Z');
    expect(serie(n, '2026-06-01T19:00:00Z', 'Asia/Kathmandu')).toMatchObject({ serie: 2, fatte: 1 });
  });
  it('obiettivo appena sotto e appena raggiunto; zero = nessuno', () => {
    const quattro = ev(...Array(4).fill('2026-06-01T10:00:00Z'));
    expect(serie(quattro, '2026-06-01T12:00:00Z').raggiunto).toBe(false);
    const cinque = serie([...quattro, ...ev('2026-06-01T11:00:00Z')], '2026-06-01T12:00:00Z');
    expect(cinque.raggiunto).toBe(true);
    expect(obiettivoAppenaRaggiunto(4, cinque)).toBe(true);
    expect(obiettivoAppenaRaggiunto(5, cinque)).toBe(false);
    expect(serie(quattro, '2026-06-01T12:00:00Z', ROMA, 0)).toMatchObject({ raggiunto: false, fatte: 4 });
  });
  it('passaggi e lezioni: il giorno è studiato ma non contano; cancellati esclusi', () => {
    const t = '2026-06-01T10:00:00Z';
    const rev = { id: 'r', cardId: 'c', ts: t, rating: 1 as const, answerUci: 'e2e4', correct: false, hintUsed: false, ms: 1, deviceId: 'd' };
    const base = { createdAt: t, updatedAt: t, deleted: false };
    const eventi = eventiDiStudio({
      reviews: [{ ...rev, log: { passaggio: 1 } }],
      courseProgress: [{ ...base, lessonId: 'l', state: 'completata', completedAt: t }],
      puzzleAttempts: [{ ...base, deleted: true, id: 'p', puzzleId: 'x', ts: t, solved: true, firstTry: true, ms: 1 }],
    });
    expect(serie(eventi, t)).toMatchObject({ serie: 1, fatte: 0, studiatoOggi: true });
    expect(eventiDiStudio({ reviews: [rev] })).toEqual([{ ts: t, conta: true }]);
  });
  it('uguale al calcolo ingenuo su istanti casuali', () => {
    let k = 0;
    const rnd = (): number => fnv1a32(`caso ${k++}`) / 4294967296;
    for (const fuso of [ROMA, 'Australia/Lord_Howe', 'America/Santiago']) {
      const base = Date.parse('2026-09-20T00:00:00Z');
      const eventi = ev(...Array.from({ length: 80 }, () => new Date(base + Math.floor(rnd() * 40 * 86_400_000)).toISOString()));
      const now = new Date(base + 35 * 86_400_000);
      const oggi = localDay(now, fuso);
      const giorni = new Set(eventi.map((e) => localDay(Date.parse(e.ts), fuso)).filter((g) => g <= oggi));
      let attesa = 0;
      for (let c = giorni.has(oggi) ? oggi : giornoPrima(oggi); giorni.has(c); c = giornoPrima(c)) attesa++;
      const s = calcolaSerie({ eventi, now, timeZone: fuso });
      expect(s.serie).toBe(attesa);
      expect(s.fatte).toBe(eventi.filter((e) => localDay(Date.parse(e.ts), fuso) === oggi).length);
    }
  });
});
