// data:bundle (SPEC 3.15, 4.2): manifest e registro delle fonti pubblicati di `public/data/`.
// Funzioni pure o quasi: lo script `scripts/data-bundle.ts` le assembla. Stessi input, stessi byte.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { FORMAT_VERSION, hasSecret, validateManifest, validateSourcesFile } from '../../src/core/model';
import type { DataManifest, ManifestFile, SourceRef, SourcesFile } from '../../src/core/model';
import { FINESTRA, MAIN_LINE_MIN_MOVES, MAX_MOVES, MIN_EVAL_DEPTH, MIN_GAMES_MOVE, MIN_GAMES_POSITION, SPEEDS, STORED_MOVES, TOLERANCE_CP } from '../../src/core/params';

/** File che il bundle genera: non entrano nell'elenco del manifest (`manifest.json`) né nelle citazioni (`sources.json`). */
export const FILE_MANIFEST = 'manifest.json';
export const FILE_FONTI_PUBBLICATE = 'sources.json';

const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
export const sha256 = (b: Buffer | string): string => createHash('sha256').update(b).digest('hex');

/** Percorsi locali o cartelle di lavoro che non devono finire nei file pubblicati. */
const PERCORSO_LOCALE_RE = /(\/home\/|\/root\/|\/tmp\/|\/Users\/|\/var\/|[A-Za-z]:\\|\.cache\/|\.env\b|node_modules)/;
export const contienePercorsoLocale = (testo: string): boolean => PERCORSO_LOCALE_RE.test(testo);

/** Elenco ricorsivo dei file di `cartella` (percorsi relativi con "/", in ordine alfabetico), senza manifest e registro. */
export function elencaFile(cartella: string): string[] {
  const out: string[] = [];
  const visita = (rel: string): void => {
    for (const nome of readdirSync(join(cartella, rel)).sort(cmp)) {
      const r = rel === '' ? nome : `${rel}/${nome}`;
      if (statSync(join(cartella, r)).isDirectory()) visita(r);
      else if (r !== FILE_MANIFEST && r !== FILE_FONTI_PUBBLICATE && !nome.endsWith('.tmp') && !nome.includes('.tmp-')) out.push(r);
    }
  };
  visita('');
  return out.sort(cmp);
}

/** Byte e SHA-256 di ogni file, in ordine alfabetico di percorso. */
export function descriviFile(cartella: string, percorsi: readonly string[]): ManifestFile[] {
  return [...percorsi].sort(cmp).map((path) => {
    const b = readFileSync(join(cartella, path));
    return { path, bytes: b.length, sha256: sha256(b) };
  });
}

/** Versione dei dati ricavata dal contenuto (non dalla data): 16 caratteri di SHA-256 su "percorso<TAB>sha256" di ogni file. */
export function versioneDati(files: readonly ManifestFile[]): string {
  const righe = [...files].sort((a, b) => cmp(a.path, b.path)).map((f) => `${f.path}\t${f.sha256}\n`).join('');
  return sha256(righe).slice(0, 16);
}

/** Parametri del progetto usati per produrre i dati (da `src/core/params.ts`). */
export function parametriDati(): Record<string, unknown> {
  return {
    speeds: [...SPEEDS],
    window: { since: FINESTRA.since, until: FINESTRA.until },
    minGamesPosition: MIN_GAMES_POSITION,
    minGamesMove: MIN_GAMES_MOVE,
    storedMoves: { ...STORED_MOVES },
    minEvalDepth: MIN_EVAL_DEPTH,
    toleranceCp: TOLERANCE_CP.default,
    maxMoves: MAX_MOVES.default,
    mainLineMinMoves: MAIN_LINE_MIN_MOVES,
  };
}

/** Il manifest, con file in ordine stabile. Lancia un errore se non rispetta lo schema. */
export function costruisciManifest(files: readonly ManifestFile[], params: Record<string, unknown> = parametriDati()): DataManifest {
  const ordinati = [...files].sort((a, b) => cmp(a.path, b.path)).map((f) => ({ path: f.path, bytes: f.bytes, sha256: f.sha256 }));
  const m: DataManifest = { formatVersion: FORMAT_VERSION, dataVersion: versioneDati(ordinati), params, files: ordinati };
  const errori = validateManifest(m);
  if (errori.length > 0) throw new Error(`Manifest non valido: ${JSON.stringify(errori.slice(0, 5))}`);
  return m;
}

