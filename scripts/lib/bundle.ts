// data:bundle (SPEC 3.15, 4.2): manifest e registro delle fonti pubblicati di `public/data/`.
// Funzioni pure o quasi: lo script `scripts/data-bundle.ts` le assembla. Stessi input, stessi byte.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { FORMAT_VERSION, hasSecret, validateManifest, validateSourcesFile } from '../../src/core/model';
import type { CourseFile, DataManifest, FileAlberoUnito, IndiceRepertori, Lesson, ManifestFile, SourceRef, SourcesFile } from '../../src/core/model';
import { FILE_FONTI, leggiFonti } from './fonti';
import { RADICE } from './token';
import { jsonStabile, scriviSicuro } from './segreti';
import { FINESTRA, GARE, MAIN_LINE_MIN_MOVES, MAX_MOVES, MIN_EVAL_DEPTH, MIN_GAMES_MOVE, MIN_GAMES_POSITION, SPEEDS, STORED_MOVES, TOLERANCE_CP } from '../../src/core/params';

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

/** Registro pubblicato e committato (`public/data/sources.json`). */
export const PERCORSO_FONTI_PUBBLICATE = join(RADICE, 'public', 'data', FILE_FONTI_PUBBLICATE);

/**
 * Registro di lavoro completato con quello pubblicato: da un clone senza `.cache` le fonti dei passi che non si rilanciano (per esempio
 * `lichess-puzzles`) sono solo lì. A parità di id vale il registro di lavoro. `fontiPubblicate` tiene comunque le sole fonti citate.
 */
export function leggiFontiNote(pubblicate: string = PERCORSO_FONTI_PUBBLICATE, lavoro: string = FILE_FONTI): SourcesFile {
  const perId = new Map([...leggiFonti(pubblicate).sources, ...leggiFonti(lavoro).sources].map((s) => [s.id, s] as const));
  return { formatVersion: FORMAT_VERSION, sources: [...perId.values()].sort((a, b) => cmp(a.id, b.id)) };
}

/**
 * Data di una fonte a versione fissa (un commit): se quella versione è già pubblicata si tiene la sua data, così un nuovo scaricamento
 * degli stessi byte (clone senza `.cache`) non cambia i file.
 */
export function dataDellaVersione(id: string, version: string, scaricataIl: string, pubblicate: string = PERCORSO_FONTI_PUBBLICATE): string {
  const f = leggiFonti(pubblicate).sources.find((s) => s.id === id);
  return f !== undefined && f.version === version ? f.retrievedAt : scaricataIl;
}

/** Citazioni non scritte in un campo `src`: il nome italiano di un'apertura (`nameIt`) viene dal glossario del team. */
export function citazioniImplicite(path: string, contenuto: unknown): string[] {
  if (path !== 'openings.json.gz') return [];
  return (contenuto as { openings: { nameIt?: string }[] }).openings.some((o) => o.nameIt !== undefined) ? [ID_TEAM_TEXT] : [];
}

/** Rifiuta testi con token o percorsi locali. */
export function controllaTestoPubblico(nome: string, testo: string): void {
  if (hasSecret(testo) || /\blip_[A-Za-z0-9_]{6,}/.test(testo)) throw new Error(`${nome}: contiene un token o un dato riservato`);
  if (contienePercorsoLocale(testo)) throw new Error(`${nome}: contiene un percorso locale`);
}

/** Id della fonte dei testi scritti dal team (principi, lessico, nomi italiani: SPEC 3.2) e di quella degli esempi del corso (V1-053). */
export const ID_TEAM_TEXT = 'team-text';
export const ID_TEAM_CHESSJS = 'team-chessjs';

/** Pagina «Crediti e licenze» dell'app pubblicata (V1-060). I file con i testi sono elencati in `params.file`. */
export const URL_TEAM_TEXT = 'https://giacomellitommaso1-cloud.github.io/scacchi-aperture/#/impostazioni/crediti';
const FILE_TEAM_TEXT = ['data/manual/lessico-giudizi.json', 'data/manual/nomi-it.tsv', 'data/manual/principi.json'];

/** Fonte `team-text`. Valori fissi (nessuna data di sistema): stessi input, stessi byte. */
export function fonteTeamText(): SourceRef {
  return {
    id: ID_TEAM_TEXT,
    kind: 'team-text',
    url: URL_TEAM_TEXT,
    retrievedAt: '2026-12-18T00:00:00.000Z',
    version: 'data/manual',
    license: 'GPL-3.0-or-later',
    params: { author: 'coach-writer', file: [...FILE_TEAM_TEXT] },
  };
}

