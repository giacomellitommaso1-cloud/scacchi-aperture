// Errori di archiviazione tipizzati (SPEC 3.13): l'interfaccia legge `code` e mostra `message`, che è già in italiano.
import type { Errors } from '../core/model';

export const STORAGE_ERROR_CODES = ['non-disponibile', 'piena', 'bloccata', 'versione-futura', 'dati-non-validi', 'esistente', 'non-trovato', 'chiusa', 'errore'] as const;
export type StorageErrorCode = (typeof STORAGE_ERROR_CODES)[number];

const MESSAGES: Record<StorageErrorCode, string> = {
  'non-disponibile': 'Il salvataggio sul dispositivo non è disponibile (forse stai usando la navigazione privata). I progressi non possono essere salvati.',
  'piena': 'Lo spazio sul dispositivo è finito: i progressi non sono stati salvati. Libera spazio e riprova.',
  'bloccata': 'Chiudi le altre schede dell\'app e riprova.',
  'versione-futura': 'I dati sul dispositivo sono stati salvati da una versione più nuova dell\'app. Aggiorna l\'app.',
  'dati-non-validi': 'I dati da salvare non sono validi: non è stato scritto nulla.',
  'esistente': 'Esiste già un elemento con questo identificativo: non è stato scritto nulla.',
  'non-trovato': 'Elemento non trovato.',
  'chiusa': 'Riapri l\'app: è stata aggiornata in un\'altra scheda.',
  'errore': 'Errore imprevisto durante il salvataggio.',
};

export class StorageError extends Error {
  readonly code: StorageErrorCode;
  readonly details: readonly string[];
  constructor(code: StorageErrorCode, options: { cause?: unknown; details?: readonly string[]; message?: string } = {}) {
    super(options.message ?? MESSAGES[code], options.cause === undefined ? undefined : { cause: options.cause });
    this.name = 'StorageError';
    this.code = code;
    this.details = options.details ?? [];
  }
}

export const isStorageError = (e: unknown): e is StorageError => e instanceof StorageError;

/** Errori di validazione dello schema -> StorageError('dati-non-validi'), con i primi motivi. */
export function invalidData(what: string, errors: Errors): StorageError {
  const details = errors.slice(0, 5).map((x) => `${x.path}: ${x.reason}`);
  return new StorageError('dati-non-validi', { details, message: `${MESSAGES['dati-non-validi']} (${what})` });
}

/** Traduce qualunque eccezione di IndexedDB (DOMException o altro) in uno StorageError. */
export function toStorageError(e: unknown, opts: { opening?: boolean } = {}): StorageError {
  if (isStorageError(e)) return e;
  const name = typeof e === 'object' && e !== null && 'name' in e ? String((e as { name: unknown }).name) : '';
  const msg = e instanceof Error ? e.message : '';
  if (name === 'QuotaExceededError' || /quota/i.test(msg)) return new StorageError('piena', { cause: e });
  if (name === 'VersionError') return new StorageError('versione-futura', { cause: e });
  if (name === 'ConstraintError') return new StorageError('esistente', { cause: e });
  if (name === 'SecurityError' || name === 'NotSupportedError') return new StorageError('non-disponibile', { cause: e });
  // InvalidStateError/UnknownError significano "navigazione privata" solo all'apertura; dopo, sono altro.
  if (opts.opening && (name === 'InvalidStateError' || name === 'UnknownError')) return new StorageError('non-disponibile', { cause: e });
  return new StorageError('errore', { cause: e });
}
