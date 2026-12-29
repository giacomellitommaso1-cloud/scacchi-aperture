// Oggi e Statistiche (V1-044): lettura del repertorio scelto, piano del giorno e statistiche. I calcoli sono di `trainer`,
// `core/srs` e `storage`; qui si mettono insieme. Nessun testo scacchistico.
import type { AlberoUnito } from '../core/model/types';
import { BACKUP_REMINDER_DAYS, TIME_PER_CARD } from '../core/params';
import { endOfLocalDay, minutiPiano, localDay, startOfLocalDay, type TimePerCard } from '../core/srs';
import type { Dati } from '../data';
import { backupReminderDue } from '../storage/backup';
import type { Storage } from '../storage';
import { calcolaStatistiche, indicizza, preparaPiano, type GiornoGrafico, type Modo, type Statistiche } from '../trainer';
import { fusoOrario, prossimoRipasso, quante, type Limiti } from './allenamento-dati';
import { AVVISI, leggiScelti, studio } from './repertorio-dati';

/** Chi ha scelto un repertorio e le sue linee. `alberi` vuoto con `scelto` vero: le linee non ci sono più nei dati. */
async function mieLinee(storage: Storage, dati: Dati): Promise<{ scelto: boolean; alberi: AlberoUnito[]; avviso?: string }> {
  const scelti = await leggiScelti(storage, dati);
  if (scelti.some((s) => s.motivo === 'dati')) throw new Error(AVVISI.dati);
  return { scelto: scelti.length > 0, ...studio(scelti) };
}

export interface DatiOggi {
  stato: 'senza-repertorio' | 'senza-linee' | 'pronto';
  ripassi: number;
  nuove: number;
  /** Rimasti fuori dal piano per i limiti del giorno: servono a «Ancora 5 minuti». */
  altriRipassi: number;
  altreNuove: number;
  tempi: TimePerCard;
  /** Ha già risposto almeno una volta oggi. */
  fattoOggi: boolean;
  prossimo: string | null;
  statistiche: Statistiche | null;
  backup: boolean;
  /** Non è mai stata salvata una copia. */
  maiSalvato: boolean;
  /** Posizioni che non si allenano per le mosse cambiate (`studio`). */
  avviso?: string;
}

export async function caricaOggi(
  storage: Storage, dati: Dati, limiti: Limiti, adesso = new Date(), fuso = fusoOrario(),
): Promise<DatiOggi> {
  const vuoto: DatiOggi = {
    stato: 'senza-repertorio', ripassi: 0, nuove: 0, altriRipassi: 0, altreNuove: 0,
    tempi: { review: TIME_PER_CARD.reviewSeconds, new: TIME_PER_CARD.newSeconds, pass: TIME_PER_CARD.passSeconds }, fattoOggi: false, prossimo: null, statistiche: null, backup: false, maiSalvato: false,
  };
  const backup = await backupReminderDue(storage, adesso, fuso, BACKUP_REMINDER_DAYS).catch(() => false);
  const { scelto, alberi, avviso } = await mieLinee(storage, dati);
  if (!scelto) return { ...vuoto, backup };
  if (alberi.length === 0) return { ...vuoto, stato: 'senza-linee', backup };
  const [o, statistiche, oggi, prossimo] = await Promise.all([
    preparaPiano({ storage, alberi, now: adesso, timeZone: fuso, dailyNew: limiti.nuoveAlGiorno, dailyReviews: limiti.ripassiAlGiorno, minutes: limiti.minuti }),
    calcolaStatistiche({ storage, alberi, now: adesso, timeZone: fuso }),
    storage.reviews.list({ since: startOfLocalDay(adesso, fuso).toISOString() }),
    prossimoRipasso(storage, indicizza(alberi), adesso),
  ]);
  const n = quante(o);
  const maiSalvato = !(await storage.meta.get()).lastBackupAt;
  // Senza nessuna copia, il primo giorno di uso non si chiede nulla: serve almeno una risposta di un giorno prima.
  const daRicordare = backup && (!maiSalvato || (await storage.reviews.count()) > oggi.length);
  return {
    stato: 'pronto', ripassi: n.ripassi, nuove: n.nuove,
    altriRipassi: o.piano.overflowReviews.length, altreNuove: o.piano.overflowNews.length,
    tempi: o.tempi, fattoOggi: oggi.length > 0, prossimo, statistiche, backup: daRicordare, maiSalvato,
    ...(avviso ? { avviso } : {}),
  };
}

export interface Selezione { ripassi: boolean; nuove: boolean }

/** Che cosa parte con la scelta fatta: `null` se non c'è nulla di spuntato. */
export function modoScelto(d: Pick<DatiOggi, 'ripassi' | 'nuove'>, s: Selezione): Modo | null {
  const r = s.ripassi && d.ripassi > 0;
  const n = s.nuove && d.nuove > 0;
  return r && n ? 'piano' : r ? 'ripassa' : n ? 'impara' : null;
}

export function minutiScelti(d: Pick<DatiOggi, 'ripassi' | 'nuove' | 'tempi'>, s: Selezione): number {
  return minutiPiano(s.ripassi ? d.ripassi : 0, s.nuove ? d.nuove : 0, d.tempi).totale;
}

/**
 * Vero se la stima usa i tempi dell'utente: il costo di un ripasso si misura sulle sue risposte (`core/srs`, con abbastanza
 * risposte). Il tempo di una mossa nuova e di un passaggio non si misura mai dalle risposte, quindi non si guarda.
 */
export const stimaPersonale = (t: TimePerCard): boolean => t.review !== TIME_PER_CARD.reviewSeconds;

/** Millisecondi alla prossima mezzanotte locale. */
export const msAlCambioGiorno = (adesso = new Date(), fuso = fusoOrario()): number => endOfLocalDay(adesso, fuso).getTime() - adesso.getTime();

export interface DatiStatistiche {
  scelto: boolean;
  statistiche: Statistiche;
  avviso?: string;
}

export async function caricaStatistiche(
  storage: Storage, dati: Dati, colore: 'w' | 'b' | undefined, adesso = new Date(), fuso = fusoOrario(),
): Promise<DatiStatistiche> {
  const { scelto, alberi, avviso } = await mieLinee(storage, dati);
  const statistiche = await calcolaStatistiche({ storage, alberi, now: adesso, timeZone: fuso, ...(colore ? { colore } : {}) });
  return { scelto, statistiche, ...(avviso ? { avviso } : {}) };
}

/** `AAAA-MM-GG` scritto per esteso («3 marzo»): è già un giorno locale, il fuso non lo deve spostare. */
export const giornoEsteso = (giorno: string): string =>
  new Date(`${giorno}T12:00:00Z`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', timeZone: 'UTC' });

export function totali(giorni: readonly GiornoGrafico[]): { risposte: number; giuste: number; massimo: number } {
  return {
    risposte: giorni.reduce((a, g) => a + g.risposte, 0),
    giuste: giorni.reduce((a, g) => a + g.giuste, 0),
    massimo: Math.max(0, ...giorni.map((g) => g.risposte)),
  };
}

export const oggiLocale = (adesso = new Date()): string => localDay(adesso, fusoOrario());
