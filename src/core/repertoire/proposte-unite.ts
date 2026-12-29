// Metriche e proposte degli alberi uniti (SPEC_UNICA 2 e 5). Funzioni pure: le usano `data:repertori` e il controllo V5.
// Regola n.1: solo conti sui dati ricevuti; nessun testo e nessuna apertura scritta a mano.
import { applicaUci, positionKey } from '../chess';
import { ELIGIBILITY, PROPOSALS_MAX_SHARED_MOVES, PROS_CONS_MIN_DIFF } from '../params';
import type {
  AlberoUnito, Color, ConfrontoProposta, GruppoProposte, IndiceRepertori, Level, LevelStats, MetricheUnite, PropostaUnita, VoceIndiceRepertorio,
} from '../model/types';
import { popularity } from './metrics';
import type { KeyStep } from './metrics';
import { atLeast, atMost } from './num';
import { myMovesOf, sharedMoveShare } from './proposals';
import type { MyMove } from './proposals';
import { INITIAL_FEN } from './tree';

/** Fasce minime di un albero per essere proposto (SPEC_UNICA 2). */
export const PROPOSTE_MIN_FASCE = 4;

const FASCE: readonly Level[] = [1, 2, 3, 4, 5];
const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** Posizioni toccate dalla linea, senza quella iniziale: l'ultima è la posizione della chiave. */
export function posizioniDellaLinea(keyLine: readonly string[]): string[] {
  let fen = INITIAL_FEN;
  return keyLine.map((uci) => positionKey((fen = applicaUci(fen, uci))));
}

/**
 * Popolarità sulla somma delle partite delle fasce: prodotto, lungo la linea della chiave, della quota di ogni mia mossa sulle
 * partite di tutte le fasce che hanno la posizione. `undefined` se una mia posizione non ha partite in nessuna fascia.
 */
export function popolaritaSommata(
  color: Color, keyLine: readonly string[], statistiche: (key: string, level: Level) => LevelStats | undefined,
): number | undefined {
  const passi: KeyStep[] = [];
  let fen = INITIAL_FEN;
  for (const uci of keyLine) {
    const pos = positionKey(fen);
    const mine = fen.split(' ')[1] === color;
    let games = 0, gamesPosition = 0;
    for (const l of FASCE) {
      const s = statistiche(pos, l);
      if (!s) continue;
      gamesPosition += s.games;
      games += s.moves.find((m) => m.uci === uci)?.games ?? 0;
    }
    passi.push({ pos, uci, mine, ...(gamesPosition > 0 ? { games, gamesPosition } : {}) });
    fen = applicaUci(fen, uci);
  }
  const r = popularity(passi);
  return r.available ? r.value : undefined;
}

/** Ciò che serve di un albero per indice e proposte. */
export interface VoceUnita {
  id: string;
  src: string;
  color: Color;
  key: string;
  nameIt?: string;
  label?: string;
  firstMove?: string;
  bands: Level[];
  metrics: MetricheUnite;
  keyLine: readonly string[];
  myMoves: readonly MyMove[];
}

export function voceUnita(t: AlberoUnito, src: string, keyLine: readonly string[], nameIt?: string): VoceUnita {
  return {
    id: t.id, src, color: t.color, key: t.key!, bands: t.bands, metrics: t.metrics, keyLine, myMoves: myMovesOf(t.nodes),
    ...(nameIt !== undefined ? { nameIt } : {}), ...(t.label !== undefined ? { label: t.label } : {}),
    ...(t.firstMove !== undefined ? { firstMove: t.firstMove } : {}),
  };
}

export function gruppoProposte(v: Pick<VoceUnita, 'color' | 'keyLine'>): GruppoProposte | undefined {
  if (v.color === 'w') return 'bianco';
  return v.keyLine[0] === 'e2e4' ? 'e4' : v.keyLine[0] === 'd2d4' ? 'd4' : undefined;
}

/** Generica: un'altra apertura pubblicata dello stesso colore passa dalla posizione della sua chiave. */
export function generica(v: VoceUnita, tutte: readonly VoceUnita[]): boolean {
  const mia = posizioniDellaLinea(v.keyLine).at(-1)!;
  return tutte.some((o) => o.id !== v.id && o.color === v.color && posizioniDellaLinea(o.keyLine).includes(mia));
}

