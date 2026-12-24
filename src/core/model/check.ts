// Mattoni dei validatori di schema (SPEC 3, V1-V2). Nessuna dipendenza: solo funzioni pure.
// Ogni validatore accumula gli errori in un elenco con percorso e motivo e non lancia mai eccezioni.
import { MAX_ARRAY_ITEMS, MAX_ERROR_CLIP, MAX_STR_LIST, MAX_UCI_LIST, MAX_VALIDATION_ERRORS } from '../params';

export interface SchemaError {
  path: string;
  reason: string;
}
export type Errors = SchemaError[];
export type Rec = Record<string, unknown>;

// Limite agli errori: dopo MAX_VALIDATION_ERRORS gli errori non si conservano più, si contano. In coda
// resta una sola riga "altri N errori omessi" (sempre all'indice 100, il contatore è separato).
// Così un file ostile non gonfia la memoria e nessun validatore passa mai milioni di argomenti a `push`.
const OMITTED = new WeakMap<Errors, number>();
const OMIT_PATH = '(altri errori)';
const isOmitRow = (x: SchemaError): boolean => x.path === OMIT_PATH;
/** Accorcia un valore ostile prima di incollarlo in un messaggio o in un percorso. */
export function clip(s: unknown, max = MAX_ERROR_CLIP): string {
  const t = typeof s === 'string' ? s : String(s);
  return t.length > max ? `${t.slice(0, max)}…` : t;
}
function omit(e: Errors, n: number): void {
  if (n <= 0) return;
  const c = (OMITTED.get(e) ?? 0) + n;
  OMITTED.set(e, c);
  // La riga di coda si crea una sola volta (indice MAX_VALIDATION_ERRORS) e poi si aggiorna soltanto.
  if (e.length === MAX_VALIDATION_ERRORS) e.push({ path: OMIT_PATH, reason: '' });
  e[MAX_VALIDATION_ERRORS]!.reason = `altri ${c} errori omessi`;
}
export const add = (e: Errors, path: string, reason: string): void => {
  if (e.length < MAX_VALIDATION_ERRORS) e.push({ path: path === '' ? '(radice)' : clip(path, 200), reason: clip(reason, 300) });
  else omit(e, 1);
};
/** Accoda gli errori di un sotto-validatore con un ciclo (mai `push(...x)`: con molti elementi lancia RangeError). */
export function pushAll(e: Errors, sub: Errors): void {
  for (const x of sub) {
    if (isOmitRow(x)) continue;
    add(e, x.path, x.reason);
  }
  omit(e, OMITTED.get(sub) ?? 0);
}
export const at = (p: string, k: string): string => (p === '' ? clip(k) : `${p}.${clip(k)}`);
export const idx = (p: string, i: number): string => `${p}[${i}]`;

export const isRec = (v: unknown): v is Rec => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Controlla che `v` sia un oggetto; altrimenti registra l'errore. */
export function obj(v: unknown, p: string, e: Errors): Rec | undefined {
  if (!isRec(v)) {
    add(e, p, 'deve essere un oggetto');
    return undefined;
  }
  return v;
}

/** Registra come errore ogni campo non previsto (i dati devono avere esattamente il formato dello schema). */
export function only(o: Rec, p: string, e: Errors, allowed: readonly string[]): void {
  for (const k of Object.keys(o)) if (!allowed.includes(k)) add(e, at(p, k), 'campo non previsto dallo schema');
}

// ---- formati di base ----------------------------------------------------------------------------

const ISO = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?Z$/;
export const isIso = (s: string): boolean => {
  const m = ISO.exec(s);
  if (!m) return false;
  const t = Date.parse(s);
  if (Number.isNaN(t)) return false;
  return new Date(t).toISOString().slice(0, 10) === s.slice(0, 10);
};
export const isDay = (s: string): boolean => /^\d{4}-\d{2}-\d{2}$/.test(s) && isIso(`${s}T00:00:00Z`);
export const isMonth = (s: string): boolean => /^\d{4}-(0[1-9]|1[0-2])$/.test(s);

export const UCI_RE = /^[a-h][1-8][a-h][1-8][qrbn]?$/;
export const isUci = (s: string): boolean => UCI_RE.test(s);
export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const SHA256_RE = /^[0-9a-f]{64}$/;
export const SHA1_RE = /^[0-9a-f]{40}$/;

