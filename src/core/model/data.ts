// Validatori dei dati scacchistici: aperture, posizioni, statistiche, valutazioni, confutazioni, piani (SPEC 3.4-3.7, 3.10, 3.15).
import { pushAll, add, at, checkFormatVersion, fArr, fEnum, fInt, fKey, fMatch, fNum, fObj, fStr, fStrList, fUci, fUciList, idx, isKey, isRec, isUci, obj, only, unique } from './check';
import type { Errors, Rec } from './check';
import { bucketOf } from './bucket';
import { validateExplanation } from './explain';
import { checkSrc } from './sources';
import type { SourceCtx } from './sources';
import { FORMAT_VERSION } from './types';
import { MAX_BUCKET_RECORDS, EXPLORER_MOVES_REQUESTED, MAX_PV_PLIES, MAX_EVAL_DEPTH, MIN_EVAL_DEPTH, OPENING_ID_LENGTH } from '../params';

const OPENING_ID_RE = new RegExp(`^[0-9a-f]{${OPENING_ID_LENGTH}}$`); // compilata una sola volta

// ---- Valutazione -------------------------------------------------------------------------------
export function validateEvaluation(v: unknown, ctx: SourceCtx, p = 'eval'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['src', 'depth', 'knodes', 'nodes', 'multipv', 'pvs']);
  checkSrc(o, p, 'src', ctx, e, ['lichess-cloud-eval', 'lichess-eval-archive', 'stockfish-pipeline']);
  // Regola n.1: la profondità è obbligatoria. Una valutazione senza `depth` è rifiutata.
  fInt(o, p, 'depth', e, ctx.minDepth ?? MIN_EVAL_DEPTH, MAX_EVAL_DEPTH);
  fNum(o, p, 'knodes', e, 0, Infinity, true);
  fNum(o, p, 'nodes', e, 0, Infinity, true);
  const multipv = fInt(o, p, 'multipv', e, 1, 500);
  const pvs = fArr(o, p, 'pvs', e, false, 1);
  if (pvs) {
    if (multipv !== undefined && pvs.length > multipv) add(e, at(p, 'pvs'), `più linee (${pvs.length}) di multipv (${multipv})`);
    pvs.forEach((pv, i) => {
      const pp = idx(at(p, 'pvs'), i);
      const po = obj(pv, pp, e);
      if (!po) return;
      only(po, pp, e, ['moves', 'cp', 'mate']);
      fUciList(po, pp, 'moves', e, false, 1, MAX_PV_PLIES);
      const hasCp = po['cp'] !== undefined, hasMate = po['mate'] !== undefined;
      if (hasCp === hasMate) add(e, pp, 'serve esattamente uno tra cp e mate');
      else if (hasCp) fInt(po, pp, 'cp', e);
      else {
        const m = fInt(po, pp, 'mate', e);
        if (m === 0) add(e, at(pp, 'mate'), 'il matto in 0 non è una valutazione (usare il segno: positivo = matta il Bianco)');
      }
    });
  }
  return e;
}

