// Idoneità, classificazione, scelta delle proposte, pro e contro, trappole (SPEC 3.6.4).
// Funzioni pure e deterministiche: nessuna parità è lasciata all'ordine di arrivo (si usa sempre un confronto di testi).
// Regola n.1: ogni pro e contro cita i numeri da cui deriva; se una metrica non c'è non si dice nulla su di essa.
import type { Color, Level, ProposalCategory, TreeNode } from '../model/types';
import { COVERAGE_AT_MOVE, ELIGIBILITY, ERROR_MIN_ADVANTAGE_CP, MIN_GAMES_POSITION, MIN_PROPOSALS_PER_COLOR_LEVEL, PROS_CONS_MIN_SHARE_DIFF, SYSTEM_INDEX_MIN, SYSTEM_INDEX_PLIES_MY_MOVES } from '../params';
import { atLeast } from './num';
import { opponentMovesWhy, scalePoints, valueOf } from './metrics';
import type { Evidence, MetricName, TreeMetricsResult } from './metrics';
import type { Why } from './opponent';

export const NO_SYSTEM_MESSAGE = 'nessun sistema adatto trovato nei dati';
export const NO_CLASSIC_MESSAGE = 'nessuna classica e tattica adatta trovata nei dati';

/** Una chiave candidata (con il suo albero già costruito e le metriche). */
export interface KeyCandidate {
  treeId: string;
  /** Nome della chiave (es. `London System`): serve anche come ultima parità. */
  name: string;
  color: Color;
  level: Level;
  /** Prima mossa del Bianco (solo per il Nero). */
  firstMove?: string;
  metrics: TreeMetricsResult;
  /** Partite nella posizione della chiave al livello scelto; assenti se non nei dati. */
  keyGames?: number;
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
}

/** Scelta del sistema: carico di teoria minimo; parità: popolarità maggiore, poi nome. */
const bySystem = (a: ClassifiedKey, b: ClassifiedKey): number =>
  asc(valueOf(a.metrics.theoryLoad), valueOf(b.metrics.theoryLoad)) || desc(valueOf(a.metrics.popularity), valueOf(b.metrics.popularity)) || last(a, b);
/** Scelta della classica e tattica: popolarità maggiore; parità: solidità, poi nome. */
const byClassic = (a: ClassifiedKey, b: ClassifiedKey): number =>
  desc(valueOf(a.metrics.popularity), valueOf(b.metrics.popularity)) || desc(valueOf(a.metrics.solidity), valueOf(b.metrics.solidity)) || last(a, b);
/** Riempitivo quando un tipo manca: la migliore chiave idonea rimasta, con lo stesso ordine della classica e tattica. */
const byFiller = byClassic;

/** Scelta delle proposte di un gruppo (SPEC 3.6.4, "Scelta"). */
export function selectGroup(candidates: readonly KeyCandidate[]): GroupSelection {
  if (candidates.length === 0) throw new Error('selectGroup: gruppo vuoto');
  const first = candidates[0]!;
  // Ordine di ingresso irrilevante: tutto si ricava da una lista ordinata per nome e identificativo.
  const classified = classifyGroup([...candidates].sort(last));
  const idOf = (c: ClassifiedKey): string => `prop:${c.treeId}`;
  const sys = classified.filter((c) => c.cls === 'sistema').sort(bySystem)[0];
  const cla = classified.filter((c) => c.cls === 'classica-tattica').sort(byClassic)[0];
  const chosen = new Set<string>();
  const pick = (c: ClassifiedKey, category: ProposalCategory): ProposalOfKind => {
    chosen.add(c.treeId);
    return { id: idOf(c), treeId: c.treeId, category, keyClass: category, name: c.name, pros: [], cons: [] };
  };
  const slots: { category: ProposalCategory; key: ClassifiedKey | undefined }[] = [
    { category: 'sistema', key: sys },
    { category: 'classica-tattica', key: cla },
  ];
  const drafts: ProposalDraft[] = [];
  for (const s of slots) if (s.key) drafts.push(pick(s.key, s.category));
  for (const s of slots) {
    if (s.key) continue;
    const filler = classified.filter((c) => c.eligibility.eligible && !chosen.has(c.treeId)).sort(byFiller)[0];
    if (!filler) continue;
    chosen.add(filler.treeId);
    drafts.push({
      id: idOf(filler), treeId: filler.treeId, category: s.category, name: filler.name, pros: [], cons: [],
      fallback: { message: s.category === 'sistema' ? NO_SYSTEM_MESSAGE : NO_CLASSIC_MESSAGE, keyClass: filler.cls },
    });
  }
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
    shortfall: drafts.length < MIN_PROPOSALS_PER_COLOR_LEVEL, classified,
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
  /** Punti di scala (1-5) dei due valori, per le metriche con scala. */
  points?: { mine: number; other: number };
  /** Riferimenti ai valori delle due metriche e dati da cui derivano quelli della proposta. */
  evidence: Evidence[];
}

