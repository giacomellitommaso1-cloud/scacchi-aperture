import type { Plugin } from 'vite';

export interface SorgentePrimiPassi {
  status?: string | undefined;
  it?: Record<string, string>;
  en?: Record<string, string>;
  esempi?: { tappa: number; fen: string; expect: string[] }[];
}
export function datiPubblicati(s: SorgentePrimiPassi, lingua: 'it' | 'en'): import('./src/screens/primi-passi-testi').TestiPrimiPassi | null;
export function primiPassi(): Plugin;
