// La fascia detta a parole nei testi (SPEC_UNICA 3): nell'app non c'è un livello scelto, quindi ogni percentuale di partite
// dice di chi sono le partite. Mai «tua fascia» o «tuo livello».
import type { Fact, Level } from '../model';

export const PAROLE_FASCIA: Readonly<Record<Level, string>> = {
  1: 'sotto i 1000', 2: 'da 1000 a 1399', 3: 'da 1400 a 1799', 4: 'da 1800 a 2199', 5: 'da 2200 in su',
};

/** Espressioni vietate nei testi pubblicati (V6): parlano di un livello dell'utente che l'app non ha. */
export const FASCIA_UTENTE = /\b(?:tua|vostra|questa)\s+fascia\b|\b(?:tuo|vostro)\s+livello\b/iu;

/** «giocatori da 1000 a 1399»: ogni modo di scrivere una fascia di punteggio, giusta o no. */
const SCRITTA = /giocatori\s+(sotto i \d+|da \d+ a \d+|da \d+ in su)/giu;

const livelloDi = (parole: string): Level | undefined =>
  ([1, 2, 3, 4, 5] as const).find((l) => PAROLE_FASCIA[l] === parole.toLowerCase());

/** La fascia scritta nel testo è quella dei fatti della frase. `alberi` = fascia degli alberi dei fatti `metrica`. */
export function controllaFasce(testo: string, fatti: readonly Fact[], alberi: readonly (Level | undefined)[] = []): string[] {
  const errori: string[] = [];
  const provate = [...fatti.flatMap((f) => (f.type === 'frequenza' || f.type === 'risultati' ? [f.level] : [])), ...alberi];
  for (const m of testo.matchAll(SCRITTA)) {
    const l = livelloDi(m[1]!);
    if (l === undefined) errori.push(`«${m[1]}» non è una delle fasce`);
    else if (provate.length === 0 || provate.some((x) => x !== l)) errori.push(`la fascia «${m[1]}» non è quella dei fatti della frase`);
  }
  return errori;
}

/** Il testo senza le fasce scritte: i loro numeri non sono valori di una metrica. */
export const senzaFasce = (testo: string): string => testo.replace(SCRITTA, (tutto, p: string) => (livelloDi(p) === undefined ? tutto : 'giocatori'));
