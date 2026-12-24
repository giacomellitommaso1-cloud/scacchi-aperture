// Validatori di alberi, proposte e file dei repertori (SPEC 3.6.5).
import { pushAll, add, clip, at, checkFormatVersion, fArr, fEnum, fInt, fKey, fNum, fObj, fStr, fUci, idx, isRec, obj, only, unique } from './check';
import type { Errors } from './check';
import { MAX_FILE_NODES, MAX_STR_LIST, MAX_TREES_PER_FILE, MAX_TREE_NODES } from '../params';
import { validateExplanation } from './explain';
import type { SourceCtx } from './sources';
import { EXCLUDED_REASONS, FORMAT_VERSION, LEAF_REASONS, MY_MOVE_RULES, OPP_CLASSES, OPP_WHY } from './types';

const COLORS = ['w', 'b'] as const;

function validateNode(v: unknown, i: number, p: string, e: Errors): void {
  const o = obj(v, p, e);
  if (!o) return;
  only(o, p, e, ['key', 'ply', 'reach', 'parent', 'via', 'main', 'my', 'opp', 'excluded', 'leaf']);
  fKey(o, p, 'key', e);
  fInt(o, p, 'ply', e, 0, 200);
  const reach = fNum(o, p, 'reach', e, 0, 1);
  if (reach === 0) add(e, at(p, 'reach'), 'deve essere maggiore di 0');
  const parent = fInt(o, p, 'parent', e, 0, Number.MAX_SAFE_INTEGER, i === 0);
  if (i === 0) {
    if (o['parent'] !== undefined) add(e, at(p, 'parent'), 'la radice non ha un padre');
    if (reach !== undefined && reach !== 1) add(e, at(p, 'reach'), 'la radice ha reach 1');
  } else if (parent !== undefined && parent >= i) add(e, at(p, 'parent'), 'il padre deve precedere il nodo nell\'elenco');
  fUci(o, p, 'via', e, i === 0);
  if (o['main'] !== undefined && o['main'] !== true) add(e, at(p, 'main'), 'se presente deve essere true');
  const my = o['my'] !== undefined ? fObj(o, p, 'my', e) : undefined;
  if (my) {
    only(my, at(p, 'my'), e, ['uci', 'rule']);
    fUci(my, at(p, 'my'), 'uci', e); fEnum(my, at(p, 'my'), 'rule', e, MY_MOVE_RULES);
  }
  const opp = fArr(o, p, 'opp', e, true, 0, MAX_STR_LIST);
  opp?.forEach((m, j) => {
    const mp = idx(at(p, 'opp'), j);
    const mo = obj(m, mp, e);
    if (!mo) return;
    only(mo, mp, e, ['uci', 'freq', 'games', 'cls', 'why', 'ext']);
    fUci(mo, mp, 'uci', e); fNum(mo, mp, 'freq', e, 0, 1); fInt(mo, mp, 'games', e, 0);
    const cls = fEnum(mo, mp, 'cls', e, OPP_CLASSES);
    const why = fArr(mo, mp, 'why', e, true, 0, MAX_STR_LIST);
    why?.forEach((w, k) => { if (typeof w !== 'string' || !(OPP_WHY as readonly string[]).includes(w)) add(e, idx(at(mp, 'why'), k), `valore non ammesso (ammessi: ${OPP_WHY.join(', ')})`); });
    if (cls === 'errore-utile' && (!why || why.length === 0) && mo['ext'] !== true) add(e, mp, 'un errore incluso deve indicare perché (why)');
    if (cls === 'solida' && why && why.length > 0) add(e, at(mp, 'why'), 'una mossa solida non ha motivi di inclusione come errore');
    if (mo['ext'] !== undefined && mo['ext'] !== true) add(e, at(mp, 'ext'), 'se presente deve essere true');
  });
  const exc = fArr(o, p, 'excluded', e, true, 0, MAX_STR_LIST);
  exc?.forEach((m, j) => {
    const mp = idx(at(p, 'excluded'), j);
    const mo = obj(m, mp, e);
    if (!mo) return;
    only(mo, mp, e, ['uci', 'freq', 'reason']);
    fUci(mo, mp, 'uci', e); fNum(mo, mp, 'freq', e, 0, 1); fEnum(mo, mp, 'reason', e, EXCLUDED_REASONS);
  });
  const leaf = fEnum(o, p, 'leaf', e, LEAF_REASONS, true);
  if (my && opp && opp.length > 0) add(e, p, 'un nodo non può avere insieme la mia mossa e le mosse dell\'avversario');
  if (leaf && (my || (opp && opp.length > 0))) add(e, at(p, 'leaf'), 'una foglia non ha mosse in uscita');
}

