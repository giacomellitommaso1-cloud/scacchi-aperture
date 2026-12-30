// La mia mossa: una sola per posizione (SPEC 3.6.3). Funzione pura e deterministica.
import { applicaUci, materiale } from '../chess';
import type { Color, Evaluation, MyMoveRule } from '../model/types';
import type { LeafReason } from './leaf';
import { MATERIAL_HORIZON_PLIES, MIN_EVAL_DEPTH } from '../params';
import { candidatesWithinTolerance, clampToleranceCp } from './tolerance';
import type { Candidate } from './tolerance';
import type { OpponentError } from './opponent';
import { usableEval } from './score';

export interface MyMoveInput {
  myColor: Color;
  /** Analisi MultiPV della posizione in cui muovo io (con profondità). */
  evalP: Evaluation | undefined;
  /** L'ultima mossa dell'avversario è un errore (perdita > soundLossCp)? Si ricava con `opponentErrorKind`. */
  opponentError: OpponentError;
  /** Mossa scelta dall'utente in questa posizione (UCI), se c'è. */
  userChoice?: string;
  /** Chiave d'apertura del repertorio (SPEC 3.6.4), se c'è. */
  identityKey?: string;
  /** Nomi delle aperture (da `chess-openings`) della posizione che si ottiene giocando `uci`. */
  namesAfter?: (uci: string) => readonly string[];
  /**
   * Presente solo se la posizione sta sulla linea più corta della chiave, prima della posizione della chiave: la mossa
   * successiva di quella linea (UCI). Finché c'è, il nome dell'apertura non si guarda (DECISIONS, V1-066).
   */
  keyLineNext?: string;
  /** La posizione in cui muovo: serve a rigiocare le linee per il materiale (V2-018). Senza, quel controllo non si fa. */
  fen?: string;
  /** Linea migliore dell'analisi della posizione che si ottiene giocando `uci` (senza `uci`), se quell'analisi c'è. */
  lineAfter?: (uci: string) => readonly string[] | undefined;
  toleranceCp?: number;
  minDepth?: number;
}

/**
 * Materiale guadagnato (positivo) o perso (pedoni, dal mio punto di vista) lungo la linea: si guarda dopo una mia mossa (numero
 * dispari di semimosse, così uno scambio in corso ha avuto la ripresa), l'ultima entro `MATERIAL_HORIZON_PLIES`.
 * `undefined` se la linea è troppo corta per dirlo (meno di 3 semimosse).
 */
export function saldoDellaLinea(fen: string, mosse: readonly string[], colore: Color): number | undefined {
  const n = Math.min(MATERIAL_HORIZON_PLIES, mosse.length - ((mosse.length + 1) % 2));
  if (n < 3) return undefined;
  const mio = (f: string): number => {
    const m = materiale(f);
    return colore === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
  };
  return mio(mosse.slice(0, n).reduce((f, u) => applicaUci(f, u), fen)) - mio(fen);
}

export type MyMoveResult =
  | { ok: true; uci: string; rule: MyMoveRule; lossCp: number; candidates: Candidate[] }
  | { ok: false; leaf: Extract<LeafReason, 'analisi-non-disponibile'> };

/**
 * Regola, nell'ordine: 1 punizione (migliore, sempre), 2 scelta dell'utente se è candidata,
 * 3 identità dell'apertura: sulla linea della chiave la mossa successiva della linea se è candidata (altrimenti la migliore);
 * altrove il primo candidato il cui nome contiene la chiave; 4 migliore.
 * V2-018: nella ricerca per nome si salta il candidato che cede un pedone o più quando la migliore non cede, salvo «Gambit» nel
 * nome della chiave o della posizione ottenuta. Lo devono dire sia l'analisi di P sia, dove c'è, quella della posizione che
 * segue la mossa (più profonda di una semimossa).
 * Senza analisi utilizzabile: nessuna mossa e foglia `analisi-non-disponibile`.
 */
export function chooseMyMove(input: MyMoveInput): MyMoveResult {
  if (!usableEval(input.evalP, input.minDepth ?? MIN_EVAL_DEPTH)) return { ok: false, leaf: 'analisi-non-disponibile' };
  // Se non si sa se l'ultima mossa dell'avversario è un errore, la regola 1 non si può applicare: nessuna mossa inventata.
  if (input.opponentError === 'non-determinabile') return { ok: false, leaf: 'analisi-non-disponibile' };
  const candidates = candidatesWithinTolerance(input.evalP, input.myColor, clampToleranceCp(input.toleranceCp));
  const best = candidates[0];
  if (!best) return { ok: false, leaf: 'analisi-non-disponibile' };
  const pick = (c: Candidate, rule: MyMoveRule): MyMoveResult => ({ ok: true, uci: c.uci, rule, lossCp: c.lossCp, candidates });

  if (input.opponentError === 'si') return pick(best, 'punizione');
  if (input.userChoice !== undefined) {
    const c = candidates.find((x) => x.uci === input.userChoice);
    if (c) return pick(c, 'scelta');
  }
  if (input.keyLineNext !== undefined) {
    const c = candidates.find((x) => x.uci === input.keyLineNext);
    return c ? pick(c, 'identita') : pick(best, 'migliore');
  }
  if (input.identityKey && input.namesAfter) {
    const key = input.identityKey;
    const names = input.namesAfter;
    const saldo = (mosse: readonly string[]): number | undefined => (input.fen === undefined ? undefined : saldoDellaLinea(input.fen, mosse, input.myColor));
    const diP = (uci: string): number | undefined => saldo(input.evalP!.pvs.find((p) => p.moves[0] === uci)?.moves ?? [uci]);
    /** Il saldo secondo l'analisi della posizione dopo la mossa; se manca o è troppo corta, quello di P. */
    const confermato = (uci: string): number | undefined => {
      const dopo = input.lineAfter?.(uci);
      return (dopo ? saldo([uci, ...dopo]) : undefined) ?? diP(uci);
    };
    const cede = (uci: string): boolean => {
      if (uci === best.uci || key.includes('Gambit') || names(uci).some((n) => n.includes('Gambit'))) return false;
      const mia = diP(uci), migliore = diP(best.uci);
      if (mia === undefined || migliore === undefined || !(mia <= -1 && migliore >= 0)) return false;
      // Solo se P lo dice si chiede l'altra analisi: deve dire la stessa cosa.
      const miaDopo = confermato(uci), miglioreDopo = confermato(best.uci);
      return miaDopo! <= -1 && miglioreDopo! >= 0;
    };
    const c = candidates.find((x) => names(x.uci).some((n) => n.includes(key)) && !cede(x.uci));
    if (c) return pick(c, 'identita');
  }
  return pick(best, 'migliore');
}
