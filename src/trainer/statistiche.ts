// Statistiche dei progressi (V1-033, SPEC 3.13, DESIGN 3.8). Legge soltanto. «Oggi» e i giorni sono quelli del fuso dato:
// si contano giorni di calendario, quindi l'ora legale (giorni di 23 o 25 ore) non sposta nulla.
import type { Color, RepertoireTree, Review } from '../core/model/types';
import { STATS } from '../core/params';
import { endOfLocalDay, localDay } from '../core/srs/day';
import type { Storage } from '../storage';
import { idScheda, indicizza } from './indice';

/** `State.Review` di ts-fsrs. */
const IN_RIPASSO = 2;
/** Più indietro di così un ripasso non entra né nel grafico né negli errori frequenti: non serve calcolarne il giorno. */
const GIORNI_UTILI = 32;

export interface ErroreFrequente {
  cardId: string;
  color: Color;
  key: string;
  /** La mia mossa sbagliata più frequente (a parità, la più recente) e quella del repertorio. */
  giocata: string;
  giusta: string;
  /** Tutti gli errori sulla posizione nel periodo. */
  volte: number;
  ultimo: string;
}
export interface GiornoGrafico {
  /** `AAAA-MM-GG` locale. */
  giorno: string;
  /** Tutte le risposte; `giuste + sbagliate` può essere minore (buone alternative e risposte non giudicate). */
  risposte: number;
  giuste: number;
  sbagliate: number;
  /** Posizioni risposte per la prima volta. */
  nuove: number;
}
export interface Statistiche {
  /** Nessuna risposta mai data (DESIGN 3.8, stato vuoto). */
  vuote: boolean;
  lineeImparate: number;
  lineeTotali: number;
  /** Schede scadute entro la mezzanotte locale, senza il tetto giornaliero. */
  daRipassare: number;
  posizioniNuove: number;
  erroriFrequenti: ErroreFrequente[];
  /** Le ultime 4 settimane, dal giorno più vecchio a oggi (28 voci). */
  giorni: GiornoGrafico[];
}

export interface OpzioniStatistiche {
  storage: Storage;
  alberi: readonly RepertoireTree[];
  now: Date;
  timeZone: string;
  colore?: Color;
}

const giornoPrima = (giorno: string, n: number): string => new Date(Date.parse(`${giorno}T00:00:00Z`) - n * 86_400_000).toISOString().slice(0, 10);

/** Le linee di un albero (dalla radice a un nodo senza seguito) come schede da sapere. */
function linee(albero: RepertoireTree): string[][] {
  const conFigli = new Set(albero.nodes.map((n) => n.parent));
  return albero.nodes.flatMap((_, foglia) => {
    if (conFigli.has(foglia)) return [];
    const schede: string[] = [];
    for (let i: number | undefined = foglia; i !== undefined; i = albero.nodes[i]!.parent) {
      if (albero.nodes[i]!.my) schede.push(idScheda(albero.color, albero.nodes[i]!.key));
    }
    return schede.length > 0 ? [schede.reverse()] : [];
  });
}

const errore = (r: Review): boolean => r.rating === 1 && !r.log?.['alternativa'] && !r.log?.['nonGiudicata'];

export async function calcolaStatistiche(o: OpzioniStatistiche): Promise<Statistiche> {
  const alberi = o.alberi.filter((a) => !o.colore || a.color === o.colore);
  const indice = indicizza(alberi);
  const [schede, tutti] = await Promise.all([o.storage.cards.list(), o.storage.reviews.list()]);
  const ripassi = tutti.filter((r) => !o.colore || r.cardId.startsWith(`${o.colore}:`)); // in ordine di data
  // Come nel piano: una scheda con un'altra mossa attesa vale come nuova.
  const valide = new Map(schede.filter((c) => !c.deleted && indice.get(c.id)?.uci === c.uci).map((c) => [c.id, c]));

  const prima = new Map<string, Review>();
  const ultima = new Map<string, Review>();
  for (const r of ripassi) {
    if (!prima.has(r.cardId)) prima.set(r.cardId, r);
    ultima.set(r.cardId, r);
  }

  // Imparata: ogni scheda del percorso è in ripasso e l'ultima risposta non è uno sbaglio.
  const imparata = (id: string): boolean => valide.get(id)?.state === IN_RIPASSO && ultima.get(id)?.rating !== 1;
  const percorsi = new Map<string, string[]>();
  for (const l of alberi.flatMap(linee)) percorsi.set(l.join('|'), l);
  // Un percorso che è l'inizio di un altro non è una linea a sé.
  const chiavi = [...percorsi.keys()];
  for (const k of chiavi) if (chiavi.some((x) => x.startsWith(`${k}|`))) percorsi.delete(k);

  const fine = endOfLocalDay(o.now, o.timeZone).getTime();
  const oggi = localDay(o.now, o.timeZone);
  const daErrori = giornoPrima(oggi, STATS.errorWindowDays - 1);
  const giorni = new Map<string, GiornoGrafico>();
  for (let n = STATS.chartDays - 1; n >= 0; n--) {
    const giorno = giornoPrima(oggi, n);
    giorni.set(giorno, { giorno, risposte: 0, giuste: 0, sbagliate: 0, nuove: 0 });
  }

  const sbagli = new Map<string, Review[]>();
  const soglia = o.now.getTime() - GIORNI_UTILI * 86_400_000;
  for (const r of ripassi) {
    const quando = Date.parse(r.ts);
    if (quando < soglia) continue;
    const giorno = localDay(quando, o.timeZone);
    const g = giorni.get(giorno);
    if (g) {
      g.risposte++;
      if (r.correct) g.giuste++;
      else if (errore(r)) g.sbagliate++;
      if (prima.get(r.cardId) === r) g.nuove++;
    }
    const p = indice.get(r.cardId);
    if (!p || !errore(r) || r.answerUci === p.uci || giorno < daErrori || giorno > oggi) continue;
    sbagli.set(r.cardId, [...(sbagli.get(r.cardId) ?? []), r]);
  }

  const erroriFrequenti = [...sbagli].map(([cardId, rs]): ErroreFrequente => {
    const p = indice.get(cardId)!;
    const conto = new Map<string, number>();
    for (const r of rs) conto.set(r.answerUci, (conto.get(r.answerUci) ?? 0) + 1);
    let giocata = '';
    for (const r of [...rs].reverse()) if (conto.get(r.answerUci)! > (conto.get(giocata) ?? 0)) giocata = r.answerUci;
    return { cardId, color: p.color, key: p.key, giocata, giusta: p.uci, volte: rs.length, ultimo: rs[rs.length - 1]!.ts };
  }).sort((a, b) => b.volte - a.volte || Date.parse(b.ultimo) - Date.parse(a.ultimo) || (a.cardId < b.cardId ? -1 : 1))
    .slice(0, STATS.maxFrequentErrors);

  return {
    vuote: ripassi.length === 0,
    lineeImparate: [...percorsi.values()].filter((l) => l.every(imparata)).length,
    lineeTotali: percorsi.size,
    daRipassare: [...valide.values()].filter((c) => !(Date.parse(c.due) >= fine)).length,
    posizioniNuove: indice.size - valide.size,
    erroriFrequenti,
    giorni: [...giorni.values()],
  };
}
