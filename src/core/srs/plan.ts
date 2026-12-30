// Piano di oggi (SPEC 3.13): una proposta, mai un limite. Funzioni pure: il tempo e il fuso entrano come parametri.
import type { Card } from '../model/types';
import { DAILY_NEW, DAILY_REVIEWS, EXTRA_MINUTES, OUT_OF_BOOK_MAX_MY_MOVES, PASSAGGI, SRS, TETTO, TIME_PER_CARD } from '../params';
import { endOfLocalDay } from './day';

export interface PlanInput {
  cards: readonly Card[];
  /** Posizioni del repertorio senza scheda (nuove), nell'ordine di studio (quello delle tappe, `linee.ts`). */
  newCandidates: readonly { id: string }[];
  /** `reach` delle posizioni con scheda (id della scheda). Se manca, vale 0. */
  reach: Readonly<Record<string, number>>;
  now: Date;
  timeZone: string;
  dailyNew?: number;
  dailyReviews?: number;
  /** Posizioni nuove già iniziate oggi (anche fuori dal piano). */
  newStartedToday?: number;
  /** Tetto di tempo (SPEC_MEMORIA 10). Senza, valgono solo i limiti di numero. */
  minutes?: number;
  /** Secondi del tetto già usati oggi. */
  spentSeconds?: number;
  times?: TimePerCard;
  /** Le schede da rigiocare come passaggi per arrivare a `id` (già ridotte: `passaggiDaGiocare`). */
  path?: (id: string) => readonly string[];
  /** Secondi per le prime `n` posizioni nuove, tutti i giri e passaggi compresi. Senza, `n` volte il tempo di una nuova. */
  newSeconds?: (n: number) => number;
}
export interface Plan {
  /** Id delle schede da ripassare proposte, in ordine. */
  reviews: string[];
  /** Id delle posizioni nuove proposte, in ordine. */
  news: string[];
  /** Scadute oggi ma fuori dal tetto, già in ordine: restano in coda. */
  overflowReviews: string[];
  /** Nuove non proposte, nello stesso ordine. */
  overflowNews: string[];
  /** Vero se oggi le nuove ci sarebbero, ma il tetto di tempo non lascia spazio. */
  soloRipassi?: boolean;
  /** Secondi stimati del piano, passaggi compresi. */
  seconds?: number;
}

/**
 * Sotto questo scarto un ultimo ripasso «nel futuro» è solo un orologio poco preciso (o un backup da un dispositivo un po'
 * avanti): non fa tornare la scheda appena ripassata.
 */
export const TOLLERANZA_OROLOGIO_MS = 86_400_000;

/**
 * Da quando una scheda è da ripassare (ms). Ultimo ripasso oltre `TOLLERANZA_OROLOGIO_MS` nel futuro = l'orologio era avanti:
 * è da ripassare adesso, qualunque sia la sua `due`. La scheda non cambia: la storia resta.
 */
export function scadenza(c: { due: string; last_review?: string }, now: Date): number {
  return c.last_review !== undefined && Date.parse(c.last_review) - now.getTime() > TOLLERANZA_OROLOGIO_MS ? now.getTime() : Date.parse(c.due);
}

/** Il massimo di posizioni nuove per un tetto di minuti (un valore fuori elenco prende quello del tetto più vicino sotto). */
export function nuoveMassime(minutes: number = TETTO.predefinito): number {
  const sotto = TETTO.minuti.filter((m) => m <= minutes);
  return TETTO.nuovePerMinuti[sotto[sotto.length - 1] ?? TETTO.minuti[0]];
}

/**
 * Passaggi ridotti (SPEC_MEMORIA 10): `tratto` = le mie mosse note fino alla posizione dovuta, in ordine. Se le sicure sono
 * più di 6, di quelle sicure si giocano solo le ultime 3 prima della dovuta; le altre mosse note si giocano sempre.
 */
export function passaggiDaGiocare(tratto: readonly string[], sicura: (id: string) => boolean): string[] {
  if (tratto.filter(sicura).length <= PASSAGGI.oltre) return [...tratto];
  return tratto.filter((id, i) => i >= tratto.length - PASSAGGI.ultime || !sicura(id));
}