export function validateRepertoireTree(v: unknown, p = 'tree'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'color', 'level', 'key', 'label', 'firstMove', 'params', 'nodes', 'metrics']);
  fStr(o, p, 'label', e, true);
  fStr(o, p, 'id', e);
  fEnum(o, p, 'color', e, COLORS);
  fInt(o, p, 'level', e, 1, 5);
  fStr(o, p, 'key', e, true);
  fUci(o, p, 'firstMove', e, true);
  const pr = fObj(o, p, 'params', e);
  if (pr) for (const [k, val] of Object.entries(pr)) if (typeof val !== 'number' || !Number.isFinite(val)) add(e, at(at(p, 'params'), k), 'deve essere un numero');
  const nodes = fArr(o, p, 'nodes', e, false, 1, MAX_TREE_NODES);
  nodes?.forEach((n, i) => validateNode(n, i, idx(at(p, 'nodes'), i), e));
  const m = fObj(o, p, 'metrics', e);
  if (m) {
    const mp = at(p, 'metrics');
    only(m, mp, e, ['solidityCp', 'popularity', 'theoryLoad', 'coverage5', 'S', 'T']);
    fNum(m, mp, 'solidityCp', e); fNum(m, mp, 'popularity', e, 0, 1); fInt(m, mp, 'theoryLoad', e, 0);
    fNum(m, mp, 'coverage5', e, 0, 1); fNum(m, mp, 'S', e, 0, 1); fNum(m, mp, 'T', e, 0, 1);
  }
  return e;
}

export function validateProposal(v: unknown, ctx: SourceCtx, p = 'proposal'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['id', 'treeId', 'category', 'pros', 'cons', 'planId', 'fallback']);
  const fb = o['fallback'] !== undefined ? fObj(o, p, 'fallback', e) : undefined;
  if (fb) {
    const fp = at(p, 'fallback');
    only(fb, fp, e, ['message', 'keyClass']);
    fStr(fb, fp, 'message', e);
    fEnum(fb, fp, 'keyClass', e, ['sistema', 'classica-tattica', 'altra']);
  }
  fStr(o, p, 'id', e); fStr(o, p, 'treeId', e); fStr(o, p, 'planId', e, true);
  fEnum(o, p, 'category', e, ['sistema', 'classica-tattica', 'altra']);
  // `altra` e il ripiego di classe `altra` vanno insieme: nessuna etichetta non vera e nessuna proposta senza tipo «per caso».
  if ((o['category'] === 'altra') !== (fb?.['keyClass'] === 'altra')) e.push({ path: at(p, 'category'), reason: '"altra" vale per i soli ripieghi di classe "altra", e per loro è obbligatoria' });
  // Almeno uno tra pro e contro non vuoto: una lista può essere vuota (l'interfaccia mostra solo ciò che c'è).
  const lunghezze: number[] = [];
  for (const k of ['pros', 'cons'] as const) {
    const a = fArr(o, p, k, e, false, 0);
    if (a) lunghezze.push(a.length);
    a?.forEach((x, i) => {
      const xp = idx(at(p, k), i);
      pushAll(e, validateExplanation(x, ctx, xp));
      if (isRec(x) && x['type'] !== (k === 'pros' ? 'pro' : 'contro')) add(e, at(xp, 'type'), `in "${k}" il tipo deve essere ${k === 'pros' ? 'pro' : 'contro'}`);
    });
  }
  if (lunghezze.length === 2 && lunghezze[0] === 0 && lunghezze[1] === 0) add(e, at(p, 'pros'), 'serve almeno un pro o un contro');
  return e;
}

export function validateRepertoireFile(v: unknown, ctx: SourceCtx, p = 'rep'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'level', 'trees', 'proposals']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const level = fInt(o, p, 'level', e, 1, 5);
  const trees = fArr(o, p, 'trees', e, false, 0, MAX_TREES_PER_FILE);
  // Tetto sul totale dei nodi del file (oltre ai tetti per singolo albero).
  let total = 0;
  for (const t of trees ?? []) if (isRec(t) && Array.isArray(t['nodes'])) total += t['nodes'].length;
  if (total > MAX_FILE_NODES) {
    add(e, at(p, 'trees'), `troppi nodi nel file: ${total} (al massimo ${MAX_FILE_NODES})`);
    return e;
  }
  const ids: (string | undefined)[] = [];
  const idSet = new Set<string>();
  trees?.forEach((t, i) => {
    const tp = idx(at(p, 'trees'), i);
    pushAll(e, validateRepertoireTree(t, tp));
    ids.push(isRec(t) && typeof t['id'] === 'string' ? t['id'] : undefined);
    if (isRec(t) && typeof t['id'] === 'string') idSet.add(t['id']);
    if (isRec(t) && level !== undefined && t['level'] !== level) add(e, at(tp, 'level'), `l'albero è del livello ${clip(t['level'])}, il file del livello ${level}`);
  });
  unique(ids, at(p, 'trees'), e, 'id di albero');
  const props = fArr(o, p, 'proposals', e);
  props?.forEach((x, i) => {
    const xp = idx(at(p, 'proposals'), i);
    pushAll(e, validateProposal(x, ctx, xp));
    if (isRec(x) && typeof x['treeId'] === 'string' && !idSet.has(x['treeId'])) add(e, at(xp, 'treeId'), `l'albero "${clip(x['treeId'])}" non esiste nel file`);
  });
  return e;
}
