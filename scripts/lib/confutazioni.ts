// Confutazioni precalcolate (V1-076, SPEC 3.10.1): quali mosse servono, quali analisi entrano in `conf/` e quanta parte delle
// partite coprono. Funzioni pure: niente file, niente rete. Regola n.1: tutto viene dagli alberi e dalle statistiche pubblicate
// e dalle analisi del motore; nessuna mossa scritta a mano.
import { applicaUci, positionKey } from '../../src/core/chess';
import { analisiDaP } from '../../src/core/explain/confutazione';
import type { Color, Evaluation, Level, PositionRecord, RepertoireTree } from '../../src/core/model';
import { MAX_PV_PLIES, MIN_EVAL_DEPTH, MIN_TOLERANCE_CP, TOLERANCE_CP, WRONG_MOVE_MIN_FREQ } from '../../src/core/params';
import { candidatesWithinTolerance, findLine, lineScore, povScore, sideToMove, usableEval } from '../../src/core/repertoire';

const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** Una mia posizione di un albero pubblicato, a un livello. */
export interface MiaScelta { p: string; level: Level; mia: string; colore: Color }

/** Tutte le mie scelte degli alberi, senza doppioni e in ordine stabile. */
export function mieScelte(alberi: readonly RepertoireTree[]): MiaScelta[] {
  const m = new Map<string, MiaScelta>();
  for (const t of alberi) {
    for (const n of t.nodes) {
      if (n.my) m.set(`${n.key}|${t.level}|${n.my.uci}`, { p: n.key, level: t.level, mia: n.my.uci, colore: t.color });
    }
  }
  return [...m].sort(([a], [b]) => ordina(a, b)).map(([, v]) => v);
}

/**
 * SPEC_UNICA 1.3: le stesse mie posizioni nelle altre fasce già pubblicate in `pos/`, anche se il loro albero non le ha.
 * Ordine stabile (posizione, fascia, mossa); le fasce che l'albero ha già non si ripetono.
 */
export function altreFasce(scelte: readonly MiaScelta[], record: ReadonlyMap<string, PositionRecord>): MiaScelta[] {
  const gia = new Set(scelte.map((s) => `${s.p}|${s.level}|${s.mia}`));
  const out = new Map<string, MiaScelta>();
  for (const s of scelte) {
    for (const l of Object.keys(record.get(s.p)?.stats ?? {})) {
      const level = Number(l) as Level;
      const id = `${s.p}|${level}|${s.mia}`;
      if (!gia.has(id)) out.set(id, { ...s, level });
    }
  }
  return [...out].sort(([a], [b]) => ordina(a, b)).map(([, v]) => v);
}

export interface Sbagliata { uci: string; partite: number; totale: number }

/** Le mosse diverse dalla mia che la fascia gioca in P, dalla più giocata; con la soglia: almeno 1% e 10 partite (SPEC 3.10.1). */
export function mosseDiverse(record: PositionRecord | undefined, s: MiaScelta): Sbagliata[] {
  const st = record?.stats?.[s.level];
  if (!st || st.games <= 0) return [];
  return st.moves.filter((m) => m.uci !== s.mia && m.games > 0)
    .map((m) => ({ uci: m.uci, partite: m.games, totale: st.games }))
    .sort((a, b) => b.partite - a.partite || ordina(a.uci, b.uci));
}
export const sopraSoglia = (w: Sbagliata): boolean => w.partite >= WRONG_MOVE_MIN_FREQ.games && w.partite * 100 >= WRONG_MOVE_MIN_FREQ.percent * w.totale;

/** La mossa dell'utente vale come alternativa (entro la tolleranza predefinita): l'allenamento non la tratta come errore. */
export function entroTolleranza(record: PositionRecord | undefined, colore: Color, uci: string): boolean {
  const e = record?.eval;
  return usableEval(e) && candidatesWithinTolerance(e, colore, TOLERANCE_CP.default).some((c) => c.uci === uci);
}

export const dopo = (p: string, uci: string): string => positionKey(applicaUci(`${p} 0 1`, uci));

/** Quanto perde `w` in P (centesimi, per chi muove), come in SPEC 3.10: la linea di `w` nell'analisi di P, altrimenti eval(P+w). */
export function perditaDi(p: string, w: string, evalP: Evaluation | undefined, evalQ: Evaluation): number | undefined {
  if (!usableEval(evalP, MIN_EVAL_DEPTH)) return undefined;
  const mover = sideToMove(p);
  const prima = lineScore(evalP.pvs[0]);
  const poi = lineScore(findLine(evalP, w) ?? evalQ.pvs[0]);
  return prima === undefined || poi === undefined ? undefined : povScore(prima, mover) - povScore(poi, mover);
}
/**
 * L'analisi della posizione dopo `w` da salvare e mostrare: la linea di `w` nell'analisi di P se c'è, altrimenti `evalQ`.
 * `null` = P giudica `w` ma la sua linea finisce lì: nessuna analisi sola può dare insieme giudizio e linea, la voce si scarta.
 */
export function analisiDopo(p: string, w: string, evalP: Evaluation | undefined, evalQ: Evaluation | undefined): Evaluation | null | undefined {
  const daP = analisiDaP(p, w, evalP);
  if (daP) return daP;
  return usableEval(evalP, MIN_EVAL_DEPTH) && findLine(evalP, w) ? null : evalQ;
}
export const perditaDaSalvare = (perdita: number | undefined): boolean => perdita !== undefined && perdita > MIN_TOLERANCE_CP;

/** La forma salvata in `conf/`: una sola linea, al più 12 semimosse. */
export function perConf(e: Evaluation): Evaluation {
  const pv = e.pvs[0]!;
  return {
    src: e.src, depth: e.depth, ...(e.nodes !== undefined ? { nodes: e.nodes } : {}), ...(e.knodes !== undefined ? { knodes: e.knodes } : {}),
    multipv: 1, pvs: [{ ...pv, moves: pv.moves.slice(0, MAX_PV_PLIES) }],
  };
}