export function buildPlan(i: PlanInput): Plan {
  const maxRev = Math.max(0, i.dailyReviews ?? DAILY_REVIEWS.default);
  const maxNew = Math.max(0, i.dailyNew ?? (i.minutes === undefined ? DAILY_NEW.default : nuoveMassime(i.minutes)));
  const t = i.times ?? timePerCard([]);
  const cap = i.minutes === undefined ? Infinity : i.minutes * 60 - Math.max(0, i.spentSeconds ?? 0);
  const end = endOfLocalDay(i.now, i.timeZone).getTime();
  const r = (id: string) => i.reach[id] ?? 0;
  const due = i.cards
    // Una `due` illeggibile (NaN) non fa sparire la scheda: vale come scaduta da sempre, quindi si ripassa per prima.
    .map((c) => ({ c, t: Number.isNaN(scadenza(c, i.now)) ? 0 : scadenza(c, i.now) }))
    .filter(({ c, t }) => !c.deleted && !c.suspended && t < end)
    // Ritardo (fino a stasera) rispetto all'intervallo della scheda.
    .map(({ c, t }) => ({ id: c.id, q: (end - t) / (Math.max(1, c.scheduled_days || 0) * 86_400_000) }))
    .sort((a, b) => b.q - a.q || r(b.id) - r(a.id) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .map((x) => x.id);

  /** Passaggi già contati: un tratto comune si gioca una volta sola. */
  const passaggi = new Set<string>();
  const scelte = new Set<string>();
  let usati = 0;
  for (const id of due) {
    if (scelte.size >= maxRev) break;
    const nuovi = (i.path?.(id) ?? []).filter((x) => !passaggi.has(x) && !scelte.has(x));
    // Se era contata come passaggio, ora è un ripasso.
    const costo = t.review + (nuovi.length - (passaggi.has(id) ? 1 : 0)) * t.pass;
    if (usati + costo > cap) break;
    usati += costo;
    passaggi.delete(id);
    for (const x of nuovi) passaggi.add(x);
    scelte.add(id);
  }
  const overflowReviews = due.slice(scelte.size);

  const fresh = i.newCandidates.map((c) => c.id);
  const room = Math.min(fresh.length, Math.max(0, maxNew - Math.max(0, i.newStartedToday ?? 0)));
  const costoNuove = i.newSeconds ?? ((n: number) => n * t.new);
  let n = room;
  if (i.minutes !== undefined) {
    // Con ripassi rimasti fuori non si apre nulla di nuovo.
    if (overflowReviews.length > 0) n = 0;
    while (n > 0 && usati + costoNuove(n) > cap) n--;
    if (n < Math.min(TETTO.minNuove, room)) n = 0;
  }
  return {
    reviews: due.slice(0, scelte.size), overflowReviews,
    news: fresh.slice(0, n), overflowNews: fresh.slice(n),
    soloRipassi: n === 0 && room > 0, seconds: usati + (n > 0 ? costoNuove(n) : 0),
  };
}

export interface TimePerCard { review: number; new: number; pass: number }

/** Una risposta a una scheda già nata: quanto è durata e se era sbagliata. `giorno` = giorno locale. */
export interface RispostaPassata {
  cardId: string; giorno: string; ms: number; sbagliata: boolean;
  /** Dimenticanza di un passaggio: il suo costo si divide tra le schede in scadenza, non ne conta una in più. */
  passaggio?: boolean;
}

/**
 * Secondi che una scheda in scadenza costa davvero in un giorno (SPEC_MEMORIA 10): tutte le risposte di quei giorni (la prima,
 * le ripetizioni dopo un errore, le dimenticanze nei passaggi) più la spiegazione di ogni errore, divise per le schede-giorno
 * chieste come ripasso (non per averle dimenticate strada facendo). È una media, non una mediana: il piano somma i costi, e le poche schede sbagliate più volte pesano.
 * Una risposta lasciata in sospeso vale al più `maxSeconds`. Con meno di 20 schede-giorno, `undefined`.
 */
export function costoRipasso(risposte: readonly RispostaPassata[]): number | undefined {
  /** Per scheda-giorno, se la prima risposta è stata una dimenticanza di passaggio (`risposte` è in ordine di data). */
  const prime = new Map<string, boolean>();
  let secondi = 0;
  for (const r of risposte) {
    const k = `${r.cardId} ${r.giorno}`;
    if (!prime.has(k)) prime.set(k, r.passaggio === true);
    secondi += Math.min(TIME_PER_CARD.maxSeconds, Math.max(0, r.ms) / 1000) + (r.sbagliata ? TIME_PER_CARD.errorSeconds : 0);
  }
  const chieste = [...prime.values()].filter((passaggio) => !passaggio).length;
  return chieste < TIME_PER_CARD.minSamples ? undefined : secondi / chieste;
}

/**
 * Secondi per voce del piano. `risposte` = quelle degli ultimi 30 giorni (a cura di chi chiama); senza abbastanza dati vale il
 * valore di partenza. Le nuove non si misurano dalle risposte (mediana solo se chi chiama ha dei tempi).
 */
export function timePerCard(risposte: readonly RispostaPassata[], newMs: readonly number[] = []): TimePerCard {
  const s = [...newMs].sort((x, y) => x - y), m = s.length >> 1;
  const nuova = s.length < TIME_PER_CARD.minSamples ? TIME_PER_CARD.newSeconds : (s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2) / 1000;
  // I passaggi giusti non si registrano: il loro tempo resta un valore fisso (quelli sbagliati sono tra le risposte).
  return { review: costoRipasso(risposte) ?? TIME_PER_CARD.reviewSeconds, new: nuova, pass: TIME_PER_CARD.passSeconds };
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
    soloRipassi: false,
  };
}

/** Rimette `id` nella coda dopo `after` altre posizioni (se ne restano meno, in fondo). `queue` non include la scheda in corso. */
export function requeueAfterAgain(queue: readonly string[], id: string, after: number = SRS.againRequeueAfter): string[] {
  const q = queue.filter((x) => x !== id), at = Math.min(Math.max(0, after), q.length);
  return [...q.slice(0, at), id, ...q.slice(at)];
}
