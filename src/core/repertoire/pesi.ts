// V2-019: quanto pesa ogni risposta dell'avversario. Negli alberi unici `freq` è quella della fascia `da`, quindi tra mosse
// sorelle può avere denominatori diversi: si usa `freqTutti` (tutte le partite delle fasce presenti nella posizione).
import { statisticheDi } from '../statistiche-fasce';
import type { NodoUnito, PositionRecord } from '../model/types';

export interface MossaPesata { uci: string; freq: number; freqTutti?: number }

/**
 * Il peso di una mossa tra le `sorelle`: `freqTutti` se l'hanno tutte, altrimenti `freq` per tutte (mai i due tipi insieme).
 * `undefined` = la mossa non è tra le sorelle.
 */
export function pesiRisposte(sorelle: readonly MossaPesata[] | undefined): (uci: string) => number | undefined {
  const tutte = !!sorelle?.every((m) => m.freqTutti !== undefined);
  const pesi = new Map(sorelle?.map((m) => [m.uci, tutte ? m.freqTutti! : m.freq]));
  return (uci) => pesi.get(uci);
}

/**
 * Il nodo con `freqTutti` rifatta dalle statistiche della sua posizione (stessa somma di `data:pesi`): serve agli alberi
 * ricalcolati. Senza statistiche il nodo resta com'è; una mossa senza partite resta senza numero (Regola n.1).
 */
export function conFreqTutti(nodo: NodoUnito, record: Pick<PositionRecord, 'stats'> | null | undefined): NodoUnito {
  const somma = statisticheDi(record, 'tutti');
  if (!somma || somma.games <= 0) return nodo;
  const rifai = <M extends MossaPesata>(mosse: readonly M[]): M[] => mosse.map((m) => {
    const { freqTutti: _vecchia, ...resto } = m;
    const games = somma.moves.find((x) => x.uci === m.uci)?.games;
    return (games === undefined ? resto : { ...resto, freqTutti: games / somma.games }) as M;
  });
  return { ...nodo, ...(nodo.opp ? { opp: rifai(nodo.opp) } : {}), ...(nodo.excluded ? { excluded: rifai(nodo.excluded) } : {}) };
}
