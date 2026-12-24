import { describe, expect, it } from 'vitest';
import type { Puzzle } from '../core/model';
import { centroDelLivello, difficoltaDi, filtraPerDifficolta, haTemaPrimo, ordinaPuzzle, quantiPuzzle } from './filtri';

const pz = (id: string, rating: number, extra: Partial<Puzzle> = {}): Puzzle => ({ id, fen: '', moves: [], rating, rd: 80, popularity: 90, plays: 500, themes: [], openingTags: [], families: [], rowHash: '', src: 'lichess-puzzles', ...extra });

describe('difficoltà rispetto al centro del livello (SPEC 3.11)', () => {
  it('centri dei livelli', () => {
    expect([1, 2, 3, 4, 5].map((l) => centroDelLivello(l as 1))).toEqual([800, 1200, 1600, 2000, 2400]);
  });
  it('livello 2 (centro 1200): Facile 750-1049, Medio 1050-1349, Difficile 1350-1649', () => {
    expect(difficoltaDi(749, 1200)).toBeNull();
    expect(difficoltaDi(750, 1200)).toBe('easy');
    expect(difficoltaDi(1049, 1200)).toBe('easy');
    expect(difficoltaDi(1050, 1200)).toBe('medium');
    expect(difficoltaDi(1349, 1200)).toBe('medium');
    expect(difficoltaDi(1350, 1200)).toBe('hard');
    expect(difficoltaDi(1649, 1200)).toBe('hard');
    expect(difficoltaDi(1650, 1200)).toBeNull();
  });
  it('livello 1 (centro 800): il minimo è 400, Facile 400-649', () => {
    expect(difficoltaDi(399, 800)).toBeNull();
    expect(difficoltaDi(400, 800)).toBe('easy');
    expect(difficoltaDi(649, 800)).toBe('easy');
    expect(difficoltaDi(650, 800)).toBe('medium');
    expect(difficoltaDi(950, 800)).toBe('hard');
  });
  it('filtra una lista per livello e difficoltà', () => {
    const l = [pz('a', 800), pz('b', 1000), pz('c', 1300), pz('d', 1800)];
    expect(filtraPerDifficolta(l, 2, 'facile').map((p) => p.id)).toEqual(['a', 'b']);
    expect(filtraPerDifficolta(l, 2, 'medio').map((p) => p.id)).toEqual(['c']);
    expect(filtraPerDifficolta(l, 2, 'difficile')).toEqual([]);
  });
  it('conteggi dall\'indice', () => {
    const voce = { file: 'f-x', count: 9, difficulty: { '2': { easy: 1, medium: 2, hard: 0 } } };
    expect(quantiPuzzle(voce, 2, 'medio')).toBe(2);
    expect(quantiPuzzle(voce, 2, 'difficile')).toBe(0);
    expect(quantiPuzzle(voce, 3, 'facile')).toBe(0);
    expect(quantiPuzzle(undefined, 2, 'facile')).toBe(0);
  });
});

describe('ordine dei puzzle', () => {
  const l = [
    pz('c', 1000, { popularity: 85 }),
    pz('a', 1000, { popularity: 100, themes: ['fork'] }),
    pz('h', 1000, { popularity: 80, themes: ['hangingPiece'] }),
    pz('b', 1000, { popularity: 100, plays: 900 }),
  ];
  it('livelli 1-2: prima hangingPiece, poi popolarità, partite, id', () => {
    expect(haTemaPrimo(1)).toBe(true);
    expect(haTemaPrimo(2)).toBe(true);
    expect(haTemaPrimo(3)).toBe(false);
    expect(ordinaPuzzle(l, 2).map((p) => p.id)).toEqual(['h', 'b', 'a', 'c']);
  });
  it('livelli 3-5: solo popolarità, partite, id', () => {
    expect(ordinaPuzzle(l, 3).map((p) => p.id)).toEqual(['b', 'a', 'c', 'h']);
  });
  it('prima i mai provati, poi i tentati non risolti, per ultimi i risolti; senza doppioni', () => {
    const t = new Map<string, 'risolto' | 'tentato'>([['h', 'risolto'], ['b', 'tentato']]);
    expect(ordinaPuzzle([...l, l[0]!], 2, t).map((p) => p.id)).toEqual(['a', 'c', 'b', 'h']);
  });
});
