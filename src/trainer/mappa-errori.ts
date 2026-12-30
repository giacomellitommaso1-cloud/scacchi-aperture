// La mappa degli errori sul repertorio (SPEC_V2 5.1). Funzione pura: legge i dati ricevuti e non scrive nulla.
import type { Card, Color, Review } from '../core/model/types';
import { ERROR_MAP } from '../core/params';
import { giornoPrima, localDay } from '../core/srs/day';
import { giorniLocali } from '../core/srs/serie';
import { indicizza } from './indice';
import type { AlberoLinee } from '../core/srs/linee';
import { perStoria } from '../core/srs/ordine';

export type PeriodoMappa = 'ultimi' | 'sempre';

export interface OpzioniMappa {
  /** Gli alberi del repertorio scelto. */
  alberi: readonly AlberoLinee[];
  cards: readonly Card[];
  /** Tutti i ripassi (anche quelli fuori periodo). */
  reviews: readonly Review[];
  now: Date;
  timeZone: string;
  /** `ultimi` = gli ultimi 30 giorni (predefinito). */
  periodo?: PeriodoMappa;
  colore?: Color;
  /** Solo le posizioni di questa apertura (chip); le soglie e l'elenco delle aperture non cambiano. */
  alberoId?: string;
  /** Nome mostrato per albero, solo per ordinare a parità. */
  nomi?: ReadonlyMap<string, string>;
}

export interface AperturaMappa { alberoId: string; errori: number; risposte: number }
export interface PosizioneMappa {
  cardId: string;
  color: Color;
  key: string;
  alberoId: string;
  /** La mia mossa sbagliata più frequente (a parità la più recente), quante volte, e quella del repertorio. */
  giocata: string;
  volteGiocata: number;
  giusta: string;
  errori: number;
  risposte: number;
  /** Ultimo errore. */
  ultimo: string;
}
export interface MappaErrori {
  /** Risposte che dicono qualcosa, nel periodo e del colore scelto. */
  risposte: number;
  /** Falso: sotto la soglia non si mostra nessuna classifica (gli elenchi sono vuoti). */
  sufficiente: boolean;
  aperture: AperturaMappa[];
  /** Aperture del repertorio con meno risposte del minimo. */
  apertureConPocheRisposte: number;
  /** Tutte quelle sopra soglia, in ordine: la schermata ne mostra `ERROR_MAP.maxPositions`. */
  posizioni: PosizioneMappa[];
}

export function calcolaMappaErrori(o: OpzioniMappa): MappaErrori {
  const alberi = o.alberi.filter((a) => !o.colore || a.color === o.colore);
  // L'indice è quello di tutto il repertorio: una posizione conta nel primo albero, con o senza filtro di colore.
  const indice = indicizza(o.alberi);
  const valide = new Set(o.cards.filter((c) => !c.deleted && indice.get(c.id)?.uci === c.uci).map((c) => c.id));
  const oggi = localDay(o.now, o.timeZone);
  const da = (o.periodo ?? 'ultimi') === 'sempre' ? '' : giornoPrima(oggi, ERROR_MAP.windowDays - 1);

  /** Schede-giorno già viste: solo la prima risposta del giorno è una prova nuova, anche se poi si scarta. */
  const viste = new Set<string>();
  const perCard = new Map<string, Review[]>();
  let risposte = 0;
  // Prima si scarta per data, con un margine di due giorni sul fuso: ordinare e convertire tutta la storia è lento.
  const inizio = da ? Date.parse(`${da}T00:00:00Z`) - 2 * 86_400_000 : -Infinity;
  const fine = Date.parse(`${oggi}T00:00:00Z`) + 3 * 86_400_000;
  const recenti = o.reviews.filter((r) => { const t = Date.parse(r.ts); return t >= inizio && t < fine; });
  const giornoDi = giorniLocali(o.timeZone);
  for (const r of recenti.sort(perStoria)) {
    const p = indice.get(r.cardId);
    const quando = Date.parse(r.ts);
    if (!p || !valide.has(r.cardId) || (o.colore && p.color !== o.colore)) continue;
    const giorno = giornoDi(quando);
    const k = `${r.cardId} ${giorno}`;
    if (viste.has(k)) continue;
    viste.add(k);
    if (giorno < da || giorno > oggi) continue;
    // `passaggio` e `partenza` (prova iniziale) registrano solo un esito su due: falserebbero la quota.
    if (r.log?.['alternativa'] || r.log?.['nonGiudicata'] || r.log?.['passaggio'] || r.log?.['partenza']) continue;
    // Giusta ma diversa dalla mossa di ora: rispondeva a una mossa attesa che non c'è più.
    if (r.correct && r.answerUci !== p.uci) continue;
    const v = perCard.get(r.cardId);
    if (v) v.push(r);
    else perCard.set(r.cardId, [r]);
    risposte++;
  }

  const conto = new Map<string, AperturaMappa>(alberi.map((a) => [a.id, { alberoId: a.id, errori: 0, risposte: 0 }]));
  const posizioni: PosizioneMappa[] = [];
  for (const [cardId, rs] of perCard) {
    const p = indice.get(cardId)!;
    const alberoId = p.occorrenze[0]!.albero.id;
    const sbagli = rs.filter((r) => r.rating === 1 && r.answerUci !== p.uci);
    const a = conto.get(alberoId)!;
    a.risposte += rs.length;
    a.errori += sbagli.length;
    if (sbagli.length < ERROR_MAP.minErrorsPerPosition || (o.alberoId && o.alberoId !== alberoId)) continue;
    const volte = new Map<string, number>();
    for (const r of sbagli) volte.set(r.answerUci, (volte.get(r.answerUci) ?? 0) + 1);
    let giocata = '';
    for (let i = sbagli.length - 1; i >= 0; i--) if (volte.get(sbagli[i]!.answerUci)! > (volte.get(giocata) ?? 0)) giocata = sbagli[i]!.answerUci;
    posizioni.push({
      cardId, color: p.color, key: p.key, alberoId, giocata, volteGiocata: volte.get(giocata)!, giusta: p.uci,
      errori: sbagli.length, risposte: rs.length, ultimo: sbagli.at(-1)!.ts,
    });
  }

  const sufficiente = risposte >= ERROR_MAP.minAnswers;
  const nome = (id: string): string => o.nomi?.get(id) ?? alberi.find((a) => a.id === id)?.key ?? id;
  const aperture = [...conto.values()].filter((a) => a.risposte >= ERROR_MAP.minPerOpening)
    .sort((a, b) => b.errori / b.risposte - a.errori / a.risposte || b.errori - a.errori || nome(a.alberoId).localeCompare(nome(b.alberoId), 'it'));
  posizioni.sort((a, b) => b.errori - a.errori || b.errori / b.risposte - a.errori / a.risposte
    || Date.parse(b.ultimo) - Date.parse(a.ultimo) || (a.cardId < b.cardId ? -1 : 1));
  return {
    risposte, sufficiente,
    aperture: sufficiente ? aperture : [],
    apertureConPocheRisposte: conto.size - aperture.length,
    posizioni: sufficiente ? posizioni : [],
  };
}

/** «Allena queste posizioni»: le prime 5, da passare a `pianoMirato`. */
export const daAllenare = (m: Pick<MappaErrori, 'posizioni'>): string[] => m.posizioni.slice(0, ERROR_MAP.trainPositions).map((p) => p.cardId);
