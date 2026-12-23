// Progressi del corso (archivio `courseProgress`, SPEC 3.13): un record per lezione.
import type { CourseProgress } from '../core/model';
import type { Storage } from '../storage';

export interface Passo {
  lessonId: string;
  step: number;
  /** Esercizi già fatti (se assente resta quello salvato). */
  done?: number;
  completa?: boolean;
}

/** Il record dopo un passo. Una lezione completata resta completata (con la sua data) anche se la si rilegge. */
export function avanza(prima: CourseProgress | undefined, p: Passo, ora: Date = new Date()): Omit<CourseProgress, 'createdAt' | 'updatedAt' | 'deleted'> {
  const giaFinita = prima?.state === 'completata';
  const finita = p.completa === true || giaFinita;
  const completedAt = giaFinita ? prima.completedAt : finita ? ora.toISOString() : undefined;
  const done = p.completa === true ? 0 : (p.done ?? prima?.done);
  return {
    lessonId: p.lessonId,
    state: finita ? 'completata' : 'in-corso',
    step: p.step,
    ...(done !== undefined ? { done } : {}),
    ...(completedAt !== undefined ? { completedAt } : {}),
  };
}

export async function leggiProgressi(archivio: Pick<Storage, 'courseProgress'>): Promise<CourseProgress[]> {
  return archivio.courseProgress.list();
}

export async function salvaProgresso(archivio: Pick<Storage, 'courseProgress'>, record: Omit<CourseProgress, 'createdAt' | 'updatedAt' | 'deleted'>): Promise<void> {
  await archivio.courseProgress.put(record);
}
