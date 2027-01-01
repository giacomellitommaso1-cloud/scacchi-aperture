// L'archivio dell'app, a sé: chi legge il profilo (impostazioni, all'avvio) non si porta dietro il motore.
import { openStorage } from '../storage';
import type { Storage } from '../storage';

let archivio: Promise<Storage> | null = null;

/**
 * Mette un altro archivio al posto di quello dell'app, per il resto della visita: lo usa «Continua senza i progressi»
 * (`senza-progressi`), così nulla scrive più sui dati veri, nemmeno se il database risponde in ritardo.
 */
export function usaArchivio(s: Storage): void {
  archivio = Promise.resolve(s);
}

/** L'archivio dell'app, aperto una volta sola (lo usano anche le schermate: profilo, persistenza). */
export function apriStorage(): Promise<Storage> {
  // Un'apertura fallita non resta in memoria: «Riprova» nelle schermate ci riprova davvero.
  return (archivio ??= openStorage().catch((e: unknown) => { archivio = null; throw e; }));
}
