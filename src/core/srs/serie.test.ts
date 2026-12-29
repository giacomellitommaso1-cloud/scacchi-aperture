import { describe, expect, it } from 'vitest';
import { fnv1a32 } from '../model/bucket';
import type { ExtraAnswer, Review } from '../model/types';
import { giornoPrima, localDay } from './day';
import { calcolaSerie, eventiDiStudio, giornoAppenaValido } from './serie';
import type { EventoStudio, StatoGiorno } from './serie';

const ROMA = 'Europe/Rome';
/** `n` risposte al mezzogiorno UTC di `giorno`, senza `day` (record della versione 1). */
const ev = (giorno: string, n = 5, ora = '12:00'): EventoStudio[] => Array.from({ length: n }, () => ({ ts: `${giorno}T${ora}:00Z`, peso: 1 }));
const validi = (...giorni: string[]): EventoStudio[] => giorni.flatMap((g) => ev(g));
const serie = (eventi: EventoStudio[], now: string, timeZone = ROMA, settimane?: number) =>
  calcolaSerie({ eventi, now: new Date(now), timeZone, ...(settimane ? { settimane } : {}) });
const stati = (s: ReturnType<typeof serie>): StatoGiorno[] => s.settimane.at(-1)!.map((g) => g.stato);
const piu = (g: string, n: number): string => giornoPrima(g, -n);
/** 2026-12-07 è un lunedì. */
const LUN = '2026-12-07';

describe('quando un giorno vale', () => {
  it('4 risposte no, 5 sì, giuste o sbagliate', () => {
    expect(serie(ev(LUN, 4), `${LUN}T18:00:00Z`)).toMatchObject({ serie: 0, totale: 0, fatte: 4, valeOggi: false });
    const s = serie(ev(LUN, 5), `${LUN}T18:00:00Z`);
    expect(s).toMatchObject({ serie: 1, totale: 1, fatte: 5, valeOggi: true });
    expect(giornoAppenaValido(4, s)).toBe(true);
    expect(giornoAppenaValido(5, s)).toBe(false);
    expect(giornoAppenaValido(0, serie(ev(LUN, 4), `${LUN}T18:00:00Z`))).toBe(false);
  });

  const t = `${LUN}T10:00:00Z`;
  const base = { createdAt: t, updatedAt: t, deleted: false };
  const rev: Review = { id: 'r', cardId: 'c', ts: t, rating: 1, answerUci: 'e2e4', correct: false, hintUsed: false, ms: 1, deviceId: 'd' };
  const risp = (kind: string, result = 'sbagliata', item = 'r:x'): ExtraAnswer =>
    ({ id: 'a', ts: t, kind: kind as ExtraAnswer['kind'], run: 'u', item, result: result as ExtraAnswer['result'], ms: 1, deviceId: 'd' });
  const pesi = (a: Parameters<typeof eventiDiStudio>[0]) => eventiDiStudio(a).map((e) => e.peso);

  it('ripassi: i passaggi valgono 0', () => {
    expect(pesi({ reviews: [rev, { ...rev, log: { passaggio: 1 } }] })).toEqual([1, 0]);
  });
  it('puzzle: contano, tranne i cancellati', () => {
    const p = { ...base, id: 'p', puzzleId: 'x', ts: t, solved: false, firstTry: false, ms: 1 };
    expect(pesi({ puzzleAttempts: [p, { ...p, deleted: true }] })).toEqual([1]);
  });
  it('risposte di linea, sfida, gara, maestri, errori e puzzle del giorno', () => {
    const si = ['linea', 'sfida', 'gara', 'maestri', 'errori'].map((k) => risp(k));
    expect(pesi({ answers: [...si, risp('giorno', 'giusta', '1:p:abc'), risp('linea', 'senza-analisi')] })).toEqual(Array(7).fill(1));
  });
  it('non contano Valuta, Elo, la valutazione del giorno, le mosse mostrate e i kind sconosciuti', () => {
    const no = [risp('valuta'), risp('elo', 'vicina'), risp('giorno', 'giusta', '2:v:k'), risp('maestri', 'mostrata'), risp('duello-2030')];
    expect(pesi({ answers: no })).toEqual([]);
  });
  it('una lezione completata vale 5; cancellata o non finita no', () => {
    const c = { ...base, lessonId: 'l', state: 'completata' as const, completedAt: t };
    const eventi = eventiDiStudio({ courseProgress: [c, { ...c, deleted: true }, { ...base, lessonId: 'm', state: 'in-corso' }] });
    expect(eventi).toEqual([{ ts: t, peso: 5 }]);
    expect(serie(eventi, t)).toMatchObject({ serie: 1, valeOggi: true });
  });
  it('il giorno salvato passa agli eventi', () => {
    expect(eventiDiStudio({ reviews: [{ ...rev, day: '2026-12-06' }] })).toEqual([{ ts: t, peso: 1, day: '2026-12-06' }]);
    const c = { ...base, lessonId: 'l', state: 'completata' as const, completedAt: t, completedDay: '2026-12-06' };
    expect(eventiDiStudio({ courseProgress: [c] })[0]!.day).toBe('2026-12-06');
  });
});

