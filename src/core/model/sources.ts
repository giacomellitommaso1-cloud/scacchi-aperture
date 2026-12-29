// Validatore del registro delle fonti (SPEC 3.2, V2) e contesto condiviso dagli altri validatori.
import { add, clip, pushAll, at, checkFormatVersion, fArr, fEnum, fInt, fIso, fStr, idx, isRec, obj, only, unique } from './check';
import type { Errors, Rec } from './check';
import { FORMAT_VERSION, SOURCE_KINDS } from './types';
import type { SourceKind, SourceRef } from './types';

/** Registro delle fonti indicizzato per id. */
export type SourceRegistry = Readonly<Record<string, SourceRef>>;

export interface SourceCtx {
  sources: SourceRegistry;
  /**
   * Profondità minima accettata per le `Evaluation`. Se manca vale MIN_EVAL_DEPTH (18, Regola n.1):
   * chi vuole meno (test, motore nel browser) lo dichiara esplicitamente.
   */
  minDepth?: number;
}

export function registryFrom(list: readonly SourceRef[]): SourceRegistry {
  const r: Record<string, SourceRef> = Object.create(null) as Record<string, SourceRef>;
  for (const s of list) r[s.id] = s;
  return r;
}
export const hasSource = (ctx: SourceCtx, id: string): boolean => Object.hasOwn(ctx.sources, id);

/** Segni di un segreto o di un dato personale in un testo che finisce nei metadati. */
const SECRET_RE = /lip_[A-Za-z0-9]|bearer\s|authorization|access_token|api[_-]?key|password/i;
const TOKEN_QUERY_RE = /[?&](token|access_token|auth|key|apikey|api_key|password)=/i;
export const hasSecret = (s: string): boolean => SECRET_RE.test(s);

/**
 * Percorso dentro il repository, al posto dell'indirizzo, per le sole fonti prodotte dal team (`team-text`, `derived`): un indirizzo
 * pubblicherebbe il nome dell'account (DECISIONS V1-023). Nessun segmento inizia con un punto, quindi niente `..`.
 */
const PERCORSO_REPO_RE = /^(data|scripts|src)(\/[A-Za-z0-9_][A-Za-z0-9_.-]*)+$/;
const KIND_CON_PERCORSO: readonly SourceKind[] = ['team-text', 'derived'];

/** Parametri obbligatori per tipo di fonte (SPEC 3.2). */
const REQUIRED_PARAMS: Partial<Record<SourceKind, readonly string[]>> = {
  'lichess-explorer': ['ratings', 'speeds', 'since', 'until'],
  'lichess-masters': ['since', 'until'],
  'lichess-games-archive': ['months', 'speeds', 'bytesRead', 'gamesRead', 'gamesKept'],
  'stockfish-pipeline': ['engine', 'nodes', 'multipv', 'hash'],
  'lichess-broadcast': ['months', 'gamesRead', 'gamesKept'],
  'team-text': ['author'],
};

export function validateSourceRef(v: unknown, p = 'source'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'kind', 'url', 'retrievedAt', 'version', 'license', 'params']);
  fStr(o, p, 'id', e);
  const kind = fEnum(o, p, 'kind', e, SOURCE_KINDS);
  const url = fStr(o, p, 'url', e);
  if (url !== undefined) {
    const percorso = kind !== undefined && KIND_CON_PERCORSO.includes(kind) && PERCORSO_REPO_RE.test(url);
    if (!percorso && !/^https:\/\/[^\s/@]+(\/\S*)?$/.test(url)) add(e, at(p, 'url'), 'deve essere un indirizzo https senza credenziali');
    else if (TOKEN_QUERY_RE.test(url) || hasSecret(url)) add(e, at(p, 'url'), 'l\'indirizzo contiene un token o un dato riservato');
  }
  fIso(o, p, 'retrievedAt', e);
  const version = fStr(o, p, 'version', e);
  if (version !== undefined && hasSecret(version)) add(e, at(p, 'version'), 'contiene un token o un dato riservato');
  const license = fStr(o, p, 'license', e);
  // SPEC_V2 6.8: le partite restano con la loro licenza.
  if (kind === 'lichess-broadcast' && license !== undefined && license !== 'CC-BY-SA-4.0') add(e, at(p, 'license'), 'deve essere CC-BY-SA-4.0');
  const params = o['params'];
  if (params === undefined) add(e, at(p, 'params'), 'campo mancante');
  else if (!isRec(params)) add(e, at(p, 'params'), 'deve essere un oggetto');
  else {
    for (const [k, val] of Object.entries(params)) {
      const pk = at(at(p, 'params'), k);
      const okScalar = typeof val === 'string' || (typeof val === 'number' && Number.isFinite(val));
      const okList = Array.isArray(val) && val.every((x) => typeof x === 'string');
      if (!okScalar && !okList) add(e, pk, 'ammessi solo testo, numero o elenco di testi');
      else if (typeof val === 'string' && hasSecret(val)) add(e, pk, 'contiene un token o un dato riservato');
      else if (okList && (val as string[]).some(hasSecret)) add(e, pk, 'contiene un token o un dato riservato');
    }
    if (kind !== undefined) {
      for (const need of REQUIRED_PARAMS[kind] ?? []) {
        if (!Object.hasOwn(params, need)) add(e, at(at(p, 'params'), need), `parametro obbligatorio per fonti di tipo ${kind}`);
      }
    }
  }
  return e;
}

/** `public/data/sources.json` */
export function validateSourcesFile(v: unknown, p = 'sources'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'sources']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const list = fArr(o, p, 'sources', e);
  if (!list) return e;
  const ids: (string | undefined)[] = [];
  list.forEach((s, i) => {
    pushAll(e, validateSourceRef(s, idx(at(p, 'sources'), i)));
    ids.push(isRec(s) && typeof s['id'] === 'string' ? s['id'] : undefined);
  });
  unique(ids, at(p, 'sources'), e, 'id di fonte');
  return e;
}

/**
 * Controlla il campo `src` di un dato: presente, nel registro, e (se richiesto) di un tipo ammesso.
 * Un dato senza `src` o con `src` sconosciuto viene rifiutato (Regola n.1).
 */
export function checkSrc(o: Rec, p: string, k: string, ctx: SourceCtx, e: Errors, kinds?: readonly SourceKind[]): void {
  const id = fStr(o, p, k, e);
  if (id === undefined) return;
  checkSrcId(id, at(p, k), ctx, e, kinds);
}
export function checkSrcId(id: string, path: string, ctx: SourceCtx, e: Errors, kinds?: readonly SourceKind[]): void {
  if (!hasSource(ctx, id)) {
    add(e, path, `fonte "${clip(id)}" assente dal registro delle fonti`);
    return;
  }
  const kind = ctx.sources[id]!.kind;
  if (kinds && !kinds.includes(kind)) add(e, path, `la fonte "${clip(id)}" è di tipo ${kind}: ammessi ${kinds.join(', ')}`);
}
