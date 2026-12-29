// Giudizio della mossa in «Indovina la mossa» (SPEC_V2 6.6). Non salva nulla. Senza dati sufficienti: `senza-analisi`.
import { applicaUci, caricaPosizione } from '../chess';
import type { Color, GuessQuestion, PvLine } from '../model/types';
import { GUESS } from '../params';
import { findLine, lineScore, povScore, sideToMove, usableEval } from '../repertoire/score';

export type EsitoIndovina = 'giusta' | 'equivalente' | 'sbagliata' | 'senza-analisi';

/** Dal punto di vista del Bianco, riferito alla posizione PRIMA della mossa. */
export type Punti = { cp: number } | { mate: number };

export interface GiudizioIndovina {
  risultato: EsitoIndovina;
  /** Solo se la mossa dell'utente è stata calcolata (mai il limite dell'ultima linea). */
  righe?: { tua: Punti; partita: Punti };
}

const punti = (pv: PvLine): Punti => (pv.cp !== undefined ? { cp: pv.cp } : { mate: pv.mate! });

/** La linea della mossa della partita, da `eval` oppure da `played` (riportata alla posizione prima della mossa). */
function lineaPartita(d: GuessQuestion, mossa: string, lato: Color): PvLine | undefined {
  if (!usableEval(d.eval)) return undefined;
  const dentro = findLine(d.eval, mossa);
  if (dentro) return dentro;
  if (!usableEval(d.played)) return undefined;
  const { cp, mate } = d.played.pvs[0]!;
  if (cp !== undefined) return { moves: [mossa], cp };
  // Dopo la mossa, chi ha mosso e sta mattando ha una mossa di meno da fare: si rimette.
  const segno = Math.sign(mate!);
  return { moves: [mossa], mate: povScore(segno, lato) > 0 ? mate! + segno : mate! };
}

/**
 * `uci` già legale e in UCI standard (`mossaLegale`). `fen` è la posizione della domanda, `partita` la mossa giocata nella partita.
 */
export function giudicaIndovina(o: { fen: string; uci: string; partita: string; domanda: GuessQuestion }): GiudizioIndovina {
  const { fen, uci, partita, domanda } = o;
  const lato = sideToMove(fen);
  const P = lineaPartita(domanda, partita, lato);
  const tua = P && (uci === partita ? P : findLine(domanda.eval, uci));
  const righe = P && tua ? { righe: { tua: punti(tua), partita: punti(P) } } : {};
  const esito = (risultato: EsitoIndovina): GiudizioIndovina => ({ risultato, ...righe });

  if (uci === partita) return esito('giusta');
  if (caricaPosizione(applicaUci(fen, uci)).isCheckmate()) return esito('equivalente');
  if (!P) return esito('senza-analisi');

  const voto = (pv: PvLine): number => povScore(lineScore(pv)!, lato);
  const p = voto(P);
  const soglia = Math.min(voto(domanda.eval.pvs[0]!) - GUESS.equivalentCp, p);
  const vintaSenzaMatto = P.mate === undefined && p >= GUESS.decisiveCp;
  if (tua) {
    const u = voto(tua);
    return esito(u >= soglia || (vintaSenzaMatto && u >= GUESS.decisiveCp) ? 'equivalente' : 'sbagliata');
  }
  // Non calcolata: per le linee multiple vale al massimo quanto l'ultima.
  const z = voto(domanda.eval.pvs.filter((pv) => lineScore(pv) !== undefined).at(-1)!);
  return esito(z < soglia && !(vintaSenzaMatto && z >= GUESS.decisiveCp) ? 'sbagliata' : 'senza-analisi');
}
