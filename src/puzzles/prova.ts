// Prova iniziale di tattica (SPEC_MEMORIA 5.3): 6 puzzle, difficoltà che sale dopo una risposta giusta e scende dopo una sbagliata.
// Propone solo la difficoltà di partenza (`profile.puzzleStart`); i puzzle si giocano con `conPunteggio: false`.
// Per ogni puzzle: `prossimoPuzzle(..., { bersaglio })`, poi la risposta è `vista().riuscito`.
import { PROVA } from '../core/punteggio';

export type StatoProva =
  | { finita: false; numero: number; totale: number; bersaglio: number }
  | { finita: true; partenza: number };

export function statoProva(risposte: readonly boolean[]): StatoProva {
  const totale = PROVA.passi.length;
  const bersaglio = PROVA.passi.reduce((r, passo, i) => (i < risposte.length ? Math.min(PROVA.max, Math.max(PROVA.min, r + (risposte[i] ? passo : -passo))) : r), PROVA.inizio as number);
  return risposte.length >= totale ? { finita: true, partenza: bersaglio } : { finita: false, numero: risposte.length + 1, totale, bersaglio };
}
