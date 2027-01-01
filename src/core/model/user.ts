// Validatori dei dati dell'utente e del backup (SPEC 3.13, 3.14).
import { pushAll, isDay, add, at, fArr, fBool, fEnum, fInt, fIso, fKey, fMatch, fNum, fObj, fSha256, fStr, fUci, fUuid, idx, isKey, isRec, isUci, obj, only, unique } from './check';
import type { Errors, Rec } from './check';
import { ANSWER_RESULTS, BACKUP_FORMAT, BACKUP_FORMAT_VERSION, BACKUP_STORES, ENGINE_FULL_STATES, GAME_RESULTS, GAME_SOURCES, RUN_ENDS } from './types';
import { DAILY_NEW, DAILY_REVIEWS, DATI_UTENTE, MAX_EVAL_DEPTH, MAX_MOVES, PUZZLE_SELECTION, TETTO, TOLERANCE_CP } from '../params';
import { GAME_ANALYSIS } from '../analisi/parametri';

const COLORS = ['w', 'b'] as const;
const BASE = ['createdAt', 'updatedAt', 'deleted'];
/** Chiavi di `prefs` e id dei riquadri. */
const PREF_KEY = /^[a-z][a-z0-9-]{0,29}$/;
/** `answers.kind` e `runs.game`: parole aperte, per i backup di versioni future (SPEC_HUB 1.3). */
const PAROLA = /^[a-z][a-z-]{0,19}$/;
const isPrefKey = (s: string) => PREF_KEY.test(s);
const isParola = (s: string) => PAROLA.test(s);
const isCardId = (s: string) => /^[wb]:/.test(s) && isKey(s.slice(2));

function base(o: Rec, p: string, e: Errors): void {
  const c = fIso(o, p, 'createdAt', e);
  const u = fIso(o, p, 'updatedAt', e);
  fBool(o, p, 'deleted', e);
  if (c !== undefined && u !== undefined && Date.parse(u) < Date.parse(c)) add(e, at(p, 'updatedAt'), 'non può precedere createdAt');
}
/** Giorno locale facoltativo: un fuso dista al massimo un giorno dalla data UTC dell'istante `ts`. */
function fDay(o: Rec, p: string, k: string, ts: string | undefined, e: Errors, opt = true): void {
  const d = fMatch(o, p, k, e, isDay, 'data AAAA-MM-GG (esistente)', opt);
  if (d !== undefined && ts !== undefined && Math.abs(Date.parse(d) - Date.parse(ts.slice(0, 10))) > 86_400_000) add(e, at(p, k), 'dista più di un giorno dalla data del record');
}
function inRange(o: Rec, p: string, k: string, e: Errors, a: { min: number; max: number; step: number }): void {
  const v = fInt(o, p, k, e, a.min, a.max, true);
  if (v !== undefined && (v - a.min) % a.step !== 0) add(e, at(p, k), `deve essere un multiplo di ${a.step} a partire da ${a.min}`);
}

