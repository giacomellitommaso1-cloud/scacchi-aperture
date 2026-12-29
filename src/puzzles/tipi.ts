// Tipi dei file dei puzzle (SPEC 3.11): `index.json.gz`, `f-<famiglia>.json.gz` e `t-<tema>.json.gz`.
import type { Level, Puzzle } from '../core/model';

export type ChiaveDifficolta = 'easy' | 'medium' | 'hard';
export type ConteggiDifficolta = Record<ChiaveDifficolta, number>;

export interface VocePuzzle {
  /** Nome come in chess-openings (inglese). */
  family?: string;
  theme?: string;
  id?: string;
  /** Nome del file senza estensione (`f-<famiglia>` o `t-<tema>`). */
  file: string;
  count: number;
  /** Per livello (1-5): quanti puzzle ci sono in Facile, Medio, Difficile rispetto al centro di quel livello. */
  difficulty: Record<string, ConteggiDifficolta>;
}

export interface IndicePuzzle {
  formatVersion: number;
  src: string;
  families: (VocePuzzle & { family: string; id: string })[];
  themes: (VocePuzzle & { theme: string })[];
  /** Raccolta generale, un file `g-<rating>` per fascia di 100 punti (SPEC_PUZZLE_V2 1). */
  general?: IndiceGenerale;
}

export interface IndiceGenerale {
  src: string;
  count: number;
  bands: { rating: number; file: string; count: number }[];
  themes: Record<string, number>;
}

export interface FilePuzzle {
  formatVersion: number;
  puzzles: Puzzle[];
}

export type { Level, Puzzle };
