// Statistiche con dati FINTI (alberi inventati per la prova, non contenuti).
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../core/chess';
import type { RepertoireTree, Review, TreeNode } from '../core/model/types';
import { INITIAL_FEN } from '../core/repertoire';
import { createFsrsScheduler } from '../core/srs';
import type { Grade } from '../core/srs';
import { openStorage } from '../storage';
import type { Storage } from '../storage';
import { calcolaStatistiche } from './index';

const key = (...m: string[]) => positionKey(m.reduce((f, u) => applicaUci(f, u), INITIAL_FEN));
const id = (...m: string[]) => `w:${key(...m)}`;
const nodo = (mosse: string[], parent: number | undefined, my?: string): TreeNode => ({
  key: key(...mosse), ply: mosse.length, reach: 1, ...(parent !== undefined ? { parent, via: mosse.at(-1)! } : {}),
  ...(my ? { my: { uci: my, rule: 'migliore' as const } } : {}),
});
/** Due linee: e4 e5 Cf3, ed e4 c5 Cf3. Tre posizioni da sapere. */
const albero: RepertoireTree = {
  id: 'finto', color: 'w', level: 2, params: {},
  nodes: [nodo([], undefined, 'e2e4'), nodo(['e2e4'], 0), nodo(['e2e4', 'e7e5'], 1, 'g1f3'), nodo(['e2e4', 'c7c5'], 1, 'g1f3')],
  metrics: { solidityCp: 0, popularity: 1, theoryLoad: 3, coverage5: 0, S: 1, T: 0 },
};
const ROOT = id(), E5 = id('e2e4', 'e7e5'), C5 = id('e2e4', 'c7c5');
const MOSSE: Record<string, string> = { [ROOT]: 'e2e4', [E5]: 'g1f3', [C5]: 'g1f3' };

const apri = () => openStorage({ factory: new IDBFactory() });
const scheduler = createFsrsScheduler();

/** Registra una risposta come fa la sessione. */
async function risposta(storage: Storage, cardId: string, ts: string, voto: Grade, extra: Partial<Review> = {}) {
  const t = new Date(ts);
  const vecchia = await storage.cards.get(cardId);
  const { card, log } = scheduler.review(vecchia ?? scheduler.newCard(cardId, MOSSE[cardId] ?? 'e2e4', t), voto, t);
  const corretta = voto !== 'again';
  await storage.recordReview(card, {
    cardId, ts, rating: corretta ? 3 : 1, answerUci: corretta ? card.uci : 'd2d4', correct: corretta, hintUsed: false, ms: 1000, log, ...extra,
  });
}
const calcola = (storage: Storage, now: string, timeZone = 'Europe/Rome', colore?: 'w' | 'b') =>
  calcolaStatistiche({ storage, alberi: [albero], now: new Date(now), timeZone, ...(colore ? { colore } : {}) });

describe('numeri', () => {
  it('senza risposte: vuote, tutto nuovo, 28 giorni a zero', async () => {
    const s = await calcola(await apri(), '2026-03-10T09:00:00Z');
    expect(s).toMatchObject({ vuote: true, lineeImparate: 0, lineeTotali: 2, daRipassare: 0, posizioniNuove: 3, erroriFrequenti: [] });
    expect(s.giorni).toHaveLength(28);
    expect(s.giorni[0]!.giorno).toBe('2026-02-11');
    expect(s.giorni[27]).toEqual({ giorno: '2026-03-10', risposte: 0, giuste: 0, sbagliate: 0, nuove: 0 });
  });

  it('linea imparata solo con tutte le schede in ripasso e senza sbaglio in sospeso', async () => {
    const storage = await apri();
    await risposta(storage, ROOT, '2026-03-10T09:00:00Z', 'good');
    await risposta(storage, E5, '2026-03-10T09:01:00Z', 'good');
    expect(await calcola(storage, '2026-03-10T10:00:00Z')).toMatchObject({ lineeImparate: 1, posizioniNuove: 1, daRipassare: 0 });
    await risposta(storage, ROOT, '2026-03-10T09:02:00Z', 'again');
    expect((await calcola(storage, '2026-03-10T10:00:00Z')).lineeImparate).toBe(0);
  });

  it('un percorso che è l’inizio di un altro non conta come linea', async () => {
    const storage = await apri();
    await risposta(storage, ROOT, '2026-03-10T09:00:00Z', 'good');
    // Dopo 1.e4 e6 non c'è seguito: il percorso ha solo la scheda iniziale, già dentro le altre due linee.
    const conMoncone: RepertoireTree = { ...albero, nodes: [...albero.nodes, nodo(['e2e4', 'e7e6'], 1)] };
    const s = await calcolaStatistiche({ storage, alberi: [conMoncone], now: new Date('2026-03-10T10:00:00Z'), timeZone: 'UTC' });
    expect(s).toMatchObject({ lineeTotali: 2, lineeImparate: 0 });
  });

  it('da ripassare: scadute entro la mezzanotte locale, anche al cambio dell’ora', async () => {
    const storage = await apri();
    await risposta(storage, ROOT, '2026-03-20T09:00:00Z', 'good');
    const due = (await storage.cards.get(ROOT))!.due;
    // La scadenza portata alle 23:30 del 29 marzo a Roma (giorno di 23 ore).
    await storage.cards.put({ ...(await storage.cards.get(ROOT))!, due: '2026-03-29T21:30:00Z' });
    expect(due).not.toBe('2026-03-29T21:30:00Z');
    expect((await calcola(storage, '2026-03-28T22:30:00Z')).daRipassare).toBe(0); // 23:30 del 28
    expect((await calcola(storage, '2026-03-28T23:30:00Z')).daRipassare).toBe(1); // 00:30 del 29
    // 22:30Z del 29 marzo è già il 30 a Roma (+2): il 29 non è ancora da ripassare.
    await storage.cards.put({ ...(await storage.cards.get(ROOT))!, due: '2026-03-29T22:30:00Z' });
    expect((await calcola(storage, '2026-03-29T10:00:00Z')).daRipassare).toBe(0);
  });

  it('scheda con mossa attesa cambiata: conta come nuova', async () => {
    const storage = await apri();
    await risposta(storage, ROOT, '2026-03-10T09:00:00Z', 'good');
    await storage.cards.put({ ...(await storage.cards.get(ROOT))!, uci: 'd2d4' });
    expect((await calcola(storage, '2026-05-10T09:00:00Z'))).toMatchObject({ posizioniNuove: 3, daRipassare: 0 });
  });

  it('filtro per colore', async () => {
    const storage = await apri();
    await risposta(storage, ROOT, '2026-03-10T09:00:00Z', 'again');
    expect(await calcola(storage, '2026-03-10T10:00:00Z', 'UTC', 'b')).toMatchObject({ vuote: true, lineeTotali: 0, posizioniNuove: 0, erroriFrequenti: [] });
  });
});