/** Fonte degli esempi del modulo Basi: posizioni costruite dal team, regola verificata con la libreria chess.js installata. */
export function fonteTeamChessjs(versione: string): SourceRef {
  return {
    id: ID_TEAM_CHESSJS,
    kind: 'team-text',
    url: `https://www.npmjs.com/package/chess.js/v/${versione}`,
    retrievedAt: '2026-12-22T16:22:39.000Z',
    version: `chess.js ${versione}`,
    license: 'GPL-3.0-or-later',
    params: { author: 'coach-writer', descrizione: 'posizione costruita dal team, regola verificata con chess.js', libreria: 'chess.js', versioneInstallata: versione, versionePrevista: '~1.4.0' },
  };
}

/** Le fonti del team da registrare: solo quelle citate (una fonte non citata non si pubblica). */
export function fontiDelTeam(citate: ReadonlySet<string>, versioneChessjs: string): SourceRef[] {
  return [
    ...(citate.has(ID_TEAM_TEXT) ? [fonteTeamText()] : []),
    ...(citate.has(ID_TEAM_CHESSJS) ? [fonteTeamChessjs(versioneChessjs)] : []),
  ];
}

/** File di una cartella, ricorsivamente, in ordine (percorsi relativi con "/"); cartella assente = nessuno. */
function fileDi(cartella: string, rel = ''): string[] {
  if (!existsSync(join(cartella, rel))) return [];
  return readdirSync(join(cartella, rel)).sort(cmp).flatMap((nome) => {
    const r = rel === '' ? nome : `${rel}/${nome}`;
    return statSync(join(cartella, r)).isDirectory() ? fileDi(cartella, r) : [r];
  });
}

/**
 * Id citati dai file `.json` di una cartella e delle sue sottocartelle (es. `data/manual/`, con `corso/`). I file di altro tipo non si
 * leggono: si segnalano a `avvisa`, tranne il glossario dei nomi (letto da data:aperture e citato dalle aperture con `nameIt`).
 */
export function citazioniCartella(cartella: string, avvisa: (file: string) => void = () => undefined): Set<string> {
  const out = new Set<string>();
  for (const r of fileDi(cartella)) {
    if (r.endsWith('.json')) citazioni(leggiContenuto(cartella, r), out);
    else if (r !== 'nomi-it.tsv') avvisa(r);
  }
  return out;
}

/** Lezioni da pubblicare (SPEC 3.12): solo quelle `approvato`, ordinate per modulo, ordine e id. Le bozze restano in `data/manual/corso/`. */
export function lezioniPubblicate(cartellaCorso: string): Lesson[] {
  const lezioni = fileDi(cartellaCorso).filter((r) => r.endsWith('.json'))
    .flatMap((r) => (leggiContenuto(cartellaCorso, r) as CourseFile).lessons);
  return lezioni.filter((l) => l.status === 'approvato').sort((a, b) => cmp(a.module, b.module) || a.order - b.order || cmp(a.id, b.id));
}

/**
 * `seq` delle gare (SPEC_HUB 6.1): impronta di ciò che decide la sequenza (alberi pubblicati, `GARE` con la versione
 * dell'algoritmo). Non cambia con i puzzle né con le altre parti dei dati. `leggi` dà il contenuto di un file di `public/data/`.
 */
export function seqDi(indice: IndiceRepertori, leggi: (path: string) => unknown): string {
  const alberi = indice.trees.map((t) => t.id).sort(cmp).map((id) => {
    const { tree } = leggi(`rep/${id}.json.gz`) as FileAlberoUnito;
    return [id, tree.color, tree.nodes.map((n) => [
      n.parent ?? -1, n.via ?? '', n.key, n.my?.uci ?? '', n.giro, (n.opp ?? []).map((m) => [m.uci, m.freqTutti ?? null, m.freq]),
    ])];
  });
  return sha256(JSON.stringify([GARE, alberi])).slice(0, GARE.cifreSeq);
}

/** `seqDi` sui file di `cartella`. `null` = non ci sono alberi pubblicati. */
export function valoreSeq(cartella: string): string | null {
  if (!existsSync(join(cartella, 'rep', 'index.json.gz'))) return null;
  return seqDi(leggiContenuto(cartella, 'rep/index.json.gz') as IndiceRepertori, (p) => leggiContenuto(cartella, p));
}

/** Scrive `seq` in `rep/index.json.gz`: va fatto prima di descrivere i file nel manifest. Ripetibile. */
export function scriviSeq(cartella: string): string | null {
  const seq = valoreSeq(cartella);
  if (seq === null) return null;
  const indice = leggiContenuto(cartella, 'rep/index.json.gz') as IndiceRepertori;
  if (indice.seq !== seq) {
    const testo = jsonStabile({ ...indice, seq });
    scriviSicuro(join(cartella, 'rep', 'index.json.gz'), gzipSync(Buffer.from(testo), { level: 9 }), { controllo: testo });
  }
  return seq;
}
