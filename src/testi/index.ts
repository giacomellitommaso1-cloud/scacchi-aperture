// Testi dell'interfaccia nelle due lingue (DESIGN_V3 5). Si scarica solo la lingua scelta: finché non è arrivata, o se non
// arriva, resta quella di prima. `testo()` legge un segnale: chi lo usa in un componente si ridisegna quando cambia lingua.
import { signal } from '@preact/signals';
import { PREFERENZE } from '../core/params';
import type { ChiaveTesto } from './it';

export type { ChiaveTesto };
export type Lingua = (typeof PREFERENZE.lingua.valori)[number];

/** Chiave di `localStorage` con la lingua scelta, per non aspettare il profilo all'avvio. */
export const CHIAVE_LINGUA = 'scacchi-aperture:lingua';

const CARICATORI: Record<Lingua, () => Promise<Record<ChiaveTesto, string>>> = {
  it: () => import('./it').then((m) => m.it),
  en: () => import('./en').then((m) => m.en),
};

const dizionario = signal<Record<ChiaveTesto, string> | null>(null);
/** Lingua dei testi mostrati ora. */
export const linguaAttiva = signal<Lingua>(PREFERENZE.lingua.predefinito);

export function linguaSalvata(): Lingua {
  try {
    const l = globalThis.localStorage?.getItem(CHIAVE_LINGUA);
    return PREFERENZE.lingua.valori.find((x) => x === l) ?? PREFERENZE.lingua.predefinito;
  } catch {
    return PREFERENZE.lingua.predefinito;
  }
}

let richiesta: Lingua | undefined;

/** Scarica e applica una lingua (`<html lang>` compreso). `false`: non è arrivata e resta quella di prima. */
export async function caricaLingua(lingua: Lingua): Promise<boolean> {
  richiesta = lingua;
  try {
    const testi = await CARICATORI[lingua]();
    if (richiesta !== lingua) return true; // nel frattempo ne è stata chiesta un'altra
    dizionario.value = testi;
    linguaAttiva.value = lingua;
    if (typeof document !== 'undefined') document.documentElement.lang = lingua;
    return true;
  } catch {
    return false;
  }
}

/**
 * Il testo di una chiave nella lingua attiva, con i segnaposto `{nome}` sostituiti. Con `n` uguale a 1 vale la forma
 * `.uno`, se esiste. I decimali si scrivono come li passa chi chiama.
 */
export function testo(chiave: ChiaveTesto, valori?: Record<string, string | number>): string {
  const d = dizionario.value;
  if (!d) return '';
  const uno = `${chiave}.uno` as ChiaveTesto;
  const frase = valori?.['n'] === 1 && d[uno] !== undefined ? d[uno] : d[chiave];
  return valori ? frase.replace(/\{(\w+)\}/g, (tutto, nome: string) => (Object.hasOwn(valori, nome) ? String(valori[nome]) : tutto)) : frase;
}
