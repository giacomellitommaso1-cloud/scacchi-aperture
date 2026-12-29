// Validatori di puzzle, corso e manifest dei dati (SPEC 3.11, 3.12, 3.15).
import { add, pushAll, at, checkFormatVersion, fArr, fEnum, fFen, fInt, fMatch, fObj, fSha256, fStr, fStrList, fUciList, idx, isRec, obj, only, unique } from './check';
import type { Errors } from './check';
import { validateEvaluation } from './data';
import { checkSrc } from './sources';
import type { SourceCtx } from './sources';
import { EXAMPLE_CHECKS, FORMAT_VERSION } from './types';
import { FORBIDDEN_TEXT_WORDS } from '../params';

export function validatePuzzle(v: unknown, ctx: SourceCtx, p = 'puzzle'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'fen', 'moves', 'rating', 'rd', 'popularity', 'plays', 'themes', 'openingTags', 'families', 'rowHash', 'src']);
  fMatch(o, p, 'id', e, (s) => /^[A-Za-z0-9]{3,12}$/.test(s), 'identificativo alfanumerico');
  fFen(o, p, 'fen', e);
  fUciList(o, p, 'moves', e, false, 2);
  fInt(o, p, 'rating', e, 0, 4000);
  fInt(o, p, 'rd', e, 0, 1000);
  fInt(o, p, 'popularity', e, -100, 100);
  fInt(o, p, 'plays', e, 0);
  fStrList(o, p, 'themes', e);
  fStrList(o, p, 'openingTags', e);
  fStrList(o, p, 'families', e);
  fMatch(o, p, 'rowHash', e, (s) => /^[0-9a-f]{40}$/.test(s), 'SHA-1 esadecimale (40 caratteri)');
  checkSrc(o, p, 'src', ctx, e, ['lichess-puzzles']);
  return e;
}
export function validatePuzzlesFile(v: unknown, ctx: SourceCtx, p = 'puzzles'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'puzzles']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const a = fArr(o, p, 'puzzles', e);
  if (!a) return e;
  a.forEach((x, i) => pushAll(e, validatePuzzle(x, ctx, idx(at(p, 'puzzles'), i))));
  unique(a.map((x) => (isRec(x) && typeof x['id'] === 'string' ? x['id'] : undefined)), at(p, 'puzzles'), e, 'id di puzzle');
  return e;
}

/** Voce `general` dell'indice (SPEC_PUZZLE_V2 1): file per fascia di rating e conteggi per tema. */
function validateGeneralIndex(v: unknown, ctx: SourceCtx, p: string): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['src', 'count', 'bands', 'themes']);
  checkSrc(o, p, 'src', ctx, e, ['lichess-puzzles']);
  fInt(o, p, 'count', e, 1);
  const a = fArr(o, p, 'bands', e);
  a?.forEach((x, i) => {
    const q = idx(at(p, 'bands'), i);
    const r = obj(x, q, e);
    if (!r) return;
    only(r, q, e, ['rating', 'file', 'count']);
    fInt(r, q, 'rating', e, 0);
    fMatch(r, q, 'file', e, (s) => /^g-[0-9]+$/.test(s), 'nome di file (g-<rating>)');
    if (typeof r['file'] === 'string' && typeof r['rating'] === 'number' && r['file'] !== `g-${r['rating']}`) add(e, at(q, 'file'), `deve essere "g-${r['rating']}"`);
    fInt(r, q, 'count', e, 1);
  });
  if (a) unique(a.map((x) => (isRec(x) && typeof x['file'] === 'string' ? x['file'] : undefined)), at(p, 'bands'), e, 'file di puzzle');
  const t = fObj(o, p, 'themes', e);
  if (t) for (const k of Object.keys(t)) fInt(t, at(p, 'themes'), k, e, 1);
  return e;
}

