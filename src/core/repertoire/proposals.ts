// Idoneità, classificazione, scelta delle proposte, pro e contro, trappole (SPEC 3.6.4).
// Funzioni pure e deterministiche: nessuna parità è lasciata all'ordine di arrivo (si usa sempre un confronto di testi).
// Regola n.1: ogni pro e contro cita i numeri da cui deriva; se una metrica non c'è non si dice nulla su di essa.
import type { Color, Level, ProposalCategory, TreeNode } from '../model/types';
import { COVERAGE_AT_MOVE, ELIGIBILITY, ERROR_MIN_ADVANTAGE_CP, MIN_GAMES_POSITION, MIN_PROPOSALS_PER_COLOR_LEVEL, PROPOSALS_MAX_SHARED_MOVES, SYSTEM_INDEX_MIN, SYSTEM_INDEX_PLIES_MY_MOVES } from '../params';
import { applicaUci, positionKey } from '../chess';
import { atLeast, atMost } from './num';
import { differenzaConta, opponentMovesWhy, valueOf } from './metrics';
import type { Evidence, MetricName, TreeMetricsResult } from './metrics';
import type { Why } from './opponent';
import { INITIAL_FEN } from './tree';

export const NO_SYSTEM_MESSAGE = 'nessun sistema adatto trovato nei dati';
export const NO_CLASSIC_MESSAGE = 'nessuna classica e tattica adatta trovata nei dati';

/** Una chiave candidata (con il suo albero già costruito e le metriche). */
export interface KeyCandidate {
  treeId: string;
  /** Nome della chiave (es. `London System`): serve anche come ultima parità. */
  name: string;
  color: Color;
  level: Level;
  /** Mosse (UCI) della linea della chiave dalla posizione iniziale: l'ultima posizione è quella della chiave. */
  keyLine: readonly string[];
  /** Prima mossa del Bianco (solo per il Nero). */
  firstMove?: string;
  metrics: TreeMetricsResult;
  /** Partite nella posizione della chiave al livello scelto; assenti se non nei dati. */
  keyGames?: number;
  /**
   * Posizioni dell'albero in cui muovo io, dalla mia seconda mossa, con la mossa scelta e il `reach` (V1-073). La prima mia mossa
   * resta fuori: con `reach` 1 peserebbe da sola più di tutte le successive, e due aperture con la stessa prima mossa sono normali.
   */
  myMoves?: readonly MyMove[];
}

export interface MyMove { pos: string; uci: string; reach: number }

/** Le mie mosse di un albero per il confronto tra repertori: dalla seconda mossa (`ply` > 1; il perché sta in `KeyCandidate.myMoves`). */
export function myMovesOf(nodes: readonly TreeNode[]): MyMove[] {
  return nodes.flatMap((n) => (n.my && n.ply > 1 ? [{ pos: n.key, uci: n.my.uci, reach: n.reach }] : []));
}

/**
 * Quanto di un repertorio è uguale all'altro: somma dei `reach` (il minore dei due) delle posizioni in comune in cui la mia mossa è
 * la stessa, divisa per il totale dei `reach` del repertorio più piccolo. Le posizioni non in comune contano come diverse: con la
 * sola quota sulle posizioni in comune, poche trasposizioni basterebbero a dire «uguali». `undefined` senza dati.
 */
export function sharedMoveShare(a: readonly MyMove[] | undefined, b: readonly MyMove[] | undefined): number | undefined {
  if (!a || !b) return undefined;
  const perPos = (moves: readonly MyMove[]): Map<string, { uci: string; reach: number }> => {
    const m = new Map<string, { uci: string; reach: number }>();
    for (const x of moves) m.set(x.pos, { uci: x.uci, reach: (m.get(x.pos)?.reach ?? 0) + x.reach });
    return m;
  };
  const ma = perPos(a);
  const mb = perPos(b);
  const sum = (m: ReadonlyMap<string, { reach: number }>): number => [...m].sort(([p], [q]) => cmpText(p, q)).reduce((t, [, x]) => t + x.reach, 0);
  let same = 0;
  for (const [pos, x] of [...ma].sort(([p], [q]) => cmpText(p, q))) {
    const y = mb.get(pos);
    if (y && x.uci === y.uci) same += Math.min(x.reach, y.reach);
  }
  const total = Math.min(sum(ma), sum(mb));
  return total > 0 ? same / total : undefined;
}