// ---- Statistiche -------------------------------------------------------------------------------
export function validateLevelStats(v: unknown, ctx: SourceCtx, p = 'stats'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['src', 'games', 'white', 'draws', 'black', 'moves', 'otherGames']);
  checkSrc(o, p, 'src', ctx, e, ['lichess-explorer', 'lichess-games-archive', 'lichess-masters']);
  const games = fInt(o, p, 'games', e, 0);
  const w = fInt(o, p, 'white', e, 0), d = fInt(o, p, 'draws', e, 0), b = fInt(o, p, 'black', e, 0);
  if (games !== undefined && w !== undefined && d !== undefined && b !== undefined && w + d + b !== games) add(e, p, `white + draws + black (${w + d + b}) deve essere uguale a games (${games})`);
  const other = fInt(o, p, 'otherGames', e, 0);
  const moves = fArr(o, p, 'moves', e);
  if (moves) {
    if (moves.length > EXPLORER_MOVES_REQUESTED) add(e, at(p, 'moves'), `al massimo ${EXPLORER_MOVES_REQUESTED} mosse`);
    let sum = 0;
    const ucis: (string | undefined)[] = [];
    moves.forEach((m, i) => {
      const mp = idx(at(p, 'moves'), i);
      const mo = obj(m, mp, e);
      if (!mo) return;
      only(mo, mp, e, ['uci', 'games', 'white', 'draws', 'black']);
      ucis.push(fUci(mo, mp, 'uci', e));
      const g = fInt(mo, mp, 'games', e, 0);
      const mw = fInt(mo, mp, 'white', e, 0), md = fInt(mo, mp, 'draws', e, 0), mb = fInt(mo, mp, 'black', e, 0);
      if (g !== undefined && mw !== undefined && md !== undefined && mb !== undefined && mw + md + mb !== g) add(e, mp, 'white + draws + black deve essere uguale a games');
      sum += g ?? 0;
    });
    unique(ucis, at(p, 'moves'), e, 'mossa');
    if (games !== undefined && other !== undefined && sum + other > games) add(e, p, `la somma delle mosse (${sum}) più otherGames (${other}) supera games (${games})`);
  }
  return e;
}

// ---- Posizione ---------------------------------------------------------------------------------
export function validatePositionRecord(v: unknown, ctx: SourceCtx, p = 'position'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['key', 'openings', 'stats', 'eval', 'threat', 'explanations']);
  const key = fKey(o, p, 'key', e);
  fStrList(o, p, 'openings', e, true);
  const stats = fObj(o, p, 'stats', e, true);
  if (stats) {
    for (const [lv, st] of Object.entries(stats)) {
      const sp = at(at(p, 'stats'), lv);
      if (!/^[1-5]$/.test(lv)) add(e, sp, 'il livello deve essere 1, 2, 3, 4 o 5');
      pushAll(e, validateLevelStats(st, ctx, sp));
    }
  }
  if (o['eval'] !== undefined) pushAll(e, validateEvaluation(o['eval'], ctx, at(p, 'eval')));
  if (o['threat'] !== undefined) pushAll(e, validateEvaluation(o['threat'], ctx, at(p, 'threat')));
  const ex = fObj(o, p, 'explanations', e, true);
  if (ex) {
    for (const [mv, x] of Object.entries(ex)) {
      const xp = at(at(p, 'explanations'), mv);
      if (!isUci(mv)) add(e, xp, 'la chiave deve essere una mossa UCI');
      pushAll(e, validateExplanation(x, ctx, xp));
      if (isRec(x)) {
        if (x['author'] === 'coach' && x['move'] !== undefined && x['you'] === undefined) add(e, at(xp, 'you'), 'obbligatorio nelle spiegazioni del coach legate a una mossa');
        if (key !== undefined && x['pos'] !== key) add(e, at(xp, 'pos'), 'deve coincidere con la chiave della posizione');
        if (x['move'] !== undefined && x['move'] !== mv) add(e, at(xp, 'move'), 'deve coincidere con la mossa che indicizza la spiegazione');
      }
    }
  }
  return e;
}

function checkBucketName(o: Rec, p: string, e: Errors): string | undefined {
  return fMatch(o, p, 'bucket', e, (s) => /^[0-9a-f]{2}$/.test(s), 'due cifre esadecimali minuscole (00..ff)');
}

export function validatePositionBucket(v: unknown, ctx: SourceCtx, p = 'pos'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'bucket', 'records']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const bucket = checkBucketName(o, p, e);
  const recs = fArr(o, p, 'records', e, false, 0, MAX_BUCKET_RECORDS);
  if (!recs) return e;
  const keys: (string | undefined)[] = [];
  recs.forEach((r, i) => {
    const rp = idx(at(p, 'records'), i);
    pushAll(e, validatePositionRecord(r, ctx, rp));
    const k = isRec(r) && typeof r['key'] === 'string' ? r['key'] : undefined;
    keys.push(k);
    if (k !== undefined && isKey(k) && bucket !== undefined && bucketOf(k) !== bucket) add(e, at(rp, 'key'), `la chiave appartiene al secchio ${bucketOf(k)}, non a ${bucket}`);
  });
  unique(keys, at(p, 'records'), e, 'chiave');
  return e;
}

