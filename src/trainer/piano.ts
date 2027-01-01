// La coda giornaliera (SPEC 3.13): dalle schede salvate e dagli alberi al piano di oggi. Legge soltanto, non scrive nulla
// (tranne `allineaSchede`, che cambia solo `suspended`).
import type { Color, Review } from '../core/model/types';
import { PASSAGGI, TETTO, TIME_PER_CARD } from '../core/params';
import { endOfLocalDay, localDay, startOfLocalDay } from '../core/srs/day';
import { componiTappe, lineeDi, tagliaTappe } from '../core/srs/linee';
import type { Tappa } from '../core/srs/linee';
import { buildPlan, nuoveMassime, passaggiDaGiocare, timePerCard } from '../core/srs/plan';
import type { Plan, RispostaPassata, TimePerCard } from '../core/srs/plan';
import type { Storage } from '../storage';
import { idScheda, indicizza } from './indice';
import type { AlberoLinee } from '../core/srs/linee';

export const MESSAGGIO_SOLO_RIPASSI = 'Oggi solo ripassi: le mosse nuove tornano quando c’è spazio.';

/** `gioca` = «Gioca l'apertura» (SPEC_MEMORIA 4). */
export type Modo = 'impara' | 'ripassa' | 'piano' | 'gioca';

export interface TappaPiano {
  /** Linea (`lineeDi`). */
  lineaId: string;
  alberoId: string;
  cardIds: string[];
  /** Numeri delle mie mosse: prima e ultima della tappa («mosse 3-5»). */
  da: number;
  a: number;
}
const inPiano = (t: Tappa<AlberoLinee>): TappaPiano => ({
  lineaId: t.linea.id, alberoId: t.linea.albero.id, cardIds: t.posizioni.map((p) => p.cardId),
  da: t.posizioni[0]!.mossa, a: t.posizioni[t.posizioni.length - 1]!.mossa,
});

export interface OggiPreparato {
  /** Proposta del giorno (`core/srs`): ripassi, nuove e ciò che resta fuori. */
  piano: Plan;
  /** Schede sbagliate oggi e non ancora rifatte bene (per esempio prima di una ricarica): tornano in sessione. */
  daRiproporre: { ripassi: string[]; nuove: string[] };
  tempi: TimePerCard;
  minuti: number;
  /** Le tappe delle posizioni nuove di `piano.news`, in ordine; `tappeFuori` quelle di `piano.overflowNews`. */
  tappe: TappaPiano[];
  tappeFuori: TappaPiano[];
  /** Schede già studiate, e tra queste quelle con l'ultima risposta sbagliata. */
  studiate: string[];
  inErrore: string[];
  /** Schede non ancora in ripasso (`state` diverso da 2): non contano come imparate. */
  nonInRipasso?: string[];
  /** Schede sicure (stabilità alta): nei tratti lunghi la loro mossa la scorre l'app. */
  sicure: string[];
}

export interface OpzioniPiano {
  storage: Storage;
  /** Gli alberi del repertorio scelto. */
  alberi: readonly AlberoLinee[];
  now: Date;
  timeZone: string;
  /** Massimo di posizioni nuove; senza, quello del tetto. */
  dailyNew?: number;
  dailyReviews?: number;
  /** Tetto di tempo al giorno, predefinito 10. */
  minutes?: number;
  /** Secondi del tetto tenuti per altro (programma di oggi: `riservaPuzzle`). */
  riservaSecondi?: number;
}

