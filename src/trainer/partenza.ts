// «Da dove parti» (SPEC_MEMORIA 5.2) e proposta di programma (6): la logica, senza interfaccia.
import type { RepertoireTree } from '../core/model/types';
import { applicaUci, arroccoUciStandard } from '../core/chess';
import { PARTENZA, TETTO } from '../core/params';
import { createFsrsScheduler, GRADE_RATING, lineeDi, nuoveMassime, proponiProgramma, prossimaDomandaProva } from '../core/srs';
import type { Linea, Proposta } from '../core/srs';
import { endOfLocalDay } from '../core/srs/day';
import type { Storage } from '../storage';
import { fenDopo, indicizza, percorso } from './indice';

export interface DomandaProva { cardId: string; alberoId: string; fen: string; mosse: string[]; uci: string; fatte: number }
/** `illegale` = non è una mossa della posizione: non conta come risposta e la domanda resta. */
export type EsitoProva = 'giusta' | 'sbagliata' | 'illegale';
export interface ProvaIniziale {
  /** `null` = prova finita. */
  domanda(): DomandaProva | null;
  /** La risposta alla domanda corrente. Giusta e senza aiuto: scheda con voto Good e primo ripasso domani. Gli errori non danno voto. */
  /** `null` = la risposta è ignorata: prova finita, o la precedente non è ancora salvata. */
  rispondi(uci: string, o?: { ms?: number }): Promise<EsitoProva | null>;
  /** Mosse già sapute. */
  sapute(): number;
}

export function creaProvaIniziale(o: {
  storage: Storage; alberi: readonly RepertoireTree[]; timeZone: string; now?: () => Date; max?: number;
  /** Schede già esistenti: non si chiedono. */
  studiate?: readonly string[];
}): ProvaIniziale {
  const now = o.now ?? (() => new Date());
  const indice = indicizza(o.alberi);
  const gia = new Set(o.studiate);
  const linee: Linea[] = lineeDi(o.alberi, (id) => indice.get(id)?.uci);
  const esiti = new Map<string, boolean>(gia.size ? [...gia].map((id) => [id, true]) : []);
  const max = (o.max ?? PARTENZA.posizioni) + esiti.size;
  const scheduler = createFsrsScheduler();
  let sapute = 0;
  let occupata = false;
  const domanda = (): DomandaProva | null => {
    const d = prossimaDomandaProva(linee, esiti, max);
    if (!d) return null;
    const mosse = percorso(d.linea.albero, d.posizione.nodo);
    return { cardId: d.posizione.cardId, alberoId: d.linea.albero.id, fen: fenDopo(mosse), mosse, uci: d.posizione.uci, fatte: esiti.size - gia.size };
  };
  return {
    domanda,
    async rispondi(mossa, opz = {}) {
      const d = domanda();
      if (!d || occupata) return null;
      occupata = true;
      try {
        let uci: string;
        try {
          uci = arroccoUciStandard(d.fen, mossa);
          applicaUci(d.fen, uci);
        } catch {
          return 'illegale';
        }
        const giusta = uci === arroccoUciStandard(d.fen, d.uci);
        if (giusta) {
          const t = now();
          const esito = scheduler.review(scheduler.newCard(d.cardId, d.uci, t), 'good', t);
          const domani = endOfLocalDay(t, o.timeZone).toISOString();
          await o.storage.recordReview({ ...esito.card, due: domani }, {
            cardId: d.cardId, ts: t.toISOString(), rating: GRADE_RATING.good, answerUci: uci, correct: true, hintUsed: false,
            ms: Math.max(0, Math.round(opz.ms ?? 0)), log: { ...esito.log, partenza: 1 },
          });
          sapute++;
        }
        esiti.set(d.cardId, giusta);
        return giusta ? 'giusta' : 'sbagliata';
      } finally {
        occupata = false;
      }
    },
    sapute: () => sapute,
  };
}

/** «Quanto tempo hai di solito?»: i minuti sono il tetto, le mosse nuove il massimo che ne segue. Da salvare in `plan`. */
export const programmaDaMinuti = (minutes: (typeof TETTO.minuti)[number]): { minutes: number; dailyNew: number } =>
  ({ minutes, dailyNew: nuoveMassime(minutes) });

/** La proposta di cambiare le mosse nuove al giorno (dentro il tetto di tempo), o `null`. Legge soltanto. */
export async function calcolaProposta(o: {
  storage: Storage; alberi: readonly RepertoireTree[]; now: Date; timeZone: string; dailyNew: number; ultimaProposta?: string;
  minutes?: number;
}): Promise<Proposta | null> {
  const indice = indicizza(o.alberi);
  const [cards, reviews] = await Promise.all([o.storage.cards.list(), o.storage.reviews.list()]);
  return proponiProgramma({
    reviews: reviews.filter((r) => indice.has(r.cardId)), cards: cards.filter((c) => indice.get(c.id)?.uci === c.uci),
    dailyNew: o.dailyNew, now: o.now, timeZone: o.timeZone,
    ...(o.minutes !== undefined ? { minutes: o.minutes } : {}),
    ...(o.ultimaProposta !== undefined ? { ultimaProposta: o.ultimaProposta } : {}),
  });
}