export type IneligibleReason = 'solidita' | 'popolarita' | 'campione' | 'dati-mancanti';

export interface Eligibility {
  eligible: boolean;
  reasons: IneligibleReason[];
}

/** Idoneità: solidità >= -60 cp, popolarità >= 1%, almeno `minGamesPosition` partite nella posizione della chiave. Dato mancante: non idonea. */
export function checkEligibility(c: Pick<KeyCandidate, 'metrics' | 'keyGames'>, minGamesPosition: number = MIN_GAMES_POSITION): Eligibility {
  const reasons: IneligibleReason[] = [];
  const sol = valueOf(c.metrics.solidity);
  const pop = valueOf(c.metrics.popularity);
  if (sol === undefined || pop === undefined || c.keyGames === undefined) reasons.push('dati-mancanti');
  if (sol !== undefined && !atLeast(sol, ELIGIBILITY.minSolidityCp)) reasons.push('solidita');
  if (pop !== undefined && !atLeast(pop, ELIGIBILITY.minPopularity)) reasons.push('popolarita');
  if (c.keyGames !== undefined && !(c.keyGames >= minGamesPosition)) reasons.push('campione');
  return { eligible: reasons.length === 0, reasons };
}

export type KeyClass = 'sistema' | 'classica-tattica' | 'altra' | 'non-classificabile' | 'non-idonea';

export interface ClassifiedKey extends KeyCandidate {
  eligibility: Eligibility;
  cls: KeyClass;
}

/** Mediana (media dei due centrali se i valori sono pari). `undefined` per un elenco vuoto. */
export function median(values: readonly number[]): number | undefined {
  if (values.length === 0) return undefined;
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
}

/** Identificativo del gruppo di confronto: colore, livello e (per il Nero) prima mossa del Bianco. */
export function groupId(c: Pick<KeyCandidate, 'color' | 'level' | 'firstMove'>): string {
  return `${c.color}:${c.level}:${c.firstMove ?? '-'}`;
}

const cmpText = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
/** Ordine decrescente con parità tollerante ai decimali; `undefined` va in fondo. */
// Si arrotonda a 1e-9 e poi si confronta in modo esatto: una tolleranza tra coppie non sarebbe transitiva e l'ordine dipenderebbe dall'ingresso.
const snap = (x: number): number => Math.round(x * 1e9) / 1e9;
const desc = (a: number | undefined, b: number | undefined): number => {
  if (a === undefined || b === undefined) return a === b ? 0 : a === undefined ? 1 : -1;
  return snap(b) - snap(a);
};
const asc = (a: number | undefined, b: number | undefined): number => {
  if (a === undefined || b === undefined) return a === b ? 0 : a === undefined ? 1 : -1;
  return snap(a) - snap(b);
};
const last = (a: KeyCandidate, b: KeyCandidate): number => cmpText(a.name, b.name) || cmpText(a.treeId, b.treeId);

/**
 * Classificazione delle chiavi di UN gruppo (stesso colore, livello e prima mossa):
 * sistema se S >= 0,6; classica e tattica se S < 0,6 e T >= mediana di T tra le chiavi idonee del gruppo.
 */