export function validateProfile(v: unknown, p = 'profile'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', ...BASE, 'puzzleStart', 'color', 'notation', 'theme', 'boardStyle', 'explanation', 'sound', 'reducedMotion', 'plan', 'advanced', 'prefs', 'oggi']);
  const prefs = fObj(o, p, 'prefs', e, true);
  if (prefs) {
    const pp = at(p, 'prefs');
    const voci = Object.entries(prefs);
    if (voci.length > DATI_UTENTE.vociMax) add(e, pp, `al massimo ${DATI_UTENTE.vociMax} voci`);
    for (const [k, val] of voci) {
      if (!isPrefKey(k)) add(e, at(pp, k), 'chiave non valida');
      else if (typeof val !== 'string' || val.length < 1 || val.length > DATI_UTENTE.valoreMax) add(e, at(pp, k), `deve essere un testo da 1 a ${DATI_UTENTE.valoreMax} caratteri`);
    }
  }
  fArr(o, p, 'oggi', e, true, 0, DATI_UTENTE.vociMax)?.forEach((x, i) => {
    const xp = idx(at(p, 'oggi'), i);
    const q = obj(x, xp, e);
    if (!q) return;
    only(q, xp, e, ['id', 'on']);
    fMatch(q, xp, 'id', e, isPrefKey, 'un id di riquadro');
    fBool(q, xp, 'on', e);
  });
  if (o['id'] !== 'profile') add(e, at(p, 'id'), 'deve essere "profile"');
  base(o, p, e);
  fInt(o, p, 'puzzleStart', e, PUZZLE_SELECTION.minRating, PUZZLE_SELECTION.maxRating, true);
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
  only(o, p, e, ['id', ...BASE, 'color', 'treeId', 'choices', 'dataVersion']);
  fUuid(o, p, 'id', e);
  base(o, p, e);
  fEnum(o, p, 'color', e, COLORS);
  fStr(o, p, 'treeId', e, true);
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
  only(o, p, e, ['id', 'cardId', 'ts', 'rating', 'answerUci', 'correct', 'hintUsed', 'ms', 'log', 'deviceId', 'day', 'ordine']);
  fInt(o, p, 'ordine', e, 1, undefined, true);
  fUuid(o, p, 'id', e);
  fMatch(o, p, 'cardId', e, (s) => /^[wb]:/.test(s) && isKey(s.slice(2)), '"<colore>:<chiave di posizione>"');
  fDay(o, p, 'day', fIso(o, p, 'ts', e), e);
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
  only(o, p, e, ['id', ...BASE, 'puzzleId', 'ts', 'solved', 'firstTry', 'ms', 'themes', 'puzzleRating', 'score', 'day', 'ordine']);
  fInt(o, p, 'ordine', e, 1, undefined, true);
  fInt(o, p, 'puzzleRating', e, 0, 4000, true);
  fArr(o, p, 'themes', e, true)?.forEach((x, i) => { if (typeof x !== 'string' || x === '') add(e, idx(at(p, 'themes'), i), 'deve essere un testo non vuoto'); });
  const sc = fObj(o, p, 'score', e, true);
  if (sc) { const sp = at(p, 'score'); only(sc, sp, e, ['r', 'rd', 'vol']); fNum(sc, sp, 'r', e); fNum(sc, sp, 'rd', e, 0); fNum(sc, sp, 'vol', e, 0); }
  fUuid(o, p, 'id', e);
  base(o, p, e);
  fStr(o, p, 'puzzleId', e);
  fDay(o, p, 'day', fIso(o, p, 'ts', e), e);
  fBool(o, p, 'solved', e); fBool(o, p, 'firstTry', e);
  fInt(o, p, 'ms', e, 0);
  if (o['firstTry'] === true && o['solved'] === false) add(e, at(p, 'firstTry'), 'non può essere vero se il puzzle non è risolto');
  return e;
}

export function validateCourseProgress(v: unknown, p = 'courseProgress'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, [...BASE, 'lessonId', 'state', 'completedAt', 'completedDay', 'step', 'done']);
  fInt(o, p, 'step', e, 0, 1000, true);
  fInt(o, p, 'done', e, 0, 1000, true);
  base(o, p, e);
  fStr(o, p, 'lessonId', e);
  const st = fEnum(o, p, 'state', e, ['non-iniziata', 'in-corso', 'completata']);
  const done = fIso(o, p, 'completedAt', e, true);
  if (st === 'completata' && done === undefined && o['completedAt'] === undefined) add(e, at(p, 'completedAt'), 'obbligatoria se la lezione è completata');
  fDay(o, p, 'completedDay', done, e);
  if (o['completedDay'] !== undefined && o['completedAt'] === undefined) add(e, at(p, 'completedDay'), 'senza completedAt non ha senso');
  return e;
}

/** Dati del dispositivo (`meta`): non vanno nel backup. */
export function validateMeta(v: unknown, p = 'meta'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'deviceId', 'schemaVersion', 'lastBackupAt', 'persist', 'sessions', 'engineFull', 'strongAnalysis', 'accounts']);
  const acc = fObj(o, p, 'accounts', e, true);
  if (acc) { const ap = at(p, 'accounts'); only(acc, ap, e, ['chesscom', 'lichess']); fStr(acc, ap, 'chesscom', e, true); fStr(acc, ap, 'lichess', e, true); }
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

export function validateAnswer(v: unknown, p = 'answer'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'ts', 'kind', 'run', 'ref', 'item', 'answerUci', 'result', 'ms', 'deviceId', 'day']);
  fUuid(o, p, 'id', e);
  fDay(o, p, 'day', fIso(o, p, 'ts', e), e);
  fMatch(o, p, 'kind', e, isParola, 'una parola minuscola di al massimo 20 lettere');
  fUuid(o, p, 'run', e);
  fStr(o, p, 'ref', e, true);
  fStr(o, p, 'item', e);
  if (o['answerUci'] !== undefined) fUci(o, p, 'answerUci', e);
  fEnum(o, p, 'result', e, ANSWER_RESULTS);
  fInt(o, p, 'ms', e, 0);
  fUuid(o, p, 'deviceId', e);
  return e;
}

