// Testi di Primi passi (approvati dall'utente): arrivano dalla build, solo nella lingua scelta (vite-primi-passi.ts).
import type { Lingua } from '../testi';

export interface TestiPrimiPassi {
  testi: Record<string, string>;
  esempi: { tappa: number; fen: string; expect: string[] }[];
}

/** `null` = testi non approvati: le tappe non compaiono. */
export const caricaPrimiPassi = (lingua: Lingua): Promise<TestiPrimiPassi | null> =>
  (lingua === 'en' ? import('virtual:primi-passi/en') : import('virtual:primi-passi/it')).then((m) => m.default);
