// Metriche di un albero di repertorio (SPEC 3.6.4). Tutto si ricava dai nodi dell'albero e dai dati citati:
// se un dato manca la metrica è "non disponibile" (Regola n.1), mai una stima.
import type { Color, Evaluation, TreeMetrics, TreeNode } from '../model/types';
import { COVERAGE_AT_MOVE, MIN_EVAL_DEPTH, PROS_CONS_MIN_DIFF, SCALES, SYSTEM_INDEX_PLIES_MY_MOVES } from '../params';
import { approxEq, atLeast, atMost } from './num';
import type { Why } from './opponent';
import { coverageAtMove } from './reach';
import { lineScore, povScore, usableEval } from './score';

/** Il dato da cui deriva un numero: ogni fatto prodotto lo cita, così le spiegazioni affermano solo ciò che risulta. */
export type Evidence =
  | { kind: 'eval'; pos: string; src: string; depth: number; whiteScore: number }
  | { kind: 'freq'; pos: string; uci: string; games: number; gamesPosition: number }
  | { kind: 'nodi'; what: 'mie-posizioni' | 'copertura-mossa-5' | 'foglie'; count: number }
  | { kind: 'insieme-prime-mosse'; moves: string[]; leaves: number; share: number }
  | { kind: 'mossa-avversario'; pos: string; uci: string; freq: number; reach: number; why: Why[] }
  | { kind: 'metrica'; treeId: string; metric: MetricName; value: number };

export type MetricName = 'solidity' | 'popularity' | 'theoryLoad' | 'coverage5' | 'S' | 'T';

export type MetricResult =
  | { available: true; value: number; evidence: Evidence[] }
  | { available: false; reason: string };

export interface TreeMetricsResult {
  solidity: MetricResult;
  popularity: MetricResult;
  theoryLoad: MetricResult;
  coverage5: MetricResult;
  S: MetricResult;
  T: MetricResult;
}

/** Un passo della linea della chiave (dalla posizione iniziale alla posizione della chiave). */
export interface KeyStep {
  /** Posizione prima della mossa. */
  pos: string;
  uci: string;
  mine: boolean;
  /** Partite della mossa e della posizione al livello scelto; assenti se non nei dati. */
  games?: number;
  gamesPosition?: number;
}

export interface MetricsInput {
  color: Color;
  nodes: readonly TreeNode[];
  startPos?: string;
  startEval?: Evaluation;
  keyPos?: string;
  keyEval?: Evaluation;
  keyLine: readonly KeyStep[];
  minDepth?: number;
}

const no = (reason: string): MetricResult => ({ available: false, reason });
const ok = (value: number, evidence: Evidence[]): MetricResult => ({ available: true, value, evidence });

/** Solidità: valutazione per me nella posizione della chiave meno quella della posizione iniziale (cp). */
export function solidity(i: Pick<MetricsInput, 'color' | 'startPos' | 'startEval' | 'keyPos' | 'keyEval' | 'minDepth'>): MetricResult {
  const d = i.minDepth ?? MIN_EVAL_DEPTH;
  if (!usableEval(i.startEval, d) || i.startPos === undefined) return no('valutazione della posizione iniziale non disponibile');
  if (!usableEval(i.keyEval, d) || i.keyPos === undefined) return no('valutazione della posizione della chiave non disponibile');
  const s0 = lineScore(i.startEval.pvs[0])!;
  const s1 = lineScore(i.keyEval.pvs[0])!;
  return ok(povScore(s1, i.color) - povScore(s0, i.color), [
    { kind: 'eval', pos: i.startPos, src: i.startEval.src, depth: i.startEval.depth, whiteScore: s0 },
    { kind: 'eval', pos: i.keyPos, src: i.keyEval.src, depth: i.keyEval.depth, whiteScore: s1 },
  ]);
}

