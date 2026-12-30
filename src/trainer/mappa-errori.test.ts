import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it, vi } from 'vitest';
import type { Card, Review } from '../core/model/types';
import { createFsrsScheduler } from '../core/srs';
import { openStorage } from '../storage';
import { alberoFinto, idFinto } from '../core/srs/alberi-finti';
import { calcolaMappaErrori, daAllenare, type OpzioniMappa } from './mappa-errori';
import { pianoMirato, preparaPiano } from './piano';
import { creaSessione } from './sessione';

const A = alberoFinto('aa', ['e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3']);
const NERO = alberoFinto('nn', ['e2e4 c7c5 g1f3 d7d6'], 'b');
const P1 = idFinto('w'), P2 = idFinto('w', 'e2e4', 'e7e5'), P3 = idFinto('w', 'e2e4', 'e7e5', 'g1f3', 'b8c6');
const N1 = idFinto('b', 'e2e4');
const MOSSE: Record<string, string> = { [P1]: 'e2e4', [P2]: 'g1f3', [P3]: 'f1c4', [N1]: 'c7c5' };
const t0 = new Date('2026-05-01T09:00:00Z');
const scheda = (id: string, uci = MOSSE[id]!): Card => ({ ...createFsrsScheduler().newCard(id, uci, t0), createdAt: t0.toISOString(), updatedAt: t0.toISOString(), deleted: false });
let n = 0;
function r(cardId: string, ts: string, sbagliata: string | null = null, extra: Partial<Review> = {}): Review {
  return { id: `r${n++}`, cardId, ts, rating: sbagliata ? 1 : 3, answerUci: sbagliata ?? MOSSE[cardId]!, correct: !sbagliata, hintUsed: false, ms: 1, deviceId: 'd', ...extra };
}
/** `n` risposte giuste, una al giorno all'indietro da fine maggio. */
const giuste = (id: string, quante: number): Review[] => Array.from({ length: quante }, (_, i) => r(id, new Date(Date.UTC(2026, 4, 28 - i, 10)).toISOString()));
const calcola = (reviews: Review[], extra: Partial<OpzioniMappa> = {}) => calcolaMappaErrori({
  alberi: [A, NERO], cards: [P1, P2, P3, N1].map((id) => scheda(id)), reviews, now: new Date('2026-05-30T12:00:00Z'), timeZone: 'Europe/Rome', ...extra,
});
const errori = (id: string, mossa = 'a2a3') => [r(id, '2026-05-29T10:00:00Z', mossa), r(id, '2026-05-30T10:00:00Z', mossa)];

