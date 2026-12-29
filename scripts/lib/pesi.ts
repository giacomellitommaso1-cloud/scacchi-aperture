// V2-019: frequenza delle mosse dell'avversario su tutte le partite della posizione, scritta negli alberi unici accanto a
// `freq` (che resta quella della fascia `da`). Stessa somma di `statisticheDi(record, 'tutti')`, dai dati pubblicati in `pos/`:
// le mosse sorelle hanno così lo stesso denominatore. Logica pura, usata da `data:pesi` e da V5.
import type { AlberoUnito, NodoUnito, PositionRecord } from '../../src/core/model';
import { statisticheDi } from '../../src/core/statistiche-fasce';

/** `undefined` = la posizione pubblicata non ha partite con questa mossa: nessun numero (Regola n.1). */
export function frequenzaTutti(record: Pick<PositionRecord, 'stats'> | undefined, uci: string): number | undefined {
  const s = statisticheDi(record, 'tutti');
  const m = s?.moves.find((x) => x.uci === uci);
  return s && s.games > 0 && m ? m.games / s.games : undefined;
}

/** L'albero con `freqTutti` rifatto su ogni mossa dell'avversario (`opp` ed `excluded`). Non tocca nient'altro. */
export function conFrequenzeTutti(albero: AlberoUnito, posizioni: ReadonlyMap<string, Pick<PositionRecord, 'stats'>>): AlberoUnito {
  const mosse = <M extends { uci: string; freqTutti?: number }>(key: string, elenco: readonly M[]): M[] => elenco.map((m) => {
    const { freqTutti: _vecchia, ...resto } = m;
    const f = frequenzaTutti(posizioni.get(key), m.uci);
    return (f === undefined ? resto : { ...resto, freqTutti: f }) as M;
  });
  return {
    ...albero,
    nodes: albero.nodes.map((n): NodoUnito => ({
      ...n,
      ...(n.opp ? { opp: mosse(n.key, n.opp) } : {}),
      ...(n.excluded ? { excluded: mosse(n.key, n.excluded) } : {}),
    })),
  };
}