export function classifyGroup(candidates: readonly KeyCandidate[]): ClassifiedKey[] {
  const withElig = candidates.map((c) => ({ c, eligibility: checkEligibility(c) }));
  const tOfEligible = withElig
    .filter((x) => x.eligibility.eligible)
    .map((x) => valueOf(x.c.metrics.T))
    .filter((t): t is number => t !== undefined);
  const med = median(tOfEligible);
  return withElig.map(({ c, eligibility }): ClassifiedKey => {
    let cls: KeyClass;
    const S = valueOf(c.metrics.S);
    const T = valueOf(c.metrics.T);
    if (!eligibility.eligible) cls = 'non-idonea';
    else if (S === undefined) cls = 'non-classificabile';
    else if (atLeast(S, SYSTEM_INDEX_MIN)) cls = 'sistema';
    else if (T === undefined || med === undefined) cls = 'non-classificabile';
    else cls = atLeast(T, med) ? 'classica-tattica' : 'altra';
    return { ...c, eligibility, cls };
  });
}

/** Una proposta scelta, ancora senza testo (il coach-writer o i modelli di frase la trasformano in `Explanation`). */
interface ProposalBase {
  id: string;
  treeId: string;
  /** Casella occupata ("sistema" o "classica e tattica"). */
  category: ProposalCategory;
  name: string;
  pros: ProCon[];
  cons: ProCon[];
}
/** La chiave è davvero del tipo della casella. */
export interface ProposalOfKind extends ProposalBase {
  keyClass: ProposalCategory;
  fallback?: undefined;
}
/** Riempitivo: la chiave NON è del tipo della casella. La scheda mostra `fallback.message` al posto dell'etichetta della casella. */
export interface ProposalFiller extends ProposalBase {
  fallback: { message: string; keyClass: KeyClass };
}
export type ProposalDraft = ProposalOfKind | ProposalFiller;

export interface GroupSelection {
  groupId: string;
  color: Color;
  level: Level;
  firstMove?: string;
  proposals: ProposalDraft[];
  /** Vero se le proposte sono meno di `MIN_PROPOSALS_PER_COLOR_LEVEL` (non ci sono abbastanza chiavi idonee). */
  shortfall: boolean;
  classified: ClassifiedKey[];
  /** Chiavi idonee non proponibili perché sulla linea di una chiave più specifica (`coveredBy`). */
  generic: { treeId: string; name: string; coveredBy: string }[];
  /** Chiavi idonee non proposte perché troppo simili a una proposta scelta (`sameAs`). */
  similar: { treeId: string; sameAs: string; share: number }[];
}

/** Scelta del sistema: carico di teoria minimo; parità: popolarità maggiore, poi nome. */
const bySystem = (a: ClassifiedKey, b: ClassifiedKey): number =>
  asc(valueOf(a.metrics.theoryLoad), valueOf(b.metrics.theoryLoad)) || desc(valueOf(a.metrics.popularity), valueOf(b.metrics.popularity)) || last(a, b);
/** Scelta della classica e tattica: popolarità maggiore; parità: solidità, poi nome. */
const byClassic = (a: ClassifiedKey, b: ClassifiedKey): number =>
  desc(valueOf(a.metrics.popularity), valueOf(b.metrics.popularity)) || desc(valueOf(a.metrics.solidity), valueOf(b.metrics.solidity)) || last(a, b);
/** Riempitivo quando un tipo manca: la migliore chiave idonea rimasta, con lo stesso ordine della classica e tattica. */
const byFiller = byClassic;

/** Posizioni toccate dalla linea (senza quella iniziale): l'ultima è la posizione della chiave. */
function linePositions(moves: readonly string[]): string[] {
  let fen = INITIAL_FEN;
  return moves.map((uci) => positionKey((fen = applicaUci(fen, uci))));
}

/**
 * Tra le chiavi idonee tiene solo quelle più specifiche (V1-073): due chiavi si escludono se la posizione di una sta sulla linea
 * dell'altra, e resta quella con la linea più lunga (parità, cioè trasposizione: nome, poi identificativo). Non si confronta la
 * popolarità: per costruzione (prodotto delle frequenze lungo la linea) la chiave generica non ne ha mai meno di quella specifica.
 */