const pct = (x: number): string => `${Math.round(x * 1000) / 10}`.replace('.', ',');
const cp = (x: number): string => `${Math.round(x) > 0 ? '+' : ''}${Math.round(x)}`;

interface MetricDef {
  metric: MetricName;
  scale?: 'solidity' | 'popularity' | 'theoryLoad';
  /** Più alto è meglio? (per il carico di teoria no). */
  higherBetter: boolean;
  text: (mine: number, other: number, otherLabel: string) => string;
}
const METRIC_DEFS: MetricDef[] = [
  { metric: 'solidity', scale: 'solidity', higherBetter: true,
    text: (a, b, o) => `Valutazione alla mossa chiave rispetto alla posizione iniziale: ${cp(a)} cp, contro ${cp(b)} cp di ${o}` },
  { metric: 'popularity', scale: 'popularity', higherBetter: true,
    text: (a, b, o) => `Le tue mosse della linea di partenza sono giocate dal ${pct(a)}% delle partite della fascia, contro il ${pct(b)}% di ${o}` },
  { metric: 'theoryLoad', scale: 'theoryLoad', higherBetter: false,
    text: (a, b, o) => `${a} posizioni da imparare, contro ${b} di ${o}` },
  { metric: 'coverage5', higherBetter: true,
    text: (a, b, o) => `Dopo ${COVERAGE_AT_MOVE} tue mosse il repertorio copre il ${pct(a)}% delle partite della fascia, contro il ${pct(b)}% di ${o}` },
  { metric: 'S', higherBetter: true,
    text: (a, b, o) => `Le prime ${SYSTEM_INDEX_PLIES_MY_MOVES} mosse sono le stesse nel ${pct(a)}% delle linee, contro il ${pct(b)}% di ${o}` },
  { metric: 'T', higherBetter: true,
    text: (a, b, o) => `Probabilità di incontrare una mossa che perde almeno ${ERROR_MIN_ADVANTAGE_CP} cp: ${pct(a)}%, contro ${pct(b)}% di ${o}` },
];

/**
 * Pro e contro di una proposta rispetto alle altre dello stesso gruppo. Per le metriche con scala conta la differenza
 * di almeno un punto di scala; per copertura, S e T una differenza di almeno `PROS_CONS_MIN_SHARE_DIFF`.
 * Se una delle due metriche non è disponibile non si dice nulla. Ordine: per altra proposta, poi nell'ordine di `METRIC_DEFS`.
 */
export function prosCons(proposta: ProposalInfo, others: readonly ProposalInfo[]): { pros: ProCon[]; cons: ProCon[] } {
  const pros: ProCon[] = [];
  const cons: ProCon[] = [];
  for (const o of [...others].sort((a, b) => cmpText(a.treeId, b.treeId))) {
    for (const def of METRIC_DEFS) {
      const mine = proposta.metrics[def.metric];
      const theirs = o.metrics[def.metric];
      if (!mine.available || !theirs.available) continue;
      let better: boolean | undefined;
      let points: ProCon['points'];
      if (def.scale) {
        const pm = scalePoints(def.scale, mine.value)!;
        const po = scalePoints(def.scale, theirs.value)!;
        if (pm === po) continue;
        better = pm > po;
        points = { mine: pm, other: po };
      } else {
        const diff = mine.value - theirs.value;
        if (!atLeast(Math.abs(diff), PROS_CONS_MIN_SHARE_DIFF)) continue;
        better = diff > 0;
      }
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
      if (points) pc.points = points;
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
