// V2-020 a.3 (SPEC_UNICA 3): nei testi automatici una frase con percentuale deve dire la fascia, e quella giusta.
// Regole scritte qui, non in `core/explain/fasce.ts` (quello è il codice che produce i testi):
//  - ogni frase con «%» contiene «giocatori» seguito da una fascia scritta a parole (SPEC_UNICA 3);
//  - ogni frequenza di una spiegazione automatica viene dalla fascia della mossa spiegata: la più bassa degli alberi per fascia
//    in cui quella mossa è mia o dell'avversario (`giroDi`). Le frasi con percentuale dicono la fascia (sopra).
import { statisticheDi } from '../../../src/core/statistiche-fasce';
import type { Fact, Level, PositionRecord } from '../../../src/core/model';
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

// I testi scritti a mano non dichiarano la fascia e hanno fatti di frequenza nati per un'altra fascia. Possono restare solo se
// ogni affermazione sulla frequenza è vera nella fascia del fatto, nella fascia della mossa spiegata (il giro) e nella somma
// di tutte le fasce. Il controllo legge le parole della frase: una frase con un fatto di frequenza che non sa classificare
// è uno scarto, come una frase che parla di frequenza senza citare un fatto.

/** Parole che affermano qualcosa sulla frequenza: la frase deve citare un fatto `frequenza`. */
const PARLA_DI_FREQUENZA = /più (?:giocat|spesso|frequent|comun|popolar)|frequenti|si gioca più|si vede (?:di più|di rado|anche)|si vedono|vedrai più|soprattutto|quasi sempre|quasi tutt|di solito|solitamente|di rado|raramente|\bspesso\b|\b(?:molti|tanti)\b|(?:volta|volte|partita|partite) su (?:dieci|cinque|due)\b/iu;

interface Misura { percento: number; posto: number }
interface Affermazione {
  nome: string;
  parole: RegExp;
  /** Vera per le mosse citate dalla frase, in una fascia. */
  vera: (citate: (Misura & { top: boolean })[]) => boolean;
}
const tutte = (p: (m: Misura) => boolean) => (c: Misura[]): boolean => c.every(p);
const almenoUna = (p: (m: Misura) => boolean) => (c: Misura[]): boolean => c.some(p);
const NEGATA = /non è la mossa che si gioca più spesso/iu;
const TRA_LE_PIU = /tra le (?:uscite|risposte|mosse) più (?:comuni|frequenti|giocate)/iu;

const AFFERMAZIONI: readonly Affermazione[] = [
  { nome: '«quasi sempre» (almeno il 90%)', parole: /quasi sempre|quasi tutt/iu, vera: almenoUna((m) => m.percento >= 90) },
  { nome: '«nove su dieci» (almeno l\'85%)', parole: /nove (?:partite|volte) su dieci/iu, vera: almenoUna((m) => m.percento >= 85) },
  { nome: '«più di quattro volte su cinque» (oltre l\'80%)', parole: /quattro (?:partite|volte) su cinque/iu, vera: almenoUna((m) => m.percento > 80) },
  { nome: '«poco meno di una volta su due» (tra il 40% e il 50%)', parole: /poco meno di una (?:partita|volta) su due/iu, vera: almenoUna((m) => m.percento >= 40 && m.percento < 50) },
  { nome: '«più di una volta su due» (oltre il 50%)', parole: /più di una (?:partita|volta) su due/iu, vera: almenoUna((m) => m.percento > 50) },
  { nome: '«di solito» (oltre il 50%)', parole: /di solito|solitamente/iu, vera: almenoUna((m) => m.percento > 50) },
  { nome: '«di rado» (sotto il 10%)', parole: /di rado|raramente/iu, vera: tutte((m) => m.percento < 10) },
  { nome: '«non è la mossa che si gioca più spesso»', parole: NEGATA, vera: tutte((m) => m.posto > 1) },
  { nome: '«tra le più comuni» (tra le prime tre)', parole: TRA_LE_PIU, vera: tutte((m) => m.posto <= 3) },
  { nome: '«soprattutto» (le prime della posizione)', parole: /soprattutto/iu, vera: (c) => c.every((m) => m.posto <= c.length) },
  { nome: '«molti», «spesso» (almeno il 15%)', parole: /\b(?:molti|tanti)\b|sceglie spesso/iu, vera: tutte((m) => m.percento >= 15) },
  {
    nome: 'la più giocata (prima della posizione)', parole: /più (?:giocata|spesso|frequente|comune|popolare)|si vede di più/iu,
    // Le mosse che la frase presenta come prime (`top`) lo sono davvero, e almeno una delle citate è la prima.
    vera: (c) => c.some((m) => m.posto === 1) && c.every((m) => !m.top || m.posto === 1),
  },
];
/** Frasi che citano una frequenza senza affermare quanto: basta che la mossa sia giocata. */
const NEUTRA = /(?<!\p{L})(?:può|puoi|possono|possibile|poi|infine)(?!\p{L})|si vedono anche|si vede anche|tua (?:mossa|risposta)/iu;

export function controllaFrequenzeScritte(
  testi: readonly string[], fatti: readonly Fact[], giro: Level | undefined,
  position: (k: string) => PositionRecord | undefined,
): string[] {
  const motivi = new Set<string>();
  for (const frase of testi.flatMap(frasiDi)) {
    const citate = [...frase.matchAll(/\[\[f:(\d+)\]\]/g)].map((m) => fatti[Number(m[1]) - 1]).filter((f) => f?.type === 'frequenza');
    const parole = frase.replace(/\[\[[^\]]*\]\]/g, ' ').replace(/\s+/g, ' ');
    const dove = accorcia(parole, 60);
    if (citate.length === 0) {
      if (PARLA_DI_FREQUENZA.test(parole)) motivi.add(`frase sulla frequenza senza un fatto che la provi («${dove}»)`);
      continue;
    }
    // La negazione e «tra le più» non sono un primato: si tolgono prima di cercare le altre affermazioni.
    const affermate = AFFERMAZIONI.filter((a) => a.parole.test(a.parole === NEGATA || a.parole === TRA_LE_PIU ? parole : parole.replace(NEGATA, ' ').replace(TRA_LE_PIU, ' ')));
    if (affermate.length === 0 && !NEUTRA.test(parole) && !/^se il /iu.test(parole)) {
      motivi.add(`frase con una frequenza che il controllo non sa leggere («${dove}»)`);
      continue;
    }
    const fasce: (Level | 'tutti')[] = [...new Set([...citate.map((f) => f.level), ...(giro === undefined ? [] : [giro])]), 'tutti'];
    for (const fascia of fasce) {
      const misure = citate.map((f) => {
        const s = statisticheDi(position(f.pos), fascia);
        const m = s?.moves.find((y) => y.uci === f.uci);
        return s && m && m.games > 0
          ? { percento: (m.games / s.games) * 100, posto: 1 + s.moves.filter((y) => y.games > m.games).length, top: f.top === true }
          : undefined;
      });
      const nome = fascia === 'tutti' ? 'nella somma delle fasce' : `nella fascia ${fascia}`;
      if (misure.some((m) => m === undefined)) { motivi.add(`${nome} la mossa citata non risulta giocata («${dove}»)`); continue; }
      for (const a of affermate) {
        if (!a.vera(misure as (Misura & { top: boolean })[])) motivi.add(`${a.nome}: non è vero ${nome} («${dove}»)`);
      }
    }
  }
  return [...motivi];
}
