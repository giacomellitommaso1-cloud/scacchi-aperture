// Gli archivi di partite e analisi sullo storage vero. La cancellazione (vera) è `storage.games.delete` e
// `storage.games.deleteAll`.
import { GAME_ANALYSIS } from '../core/analisi';
import type { Storage } from '../storage';
import type { ArchivioAnalisi, ArchivioPartite } from './tipi';

export const archivioPartite = (storage: Pick<Storage, 'games'>): ArchivioPartite => ({
  leggi: (id) => storage.games.get(id),
  salva: async (partita) => { await storage.games.put(partita); },
});

export const archivioAnalisi = (storage: Pick<Storage, 'analyses'>): ArchivioAnalisi => ({
  leggi: (gameId) => storage.analyses.get(gameId),
  salva: (analisi) => storage.analyses.put(analisi, { keep: GAME_ANALYSIS.keepAnalyses }),
});
