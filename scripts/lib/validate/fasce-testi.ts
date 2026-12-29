// V2-020 a.3 (SPEC_UNICA 3): nei testi automatici una frase con percentuale deve dire la fascia, e quella giusta.
// Regole scritte qui, non in `core/explain/fasce.ts` (quello è il codice che produce i testi):
//  - ogni frase con «%» contiene «giocatori» seguito da una fascia scritta a parole (SPEC_UNICA 3);
//  - ogni frequenza di una spiegazione automatica viene dalla fascia della mossa spiegata: la più bassa degli alberi per fascia
//    in cui quella mossa è mia o dell'avversario (`giroDi`). Le frasi con percentuale dicono la fascia (sopra).
import type { Fact, Level } from '../../../src/core/model';
import { accorcia } from './tipi';

/** Le fasce come si scrivono nei testi (SPEC_UNICA 3). Copia qui: il validatore non legge il codice che scrive i testi. */
export const FASCE_A_PAROLE: Readonly<Record<Level, string>> = {
  1: 'sotto i 1000', 2: 'da 1000 a 1399', 3: 'da 1400 a 1799', 4: 'da 1800 a 2199', 5: 'da 2200 in su',
};

const FASCIA_SCRITTA = /giocatori\s+(sotto i \d+|da \d+ a \d+|da \d+ in su)/giu;

/** Le frasi di un testo: spezzate dopo il punto, il punto esclamativo o l'interrogativo seguiti da uno spazio. */
export function frasiDi(testo: string): string[] {
  return testo.split(/(?<=[.!?])\s+/).map((f) => f.trim()).filter((f) => f.length > 0);
}

/** Fascia scritta in una frase, se c'è (la prima). */
export function fasciaScritta(frase: string): Level | undefined {
  for (const m of frase.matchAll(FASCIA_SCRITTA)) {
    const trovata = ([1, 2, 3, 4, 5] as const).find((l) => FASCE_A_PAROLE[l] === m[1]!.toLowerCase());
    if (trovata !== undefined) return trovata;
  }
  return undefined;
}

/** Un albero per fascia, ridotto a ciò che serve: per posizione (chiave), le mosse che lo albero contiene. */
export interface AlberoPerFascia {
  level: number;
  nodes: { key: string; my?: { uci: string }; opp?: { uci: string }[]; excluded?: { uci: string }[] }[];
}

/**
 * Il giro della mossa spiegata: la fascia più bassa degli alberi per fascia in cui la mossa è mia o risposta dell'avversario
 * (come `mosseDellAlbero` in data:spiegazioni, SPEC_UNICA 3). Le mosse solo escluse non contano. `undefined` se nessun albero
 * la ha: allora la regola non si può verificare, e lo dice chi chiama.
 */
export function giroDi(alberi: Iterable<AlberoPerFascia>): (pos: string, uci: string) => Level | undefined {
  const mappa = new Map<string, number>();
  const metti = (k: string, l: number): void => { mappa.set(k, Math.min(mappa.get(k) ?? 9, l)); };
  for (const t of alberi) {
    for (const n of t.nodes) {
      if (n.my) metti(`${n.key}\u0000${n.my.uci}`, t.level);
      for (const m of n.opp ?? []) metti(`${n.key}\u0000${m.uci}`, t.level);
    }
  }
  return (pos, uci) => {
    const l = mappa.get(`${pos}\u0000${uci}`);
    return l === undefined ? undefined : (l as Level);
  };
}

/**
 * Motivi di un testo automatico (vuoto = ok). `giro` è la fascia della mossa spiegata (`giroDi`): ogni frequenza della
 * spiegazione deve venire da quella fascia. Senza `giro` (la mossa spiegata non è negli alberi) le frequenze non si verificano.
 */
export function controllaFasceTesti(
  testo: string, fatti: readonly Fact[], giro: Level | undefined,
): { motivi: string[]; nonVerificate: number } {
  const motivi: string[] = [];
  for (const frase of frasiDi(testo)) {
    if (frase.includes('%') && fasciaScritta(frase) === undefined) {
      motivi.push(`frase con percentuale senza la fascia («${accorcia(frase, 60)}»)`);
    }
  }
  let nonVerificate = 0;
  for (const f of fatti) {
    if (f.type !== 'frequenza') continue;
    if (giro === undefined) { nonVerificate++; continue; }
    if (f.level !== giro) motivi.push(`frequenza di ${f.uci} dalla fascia ${f.level}: la mossa spiegata è della fascia ${giro} (la più bassa degli alberi che la hanno)`);
  }
  return { motivi, nonVerificate };
}
