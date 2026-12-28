// La coda giornaliera (SPEC 3.13): dalle schede salvate e dagli alberi al piano di oggi. Legge soltanto, non scrive nulla
// (tranne `allineaSchede`, che cambia solo `suspended`).
import type { Color, RepertoireTree, Review } from '../core/model/types';
import { TIME_PER_CARD } from '../core/params';
import { localDay, startOfLocalDay } from '../core/srs/day';
import { componiTappe, lineeDi, tagliaTappe } from '../core/srs/linee';
import type { Tappa } from '../core/srs/linee';
import { buildPlan, estimateMinutes, timePerCard } from '../core/srs/plan';
import type { Plan, TimePerCard } from '../core/srs/plan';
import type { Storage } from '../storage';
import { indicizza } from './indice';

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
const inPiano = (t: Tappa): TappaPiano => ({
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
}

export interface OpzioniPiano {
  storage: Storage;
  /** Gli alberi del repertorio scelto. */
  alberi: readonly RepertoireTree[];
  now: Date;
  timeZone: string;
  dailyNew?: number;
  dailyReviews?: number;
}

export async function preparaPiano(o: OpzioniPiano): Promise<OggiPreparato> {
  const indice = indicizza(o.alberi);
  const [schede, ripassi] = await Promise.all([o.storage.cards.list(), o.storage.reviews.list()]);
  // Una scheda con una mossa attesa diversa (dati nuovi) riparte da nuova; una posizione tornata nel repertorio non resta sospesa.
  const valide = schede.filter((c) => indice.get(c.id)?.uci === c.uci).map((c) => ({ ...c, suspended: false }));
  const conScheda = new Set(valide.map((c) => c.id));

  const inizio = startOfLocalDay(o.now, o.timeZone).getTime();
  const da30 = o.now.getTime() - TIME_PER_CARD.windowDays * 86_400_000;
  const prima = new Map<string, Review>();
  const ultima = new Map<string, Review>();
  const msRipasso: number[] = [];
  for (const r of ripassi) { // già in ordine di data
    const nuova = !prima.has(r.cardId);
    if (nuova) prima.set(r.cardId, r);
    ultima.set(r.cardId, r);
    // Il tempo di una posizione nuova (presentazione, prove, richiami) non si misura dalle risposte: vale quello di partenza.
    if (!nuova && Date.parse(r.ts) >= da30) msRipasso.push(r.ms);
  }
  const iniziataOggi = (id: string): boolean => Date.parse(prima.get(id)!.ts) >= inizio;
  const daRiproporre = { ripassi: [] as string[], nuove: [] as string[] };
  for (const [id, r] of ultima) {
    if (r.rating !== 1 || Date.parse(r.ts) < inizio || !conScheda.has(id)) continue;
    daRiproporre[iniziataOggi(id) ? 'nuove' : 'ripassi'].push(id);
  }
  const giaDentro = new Set([...daRiproporre.ripassi, ...daRiproporre.nuove]);
  const linee = lineeDi(o.alberi, (id) => indice.get(id)?.uci);
  const tappe = componiTappe(linee, conScheda, (id) => (ultima.has(id) ? Date.parse(ultima.get(id)!.ts) : 0));
  const piano = buildPlan({
    cards: valide.filter((c) => !giaDentro.has(c.id)),
    newCandidates: tappe.flatMap((t) => t.posizioni.map((p) => ({ id: p.cardId }))),
    reach: Object.fromEntries([...indice.values()].map((p) => [p.cardId, p.reach])),
    now: o.now,
    timeZone: o.timeZone,
    // Ciò che si sapeva già alla prova iniziale non consuma le nuove di oggi.
    newStartedToday: [...prima].filter(([id, r]) => iniziataOggi(id) && !r.log?.['partenza']).length,
    ...(o.dailyNew !== undefined ? { dailyNew: o.dailyNew } : {}),
    ...(o.dailyReviews !== undefined ? { dailyReviews: o.dailyReviews } : {}),
  });
  const tempi = timePerCard(msRipasso, []);
  const { scelte, resto } = tagliaTappe(tappe, piano.news.length);
  return {
    piano, daRiproporre, tempi, minuti: estimateMinutes(piano.reviews.length, piano.news.length, tempi),
    tappe: scelte.map(inPiano), tappeFuori: resto.map(inPiano),
    studiate: [...conScheda], inErrore: [...conScheda].filter((id) => ultima.get(id)?.rating === 1),
  };
}

/** Giorno locale di oggi e di un ripasso: stesso giorno? */
export const stessoGiorno = (a: string, b: Date, timeZone: string): boolean => localDay(Date.parse(a), timeZone) === localDay(b, timeZone);

/**
 * SPEC 3.13: le schede di posizioni uscite dal repertorio si sospendono (e si riattivano se tornano). Cambia solo `suspended`:
 * la storia resta. Per ogni colore indicato servono TUTTI gli alberi scelti; un colore senza posizioni non viene toccato
 * (un caricamento fallito non sospende nulla). Restituisce quante schede sono cambiate.
 */
export async function allineaSchede(storage: Storage, repertorio: Partial<Record<Color, readonly RepertoireTree[]>>): Promise<number> {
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