/** Testo facoltativo venuto da fuori (intestazioni di una partita): basta che sia un testo, non lunghissimo. */
function optText(o: Rec, p: string, k: string, e: Errors): void {
  const v = o[k];
  if (v !== undefined && (typeof v !== 'string' || v.length > 500)) add(e, at(p, k), 'deve essere un testo (al massimo 500 caratteri)');
}

/** Nessun campo per i nomi dei giocatori: `only` li rifiuta. */
export function validateGame(v: unknown, p = 'game'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', ...BASE, 'source', 'url', 'playedAt', 'myColor', 'myElo', 'oppElo', 'result', 'ending', 'speed', 'timeControl', 'moves', 'clocksMs']);
  base(o, p, e);
  const source = fEnum(o, p, 'source', e, GAME_SOURCES);
  fMatch(o, p, 'id', e, (s) => source !== undefined && s.startsWith(`${source}:`) && s.length > source.length + 1, '"<sito>:<codice>"');
  optText(o, p, 'url', e);
  fIso(o, p, 'playedAt', e, true);
  fEnum(o, p, 'myColor', e, COLORS);
  fInt(o, p, 'myElo', e, 0, undefined, true);
  fInt(o, p, 'oppElo', e, 0, undefined, true);
  fEnum(o, p, 'result', e, GAME_RESULTS);
  optText(o, p, 'ending', e); optText(o, p, 'speed', e); optText(o, p, 'timeControl', e);
  fArr(o, p, 'moves', e)?.forEach((x, i) => { if (typeof x !== 'string' || !isUci(x)) add(e, idx(at(p, 'moves'), i), 'mossa UCI non valida'); });
  fArr(o, p, 'clocksMs', e, true)?.forEach((x, i) => { if (typeof x !== 'number' || !Number.isFinite(x) || x < 0) add(e, idx(at(p, 'clocksMs'), i), 'tempo non valido'); });
  return e;
}

/** Valutazione calcolata sul dispositivo o presa dai dati: la profondità è sempre obbligatoria (Regola n.1). */
function userEval(v: unknown, p: string, e: Errors, minDepth = 1): void {
  const o = obj(v, p, e);
  if (!o) return;
  only(o, p, e, ['src', 'depth', 'knodes', 'nodes', 'multipv', 'pvs']);
  fStr(o, p, 'src', e);
  fInt(o, p, 'depth', e, minDepth, MAX_EVAL_DEPTH);
  fNum(o, p, 'knodes', e, 0, Infinity, true); fNum(o, p, 'nodes', e, 0, Infinity, true);
  fInt(o, p, 'multipv', e, 1, 500);
  fArr(o, p, 'pvs', e, false, 1)?.forEach((x, i) => {
    const xp = idx(at(p, 'pvs'), i);
    const pv = obj(x, xp, e);
    if (!pv) return;
    only(pv, xp, e, ['moves', 'cp', 'mate']);
    fArr(pv, xp, 'moves', e)?.forEach((m, j) => { if (typeof m !== 'string' || !isUci(m)) add(e, idx(at(xp, 'moves'), j), 'mossa UCI non valida'); });
    if ((pv['cp'] !== undefined) === (pv['mate'] !== undefined)) add(e, xp, 'serve esattamente uno tra cp e mate');
    else { fInt(pv, xp, 'cp', e, undefined, undefined, true); fInt(pv, xp, 'mate', e, undefined, undefined, true); }
  });
}

/** Non va nel backup. */
export function validateGameAnalysis(v: unknown, p = 'analysis'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['gameId', 'formatVersion', 'engine', 'analyzedAt', 'complete', 'positions']);
  fStr(o, p, 'gameId', e);
  fInt(o, p, 'formatVersion', e, 1);
  fStr(o, p, 'engine', e);
  fIso(o, p, 'analyzedAt', e);
  fBool(o, p, 'complete', e);
  fArr(o, p, 'positions', e)?.forEach((x, i) => {
    const xp = idx(at(p, 'positions'), i);
    const q = obj(x, xp, e);
    if (!q) return;
    only(q, xp, e, ['ply', 'pass', 'eval']);
    fInt(q, xp, 'ply', e, 0);
    fInt(q, xp, 'pass', e, 0, 2);
    userEval(q['eval'], at(xp, 'eval'), e);
  });
  return e;
}

