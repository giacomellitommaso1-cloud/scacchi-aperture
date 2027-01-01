// Validatori di spiegazioni, fatti e principi (SPEC 3.8, 3.9; V6 per la parte di formato).
import { add, clip, pushAll, at, checkFormatVersion, fArr, fEnum, fInt, fKey, fNum, fObj, fStr, fStrList, fUci, fUciList, idx, isKey, isUci, isRec, obj, only, unique } from './check';
import type { Errors, Rec } from './check';
import { checkSrcId, checkSrc, hasSource } from './sources';
import type { SourceCtx } from './sources';
import { EXPLANATION_TYPES, FACT_TYPES, FORMAT_VERSION, METRIC_NAMES, PRINCIPLE_CHECKS, STATIC_KINDS, WORD_SCALE } from './types';
import { FORBIDDEN_TEXT_WORDS, maxExplanationChars } from '../params';

const COLORS = ['w', 'b'] as const;

function level(o: Rec, p: string, k: string, e: Errors): void {
  fInt(o, p, k, e, 1, 5);
}

/** Verifica un fatto (SPEC 3.8, tabella dei tipi). La verità del fatto la controlla `core/explain`. */
export function validateFact(v: unknown, p = 'fact'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  const type = fEnum(o, p, 'type', e, FACT_TYPES);
  if (!type) return e;
  const keys = (extra: string[]) => only(o, p, e, ['type', ...extra]);
  switch (type) {
    case 'valutazione':
      keys(['pos', 'side', 'scale']);
      fKey(o, p, 'pos', e); fEnum(o, p, 'side', e, COLORS); fEnum(o, p, 'scale', e, WORD_SCALE);
      break;
    case 'migliore':
      keys(['pos', 'uci']);
      fKey(o, p, 'pos', e); fUci(o, p, 'uci', e);
      break;
    case 'perdita':
      keys(['pos', 'uci', 'minCp']);
      fKey(o, p, 'pos', e); fUci(o, p, 'uci', e); fNum(o, p, 'minCp', e, 0);
      break;
    case 'materiale':
      keys(['base', 'line', 'side', 'points', 'puzzleId', 'minimo']);
      if (o['minimo'] !== undefined && o['minimo'] !== true) add(e, at(p, 'minimo'), 'ammesso solo true');
      fKey(o, p, 'base', e); fUciList(o, p, 'line', e, false, 1); fEnum(o, p, 'side', e, COLORS); fInt(o, p, 'points', e, -100, 100);
      fStr(o, p, 'puzzleId', e, true);
      break;
    case 'matto':
      keys(['base', 'side', 'inN', 'puzzleId']);
      fKey(o, p, 'base', e); fEnum(o, p, 'side', e, COLORS); fInt(o, p, 'inN', e, 1, 100);
      fStr(o, p, 'puzzleId', e, true);
      break;
    case 'minaccia':
      keys(['pos', 'uci', 'effect']);
      fKey(o, p, 'pos', e); fUci(o, p, 'uci', e); fEnum(o, p, 'effect', e, ['materiale', 'matto']);
      break;
    case 'frequenza':
      keys(['pos', 'level', 'uci', 'percent', 'top']);
      if (o['top'] !== undefined && o['top'] !== true) add(e, at(p, 'top'), 'ammesso solo true');
      fKey(o, p, 'pos', e); level(o, p, 'level', e); fUci(o, p, 'uci', e); fNum(o, p, 'percent', e, 0, 100);
      break;
    case 'confronto':
      keys(['pos', 'a', 'b', 'distacco', 'secondo']);
      fKey(o, p, 'pos', e); fUci(o, p, 'a', e); fUci(o, p, 'b', e); fEnum(o, p, 'distacco', e, ['minimo', 'piccolo', 'sensibile']);
      if (typeof o['secondo'] !== 'boolean') add(e, at(p, 'secondo'), 'deve essere vero o falso');
      break;
    case 'risultati': {
      keys(['pos', 'level', 'white', 'draws', 'black']);
      fKey(o, p, 'pos', e); level(o, p, 'level', e);
      const w = fNum(o, p, 'white', e, 0, 100), d = fNum(o, p, 'draws', e, 0, 100), b = fNum(o, p, 'black', e, 0, 100);
      if (w !== undefined && d !== undefined && b !== undefined && Math.abs(w + d + b - 100) > 1.5) add(e, p, 'le percentuali dei risultati devono sommare circa 100');
      break;
    }
    case 'statico': {
      keys(['pos', 'kind', 'params']);
      fKey(o, p, 'pos', e); fEnum(o, p, 'kind', e, STATIC_KINDS);
      const pr = fObj(o, p, 'params', e);
      if (pr) for (const [k, val] of Object.entries(pr)) if (typeof val !== 'string' && !(typeof val === 'number' && Number.isFinite(val))) add(e, at(at(p, 'params'), k), 'ammessi solo testo o numero');
      break;
    }
    case 'effetto': {
      keys(['pos', 'uci', 'kind', 'params']);
      fKey(o, p, 'pos', e); fUci(o, p, 'uci', e); fStr(o, p, 'kind', e);
      const pr = fObj(o, p, 'params', e);
      if (pr) for (const [k, val] of Object.entries(pr)) if (typeof val !== 'string') add(e, at(at(p, 'params'), k), 'ammesso solo testo');
      break;
    }
    case 'principio':
      keys(['pos', 'id', 'outcome']);
      fKey(o, p, 'pos', e); fStr(o, p, 'id', e); fStr(o, p, 'outcome', e);
      break;
    case 'nome':
      keys(['pos', 'openingId']);
      fKey(o, p, 'pos', e); fStr(o, p, 'openingId', e);
      break;
    case 'tema':
      keys(['puzzleId', 'theme']);
      fStr(o, p, 'puzzleId', e); fStr(o, p, 'theme', e);
      break;
    case 'metrica':
      keys(['treeId', 'metric', 'value']);
      fStr(o, p, 'treeId', e); fEnum(o, p, 'metric', e, METRIC_NAMES); fNum(o, p, 'value', e);
      break;
    case 'soluzione':
      keys(['puzzleId', 'line', 'src']);
      fStr(o, p, 'puzzleId', e); fUciList(o, p, 'line', e, false, 1); fStr(o, p, 'src', e);
      break;
  }
  return e;
}