function mostSpecific(eligible: readonly ClassifiedKey[]): { kept: ClassifiedKey[]; generic: GroupSelection['generic'] } {
  const lines = eligible
    .map((c) => ({ c, positions: linePositions(c.keyLine) }))
    .sort((a, b) => b.positions.length - a.positions.length || last(a.c, b.c));
  const kept: typeof lines = [];
  const generic: GroupSelection['generic'] = [];
  const onLine = (a: (typeof lines)[number], b: (typeof lines)[number]): boolean => a.positions.length > 0 && b.positions.includes(a.positions.at(-1)!);
  for (const x of lines) {
    const cover = kept.find((k) => onLine(x, k) || onLine(k, x));
    if (cover) generic.push({ treeId: x.c.treeId, name: x.c.name, coveredBy: cover.c.treeId });
    else kept.push(x);
  }
  return { kept: kept.map((x) => x.c).sort(last), generic: generic.sort((a, b) => cmpText(a.treeId, b.treeId)) };
}

/** Scelta delle proposte di un gruppo (SPEC 3.6.4, "Scelta"). */
export function selectGroup(candidates: readonly KeyCandidate[]): GroupSelection {
  if (candidates.length === 0) throw new Error('selectGroup: gruppo vuoto');
  const first = candidates[0]!;
  // Ordine di ingresso irrilevante: tutto si ricava da una lista ordinata per nome e identificativo.
  const classified = classifyGroup([...candidates].sort(last));
  const idOf = (c: ClassifiedKey): string => `prop:${c.treeId}`;
  const { kept, generic } = mostSpecific(classified.filter((c) => c.eligibility.eligible));
  /** Quota di mosse uguali se le due chiavi sono troppo simili, altrimenti `undefined`. */
  const tooClose = (a: ClassifiedKey, b: ClassifiedKey): number | undefined => {
    const share = sharedMoveShare(a.myMoves, b.myMoves);
    return share !== undefined && !atMost(share, PROPOSALS_MAX_SHARED_MOVES) ? share : undefined;
  };
  // Scelta golosa, casella per casella. `skip`: chiavi da non usare in questo tentativo.
  const attempt = (skip: ReadonlySet<string>): { drafts: ProposalDraft[]; keys: ClassifiedKey[] } => {
    const keys: ClassifiedKey[] = [];
    const firstMoves = new Set<string | undefined>();
    // A parità di casella si preferisce, se c'è, una chiave che comincia con una prima mossa non ancora proposta.
    const best = (pool: ClassifiedKey[], order: (a: ClassifiedKey, b: ClassifiedKey) => number): ClassifiedKey | undefined => {
      const free = pool.filter((c) => !skip.has(c.treeId) && !keys.some((k) => k.treeId === c.treeId || tooClose(k, c) !== undefined));
      const other = free.filter((c) => !firstMoves.has(c.keyLine[0]));
      return (other.length > 0 ? other : free).sort(order)[0];
    };
    const mark = (c: ClassifiedKey): void => {
      keys.push(c);
      firstMoves.add(c.keyLine[0]);
    };
    const slots: { category: ProposalCategory; key: ClassifiedKey | undefined }[] = [
      { category: 'sistema', key: undefined },
      { category: 'classica-tattica', key: undefined },
    ];
    const drafts: ProposalDraft[] = [];
    for (const s of slots) {
      s.key = best(kept.filter((c) => c.cls === s.category), s.category === 'sistema' ? bySystem : byClassic);
      if (!s.key) continue;
      mark(s.key);
      drafts.push({ id: idOf(s.key), treeId: s.key.treeId, category: s.category, keyClass: s.category, name: s.key.name, pros: [], cons: [] });
    }
    for (const s of slots) {
      if (s.key) continue;
      const filler = best(kept, byFiller);
      if (!filler) continue;
      mark(filler);
      drafts.push({
        id: idOf(filler), treeId: filler.treeId, category: s.category, name: filler.name, pros: [], cons: [],
        fallback: { message: s.category === 'sistema' ? NO_SYSTEM_MESSAGE : NO_CLASSIC_MESSAGE, keyClass: filler.cls },
      });
    }
    return { drafts, keys };
  };
  // Se la prima scelta esclude tutte le altre, si riprova senza di essa: una coppia diversa può esistere lo stesso.
  let result = attempt(new Set());
  const skip = new Set<string>();
  for (let r = result; r.keys.length > 0 && r.keys.length < MIN_PROPOSALS_PER_COLOR_LEVEL; ) {
    skip.add(r.keys[0]!.treeId);
    r = attempt(skip);
    if (r.keys.length >= MIN_PROPOSALS_PER_COLOR_LEVEL) result = r;
  }
  const { drafts, keys } = result;
  const similar: GroupSelection['similar'] = [];
  for (const c of kept) {
    if (keys.some((k) => k.treeId === c.treeId)) continue;
    const k = keys.find((x) => tooClose(x, c) !== undefined);
    if (k) similar.push({ treeId: c.treeId, sameAs: k.treeId, share: tooClose(k, c)! });
  }
  similar.sort((a, b) => cmpText(a.treeId, b.treeId));
  // Ordine stabile: prima sistema, poi classica e tattica.
  drafts.sort((a, b) => (a.category === b.category ? 0 : a.category === 'sistema' ? -1 : 1));
  const infos = drafts.map((d) => ({ d, c: classified.find((c) => c.treeId === d.treeId)! }));
  for (const x of infos) {
    const { pros, cons } = prosCons(
      { treeId: x.c.treeId, label: x.c.name, category: x.d.category, metrics: x.c.metrics },
      infos.filter((y) => y !== x).map((y) => ({ treeId: y.c.treeId, label: y.c.name, category: y.d.category, metrics: y.c.metrics })),
    );
    x.d.pros = pros;
    x.d.cons = cons;
  }
  const sel: GroupSelection = {
    groupId: groupId(first), color: first.color, level: first.level, proposals: drafts,
    shortfall: drafts.length < MIN_PROPOSALS_PER_COLOR_LEVEL, classified, generic, similar,
  };
  if (first.firstMove !== undefined) sel.firstMove = first.firstMove;
  return sel;
}

