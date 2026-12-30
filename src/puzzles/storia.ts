// Ciò che si ricava dai tentativi salvati: punteggio attuale, storia per il grafico, puzzle sbagliati da rivedere. Funzioni pure.
import { provvisorio, punteggioIniziale } from '../core/punteggio';
import type { Punteggio } from '../core/punteggio';
import type { ExtraAnswer, PuzzleAttempt } from '../core/model';
import { perStoria } from '../core/srs/ordine';

export type Fase = 'apertura' | 'mediogioco' | 'finale';
export const faseDaiTemi = (temi: readonly string[]): Fase => (temi.includes('opening') ? 'apertura' : temi.includes('endgame') ? 'finale' : 'mediogioco');

const perTempo = (a: PuzzleAttempt, b: PuzzleAttempt): number => perStoria(a, b) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/** Solo i tentativi che hanno dato punteggio, dal più vecchio. I tentativi v1 non ne hanno. */
export function tentativiConPunteggio(tentativi: readonly PuzzleAttempt[]): (PuzzleAttempt & { score: Punteggio })[] {
  return tentativi.filter((t): t is PuzzleAttempt & { score: Punteggio } => !t.deleted && t.score !== undefined).sort(perTempo);
}

export interface PunteggioAttuale extends Punteggio {
  provvisorio: boolean;
  /** Quanti puzzle con punteggio. */
  giocati: number;
}

/** `partenza` = `profile.puzzleStart` (dalla prova iniziale); vale solo finché non c'è nessun puzzle con punteggio. */
export function punteggioAttuale(tentativi: readonly PuzzleAttempt[], partenza?: number): PunteggioAttuale {
  const t = tentativiConPunteggio(tentativi);
  const p = t.at(-1)?.score ?? punteggioIniziale(partenza);
  return { r: p.r, rd: p.rd, vol: p.vol, provvisorio: provvisorio(p), giocati: t.length };
}

export interface PuntoStoria {
  ts: string;
  /** Arrotondato, come si mostra. */
  punteggio: number;
  /** Differenza dal punto precedente, tra valori arrotondati. */
  variazione: number;
  provvisorio: boolean;
  risolto: boolean;
}

/** Un punto per puzzle con punteggio, dal più vecchio (per il grafico). */
export function storiaPunteggio(tentativi: readonly PuzzleAttempt[], partenza?: number): PuntoStoria[] {
  let prima = Math.round(punteggioIniziale(partenza).r);
  return tentativiConPunteggio(tentativi).map((t) => {
    const punteggio = Math.round(t.score.r);
    const punto = { ts: t.ts, punteggio, variazione: punteggio - prima, provvisorio: provvisorio(t.score), risolto: t.solved };
    prima = punteggio;
    return punto;
  });
}

/** I puzzle a cui si è risposto in una sfida: valgono come già visti (SPEC_V2 4), quindi non danno più punteggio. */
export function puzzleVistiInSfida(risposte: readonly ExtraAnswer[]): Set<string> {
  return new Set(risposte.filter((a) => a.kind === 'sfida' && a.item.startsWith('p:')).map((a) => a.item.slice(2)));
}

/** Puzzle sbagliati e non ancora risolti in seguito: l'ultimo errore di ciascuno, dal più recente. */
export function daRivedere(tentativi: readonly PuzzleAttempt[]): PuzzleAttempt[] {
  const m = new Map<string, PuzzleAttempt>();
  for (const t of tentativi.filter((x) => !x.deleted).sort(perTempo)) {
    if (t.solved) m.delete(t.puzzleId);
    // Il rating resta quello di un errore precedente se il più recente non lo ha.
    else m.set(t.puzzleId, { ...m.get(t.puzzleId), ...t });
  }
  return [...m.values()].sort(perTempo).reverse();
}
