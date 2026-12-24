// Confutazione di un mio errore (SPEC 3.10): prima quella precalcolata (`conf/`), altrimenti il motore nel browser.
// Regola n.1: nessun testo proprio; la spiegazione viene da `core/explain` ed esiste solo se i fatti sono verificati.
import { applicaUci, positionKey } from '../core/chess';
import { ANALISI_NON_DISPONIBILE, spiegaConfutazione } from '../core/explain';
import type { Lexicon } from '../core/explain';
import type { Evaluation, Explanation, Level } from '../core/model/types';
import { LIVE_ENGINE, MAX_PV_PLIES, MIN_EVAL_DEPTH } from '../core/params';
import { lineScore, usableEval } from '../core/repertoire';
import type { Dati } from '../data';
import type { Motore } from '../engine';

export const SPIEGAZIONE_NON_DISPONIBILE = 'Spiegazione non disponibile';

export type Confutazione =
  | { stato: 'in-arrivo' }
  | {
    stato: 'pronta';
    /** Mosse UCI dalla posizione dopo la mia mossa sbagliata (la prima è la risposta dell'avversario). */
    linea: string[];
    fenDopo: string;
    /** `null` = mostrare solo la linea con `SPIEGAZIONE_NON_DISPONIBILE`. */
    spiegazione: Explanation | null;
  }
  | { stato: 'non-disponibile'; testo: typeof ANALISI_NON_DISPONIBILE };

export interface RichiestaConfutazione {
  /** FEN della posizione in cui ho sbagliato. */
  fen: string;
  /** La mia mossa sbagliata (UCI standard, legale). */
  uci: string;
  level: Level;
  /** La mossa del repertorio nella stessa posizione (UCI): la spiegazione dice che cosa fa invece. */
  giusta?: string;
  dati: Pick<Dati, 'posizione' | 'confutazioni'>;
  motore: Pick<Motore, 'analizza'> | null;
  lessico: Lexicon;
  /** Vero se nel frattempo l'utente è andato avanti: il motore non si avvia. */
  superata?: () => boolean;
}

async function prova<T>(f: () => Promise<T>): Promise<T | null> {
  try {
    return await f();
  } catch {
    return null; // dati non scaricati o illeggibili: si prova con il motore
  }
}

/** Non lancia mai: ciò che non si può calcolare è "non disponibile". */
export async function calcolaConfutazione(r: RichiestaConfutazione): Promise<Confutazione> {
  const niente: Confutazione = { stato: 'non-disponibile', testo: ANALISI_NON_DISPONIBILE };
  try {
    const p = positionKey(r.fen);
    const fenDopo = applicaUci(r.fen, r.uci);
    const q = positionKey(fenDopo);
    const [insieme, record] = await Promise.all([prova(() => r.dati.confutazioni(p)), prova(() => r.dati.posizione(p))]);

    // Prima la confutazione preparata (`conf/`), poi l'analisi già salvata della posizione dopo l'errore, infine il motore.
    const salvata = (x: Evaluation | undefined): x is Evaluation => usableEval(x, MIN_EVAL_DEPTH) && x.pvs[0]!.moves.length > 0;
    let valutazione: Evaluation | undefined = insieme?.byMove[r.uci];
    if (!salvata(valutazione)) valutazione = (await prova(() => r.dati.posizione(q)))?.eval;
    const precalcolata = salvata(valutazione);
    if (!precalcolata) {
      if (!r.motore || r.superata?.()) return niente;
      const esito = await r.motore.analizza(fenDopo);
      // Sotto la profondità minima del motore nel browser non si mostra nulla (SPEC 3.10.2).
      if (esito.tipo !== 'ok' || !usableEval(esito.evaluation, LIVE_ENGINE.minDepth)) return niente;
      valutazione = esito.evaluation;
    }
    if (!valutazione || lineScore(valutazione.pvs[0]) === undefined || valutazione.pvs[0]!.moves.length === 0) return niente;
    const linea = valutazione.pvs[0]!.moves.slice(0, precalcolata ? MAX_PV_PLIES : LIVE_ENGINE.liveMaxPlies);
    linea.reduce((f, m) => applicaUci(f, m), fenDopo); // una linea illegale non si mostra

    const esito = spiegaConfutazione({
      p, uci: r.uci, level: r.level, valutazioneQ: valutazione, dalVivo: !precalcolata,
      ...(r.giusta !== undefined ? { giusta: r.giusta } : {}), ...(record ? { recordP: record } : {}),
    }, r.lessico);
    return { stato: 'pronta', linea, fenDopo, spiegazione: esito.ok ? esito.spiegazione : null };
  } catch {
    return niente;
  }
}
