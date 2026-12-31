// Quali esercizi de «I tuoi errori» toccano oggi. Sta a parte perché lo legge anche Oggi, che non deve scaricare il resto.
import { GAME_ANALYSIS } from '../core/analisi/parametri';
import type { ExtraAnswer, Mistake } from '../core/model';
import { scadenza } from '../core/srs';
import { endOfLocalDay, startOfLocalDay } from '../core/srs/day';

/**
 * «I tuoi errori» di oggi: gli esercizi in scadenza, dal più arretrato, al massimo `maxMistakesPerDay` al giorno contando
 * quelli già fatti oggi (fuori dal conteggio delle mosse nuove). `answers` = `storage.answers.list({ kind: 'errori' })`.
 */
export function erroriDiOggi(
  mistakes: readonly Mistake[], answers: readonly ExtraAnswer[], now: Date, timeZone: string,
): Mistake[] {
  const inizio = startOfLocalDay(now, timeZone).getTime();
  const fine = endOfLocalDay(now, timeZone).getTime();
  const fatti = new Set(
    answers.filter((a) => a.kind === 'errori' && Date.parse(a.ts) >= inizio && Date.parse(a.ts) < fine).map((a) => a.item),
  );
  return mistakes
    .filter((m) => !m.deleted && !m.suspended && !fatti.has(m.id) && scadenza(m, now) < fine)
    .sort((a, b) => scadenza(a, now) - scadenza(b, now) || (a.id < b.id ? -1 : 1))
    .slice(0, Math.max(0, GAME_ANALYSIS.maxMistakesPerDay - fatti.size));
}
