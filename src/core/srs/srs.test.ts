import { describe, expect, it } from 'vitest';
import { buildPlan, createFsrsScheduler, nuoveMassime, passaggiDaGiocare, endOfLocalDay, estimateMinutes, extendPlan, gradeFor, localDay, requeueAfterAgain, startOfLocalDay, timePerCard } from './index';
import { validateCard } from '../model';
import type { Card } from '../model/types';
import { SRS } from '../params';

const ROME = 'Europe/Rome', UTC = 'UTC';
const d = (s: string) => new Date(s);
const iso = (x: Date) => x.toISOString();
const KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';

describe('giorno locale', () => {
  it('UTC: mezzanotte del giorno dopo', () => {
    expect(iso(endOfLocalDay(d('2026-12-18T10:00:00Z'), UTC))).toBe('2026-12-19T00:00:00.000Z');
    expect(iso(startOfLocalDay(d('2026-12-18T10:00:00Z'), UTC))).toBe('2026-12-18T00:00:00.000Z');
  });
  it('ora locale invernale (Roma, +1)', () => {
    expect(iso(endOfLocalDay(d('2026-12-18T10:00:00Z'), ROME))).toBe('2026-12-18T23:00:00.000Z');
    expect(iso(startOfLocalDay(d('2026-12-18T10:00:00Z'), ROME))).toBe('2026-12-17T23:00:00.000Z');
  });
  it('ora locale estiva (Roma, +2)', () => {
    expect(iso(endOfLocalDay(d('2026-07-10T12:00:00Z'), ROME))).toBe('2026-07-10T22:00:00.000Z');
  });
  it('23:30 UTC è già il giorno dopo a Roma', () => {
    expect(localDay(d('2026-12-17T23:30:00Z'), ROME)).toBe('2026-12-18');
    expect(localDay(d('2026-12-17T23:30:00Z'), UTC)).toBe('2026-12-17');
    expect(iso(endOfLocalDay(d('2026-12-17T23:30:00Z'), ROME))).toBe('2026-12-18T23:00:00.000Z');
  });
  it('esattamente a mezzanotte: l\'istante appartiene al giorno che inizia', () => {
    const m = d('2026-12-17T23:00:00Z');
    expect(iso(startOfLocalDay(m, ROME))).toBe('2026-12-17T23:00:00.000Z');
    expect(iso(endOfLocalDay(m, ROME))).toBe('2026-12-18T23:00:00.000Z');
    const prima = d('2026-12-17T22:59:59.999Z');
    expect(iso(endOfLocalDay(prima, ROME))).toBe('2026-12-17T23:00:00.000Z');
  });
  it('cambio all\'ora legale: il giorno dura 23 ore (29 marzo 2026)', () => {
    const now = d('2026-03-29T10:00:00Z');
    const s = startOfLocalDay(now, ROME), e = endOfLocalDay(now, ROME);
    expect(iso(s)).toBe('2026-03-28T23:00:00.000Z');
    expect(iso(e)).toBe('2026-03-29T22:00:00.000Z');
    expect((e.getTime() - s.getTime()) / 3_600_000).toBe(23);
  });
  it('ritorno all\'ora solare: il giorno dura 25 ore (25 ottobre 2026)', () => {
    const now = d('2026-10-25T10:00:00Z');
    const s = startOfLocalDay(now, ROME), e = endOfLocalDay(now, ROME);
    expect(iso(s)).toBe('2026-10-24T22:00:00.000Z');
    expect(iso(e)).toBe('2026-10-25T23:00:00.000Z');
    expect((e.getTime() - s.getTime()) / 3_600_000).toBe(25);
  });
  it('fuso con mezz\'ora (Kolkata, +5:30) e fuso a ovest (New York, -5)', () => {
    expect(iso(endOfLocalDay(d('2026-12-18T20:00:00Z'), 'Asia/Kolkata'))).toBe('2026-12-19T18:30:00.000Z');
    expect(iso(endOfLocalDay(d('2026-12-18T03:00:00Z'), 'America/New_York'))).toBe('2026-12-18T05:00:00.000Z');
  });
  it('fuso inesistente: errore chiaro', () => {
    expect(() => endOfLocalDay(d('2026-12-18T10:00:00Z'), 'Mondo/Niente')).toThrow(RangeError);
  });
});

