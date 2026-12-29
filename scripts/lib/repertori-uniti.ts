// data:repertori, parte unita (SPEC_UNICA 1 e 5, U5): un albero per apertura (`unisciAlberi` sugli alberi per fascia), popolarità
// sulla somma delle partite, indice con le proposte: `rep/index.json.gz` e `rep/<id>.json.gz`. Nessuna richiesta di rete.
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { FORMAT_VERSION, registryFrom, validateRepIndex, validateUnitedTreeFile } from '../../src/core/model';
import type { AlberoUnito, IndiceRepertori, Level, LevelStats, Opening, RepertoireTree, SourceRef } from '../../src/core/model';
import { costruisciIndice, idSenzaFascia, keyLineOf, popolaritaSommata, posizioniDellaLinea, unisciAlberi, voceUnita, INITIAL_FEN } from '../../src/core/repertoire';
import type { VoceUnita } from '../../src/core/repertoire';
import { positionKey } from '../../src/core/chess';
import { jsonStabile, scriviSicuro } from './segreti';

const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
export const FILE_INDICE = 'index.json.gz';
export const nomeFileAlbero = (id: string): string => `${id}.json.gz`;
export const RE_ALBERO_UNITO = /^[wb]-[a-z0-9-]+\.json\.gz$/;

export interface AlberoDiFascia { level: Level; tree: RepertoireTree }

export interface UnitiCostruiti { alberi: { tree: AlberoUnito; src: string }[]; indice: IndiceRepertori; fonti: SourceRef[] }

export async function costruisciUniti(o: {
  alberi: readonly AlberoDiFascia[];
  aperture: readonly Opening[];
  /** Statistiche di una posizione in una fascia (per la popolarità sommata). */
  statistiche: (key: string, fen: string, level: Level) => Promise<LevelStats | null | undefined>;
  /** Fonte delle frequenze di ogni fascia. */
  fontiFrequenze: ReadonlyMap<Level, SourceRef>;
  /** Id delle fonti delle valutazioni usate dalle posizioni di un albero. */
  fontiValutazioni: (chiavi: readonly string[]) => string[];
}): Promise<UnitiCostruiti> {
  const gruppi = new Map<string, RepertoireTree[]>();
  for (const a of o.alberi) {
    const id = idSenzaFascia(a.tree.id);
    gruppi.set(id, [...(gruppi.get(id) ?? []), a.tree]);
  }
  const nomiIt = new Map(o.aperture.flatMap((a) => (a.nameIt ? [[a.name, a.nameIt] as const] : [])));
  const out: UnitiCostruiti['alberi'] = [];
  const voci: VoceUnita[] = [];
  const fonti: SourceRef[] = [];
  for (const [id, alberi] of [...gruppi].sort(([a], [b]) => ordina(a, b))) {
    const unito = unisciAlberi(alberi);
    const keyLine = keyLineOf(o.aperture, unito.key!, unito.color, unito.firstMove);
    if (!keyLine) throw new Error(`Albero ${id}: la chiave non è nelle aperture`);
    const stats = new Map<string, LevelStats>();
    const chiaviLinea = [positionKey(INITIAL_FEN), ...posizioniDellaLinea(keyLine)];
    for (const k of chiaviLinea) {
      for (const l of o.fontiFrequenze.keys()) {
        const s = await o.statistiche(k, `${k} 0 1`, l);
        if (s) stats.set(`${l}|${k}`, s);
      }
    }
    const popularity = popolaritaSommata(unito.color, keyLine, (k, l) => stats.get(`${l}|${k}`));
    if (popularity === undefined) throw new Error(`Albero ${id}: popolarità non calcolabile (mancano le partite della linea)`);
    unito.metrics = { ...unito.metrics, popularity };
    const freq = [...o.fontiFrequenze].sort(([a], [b]) => a - b).map(([, f]) => f);
    const src = `repertorio-${id}`;
    fonti.push({
      id: src, kind: 'derived', url: 'scripts/data-repertori.ts', retrievedAt: freq.map((f) => f.retrievedAt).sort(ordina).at(-1)!,
      version: 'data:repertori albero unito formato 1', license: 'derivato dai dati citati in params (le licenze sono quelle delle fonti)',
      params: {
        aperture: 'chess-openings', fasce: unito.bands.join(','), frequenzeAlbero: unito.bands.map((l) => o.fontiFrequenze.get(l)!.id),
        frequenzePopolarita: freq.map((f) => f.id), valutazioni: o.fontiValutazioni(unito.nodes.map((n) => n.key)),
      },
    });
    out.push({ tree: unito, src });
    voci.push(voceUnita(unito, src, keyLine, nomiIt.get(unito.key!)));
  }
  return { alberi: out, indice: costruisciIndice(voci, FORMAT_VERSION), fonti };
}

export interface FileUniti { nome: string; testo: string; buf: Buffer }

/** I file di `rep/` (stessi dati, stessi byte), controllati con i validatori del modello. */
export function fileUniti(u: UnitiCostruiti, registro: readonly SourceRef[]): FileUniti[] {
  const ctx = { sources: registryFrom([...registro]) };
  const file = (nome: string, valore: unknown, errori: { path: string; reason: string }[]): FileUniti => {
    if (errori.length > 0) throw new Error(`rep/${nome} non valido: ${errori.slice(0, 5).map((e) => `${e.path}: ${e.reason}`).join('; ')}`);
    const testo = jsonStabile(valore);
    return { nome, testo, buf: gzipSync(Buffer.from(testo), { level: 9 }) };
  };
  return [
    file(FILE_INDICE, u.indice, validateRepIndex(u.indice)),
    ...u.alberi.map(({ tree, src }) => {
      const v = { formatVersion: FORMAT_VERSION, src, tree };
      if (!(src in ctx.sources)) throw new Error(`Fonte ${src} non registrata`);
      return file(nomeFileAlbero(tree.id), v, validateUnitedTreeFile(v));
    }),
  ];
}

/** Errore se l'indice nuovo ha meno alberi, fasce o proposte di quello pubblicato. */
export function controllaCaloUniti(cartella: string, nuovo: IndiceRepertori, accettaCalo: boolean): void {
  const p = join(cartella, FILE_INDICE);
  if (accettaCalo || !existsSync(p)) return;
  const prima = JSON.parse(gunzipSync(readFileSync(p)).toString('utf8')) as IndiceRepertori;
  const fasce = (i: IndiceRepertori): number => i.trees.reduce((n, t) => n + t.bands.length, 0);
  if (nuovo.trees.length >= prima.trees.length && nuovo.proposals.length >= prima.proposals.length && fasce(nuovo) >= fasce(prima)) return;
  throw new Error(`Alberi uniti: ${nuovo.trees.length} alberi, ${fasce(nuovo)} fasce, ${nuovo.proposals.length} proposte (pubblicati ${prima.trees.length}, ${fasce(prima)}, ${prima.proposals.length}). Se il calo è voluto usa --accetta-calo`);
}

export function scriviUniti(cartella: string, file: readonly FileUniti[]): void {
  for (const f of file) scriviSicuro(join(cartella, f.nome), f.buf, { controllo: f.testo });
  const nomi = new Set(file.map((f) => f.nome));
  for (const n of readdirSync(cartella)) if (RE_ALBERO_UNITO.test(n) && !nomi.has(n)) rmSync(join(cartella, n));
}