describe('serie con riposi', () => {
  it('zero dati: serie nascosta (0), oggi in corso, settimana da lunedì', () => {
    const s = serie([], `${piu(LUN, 2)}T10:00:00Z`);
    expect(s).toMatchObject({ serie: 0, totale: 0, fatte: 0, valeOggi: false, riposiRimasti: 2 });
    expect(s.settimane).toHaveLength(1);
    expect(s.settimane[0]![0]!.giorno).toBe(LUN);
    expect(s.settimane[0]![6]!.giorno).toBe(piu(LUN, 6));
    expect(stati(s)).toEqual(['vuoto', 'vuoto', 'in-corso', 'futuro', 'futuro', 'futuro', 'futuro']);
  });
  it('due riposi la tengono e non la fanno crescere; oggi in corso non consuma', () => {
    const s = serie(validi(LUN, piu(LUN, 3)), `${piu(LUN, 4)}T10:00:00Z`);
    expect(s).toMatchObject({ serie: 2, totale: 2, riposiRimasti: 0 });
    expect(stati(s)).toEqual(['vale', 'riposo', 'riposo', 'vale', 'in-corso', 'futuro', 'futuro']);
  });
  it('la terza assenza nella settimana azzera; il totale resta', () => {
    const s = serie(validi(LUN, piu(LUN, 4)), `${piu(LUN, 4)}T18:00:00Z`);
    expect(s).toMatchObject({ serie: 1, totale: 2, riposiRimasti: 2 });
    expect(stati(s)).toEqual(['vale', 'riposo', 'riposo', 'vuoto', 'vale', 'futuro', 'futuro']);
  });
  it('lunedì i riposi ricominciano: a cavallo di due settimane se ne possono avere 4 di fila', () => {
    // Valido da lunedì a venerdì, assente sabato, domenica, lunedì e martedì, valido il mercoledì.
    const e = validi(LUN, piu(LUN, 1), piu(LUN, 2), piu(LUN, 3), piu(LUN, 4), piu(LUN, 9));
    const s = serie(e, `${piu(LUN, 9)}T18:00:00Z`, ROMA, 2);
    expect(s).toMatchObject({ serie: 6, riposiRimasti: 0 });
    expect(s.settimane[0]!.map((g) => g.stato)).toEqual(['vale', 'vale', 'vale', 'vale', 'vale', 'riposo', 'riposo']);
    expect(stati(s)).toEqual(['riposo', 'riposo', 'vale', 'futuro', 'futuro', 'futuro', 'futuro']);
    // Di lunedì, prima di rispondere, i riposi sono di nuovo 2.
    expect(serie(validi(piu(LUN, 4)), `${piu(LUN, 7)}T10:00:00Z`)).toMatchObject({ serie: 1, riposiRimasti: 2 });
  });
  it('cambio d’anno', () => {
    // 2026-12-28 è lunedì: la settimana arriva al 3 gennaio 2027.
    const s = serie(validi('2026-12-30', '2026-12-31', '2027-01-02'), '2027-01-02T18:00:00Z');
    expect(s).toMatchObject({ serie: 3, totale: 3, riposiRimasti: 1 });
    expect(s.settimane[0]!.map((g) => g.giorno)).toEqual(['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03']);
  });
  it('chi aggiorna dalla versione 1: i giorni con meno di 5 risposte non valgono', () => {
    const s = serie([...validi(LUN), ...ev(piu(LUN, 1), 1), ...ev(piu(LUN, 2), 4), ...ev(piu(LUN, 3), 1)], `${piu(LUN, 4)}T10:00:00Z`);
    expect(s).toMatchObject({ serie: 0, totale: 1 });
  });
  it('«Impara» interrotto prima del richiamo finale: nessuna risposta salvata, il giorno non vale', () => {
    expect(serie(eventiDiStudio({}), `${LUN}T10:00:00Z`)).toMatchObject({ valeOggi: false, fatte: 0 });
  });
});

