// Archiviazione persistente (SPEC 3.13): `navigator.storage.persist()` e stato reale.

/** La parte di `navigator.storage` che serve; si può sostituire nei test. */
export interface StorageManagerLike {
  persist?: () => Promise<boolean>;
  persisted?: () => Promise<boolean>;
  estimate?: () => Promise<{ quota?: number; usage?: number }>;
}

/** `supported` falso: il browser non offre persist(). `granted` è lo stato reale chiesto al browser. */
export interface PersistState { supported: boolean; granted: boolean }

export function defaultStorageManager(): StorageManagerLike | undefined {
  return typeof navigator !== 'undefined' ? (navigator as { storage?: StorageManagerLike }).storage : undefined;
}

/** Stato reale, senza chiedere nulla all'utente. */
export async function readPersistState(m: StorageManagerLike | undefined = defaultStorageManager()): Promise<PersistState> {
  if (!m || typeof m.persisted !== 'function') return { supported: false, granted: false };
  try { return { supported: true, granted: await m.persisted() }; } catch { return { supported: false, granted: false }; }
}

/** Chiede la persistenza (se non già concessa). Non lancia: se il browser rifiuta, `granted` è falso. */
export async function askPersist(m: StorageManagerLike | undefined = defaultStorageManager()): Promise<PersistState> {
  if (!m || typeof m.persist !== 'function') return { supported: false, granted: false };
  try {
    if (typeof m.persisted === 'function' && (await m.persisted())) return { supported: true, granted: true };
    return { supported: true, granted: await m.persist() };
  } catch { return { supported: true, granted: false }; }
}

/** Quando chiedere da soli: dopo l'installazione (`appinstalled`) o dalla terza sessione, se non già concessa. */
export function shouldAskPersist(a: { installed: boolean; sessions: number; granted?: boolean }, fromSession: number): boolean {
  return a.granted !== true && (a.installed || a.sessions >= fromSession);
}