describe('voti', () => {
  it('Good, Hard, Again secondo SPEC 3.13', () => {
    expect(gradeFor({ correct: true, firstTry: true, hintUsed: false })).toBe('good');
    expect(gradeFor({ correct: true, firstTry: true, hintUsed: true })).toBe('hard');
    expect(gradeFor({ correct: true, firstTry: false, hintUsed: false })).toBe('hard');
    expect(gradeFor({ correct: false, firstTry: true, hintUsed: false })).toBe('again');
  });
});

describe('Scheduler ts-fsrs', () => {
  const s = createFsrsScheduler();
  const t0 = d('2026-12-18T10:00:00Z');
  const days = (c: Card, from: Date) => (Date.parse(c.due) - from.getTime()) / 86_400_000;

  it('scheda nuova valida per il modello e dovuta subito', () => {
    const c = s.newCard(`w:${KEY}`, 'e2e4', t0);
    expect(validateCard(c)).toEqual([]);
    expect(c.state).toBe(0);
    expect(c.due).toBe(iso(t0));
    expect(c.suspended).toBe(false);
  });
  it('le schede dopo ogni voto restano valide e la scheda in ingresso non cambia', () => {
    const c = s.newCard(`w:${KEY}`, 'e2e4', t0);
    const copia = structuredClone(c);
    for (const g of ['good', 'hard', 'again'] as const) {
      const r = s.review(c, g, t0);
      expect(validateCard(r.card)).toEqual([]);
      expect(r.card.updatedAt).toBe(iso(t0));
      expect(r.card.last_review).toBe(iso(t0));
      expect(r.card.reps).toBe(1);
      expect(r.log['review']).toBe(iso(t0));
    }
    expect(c).toEqual(copia);
  });
  it('senza passi brevi: ogni voto dà un intervallo in giorni interi (>= 1) e Good >= Hard >= Again', () => {
    const c = s.newCard(`w:${KEY}`, 'e2e4', t0);
    const [a, h, g] = (['again', 'hard', 'good'] as const).map((x) => days(s.review(c, x, t0).card, t0)) as [number, number, number];
    expect(a).toBeGreaterThanOrEqual(1);
    expect(h).toBeGreaterThanOrEqual(a);
    expect(g).toBeGreaterThan(h);
    for (const v of [a, h, g]) expect(Number.isInteger(v)).toBe(true);
  });
  it('fuzz spento: stesso risultato a ogni esecuzione', () => {
    const c = s.newCard(`w:${KEY}`, 'e2e4', t0);
    const r1 = s.review(c, 'good', t0).card, r2 = createFsrsScheduler().review(c, 'good', t0).card;
    expect(r1).toEqual(r2);
  });
  it('Again su scheda matura: lapses +1 e intervallo più corto', () => {
    let c = s.newCard(`w:${KEY}`, 'e2e4', t0), now = t0;
    for (let i = 0; i < 4; i++) { c = s.review(c, 'good', now).card; now = d(c.due); }
    expect(c.state).toBe(2);
    const before = c.scheduled_days;
    const r = s.review(c, 'again', now).card;
    expect(r.lapses).toBe(1);
    expect(r.scheduled_days).toBeLessThan(before);
  });
  it('intervallo massimo 365 giorni', () => {
    let c = s.newCard(`w:${KEY}`, 'e2e4', t0), now = t0;
    for (let i = 0; i < 25; i++) { c = s.review(c, 'good', now).card; now = d(c.due); }
    expect(c.scheduled_days).toBe(SRS.maximumIntervalDays);
    expect(days(c, d(c.last_review!))).toBe(365);
  });
  it('ritenzione 0,9: l\'intervallo di una scheda in revisione è circa la stabilità', () => {
    let c = s.newCard(`w:${KEY}`, 'e2e4', t0), now = t0;
    for (let i = 0; i < 3; i++) { c = s.review(c, 'good', now).card; now = d(c.due); }
    expect(Math.abs(c.scheduled_days - c.stability)).toBeLessThanOrEqual(1);
  });
});

