// Stockfish per le analisi che mancano a un file proprio (confutazioni, mosse di Esplora): un solo processo, nodi fissi
// (stessi risultati), stessa regola di profondità e di raddoppio della pipeline. Nessuna richiesta di rete.
import { PIPELINE_ENGINE } from '../../src/core/params';
import { PoolStockfish } from './stockfish';
import { scriviFileValutazioni, stadioStockfish } from './valutazioni';
import type { MotorePool, Valutazioni, VoceInsieme } from './valutazioni';

/** Calcola le voci mancanti (una linea, `refutationNodes`) e le salva in `percorso` man mano. Ctrl+C salva ed esce. */
export async function calcolaMancanti(v: Valutazioni, percorso: string, voci: readonly VoceInsieme[], max?: number): Promise<void> {
  const pool = new PoolStockfish({ dimensione: 1 });
  const motore: MotorePool = {
    analizza: async (fen, o) => {
      const r = await pool.analizza(fen, o);
      return { evaluation: r.evaluation, sufficiente: r.sufficiente };
    },
  };
  let fermo = false;
  for (const s of ['SIGINT', 'SIGTERM'] as const) process.once(s, () => { fermo = true; });
  try {
    const e = await stadioStockfish({
      v, voci, motore, concorrenza: 1, nodiNormali: PIPELINE_ENGINE.nodes, nodiConfutazione: PIPELINE_ENGINE.refutationNodes,
      raddoppi: PIPELINE_ENGINE.maxDoublings, salva: () => { scriviFileValutazioni(percorso, v); console.log(`  [salvate ${v.evals.size}]`); },
      fermo: () => fermo, ogniN: 50, ogniMs: 120_000, log: console.log, ...(max !== undefined ? { max } : {}),
    });
    console.log(`Stockfish: ${JSON.stringify(e)}`);
  } finally {
    await pool.chiudi();
  }
}
