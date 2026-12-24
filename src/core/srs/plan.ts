// Piano di oggi (SPEC 3.13): una proposta, mai un limite. Funzioni pure: il tempo e il fuso entrano come parametri.
import type { Card } from '../model/types';
import { DAILY_NEW, DAILY_REVIEWS, EXTRA_MINUTES, OUT_OF_BOOK_MAX_MY_MOVES, SRS, TIME_PER_CARD } from '../params';
import { endOfLocalDay } from './day';

export interface PlanInput {
  cards: readonly Card[];
  /** Posizioni del repertorio senza scheda (nuove), con la loro `reach`. L'ordine dato decide i pari merito. */
  newCandidates: readonly { id: string; reach: number }[];
  /** `reach` delle posizioni con scheda (id della scheda). Se manca, vale 0. */
  reach: Readonly<Record<string, number>>;
  now: Date;
  timeZone: string;
  dailyNew?: number;
  dailyReviews?: number;
  /** Posizioni nuove già iniziate oggi (anche fuori dal piano). */
  newStartedToday?: number;
}
export interface Plan {
  /** Id delle schede da ripassare proposte, in ordine. */
  reviews: string[];
  /** Id delle posizioni nuove proposte, in ordine. */
  news: string[];
  /** Scadute oggi ma fuori dal tetto, già in ordine: restano in coda. */
  overflowReviews: string[];
  /** Nuove non proposte, in ordine di `reach`. */
  overflowNews: string[];
}

export function buildPlan(i: PlanInput): Plan {
  const maxRev = Math.max(0, i.dailyReviews ?? DAILY_REVIEWS.default);
  const maxNew = Math.max(0, i.dailyNew ?? DAILY_NEW.default);
  const end = endOfLocalDay(i.now, i.timeZone).getTime();
  const r = (id: string) => i.reach[id] ?? 0;
  const due = i.cards
    // Una `due` illeggibile (NaN) non fa sparire la scheda: vale come scaduta da sempre, quindi si ripassa per prima.
    .map((c) => ({ c, t: Number.isNaN(Date.parse(c.due)) ? 0 : Date.parse(c.due) }))
    .filter(({ c, t }) => !c.deleted && !c.suspended && t < end)
    .map(({ c, t }) => ({ id: c.id, t }))
    .sort((a, b) => a.t - b.t || r(b.id) - r(a.id) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .map((x) => x.id);
  const fresh = i.newCandidates.map((c, n) => ({ ...c, n })).sort((a, b) => b.reach - a.reach || a.n - b.n).map((c) => c.id);
  const room = Math.max(0, maxNew - Math.max(0, i.newStartedToday ?? 0));
  return {
    reviews: due.slice(0, maxRev), overflowReviews: due.slice(maxRev),
    news: fresh.slice(0, room), overflowNews: fresh.slice(room),
  };
}

export interface TimePerCard { review: number; new: number }
/** Secondi per scheda: mediana personale (ultimi 30 giorni, a cura di chi chiama) se ci sono almeno 20 campioni, altrimenti il valore di partenza. */
export function timePerCard(reviewMs: readonly number[], newMs: readonly number[]): TimePerCard {
  const med = (a: readonly number[], d: number) => {
    if (a.length < TIME_PER_CARD.minSamples) return d;
    const s = [...a].sort((x, y) => x - y), m = s.length >> 1;
    return (s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2) / 1000;
  };
  return { review: med(reviewMs, TIME_PER_CARD.reviewSeconds), new: med(newMs, TIME_PER_CARD.newSeconds) };
}
/** Minuti stimati, arrotondati per eccesso. */
export function estimateMinutes(nReviews: number, nNew: number, t: TimePerCard): number {
  return Math.ceil((nReviews * t.review + nNew * t.new) / 60);
}

/**
 * Stima mostrata all'utente, voce per voce: il totale è la somma delle voci. `fuori` è l'unica deviazione dell'avversario
 * che una sessione può avere (al massimo `OUT_OF_BOOK_MAX_MY_MOVES` mie mosse, al ritmo di un ripasso).
 */
export function minutiPiano(nReviews: number, nNew: number, t: TimePerCard): { ripassi: number; nuove: number; fuori: number; totale: number } {
  const ripassi = estimateMinutes(nReviews, 0, t);
  const nuove = estimateMinutes(0, nNew, t);
  const fuori = nReviews + nNew > 0 ? estimateMinutes(OUT_OF_BOOK_MAX_MY_MOVES, 0, t) : 0;
  return { ripassi, nuove, fuori, totale: ripassi + nuove + fuori };
}

/** "Ancora 5 minuti": aggiunge schede fino al tempo stimato, prima i ripassi rimasti fuori, poi le nuove, oltre i limiti. Si può ripetere. */
export function extendPlan(p: Plan, t: TimePerCard, minutes: number = EXTRA_MINUTES): Plan {
  let budget = minutes * 60;
  const revs: string[] = [], news: string[] = [];
  let ri = 0, ni = 0;
  while (budget > 0 && ri < p.overflowReviews.length) { revs.push(p.overflowReviews[ri++]!); budget -= t.review; }
  while (budget > 0 && ni < p.overflowNews.length) { news.push(p.overflowNews[ni++]!); budget -= t.new; }
  return {
    reviews: [...p.reviews, ...revs], news: [...p.news, ...news],
    overflowReviews: p.overflowReviews.slice(ri), overflowNews: p.overflowNews.slice(ni),
  };
}

/** Rimette `id` nella coda dopo `after` altre posizioni (se ne restano meno, in fondo). `queue` non include la scheda in corso. */
export function requeueAfterAgain(queue: readonly string[], id: string, after: number = SRS.againRequeueAfter): string[] {
  const q = queue.filter((x) => x !== id), at = Math.min(Math.max(0, after), q.length);
  return [...q.slice(0, at), id, ...q.slice(at)];
}
