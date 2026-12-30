// Confutazione di un mio errore (SPEC 3.10): prima quella precalcolata (`conf/`), altrimenti il motore nel browser.
// Regola n.1: nessun testo proprio; la spiegazione viene da `core/explain` ed esiste solo se i fatti sono verificati.
import { applicaUci, materiale, positionKey } from '../core/chess';
import { ANALISI_NON_DISPONIBILE, spiegaConfutazione } from '../core/explain';
import { analisiDaP, fattiConfutazione, type IngressoConfutazione } from '../core/explain/confutazione';
import type { Lexicon } from '../core/explain';
import type { Evaluation, Explanation, Level } from '../core/model/types';
import { ERROR_MIN_ADVANTAGE_CP, LIVE_ENGINE, MAX_PV_PLIES, MIN_EVAL_DEPTH, SOUND_LOSS_CP } from '../core/params';
import { lineScore, usableEval } from '../core/repertoire';
import { povScore, sideToMove } from '../core/repertoire/score';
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
    /** Vero se i fatti dicono che la mossa costa davvero (perdita oltre la soglia, materiale o matto). */
    grave: boolean;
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

/**
 * Vero se i fatti dicono che la mossa costa davvero: allora non si presenta come «c'è un'altra mossa».
 * Il materiale perso si conta dalla posizione prima della mia mossa: ciò che la mossa ha preso si sottrae.
 */
function mossaGrave(x: IngressoConfutazione, fenDopo: string): boolean {
  const { fatti } = fattiConfutazione(x);
  if (fatti.matto !== undefined || fatti.materiale !== undefined || fatti.confronto?.distacco === 'sensibile') return true;
  if ((fatti.perdita?.minCp ?? 0) > SOUND_LOSS_CP) return true;

  const prima = `${x.p} 0 1`;
  const mio = sideToMove(x.p);
  const netto = (fen: string): number => {
    const m = materiale(fen);
    return mio === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
  };
  const preso = netto(fenDopo) - netto(prima); // quanto ha guadagnato la mia mossa (presa o promozione)
  if (fatti.punizione && fatti.punizione.materiale.points > preso) return true;
  const migliore = x.valutazioneQ.pvs[0]!;
  // `statici`: un mio pezzo indifeso o non ripreso che la risposta prende subito.
  if (fatti.statici && netto(fenDopo) - netto(applicaUci(fenDopo, migliore.moves[0]!)) > preso) return true;

  // La perdita è nota solo se l'analisi salvata di P permette il confronto (stesse condizioni di `fattiConfutazione`).
  const e = x.recordP?.eval;
  const nota = usableEval(e, MIN_EVAL_DEPTH) && lineScore(e.pvs[0]) !== undefined && e.pvs[0]!.moves[0] !== undefined
    && (analisiDaP(x.p, x.uci, e) !== undefined || (!x.dalVivo && !e.pvs.some((l) => l.moves[0] === x.uci)));
  return !nota && povScore(lineScore(migliore)!, sideToMove(positionKey(fenDopo))) >= ERROR_MIN_ADVANTAGE_CP;
}

/** Non lancia mai: ciò che non si può calcolare è "non disponibile". */
export async function calcolaConfutazione(r: RichiestaConfutazione): Promise<Confutazione> {
  const niente: Confutazione = { stato: 'non-disponibile', testo: ANALISI_NON_DISPONIBILE };
  try {
    const p = positionKey(r.fen);
    const fenDopo = applicaUci(r.fen, r.uci);
    const q = positionKey(fenDopo);
    const [insieme, record] = await Promise.all([prova(() => r.dati.confutazioni(p)), prova(() => r.dati.posizione(p))]);

    // Se l'analisi di P ha già la linea di questa mossa vale quella (una sola fonte per linea, numero e giudizio).
    // Altrimenti la confutazione preparata (`conf/`), poi l'analisi già salvata della posizione dopo l'errore, infine il motore.
    const salvata = (x: Evaluation | undefined): x is Evaluation => usableEval(x, MIN_EVAL_DEPTH) && x.pvs[0]!.moves.length > 0;
    let valutazione: Evaluation | undefined = analisiDaP(p, r.uci, record?.eval) ?? insieme?.byMove[r.uci];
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

    const ingresso = {
      p, uci: r.uci, level: r.level, valutazioneQ: valutazione, dalVivo: !precalcolata,
      ...(r.giusta !== undefined ? { giusta: r.giusta } : {}), ...(record ? { recordP: record } : {}),
    };
    const esito = spiegaConfutazione(ingresso, r.lessico);
    const grave = mossaGrave(ingresso, fenDopo);
    return { stato: 'pronta', linea, fenDopo, spiegazione: esito.ok ? esito.spiegazione : null, grave };
  } catch {
    return niente;
  }
}
