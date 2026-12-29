// Validatori dei dati dell'utente e del backup (SPEC 3.13, 3.14).
import { pushAll, isDay, add, at, fArr, fBool, fEnum, fInt, fIso, fKey, fMatch, fNum, fObj, fSha256, fStr, fUci, fUuid, idx, isKey, isRec, obj, only, unique } from './check';
import type { Errors, Rec } from './check';
import { BACKUP_FORMAT, BACKUP_FORMAT_VERSION, BACKUP_STORES, ENGINE_FULL_STATES } from './types';
import { DAILY_NEW, DAILY_REVIEWS, MAX_MOVES, TETTO, TOLERANCE_CP } from '../params';

const COLORS = ['w', 'b'] as const;
const BASE = ['createdAt', 'updatedAt', 'deleted'];

function base(o: Rec, p: string, e: Errors): void {
  const c = fIso(o, p, 'createdAt', e);
  const u = fIso(o, p, 'updatedAt', e);
  fBool(o, p, 'deleted', e);
  if (c !== undefined && u !== undefined && Date.parse(u) < Date.parse(c)) add(e, at(p, 'updatedAt'), 'non può precedere createdAt');
}
function inRange(o: Rec, p: string, k: string, e: Errors, a: { min: number; max: number; step: number }): void {
  const v = fInt(o, p, k, e, a.min, a.max, true);
  if (v !== undefined && (v - a.min) % a.step !== 0) add(e, at(p, k), `deve essere un multiplo di ${a.step} a partire da ${a.min}`);
}

export function validateProfile(v: unknown, p = 'profile'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', ...BASE, 'level', 'color', 'notation', 'theme', 'boardStyle', 'explanation', 'sound', 'reducedMotion', 'plan', 'advanced']);
  if (o['id'] !== 'profile') add(e, at(p, 'id'), 'deve essere "profile"');
  base(o, p, e);
  fInt(o, p, 'level', e, 1, 5, true);
  fEnum(o, p, 'color', e, COLORS, true);
  fEnum(o, p, 'notation', e, ['simboli', 'lettere'], true);
  fEnum(o, p, 'theme', e, ['chiaro', 'scuro', 'sistema'], true);
  fStr(o, p, 'boardStyle', e, true);
  fEnum(o, p, 'explanation', e, ['base', 'approfondita'], true);
  const s = fObj(o, p, 'sound', e, true);
  if (s) { only(s, at(p, 'sound'), e, ['enabled', 'volume']); fBool(s, at(p, 'sound'), 'enabled', e, true); fNum(s, at(p, 'sound'), 'volume', e, 0, 1, true); }
  fBool(o, p, 'reducedMotion', e, true);
  const plan = fObj(o, p, 'plan', e, true);
  if (plan) { only(plan, at(p, 'plan'), e, ['dailyNew', 'dailyReviews', 'minutes', 'ripassi', 'lastProposalAt']); if (plan['minutes'] !== undefined && !(TETTO.minuti as readonly unknown[]).includes(plan['minutes'])) add(e, at(at(p, 'plan'), 'minutes'), `deve essere uno di ${TETTO.minuti.join(', ')}`); fEnum(plan, at(p, 'plan'), 'ripassi', e, ['linea', 'posizione'], true); fIso(plan, at(p, 'plan'), 'lastProposalAt', e, true); inRange(plan, at(p, 'plan'), 'dailyNew', e, DAILY_NEW); inRange(plan, at(p, 'plan'), 'dailyReviews', e, DAILY_REVIEWS); }
  const adv = fObj(o, p, 'advanced', e, true);
  if (adv) { only(adv, at(p, 'advanced'), e, ['toleranceCp', 'maxMoves']); inRange(adv, at(p, 'advanced'), 'toleranceCp', e, TOLERANCE_CP); inRange(adv, at(p, 'advanced'), 'maxMoves', e, MAX_MOVES); }
  return e;
}

export function validateRepertoireRecord(v: unknown, p = 'repertoire'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', ...BASE, 'color', 'level', 'proposalId', 'choices', 'dataVersion']);
  fUuid(o, p, 'id', e);
  base(o, p, e);
  fEnum(o, p, 'color', e, COLORS);
  fInt(o, p, 'level', e, 1, 5);
  fStr(o, p, 'proposalId', e, true);
  fStr(o, p, 'dataVersion', e);
  const ch = fArr(o, p, 'choices', e);
  ch?.forEach((c, i) => {
    const cp = idx(at(p, 'choices'), i);
    const co = obj(c, cp, e);
    if (!co) return;
    only(co, cp, e, ['key', 'uci']);
    fKey(co, cp, 'key', e); fUci(co, cp, 'uci', e);
  });
  return e;
}