export async function preparaPiano(o: OpzioniPiano): Promise<OggiPreparato> {
  const indice = indicizza(o.alberi);
  const [schede, ripassi] = await Promise.all([o.storage.cards.list(), o.storage.reviews.list()]);
  // Una scheda con una mossa attesa diversa (dati nuovi) riparte da nuova; una posizione tornata nel repertorio non resta sospesa.
  const valide = schede.filter((c) => indice.get(c.id)?.uci === c.uci).map((c) => ({ ...c, suspended: false }));
  const conScheda = new Set(valide.map((c) => c.id));

  const inizio = startOfLocalDay(o.now, o.timeZone).getTime();
  const fineOggi = endOfLocalDay(o.now, o.timeZone).getTime();
  /** Un ripasso datato nei giorni a venire (orologio andato avanti) non è di oggi: non consuma il tetto. */
  const diOggi = (ts: string): boolean => Date.parse(ts) >= inizio && Date.parse(ts) < fineOggi;
  const da30 = o.now.getTime() - TIME_PER_CARD.windowDays * 86_400_000;
  const prima = new Map<string, Review>();
  const ultima = new Map<string, Review>();
  const risposte: RispostaPassata[] = [];
  for (const r of ripassi) { // già in ordine di data
    const nuova = !prima.has(r.cardId);
    if (nuova) prima.set(r.cardId, r);
    ultima.set(r.cardId, r);
    // Il tempo di una posizione nuova (presentazione, prove, richiami) non si misura dalle risposte: vale quello di partenza.
    // Fuori anche le ripetizioni del giorno in cui la scheda è nata: stanno già nel tempo della nuova.
    if (!nuova && Date.parse(r.ts) >= da30) {
      const giorno = localDay(Date.parse(r.ts), o.timeZone);
      if (giorno !== localDay(Date.parse(prima.get(r.cardId)!.ts), o.timeZone)) risposte.push({ cardId: r.cardId, giorno, ms: r.ms, sbagliata: r.rating === 1, ...(r.log?.['passaggio'] ? { passaggio: true } : {}) });
    }
  }
  const iniziataOggi = (id: string): boolean => diOggi(prima.get(id)!.ts);
  const daRiproporre = { ripassi: [] as string[], nuove: [] as string[] };
  for (const [id, r] of ultima) {
    if (r.rating !== 1 || !diOggi(r.ts) || !conScheda.has(id)) continue;
    daRiproporre[iniziataOggi(id) ? 'nuove' : 'ripassi'].push(id);
  }
  const giaDentro = new Set([...daRiproporre.ripassi, ...daRiproporre.nuove]);
  const linee = lineeDi(o.alberi, (id) => indice.get(id)?.uci);
  const tappe = componiTappe(linee, conScheda, (id) => (ultima.has(id) ? Date.parse(ultima.get(id)!.ts) : 0));
  const tempi = timePerCard(risposte);
  const sicure = new Set(valide.filter((c) => c.stability >= PASSAGGI.stabilitaSicura).map((c) => c.id));
  /** Le mie mosse note prima di `nodo`, in ordine. */
  const tratto = (albero: AlberoLinee, nodo: number): string[] => {
    const out: string[] = [];
    for (let i = albero.nodes[nodo]!.parent; i !== undefined; i = albero.nodes[i]!.parent) {
      const n = albero.nodes[i]!;
      const id = idScheda(albero.color, n.key);
      if (n.my && conScheda.has(id) && indice.get(id)?.uci === n.my.uci) out.push(id);
    }
    return out.reverse();
  };
  const strada = (id: string): string[] => {
    const occorrenza = indice.get(id)!.occorrenze[0]!;
    return passaggiDaGiocare(tratto(occorrenza.albero, occorrenza.nodo), (x) => sicure.has(x));
  };
  /** Le nuove: ogni posizione con tutti i suoi giri, più i passaggi per arrivarci (in «impara» e nella prova finale, intera). */
  const secondiNuove = (n: number): number => {
    let passi = 0;
    const giocate = new Set<string>();
    for (const t of tagliaTappe(tappe, n).scelte) {
      const primo = t.linea.posizioni.findIndex((p) => p.cardId === t.posizioni[0]!.cardId);
      for (const p of t.linea.posizioni.slice(0, primo)) {
        passi += giocate.has(p.cardId) ? 1 : 2;
        giocate.add(p.cardId);
      }
      for (const p of t.posizioni) giocate.add(p.cardId);
    }
    return n * tempi.new + passi * tempi.pass;
  };
  // Il tempo già speso oggi conta nel tetto. Ciò che si sapeva già non conta solo il giorno in cui nasce la scheda.
  const fatteOggi = [...ultima].filter(([id, r]) => diOggi(r.ts) && !(iniziataOggi(id) && prima.get(id)!.log?.['partenza']));
  const nuoveOggi = fatteOggi.filter(([id]) => iniziataOggi(id)).length;
  const minutes = o.minutes ?? TETTO.predefinito;
  const piano = buildPlan({
    cards: valide.filter((c) => !giaDentro.has(c.id)),
    newCandidates: tappe.flatMap((t) => t.posizioni.map((p) => ({ id: p.cardId }))),
    reach: Object.fromEntries([...indice.values()].map((p) => [p.cardId, p.reach])),
    now: o.now,
    timeZone: o.timeZone,
    // Ciò che si sapeva già alla prova iniziale non consuma le nuove di oggi.
    newStartedToday: [...prima].filter(([id, r]) => iniziataOggi(id) && !r.log?.['partenza']).length,
    minutes: minutes * TETTO.margine,
    dailyNew: o.dailyNew ?? nuoveMassime(minutes),
    spentSeconds: (o.riservaSecondi ?? 0) + nuoveOggi * tempi.new + (fatteOggi.length - nuoveOggi) * tempi.review,
    times: tempi,
    path: strada,
    newSeconds: secondiNuove,
    ...(o.dailyReviews !== undefined ? { dailyReviews: o.dailyReviews } : {}),
  });
  const { scelte, resto } = tagliaTappe(tappe, piano.news.length);
  return {
    piano, daRiproporre, tempi, minuti: Math.ceil(piano.seconds! / 60),
    tappe: scelte.map(inPiano), tappeFuori: resto.map(inPiano),
    studiate: [...conScheda], nonInRipasso: valide.filter((c) => c.state !== 2).map((c) => c.id), inErrore: [...conScheda].filter((id) => ultima.get(id)?.rating === 1), sicure: [...sicure],
  };
}