describe('errori frequenti', () => {
  it('per posizione, con la mossa più giocata; esclusi alternative e non giudicate', async () => {
    const storage = await apri();
    await risposta(storage, ROOT, '2026-03-01T09:00:00Z', 'again', { answerUci: 'c2c4' });
    await risposta(storage, ROOT, '2026-03-02T09:00:00Z', 'again');
    await risposta(storage, ROOT, '2026-03-03T09:00:00Z', 'again', { answerUci: 'c2c4' });
    await risposta(storage, E5, '2026-03-03T09:00:00Z', 'again', { answerUci: 'b1c3', log: { alternativa: 1 } });
    await risposta(storage, C5, '2026-03-03T09:00:00Z', 'again', { log: { nonGiudicata: 1 } });
    await risposta(storage, E5, '2026-03-04T09:00:00Z', 'again', { answerUci: 'f1a6' });
    const s = await calcola(storage, '2026-03-10T09:00:00Z');
    expect(s.erroriFrequenti).toMatchObject([
      { cardId: ROOT, color: 'w', key: key(), giocata: 'c2c4', giusta: 'e2e4', volte: 3 },
      { cardId: E5, giocata: 'f1a6', giusta: 'g1f3', volte: 1 },
    ]);
    const g = s.giorni.find((x) => x.giorno === '2026-03-03')!;
    expect(g).toEqual({ giorno: '2026-03-03', risposte: 3, giuste: 0, sbagliate: 1, nuove: 2 });
  });

  it('30 giorni di calendario locale, con l’ora legale di mezzo', async () => {
    const storage = await apri();
    // Oggi 10 aprile: il primo giorno che conta è il 12 marzo (ora solare, +1).
    await risposta(storage, ROOT, '2026-03-11T22:59:00Z', 'again'); // 23:59 dell'11 marzo: fuori
    await risposta(storage, E5, '2026-03-11T23:00:00Z', 'again'); // 00:00 del 12 marzo: dentro
    const s = await calcola(storage, '2026-04-10T10:00:00Z');
    expect(s.erroriFrequenti.map((e) => e.cardId)).toEqual([E5]);
  });
});

describe('grafico: il giorno è quello del fuso', () => {
  it('intorno alla mezzanotte, prima e dopo il cambio dell’ora', async () => {
    const storage = await apri();
    await risposta(storage, ROOT, '2026-10-24T22:30:00Z', 'good'); // 00:30 del 25 a Roma (+2)
    await risposta(storage, E5, '2026-10-25T22:30:00Z', 'good'); // 23:30 del 25 a Roma (+1)
    const giorni = async (tz: string) => (await calcola(storage, '2026-10-26T12:00:00Z', tz)).giorni.filter((g) => g.risposte).map((g) => [g.giorno, g.risposte]);
    expect(await giorni('Europe/Rome')).toEqual([['2026-10-25', 2]]);
    expect(await giorni('UTC')).toEqual([['2026-10-24', 1], ['2026-10-25', 1]]);
  });
});
