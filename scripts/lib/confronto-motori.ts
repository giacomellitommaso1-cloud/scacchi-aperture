// V1-064: parte di calcolo del confronto tra Stockfish leggero (browser) e completo (pipeline).
// Qui non c'è nessun motore: scelta delle posizioni e statistiche, provabili su fixture.
// Regola n.1: ogni numero viene da dati scaricati o da calcoli ripetibili; niente è scritto a mano.
import { applicaUci, positionKey } from '../../src/core/chess';
import type { Evaluation } from '../../src/core/model';
import { SOUND_LOSS_CP, WRONG_MOVE_MIN_FREQ } from '../../src/core/params';
import { lineScore, povScore } from '../../src/core/repertoire/score';

export const SEME_CONFRONTO = 'V1-064';
export const POSIZIONI_CONFRONTO = 500;

/** Una mossa giocata dalla fascia che perde almeno la soglia: la posizione dopo la mossa è quella da analizzare. */
export interface Errore {
  /** Chiave della posizione dopo l'errore. */
  key: string;
  /** Chiave della posizione prima della mossa. */
  padre: string;
  uci: string;
  livelli: number[];
  /** Partite della fascia in cui la mossa è stata giocata (somma dei livelli) e quota nella posizione (massima tra i livelli). */
  partite: number;
  quota: number;
  /** Perdita in centesimi di pedone dal punto di vista di chi ha mosso (>= soglia). */
  perdita: number;
  /** Chi ha mosso l'errore. */
  lato: 'w' | 'b';
}

/** Una posizione di frequenze nella forma compatta del checkpoint: [bianco, patte, nero, [[uci, b, p, n], ...]]. */
export type VoceFreq = readonly [number, number, number, readonly (readonly [string, number, number, number])[]];

const ord = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** Perdita (cp) di chi muove in `padre` giocando una mossa che porta a `figlio`; undefined se manca un punteggio. */
export function perditaMossa(valPadre: Evaluation | undefined, valFiglio: Evaluation | undefined, chiPadre: 'w' | 'b'): number | undefined {
  const a = lineScore(valPadre?.pvs[0]);
  const b = lineScore(valFiglio?.pvs[0]);
  if (a === undefined || b === undefined) return undefined;
  return povScore(a, chiPadre) - povScore(b, chiPadre);
}

/**
 * Cerca gli errori reali della fascia in uno o più livelli. Una mossa conta se: è giocata in almeno `WRONG_MOVE_MIN_FREQ`
 * (1% e 10 partite) della posizione, entrambe le posizioni hanno una valutazione e la perdita è >= `soglia`.
 * Una posizione raggiunta da più mosse o da più livelli compare una sola volta (vale la prima mossa trovata).
 */
export function trovaErrori(
  livelli: ReadonlyMap<number, ReadonlyMap<string, VoceFreq>>,
  evals: ReadonlyMap<string, Evaluation>,
  soglia: number = SOUND_LOSS_CP,
): Errore[] {
  const perFiglio = new Map<string, Errore>();
  for (const livello of [...livelli.keys()].sort((a, b) => a - b)) {
    const voci = livelli.get(livello)!;
    for (const padre of [...voci.keys()].sort(ord)) {
      const ep = evals.get(padre);
      if (!ep) continue;
      const v = voci.get(padre)!;
      const totale = v[0] + v[1] + v[2];
      if (totale <= 0) continue;
      const lato = padre.split(' ')[1] === 'w' ? 'w' : 'b';
      for (const [uci, w, d, n] of v[3]) {
        const partite = w + d + n;
        if (partite < WRONG_MOVE_MIN_FREQ.games || partite / totale < WRONG_MOVE_MIN_FREQ.percent / 100) continue;
        let key: string;
        try {
          key = positionKey(applicaUci(`${padre} 0 1`, uci));
        } catch {
          continue; // mossa illegale nei dati: non si usa
        }
        const ef = evals.get(key);
        const perdita = perditaMossa(ep, ef, lato);
        if (perdita === undefined || perdita < soglia) continue;
        const nuovo: Errore = { key, padre, uci, livelli: [livello], partite, quota: partite / totale, perdita, lato };
        const prima = perFiglio.get(key);
        if (!prima) {
          perFiglio.set(key, nuovo);
          continue;
        }
        // Stessa mossa nella stessa posizione in un altro livello: si sommano le partite. Altrimenti vale la prima trovata
        // (l'ordine di lettura è fisso: livello, poi chiave, poi ordine dei dati).
        if (prima.padre === padre && prima.uci === uci && !prima.livelli.includes(livello)) {
          prima.livelli.push(livello);
          prima.partite += partite;
          prima.quota = Math.max(prima.quota, nuovo.quota);
        }
      }
    }
  }
  return [...perFiglio.values()].sort((a, b) => ord(a.key, b.key));
}