function placementOk(s: string): boolean {
  const ranks = s.split('/');
  if (ranks.length !== 8) return false;
  for (const r of ranks) {
    let n = 0;
    let prevDigit = false;
    for (const c of r) {
      if (/[1-8]/.test(c)) {
        if (prevDigit) return false;
        n += Number(c);
        prevDigit = true;
      } else if (/[pnbrqkPNBRQK]/.test(c)) {
        n += 1;
        prevDigit = false;
      } else return false;
    }
    if (n !== 8) return false;
  }
  return true;
}
function fieldsOk(f: readonly string[]): boolean {
  const [pl, side, cast, ep] = f;
  if (pl === undefined || side === undefined || cast === undefined || ep === undefined) return false;
  if (!placementOk(pl)) return false;
  if (side !== 'w' && side !== 'b') return false;
  if (cast !== '-' && !(/^[KQkq]{1,4}$/.test(cast) && new Set(cast).size === cast.length)) return false;
  if (ep !== '-' && !/^[a-h][36]$/.test(ep)) return false;
  return true;
}
/** Chiave di posizione: 4 campi della FEN. Solo formato; la legalità non si controlla qui. */
export const isKey = (s: string): boolean => {
  const f = s.split(' ');
  return f.length === 4 && fieldsOk(f);
};
/** FEN completa: 6 campi. Solo formato. */
export const isFen = (s: string): boolean => {
  const f = s.split(' ');
  if (f.length !== 6 || !fieldsOk(f)) return false;
  return /^\d+$/.test(f[4]!) && /^[1-9]\d*$/.test(f[5]!);
};

// ---- controlli di campo -------------------------------------------------------------------------
// Ogni funzione restituisce il valore se valido, altrimenti `undefined` (e registra l'errore se il
// campo manca senza essere facoltativo o ha un tipo sbagliato).

export function fStr(o: Rec, p: string, k: string, e: Errors, opt = false): string | undefined {
  const v = o[k];
  if (v === undefined) {
    if (!opt) add(e, at(p, k), 'campo mancante');
    return undefined;
  }
  if (typeof v !== 'string' || v.trim() === '') {
    add(e, at(p, k), 'deve essere un testo non vuoto');
    return undefined;
  }
  return v;
}
export function fInt(o: Rec, p: string, k: string, e: Errors, min = Number.MIN_SAFE_INTEGER, max = Number.MAX_SAFE_INTEGER, opt = false): number | undefined {
  const v = o[k];
  if (v === undefined) {
    if (!opt) add(e, at(p, k), 'campo mancante');
    return undefined;
  }
  if (typeof v !== 'number' || !Number.isSafeInteger(v)) {
    add(e, at(p, k), 'deve essere un numero intero');
    return undefined;
  }
  if (v < min || v > max) {
    add(e, at(p, k), `fuori intervallo (${min}..${max}): ${clip(v)}`);
    return undefined;
  }
  return v;
}
export function fNum(o: Rec, p: string, k: string, e: Errors, min = -Infinity, max = Infinity, opt = false): number | undefined {
  const v = o[k];
  if (v === undefined) {
    if (!opt) add(e, at(p, k), 'campo mancante');
    return undefined;
  }
  if (typeof v !== 'number' || !Number.isFinite(v)) {
    add(e, at(p, k), 'deve essere un numero finito');
    return undefined;
  }
  if (v < min || v > max) {
    add(e, at(p, k), `fuori intervallo (${min}..${max}): ${clip(v)}`);
    return undefined;
  }
  return v;
}
export function fBool(o: Rec, p: string, k: string, e: Errors, opt = false): boolean | undefined {
  const v = o[k];
  if (v === undefined) {
    if (!opt) add(e, at(p, k), 'campo mancante');
    return undefined;
  }
  if (typeof v !== 'boolean') {
    add(e, at(p, k), 'deve essere vero o falso');
    return undefined;
  }
  return v;
}
export function fEnum<T extends string>(o: Rec, p: string, k: string, e: Errors, list: readonly T[], opt = false): T | undefined {
  const v = o[k];
  if (v === undefined) {
    if (!opt) add(e, at(p, k), 'campo mancante');
    return undefined;
  }
  if (typeof v !== 'string' || !(list as readonly string[]).includes(v)) {
    add(e, at(p, k), `valore non ammesso (ammessi: ${list.join(', ')})`);
    return undefined;
  }
  return v as T;
}
export function fMatch(o: Rec, p: string, k: string, e: Errors, test: (s: string) => boolean, what: string, opt = false): string | undefined {
  const v = o[k];
  if (v === undefined) {
    if (!opt) add(e, at(p, k), 'campo mancante');
    return undefined;
  }
  if (typeof v !== 'string' || !test(v)) {
    add(e, at(p, k), `formato non valido: atteso ${what}`);
    return undefined;
  }
  return v;
}
export const fIso = (o: Rec, p: string, k: string, e: Errors, opt = false): string | undefined => fMatch(o, p, k, e, isIso, 'data ISO 8601 UTC (AAAA-MM-GGThh:mm:ssZ)', opt);
export const fKey = (o: Rec, p: string, k: string, e: Errors, opt = false): string | undefined => fMatch(o, p, k, e, isKey, 'chiave di posizione (4 campi della FEN)', opt);
export const fFen = (o: Rec, p: string, k: string, e: Errors, opt = false): string | undefined => fMatch(o, p, k, e, isFen, 'FEN (6 campi)', opt);
export const fUci = (o: Rec, p: string, k: string, e: Errors, opt = false): string | undefined => fMatch(o, p, k, e, isUci, 'mossa UCI (es. e2e4, e7e8q)', opt);
export const fUuid = (o: Rec, p: string, k: string, e: Errors, opt = false): string | undefined => fMatch(o, p, k, e, (s) => UUID_RE.test(s), 'UUID', opt);
export const fSha256 = (o: Rec, p: string, k: string, e: Errors, opt = false): string | undefined => fMatch(o, p, k, e, (s) => SHA256_RE.test(s), 'SHA-256 esadecimale (64 caratteri)', opt);