/** Raggruppa le chiavi per (colore, livello, prima mossa) e sceglie le proposte di ogni gruppo, in ordine di gruppo. */
export function selectProposals(candidates: readonly KeyCandidate[]): GroupSelection[] {
  const groups = new Map<string, KeyCandidate[]>();
  for (const c of candidates) {
    const g = groups.get(groupId(c)) ?? [];
    g.push(c);
    groups.set(groupId(c), g);
  }
  return [...groups.keys()].sort(cmpText).map((k) => selectGroup(groups.get(k)!));
}

// ---- Pro e contro --------------------------------------------------------------------------------

export interface ProposalInfo {
  treeId: string;
  label: string;
  category: ProposalCategory;
  metrics: TreeMetricsResult;
}

/** Un pro o un contro: la frase, e i numeri da cui deriva (mai un giudizio senza dato). */
export interface ProCon {
  type: 'pro' | 'con';
  metric: MetricName;
  /** Frase semplice con i due numeri del confronto (il coach-writer può riscriverla con gli stessi fatti). */
  text: string;
  value: number;
  other: { treeId: string; label: string; value: number };
  /** Riferimenti ai valori delle due metriche e dati da cui derivano quelli della proposta. */
  evidence: Evidence[];
}

const pct = (x: number): string => `${Math.round(x * 1000) / 10}`.replace('.', ',');
const cp = (x: number): string => `${Math.round(x) > 0 ? '+' : ''}${Math.round(x)}`;

