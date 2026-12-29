// Filtri e ordine dei puzzle (SPEC 3.11, V1-052). Funzioni pure.
import { LEVELS, LEVELS_LIST, PUZZLE_DIFFICULTY } from '../core/params';
import type { Level, Puzzle } from '../core/model';
import type { ChiaveDifficolta, VocePuzzle } from './tipi';

export type Difficolta = 'facile' | 'medio' | 'difficile';
export const DIFFICOLTA: readonly { valore: Difficolta; etichetta: string; chiave: ChiaveDifficolta }[] = [
  { valore: 'facile', etichetta: 'Facile', chiave: 'easy' },
  { valore: 'medio', etichetta: 'Medio', chiave: 'medium' },
  { valore: 'difficile', etichetta: 'Difficile', chiave: 'hard' },
];
export const DIFFICOLTA_PREDEFINITA: Difficolta = 'medio';

export const chiaveDifficolta = (d: Difficolta): ChiaveDifficolta => DIFFICOLTA.find((x) => x.valore === d)!.chiave;

/** Centro del rating dei puzzle per un livello (SPEC 3.3). */
export const centroDelLivello = (livello: Level): number => LEVELS[livello].puzzleCenter;

/**
 * La colonna dei conteggi dell'indice (preparati attorno a cinque punteggi) più vicina al punteggio personale: centro e
 * conteggi mostrati restano così gli stessi.
 */
export function fasciaPuzzle(punteggio: number): Level {
  return LEVELS_LIST.reduce((a, b) => (Math.abs(LEVELS[b].puzzleCenter - punteggio) < Math.abs(LEVELS[a].puzzleCenter - punteggio) ? b : a));
}

/** Difficoltà di un rating rispetto al centro `c` del livello (SPEC 3.11); `null` se fuori da tutte e tre. Stessi intervalli della pipeline. */
export function difficoltaDi(rating: number, centro: number): ChiaveDifficolta | null {
  const { easyFrom, mediumFrom, hardFrom, hardTo, minRating } = PUZZLE_DIFFICULTY;
  const da = (x: number): number => Math.max(minRating, centro + x);
  if (rating >= da(easyFrom) && rating < da(mediumFrom)) return 'easy';
  if (rating >= da(mediumFrom) && rating < centro + hardFrom) return 'medium';
  if (rating >= centro + hardFrom && rating < centro + hardTo) return 'hard';
  return null;
}

/** Quanti puzzle ha una voce dell'indice (famiglia o tema) con questa difficoltà per il livello. */
export function quantiPuzzle(voce: VocePuzzle | undefined, livello: Level, d: Difficolta): number {
  return voce?.difficulty[String(livello)]?.[chiaveDifficolta(d)] ?? 0;
}

export function filtraPerDifficolta(puzzles: readonly Puzzle[], livello: Level, d: Difficolta): Puzzle[] {
  const centro = centroDelLivello(livello);
  const k = chiaveDifficolta(d);
  return puzzles.filter((p) => difficoltaDi(p.rating, centro) === k);
}

/** Ai livelli 1-2 il filtro predefinito mette prima `hangingPiece` (SPEC 3.11). */
export const TEMA_PRIMO_AI_LIVELLI_BASSI = 'hangingPiece';
export const haTemaPrimo = (livello: Level): boolean => LEVELS[livello].puzzleCenter < 1400;

export type StatoTentativi = ReadonlyMap<string, 'risolto' | 'tentato'>;

/** Popolarità, poi partite giocate (decrescenti), poi id: l'ordine di scelta della pipeline (SPEC 3.11). */
function confronta(a: Puzzle, b: Puzzle): number {
  return b.popularity - a.popularity || b.plays - a.plays || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

/**
 * Ordine in cui si propongono i puzzle: prima quelli mai provati, poi quelli provati e non risolti, per ultimi quelli già risolti;
 * dentro ogni gruppo, ai livelli 1-2 prima `hangingPiece`; poi l'ordine di scelta della pipeline. Senza doppioni (stesso id).
 */
export function ordinaPuzzle(puzzles: readonly Puzzle[], livello: Level, tentativi: StatoTentativi = new Map()): Puzzle[] {
  const visti = new Set<string>();
  const unici = puzzles.filter((p) => (visti.has(p.id) ? false : (visti.add(p.id), true)));
  const gruppo = (p: Puzzle): number => (tentativi.get(p.id) === 'risolto' ? 2 : tentativi.get(p.id) === 'tentato' ? 1 : 0);
  const tema = (p: Puzzle): number => (haTemaPrimo(livello) && p.themes.includes(TEMA_PRIMO_AI_LIVELLI_BASSI) ? 0 : 1);
  return unici.sort((a, b) => gruppo(a) - gruppo(b) || tema(a) - tema(b) || confronta(a, b));
}