/** Generatore pseudo-casuale (mulberry32): stesso seme, stessa sequenza. */
export function mulberry32(seme: number): () => number {
  let s = seme >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Numero (32 bit) da una stringa-seme (FNV-1a). */
export function semeDaTesto(testo: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < testo.length; i++) {
    h ^= testo.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/**
 * Sceglie `n` posizioni: parte dall'elenco ordinato per chiave, lo mescola (Fisher-Yates) con il seme fisso, prende le prime `n`
 * e le restituisce in ordine di chiave. Se sono meno di `n` le restituisce tutte.
 */
export function scegliPosizioni<T extends { key: string }>(candidati: readonly T[], n: number = POSIZIONI_CONFRONTO, seme: string = SEME_CONFRONTO): T[] {
  const v = [...candidati].sort((a, b) => ord(a.key, b.key));
  const r = mulberry32(semeDaTesto(seme));
  for (let i = v.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [v[i], v[j]] = [v[j]!, v[i]!];
  }
  return v.slice(0, n).sort((a, b) => ord(a.key, b.key));
}

// ---- Statistiche -----------------------------------------------------------------------------------
/** Risultato di un motore su una posizione, dal punto di vista del Bianco; `null` = analisi non disponibile. */
export interface Esito {
  mossa: string;
  /** Punteggio come in `lineScore` (cp, oppure ±(100000 − 100·|matto|)). */
  punteggio: number;
  depth: number;
}
export interface Coppia {
  key: string;
  leggero: Esito | null;
  completo: Esito | null;
  leggeroMs?: number;
}

export function mediana(v: readonly number[]): number | null {
  if (v.length === 0) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
}
export const media = (v: readonly number[]): number | null => (v.length === 0 ? null : v.reduce((a, b) => a + b, 0) / v.length);
const tondo = (x: number | null, cifre = 2): number | null => (x === null ? null : Math.round(x * 10 ** cifre) / 10 ** cifre);
const quota = (a: number, b: number): number | null => (b === 0 ? null : tondo(a / b, 4));

/** Valutazioni con un matto: confronto in cp poco significativo, si contano a parte. */
const èMatto = (p: number): boolean => Math.abs(p) >= 50_000;

export function statisticheConfronto(coppie: readonly Coppia[], sogliaCp: number = SOUND_LOSS_CP) {
  const entrambe = coppie.filter((c) => c.leggero && c.completo);
  const stessa = entrambe.filter((c) => c.leggero!.mossa === c.completo!.mossa).length;
  const senzaMatto = entrambe.filter((c) => !èMatto(c.leggero!.punteggio) && !èMatto(c.completo!.punteggio));
  const diff = senzaMatto.map((c) => c.leggero!.punteggio - c.completo!.punteggio);
  const assolute = diff.map(Math.abs);
  const segnoOpposto = entrambe.filter((c) => Math.sign(c.leggero!.punteggio) * Math.sign(c.completo!.punteggio) < 0).length;
  const matti = entrambe.filter((c) => èMatto(c.leggero!.punteggio) || èMatto(c.completo!.punteggio)).length;
  const tempi = coppie.filter((c) => c.leggeroMs !== undefined).map((c) => c.leggeroMs!);
  const profL = entrambe.map((c) => c.leggero!.depth);
  const profC = entrambe.map((c) => c.completo!.depth);
  return {
    posizioni: coppie.length,
    conEntrambi: entrambe.length,
    leggeroNonDisponibile: coppie.filter((c) => !c.leggero).length,
    completoNonDisponibile: coppie.filter((c) => !c.completo).length,
    stessaMossa: stessa,
    quotaStessaMossa: quota(stessa, entrambe.length),
    valutazione: {
      confrontate: senzaMatto.length,
      conMatto: matti,
      differenzaMediaCp: tondo(media(diff)),
      differenzaAssolutaMediaCp: tondo(media(assolute)),
      differenzaAssolutaMedianaCp: tondo(mediana(assolute)),
      oltreSoglia: assolute.filter((x) => x > sogliaCp).length,
      quotaOltreSoglia: quota(assolute.filter((x) => x > sogliaCp).length, senzaMatto.length),
      sogliaCp,
      segnoOppostoN: segnoOpposto,
      quotaSegnoOpposto: quota(segnoOpposto, entrambe.length),
    },
    profondita: { leggeroMediana: mediana(profL), completoMediana: mediana(profC), leggeroMin: profL.length ? Math.min(...profL) : null, leggeroMax: profL.length ? Math.max(...profL) : null },
    tempoLeggeroMs: { medio: tondo(media(tempi), 0), mediana: tondo(mediana(tempi), 0), max: tempi.length ? Math.max(...tempi) : null, misurate: tempi.length },
  };
}