describe('date, fusi e orologi', () => {
  it('ora legale che finisce (25 ore) e che comincia (23 ore): un giorno vale uno', () => {
    const e = [...ev('2026-10-24', 5, '21:30'), ...ev('2026-10-25', 5, '22:30'), ...ev('2026-10-26', 5, '22:30')];
    expect(serie(e, '2026-10-26T22:45:00Z')).toMatchObject({ serie: 3, totale: 3 });
    const m = [...ev('2027-03-26', 5, '23:30'), ...ev('2027-03-27', 5, '23:30'), ...ev('2027-03-28', 5, '22:30')];
    expect(serie(m, '2027-03-28T22:45:00Z')).toMatchObject({ serie: 3, totale: 3 });
  });
  it('mezzanotte: 23:59 e 00:01 sono due giorni', () => {
    const e = [...ev(LUN, 5, '22:59'), ...ev(LUN, 5, '23:01')];
    expect(serie(e, `${piu(LUN, 1)}T10:00:00Z`)).toMatchObject({ serie: 2, fatte: 5 });
  });
  it('cambio di fuso: chi ha `day` non si sposta, la versione 1 si rilegge', () => {
    const conDay = ev(LUN, 5, '02:00').map((e) => ({ ...e, day: LUN }));
    const senza = ev(LUN, 5, '02:00');
    const now = `${LUN}T03:00:00Z`;
    expect(serie(conDay, now, 'America/New_York')).toMatchObject({ oggi: piu(LUN, -1), totale: 0 });
    expect(serie(conDay, `${piu(LUN, 1)}T03:00:00Z`, 'America/New_York')).toMatchObject({ oggi: LUN, valeOggi: true });
    expect(serie(senza, now, 'America/New_York')).toMatchObject({ oggi: piu(LUN, -1), valeOggi: true });
    // Volando verso ovest lo stesso giorno riceve risposte in due momenti: si sommano.
    const due = [...ev(LUN, 3, '05:00'), ...ev(piu(LUN, 1), 2, '02:00')].map((e) => ({ ...e, day: LUN }));
    expect(serie(due, `${piu(LUN, 1)}T03:00:00Z`, 'America/New_York').fatte).toBe(5);
    // Nepal: +5:45, il confine cade a un quarto d'ora.
    const n = [...ev(LUN, 5, '18:14'), ...ev(LUN, 5, '18:15')];
    expect(serie(n, `${LUN}T19:00:00Z`, 'Asia/Kathmandu')).toMatchObject({ serie: 2, fatte: 5 });
  });
  it('orologio avanti e poi corretto: i giorni dopo oggi si ignorano, poi tornano', () => {
    const e = [...validi(LUN, piu(LUN, 5)), { ts: 'rotta', peso: 5 }];
    expect(serie(e, `${LUN}T18:00:00Z`)).toMatchObject({ serie: 1, totale: 1 });
    expect(serie(e, `${piu(LUN, 5)}T18:00:00Z`).totale).toBe(2);
  });
  it('orologio indietro: si riempie un giorno passato', () => {
    const e = validi(LUN, piu(LUN, 2), piu(LUN, 3), piu(LUN, 4));
    expect(serie(e, `${piu(LUN, 4)}T18:00:00Z`).serie).toBe(4);
    expect(serie([...e, ...validi(piu(LUN, 1))], `${piu(LUN, 4)}T18:00:00Z`)).toMatchObject({ serie: 5, riposiRimasti: 2 });
  });
});