/** `puzzles/index.json.gz`: famiglie e temi con i conteggi per livello e difficoltà (SPEC 3.11). */
export function validatePuzzleIndex(v: unknown, ctx: SourceCtx, p = 'puzzleIndex'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'src', 'families', 'themes', 'general']);
  if (o['general'] !== undefined) pushAll(e, validateGeneralIndex(o['general'], ctx, at(p, 'general')));
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  checkSrc(o, p, 'src', ctx, e, ['lichess-puzzles']);
  for (const [lista, chiave] of [['families', 'family'], ['themes', 'theme']] as const) {
    const a = fArr(o, p, lista, e);
    if (!a) continue;
    a.forEach((x, i) => {
      const q = idx(at(p, lista), i);
      const r = obj(x, q, e);
      if (!r) return;
      only(r, q, e, [chiave, ...(lista === 'families' ? ['id'] : []), 'file', 'count', 'difficulty', 'bands']);
      fStr(r, q, chiave, e);
      if (lista === 'families') fMatch(r, q, 'id', e, (s) => /^[a-z0-9_]+$/.test(s), 'identificativo (minuscole, cifre, "_")');
      fMatch(r, q, 'file', e, (s) => /^[ft]-[A-Za-z0-9_]+$/.test(s), 'nome di file (f-... o t-...)');
      // Il file deve corrispondere all'identificativo (famiglia) o al tema: `f-<id>` oppure `t-<tema>`.
      const prefisso = lista === 'families' ? 'f' : 't';
      const nome = r[lista === 'families' ? 'id' : chiave];
      const file = r['file'];
      if (typeof nome === 'string' && typeof file === 'string' && file !== `${prefisso}-${nome}`) add(e, at(q, 'file'), `deve essere "${prefisso}-${nome}"`);
      fInt(r, q, 'count', e, 1);
      // Puzzle ogni 100 punti di rating (SPEC_UNICA 3); `difficulty` resta finché l'app la legge.
      if (r['bands'] !== undefined) {
        const b = fObj(r, q, 'bands', e);
        for (const k of Object.keys(b ?? {})) {
          if (!/^[1-9][0-9]*00$/.test(k)) add(e, at(at(q, 'bands'), k), 'il nome è l\'inizio di una fascia di 100 punti');
          fInt(b!, at(q, 'bands'), k, e, 1);
        }
      }
      const d = fObj(r, q, 'difficulty', e);
      if (!d) return;
      only(d, at(q, 'difficulty'), e, ['1', '2', '3', '4', '5']);
      for (const lv of ['1', '2', '3', '4', '5']) if (!(lv in d)) add(e, at(at(q, 'difficulty'), lv), 'livello mancante (servono tutti e 5)');
      for (const [lv, c] of Object.entries(d)) {
        const qq = at(at(q, 'difficulty'), lv);
        const oc = obj(c, qq, e);
        if (!oc) continue;
        only(oc, qq, e, ['easy', 'medium', 'hard']);
        for (const k of ['easy', 'medium', 'hard']) fInt(oc, qq, k, e, 0);
      }
    });
    unique(a.map((x) => (isRec(x) && typeof x['file'] === 'string' ? x['file'] : undefined)), at(p, lista), e, 'file di puzzle');
  }
  return e;
}

function noSourceNames(text: string, path: string, e: Errors): void {
  const low = text.toLowerCase();
  for (const w of FORBIDDEN_TEXT_WORDS) if (low.includes(w)) add(e, path, `il testo per l'utente non può nominare le fonti ("${w}")`);
}

