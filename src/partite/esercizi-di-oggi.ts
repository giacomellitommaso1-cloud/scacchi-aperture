// Quali esercizi de «I tuoi errori» toccano oggi. Sta a parte perché lo legge anche Oggi, che non deve scaricare il resto.
import { GAME_ANALYSIS } from '../core/analisi/parametri';
import type { ExtraAnswer, Mistake } from '../core/model';
import { scadenza } from '../core/srs';
import { endOfLocalDay, startOfLocalDay } from '../core/srs/day';
import { mossaLegale } from '../core/srs/giudizio';

/** Falso per un esercizio rovinato (per esempio da una copia di sicurezza): non si mostra e non si conta. */
export function esercizioValido(m: Pick<Mistake, 'id' | 'before' | 'playedUci'>): boolean {
  const fen = `${m.id.slice(2)} 0 1`;
  const attesa = m.before.pvs[0]?.moves[0];
  return !!attesa && !!mossaLegale(fen, attesa) && !!mossaLegale(fen, m.playedUci);
}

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
    .filter((m) => !m.deleted && !m.suspended && !fatti.has(m.id) && scadenza(m, now) < fine && esercizioValido(m))
    .sort((a, b) => scadenza(a, now) - scadenza(b, now) || (a.id < b.id ? -1 : 1))
    .slice(0, Math.max(0, GAME_ANALYSIS.maxMistakesPerDay - fatti.size));
}