export function fArr(o: Rec, p: string, k: string, e: Errors, opt = false, minLen = 0, maxLen = MAX_ARRAY_ITEMS): unknown[] | undefined {
  const v = o[k];
  if (v === undefined) {
    if (!opt) add(e, at(p, k), 'campo mancante');
    return undefined;
  }
  if (!Array.isArray(v)) {
    add(e, at(p, k), 'deve essere un elenco');
    return undefined;
  }
  if (v.length < minLen) {
    add(e, at(p, k), `servono almeno ${minLen} elementi`);
    return undefined;
  }
  if (v.length > maxLen) {
    add(e, at(p, k), `al massimo ${maxLen} elementi (trovati ${v.length})`);
    return undefined;
  }
  return v;
}
export function fObj(o: Rec, p: string, k: string, e: Errors, opt = false): Rec | undefined {
  const v = o[k];
  if (v === undefined) {
    if (!opt) add(e, at(p, k), 'campo mancante');
    return undefined;
  }
  return obj(v, at(p, k), e);
}
/** Elenco di mosse UCI. */
export function fUciList(o: Rec, p: string, k: string, e: Errors, opt = false, minLen = 0, maxLen = MAX_UCI_LIST): string[] | undefined {
  const a = fArr(o, p, k, e, opt, minLen, maxLen);
  if (!a) return undefined;
  let ok = true;
  a.forEach((m, i) => {
    if (typeof m !== 'string' || !isUci(m)) {
      add(e, idx(at(p, k), i), 'mossa UCI non valida');
      ok = false;
    }
  });
  return ok ? (a as string[]) : undefined;
}
export function fStrList(o: Rec, p: string, k: string, e: Errors, opt = false, minLen = 0, maxLen = MAX_STR_LIST): string[] | undefined {
  const a = fArr(o, p, k, e, opt, minLen, maxLen);
  if (!a) return undefined;
  let ok = true;
  a.forEach((m, i) => {
    if (typeof m !== 'string' || m.trim() === '') {
      add(e, idx(at(p, k), i), 'deve essere un testo non vuoto');
      ok = false;
    }
  });
  return ok ? (a as string[]) : undefined;
}
/** Segnala duplicati in un elenco di identificativi. */
export function unique(ids: readonly (string | undefined)[], p: string, e: Errors, what: string): void {
  const seen = new Set<string>();
  ids.forEach((id, i) => {
    if (id === undefined) return;
    if (seen.has(id)) add(e, idx(p, i), `${what} duplicato: ${clip(id)}`);
    seen.add(id);
  });
}
/** Verifica la versione di formato di un file. */
export function checkFormatVersion(o: Rec, p: string, e: Errors, expected: number): void {
  const v = fInt(o, p, 'formatVersion', e, 1);
  if (v !== undefined && v !== expected) add(e, at(p, 'formatVersion'), `versione ${v} non supportata (attesa ${expected})`);
}
