// Contesto finto per i test dei controlli di `npm run validate` (V4-V10): i file sono in memoria.
// Un valore è il contenuto JSON del file; un `Buffer` o una stringa è un file di testo; un `Error` è un file illeggibile.
// Usato solo dai test (`*.test.ts`): nessun dato reale qui.
import { registryFrom } from '../../../src/core/model';
import type { SourceRef } from '../../../src/core/model';
import type { Contesto } from './tipi';

const ISO = '2026-12-18T01:00:00Z';
/** Fonti di prova: un id per ogni tipo che i controlli usano (la verifica del registro è di V2, non qui). */
export const FONTI_PROVA: SourceRef[] = [
  { id: 'S1', kind: 'chess-openings', url: 'https://example.invalid/openings', retrievedAt: ISO, version: 'test', license: 'CC0-1.0', params: { commit: 'test', files: ['a.tsv'], righe: 1 } },
  { id: 'S2', kind: 'lichess-explorer', url: 'https://example.invalid/explorer', retrievedAt: ISO, version: 'test', license: 'non dichiarata', params: { ratings: '1000,1200', speeds: 'rapid,classical', since: '2025-12', until: '2026-11' } },
  { id: 'S3', kind: 'stockfish-pipeline', url: 'https://example.invalid/stockfish', retrievedAt: ISO, version: 'test', license: 'GPL-3.0-or-later', params: { engine: 'test', nodes: 1, multipv: 3, hash: 64 } },
  { id: 'T1', kind: 'team-text', url: 'https://example.invalid/team', retrievedAt: ISO, version: 'test', license: 'interno', params: { autore: 'test' } },
];

export function ctxProva(file: Record<string, unknown>, opz: { locale?: boolean; profondo?: boolean } = {}): Contesto {
  const testo = (v: unknown): Buffer => (Buffer.isBuffer(v) ? v : typeof v === 'string' ? Buffer.from(v, 'utf8') : Buffer.from(JSON.stringify(v), 'utf8'));
  return {
    radice: '/inesistente',
    ci: false,
    file: Object.keys(file),
    byte: () => 0,
    leggiGrezzo: (rel) => {
      const v = file[rel];
      if (v === undefined || v instanceof Error) throw new Error(`file assente o illeggibile: ${rel}`);
      return testo(v);
    },
    leggiJson: (rel) => {
      if (!(rel in file)) return { ok: false, motivo: 'file assente' };
      const v = file[rel];
      if (v instanceof Error) return { ok: false, motivo: v.message };
      return { ok: true, valore: v };
    },
    esiste: (rel) => rel in file,
    registro: registryFrom(FONTI_PROVA),
    registroOrigine: 'public',
    registroPercorso: 'public/data/sources.json',
    registroErrori: [],
    registroInCache: false,
    locale: opz.locale ?? false,
    profondo: opz.profondo ?? false,
    idAperture: undefined,
  };
}