export function validateStep(v: unknown, ctx: SourceCtx, p = 'step'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  const type = fEnum(o, p, 'type', e, ['concetto', 'esempio', 'esercizi']);
  if (type === 'concetto') {
    only(o, p, e, ['type', 'text', 'mostra']);
    if (o['mostra'] !== undefined) fStr(o, p, 'mostra', e);
    const t = fStr(o, p, 'text', e);
    if (t !== undefined) noSourceNames(t, at(p, 'text'), e);
  } else if (type === 'esempio') {
    only(o, p, e, ['type', 'fen', 'prompt', 'expect', 'check', 'principle', 'avoid', 'puzzleId', 'src']);
    fFen(o, p, 'fen', e);
    const t = fStr(o, p, 'prompt', e);
    if (t !== undefined) noSourceNames(t, at(p, 'prompt'), e);
    fStrList(o, p, 'expect', e, false, 1);
    const check = fEnum(o, p, 'check', e, EXAMPLE_CHECKS);
    if (check === 'principio') fStr(o, p, 'principle', e);
    else if (o['principle'] !== undefined) add(e, at(p, 'principle'), "`principle` si usa solo con check 'principio'");
    if (o['avoid'] !== undefined) {
      if (check !== 'principio') add(e, at(p, 'avoid'), "`avoid` si usa solo con check 'principio'");
      fStrList(o, p, 'avoid', e, false, 1);
      const expect = o['expect'];
      if (Array.isArray(o['avoid']) && Array.isArray(expect) && o['avoid'].some((m) => expect.includes(m))) add(e, at(p, 'avoid'), '`avoid` ed `expect` non possono avere mosse in comune');
    }
    fStr(o, p, 'puzzleId', e, true);
    checkSrc(o, p, 'src', ctx, e);
  } else if (type === 'esercizi') {
    only(o, p, e, ['type', 'theme', 'count']);
    fStr(o, p, 'theme', e);
    fInt(o, p, 'count', e, 1, 50);
  }
  return e;
}
export function validateLesson(v: unknown, ctx: SourceCtx, p = 'lesson'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'module', 'order', 'title', 'status', 'steps']);
  fStr(o, p, 'id', e);
  fEnum(o, p, 'module', e, ['basi', 'tattica', 'principi']);
  fInt(o, p, 'order', e, 0);
  const t = fStr(o, p, 'title', e);
  if (t !== undefined) noSourceNames(t, at(p, 'title'), e);
  fEnum(o, p, 'status', e, ['bozza', 'approvato']);
  const steps = fArr(o, p, 'steps', e, false, 1);
  steps?.forEach((s, i) => pushAll(e, validateStep(s, ctx, idx(at(p, 'steps'), i))));
  return e;
}
export function validateCourseFile(v: unknown, ctx: SourceCtx, p = 'corso'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'lessons']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const a = fArr(o, p, 'lessons', e);
  if (!a) return e;
  a.forEach((x, i) => pushAll(e, validateLesson(x, ctx, idx(at(p, 'lessons'), i))));
  unique(a.map((x) => (isRec(x) && typeof x['id'] === 'string' ? x['id'] : undefined)), at(p, 'lessons'), e, 'id di lezione');
  return e;
}

// ---- «Indovina la mossa» (SPEC_V2 6.7): `public/data/maestri` --------------------------------------
const CAMPI_PARTITA = ['id', 'url', 'white', 'black', 'whiteElo', 'blackElo', 'event', 'date', 'round', 'opening', 'winner'];

function campiPartita(o: Record<string, unknown>, p: string, e: Errors): void {
  fMatch(o, p, 'id', e, (s) => /^[A-Za-z0-9]{6,16}$/.test(s), 'identificativo alfanumerico');
  fMatch(o, p, 'url', e, (s) => /^https:\/\/\S+$/.test(s), 'indirizzo https');
  fStr(o, p, 'white', e, true);
  fStr(o, p, 'black', e, true);
  fInt(o, p, 'whiteElo', e, 0, 4000);
  fInt(o, p, 'blackElo', e, 0, 4000);
  fStr(o, p, 'event', e);
  fStr(o, p, 'date', e);
  fStr(o, p, 'round', e, true);
  fStr(o, p, 'opening', e);
  fEnum(o, p, 'winner', e, ['w', 'b']);
}

