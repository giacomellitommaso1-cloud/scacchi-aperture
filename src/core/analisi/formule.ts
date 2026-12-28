// Probabilità di vittoria, calo, giudizi e precisione (SPEC_ANALISI 3). Calcolo riscritto dalle formule
// pubbliche di Lichess, senza copiarne il codice:
// - probabilità di vittoria (scalachess, MIT):
//   https://github.com/lichess-org/scalachess/blob/952c5271103a0fdc26f3e320c3278aa5fea375d2/core/src/main/scala/eval.scala#L108
// - soglie e casi del matto (lila, AGPL-3.0):
//   https://github.com/lichess-org/lila/blob/04c1b027cd1e7bd9b38f0c098d0cc099fa07648a/modules/tree/src/main/Advice.scala
// - precisione di una mossa e di una partita (lila, AGPL-3.0):
//   https://github.com/lichess-org/lila/blob/04c1b027cd1e7bd9b38f0c098d0cc099fa07648a/modules/analyse/src/main/AccuracyPercent.scala
import type { Color, Evaluation } from '../model';
import { GAME_ANALYSIS } from './parametri';

const MOLTIPLICATORE = 0.00368208;
const CP_MAX = 1000;

/** Valore di una posizione dal lato del Bianco. `matto: 0` = matto già sulla scacchiera. */
export type Valore = { cp: number } | { matto: number; vince: Color };

/** Valore di una valutazione del motore (punteggio dal lato del Bianco); `null` se non ha punteggio. */
export function valoreDa(e: Evaluation): Valore | null {
  const l = e.pvs[0];
  if (!l) return null;
  if (l.mate !== undefined && l.mate !== 0) return { matto: Math.abs(l.mate), vince: l.mate > 0 ? 'w' : 'b' };
  return l.cp !== undefined ? { cp: l.cp } : null;
}

/** Da −1 (vince il Nero) a +1 (vince il Bianco); centipedoni limitati a ±1000, il matto vale ±1000. */
export function probabilita(v: Valore): number {
  const cp = 'cp' in v ? Math.max(-CP_MAX, Math.min(CP_MAX, v.cp)) : v.vince === 'w' ? CP_MAX : -CP_MAX;
  return 2 / (1 + Math.exp(-MOLTIPLICATORE * cp)) - 1;
}

/** Calo delle probabilità di chi muove (positivo = ha perso qualcosa), sulla scala da −1 a +1. */
export function caloDi(prima: Valore, dopo: Valore, chi: Color): number {
  return (chi === 'w' ? 1 : -1) * (probabilita(prima) - probabilita(dopo)) + 0; // + 0 evita -0
}

export type Giudizio = 'unica' | 'repertorio' | 'ottima' | 'buona' | 'imprecisione' | 'errore' | 'errore-grave';

/** `concesso`: ora l'avversario ha matto; `mancato`: chi muove aveva matto e non l'ha più. */
export type CambioMatto = 'concesso' | 'mancato';

/** I due soli cambi di matto che contano come errore (MateCreated e MateLost di Advice.scala). */
export function cambioMatto(prima: Valore, dopo: Valore, chi: Color): CambioMatto | null {
  if ('cp' in prima) return 'matto' in dopo && dopo.vince !== chi ? 'concesso' : null;
  if (prima.vince !== chi) return null;
  return 'cp' in dopo || dopo.vince !== chi ? 'mancato' : null;
}

function giudizioMatto(tipo: CambioMatto, prima: Valore, dopo: Valore, chi: Color): Giudizio {
  const segno = chi === 'w' ? 1 : -1;
  // Centipedoni dal lato di chi muove: prima di un matto concesso, dopo un matto mancato (0 se è matto).
  const altro = tipo === 'concesso' ? prima : dopo;
  const cp = 'cp' in altro ? segno * altro.cp : 0;
  const x = tipo === 'concesso' ? -cp : cp;
  return x > 999 ? 'imprecisione' : x > 700 ? 'errore' : 'errore-grave';
}

export interface DaGiudicare {
  prima: Valore;
  dopo: Valore;
  chi: Color;
  /** C'era una sola mossa legale. */
  unica?: boolean;
  /** È la mia mossa nel mio repertorio. */
  repertorio?: boolean;
}

export function giudica({ prima, dopo, chi, unica, repertorio }: DaGiudicare): Giudizio {
  if (unica) return 'unica';
  const buono = (g: 'ottima' | 'buona'): Giudizio => (repertorio ? 'repertorio' : g);
  const calo = caloDi(prima, dopo, chi);
  if ('matto' in prima || 'matto' in dopo) {
    const t = cambioMatto(prima, dopo, chi);
    if (t) return giudizioMatto(t, prima, dopo, chi);
    return buono(calo < GAME_ANALYSIS.bestDrop ? 'ottima' : 'buona');
  }
  if (calo >= GAME_ANALYSIS.blunder) return 'errore-grave';
  if (calo >= GAME_ANALYSIS.mistake) return 'errore';
  if (calo >= GAME_ANALYSIS.inaccuracy) return 'imprecisione';
  return buono(calo >= GAME_ANALYSIS.bestDrop ? 'buona' : 'ottima');
}

/** Precisione di una mossa (0-100) dal calo sulla scala da −1 a +1. */
export function precisioneMossa(calo: number): number {
  if (calo <= 0) return 100;
  const punti = 50 * calo;
  const x = 103.1668100711649 * Math.exp(-0.04354415386753951 * punti) - 3.166924740191411 + 1;
  return Math.max(0, Math.min(100, x));
}

/** Deviazione standard della popolazione. */
function deviazione(xs: readonly number[]): number {
  const media = xs.reduce((a, b) => a + b, 0) / xs.length;
  return Math.sqrt(xs.reduce((a, b) => a + (b - media) ** 2, 0) / xs.length);
}

/**
 * Precisione della partita per colore: media tra la media pesata sulla variabilità e la media armonica.
 * `posizioni` sono i valori di tutte le posizioni (una più delle mosse), `mosse[i]` la precisione della
 * mossa i (`null` = mossa esclusa). La prima mossa è del Bianco.
 */
export function precisionePartita(
  posizioni: readonly Valore[],
  mosse: readonly (number | null)[],
): { w: number | null; b: number | null } {
  const percento = posizioni.map((v) => 50 * (probabilita(v) + 1));
  const ampiezza = Math.max(2, Math.min(8, Math.floor(mosse.length / 10)));
  const inizio = Math.max(0, Math.min(ampiezza, percento.length) - 2);
  const gruppi: number[][] = Array.from({ length: inizio }, () => percento.slice(0, ampiezza));
  for (let i = 0; i + ampiezza <= percento.length; i++) gruppi.push(percento.slice(i, i + ampiezza));
  const pesi = gruppi.map((g) => Math.max(0.5, Math.min(12, deviazione(g))));

  const di = (primo: number): number | null => {
    let n = 0;
    let somma = 0;
    let pesoTotale = 0;
    let inversi = 0;
    for (let i = primo; i < mosse.length; i += 2) {
      const a = mosse[i];
      const p = pesi[i];
      if (a === null || a === undefined || p === undefined) continue;
      n++;
      somma += a * p;
      pesoTotale += p;
      inversi += 1 / Math.max(1, a);
    }
    return n ? (somma / pesoTotale + n / inversi) / 2 : null;
  };
  return { w: di(0), b: di(1) };
}