const simili = (a: VoceUnita, b: VoceUnita): boolean => {
  const q = sharedMoveShare(a.myMoves, b.myMoves);
  return q !== undefined && !atMost(q, PROPOSALS_MAX_SHARED_MOVES);
};
const piuGiocata = (a: VoceUnita, b: VoceUnita): number => b.metrics.popularity - a.metrics.popularity || cmp(a.id, b.id);
const piuCorta = (a: VoceUnita, b: VoceUnita): number => a.metrics.positions[2]! - b.metrics.positions[2]! || piuGiocata(a, b);

/** Le proposte di un gruppo, in ordine: la più giocata, la più giocata non simile, la più corta fino al giro 3 non simile. */
export function scegliGruppo(gruppo: GruppoProposte, tutte: readonly VoceUnita[]): VoceUnita[] {
  const candidate = tutte.filter((v) => gruppoProposte(v) === gruppo && v.bands.length >= PROPOSTE_MIN_FASCE
    && atLeast(v.metrics.solidityCp, ELIGIBILITY.minSolidityCp) && !generica(v, tutte));
  const scelte: VoceUnita[] = [];
  const libere = (): VoceUnita[] => candidate.filter((v) => !scelte.some((s) => s.id === v.id || simili(s, v)));
  const prima = libere().sort(piuGiocata)[0];
  if (!prima) return scelte;
  scelte.push(prima);
  const seconda = libere().filter((v) => gruppo !== 'bianco' || v.keyLine[0] !== prima.keyLine[0]).sort(piuGiocata)[0];
  if (seconda) scelte.push(seconda);
  const terza = libere().sort(piuCorta)[0];
  if (terza) scelte.push(terza);
  return scelte;
}

const MISURE = [
  { metric: 'solidity', piuAlto: true, soglia: PROS_CONS_MIN_DIFF.solidity, valore: (v: VoceUnita) => v.metrics.solidityCp },
  { metric: 'popularity', piuAlto: true, soglia: PROS_CONS_MIN_DIFF.popularity, valore: (v: VoceUnita) => v.metrics.popularity },
  // Posizioni in tutto: meno è meglio.
  { metric: 'positions', piuAlto: false, soglia: PROS_CONS_MIN_DIFF.theoryLoad, valore: (v: VoceUnita) => v.metrics.positions[4]! },
] as const;

function confronti(mia: VoceUnita, altre: readonly VoceUnita[]): { pros: ConfrontoProposta[]; cons: ConfrontoProposta[] } {
  const pros: ConfrontoProposta[] = [], cons: ConfrontoProposta[] = [];
  for (const o of [...altre].sort((a, b) => cmp(a.id, b.id))) {
    for (const m of MISURE) {
      const value = m.valore(mia), other = m.valore(o);
      if (!atLeast(Math.abs(value - other), m.soglia)) continue;
      (value > other === m.piuAlto ? pros : cons).push({ metric: m.metric, value, other: { treeId: o.id, value: other } });
    }
  }
  return { pros, cons };
}

/** `rep/index`: alberi in ordine di id, proposte per gruppo e posto. */
export function costruisciIndice(voci: readonly VoceUnita[], formatVersion: number): IndiceRepertori {
  const ordinate = [...voci].sort((a, b) => cmp(a.id, b.id));
  const trees = ordinate.map((v): VoceIndiceRepertorio => ({
    id: v.id, src: v.src, color: v.color, key: v.key, bands: v.bands, metrics: v.metrics,
    listed: !(v.color === 'w' && generica(v, ordinate)),
    ...(v.nameIt !== undefined ? { nameIt: v.nameIt } : {}), ...(v.label !== undefined ? { label: v.label } : {}),
    ...(v.firstMove !== undefined ? { firstMove: v.firstMove } : {}),
  }));
  const proposals = (['bianco', 'e4', 'd4'] as const).flatMap((g) => {
    const scelte = scegliGruppo(g, ordinate);
    return scelte.map((v, i): PropostaUnita => ({ id: `prop:${v.id}`, treeId: v.id, group: g, order: i + 1, ...confronti(v, scelte.filter((x) => x !== v)) }));
  });
  return { formatVersion, trees, proposals };
}