describe('piano di oggi', () => {
  const s = createFsrsScheduler();
  const now = d('2026-12-18T10:00:00Z'); // Roma: la mezzanotte è 2026-12-18T23:00Z
  const card = (id: string, due: string, extra: Partial<Card> = {}): Card => ({ ...s.newCard(id, 'e2e4', now), due, ...extra });
  const base = { newCandidates: [], reach: {}, now, timeZone: ROME } as const;

  it('include le scadute fino alla mezzanotte locale (esclusa) e non le successive', () => {
    const p = buildPlan({ ...base, cards: [
      card('a', '2026-12-17T08:00:00Z'), card('b', '2026-12-18T22:59:59.999Z'), card('c', '2026-12-18T23:00:00.000Z'), card('d', '2026-12-25T00:00:00Z'),
    ] });
    expect(p.reviews).toEqual(['a', 'b']);
  });
  it('la stessa scheda delle 23:30Z è di oggi in UTC ma non a Roma (00:30 del giorno dopo)', () => {
    const cards = [card('x', '2026-12-18T23:30:00Z')];
    expect(buildPlan({ ...base, cards, timeZone: UTC }).reviews).toEqual(['x']);
    expect(buildPlan({ ...base, cards, timeZone: ROME }).reviews).toEqual([]);
    expect(buildPlan({ ...base, cards: [card('y', '2026-12-18T22:30:00Z')], timeZone: ROME }).reviews).toEqual(['y']);
  });
  it('ordine: scadenza, poi reach più alto, poi id', () => {
    const p = buildPlan({ ...base, cards: [
      card('c', '2026-12-18T09:00:00Z'), card('a', '2026-12-18T08:00:00Z'), card('b', '2026-12-18T09:00:00Z'), card('z', '2026-12-18T09:00:00Z'),
    ], reach: { b: 0.5, c: 0.9, z: 0.9 } });
    expect(p.reviews).toEqual(['a', 'c', 'z', 'b']);
  });
  it('limiti di default 5 nuove e 100 ripassi; il resto resta in coda', () => {
    const cards = Array.from({ length: 120 }, (_, i) => card(`c${String(i).padStart(3, '0')}`, '2026-12-18T08:00:00Z'));
    const newCandidates = Array.from({ length: 15 }, (_, i) => ({ id: `n${i}`, reach: 1 - i / 100 }));
    const p = buildPlan({ ...base, cards, newCandidates });
    expect(p.reviews).toHaveLength(100);
    expect(p.overflowReviews).toHaveLength(20);
    expect(p.news).toEqual(newCandidates.slice(0, 5).map((x) => x.id));
    expect(p.overflowNews).toHaveLength(10);
  });
  it('limiti modificabili, anche a zero', () => {
    const cards = [card('a', '2026-12-18T08:00:00Z'), card('b', '2026-12-18T08:00:00Z')];
    const newCandidates = [{ id: 'n1', reach: 1 }, { id: 'n2', reach: 1 }, { id: 'n3', reach: 1 }];
    const p = buildPlan({ ...base, cards, newCandidates, dailyNew: 2, dailyReviews: 1 });
    expect([p.reviews.length, p.news.length]).toEqual([1, 2]);
    const z = buildPlan({ ...base, cards, newCandidates, dailyNew: 0, dailyReviews: 0 });
    expect([z.reviews.length, z.news.length]).toEqual([0, 0]);
  });
  it('le nuove: nell’ordine dato (quello delle tappe) e meno quelle già iniziate oggi', () => {
    const newCandidates = [{ id: 'p' }, { id: 'q' }, { id: 'r' }, { id: 's' }];
    expect(buildPlan({ ...base, cards: [], newCandidates, dailyNew: 3 }).news).toEqual(['p', 'q', 'r']);
    const p = buildPlan({ ...base, cards: [], newCandidates, dailyNew: 3, newStartedToday: 2 });
    expect(p.news).toEqual(['p']);
    expect(p.overflowNews).toEqual(['q', 'r', 's']);
    expect(buildPlan({ ...base, cards: [], newCandidates, dailyNew: 3, newStartedToday: 5 }).news).toEqual([]);
  });
  it('schede sospese o cancellate non entrano', () => {
    const p = buildPlan({ ...base, cards: [card('a', '2026-12-18T08:00:00Z', { suspended: true }), card('b', '2026-12-18T08:00:00Z', { deleted: true }), card('c', '2026-12-18T08:00:00Z')] });
    expect(p.reviews).toEqual(['c']);
  });
  it('il giorno del cambio d\'ora la mezzanotte è quella vera (29 marzo, Roma)', () => {
    const n = d('2026-03-29T10:00:00Z');
    const p = buildPlan({ ...base, now: n, cards: [card('a', '2026-03-29T21:59:00Z'), card('b', '2026-03-29T22:00:00Z')] });
    expect(p.reviews).toEqual(['a']);
  });
  it('fermarsi prima: il piano non cambia i dati; andare oltre: extendPlan, ripetibile', () => {
    const cards = Array.from({ length: 5 }, (_, i) => card(`c${i}`, '2026-12-18T08:00:00Z'));
    const newCandidates = [{ id: 'n1', reach: 1 }, { id: 'n2', reach: 0.5 }];
    const t = { review: 60, new: 60, pass: 3 };
    const p = buildPlan({ ...base, cards, newCandidates, dailyReviews: 1, dailyNew: 0 });
    const e1 = extendPlan(p, t, 3); // 3 minuti = 3 ripassi
    expect(e1.reviews).toEqual(['c0', 'c1', 'c2', 'c3']);
    expect(p.reviews).toEqual(['c0']);
    const e2 = extendPlan(e1, t, 3); // 1 ripasso + 2 nuove
    expect(e2.reviews).toHaveLength(5);
    expect(e2.news).toEqual(['n1', 'n2']);
    expect(e2.overflowReviews).toEqual([]);
    expect(extendPlan(e2, t).news).toEqual(['n1', 'n2']);
  });
});

