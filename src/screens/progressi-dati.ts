// Statistiche (V1-044): lettura del repertorio scelto e statistiche. I calcoli sono di `trainer`,
// `core/srs` e `storage`; qui si mettono insieme. Nessun testo scacchistico.
import type { AlberoUnito } from '../core/model/types';
import { endOfLocalDay } from '../core/srs';
import type { Dati } from '../data';
import type { Storage } from '../storage';
import { calcolaStatistiche, type GiornoGrafico, type Statistiche } from '../trainer';
import { fusoOrario } from './allenamento-dati';
import { AVVISI, leggiScelti, studio } from './repertorio-dati';

/** Chi ha scelto un repertorio e le sue linee. `alberi` vuoto con `scelto` vero: le linee non ci sono più nei dati. */
async function mieLinee(storage: Storage, dati: Dati): Promise<{ scelto: boolean; alberi: AlberoUnito[]; avviso?: string }> {
  const scelti = await leggiScelti(storage, dati);
  if (scelti.some((s) => s.motivo === 'dati')) throw new Error(AVVISI.dati);
  return { scelto: scelti.length > 0, ...studio(scelti) };
}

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
