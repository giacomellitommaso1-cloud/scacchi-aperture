// Programma di oggi (SPEC_HUB 2.3): ripassi, novità, puzzle; poi finisce. Funzioni pure.
// Ripassi e novità li decide `preparaPiano`, con `riservaSecondi: riservaPuzzle(...)`; qui si aggiungono i puzzle, si fissano
// le quantità del giorno e si conta ciò che è fatto.
import type { PuzzleAttempt, Review } from '../model/types';
import { PROGRAMMA_OGGI, SERIE, TIME_PER_CARD } from '../params';
import { localDay } from './day';
import { giorniLocali } from './serie';

export interface Quantita { ripassi: number; novita: number; puzzle: number }
export type VoceProgramma = keyof Quantita;
/** Da salvare in `localStorage` alla chiave `CHIAVE_PROGRAMMA`. */
export interface MemoProgramma extends Quantita { giorno: string }
export const CHIAVE_PROGRAMMA = 'scacchi-aperture:programma-oggi';

/** `minuti` = tetto scelto. */
export const puzzleMinimi = (minuti?: number): number =>
  (minuti !== undefined && minuti <= PROGRAMMA_OGGI.minutiBreve ? PROGRAMMA_OGGI.puzzleBreve : PROGRAMMA_OGGI.puzzle);

/** Secondi per un puzzle: la media personale (ogni risposta al più `maxSeconds`), con pochi tentativi il valore di partenza. */
export function secondiPuzzle(tentativi: readonly Pick<PuzzleAttempt, 'ms' | 'deleted'>[]): number {
  const ms = tentativi.filter((t) => !t.deleted);
  if (ms.length < TIME_PER_CARD.minSamples) return PROGRAMMA_OGGI.secondiPuzzle;
  return ms.reduce((a, t) => a + Math.min(TIME_PER_CARD.maxSeconds, Math.max(0, t.ms) / 1000), 0) / ms.length;
}

/** Il tempo dei puzzle, da togliere al tetto prima di scegliere ripassi e novità. */
export const riservaPuzzle = (minuti: number | undefined, secondi: number = PROGRAMMA_OGGI.secondiPuzzle): number =>
  puzzleMinimi(minuti) * secondi;

/** La somma è sempre almeno quanto serve perché il giorno valga. */
export function programmaOggi(o: { ripassi: number; novita: number; minuti?: number | undefined }): Quantita {
  return { ripassi: o.ripassi, novita: o.novita, puzzle: Math.max(puzzleMinimi(o.minuti), SERIE.risposte - o.ripassi - o.novita) };
}

/**
 * Le quantità si fissano alla prima apertura del giorno. `inCoda` = ciò che il piano ha ancora da fare: con `fatti` dà il
 * totale anche se la memo manca e si è già studiato.
 */
export function fissaProgramma(o: {
  giorno: string; salvato?: MemoProgramma | undefined; inCoda: { ripassi: number; novita: number }; fatti: Quantita; minuti?: number | undefined;
}): MemoProgramma {
  const s = o.salvato;
  if (s?.giorno === o.giorno && [s.ripassi, s.novita, s.puzzle].every((x) => Number.isInteger(x) && x >= 0)) return s;
  return {
    giorno: o.giorno,
    ...programmaOggi({ ripassi: o.inCoda.ripassi + o.fatti.ripassi, novita: o.inCoda.novita + o.fatti.novita, minuti: o.minuti }),
  };
}

/**
 * Le schede già fatte oggi. Novità = primo voto oggi (non quelle di «La so già»); ripassi = altre schede a cui si è risposto
 * oggi (passaggi esclusi). `reviews` = tutti, in ordine di data.
 */
export function schedeDiOggi(reviews: readonly Review[], giorno: string, timeZone: string): { ripassi: Set<string>; novita: Set<string> } {
  const giornoDi = giorniLocali(timeZone);
  const di = (x: Review): string => x.day ?? giornoDi(Date.parse(x.ts));
  const prima = new Map<string, Review>();
  const risposte = new Set<string>();
  for (const r of reviews) {
    if (!prima.has(r.cardId)) prima.set(r.cardId, r);
    if (!r.log?.['passaggio'] && di(r) === giorno) risposte.add(r.cardId);
  }
  const ripassi = new Set<string>(), novita = new Set<string>();
  for (const [id, r] of prima) {
    if (di(r) === giorno) { if (!r.log?.['partenza']) novita.add(id); }
    else if (risposte.has(id)) ripassi.add(id);
  }
  return { ripassi, novita };
}

/** Fatto oggi: le schede di `schedeDiOggi` e i tentativi di puzzle di oggi con punteggio. */
export function fattiOggi(o: {
  reviews: readonly Review[]; puzzleAttempts: readonly PuzzleAttempt[]; giorno: string; timeZone: string;
}): Quantita {
  const { ripassi, novita } = schedeDiOggi(o.reviews, o.giorno, o.timeZone);
  const puzzle = o.puzzleAttempts.filter((t) => !t.deleted && t.score && (t.day ?? localDay(Date.parse(t.ts), o.timeZone)) === o.giorno);
  return { ripassi: ripassi.size, novita: novita.size, puzzle: puzzle.length };
}

export interface RigaProgramma { voce: VoceProgramma; totale: number; fatti: number; finita: boolean }

/**
 * Le righe da mostrare (una riga vuota non compare). Ripassi e novità sono finiti anche se in coda non resta più nulla
 * (repertorio cambiato a metà giornata, tetto esaurito): nessuna riga resta impossibile. Se così le risposte sono meno di
 * quelle che fanno valere il giorno, la riga dei puzzle sale fino a coprirle.
 */
export function righeProgramma(memo: MemoProgramma, fatti: Quantita, inCoda?: { ripassi: number; novita: number }): {
  righe: RigaProgramma[]; finito: boolean;
} {
  const riga = (voce: VoceProgramma, totale: number): RigaProgramma => {
    const n = Math.min(fatti[voce], totale);
    return { voce, totale, fatti: n, finita: n === totale || (voce !== 'puzzle' && inCoda?.[voce] === 0) };
  };
  const studio = (['ripassi', 'novita'] as const).filter((v) => memo[v] > 0).map((v) => riga(v, memo[v]));
  // Solo a studio chiuso: finché c'è da ripassare, le risposte mancanti possono ancora arrivare da lì.
  const puzzle = studio.every((r) => r.finita) ? Math.max(memo.puzzle, SERIE.risposte - fatti.ripassi - fatti.novita) : memo.puzzle;
  const righe = puzzle > 0 ? [...studio, riga('puzzle', puzzle)] : studio;
  return { righe, finito: righe.every((r) => r.finita) };
}