it('uguale a un calcolo ingenuo su date casuali', () => {
  let k = 0;
  const rnd = (): number => fnv1a32(`caso ${k++}`) / 4294967296;
  const lunediDi = (g: string): string => giornoPrima(g, (new Date(`${g}T00:00:00Z`).getUTCDay() + 6) % 7);
  for (let prova = 0; prova < 300; prova++) {
    const fuso = [ROMA, 'Australia/Lord_Howe', 'America/Santiago'][prova % 3]!;
    const base = Date.parse('2026-12-01T00:00:00Z');
    const quota = 0.3 + 0.7 * rnd();
    const eventi: EventoStudio[] = [];
    for (let d = 0; d < 60; d++) {
      if (rnd() > quota) continue;
      const ts = new Date(base + (d + rnd()) * 86_400_000).toISOString();
      for (let i = 0; i < (rnd() < 0.85 ? 5 : 2); i++) eventi.push({ ts, peso: 1 });
    }
    const now = new Date(base + Math.floor(rnd() * 70) * 86_400_000);
    const oggi = localDay(now, fuso);
    const conta = new Map<string, number>();
    for (const e of eventi) { const g = localDay(Date.parse(e.ts), fuso); conta.set(g, (conta.get(g) ?? 0) + 1); }
    const buoni = [...conta].filter(([g, n]) => n >= 5 && g <= oggi).map(([g]) => g).sort();
    // Da un inizio, la serie si rompe al primo giorno che è la terza assenza della sua settimana; poi riparte dal giorno valido dopo.
    let inizio = buoni[0];
    let attesa = 0;
    while (inizio !== undefined) {
      const assenze = new Map<string, number>();
      let rotta: string | undefined;
      attesa = 0;
      for (let g = inizio; g <= oggi && !rotta; g = piu(g, 1)) {
        if (buoni.includes(g)) attesa++;
        else if (g !== oggi) {
          const n = (assenze.get(lunediDi(g)) ?? 0) + 1;
          assenze.set(lunediDi(g), n);
          if (n > 2) rotta = g;
        }
      }
      if (!rotta) break;
      attesa = 0;
      inizio = buoni.find((g) => g > rotta!);
    }
    const s = calcolaSerie({ eventi, now, timeZone: fuso });
    expect([s.serie, s.totale], `prova ${prova}`).toEqual([attesa, buoni.length]);
  }
});

it('40.000 eventi entro 100 ms, con e senza il giorno salvato', () => {
  const base = Date.parse('2026-01-01T00:00:00Z');
  const fai = (conDay: boolean): EventoStudio[] => Array.from({ length: 40_000 }, (_, i) => {
    const ts = new Date(base + Math.floor(i / 110) * 86_400_000 + (i % 110) * 20_000).toISOString();
    return conDay ? { ts, peso: 1, day: ts.slice(0, 10) } : { ts, peso: 1 };
  });
  for (const eventi of [fai(true), fai(false)]) {
    calcolaSerie({ eventi: eventi.slice(0, 10), now: new Date(base), timeZone: ROMA });
    const da = performance.now();
    const s = calcolaSerie({ eventi, now: new Date('2026-12-30T12:00:00Z'), timeZone: ROMA, settimane: 5 });
    expect(performance.now() - da).toBeLessThan(100);
    expect(s.totale).toBeGreaterThan(300);
  }
});