/** Popolarità: prodotto delle frequenze delle MIE mosse lungo la linea della chiave. */
export function popularity(keyLine: readonly KeyStep[]): MetricResult {
  const mine = keyLine.filter((s) => s.mine);
  if (mine.length === 0) return no('la linea della chiave non contiene mie mosse');
  let p = 1;
  const ev: Evidence[] = [];
  for (const s of mine) {
    if (s.games === undefined || s.gamesPosition === undefined || !(s.gamesPosition > 0) || s.games < 0 || s.games > s.gamesPosition) {
      return no(`frequenza della mossa ${s.uci} non disponibile`);
    }
    p *= s.games / s.gamesPosition;
    ev.push({ kind: 'freq', pos: s.pos, uci: s.uci, games: s.games, gamesPosition: s.gamesPosition });
  }
  return ok(p, ev);
}

/** Carico di teoria: numero di posizioni in cui muovo io (= schede da imparare). */
export function theoryLoad(nodes: readonly TreeNode[]): MetricResult {
  if (nodes.length === 0) return no('albero vuoto');
  return ok(nodes.filter((n) => n.my !== undefined).length, [{ kind: 'nodi', what: 'mie-posizioni', count: nodes.filter((n) => n.my !== undefined).length }]);
}

/** Copertura alla mia mossa `n` (predefinita: 5). */
export function coverage(nodes: readonly TreeNode[], color: Color, n: number = COVERAGE_AT_MOVE): MetricResult {
  if (nodes.length === 0) return no('albero vuoto');
  const count = nodes.filter((nd) => coverageAtMove([nd], color, n) > 0).length;
  return ok(coverageAtMove(nodes, color, n), [{ kind: 'nodi', what: 'copertura-mossa-5', count }]);
}

/** Casa del pezzo che parte da `square` nella chiave di posizione (EPD a 4 campi o FEN): lettera minuscola, o `undefined`. */
export function pieceAt(key: string, square: string): string | undefined {
  const board = key.split(' ')[0];
  const m = /^([a-h])([1-8])$/.exec(square);
  if (!board || !m) return undefined;
  const file = m[1]!.charCodeAt(0) - 97;
  const row = board.split('/')[8 - Number(m[2])];
  if (row === undefined) return undefined;
  let col = 0;
  for (const ch of row) {
    if (/[1-8]/.test(ch)) col += Number(ch);
    else {
      if (col === file) return ch.toLowerCase();
      col += 1;
    }
  }
  return undefined;
}

/** Le mie prime `n` mosse sul cammino dalla radice al nodo `index`, come elenco ordinato di (pezzo+casa d'arrivo). */
function firstMovesSet(nodes: readonly TreeNode[], index: number, n: number): string[] | undefined {
  const path: number[] = [];
  let i: number | undefined = index;
  for (let guard = 0; i !== undefined && guard <= nodes.length; guard++) {
    path.push(i);
    i = nodes[i]?.parent;
  }
  path.reverse();
  const out: string[] = [];
  for (const idx of path) {
    const nd = nodes[idx];
    if (!nd?.my) continue;
    if (out.length >= n) break;
    const from = nd.my.uci.slice(0, 2);
    const piece = pieceAt(nd.key, from);
    if (piece === undefined) return undefined; // dati incoerenti: nessuna casa di partenza con un pezzo
    out.push(`${piece}${nd.my.uci.slice(2, 4)}`);
  }
  return out.sort();
}

/**
 * Indice di sistema S: quota (pesata con `reach`) delle foglie le cui mie prime `n` mosse, come insieme di
 * (pezzo, casa d'arrivo), coincidono con l'insieme più frequente. Parità tra insiemi: il primo in ordine alfabetico.
 * Una foglia con meno di `n` mie mosse usa quelle che ha.
 */
