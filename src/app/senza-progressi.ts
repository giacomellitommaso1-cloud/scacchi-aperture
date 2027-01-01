// «Continua senza i progressi»: quando il database non si apre (spazio finito, aggiornamento fallito, dati di una versione
// più nuova, nessuna risposta) l'app usa questo archivio al posto di quello vero: si legge come vuoto e non scrive nulla,
// così i dati sul dispositivo non si possono sovrascrivere. Arriva solo se serve.
import type { Storage, UserStore } from '../storage';
import type { UserBase } from '../core/model/types';

const vuoto = <T>(): Promise<T[]> => Promise.resolve([]);
const niente = (): Promise<undefined> => Promise.resolve(undefined);
const zero = (): Promise<number> => Promise.resolve(0);

/**
 * `guasto` fa l'errore di ogni scrittura: chi la fa dice «non salvato», come per ogni altro guasto. Lo passa chi chiama,
 * così questo pezzo non importa nulla a runtime e non spezza quello iniziale.
 */
export function archivioVuoto(guasto: () => Error): Storage {
  const no = (): Promise<never> => Promise.reject(guasto());
  const elenco = <T extends UserBase>(): UserStore<T> => ({ get: niente, list: vuoto, put: no, softDelete: no });
  return {
    deviceId: 'senza-progressi',
    schemaVersion: 0,
    profile: { get: niente, put: no },
    repertoires: elenco(),
    cards: elenco(),
    puzzleAttempts: elenco(),
    courseProgress: elenco(),
    reviews: { add: no, list: vuoto, count: zero },
    recordReview: no,
    // Anche la lettura per il backup è rifiutata: un file vuoto potrebbe prendere il posto di uno buono.
    backupIO: { snapshot: no, replaceAll: no },
    createMistakes: no,
    recordAnswer: no,
    answers: { add: no, list: vuoto, count: zero },
    runs: { add: no, list: vuoto, count: zero },
    games: { get: niente, list: vuoto, put: no, delete: no, deleteAll: no },
    analyses: { get: niente, list: vuoto, put: no, delete: no },
    mistakes: { ...elenco(), delete: no },
    meta: {
      get: () => Promise.resolve({ id: 'device', deviceId: 'senza-progressi', schemaVersion: 0, sessions: 0 }),
      update: no,
      incrementSessions: no,
    },
    // Copia ricalcolabile: non salvarla non è un guasto.
    treeCache: { get: niente, put: () => Promise.resolve(), delete: () => Promise.resolve() },
    requestPersist: () => Promise.resolve({ supported: false, granted: false }),
    refreshPersist: () => Promise.resolve({ supported: false, granted: false }),
    close: () => undefined,
  };
}