/** Confronta l'elenco atteso con i file su disco: file mancanti o in più (usato dai test e dallo script). */
export function confrontaManifest(m: DataManifest, cartella: string): { mancanti: string[]; inPiu: string[]; diversi: string[] } {
  const su = new Set(elencaFile(cartella));
  const elencati = new Set(m.files.map((f) => f.path));
  const mancanti = m.files.filter((f) => !su.has(f.path)).map((f) => f.path);
  const inPiu = [...su].filter((p) => !elencati.has(p)).sort(cmp);
  const diversi = m.files.filter((f) => su.has(f.path)).filter((f) => {
    const b = readFileSync(join(cartella, f.path));
    return b.length !== f.bytes || sha256(b) !== f.sha256;
  }).map((f) => f.path);
  return { mancanti, inPiu, diversi };
}

/** Contenuto JSON di un file pubblicato (`.json` o `.json.gz`); gli altri formati non hanno citazioni da leggere. */
export function leggiContenuto(cartella: string, path: string): unknown {
  if (!path.endsWith('.json') && !path.endsWith('.json.gz')) return undefined;
  const grezzo = readFileSync(join(cartella, path));
  const testo = path.endsWith('.gz') && grezzo[0] === 0x1f && grezzo[1] === 0x8b ? gunzipSync(grezzo).toString('utf8') : grezzo.toString('utf8');
  return JSON.parse(testo) as unknown;
}

/** Tutti gli id citati da campi `src` (testo o elenco di testi) in un contenuto JSON. */
export function citazioni(x: unknown, out: Set<string> = new Set(), profondo = 0): Set<string> {
  if (profondo > 60 || typeof x !== 'object' || x === null) return out;
  if (Array.isArray(x)) {
    for (const y of x) citazioni(y, out, profondo + 1);
    return out;
  }
  for (const [k, v] of Object.entries(x as Record<string, unknown>)) {
    if (k === 'src') {
      if (typeof v === 'string') out.add(v);
      else if (Array.isArray(v)) for (const id of v) if (typeof id === 'string') out.add(id);
    } else citazioni(v, out, profondo + 1);
  }
  return out;
}

/** Copia di una fonte con soli i campi di SPEC 3.2 (nessun campo interno). */
const pulisci = (s: SourceRef): SourceRef => ({ id: s.id, kind: s.kind, url: s.url, retrievedAt: s.retrievedAt, version: s.version, license: s.license, params: s.params });

/** Registro pubblicato: solo le fonti citate, in ordine di id. Una citazione senza fonte è un errore (Regola n.1). */
export function fontiPubblicate(lavoro: SourcesFile, citate: ReadonlySet<string>): SourcesFile {
  const perId = new Map(lavoro.sources.map((s) => [s.id, s]));
  const mancanti = [...citate].filter((id) => !perId.has(id)).sort(cmp);
  if (mancanti.length > 0) throw new Error(`Fonti citate dai file ma assenti dal registro di lavoro: ${mancanti.join(', ')}`);
  const sources = [...citate].sort(cmp).map((id) => pulisci(perId.get(id)!));
  const out: SourcesFile = { formatVersion: FORMAT_VERSION, sources };
  const errori = validateSourcesFile(out);
  if (errori.length > 0) throw new Error(`Registro delle fonti non valido: ${JSON.stringify(errori.slice(0, 5))}`);
  return out;
}

/** Rifiuta testi con token o percorsi locali. */
export function controllaTestoPubblico(nome: string, testo: string): void {
  if (hasSecret(testo) || /\blip_[A-Za-z0-9_]{6,}/.test(testo)) throw new Error(`${nome}: contiene un token o un dato riservato`);
  if (contienePercorsoLocale(testo)) throw new Error(`${nome}: contiene un percorso locale`);
}

/** Id della fonte dei testi scritti dal team (principi, SPEC 3.2): `src: "team-text"` nei file di `data/manual/`. */
export const ID_TEAM_TEXT = 'team-text';

/** Fonte `team-text`. Valori fissi (nessuna data di sistema): stessi input, stessi byte. */
export function fonteTeamText(): SourceRef {
  return {
    id: ID_TEAM_TEXT,
    kind: 'team-text',
    url: 'https://github.com/',
    retrievedAt: '2026-12-18T00:00:00.000Z',
    version: 'data/manual',
    license: 'GPL-3.0-or-later',
    params: { author: 'coach-writer' },
  };
}

/** Id citati dai file `.json` di una cartella (es. `data/manual/`); cartella assente = nessuna citazione. */
export function citazioniCartella(cartella: string): Set<string> {
  const out = new Set<string>();
  if (!existsSync(cartella)) return out;
  for (const nome of readdirSync(cartella).sort(cmp)) if (nome.endsWith('.json')) citazioni(leggiContenuto(cartella, nome), out);
  return out;
}
