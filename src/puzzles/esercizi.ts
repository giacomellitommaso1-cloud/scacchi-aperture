// Esercizi del corso (V1-057): puzzle di un tema, adatti al livello. Prima quelli non ancora risolti; tra questi prima la difficoltà
// Medio, poi Facile, poi Difficile; se non bastano (i file dei temi arrivano circa a 2100) quelli con il rating più vicino al livello.
import type { Level, Puzzle } from '../core/model';
import { centroDelLivello, difficoltaDi, ordinaPuzzle } from './filtri';
import type { StatoTentativi } from './filtri';
import { iniziaPuzzle } from './risoluzione';

const POSTO = { medium: 0, easy: 1, hard: 2 } as const;

export function scegliEsercizi(puzzles: readonly Puzzle[], livello: Level, stato: StatoTentativi, n: number): Puzzle[] {
  const centro = centroDelLivello(livello);
  const chiave = (p: Puzzle): [number, number, number] => {
    const d = difficoltaDi(p.rating, centro);
    return [stato.get(p.id) === 'risolto' ? 1 : 0, d === null ? 3 : POSTO[d], d === null ? Math.abs(p.rating - centro) : 0];
  };
  // `sort` è stabile: a parità resta l'ordine di `ordinaPuzzle`.
  return ordinaPuzzle(puzzles, livello, stato)
    .filter((p) => iniziaPuzzle(p) !== null)
    .sort((a, b) => {
      const x = chiave(a);
      const y = chiave(b);
      return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
    })
    .slice(0, n);
}