interface MetricDef {
  metric: MetricName;
  /** Più alto è meglio? (per il carico di teoria no). */
  higherBetter: boolean;
  text: (mine: number, other: number, otherLabel: string) => string;
}
const METRIC_DEFS: MetricDef[] = [
  { metric: 'solidity', higherBetter: true,
    text: (a, b, o) => `Valutazione alla mossa chiave rispetto alla posizione iniziale: ${cp(a)} cp, contro ${cp(b)} cp di ${o}` },
  { metric: 'popularity', higherBetter: true,
    text: (a, b, o) => `I giocatori della fascia scelgono le tue mosse di partenza con frequenza ${pct(a)}%, contro ${pct(b)}% di ${o}` },
  { metric: 'theoryLoad', higherBetter: false,
    text: (a, b, o) => `${a} posizioni da imparare, contro ${b} di ${o}` },
  { metric: 'coverage5', higherBetter: true,
    text: (a, b, o) => `Dopo ${COVERAGE_AT_MOVE} tue mosse il repertorio copre il ${pct(a)}% delle partite della fascia, contro il ${pct(b)}% di ${o}` },
  { metric: 'S', higherBetter: true,
    text: (a, b, o) => `Le prime ${SYSTEM_INDEX_PLIES_MY_MOVES} mosse sono le stesse nel ${pct(a)}% delle linee, contro il ${pct(b)}% di ${o}` },
  { metric: 'T', higherBetter: true,
    text: (a, b, o) => `Probabilità di incontrare una mossa che perde almeno ${ERROR_MIN_ADVANTAGE_CP} cp: ${pct(a)}%, contro ${pct(b)}% di ${o}` },
];

/**
 * Pro e contro di una proposta rispetto alle altre dello stesso gruppo: solo le differenze di almeno `PROS_CONS_MIN_DIFF`
 * (una soglia per metrica). Se una delle due metriche non è disponibile non si dice nulla. Ordine: per altra proposta, poi
 * nell'ordine di `METRIC_DEFS`.
 */
export function prosCons(proposta: ProposalInfo, others: readonly ProposalInfo[]): { pros: ProCon[]; cons: ProCon[] } {
  const pros: ProCon[] = [];
  const cons: ProCon[] = [];
  for (const o of [...others].sort((a, b) => cmpText(a.treeId, b.treeId))) {
    for (const def of METRIC_DEFS) {
      const mine = proposta.metrics[def.metric];
      const theirs = o.metrics[def.metric];
      if (!mine.available || !theirs.available || !differenzaConta(def.metric, mine.value, theirs.value)) continue;
      const better = def.higherBetter ? mine.value > theirs.value : mine.value < theirs.value;
      const pc: ProCon = {
        type: better ? 'pro' : 'con',
        metric: def.metric,
        text: def.text(mine.value, theirs.value, o.label),
        value: mine.value,
        other: { treeId: o.treeId, label: o.label, value: theirs.value },
        evidence: [
          { kind: 'metrica', treeId: proposta.treeId, metric: def.metric, value: mine.value },
          { kind: 'metrica', treeId: o.treeId, metric: def.metric, value: theirs.value },
          ...mine.evidence,
          ...theirs.evidence,
        ],
      };
      (better ? pros : cons).push(pc);
    }
  }
  return { pros, cons };
}

// ---- Trappole ------------------------------------------------------------------------------------

export interface TrapEntry {
  pos: string;
  uci: string;
  freq: number;
  reach: number;
  why: Why[];
  node: number;
}

/**
 * Trappole (DESIGN, livelli bassi): mosse dell'avversario incluse come "tattica" o "trappola", per `reach` decrescente
 * (parità: posizione, poi mossa). `reach` = reach del nodo × frequenza, entrambi nei dati dell'albero.
 */
export function trapList(nodes: readonly TreeNode[], limit?: number): TrapEntry[] {
  const idx = new Map<TreeNode, number>();
  nodes.forEach((n, i) => idx.set(n, i));
  const out: TrapEntry[] = [];
  for (const nd of nodes) {
    const here = opponentMovesWhy([nd], ['tattica', 'trappola']);
    for (const m of here) out.push({ pos: m.pos, uci: m.uci, freq: m.freq, reach: m.reach, why: m.why, node: idx.get(nd)! });
  }
  out.sort((a, b) => desc(a.reach, b.reach) || cmpText(a.pos, b.pos) || cmpText(a.uci, b.uci));
  return limit === undefined ? out : out.slice(0, Math.max(0, limit));
}