describe('mappa degli errori', () => {
  it('zero dati', () => {
    expect(calcola([])).toEqual({ risposte: 0, sufficiente: false, aperture: [], apertureConPocheRisposte: 2, posizioni: [] });
  });
  it('soglia totale 20: appena sotto e appena sopra', () => {
    const base = [...errori(P1), ...giuste(P2, 17)];
    expect(calcola(base)).toMatchObject({ risposte: 19, sufficiente: false, posizioni: [], aperture: [] });
    const sopra = calcola([...base, ...giuste(P3, 1)]);
    expect(sopra).toMatchObject({ risposte: 20, sufficiente: true });
    expect(sopra.posizioni).toEqual([expect.objectContaining({ cardId: P1, giocata: 'a2a3', volteGiocata: 2, giusta: 'e2e4', errori: 2, risposte: 2 })]);
    expect(sopra.aperture).toEqual([{ alberoId: 'aa', errori: 2, risposte: 20 }]);
    expect(daAllenare(sopra)).toEqual([P1]);
  });
  it('apertura: 9 risposte no, 10 sì; posizione: 1 errore no, 2 sì', () => {
    const nove = calcola([...giuste(P2, 20), ...giuste(N1, 9), r(P1, '2026-05-30T10:00:00Z', 'a2a3')]);
    expect(nove.aperture.map((a) => a.alberoId)).toEqual(['aa']);
    expect(nove.apertureConPocheRisposte).toBe(1);
    expect(nove.posizioni).toEqual([]);
    expect(calcola([...giuste(P2, 20), ...giuste(N1, 10)]).aperture).toHaveLength(2);
  });
  it('due errori nello stesso giorno locale contano uno; a cavallo di mezzanotte due', () => {
    const g = giuste(P2, 20);
    const stesso = [r(P1, '2026-05-29T10:00:00Z', 'a2a3'), r(P1, '2026-05-29T11:00:00Z', 'a2a3')];
    expect(calcola([...g, ...stesso]).posizioni).toEqual([]);
    const notte = [r(P1, '2026-05-28T21:59:00Z', 'a2a3'), r(P1, '2026-05-28T22:01:00Z', 'a2a3')];
    expect(calcola([...g, ...notte]).posizioni).toHaveLength(1);
    expect(calcola([...g, ...notte], { timeZone: 'America/New_York' }).posizioni).toEqual([]);
  });
  it('alternativa, nonGiudicata, passaggio e partenza non contano, e la risposta dopo nello stesso giorno neppure', () => {
    for (const k of ['alternativa', 'nonGiudicata', 'passaggio', 'partenza']) {
      const x = [r(P1, '2026-05-29T10:00:00Z', 'a2a3', { log: { [k]: 1 } }), r(P1, '2026-05-29T10:05:00Z', 'a2a3')];
      expect(calcola(x).risposte).toBe(0);
    }
  });
  it('mossa attesa cambiata: la scheda vecchia e le risposte di prima non contano', () => {
    const g = giuste(P2, 20);
    expect(calcola([...g, ...errori(P1)], { cards: [scheda(P1, 'd2d4'), scheda(P2)] }).posizioni).toEqual([]);
    expect(calcola([r(P1, '2026-05-29T10:00:00Z', null, { answerUci: 'd2d4' })]).risposte).toBe(0);
  });
  it('periodo di 30 giorni, giorni futuri (orologio indietro), colore e filtro per apertura', () => {
    const g = giuste(P2, 20);
    const vecchi = [r(P1, '2026-04-30T10:00:00Z', 'a2a3'), r(P1, '2026-05-01T10:00:00Z', 'a2a3')];
    expect(calcola([...g, ...vecchi]).posizioni).toEqual([]); // il 30 aprile è il 31° giorno
    expect(calcola([...g, ...vecchi], { periodo: 'sempre' }).posizioni).toHaveLength(1);
    expect(calcola([r(P1, '2026-06-02T10:00:00Z', 'a2a3')]).risposte).toBe(0);
    const tutti = [...g, ...errori(P1), ...errori(N1, 'e7e5'), ...giuste(N1, 8)];
    expect(calcola(tutti, { colore: 'b' })).toMatchObject({ risposte: 10, sufficiente: false });
    expect(calcola(tutti, { alberoId: 'nn' }).posizioni.map((p) => p.cardId)).toEqual([N1]);
  });
  it('«che cosa gioco invece»: la più frequente, a parità la più recente', () => {
    const x = ['a2a3', 'h2h3', 'a2a3', 'h2h3'].map((m, i) => r(P1, `2026-05-2${i}T10:00:00Z`, m));
    expect(calcola([...giuste(P2, 20), ...x]).posizioni[0]).toMatchObject({ giocata: 'h2h3', volteGiocata: 2 });
  });
});

describe('mappa degli errori: costo', () => {
  it('le risposte fuori dal periodo non costano conversioni di data', () => {
    // Mille risposte di tre mesi prima, a due ore l'una dall'altra.
    const vecchie = Array.from({ length: 1000 }, (_, i) => r(P1, new Date(Date.UTC(2026, 0, 1) + i * 7_200_000).toISOString()));
    const spia = vi.spyOn(Intl.DateTimeFormat.prototype, 'formatToParts');
    const m = calcola([...vecchie, ...errori(P1)]);
    expect(m.risposte).toBe(2);
    expect(spia.mock.calls.length).toBeLessThan(10);
    spia.mockRestore();
  });
});

describe('allenamento mirato', () => {
  it('solo posizioni studiate, anche non in scadenza, senza nuove; il ripasso si registra', async () => {
    const ora = new Date('2026-05-30T12:00:00Z');
    const storage = await openStorage({ factory: new IDBFactory(), name: 'mirato', now: () => ora });
    for (const id of [P1, P2]) await storage.cards.put({ ...scheda(id), due: '2026-09-01T00:00:00Z' });
    const oggi = await preparaPiano({ storage, alberi: [A], now: ora, timeZone: 'Europe/Rome' });
    const mirato = pianoMirato(oggi, [P2, P3, P2, 'x']);
    expect(mirato.piano).toMatchObject({ reviews: [P2], news: [], overflowNews: [] });
    const s = creaSessione({
      storage, alberi: [A], oggi: mirato, modo: 'ripassa', motore: null, timeZone: 'Europe/Rome', now: () => ora,
      dati: { posizione: async () => null, confutazioni: async () => null },
    });
    for (let i = 0; i < 3; i++) {
      const x = s.stato();
      if (x.fase === 'domanda') await s.rispondi(MOSSE[x.passo.cardId]!);
      else if (x.fase !== 'fine') s.avanti();
    }
    expect((await storage.reviews.list()).map((v) => v.cardId)).toEqual([P2]);
    expect(pianoMirato(oggi, []).minuti).toBe(0);
  });
});
