// Il programma si adatta (SPEC_MEMORIA 6): calcolo puro, sempre e solo una proposta.
import type { Card, Review } from '../model/types';
import { PROGRAMMA, TETTO } from '../params';
import { localDay, startOfLocalDay } from './day';
import { nuoveMassime } from './plan';

export interface Proposta {
  /** `nuove`: cambia solo il numero massimo di nuove, dentro il tetto; `minuti`: propone un tetto di tempo più alto. */
  tipo: 'nuove' | 'minuti';
  /** Nuove al giorno proposte. */
  nuove: number;
  attuali: number;
  /** Tetto proposto e attuale (uguali se `tipo` è `nuove`). */
  minuti: number;
  minutiAttuali: number;
  /** Primi ripassi giusti e totali negli ultimi `giorni` giorni. */
  ricordate: number;
  su: number;
  giorni: number;
}
export interface IngressoProposta {
  /** In ordine di data. */
  reviews: readonly Review[];
  /** Le schede del repertorio (per i ripassi rimasti indietro). */
  cards: readonly Card[];
  dailyNew: number;
  /** Tetto di tempo scelto (predefinito 10). */
  minutes?: number;
  now: Date;
  timeZone: string;
  /** Quando è stata fatta (e accettata o rifiutata) l'ultima proposta. */
  ultimaProposta?: string;
}

const numeroGiorno = (t: number | Date, tz: string): number => Date.parse(`${localDay(t, tz)}T00:00:00Z`) / 86_400_000;

/**
 * Primo ripasso = la prima risposta data in un giorno locale successivo a quello del primo voto (la nuova prova dello stesso
 * giorno non dice se la mossa è rimasta). Buone alternative, risposte non giudicate e passaggi sbagliati non contano.
 */
export function proponiProgramma(i: IngressoProposta): Proposta | null {
  const oggi = numeroGiorno(i.now, i.timeZone);
  if (i.dailyNew <= 0) return null;
  if (i.ultimaProposta !== undefined && oggi - numeroGiorno(Date.parse(i.ultimaProposta), i.timeZone) < PROGRAMMA.ogniGiorni) return null;

  const nata = new Map<string, number>();
  const fatta = new Set<string>();
  let su = 0, ricordate = 0;
  for (const r of i.reviews) {
    if (fatta.has(r.cardId)) continue;
    const g = numeroGiorno(Date.parse(r.ts), i.timeZone);
    const prima = nata.get(r.cardId);
    if (prima === undefined) { nata.set(r.cardId, g); continue; }
    if (g <= prima) continue;
    fatta.add(r.cardId);
    // Un passaggio si registra solo se sbagliato: contarlo abbasserebbe la quota.
    if (oggi - g >= PROGRAMMA.giorni || r.log?.['alternativa'] || r.log?.['nonGiudicata'] || r.log?.['passaggio']) continue;
    su++;
    if (r.correct) ricordate++;
  }
  if (su < PROGRAMMA.minCampioni) return null;

  const quota = ricordate / su;
  const inizio = startOfLocalDay(i.now, i.timeZone).getTime();
  const indietro = i.cards.some((c) => !c.deleted && !c.suspended && Date.parse(c.due) < inizio);
  const minutiAttuali = i.minutes ?? TETTO.predefinito;
  const massimo = nuoveMassime(minutiAttuali);
  let nuove = i.dailyNew, minuti = minutiAttuali;
  if (quota < PROGRAMMA.sotto) nuove = Math.min(i.dailyNew, Math.max(PROGRAMMA.min, i.dailyNew - PROGRAMMA.passo));
  else if (quota > PROGRAMMA.sopra && !indietro) {
    if (i.dailyNew < massimo) nuove = Math.min(massimo, i.dailyNew + PROGRAMMA.passo);
    else {
      // Già al massimo del tetto: più mosse nuove chiedono più tempo.
      const su2 = TETTO.minuti.find((m) => m > minutiAttuali && nuoveMassime(m) > i.dailyNew);
      if (su2 !== undefined) { minuti = su2; nuove = nuoveMassime(su2); }
    }
  }
  if (nuove === i.dailyNew) return null;
  return {
    tipo: minuti === minutiAttuali ? 'nuove' : 'minuti', nuove, attuali: i.dailyNew, minuti, minutiAttuali,
    ricordate, su, giorni: PROGRAMMA.giorni,
  };
}
