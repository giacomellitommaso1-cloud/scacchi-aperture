// L'archivio dell'app, a sé: chi legge il profilo (impostazioni, all'avvio) non si porta dietro il motore.
import { openStorage } from '../storage';
import type { Storage } from '../storage';

let archivio: Promise<Storage> | null = null;

/** L'archivio dell'app, aperto una volta sola (lo usano anche le schermate: profilo, persistenza). */
export function apriStorage(): Promise<Storage> {
  // Un'apertura fallita non resta in memoria: «Riprova» nelle schermate ci riprova davvero.
  return (archivio ??= openStorage().catch((e: unknown) => { archivio = null; throw e; }));
}
