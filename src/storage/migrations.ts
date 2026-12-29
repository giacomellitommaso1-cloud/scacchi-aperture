// Migrazioni dello schema (SPEC 3.13). `MIGRATIONS[n-1]` porta il database dalla versione n-1 alla n.
// Regole: una migrazione non cancella mai archivi con dati dell'utente; gira dentro la transazione di aggiornamento
// (se fallisce, IndexedDB annulla tutto e il database resta alla versione precedente).
import type { IDBPDatabase, IDBPTransaction } from 'idb';
import { TRANSIZIONE_LIVELLI, migraProfilo, migraRepertorio } from '../core/model';

export type UpgradeTx = IDBPTransaction<unknown, string[], 'versionchange'>;
/**
 * Può restituire una Promise: deve attendere SOLO richieste di IndexedDB della transazione di aggiornamento,
 * altrimenti la transazione si chiude a metà lavoro. Gli archivi si creano prima del primo `await`.
 */
export type Migration = (db: IDBPDatabase<unknown>, tx: UpgradeTx) => void | Promise<void>;

export const DB_NAME = 'scacchi-aperture';

/** Archivi della versione 1 e loro chiavi. CONGELATO: la migrazione 1 non deve cambiare mai. */
export const STORE_KEYS_V1 = Object.freeze({
  meta: 'id',
  profile: 'id',
  repertoires: 'id',
  cards: 'id',
  reviews: 'id',
  puzzleAttempts: 'id',
  courseProgress: 'lessonId',
  treeCache: 'repertoireId',
} as const);
/** Tutti gli archivi dello schema attuale (2). */
export const STORE_KEYS = Object.freeze({
  ...STORE_KEYS_V1,
  answers: 'id',
  games: 'id',
  analyses: 'gameId',
  mistakes: 'id',
} as const);
export type StoreName = keyof typeof STORE_KEYS;

const migrazione1: Migration = (db) => {
  for (const [name, keyPath] of Object.entries(STORE_KEYS_V1)) {
    const s = db.createObjectStore(name, { keyPath });
    if (name === 'reviews') { s.createIndex('cardId', 'cardId'); s.createIndex('ts', 'ts'); }
    if (name === 'cards') s.createIndex('due', 'due');
  }
};

/** Schema 1 → 2 (SPEC_UNICA 4): quattro archivi nuovi, poi profilo e repertori record per record. */
export function migrazione2(tollera: boolean = TRANSIZIONE_LIVELLI): Migration {
  return async (db, tx) => {
    const nuovo = (name: StoreName) => db.createObjectStore(name, { keyPath: STORE_KEYS[name] });
    const answers = nuovo('answers');
    answers.createIndex('ts', 'ts'); answers.createIndex('ref', 'ref');
    nuovo('games').createIndex('playedAt', 'playedAt');
    nuovo('analyses').createIndex('analyzedAt', 'analyzedAt');
    nuovo('mistakes').createIndex('due', 'due');
    // Anche i record cancellati logicamente, o il backup non passerebbe la validazione.
    for (const [name, migra] of [['profile', migraProfilo], ['repertoires', migraRepertorio]] as const) {
      const store = tx.objectStore(name);
      for (const r of await store.getAll()) await store.put(migra(r, tollera));
    }
    await tx.objectStore('treeCache').clear();
  };
}

export const MIGRATIONS: readonly Migration[] = [migrazione1, migrazione2()];
