// Stockfish per le analisi che mancano a un file proprio (confutazioni, mosse di Esplora): pool di processi indipendenti
// (un thread, `ucinewgame` e nodi fissi per ogni posizione: stessi risultati con qualunque ordine), stessa regola di profondità e di raddoppio della pipeline. Nessuna richiesta di rete.
import { PIPELINE_ENGINE } from '../../src/core/params';
import { PoolStockfish } from './stockfish';
import { scriviFileValutazioni, stadioStockfish } from './valutazioni';
import type { MotorePool, Valutazioni, VoceInsieme } from './valutazioni';

/**
 * Calcola le voci mancanti (una linea, `refutationNodes`) e le salva in `percorso` man mano. Con un errore del motore o con Ctrl+C
 * il checkpoint resta salvato e la funzione lancia un errore: chi chiama non deve pubblicare dati parziali.
 */
export async function calcolaMancanti(v: Valutazioni, percorso: string, voci: readonly VoceInsieme[], max?: number, motoreDiProva?: MotorePool): Promise<void> {
  const pool = motoreDiProva ? undefined : new PoolStockfish({ dimensione: PIPELINE_ENGINE.pool });
  const motore: MotorePool = motoreDiProva ?? {
    analizza: async (fen, o) => {
      const r = await pool!.analizza(fen, o);
      return { evaluation: r.evaluation, sufficiente: r.sufficiente };
    },
  };
  let fermo = false;
  const ferma = (): void => { fermo = true; };
  const segnali = ['SIGINT', 'SIGTERM'] as const;
  for (const s of segnali) process.once(s, ferma);
  try {
    const e = await stadioStockfish({
      v, voci, motore, concorrenza: PIPELINE_ENGINE.pool, nodiNormali: PIPELINE_ENGINE.nodes, nodiConfutazione: PIPELINE_ENGINE.refutationNodes,
      raddoppi: PIPELINE_ENGINE.maxDoublings, salva: () => { scriviFileValutazioni(percorso, v); console.log(`  [salvate ${v.evals.size}]`); },
      fermo: () => fermo, ogniN: 50, ogniMs: 120_000, log: console.log, ...(max !== undefined ? { max } : {}),
    });
    console.log(`Stockfish: ${JSON.stringify(e)}`);
    if (fermo || e.interrotto || e.errori > 0 || e.fermatoDaErrore !== null) {
      scriviFileValutazioni(percorso, v);
      throw new Error(`Analisi incomplete (${fermo || e.interrotto ? 'interrotte' : `${e.errori} errori del motore`}): il checkpoint è salvato, non si pubblica niente. Rilancia.`);
    }
  } finally {
    for (const s of segnali) process.off(s, ferma);
    await pool?.chiudi();
  }
}