describe('tempi e coda', () => {
  it('stima in minuti per eccesso, con i valori di partenza', () => {
    const t = timePerCard([]);
    expect(t).toEqual({ review: 20, new: 60, pass: 3 });
    expect(estimateMinutes(3, 0, t)).toBe(1);
    expect(estimateMinutes(4, 0, t)).toBe(2);
    expect(estimateMinutes(0, 0, t)).toBe(0);
  });
  const risposta = (cardId: string, ms: number, sbagliata = false, giorno = '2026-12-18') => ({ cardId, giorno, ms, sbagliata });
  const venti = Array.from({ length: 20 }, (_, i) => risposta(`c${i}`, 10_000));
  it('costo personale di un ripasso solo con almeno 20 schede-giorno', () => {
    expect(timePerCard(venti.slice(0, 19)).review).toBe(20);
    expect(timePerCard(venti)).toEqual({ review: 10, new: 60, pass: 3 });
    // La stessa scheda in un altro giorno è un'altra scheda-giorno.
    expect(timePerCard([...venti.slice(0, 19), risposta('c0', 10_000, false, '2026-12-19')]).review).toBe(10);
  });
  it('ripetizioni ed errori dello stesso giorno pesano sulla loro scheda', () => {
    // Una delle 20 sbagliata (10 s + 25 di spiegazione) e rifatta (10 s): 35 s in più divisi per 20.
    expect(timePerCard([risposta('c0', 10_000, true), ...venti]).review).toBe((21 * 10 + 25) / 20);
  });
  it('una dimenticanza in un passaggio pesa sulle schede in scadenza, senza contarne una in più', () => {
    expect(timePerCard([...venti, { ...risposta('altra', 5_000, true), passaggio: true }, risposta('altra', 5_000)]).review).toBe((20 * 10 + 5 + 25 + 5) / 20);
  });
  it('una risposta lasciata in sospeso conta al più un minuto', () => {
    expect(timePerCard([...venti.slice(1), risposta('c0', 3_600_000)]).review).toBe((19 * 10 + 60) / 20);
  });
  it('tempo di una nuova: mediana solo con almeno 20 campioni', () => {
    const ms = Array.from({ length: 20 }, (_, i) => (i + 1) * 1000);
    expect(timePerCard([], ms).new).toBe(10.5);
    expect(timePerCard([], ms.slice(0, 19)).new).toBe(60);
  });
  it('una scheda sbagliata torna dopo 3 posizioni', () => {
    expect(requeueAfterAgain(['a', 'b', 'c', 'd', 'e'], 'x')).toEqual(['a', 'b', 'c', 'x', 'd', 'e']);
  });
  it('con meno di 3 posizioni rimaste torna in fondo; non si duplica', () => {
    expect(requeueAfterAgain(['a', 'b'], 'x')).toEqual(['a', 'b', 'x']);
    expect(requeueAfterAgain([], 'x')).toEqual(['x']);
    expect(requeueAfterAgain(['a', 'x', 'b', 'c', 'd'], 'x')).toEqual(['a', 'b', 'c', 'x', 'd']);
  });
});