export function systemIndex(nodes: readonly TreeNode[], n: number = SYSTEM_INDEX_PLIES_MY_MOVES): MetricResult {
  const weights = new Map<string, { w: number; leaves: number; moves: string[] }>();
  let total = 0;
  let leaves = 0;
  for (let i = 0; i < nodes.length; i++) {
    const nd = nodes[i]!;
    if (nd.leaf === undefined) continue;
    const set = firstMovesSet(nodes, i, n);
    if (!set) return no('mossa senza pezzo sulla casa di partenza (dati incoerenti)');
    const k = set.join(',');
    const cur = weights.get(k) ?? { w: 0, leaves: 0, moves: set };
    cur.w += nd.reach;
    cur.leaves += 1;
    weights.set(k, cur);
    total += nd.reach;
    leaves += 1;
  }
  if (leaves === 0 || !(total > 0)) return no('nessuna foglia con reach nell\'albero');
  let best: { k: string; w: number; leaves: number; moves: string[] } | undefined;
  for (const [k, v] of [...weights.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))) {
    if (!best || v.w > best.w && !approxEq(v.w, best.w)) best = { k, ...v };
  }
  const share = best!.w / total;
  return ok(share, [{ kind: 'insieme-prime-mosse', moves: best!.moves, leaves: best!.leaves, share }]);
}

/** Mosse dell'avversario incluse con un motivo `why` fra quelli indicati, con il loro `reach` (= reach del nodo × frequenza). */
export function opponentMovesWhy(nodes: readonly TreeNode[], reasons: readonly Why[]): Extract<Evidence, { kind: 'mossa-avversario' }>[] {
  const out: Extract<Evidence, { kind: 'mossa-avversario' }>[] = [];
  for (const nd of nodes) {
    for (const m of nd.opp ?? []) {
      if (m.cls !== 'errore-utile') continue;
      const why = (m.why ?? []).filter((w) => reasons.includes(w));
      if (why.length === 0) continue;
      out.push({ kind: 'mossa-avversario', pos: nd.key, uci: m.uci, freq: m.freq, reach: nd.reach * m.freq, why: m.why ?? [] });
    }
  }
  return out;
}

/** Indice tattico T: somma dei `reach` delle mosse incluse come errore con vantaggio o tattica. */
export function tacticIndex(nodes: readonly TreeNode[]): MetricResult {
  if (nodes.length === 0) return no('albero vuoto');
  const moves = opponentMovesWhy(nodes, ['vantaggio', 'tattica']);
  return ok(moves.reduce((s, m) => s + m.reach, 0), moves);
}

/** Tutte le metriche di un albero. */
export function computeMetrics(i: MetricsInput): TreeMetricsResult {
  return {
    solidity: solidity(i),
    popularity: popularity(i.keyLine),
    theoryLoad: theoryLoad(i.nodes),
    coverage5: coverage(i.nodes, i.color),
    S: systemIndex(i.nodes),
    T: tacticIndex(i.nodes),
  };
}

/** Metriche nella forma salvata nell'albero (SPEC 3.6.5); `undefined` se anche una sola non è disponibile. */
export function toTreeMetrics(r: TreeMetricsResult): TreeMetrics | undefined {
  const { solidity: a, popularity: b, theoryLoad: c, coverage5: d, S, T } = r;
  if (!a.available || !b.available || !c.available || !d.available || !S.available || !T.available) return undefined;
  return { solidityCp: a.value, popularity: b.value, theoryLoad: c.value, coverage5: d.value, S: S.value, T: T.value };
}

/** Valore di una metrica, o `undefined` se non disponibile. */
export function valueOf(m: MetricResult): number | undefined {
  return m.available ? m.value : undefined;
}

/** Punteggio da 1 a 5 su una delle scale della SPEC 3.6.4 (soglie inclusive). `undefined` se la metrica non c'è. */
export function scalePoints(metric: 'solidity' | 'popularity' | 'theoryLoad', value: number | undefined): 1 | 2 | 3 | 4 | 5 | undefined {
  if (value === undefined || !Number.isFinite(value)) return undefined;
  const sc = SCALES[metric];
  const pass = (t: number): boolean => (sc.direction === 'higher-better' ? atLeast(value, t) : atMost(value, t));
  for (let i = 0; i < sc.thresholds.length; i++) if (pass(sc.thresholds[i]!)) return (5 - i) as 5 | 4 | 3 | 2;
  return 1;
}

/** La differenza tra due proposte su una metrica è abbastanza grande da essere un pro o un contro (`PROS_CONS_MIN_DIFF`). */
export function differenzaConta(metric: MetricName, a: number, b: number): boolean {
  return atLeast(Math.abs(a - b), PROS_CONS_MIN_DIFF[metric]);
}