/**
 * «Allena queste posizioni»: la stessa sessione dei ripassi (`modo: 'ripassa'`) con la coda fatta solo di quelle date, anche
 * se non in scadenza. Solo posizioni già studiate; niente nuove. È un allenamento vero: i ripassi si registrano.
 */
export function pianoMirato(o: OggiPreparato, cardIds: readonly string[]): OggiPreparato {
  const note = new Set(o.studiate);
  const reviews = [...new Set(cardIds)].filter((id) => note.has(id));
  const seconds = reviews.length * o.tempi.review;
  return {
    ...o, piano: { reviews, news: [], overflowReviews: [], overflowNews: [], seconds }, daRiproporre: { ripassi: [], nuove: [] },
    minuti: Math.ceil(seconds / 60), tappe: [], tappeFuori: [],
  };
}

/** Dopo un errore di «La so già»: la sessione «Impara» con la sola tappa di quella linea, da quella posizione. */
export function pianoImpara(o: OggiPreparato, tappa: TappaPiano): OggiPreparato {
  const seconds = tappa.cardIds.length * o.tempi.new;
  return {
    ...o, piano: { reviews: [], news: tappa.cardIds, overflowReviews: [], overflowNews: [], seconds },
    daRiproporre: { ripassi: [], nuove: [] }, minuti: Math.ceil(seconds / 60), tappe: [tappa], tappeFuori: [],
  };
}

/** Giorno locale di oggi e di un ripasso: stesso giorno? */
export const stessoGiorno = (a: string, b: Date, timeZone: string): boolean => localDay(Date.parse(a), timeZone) === localDay(b, timeZone);

/**
 * SPEC 3.13: le schede di posizioni uscite dal repertorio si sospendono (e si riattivano se tornano). Cambia solo `suspended`:
 * la storia resta. Per ogni colore indicato servono TUTTI gli alberi scelti; un colore senza posizioni non viene toccato
 * (un caricamento fallito non sospende nulla). Restituisce quante schede sono cambiate.
 */
export async function allineaSchede(storage: Storage, repertorio: Partial<Record<Color, readonly AlberoLinee[]>>): Promise<number> {
  let cambiate = 0;
  const schede = await storage.cards.list();
  for (const color of ['w', 'b'] as const) {
    const indice = indicizza((repertorio[color] ?? []).filter((a) => a.color === color));
    if (indice.size === 0) continue;
    for (const c of schede) {
      if (!c.id.startsWith(`${color}:`) || c.suspended === !indice.has(c.id)) continue;
      await storage.cards.put({ ...c, suspended: !indice.has(c.id) });
      cambiate++;
    }
  }
  return cambiate;
}