describe('ritocchi V1-030', () => {
  const s = createFsrsScheduler();
  const now = d('2026-12-18T10:00:00Z');
  const card = (id: string, due: string): Card => ({ ...s.newCard(id, 'e2e4', now), due });
  it('una scheda con due non valida resta nel piano, per prima', () => {
    const p = buildPlan({ cards: [card('ok', '2026-12-18T08:00:00Z'), card('rotta', 'non-una-data')], newCandidates: [], reach: {}, now, timeZone: ROME });
    expect(p.reviews).toEqual(['rotta', 'ok']);
  });
  it('una scheda cancellata con due non valida non rientra', () => {
    const c = { ...card('rotta', 'x'), deleted: true };
    expect(buildPlan({ cards: [c], newCandidates: [], reach: {}, now, timeZone: ROME }).reviews).toEqual([]);
  });
  it('now non valido: messaggio chiaro', () => {
    const bad = new Date(NaN);
    expect(() => localDay(bad, ROME)).toThrow(/Istante non valido/);
    expect(() => startOfLocalDay(bad, ROME)).toThrow(/Istante non valido/);
    expect(() => endOfLocalDay(bad, ROME)).toThrow(/Istante non valido/);
  });
  it('molti fusi diversi non rompono la cache', () => {
    for (let i = 0; i < 40; i++) localDay(now, `Etc/GMT${i % 12 === 0 ? '' : '+' + (i % 12)}`);
    expect(localDay(now, ROME)).toBe('2026-12-18');
  });
});