export function validateGuessGame(v: unknown, ctx: SourceCtx, p = 'partita'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, [...CAMPI_PARTITA, 'src', 'moves', 'finalEval', 'questions']);
  campiPartita(o, p, e);
  checkSrc(o, p, 'src', ctx, e, ['lichess-broadcast']);
  fUciList(o, p, 'moves', e, false, 1);
  if (o['finalEval'] !== undefined) pushAll(e, validateEvaluation(o['finalEval'], ctx, at(p, 'finalEval')));
  const a = fArr(o, p, 'questions', e, false, 1);
  a?.forEach((x, i) => {
    const q = idx(at(p, 'questions'), i);
    const r = obj(x, q, e);
    if (!r) return;
    only(r, q, e, ['ply', 'eval', 'played']);
    fInt(r, q, 'ply', e, 0);
    pushAll(e, validateEvaluation(r['eval'], ctx, at(q, 'eval')));
    if (r['played'] !== undefined) pushAll(e, validateEvaluation(r['played'], ctx, at(q, 'played')));
  });
  return e;
}
export function validateGuessGamesFile(v: unknown, ctx: SourceCtx, p = 'maestri'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'games']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const a = fArr(o, p, 'games', e, false, 1);
  if (!a) return e;
  a.forEach((x, i) => pushAll(e, validateGuessGame(x, ctx, idx(at(p, 'games'), i))));
  unique(a.map((x) => (isRec(x) && typeof x['id'] === 'string' ? x['id'] : undefined)), at(p, 'games'), e, 'id di partita');
  return e;
}
export function validateGuessIndexFile(v: unknown, p = 'maestriIndice'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'license', 'games']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  fEnum(o, p, 'license', e, ['CC-BY-SA-4.0']);
  const a = fArr(o, p, 'games', e, false, 1);
  if (!a) return e;
  a.forEach((x, i) => {
    const q = idx(at(p, 'games'), i);
    const r = obj(x, q, e);
    if (!r) return;
    only(r, q, e, [...CAMPI_PARTITA, 'file', 'family', 'questions', 'plies']);
    campiPartita(r, q, e);
    fMatch(r, q, 'file', e, (s) => /^g-[0-9]+$/.test(s), 'nome di file (g-<n>)');
    fStr(r, q, 'family', e);
    const n = fInt(r, q, 'questions', e, 1);
    const plies = fArr(r, q, 'plies', e, false, 1);
    plies?.forEach((x, k) => {
      if (typeof x !== 'number' || !Number.isInteger(x) || x < 0 || (k > 0 && x <= (plies[k - 1] as number))) add(e, idx(at(q, 'plies'), k), 'semimosse intere, non negative, in ordine crescente');
    });
    if (plies && n !== undefined && plies.length !== n) add(e, at(q, 'plies'), 'tante semimosse quante sono le domande');
  });
  unique(a.map((x) => (isRec(x) && typeof x['id'] === 'string' ? x['id'] : undefined)), at(p, 'games'), e, 'id di partita');
  return e;
}

export function validateManifest(v: unknown, p = 'manifest'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'dataVersion', 'params', 'files']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  fStr(o, p, 'dataVersion', e);
  fObj(o, p, 'params', e);
  const files = fArr(o, p, 'files', e);
  if (!files) return e;
  const paths: (string | undefined)[] = [];
  files.forEach((f, i) => {
    const fp = idx(at(p, 'files'), i);
    const fo = obj(f, fp, e);
    if (!fo) return;
    only(fo, fp, e, ['path', 'bytes', 'sha256']);
    paths.push(fMatch(fo, fp, 'path', e, (s) => !s.startsWith('/') && !s.split('/').some((x) => x === '..' || x === '') , 'percorso relativo senza ".."'));
    fInt(fo, fp, 'bytes', e, 0);
    fSha256(fo, fp, 'sha256', e);
  });
  unique(paths, at(p, 'files'), e, 'percorso');
  return e;
}
