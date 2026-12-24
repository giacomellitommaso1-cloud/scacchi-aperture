// Migrazioni dello schema (SPEC 3.13). `MIGRATIONS[n-1]` porta il database dalla versione n-1 alla n.
// Regole: una migrazione non cancella mai archivi con dati dell'utente; gira dentro la transazione di aggiornamento
// (se fallisce, IndexedDB annulla tutto e il database resta alla versione precedente).
import type { IDBPDatabase, IDBPTransaction } from 'idb';

export type UpgradeTx = IDBPTransaction<unknown, string[], 'versionchange'>;
export type Migration = (db: IDBPDatabase<unknown>, tx: UpgradeTx) => void;

export const DB_NAME = 'scacchi-aperture';

/** Archivi della versione 1 e loro chiavi. */
export const STORE_KEYS = {
  meta: 'id',
  profile: 'id',
  repertoires: 'id',
  cards: 'id',
  reviews: 'id',
  puzzleAttempts: 'id',
  courseProgress: 'lessonId',
  treeCache: 'repertoireId',
} as const;
export type StoreName = keyof typeof STORE_KEYS;

export const MIGRATIONS: readonly Migration[] = [
  (db) => {
    for (const [name, keyPath] of Object.entries(STORE_KEYS)) {
      const s = db.createObjectStore(name, { keyPath });
      if (name === 'reviews') { s.createIndex('cardId', 'cardId'); s.createIndex('ts', 'ts'); }
      if (name === 'cards') s.createIndex('due', 'due');
    }
  },
];
