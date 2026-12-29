// Dati dell'utente dallo schema 1 allo schema 2 (SPEC_UNICA 4). Funzioni pure, usate sia dalla migrazione
// di IndexedDB sia dall'importazione dei backup di formato 1: una regola sola.
import { isRec } from './check';

/**
 * TRANSIZIONE, DA TOGLIERE IN U8/U10, PRIMA DI PUBBLICARE. L'interfaccia usa ancora `level` e `proposalId`:
 * finché è vero la migrazione li lascia (e aggiunge `treeId`) e i validatori li ammettono. Il formato finale,
 * quello di SPEC_UNICA 4.2, si ottiene mettendo `false`; i test lo provano già passando `tollera = false`.
 */
export const TRANSIZIONE_LIVELLI: boolean = true;

/** «prop:w2-italian-game» o «tree:w2-italian-game» → «w-italian-game». Id sconosciuto: `undefined`. */
export function treeIdDaProposta(proposalId: unknown): string | undefined {
  if (typeof proposalId !== 'string') return undefined;
  const m = /^(?:prop|tree):([wb])[1-5]-(.+)$/.exec(proposalId);
  return m ? `${m[1]}-${m[2]}` : undefined;
}

/** Ciò che non è un oggetto passa com'è: lo rifiuterà la validazione. */
export function migraProfilo(v: unknown, tollera: boolean = TRANSIZIONE_LIVELLI): unknown {
  if (!isRec(v)) return v;
  const { level, ...resto } = v;
  // Chi ai livelli alti vedeva la spiegazione approfondita senza averla scelta la ritrova.
  const spiegazione = (level === 4 || level === 5) && resto['explanation'] === undefined ? { explanation: 'approfondita' } : {};
  return { ...(tollera ? v : resto), ...spiegazione };
}

export function migraRepertorio(v: unknown, tollera: boolean = TRANSIZIONE_LIVELLI): unknown {
  if (!isRec(v)) return v;
  const { level: _level, proposalId, ...resto } = v;
  const treeId = treeIdDaProposta(proposalId);
  return { ...(tollera ? v : resto), ...(treeId !== undefined ? { treeId } : {}) };
}

/**
 * Backup di formato 1 → 2 (il numero di formato lo scrive chi chiama). Le schede, i ripassi e il resto non
 * cambiano; i tre archivi nuovi nascono vuoti.
 */
export function migraBackup1(raw: Record<string, unknown>, tollera: boolean = TRANSIZIONE_LIVELLI): Record<string, unknown> {
  const stores = raw['stores'];
  if (!isRec(stores)) return raw;
  const elenco = (v: unknown, f: (x: unknown, t: boolean) => unknown) => (Array.isArray(v) ? v.map((x) => f(x, tollera)) : v);
  return {
    ...raw,
    stores: {
      ...stores,
      profile: elenco(stores['profile'], migraProfilo),
      repertoires: elenco(stores['repertoires'], migraRepertorio),
      answers: [],
      games: [],
      mistakes: [],
    },
  };
}
