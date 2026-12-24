// Temi degli esercizi del corso (`COURSE_THEMES`) con il nome mostrato: sono i nomi usati nella VISION 3.7 e nei titoli delle lezioni.
import { COURSE_THEMES } from '../core/params';

export type Tema = (typeof COURSE_THEMES)[number];

export const NOMI_TEMI: Record<Tema, string> = {
  hangingPiece: 'Pezzo non difeso',
  fork: 'Forchetta',
  pin: 'Inchiodatura',
  skewer: 'Infilata',
  discoveredAttack: 'Attacco di scoperta',
  mateIn1: 'Matto in una mossa',
  mateIn2: 'Matto in due',
  trappedPiece: 'Pezzo intrappolato',
};

export const TEMI: readonly Tema[] = COURSE_THEMES;
export const eTema = (x: string): x is Tema => (COURSE_THEMES as readonly string[]).includes(x);
