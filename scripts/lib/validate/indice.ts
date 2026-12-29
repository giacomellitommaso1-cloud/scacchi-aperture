// Indice dei dati pubblicati per i controlli V4-V8 (una lettura per validazione, tenuta in memoria per contesto).
// Dà ai controlli le stesse viste che `core/explain` chiede con `ExplainData`: posizioni, alberi, aperture,
// puzzle, principi, e la storia (mosse dall'inizio) delle chiavi delle aperture. Nessuna regola di scacchi qui.
import type { AlberoUnito, Opening, Principle, PositionRecord, Puzzle, RepertoireTree } from '../../../src/core/model';
import { tipoDi, vociDi } from './file-tipi';
import type { Contesto } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

export interface Indice {
  /** Posizioni per chiave (la prima se una chiave compare in più file). */
  posizioni: Map<string, PositionRecord>;
  aperture: Map<string, Opening>;
  alberi: Map<string, RepertoireTree>;
  /** Alberi uniti (`rep/<id>`), per id senza fascia. */
  alberiUniti: Map<string, AlberoUnito>;
  puzzle: Map<string, Puzzle>;
  principi: Map<string, Principle>;
  /** Mosse UCI dalla posizione iniziale che portano a una chiave (dalle aperture pubblicate). */
  storia: Map<string, string[]>;
  /** Tutte le aperture pubblicate, nell'ordine del file (servono a `keyLineOf` e ai nomi delle posizioni). */
  elencoAperture: Opening[];
  /** Vero se `openings.json.gz` si legge: senza, nessuna chiave d'albero si può verificare (V4, V5). */
  apertureLette: boolean;
}

const memo = new WeakMap<Contesto, Indice>();

/** Indice dei dati del contesto. File illeggibili o con voci sbagliate non entrano: li segnalano V1 e gli altri controlli. */
export function indiceDi(ctx: Contesto): Indice {
  const gia = memo.get(ctx);
  if (gia) return gia;
  const idx: Indice = {
    posizioni: new Map(), aperture: new Map(), alberi: new Map(), alberiUniti: new Map(), puzzle: new Map(), principi: new Map(), storia: new Map(),
    elencoAperture: [], apertureLette: false,
  };
  for (const rel of ctx.file) {
    const tipo = tipoDi(rel);
    if (!tipo?.collezione) continue;
    const l = ctx.leggiJson(rel);
    if (!l.ok) continue;
    const voci = vociDi(tipo, l.valore).filter(isObj);
    if (tipo.nome === 'aperture') {
      idx.apertureLette = true;
      idx.elencoAperture.push(...(voci as unknown as Opening[]));
    }
    for (const v of voci) {
      const id = typeof v['id'] === 'string' ? v['id'] : undefined;
      switch (tipo.nome) {
        case 'posizioni':
          if (typeof v['key'] === 'string' && !idx.posizioni.has(v['key'])) idx.posizioni.set(v['key'], v as unknown as PositionRecord);
          break;
        case 'aperture':
          if (id !== undefined && !idx.aperture.has(id)) idx.aperture.set(id, v as unknown as Opening);
          if (typeof v['key'] === 'string' && Array.isArray(v['uci']) && !idx.storia.has(v['key'])) idx.storia.set(v['key'], v['uci'] as string[]);
          break;
        case 'repertorio':
          if (id !== undefined && !idx.alberi.has(id)) idx.alberi.set(id, v as unknown as RepertoireTree);
          break;
        case 'repertorio-albero':
          if (id !== undefined && !idx.alberiUniti.has(id)) idx.alberiUniti.set(id, v as unknown as AlberoUnito);
          break;
        case 'puzzle':
          if (id !== undefined && !idx.puzzle.has(id)) idx.puzzle.set(id, v as unknown as Puzzle);
          break;
        case 'principi':
          if (id !== undefined && !idx.principi.has(id)) idx.principi.set(id, v as unknown as Principle);
          break;
        default:
          break;
      }
    }
  }
  memo.set(ctx, idx);
  return idx;
}
