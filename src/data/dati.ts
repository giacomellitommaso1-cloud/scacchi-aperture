// Caricatori tipizzati dei file di `public/data` (V1-024, SPEC 3.4-3.7, 3.15).
// Due esiti da non confondere (Regola n.1):
// - `null`: i dati non esistono (posizione senza analisi, livello o piano non preparato) → «analisi non disponibile»;
// - `DatiError`: il file c'è ma non si riesce a leggerlo (non scaricato, rete, rovinato, versione) → si può riprovare.
// Che un file esista lo dice il manifest: i secchi senza posizioni non vengono pubblicati.
import { bucketOf } from '../core/model/bucket';
import type {
  DataManifest, Opening, OpeningsFile, PlanRecord, PlansFile, PositionBucketFile, PositionRecord, RefutationBucketFile, RefutationSet,
  AlberoUnito, FileAlberoUnito, IndiceRepertori,
} from '../core/model/types';
import { creaLettoreFile, DatiError, elenco, lettoreFile } from './lettore';
import type { Forma, OpzioniLettura } from './lettore';

export interface Dati {
  manifest(): Promise<DataManifest>;
  aperture(): Promise<readonly Opening[]>;
  /** Record della posizione (chiave di `positionKey`); `null` = nessuna analisi. Il record può non avere `eval` o `stats`. */
  posizione(key: string): Promise<PositionRecord | null>;
  /** Confutazioni precalcolate della posizione in cui muovo io (SPEC 3.10, `conf/`); `null` = non preparate. */
  confutazioni(key: string): Promise<RefutationSet | null>;
  /** Elenco degli alberi (nomi e numeri, senza nodi) e proposte; `null` = non preparato. */
  indiceRepertori(): Promise<IndiceRepertori | null>;
  /** L'albero unico di un'apertura (`rep/<id>`); `null` = non c'è nei dati. */
  albero(id: string): Promise<AlberoUnito | null>;
  /** Schede «Obiettivo e piani»; elenco vuoto se non ne sono state preparate. */
  piani(): Promise<readonly PlanRecord[]>;
  /** Scheda per id (`Proposal.planId`); `null` = «Scheda non ancora disponibile». */
  piano(id: string): Promise<PlanRecord | null>;
  /** Scheda per la posizione della chiave (es. `Opening.key`); `null` = «Scheda non ancora disponibile». */
  pianoDellaPosizione(key: string): Promise<PlanRecord | null>;
}

/** Forma di `openings.json.gz`: la usano anche i puzzle, che leggono lo stesso file dalla stessa cache. */
export const formaAperture: Forma = (x) => elenco(x['openings'], 'id', 'key', 'family');

/** Senza opzioni usa il lettore condiviso dell'app; con le opzioni (test) ne crea uno suo. */
export function creaDati(o?: OpzioniLettura): Dati {
  const lettore = o ? creaLettoreFile(o) : lettoreFile();
  const indici = new WeakMap<PositionBucketFile, Map<string, PositionRecord>>();

  const manifest = () =>
    lettore.leggi<DataManifest>('manifest.json', (x) => typeof x['dataVersion'] === 'string' && elenco(x['files'], 'path'));
  const pubblicato = async (percorso: string) => (await manifest()).files.some((f) => f.path === percorso);

  /** Legge un file elencato dal manifest. Se non c'è (404) l'elenco è vecchio: esce dalla cache e «Riprova» lo riscarica. */
  const elencato = async <T>(percorso: string, valido: Forma): Promise<T> => {
    try {
      return await lettore.leggi<T>(percorso, valido);
    } catch (e) {
      if (e instanceof DatiError && e.stato === 404) lettore.dimentica('manifest.json');
      throw e;
    }
  };

  const indiciConf = new WeakMap<RefutationBucketFile, Map<string, RefutationSet>>();

  const indiceRepertori = async (): Promise<IndiceRepertori | null> => {
    const percorso = 'rep/index.json.gz';
    if (!(await pubblicato(percorso))) return null;
    return elencato<IndiceRepertori>(percorso, (x) => elenco(x['trees'], 'id', 'color', 'key') && elenco(x['proposals'], 'id', 'treeId'));
  };

  const albero = async (id: string): Promise<AlberoUnito | null> => {
    const percorso = `rep/${id}.json.gz`;
    // L'identificativo può venire da un backup: si legge solo un file che il manifest elenca, mai l'indice.
    if (id === 'index' || !(await pubblicato(percorso))) return null;
    const file = await elencato<FileAlberoUnito>(percorso, (x) => {
      const t = x['tree'] as Record<string, unknown> | undefined;
      return typeof t === 'object' && t !== null && t['id'] === id && Array.isArray(t['bands']) && elenco(t['nodes'], 'key');
    });
    return file.tree;
  };

  const piani = async (): Promise<readonly PlanRecord[]> => {
    if (!(await pubblicato('piani.json.gz'))) return [];
    return (await elencato<PlansFile>('piani.json.gz', (x) => elenco(x['plans'], 'id'))).plans;
  };

  return {
    manifest,
    aperture: async () => (await lettore.leggi<OpeningsFile>('openings.json.gz', formaAperture)).openings,
    async posizione(key) {
      const secchio = bucketOf(key);
      const percorso = `pos/${secchio}.json.gz`;
      if (!(await pubblicato(percorso))) return null;
      const file = await elencato<PositionBucketFile>(percorso, (x) => x['bucket'] === secchio && elenco(x['records'], 'key'));
      let indice = indici.get(file);
      if (!indice) {
        indice = new Map(file.records.map((r) => [r.key, r]));
        indici.set(file, indice);
      }
      const r = indice.get(key);
      if (!r) return null;
      // La frase del maestro (V2-032) si calcola qui. Il codice si carica alla prima posizione, fuori dal primo caricamento;
      // se non si carica, le spiegazioni restano senza frase (l'app mostra il testo base).
      const frasi = await import('../core/explain/frase').catch(() => null);
      return frasi ? frasi.conFrasi(r) : r;
    },
    async confutazioni(key) {
      const secchio = bucketOf(key);
      const percorso = `conf/${secchio}.json.gz`;
      if (!(await pubblicato(percorso))) return null;
      const file = await elencato<RefutationBucketFile>(percorso, (x) =>
        x['bucket'] === secchio && elenco(x['sets'], 'key') && (x['sets'] as Record<string, unknown>[]).every((v) => typeof v['byMove'] === 'object' && v['byMove'] !== null));
      let indice = indiciConf.get(file);
      if (!indice) {
        indice = new Map(file.sets.map((r) => [r.key, r]));
        indiciConf.set(file, indice);
      }
      return indice.get(key) ?? null;
    },
    indiceRepertori,
    albero,
    piani,
    piano: async (id) => (await piani()).find((p) => p.id === id) ?? null,
    pianoDellaPosizione: async (key) => (await piani()).find((p) => p.key === key) ?? null,
  };
}

let predefinito: Dati | null = null;
/** I dati dell'app (una sola istanza, con la cache in memoria). */
export function dati(): Dati {
  return (predefinito ??= creaDati());
}