export function validateCard(v: unknown, p = 'card'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', ...BASE, 'uci', 'due', 'stability', 'difficulty', 'elapsed_days', 'scheduled_days', 'reps', 'lapses', 'state', 'last_review', 'suspended']);
  fMatch(o, p, 'id', e, (s) => /^[wb]:/.test(s) && isKey(s.slice(2)), '"<colore>:<chiave di posizione>"');
  base(o, p, e);
  fUci(o, p, 'uci', e);
  fIso(o, p, 'due', e);
  fNum(o, p, 'stability', e, 0); fNum(o, p, 'difficulty', e, 0);
  fNum(o, p, 'elapsed_days', e, 0); fNum(o, p, 'scheduled_days', e, 0);
  fInt(o, p, 'reps', e, 0); fInt(o, p, 'lapses', e, 0);
  fInt(o, p, 'state', e, 0, 3);
  fIso(o, p, 'last_review', e, true);
  fBool(o, p, 'suspended', e);
  return e;
}

export function validateReview(v: unknown, p = 'review'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'cardId', 'ts', 'rating', 'answerUci', 'correct', 'hintUsed', 'ms', 'log', 'deviceId']);
  fUuid(o, p, 'id', e);
  fMatch(o, p, 'cardId', e, (s) => /^[wb]:/.test(s) && isKey(s.slice(2)), '"<colore>:<chiave di posizione>"');
  fIso(o, p, 'ts', e);
  fInt(o, p, 'rating', e, 1, 4);
  fUci(o, p, 'answerUci', e);
  fBool(o, p, 'correct', e); fBool(o, p, 'hintUsed', e);
  fInt(o, p, 'ms', e, 0);
  const log = fObj(o, p, 'log', e, true);
  if (log) for (const [k, val] of Object.entries(log)) if (typeof val !== 'string' && !(typeof val === 'number' && Number.isFinite(val))) add(e, at(at(p, 'log'), k), 'ammessi solo testo o numero');
  fUuid(o, p, 'deviceId', e);
  return e;
}

export function validatePuzzleAttempt(v: unknown, p = 'puzzleAttempt'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', ...BASE, 'puzzleId', 'ts', 'solved', 'firstTry', 'ms']);
  fUuid(o, p, 'id', e);
  base(o, p, e);
  fStr(o, p, 'puzzleId', e);
  fIso(o, p, 'ts', e);
  fBool(o, p, 'solved', e); fBool(o, p, 'firstTry', e);
  fInt(o, p, 'ms', e, 0);
  if (o['firstTry'] === true && o['solved'] === false) add(e, at(p, 'firstTry'), 'non può essere vero se il puzzle non è risolto');
  return e;
}

export function validateCourseProgress(v: unknown, p = 'courseProgress'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, [...BASE, 'lessonId', 'state', 'completedAt', 'step', 'done']);
  fInt(o, p, 'step', e, 0, 1000, true);
  fInt(o, p, 'done', e, 0, 1000, true);
  base(o, p, e);
  fStr(o, p, 'lessonId', e);
  const st = fEnum(o, p, 'state', e, ['non-iniziata', 'in-corso', 'completata']);
  const done = fIso(o, p, 'completedAt', e, true);
  if (st === 'completata' && done === undefined && o['completedAt'] === undefined) add(e, at(p, 'completedAt'), 'obbligatoria se la lezione è completata');
  return e;
}

/** Dati del dispositivo (`meta`): non vanno nel backup. */
export function validateMeta(v: unknown, p = 'meta'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'deviceId', 'schemaVersion', 'lastBackupAt', 'persist', 'sessions', 'engineFull', 'strongAnalysis']);
  fStr(o, p, 'id', e);
  fUuid(o, p, 'deviceId', e);
  fInt(o, p, 'schemaVersion', e, 1);
  fIso(o, p, 'lastBackupAt', e, true);
  fBool(o, p, 'persist', e, true);
  fInt(o, p, 'sessions', e, 0);
  fBool(o, p, 'strongAnalysis', e, true);
  const ef = fObj(o, p, 'engineFull', e, true);
  if (ef) {
    const ep = at(p, 'engineFull');
    only(ef, ep, e, ['state', 'piecesPresent', 'version', 'failedStarts', 'abandonedStarts']);
    fInt(ef, ep, 'failedStarts', e, 0, undefined, true);
    fInt(ef, ep, 'abandonedStarts', e, 0, undefined, true);
    fEnum(ef, ep, 'state', e, ENGINE_FULL_STATES);
    fStr(ef, ep, 'version', e, true);
    fArr(ef, ep, 'piecesPresent', e)?.forEach((x, i) => { if (!Number.isInteger(x) || (x as number) < 0 || (x as number) > 99) add(e, idx(at(ep, 'piecesPresent'), i), 'indice di pezzo non valido (0-99)'); });
  }
  return e;
}