function checkOne(t: string, factCount: number, path: string, e: Errors): void {
  if (t.startsWith('f:')) {
    const n = /^f:(\d+)$/.exec(t);
    if (!n) add(e, path, `riferimento a un fatto non valido: [[${clip(t)}]]`);
    else if (Number(n[1]) < 1 || Number(n[1]) > factCount) add(e, path, `[[${clip(t)}]] punta a un fatto che non esiste (i fatti sono ${factCount}, numerati da 1)`);
  } else if (t.startsWith('l:')) {
    if (/[\r\n]/.test(t)) {
      add(e, path, 'una linea [[l:...]] deve stare su una sola riga (niente a capo dentro il markup)');
      return;
    }
    const m = /^l:([^:]+):(.*)$/.exec(t);
    if (!m) add(e, path, `linea non valida: [[${clip(t)}]]`);
    else {
      const base = m[1]!;
      if (base !== 'P' && base !== 'Q' && !isKey(base)) add(e, path, `base della linea non valida: "${clip(base)}" (ammessi P, Q o una chiave di posizione)`);
      const moves = m[2]!.trim().split(/\s+/).filter((x) => x !== '');
      if (moves.length === 0) add(e, path, 'linea senza mosse');
      for (const mv of moves) if (!isUci(mv)) add(e, path, `nel markup le mosse sono in UCI: "${clip(mv)}" non lo è`);
    }
  } else add(e, path, `markup sconosciuto: [[${clip(t)}]]`);
}

/**
 * Markup delle spiegazioni (SPEC 3.8): `[[l:<P|Q|chiave>:<uci> <uci> ...]]` e `[[f:<n>]]` con n = numero
 * del fatto, contato da 1. Restituisce gli errori di formato; la legalità delle mosse è di `validate` (V6).
 */
export function checkMarkup(text: string, factCount: number, path: string, e: Errors): void {
  if (text.length > maxExplanationChars) {
    add(e, path, `testo troppo lungo: ${text.length} caratteri (al massimo ${maxExplanationChars})`);
    return;
  }
  // Scelta: il markup deve stare su UNA riga: le linee [[l:...]] spezzate su più righe sono rifiutate.
  // Scansione lineare con indexOf (nessuna regex con backtracking): ogni `[[` cerca il suo `]]` una volta sola.
  let stripped = '';
  let pos = 0;
  let q = -1; // posizione del prossimo `]` (si sposta solo in avanti: costo totale lineare)
  for (;;) {
    const open = text.indexOf('[[', pos);
    if (open < 0) break;
    if (q < open + 2) {
      q = text.indexOf(']', open + 2);
      if (q < 0) break; // nessuna chiusura fino alla fine: i `[[` restano nel testo e si segnalano sotto
    }
    if (text[q + 1] !== ']') {
      // come `[^\]]*`: dentro il markup non ci sono `]` singoli; questo `[[` non apre nulla, si riparte da dopo
      stripped += text.slice(pos, open + 2);
      pos = open + 2;
      continue;
    }
    const t = text.slice(open + 2, q);
    stripped += `${text.slice(pos, open)} `;
    pos = q + 2;
    checkOne(t, factCount, path, e);
  }
  stripped += text.slice(pos);
  if (/\[\[|\]\]/.test(stripped)) add(e, path, 'parentesi del markup non chiuse');
  const low = text.toLowerCase();
  for (const w of FORBIDDEN_TEXT_WORDS) if (low.includes(w)) add(e, path, `il testo per l'utente non può nominare le fonti ("${w}")`);
}

