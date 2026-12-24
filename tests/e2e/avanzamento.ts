// Dopo una risposta giusta l'app va avanti da sola: «Avanti» e «Perché?» spariscono, e su una macchina lenta un clic di prova
// può arrivare tardi. Qui il conto alla rovescia si trattiene finché la prova non lo lascia andare.
import { expect, type Page } from '@playwright/test';

/** Uguale ad `AVANZA_MS` di Allenamento (nessun altro timer dell'app dura così). */
const AVANZA_MS = 900;
interface Finestra { tieniAvanzamento: boolean; trattenuti: number }

/** Da chiamare prima di aprire la pagina. */
export const tieniAvanzamento = (page: Page) => page.addInitScript((avanza) => {
  const w = window as unknown as Finestra;
  w.tieniAvanzamento = true;
  w.trattenuti = 0;
  const vero = window.setTimeout.bind(window) as (f: TimerHandler, ms?: number, ...a: unknown[]) => number;
  window.setTimeout = ((f: TimerHandler, ms?: number, ...a: unknown[]) => {
    if (ms !== avanza || !w.tieniAvanzamento) return vero(f, ms, ...a);
    w.trattenuti++;
    return vero(() => {}, 0);
  }) as typeof window.setTimeout;
}, AVANZA_MS);

/** L'app ha chiesto il conto alla rovescia (se `AVANZA_MS` cambia, qui si vede). */
export const avanzamentoTrattenuto = (page: Page) =>
  expect.poll(() => page.evaluate(() => (window as unknown as Finestra).trattenuti)).toBeGreaterThan(0);

/** Da qui in poi i conti alla rovescia sono quelli veri. */
export const lasciaAvanzare = (page: Page) => page.evaluate(() => { (window as unknown as Finestra).tieniAvanzamento = false; });
