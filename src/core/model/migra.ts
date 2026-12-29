// Dati dell'utente dallo schema 1 allo schema 2 (SPEC_UNICA 4). Funzioni pure, usate sia dalla migrazione
// di IndexedDB sia dall'importazione dei backup di formato 1: una regola sola.
import { isRec } from './check';

/** «prop:w2-italian-game» o «tree:w2-italian-game» → «w-italian-game». Id sconosciuto: `undefined`. */
export function treeIdDaProposta(proposalId: unknown): string | undefined {
  if (typeof proposalId !== 'string') return undefined;
  const m = /^(?:prop|tree):([wb])[1-5]-(.+)$/.exec(proposalId);
  return m ? `${m[1]}-${m[2]}` : undefined;
}

/** Ciò che non è un oggetto passa com'è: lo rifiuterà la validazione. */
export function migraProfilo(v: unknown): unknown {
  if (!isRec(v)) return v;
  const { level, ...resto } = v;
  // Chi ai livelli alti vedeva la spiegazione approfondita senza averla scelta la ritrova.
  const spiegazione = (level === 4 || level === 5) && resto['explanation'] === undefined ? { explanation: 'approfondita' } : {};
  return { ...resto, ...spiegazione };
}

export function migraRepertorio(v: unknown): unknown {
  if (!isRec(v)) return v;
  const { level: _level, proposalId, ...resto } = v;
  const treeId = treeIdDaProposta(proposalId);
  return { ...resto, ...(treeId !== undefined ? { treeId } : {}) };
}

/**
 * Backup di formato 1 → 2 (il numero di formato lo scrive chi chiama). Le schede, i ripassi e il resto non
 * cambiano; i quattro archivi nuovi nascono vuoti.
 */
export function migraBackup1(raw: Record<string, unknown>): Record<string, unknown> {
  const stores = raw['stores'];
  if (!isRec(stores)) return raw;
  const elenco = (v: unknown, f: (x: unknown) => unknown) => (Array.isArray(v) ? v.map((x) => f(x)) : v);
  return {
    ...raw,
    stores: {
      ...stores,
      profile: elenco(stores['profile'], migraProfilo),
      repertoires: elenco(stores['repertoires'], migraRepertorio),
      answers: [],
      games: [],
      mistakes: [],
      runs: [],
    },
  };
}