// NOTA (V1-019, V1-021): il controllo che un giudizio nel testo ("vince", "matto", "perde") abbia fatti
// collegati (es. testo con "vince" e `facts: []`) NON spetta a questo modulo: lo fanno la generazione
// delle spiegazioni (V1-019) e la validazione dei contenuti (V1-021).
export function validateExplanation(v: unknown, ctx: SourceCtx, p = 'explanation'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['pos', 'move', 'type', 'author', 'you', 'base', 'deep', 'frase', 'facts', 'src', 'template']);
  fKey(o, p, 'pos', e);
  const type = fEnum(o, p, 'type', e, EXPLANATION_TYPES);
  const move = fUci(o, p, 'move', e, true);
  if (type === 'mossa' || type === 'errore-avversario' || type === 'confutazione') {
    if (move === undefined && o['move'] === undefined) add(e, at(p, 'move'), `obbligatoria per le spiegazioni di tipo ${type}`);
  }
  if ((type === 'piano' || type === 'pro' || type === 'contro') && o['move'] !== undefined) add(e, at(p, 'move'), `non ammessa per le spiegazioni di tipo ${type}`);
  const author = fEnum(o, p, 'author', e, ['auto', 'coach']);
  // `you` (colore del «tu»): solo testi del coach legati a una mossa. Che ci sia sempre nei pubblicati lo controlla la posizione (data.ts).
  if (o['you'] !== undefined) {
    fEnum(o, p, 'you', e, ['w', 'b']);
    if (author !== 'coach' || o['move'] === undefined) add(e, at(p, 'you'), 'ammesso solo per le spiegazioni del coach legate a una mossa');
  }
  const facts = fArr(o, p, 'facts', e);
  facts?.forEach((f, i) => pushAll(e, validateFact(f, idx(at(p, 'facts'), i))));
  const n = facts?.length ?? 0;
  for (const k of ['base', 'deep'] as const) {
    const t = fStr(o, p, k, e);
    if (t !== undefined) checkMarkup(t, n, at(p, k), e);
  }
  if (o['frase'] !== undefined) {
    const t = fStr(o, p, 'frase', e);
    if (t !== undefined) checkMarkup(t, n, at(p, 'frase'), e);
    if (o['move'] === undefined) add(e, at(p, 'frase'), 'ammessa solo per le spiegazioni di una mossa');
  }
  const src = fStrList(o, p, 'src', e, false, 1);
  src?.forEach((id, i) => checkSrcId(id, idx(at(p, 'src'), i), ctx, e));
  if (src && author === 'coach' && !src.some((id) => hasSource(ctx, id) && ctx.sources[id]!.kind === 'team-text')) {
    add(e, at(p, 'src'), 'una spiegazione del coach deve citare anche una fonte di tipo team-text');
  }
  if (author === 'auto') {
    if (typeof o['template'] !== 'string' || o['template'] === '') add(e, at(p, 'template'), 'obbligatorio per le spiegazioni automatiche (identificativo e versione del modello)');
  } else if (o['template'] !== undefined) fStr(o, p, 'template', e);
  return e;
}

export function validatePrinciple(v: unknown, ctx: SourceCtx, p = 'principle'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'text', 'status', 'check', 'params', 'src']);
  fStr(o, p, 'id', e);
  const text = fStr(o, p, 'text', e);
  if (text !== undefined) {
    const low = text.toLowerCase();
    for (const w of FORBIDDEN_TEXT_WORDS) if (low.includes(w)) add(e, at(p, 'text'), `il testo per l'utente non può nominare le fonti ("${w}")`);
  }
  fEnum(o, p, 'status', e, ['bozza', 'approvato']);
  fEnum(o, p, 'check', e, PRINCIPLE_CHECKS);
  const pr = fObj(o, p, 'params', e, true);
  if (pr) for (const [k, val] of Object.entries(pr)) if (typeof val !== 'number' || !Number.isFinite(val)) add(e, at(at(p, 'params'), k), 'deve essere un numero');
  checkSrc(o, p, 'src', ctx, e, ['team-text']);
  return e;
}
export function validatePrinciplesFile(v: unknown, ctx: SourceCtx, p = 'principi'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'principles']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const a = fArr(o, p, 'principles', e);
  if (!a) return e;
  a.forEach((x, i) => pushAll(e, validatePrinciple(x, ctx, idx(at(p, 'principles'), i))));
  unique(a.map((x) => (isRec(x) && typeof x['id'] === 'string' ? x['id'] : undefined)), at(p, 'principles'), e, 'id di principio');
  return e;
}