// ---- Confutazioni ------------------------------------------------------------------------------
export function validateRefutationSet(v: unknown, ctx: SourceCtx, p = 'conf'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['key', 'byMove']);
  fKey(o, p, 'key', e);
  const by = fObj(o, p, 'byMove', e);
  if (by) {
    if (Object.keys(by).length === 0) add(e, at(p, 'byMove'), 'nessuna confutazione');
    for (const [w, ev] of Object.entries(by)) {
      const wp = at(at(p, 'byMove'), w);
      if (!isUci(w)) add(e, wp, 'la chiave deve essere una mossa UCI');
      pushAll(e, validateEvaluation(ev, ctx, wp));
    }
  }
  return e;
}
export function validateRefutationBucket(v: unknown, ctx: SourceCtx, p = 'conf'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'bucket', 'sets']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const bucket = checkBucketName(o, p, e);
  const sets = fArr(o, p, 'sets', e);
  if (!sets) return e;
  const keys: (string | undefined)[] = [];
  sets.forEach((s, i) => {
    const sp = idx(at(p, 'sets'), i);
    pushAll(e, validateRefutationSet(s, ctx, sp));
    const k = isRec(s) && typeof s['key'] === 'string' ? s['key'] : undefined;
    keys.push(k);
    if (k !== undefined && isKey(k) && bucket !== undefined && bucketOf(k) !== bucket) add(e, at(sp, 'key'), `la chiave appartiene al secchio ${bucketOf(k)}, non a ${bucket}`);
  });
  unique(keys, at(p, 'sets'), e, 'chiave');
  return e;
}

// ---- Aperture ----------------------------------------------------------------------------------
export function validateOpening(v: unknown, ctx: SourceCtx, p = 'opening'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'eco', 'name', 'nameIt', 'family', 'uci', 'key', 'firstMove', 'src', 'pop']);
  const pop = o['pop'];
  if (pop !== undefined && !(Array.isArray(pop) && pop.length === 5 && pop.every((x) => Number.isInteger(x) && (x as number) >= 0))) add(e, at(p, 'pop'), 'cinque interi non negativi, uno per livello');
  fMatch(o, p, 'id', e, (s) => OPENING_ID_RE.test(s), `${OPENING_ID_LENGTH} caratteri esadecimali`);
  fMatch(o, p, 'eco', e, (s) => /^[A-E]\d{2}$/.test(s), 'codice ECO (es. B10)');
  const name = fStr(o, p, 'name', e);
  fStr(o, p, 'nameIt', e, true);
  const family = fStr(o, p, 'family', e);
  if (name !== undefined && family !== undefined && !(name === family || name.startsWith(family + ':'))) add(e, at(p, 'family'), 'deve essere la parte del nome prima di ":"');
  const uci = fUciList(o, p, 'uci', e, false, 1);
  fKey(o, p, 'key', e);
  const fm = fUci(o, p, 'firstMove', e);
  if (uci && fm !== undefined && uci[0] !== fm) add(e, at(p, 'firstMove'), 'deve essere la prima mossa di uci');
  checkSrc(o, p, 'src', ctx, e, ['chess-openings']);
  return e;
}
export function validateOpeningsFile(v: unknown, ctx: SourceCtx, p = 'aperture'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'openings', 'popularity']);
  if (o['popularity'] !== undefined) {
    const pp = at(p, 'popularity');
    const x = obj(o['popularity'], pp, e);
    if (x) {
      only(x, pp, e, ['src', 'per']);
      fNum(x, pp, 'per', e, 1, 1_000_000);
      const s = fStrList(x, pp, 'src', e, false, 5);
      s?.forEach((id, i) => checkSrc({ s: id }, idx(at(pp, 'src'), i), 's', ctx, e, ['lichess-explorer']));
    }
  }
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const a = fArr(o, p, 'openings', e);
  if (!a) return e;
  a.forEach((x, i) => pushAll(e, validateOpening(x, ctx, idx(at(p, 'openings'), i))));
  unique(a.map((x) => (isRec(x) && typeof x['id'] === 'string' ? x['id'] : undefined)), at(p, 'openings'), e, 'id di apertura');
  return e;
}

