// Popolarità delle aperture per fascia (V1-025): quante partite di ogni livello passano dalla posizione dell'apertura, ogni
// 10.000 partite dalla posizione iniziale. Dai checkpoint delle frequenze (nel repository): nessuna richiesta, nessun numero a mano.
import { existsSync } from 'node:fs';
import { positionKey } from '../../src/core/chess';
import type { Level, Opening, SourceRef } from '../../src/core/model';
import { espandi, fileCheckpoint, leggiFileFrequenze } from './frequenze';

export const POPOLARITA_SU = 10_000;
const LIVELLI: readonly Level[] = [1, 2, 3, 4, 5];
const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/** `popTot`: il numero unico (partite delle cinque fasce sommate). `pop` resta finché l'app lo legge (fino a U10). */
export type AperturaPopolare = Opening & { popTot?: number };
export interface Popolarita { aperture: AperturaPopolare[]; fonti: SourceRef[] }

/**
 * Aggiunge `pop` (un numero per livello, dal primo al quinto) e `popTot` (sulle partite sommate) alle aperture giocate. Vale solo se i cinque checkpoint ci sono:
 * una fascia senza dati non si confonde con una fascia che non gioca l'apertura. Posizione assente dal checkpoint = 0 (sotto
 * le soglie di scaricamento).
 */
export function aggiungiPopolarita(aperture: readonly Opening[], cartella?: string): Popolarita | undefined {
  const file = LIVELLI.map((l) => fileCheckpoint(l, cartella));
  if (!file.every((p) => existsSync(p))) return undefined;
  const radice = positionKey(INIZIALE);
  const letti = LIVELLI.map((l, i) => leggiFileFrequenze(file[i]!, l));
  const partite = letti.map((f) => (key: string): number => {
    const v = f.entries[key];
    return v ? espandi(v, f.src).games : 0;
  });
  if (partite.some((p) => p(radice) <= 0)) return undefined;
  return {
    fonti: letti.map((f) => f.fonte),
    aperture: aperture.map((o) => {
      const pop = partite.map((p) => Math.round((p(o.key) / p(radice)) * POPOLARITA_SU));
      const somma = (k: string): number => partite.reduce((n, p) => n + p(k), 0);
      const popTot = Math.round((somma(o.key) / somma(radice)) * POPOLARITA_SU);
      return pop.some((x) => x > 0) ? { ...o, pop, popTot } : { ...o };
    }),
  };
}
