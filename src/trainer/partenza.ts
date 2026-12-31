// «Da dove parti» (SPEC_MEMORIA 5.2) e proposta di programma (6): la logica, senza interfaccia.

import { applicaUci, arroccoUciStandard } from '../core/chess';
import { PARTENZA, TETTO } from '../core/params';
import { postoLibero, registraSaputa } from './saputa';
import { lineeDi, nuoveMassime, proponiProgramma, prossimaDomandaProva } from '../core/srs';
import type { Linea, Proposta } from '../core/srs';
import type { Storage } from '../storage';
import { fenDopo, indicizza, percorso } from './indice';
import type { AlberoLinee } from '../core/srs/linee';

export interface DomandaProva { cardId: string; alberoId: string; fen: string; mosse: string[]; uci: string; fatte: number }
/** `illegale` = non è una mossa della posizione: non conta come risposta e la domanda resta. */
export type EsitoProva = 'giusta' | 'sbagliata' | 'illegale';
export interface ProvaIniziale {
  /** `null` = prova finita. */
  domanda(): DomandaProva | null;
  /** La risposta alla domanda corrente. Giusta e senza aiuto: scheda con voto Good e primo ripasso tra 1 e 7 giorni. Gli errori non danno voto. */
  /** `null` = la risposta è ignorata: prova finita, o la precedente non è ancora salvata. */
  rispondi(uci: string, o?: { ms?: number }): Promise<EsitoProva | null>;
  /** «Mostra la mossa»: la domanda conta come non saputa. */
  nonSo(): void;
  /** Mosse già sapute. */
  sapute(): number;
  /** Errori nel blocco di posizioni in corso. */
  errori(): number;
  /** Il blocco è finito con pochi errori e ci sono altre posizioni: si può offrire «Continua la prova». */
  puoContinuare(): boolean;
  /** Apre un altro blocco. Senza `puoContinuare()` non fa nulla. */
  continua(): void;
  /** Dove si è arrivati, per riprendere la prova dopo un'uscita (`ripresa`). */
  punto(): PuntoProva;
}

export interface PuntoProva { risposte: [string, boolean][]; max: number; errori: number }

export function creaProvaIniziale(o: {
  storage: Storage; alberi: readonly AlberoLinee[]; timeZone: string; now?: () => Date; max?: number;
  /** Schede già esistenti: non si chiedono. */
  studiate?: readonly string[];
  /** Prova lasciata a metà: le risposte già date non si richiedono. */
  ripresa?: PuntoProva;
}): ProvaIniziale {
  const now = o.now ?? (() => new Date());
  const indice = indicizza(o.alberi);
  const date = new Map(o.ripresa?.risposte);
  // Le giuste hanno già la scheda: stanno nella prova, non tra quelle di prima.
  const gia = new Set((o.studiate ?? []).filter((id) => !date.has(id)));
  const linee: Linea<AlberoLinee>[] = lineeDi(o.alberi, (id) => indice.get(id)?.uci);
  const esiti = new Map<string, boolean>([...[...gia].map((id) => [id, true] as const), ...date]);
  const blocco = o.max ?? PARTENZA.posizioni;
  let max = (o.ripresa?.max ?? blocco) + gia.size;
  /** Il posto di ogni linea nella prova, per scaglionare i primi ripassi. */
  const posti = new Map<string, number>();
  /** Il primo posto di questa prova: dopo quelli già usati oggi (si legge alla prima risposta). */
  let base: number | undefined;
  let sapute = [...date.values()].filter(Boolean).length;
  let errori = o.ripresa?.errori ?? 0;
  let occupata = false;
  const prossima = () => prossimaDomandaProva(linee, esiti, max);
  const domanda = (): DomandaProva | null => {
    const d = prossima();
    if (!d) return null;
    const mosse = percorso(d.linea.albero, d.posizione.nodo);
    return { cardId: d.posizione.cardId, alberoId: d.linea.albero.id, fen: fenDopo(mosse), mosse, uci: d.posizione.uci, fatte: esiti.size - gia.size };
  };
  const puoContinuare = (): boolean => !prossima() && esiti.size >= max && errori <= PARTENZA.erroriPerContinuare
    && prossimaDomandaProva(linee, esiti, max + 1) !== undefined;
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
        const linea = prossima()!.linea.id;
        base ??= await postoLibero(o.storage, now(), o.timeZone);
        if (!posti.has(linea)) posti.set(linea, base + posti.size);
        if (giusta) {
          await registraSaputa(o.storage, { cardId: d.cardId, attesa: d.uci, risposta: uci, t: now(), posto: posti.get(linea)!, timeZone: o.timeZone, ms: opz.ms });
          sapute++;
        } else errori++;
        esiti.set(d.cardId, giusta);
        return giusta ? 'giusta' : 'sbagliata';
      } finally {
        occupata = false;
      }
    },
    nonSo() {
      const d = domanda();
      if (!d || occupata) return;
      errori++;
      esiti.set(d.cardId, false);
    },
    sapute: () => sapute,
    errori: () => errori,
    puoContinuare: () => puoContinuare(),
    punto: () => ({ risposte: [...esiti].filter(([id]) => !gia.has(id)), max: max - gia.size, errori }),
    continua() {
      if (!puoContinuare()) return;
      max += blocco;
      errori = 0;
    },
  };
}

/** «Quanto tempo hai di solito?»: i minuti sono il tetto, le mosse nuove il massimo che ne segue. Da salvare in `plan`. */
export const programmaDaMinuti = (minutes: (typeof TETTO.minuti)[number]): { minutes: number; dailyNew: number } =>
  ({ minutes, dailyNew: nuoveMassime(minutes) });

/** La proposta di cambiare le mosse nuove al giorno (dentro il tetto di tempo), o `null`. Legge soltanto. */
export async function calcolaProposta(o: {
  storage: Storage; alberi: readonly AlberoLinee[]; now: Date; timeZone: string; dailyNew: number; ultimaProposta?: string;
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
