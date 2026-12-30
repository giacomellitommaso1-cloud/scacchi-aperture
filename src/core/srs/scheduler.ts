// Adattatore Scheduler su ts-fsrs 5.4.2 (SPEC 2: ts-fsrs si importa solo qui).
// Senza passi di apprendimento brevi (enable_short_term falso): gli intervalli sono in giorni e la scheda del modello
// non ha bisogno del campo `learning_steps`.
import { createEmptyCard, fsrs, generatorParameters, Rating, State } from 'ts-fsrs';
import type { Card as FsrsCard, FSRS } from 'ts-fsrs';
import type { Card } from '../model/types';
import { SRS } from '../params';

export type Grade = 'again' | 'hard' | 'good';
/** Valori del campo `rating` di `Review` (modello): 1 Again, 2 Hard, 3 Good. */
export const GRADE_RATING: Readonly<Record<Grade, 1 | 2 | 3>> = { again: 1, hard: 2, good: 3 };

export interface ReviewResult {
  card: Card;
  /** Campi del log ts-fsrs per `Review.log`. */
  log: Record<string, string | number>;
}
export interface Scheduler {
  /** Scheda nuova (ancora mai ripassata), dovuta subito. */
  newCard(id: string, uci: string, now: Date): Card;
  /** Nuova scheda dopo un voto; non modifica quella ricevuta. */
  review(card: Card, grade: Grade, now: Date): ReviewResult;
}

/** SPEC 3.13: giusta al primo tentativo senza suggerimento = Good; giusta dopo suggerimento o secondo tentativo = Hard; sbagliata = Again. */
export function gradeFor(a: { correct: boolean; firstTry: boolean; hintUsed: boolean }): Grade {
  if (!a.correct) return 'again';
  return a.firstTry && !a.hintUsed ? 'good' : 'hard';
}

const RATINGS = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good } as const;

function toFsrs(c: Card): FsrsCard {
  return {
    due: new Date(c.due), stability: c.stability, difficulty: c.difficulty, elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days, learning_steps: 0, reps: c.reps, lapses: c.lapses, state: c.state as State,
    ...(c.last_review !== undefined ? { last_review: new Date(c.last_review) } : {}),
  };
}
function fromFsrs(f: FsrsCard, base: Card, now: Date): Card {
  const { last_review: _drop, ...rest } = base;
  // ts-fsrs 5.4.2 con Good può dare maximum_interval + 1 (obbliga Good > Hard): il tetto di 365 giorni lo garantiamo noi.
  const over = f.scheduled_days > SRS.maximumIntervalDays;
  const scheduled = over ? SRS.maximumIntervalDays : f.scheduled_days;
  const due = over ? new Date(now.getTime() + scheduled * 86_400_000) : f.due;
  return {
    ...rest,
    due: due.toISOString(), stability: f.stability, difficulty: f.difficulty, elapsed_days: f.elapsed_days,
    scheduled_days: scheduled, reps: f.reps, lapses: f.lapses, state: f.state as Card['state'],
    ...(f.last_review ? { last_review: f.last_review.toISOString() } : {}),
    updatedAt: now.toISOString(),
  };
}

export function createFsrsScheduler(): Scheduler {
  const f: FSRS = fsrs(generatorParameters({
    request_retention: SRS.desiredRetention,
    maximum_interval: SRS.maximumIntervalDays,
    enable_fuzz: SRS.enableFuzz,
    enable_short_term: false,
  }));
  return {
    newCard(id, uci, now) {
      const e = createEmptyCard(now);
      const iso = now.toISOString();
      return {
        id, uci, createdAt: iso, updatedAt: iso, deleted: false, due: e.due.toISOString(), stability: e.stability,
        difficulty: e.difficulty, elapsed_days: e.elapsed_days, scheduled_days: e.scheduled_days, reps: e.reps,
        lapses: e.lapses, state: 0, suspended: false,
      };
    },
    review(card, grade, now) {
      // Ultimo ripasso nel futuro (orologio andato avanti): si conta da adesso, zero giorni passati. Stabilità, difficoltà e
      // conteggi restano, e la data salvata torna quella vera: altrimenti la scheda resterebbe sempre da ripassare.
      const futuro = card.last_review !== undefined && Date.parse(card.last_review) > now.getTime();
      const item = f.next(toFsrs(futuro ? { ...card, last_review: now.toISOString() } : card), now, RATINGS[grade]);
      const l = item.log;
      return {
        card: fromFsrs(item.card, card, now),
        log: {
          rating: l.rating, state: l.state, due: l.due.toISOString(), stability: l.stability, difficulty: l.difficulty,
          elapsed_days: l.elapsed_days, scheduled_days: l.scheduled_days, learning_steps: l.learning_steps,
          review: l.review.toISOString(),
        },
      };
    },
  };
}