export function validateMistake(v: unknown, p = 'mistake'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', ...BASE, 'gameId', 'ply', 'playedUci', 'before', 'after', 'due', 'stability', 'difficulty', 'elapsed_days', 'scheduled_days', 'reps', 'lapses', 'state', 'last_review', 'suspended']);
  fMatch(o, p, 'id', e, isCardId, '"<colore>:<chiave di posizione>"');
  base(o, p, e);
  fStr(o, p, 'gameId', e);
  fInt(o, p, 'ply', e, 0);
  fUci(o, p, 'playedUci', e);
  userEval(o['before'], at(p, 'before'), e, GAME_ANALYSIS.deepDepth);
  userEval(o['after'], at(p, 'after'), e, GAME_ANALYSIS.deepDepth);
  const b = o['before'], a = o['after'];
  // Senza la prima mossa del motore l'esercizio non ha una risposta.
  const prima = isRec(b) && Array.isArray(b['pvs']) ? (b['pvs'] as unknown[])[0] : undefined;
  if (isRec(prima) && Array.isArray(prima['moves']) && !prima['moves'].length) add(e, `${p}.before.pvs[0].moves`, 'vuota');
  if (isRec(b) && isRec(a) && b['src'] !== a['src']) add(e, at(at(p, 'after'), 'src'), 'le due valutazioni devono venire dallo stesso motore');
  fIso(o, p, 'due', e);
  fNum(o, p, 'stability', e, 0); fNum(o, p, 'difficulty', e, 0);
  fNum(o, p, 'elapsed_days', e, 0); fNum(o, p, 'scheduled_days', e, 0);
  fInt(o, p, 'reps', e, 0); fInt(o, p, 'lapses', e, 0);
  fInt(o, p, 'state', e, 0, 3);
  fIso(o, p, 'last_review', e, true);
  fBool(o, p, 'suspended', e);
  return e;
}

export function validateRun(v: unknown, p = 'run'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'ts', 'day', 'deviceId', 'game', 'cat', 'score', 'total', 'ms', 'end', 'seed', 'seq', 'ref', 'marks', 'rival']);
  fUuid(o, p, 'id', e);
  fDay(o, p, 'day', fIso(o, p, 'ts', e), e, false);
  fUuid(o, p, 'deviceId', e);
  fMatch(o, p, 'game', e, isParola, 'una parola minuscola di al massimo 20 lettere');
  const corto = (s: string) => s.trim() !== '' && s.length <= DATI_UTENTE.testoRunMax;
  const che = `un testo da 1 a ${DATI_UTENTE.testoRunMax} caratteri`;
  fMatch(o, p, 'cat', e, corto, che);
  for (const k of ['seed', 'seq', 'ref'] as const) fMatch(o, p, k, e, corto, che, true);
  fMatch(o, p, 'marks', e, (s) => /^[gvxn]+$/.test(s) && s.length <= DATI_UTENTE.testoRunMax, 'una lettera per risposta tra g, v, x, n', true);
  fInt(o, p, 'score', e, 0); fInt(o, p, 'total', e, 0); fInt(o, p, 'ms', e, 0);
  fInt(o, p, 'rival', e, 0, undefined, true);
  fEnum(o, p, 'end', e, RUN_ENDS);
  return e;
}

type BackupStore = (typeof BACKUP_STORES)[number];
/** Validatore e chiave di ogni archivio che va nel backup: li usa anche `storage`. */
export const STORE_VALIDATORS: Record<BackupStore, (v: unknown, p?: string) => Errors> = {
  profile: validateProfile,
  repertoires: validateRepertoireRecord,
  cards: validateCard,
  reviews: validateReview,
  puzzleAttempts: validatePuzzleAttempt,
  courseProgress: validateCourseProgress,
  answers: validateAnswer,
  games: validateGame,
  mistakes: validateMistake,
  runs: validateRun,
};
export const STORE_ID: Record<BackupStore, string> = {
  profile: 'id', repertoires: 'id', cards: 'id', reviews: 'id', puzzleAttempts: 'id', courseProgress: 'lessonId', answers: 'id', games: 'id', mistakes: 'id', runs: 'id',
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
