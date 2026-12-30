// Testi dell'interfaccia nelle due lingue (DESIGN_V3 5). L'italiano sta nel pezzo iniziale ed è la riserva: l'app ha sempre
// parole da mostrare. L'inglese si scarica solo se scelto; se non arriva resta la lingua di prima. `testo()` legge un
// segnale: chi lo usa in un componente si ridisegna quando cambia lingua.
import { signal } from '@preact/signals';
import { PREFERENZE } from '../core/params';
import { it, type ChiaveTesto } from './it';

export type { ChiaveTesto };
export type Lingua = (typeof PREFERENZE.lingua.valori)[number];

/** Chiave di `localStorage` con la lingua scelta, per non aspettare il profilo all'avvio. */
export const CHIAVE_LINGUA = 'scacchi-aperture:lingua';

const CARICATORI: Record<Lingua, () => Promise<Record<ChiaveTesto, string>>> = {
  it: () => Promise.resolve(it),
  en: () => import('./en').then((m) => m.en),
};

export function linguaSalvata(): Lingua {
  try {
    const l = globalThis.localStorage?.getItem(CHIAVE_LINGUA);
    return PREFERENZE.lingua.valori.find((x) => x === l) ?? PREFERENZE.lingua.predefinito;
  } catch {
    return PREFERENZE.lingua.predefinito;
  }
}

// Con un'altra lingua scelta si parte vuoti, per non mostrare un attimo di italiano.
const dizionario = signal<Record<ChiaveTesto, string> | null>(linguaSalvata() === 'it' ? it : null);
/** Lingua dei testi mostrati ora. */
export const linguaAttiva = signal<Lingua>(PREFERENZE.lingua.predefinito);

/** Dopo quanto, senza risposta e senza testi, si mostra la riserva. */
const ATTESA_RISERVA_MS = 3000;

function applica(lingua: Lingua, testi: Record<ChiaveTesto, string>): void {
  dizionario.value = testi;
  linguaAttiva.value = lingua;
  if (typeof document !== 'undefined') document.documentElement.lang = lingua;
}

const usaRiserva = (): void => { if (!dizionario.peek()) applica('it', it); };

let richiesta: Lingua | undefined;

/** Scarica e applica una lingua (`<html lang>` compreso). `false`: non è arrivata e resta quella di prima, o l'italiano. */
export async function caricaLingua(lingua: Lingua): Promise<boolean> {
  richiesta = lingua;
  const attesa = dizionario.peek() ? undefined : setTimeout(usaRiserva, ATTESA_RISERVA_MS);
  try {
    const testi = await CARICATORI[lingua]();
    if (richiesta === lingua) applica(lingua, testi); // altrimenti nel frattempo ne è stata chiesta un'altra
    return true;
  } catch {
    usaRiserva();
    return false;
  } finally {
    clearTimeout(attesa);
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