/** Piano di oggi: calcolato, non salvato. */
export function validateDailyPlan(v: unknown, p = 'dailyPlan'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['date', 'reviewIds', 'newIds', 'estimatedMinutes', 'extraBlocks']);
  fMatch(o, p, 'date', e, isDay, 'data AAAA-MM-GG (esistente)');
  for (const k of ['reviewIds', 'newIds'] as const) {
    const a = fArr(o, p, k, e);
    a?.forEach((x, i) => { if (typeof x !== 'string' || !/^[wb]:/.test(x) || !isKey(x.slice(2))) add(e, idx(at(p, k), i), 'identificativo di scheda non valido'); });
  }
  const r = o['reviewIds'], n = o['newIds'];
  if (Array.isArray(r) && Array.isArray(n)) {
    const inNew = new Set<unknown>(n);
    if (r.some((x) => inNew.has(x))) add(e, p, 'una scheda non può essere insieme tra i ripassi e tra le nuove');
  }
  fInt(o, p, 'estimatedMinutes', e, 0);
  fInt(o, p, 'extraBlocks', e, 0);
  return e;
}

const STORE_VALIDATORS: Record<(typeof BACKUP_STORES)[number], (v: unknown, p: string) => Errors> = {
  profile: validateProfile,
  repertoires: validateRepertoireRecord,
  cards: validateCard,
  reviews: validateReview,
  puzzleAttempts: validatePuzzleAttempt,
  courseProgress: validateCourseProgress,
};
const STORE_ID: Record<(typeof BACKUP_STORES)[number], string> = {
  profile: 'id', repertoires: 'id', cards: 'id', reviews: 'id', puzzleAttempts: 'id', courseProgress: 'lessonId',
};

/**
 * Struttura di un backup (passi 2 e 4 dell'importazione, SPEC 3.14). Il controllo che `sha256`
 * corrisponda al contenuto (passo 3) richiede SHA-256 e sta in `storage`: qui si controlla solo il formato.
 */
export function validateBackup(v: unknown, p = 'backup'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['format', 'formatVersion', 'exportedAt', 'app', 'deviceId', 'stores', 'sha256']);
  if (o['format'] !== BACKUP_FORMAT) add(e, at(p, 'format'), `deve essere "${BACKUP_FORMAT}"`);
  const fv = fInt(o, p, 'formatVersion', e, 1);
  if (fv !== undefined && fv > BACKUP_FORMAT_VERSION) {
    add(e, at(p, 'formatVersion'), `il file è stato creato da una versione più nuova dell'app (formato ${fv}, supportato ${BACKUP_FORMAT_VERSION})`);
    return e;
  }
  fIso(o, p, 'exportedAt', e);
  const app = fObj(o, p, 'app', e);
  if (app) { only(app, at(p, 'app'), e, ['version', 'dataVersion']); fStr(app, at(p, 'app'), 'version', e); fStr(app, at(p, 'app'), 'dataVersion', e); }
  fUuid(o, p, 'deviceId', e);
  fSha256(o, p, 'sha256', e);
  const stores = fObj(o, p, 'stores', e);
  if (stores) {
    const sp = at(p, 'stores');
    only(stores, sp, e, BACKUP_STORES);
    for (const name of BACKUP_STORES) {
      const arr = fArr(stores, sp, name, e);
      if (!arr) continue;
      const np = at(sp, name);
      arr.forEach((r, i) => pushAll(e, STORE_VALIDATORS[name](r, idx(np, i))));
      unique(arr.map((r) => (isRec(r) && typeof r[STORE_ID[name]] === 'string' ? (r[STORE_ID[name]] as string) : undefined)), np, e, 'identificativo');
      if (name === 'profile' && arr.length > 1) add(e, np, 'al massimo un profilo');
    }
  }
  return e;
}