// ---- Obiettivo e piani (3.7) -------------------------------------------------------------------
export function validatePlanRecord(v: unknown, ctx: SourceCtx, p = 'plan'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'key', 'src', 'mainLine', 'pawnPushes', 'castling', 'castlingReach', 'structure', 'pieceSquares', 'evalKey', 'evalEnd', 'explanation']);
  fStr(o, p, 'id', e);
  fKey(o, p, 'key', e);
  const src = fStrList(o, p, 'src', e, false, 1);
  src?.forEach((id, i) => checkSrc({ s: id }, idx(at(p, 'src'), i), 's', ctx, e, ['lichess-masters']));
  fUciList(o, p, 'mainLine', e, false, 0, 12);
  const pushes = fArr(o, p, 'pawnPushes', e);
  pushes?.forEach((x, i) => {
    const xp = idx(at(p, 'pawnPushes'), i);
    const xo = obj(x, xp, e);
    if (!xo) return;
    only(xo, xp, e, ['uci', 'weight']);
    fUci(xo, xp, 'uci', e); fNum(xo, xp, 'weight', e, 0, 1);
  });
  // `null` = arrocco non calcolabile (scheda parziale); il campo mancante resta un errore.
  const c = o['castling'] === null ? undefined : fObj(o, p, 'castling', e);
  if (c) { only(c, at(p, 'castling'), e, ['w', 'b']); fNum(c, at(p, 'castling'), 'w', e, 0, 1); fNum(c, at(p, 'castling'), 'b', e, 0, 1); }
  if (o['castling'] !== null) fNum(o, p, 'castlingReach', e, 0, 1);
  else if (o['castlingReach'] !== undefined) add(e, at(p, 'castlingReach'), 'ammesso solo se `castling` non è null');
  const s = fObj(o, p, 'structure', e);
  if (s) {
    const sp = at(p, 'structure');
    only(s, sp, e, ['centralPawns', 'openFiles', 'halfOpenFiles', 'isolated', 'doubled', 'passed']);
    fInt(s, sp, 'centralPawns', e, 0, 16);
    for (const k of ['openFiles', 'halfOpenFiles', 'isolated', 'doubled', 'passed']) fArr(s, sp, k, e);
  }
  const ps = fArr(o, p, 'pieceSquares', e);
  ps?.forEach((x, i) => {
    const xp = idx(at(p, 'pieceSquares'), i);
    const xo = obj(x, xp, e);
    if (!xo) return;
    only(xo, xp, e, ['piece', 'color', 'square', 'weight']);
    fEnum(xo, xp, 'piece', e, ['N', 'B']);
    fEnum(xo, xp, 'color', e, ['w', 'b']);
    fMatch(xo, xp, 'square', e, (q) => /^[a-h][1-8]$/.test(q), 'casa (es. f3)');
    fNum(xo, xp, 'weight', e, 0, 1);
  });
  pushAll(e, validateEvaluation(o['evalKey'], ctx, at(p, 'evalKey')));
  pushAll(e, validateEvaluation(o['evalEnd'], ctx, at(p, 'evalEnd')));
  pushAll(e, validateExplanation(o['explanation'], ctx, at(p, 'explanation')));
  return e;
}
export function validatePlansFile(v: unknown, ctx: SourceCtx, p = 'piani'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'plans']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const a = fArr(o, p, 'plans', e);
  if (!a) return e;
  a.forEach((x, i) => pushAll(e, validatePlanRecord(x, ctx, idx(at(p, 'plans'), i))));
  unique(a.map((x) => (isRec(x) && typeof x['id'] === 'string' ? x['id'] : undefined)), at(p, 'plans'), e, 'id di piano');
  return e;
}