describe('tetto di tempo (SPEC_MEMORIA 10)', () => {
  const now = d('2026-03-10T12:00:00Z');
  const t = { review: 20, new: 60, pass: 3 };
  const c = (id: string, due: string, scheduled_days = 1) => ({ id, due, scheduled_days, deleted: false, suspended: false }) as Card;
  const nuove = ['n1', 'n2', 'n3', 'n4', 'n5'].map((id) => ({ id }));
  const piano = (cards: Card[], extra: Partial<Parameters<typeof buildPlan>[0]> = {}) =>
    buildPlan({ cards, newCandidates: nuove, reach: {}, now, timeZone: UTC, times: t, minutes: 5, dailyNew: 5, ...extra });
  const molte = (n: number) => Array.from({ length: n }, (_, i) => c(`c${String(i).padStart(2, '0')}`, '2026-03-10T00:00:00Z'));

  it('le nuove sono un massimo: 3, 5, 8, 10 per 5, 10, 20, 30 minuti', () => {
    expect([5, 10, 20, 30].map((m) => nuoveMassime(m))).toEqual([3, 5, 8, 10]);
    expect([nuoveMassime(), nuoveMassime(15), nuoveMassime(1)]).toEqual([5, 5, 3]);
    expect(piano([], { minutes: 30, dailyNew: undefined }).news).toHaveLength(5);
    expect(piano([], { minutes: 5, dailyNew: undefined }).news).toHaveLength(3);
  });
  it('prima i ripassi fino al tetto, il resto resta in coda e nessuna nuova', () => {
    const p = piano(molte(20));
    expect([p.reviews.length, p.overflowReviews.length, p.news.length, p.soloRipassi, p.seconds]).toEqual([15, 5, 0, true, 300]);
    expect(p.overflowNews).toHaveLength(5);
  });
  it('le nuove solo se avanza tempo per almeno 2', () => {
    expect(piano(molte(9)).news).toEqual(['n1', 'n2']); // 180 + 2 × 60 = 300
    const p = piano(molte(10)); // avanzano 100 secondi: per una sola
    expect([p.news.length, p.soloRipassi]).toEqual([0, true]);
    // Se ne resta una sola da fare, basta il tempo di quella.
    expect(piano(molte(12), { newStartedToday: 4 }).news).toEqual(['n1']);
    expect(piano([], { newStartedToday: 5 }).soloRipassi).toBe(false);
  });
  it('il tempo già speso oggi conta', () => {
    expect(piano(molte(20), { spentSeconds: 200 }).reviews).toHaveLength(5);
    expect(piano(molte(20), { spentSeconds: 500 }).reviews).toHaveLength(0);
  });
  it('i passaggi contano, una volta sola se il tratto è comune, e non per chi è già tra i ripassi', () => {
    const due = molte(3);
    expect(piano(due, { newCandidates: [], path: () => ['x', 'y'] }).seconds).toBe(3 * 20 + 2 * 3);
    // c00 è il passaggio di c01, ma è a sua volta un ripasso.
    expect(piano(due, { newCandidates: [], path: (id) => (id === 'c00' ? [] : ['c00']) }).seconds).toBe(60);
    expect(piano(due, { newCandidates: [], path: (id) => (id === 'c00' ? ['c01'] : []) }).seconds).toBe(60);
    const lungo = piano(molte(20), { path: (id) => [`${id}-a`, `${id}-b`, `${id}-c`] }); // 29 secondi a ripasso
    expect(lungo.reviews).toHaveLength(10);
  });
  it('le nuove costano quanto dice chi conosce le tappe', () => {
    expect(piano([], { newSeconds: (n) => n * 100 }).news).toHaveLength(3);
    expect(piano([], { newSeconds: (n) => n * 160 }).news).toHaveLength(0);
  });
  it('precedenza: ritardo rispetto all’intervallo, a parità la linea più frequente', () => {
    const cards = [c('lunga', '2026-03-01T00:00:00Z', 100), c('corta', '2026-03-09T00:00:00Z', 1), c('rara', '2026-03-10T00:00:00Z', 4), c('solita', '2026-03-10T00:00:00Z', 4)];
    expect(piano(cards, { reach: { solita: 0.5, rara: 0.1 } }).reviews).toEqual(['corta', 'solita', 'rara', 'lunga']);
  });
  it('senza tetto valgono solo i limiti di numero', () => {
    const p = piano(molte(40), { minutes: undefined });
    expect([p.reviews.length, p.news.length, p.soloRipassi]).toEqual([40, 5, false]);
  });
  it('passaggi ridotti: oltre 6 mosse sicure si giocano le ultime 3 e quelle non sicure', () => {
    const tratto = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'];
    expect(passaggiDaGiocare(tratto.slice(0, 6), () => true)).toEqual(tratto.slice(0, 6));
    expect(passaggiDaGiocare(tratto.slice(0, 7), () => true)).toEqual(['e', 'f', 'g']);
    expect(passaggiDaGiocare(tratto, (x) => x !== 'b')).toEqual(['b', 'g', 'h', 'i']);
    expect(passaggiDaGiocare(tratto, (x) => x > 'c')).toEqual(tratto); // sicure solo 6
  });
});
