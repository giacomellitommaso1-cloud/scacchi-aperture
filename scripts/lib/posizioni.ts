// Le posizioni di Esplora (V1-025): statistiche di tutti i livelli per le linee con nome (C1), un passo fuori (C3) e la
// valutazione della posizione che segue ogni mossa mostrata. Nessuna richiesta: checkpoint, cache e analisi già fatte.
import { applicaUci, positionKey } from '../../src/core/chess';
import type { Evaluation, Level, LevelStats, Opening, PositionRecord, SourceRef } from '../../src/core/model';
import { INITIAL_FEN } from '../../src/core/repertoire';
import { LIVELLI, applicaMadre, costruisciConteggio, leggiGrezze } from './conteggio';
import type { Grezze, PerLivello } from './conteggio';
import { costruisciGrafoC1, espandi } from './frequenze';
import { calcolaC3 } from './grafo';
import type { ClientHttp } from './http';

/** Una mossa «mostrata» che deve avere la sua valutazione: giocata almeno nel 5% dei casi a un livello. */
export const QUOTA_MOSSA_MOSTRATA = 0.05;
/** Semimosse della linea salvata per una posizione che serve solo alla valutazione di una mossa. */
export const SEMIMOSSE_FIGLIO = 8;

export interface StatisticheC1 {
  perLivello: Map<Level, Map<string, LevelStats>>;
  fonti: SourceRef[];
  /** Chiavi delle linee con nome (C1) e a un passo da esse (C3). */
  c1: string[];
  c3: string[];
}

/** Statistiche di C1 per ogni livello che ha la posizione iniziale, con la stessa selezione di `data:conteggio`. */
export async function statisticheC1(aperture: readonly Opening[], client: ClientHttp): Promise<StatisticheC1> {
  const grafo = costruisciGrafoC1(aperture.map((o) => o.uci), INITIAL_FEN);
  const grezze: PerLivello<Grezze> = {};
  for (const l of LIVELLI) {
    const g = await leggiGrezze(grafo, l, client);
    if (g.dati.get(grafo.radice)?.games) grezze[l] = g;
  }
  const mappe: PerLivello<ReadonlyMap<string, LevelStats>> = {};
  for (const l of LIVELLI) if (grezze[l]) mappe[l] = grezze[l]!.dati;
  const madre = applicaMadre(grafo, mappe);
  const perLivello = new Map<Level, Map<string, LevelStats>>();
  const fonti: SourceRef[] = [];
  for (const l of LIVELLI) {
    if (!grezze[l]) continue;
    const c = costruisciConteggio(grafo, grezze[l]!, madre.tenute[l]!, madre.scartate[l]!.length);
    perLivello.set(l, new Map(Object.entries(c.file.entries).map(([k, v]) => [k, espandi(v, c.file.src)])));
    fonti.push(c.fonte);
  }
  return { perLivello, fonti, c1: [...grafo.nodi.keys()].sort(), c3: [...calcolaC3(grafo, madre.tenute).keys()].sort() };
}

/** Le posizioni che seguono le mosse mostrate di un record, escluse quelle già coperte da una linea della posizione. */
export function figliMostrati(r: PositionRecord): string[] {
  const out = new Set<string>();
  for (const s of Object.values(r.stats ?? {})) {
    for (const m of s.moves) {
      if (s.games <= 0 || m.games < s.games * QUOTA_MOSSA_MOSTRATA) continue;
      out.add(positionKey(applicaUci(`${r.key} 0 1`, m.uci)));
    }
  }
  return [...out].sort();
}

/** La forma ridotta per una posizione che serve solo alla valutazione: una linea breve. */
export function ridotta(e: Evaluation): Evaluation {
  const pv = e.pvs[0]!;
  return { src: e.src, depth: e.depth, multipv: 1, pvs: [{ ...pv, moves: pv.moves.slice(0, SEMIMOSSE_FIGLIO) }] };
}
