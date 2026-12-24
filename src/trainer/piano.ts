// La coda giornaliera (SPEC 3.13): dalle schede salvate e dagli alberi al piano di oggi. Legge soltanto, non scrive nulla
// (tranne `allineaSchede`, che cambia solo `suspended`).
import type { Color, RepertoireTree, Review } from '../core/model/types';
import { TIME_PER_CARD } from '../core/params';
import { localDay, startOfLocalDay } from '../core/srs/day';
import { buildPlan, estimateMinutes, timePerCard } from '../core/srs/plan';
import type { Plan, TimePerCard } from '../core/srs/plan';
import type { Storage } from '../storage';
import { indicizza } from './indice';

export type Modo = 'impara' | 'ripassa' | 'piano';

export interface OggiPreparato {
  /** Proposta del giorno (`core/srs`): ripassi, nuove e ciò che resta fuori. */
  piano: Plan;
  /** Schede sbagliate oggi e non ancora rifatte bene (per esempio prima di una ricarica): tornano in sessione. */
  daRiproporre: { ripassi: string[]; nuove: string[] };
  tempi: TimePerCard;
  minuti: number;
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
  const msNuove: number[] = [];
  for (const r of ripassi) { // già in ordine di data
    const nuova = !prima.has(r.cardId);
    if (nuova) prima.set(r.cardId, r);
    ultima.set(r.cardId, r);
    if (Date.parse(r.ts) >= da30) (nuova ? msNuove : msRipasso).push(r.ms);
  }
  const iniziataOggi = (id: string): boolean => Date.parse(prima.get(id)!.ts) >= inizio;
  const daRiproporre = { ripassi: [] as string[], nuove: [] as string[] };
  for (const [id, r] of ultima) {
    if (r.rating !== 1 || Date.parse(r.ts) < inizio || !conScheda.has(id)) continue;
    daRiproporre[iniziataOggi(id) ? 'nuove' : 'ripassi'].push(id);
  }
  const giaDentro = new Set([...daRiproporre.ripassi, ...daRiproporre.nuove]);
  const piano = buildPlan({
    cards: valide.filter((c) => !giaDentro.has(c.id)),
    newCandidates: [...indice.values()].filter((p) => !conScheda.has(p.cardId)).map((p) => ({ id: p.cardId, reach: p.reach })),
    reach: Object.fromEntries([...indice.values()].map((p) => [p.cardId, p.reach])),
    now: o.now,
    timeZone: o.timeZone,
    newStartedToday: [...prima.keys()].filter(iniziataOggi).length,
    ...(o.dailyNew !== undefined ? { dailyNew: o.dailyNew } : {}),
    ...(o.dailyReviews !== undefined ? { dailyReviews: o.dailyReviews } : {}),
  });
  const tempi = timePerCard(msRipasso, msNuove);
  return { piano, daRiproporre, tempi, minuti: estimateMinutes(piano.reviews.length, piano.news.length, tempi) };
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
