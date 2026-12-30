// Una mossa che si sapeva già (prova iniziale e «La so già», SPEC_UNICA 1.5): scheda con voto Good e primo ripasso scaglionato.
import { SCAGLIONE_GIORNI } from '../core/params';
import { createFsrsScheduler, GRADE_RATING } from '../core/srs';
import { endOfLocalDay, startOfLocalDay } from '../core/srs/day';
import type { Storage } from '../storage';

/** Mezzanotte locale tra 1 e 7 giorni dopo `t`, secondo il posto (da 0) della linea nella sessione. */
export function primoRipasso(t: Date, posto: number, timeZone: string): Date {
  let due = t;
  // Un giorno di calendario alla volta: i giorni del cambio d'ora non durano 24 ore.
  for (let i = 0; i <= posto % SCAGLIONE_GIORNI; i++) due = endOfLocalDay(due, timeZone);
  return due;
}

/**
 * Il posto da cui continuare lo scaglionamento: quello dopo l'ultima linea saputa oggi, anche in un'altra sessione o prima di
 * una ricarica (0 se oggi non ce ne sono). I ripassi datati nei giorni a venire (orologio andato avanti) non sono di oggi.
 */
export async function postoLibero(storage: Storage, t: Date, timeZone: string): Promise<number> {
  const oggi = await storage.reviews.list({ since: startOfLocalDay(t, timeZone).toISOString() });
  const fine = endOfLocalDay(t, timeZone).getTime();
  return oggi.reduce((max, r) => {
    const posto = r.log?.['partenza'] && Date.parse(r.ts) < fine ? r.log['posto'] : undefined;
    return typeof posto === 'number' ? Math.max(max, posto + 1) : max;
  }, 0);
}

/**
 * `log.partenza`: ciò che si sapeva già non consuma le mosse nuove né il tempo di oggi (`preparaPiano`). Una scheda che c'è
 * già non si tocca, qualunque albero sia stato dato: con un'altra mossa (scelta dall'utente) la sovrascriverebbe.
 */
export async function registraSaputa(storage: Storage, o: {
  cardId: string; attesa: string; risposta: string; t: Date; posto: number; timeZone: string; ms?: number | undefined;
}): Promise<void> {
  const gia = await storage.cards.get(o.cardId);
  if (gia && !gia.deleted) return;
  const scheduler = createFsrsScheduler();
  const esito = scheduler.review(scheduler.newCard(o.cardId, o.attesa, o.t), 'good', o.t);
  await storage.recordReview({ ...esito.card, due: primoRipasso(o.t, o.posto, o.timeZone).toISOString() }, {
    cardId: o.cardId, ts: o.t.toISOString(), rating: GRADE_RATING.good, answerUci: o.risposta, correct: true, hintUsed: false,
    ms: Math.max(0, Math.round(o.ms ?? 0)), log: { ...esito.log, partenza: 1, posto: o.posto },
  });
}
