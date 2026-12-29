// Giudizio di una mossa di repertorio fuori dall'allenamento (linea del giorno, sfida; SPEC_V2 3.3 e 4). Non salva nulla.
import { applicaUci, arroccoUciStandard } from '../chess';
import type { Color, Evaluation } from '../model/types';
import { candidatesWithinTolerance, clampToleranceCp, usableEval } from '../repertoire';

export type Giudizio = 'giusta' | 'equivalente' | 'sbagliata' | 'senza-analisi';

/** La mossa in UCI standard, o `null` se non è legale nella posizione (non è una risposta). */
export function mossaLegale(fen: string, uci: string): string | null {
  try {
    const m = arroccoUciStandard(fen, uci);
    applicaUci(fen, m);
    return m;
  } catch {
    return null;
  }
}

/**
 * `uci` già legale (`mossaLegale`). `eval` è la valutazione salvata della posizione: senza, per una mossa diversa da quella
 * attesa non si può dire se è buona (`senza-analisi`).
 */
export function giudicaMossa(o: {
  fen: string; uci: string; attesa: string; colore: Color; eval?: Evaluation | undefined; toleranceCp?: number | undefined;
}): Giudizio {
  if (o.uci === arroccoUciStandard(o.fen, o.attesa)) return 'giusta';
  if (!usableEval(o.eval)) return 'senza-analisi';
  return candidatesWithinTolerance(o.eval, o.colore, clampToleranceCp(o.toleranceCp)).some((c) => c.uci === o.uci)
    ? 'equivalente' : 'sbagliata';
}
