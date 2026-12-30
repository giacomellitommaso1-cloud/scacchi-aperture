// V2-033: una scheda ripassata mentre l'orologio era avanti non resta con la scadenza lontana.
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import { buildPlan, createFsrsScheduler, scadenza } from '../core/srs';
import { openStorage } from '../storage';
import { alberoFinto } from '../core/srs/alberi-finti';
import { indicizza } from './indice';
import { preparaPiano } from './piano';
import { postoLibero } from './saputa';
import { calcolaStatistiche } from './statistiche';

const AVANTI = new Date('2027-03-10T09:00:00Z');
const VERO = new Date('2026-03-10T09:00:00Z');
const f = createFsrsScheduler();
const ALBERO = alberoFinto('o', ['e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3 f8c5', 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4']);

describe('ultimo ripasso nel futuro', () => {
  const vecchia = f.review(f.newCard('w:x', 'e2e4', AVANTI), 'good', AVANTI).card;

  it('è da ripassare adesso, dopo gli arretrati veri; senza futuro la scadenza è quella salvata', () => {
    expect(scadenza(vecchia, VERO)).toBe(VERO.getTime());
    expect(scadenza(vecchia, AVANTI)).toBe(Date.parse(vecchia.due));
    const arretrata = { ...f.newCard('w:y', 'd2d4', VERO), due: '2026-03-01T09:00:00Z', scheduled_days: 3 };
    const piano = buildPlan({ cards: [vecchia, arretrata], newCandidates: [], reach: {}, now: VERO, timeZone: 'UTC' });
    expect(piano.reviews).toEqual(['w:y', 'w:x']);
  });

  it('ripassata di nuovo: storia e stabilità restano, la data torna quella vera e non è più in coda', () => {
    const { card } = f.review(vecchia, 'good', VERO);
    expect(card).toMatchObject({ reps: vecchia.reps + 1, lapses: vecchia.lapses, last_review: VERO.toISOString() });
    expect(card.stability).toBeGreaterThanOrEqual(vecchia.stability);
    expect(Date.parse(card.due)).toBeGreaterThan(VERO.getTime());
    expect(Date.parse(card.due)).toBeLessThan(AVANTI.getTime());
    expect(scadenza(card, VERO)).toBe(Date.parse(card.due));
  });

  it('piano e statistiche: la scheda torna in coda e le risposte datate avanti non consumano il tetto di oggi', async () => {
    const storage = await openStorage({ factory: new IDBFactory(), name: 'orologio' });
    const [primo] = indicizza([ALBERO]).values();
    const id = primo!.cardId;
    const { card, log } = f.review(f.newCard(id, primo!.uci, AVANTI), 'good', AVANTI);
    await storage.recordReview(card, { cardId: id, ts: AVANTI.toISOString(), rating: 1, answerUci: primo!.uci, correct: false, hintUsed: false, ms: 1000, log });
    const oggi = await preparaPiano({ storage, alberi: [ALBERO], now: VERO, timeZone: 'UTC' });
    expect(oggi.piano.reviews).toEqual([id]);
    expect(oggi.daRiproporre).toEqual({ ripassi: [], nuove: [] });
    expect(oggi.piano.news.length).toBeGreaterThan(0);
    const stat = await calcolaStatistiche({ storage, alberi: [ALBERO], now: VERO, timeZone: 'UTC' });
    expect(stat.daRipassare).toBe(1);
  });
});

describe('tolleranza dell’orologio', () => {
  const t = VERO.getTime();
  const scheda = (ms: number) => ({ due: '2026-04-01T09:00:00.000Z', last_review: new Date(t + ms).toISOString() });

  it('secondi o poche ore avanti: la scheda appena ripassata non torna; «futuro» solo oltre 24 ore', () => {
    for (const ms of [2000, 3_600_000, 86_400_000]) expect(scadenza(scheda(ms), VERO), `${ms}`).toBe(Date.parse('2026-04-01T09:00:00.000Z'));
    expect(scadenza(scheda(86_400_001), VERO)).toBe(t);
  });
});

describe('scaglionamento', () => {
  it('i ripassi datati nei giorni a venire non spostano il posto', async () => {
    const storage = await openStorage({ factory: new IDBFactory(), name: 'posto' });
    const registra = async (cardId: string, ts: Date, posto: number): Promise<void> => {
      const { card, log } = f.review(f.newCard(cardId, 'e2e4', ts), 'good', ts);
      await storage.recordReview(card, { cardId, ts: ts.toISOString(), rating: 3, answerUci: 'e2e4', correct: true, hintUsed: false, ms: 1, log: { ...log, partenza: 1, posto } });
    };
    const [a, b] = [...indicizza([ALBERO]).values()];
    await registra(a!.cardId, VERO, 1);
    await registra(b!.cardId, AVANTI, 5);
    expect(await postoLibero(storage, VERO, 'UTC')).toBe(2);
  });
});
