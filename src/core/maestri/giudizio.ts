// Giudizio della mossa in «Indovina la mossa» (SPEC_V2 6.6). Non salva nulla. Senza dati sufficienti: `senza-analisi`.
import { applicaUci, caricaPosizione } from '../chess';
import type { Color, Evaluation, GuessQuestion, PvLine } from '../model/types';
import { GUESS } from '../params';
import { mattoAFavore } from '../srs/giudizio';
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

/** Di quanto `played` può superare l'ultima linea di `eval` per normale differenza tra due ricerche. */
export const TOLLERANZA_RICERCHE_CP = GUESS.equivalentCp;

/** L'ultima linea (la peggiore per chi muove) di una valutazione usabile. */
function ultimaLinea(e: Evaluation, lato: Color): PvLine {
  const voto = (pv: PvLine): number => povScore(lineScore(pv)!, lato);
  return e.pvs.filter((pv) => lineScore(pv) !== undefined).reduce((a, b) => (voto(b) <= voto(a) ? b : a));
}

/**
 * Vero se `eval` e `played` si contraddicono: la mossa della partita è fuori dalle linee di `eval` (quindi per la ricerca
 * principale non vale più dell'ultima), ma la ricerca separata la mette sopra oltre la tolleranza. Una domanda così va esclusa.
 * Se la mossa è in `eval` (sempre, quando `eval` ha tutte le mosse legali) o mancano i dati: falso.
 */
export function ricercheContraddittorie(o: { fen: string; partita: string; domanda: GuessQuestion }): boolean {
  const { domanda, partita } = o;
  const lato = sideToMove(o.fen);
  const P = lineaPartita(domanda, partita, lato);
  if (!P || findLine(domanda.eval, partita)) return false;
  return povScore(lineScore(P)!, lato) - povScore(lineScore(ultimaLinea(domanda.eval, lato))!, lato) > TOLLERANZA_RICERCHE_CP;
}

/**
 * `uci` già legale e in UCI standard (`mossaLegale`). `fen` è la posizione della domanda, `partita` la mossa giocata nella partita.
 */
export function giudicaIndovina(o: { fen: string; uci: string; partita: string; domanda: GuessQuestion }): GiudizioIndovina {
  const { fen, uci, partita, domanda } = o;
  const lato = sideToMove(fen);
  const P = lineaPartita(domanda, partita, lato);
  const tua = P && (uci === partita ? P : findLine(domanda.eval, uci));
  const voto = (pv: PvLine): number => povScore(lineScore(pv)!, lato);
  const fuori = P !== undefined && !findLine(domanda.eval, partita);
  const contraddette = ricercheContraddittorie({ fen, partita, domanda });
  // Le righe non devono dire il contrario della ricerca principale: fuori dalle linee, la partita non sta sopra una di esse.
  const coerenti = P && tua && !contraddette && !(fuori && uci !== partita && voto(P) > voto(tua));
  const righe = coerenti ? { righe: { tua: punti(tua), partita: punti(P) } } : {};
  const esito = (risultato: EsitoIndovina): GiudizioIndovina => ({ risultato, ...righe });

  if (uci === partita) return esito('giusta');
  if (caricaPosizione(applicaUci(fen, uci)).isCheckmate()) return esito('equivalente');
  if (!P) return esito('senza-analisi');

  const B = voto(domanda.eval.pvs[0]!);
  const ultima = ultimaLinea(domanda.eval, lato);
  const z = voto(ultima);
  // Fuori dalle linee la mossa della partita non vale più dell'ultima. In contraddizione si tiene il valore di `played`, più
  // severo, e più sotto si accetta solo il giudizio positivo: così è positivo per entrambe le ricerche.
  const R = fuori && !contraddette && voto(P) > z ? ultima : P;
  const p = voto(R);
  const soglia = Math.min(B - GUESS.equivalentCp, p);
  const vintaSenzaMatto = R.mate === undefined && p >= GUESS.decisiveCp;
  if (tua) {
    const u = voto(tua);
    // Un matto più lungo di quello della partita vince lo stesso.
    if (u >= soglia || mattoAFavore(u) || (vintaSenzaMatto && u >= GUESS.decisiveCp)) return esito('equivalente');
    return esito(contraddette ? 'senza-analisi' : 'sbagliata');
  }
  if (contraddette) return esito('senza-analisi');
  // Non calcolata: per le linee multiple vale al massimo quanto l'ultima.
  // Se l'ultima linea è ancora un matto a favore, la mossa non calcolata può esserlo anch'essa.
  return esito(z < soglia && !mattoAFavore(z) && !(vintaSenzaMatto && z >= GUESS.decisiveCp) ? 'sbagliata' : 'senza-analisi');
}
