import { describe, expect, it } from 'vitest';
import { StorageError } from '../storage/errors';
import { apriStorage, usaArchivio } from './archivio';
import { archivioVuoto } from './senza-progressi';

describe('archivio di «Continua senza i progressi»', () => {
  const st = archivioVuoto(() => new StorageError('non-disponibile'));
  it('si legge come vuoto', async () => {
    await expect(st.profile.get()).resolves.toBeUndefined();
    for (const s of [st.repertoires, st.cards, st.puzzleAttempts, st.courseProgress, st.mistakes, st.games, st.reviews, st.answers, st.runs, st.analyses]) {
      await expect(s.list()).resolves.toEqual([]);
    }
    await expect(st.meta.get()).resolves.toMatchObject({ sessions: 0 });
  });
  it('rifiuta ogni scrittura, e anche il backup', async () => {
    const scritture = [
      () => st.profile.put({}), () => st.repertoires.put({} as never), () => st.cards.put({} as never), () => st.cards.softDelete('x'),
      () => st.reviews.add({} as never), () => st.recordReview({} as never, {} as never), () => st.answers.add({} as never),
      () => st.runs.add({} as never), () => st.games.put({} as never), () => st.games.deleteAll(), () => st.games.delete('x'),
      () => st.analyses.put({} as never, { keep: 1 }), () => st.mistakes.delete('x'), () => st.createMistakes([], { maxPerGame: 1 }),
      () => st.recordAnswer('x', 'r', (m) => ({ mistake: m, answer: {} as never })), () => st.meta.update({}),
      () => st.backupIO.snapshot(), () => st.backupIO.replaceAll({} as never),
    ];
    for (const s of scritture) await expect(s()).rejects.toBeInstanceOf(StorageError);
  });
  it('preso il posto di quello vero, l’app apre solo questo', async () => {
    usaArchivio(st);
    await expect(apriStorage()).resolves.toBe(st);
  });
});
