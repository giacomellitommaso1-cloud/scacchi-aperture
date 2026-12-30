// Giudizio di una mossa di repertorio fuori dall'allenamento (linea del giorno, sfida, gare; SPEC_HUB 6.2). Non salva nulla.
// Regola n.1: `sbagliata` e `equivalente` solo se un dato (o le regole degli scacchi) le prova; altrimenti `senza-analisi`.
import { applicaUci, arroccoUciStandard, caricaPosizione, positionKey } from '../chess';
import type { Color, Evaluation, PositionRecord, RefutationSet } from '../model/types';
import { GIUDIZIO, MATE_SCORE, TOLERANCE_CP } from '../params';
import { findLine, lineScore, povScore, usableEval } from '../repertoire/score';

export type Giudizio = 'giusta' | 'equivalente' | 'sbagliata' | 'senza-analisi';

/** Vero se un punteggio dal mio punto di vista (`lineScore`, `povScore`) è un matto che do io. */
export const mattoAFavore = (punti: number): boolean => punti > MATE_SCORE / 2;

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

export interface RichiestaGiudizio {
  /** Posizione in cui muovo io. */
  fen: string;
  /** La mia mossa, già legale (`mossaLegale`). */
  uci: string;
  /** La mossa del repertorio. */
  attesa: string;
  colore: Color;
  /**
   * Perdita ancora buona, in centesimi di pedone: nelle gare `GARE.sogliaCp`, nella linea del giorno e nella sfida personale
   * la tolleranza dell'utente (`clampToleranceCp`). Assente = tolleranza predefinita.
   */
  sogliaCp?: number | undefined;
}

export interface DatiMossa {
  /** Valutazione della posizione in cui muovo. */
  eval?: Evaluation | undefined;
  /** Valutazioni della posizione DOPO la mia mossa (`conf/`, `pos/`), quelle che ci sono. */
  dopo?: readonly (Evaluation | undefined)[];
}

const nelleLinee = (e: Evaluation, uci: string): boolean => e.pvs.some((l) => l.moves[0] === uci);

/**
 * I casi di SPEC_HUB 6.2, in ordine. B = linea migliore, Z = ultima linea calcolata, dal mio punto di vista; profondità
 * minima `MIN_EVAL_DEPTH`.
 */
export function giudicaConDati(o: RichiestaGiudizio & DatiMossa): Giudizio {
  if (o.uci === arroccoUciStandard(o.fen, o.attesa)) return 'giusta';
  // Il matto sulla scacchiera non ha bisogno di analisi: nessuna mossa è migliore.
  const posizione = caricaPosizione(applicaUci(o.fen, o.uci));
  if (posizione.isCheckmate()) return 'equivalente';
  if (!usableEval(o.eval)) return 'senza-analisi';

  const soglia = o.sogliaCp ?? TOLERANCE_CP.default;
  const punti = (bianco: number): number => povScore(bianco, o.colore);
  const migliore = punti(lineScore(o.eval.pvs[0])!);
  // Un matto più lungo vince lo stesso: tra due matti a mio favore non si perde nulla.
  const perdita = (mio: number): number => (mattoAFavore(migliore) && mattoAFavore(mio) ? 0 : migliore - mio);
  const mia = findLine(o.eval, o.uci);
  if (mia) return perdita(punti(lineScore(mia)!)) <= soglia ? 'equivalente' : 'sbagliata';

  // Lo stallo vale 0 per regola. Due analisi diverse: si conclude solo se tutte quelle che ci sono dicono la stessa cosa.
  const dopo = posizione.isStalemate() ? [0] : (o.dopo ?? []).filter((e) => usableEval(e)).map((e) => lineScore(e!.pvs[0])!);
  const perdite = dopo.map((s) => perdita(punti(s)));

  // Non calcolata: vale al massimo quanto l'ultima linea. Se però l'analisi dopo la mossa la dà per buona, le due si
  // contraddicono: non è un errore provato. (Ultima linea = matto a mio favore: `perdita` è 0, le linee non provano nulla.)
  if (!nelleLinee(o.eval, o.uci)) {
    const ultima = [...o.eval.pvs].reverse().map(lineScore).find((s) => s !== undefined)!;
    if (perdita(punti(ultima)) > soglia) return perdite.some((p) => p <= soglia) ? 'senza-analisi' : 'sbagliata';
  }
  if (perdite.length === 0) return 'senza-analisi';
  if (perdite.every((p) => p <= soglia)) return 'equivalente';
  return perdite.every((p) => p >= GIUDIZIO.erroreDaCp) ? 'sbagliata' : 'senza-analisi';
}

/** Le due letture che servono (le offre `Dati`). */
export interface FontiGiudizio {
  posizione(key: string): Promise<Pick<PositionRecord, 'eval'> | null>;
  confutazioni(key: string): Promise<Pick<RefutationSet, 'byMove'> | null>;
}

/**
 * `giudicaConDati` leggendo i dati: la posizione dopo la mossa si carica solo se serve. Un file illeggibile vale come dato
 * mancante. Non mette limiti di tempo: li mette chi chiama.
 */
export async function giudicaDaDati(o: RichiestaGiudizio & { dati: FontiGiudizio }): Promise<Giudizio> {
  const subito = giudicaConDati(o);
  if (subito === 'giusta' || subito === 'equivalente') return subito;
  const p = positionKey(o.fen);
  const leggi = <T>(f: () => Promise<T | null>): Promise<T | null> => f().catch(() => null);
  const record = await leggi(() => o.dati.posizione(p));
  const senzaDopo = giudicaConDati({ ...o, eval: record?.eval });
  if (!usableEval(record?.eval)) return senzaDopo;
  // Una `sbagliata` per mossa non calcolata va confrontata con le analisi dopo la mossa, se ci sono.
  if (senzaDopo !== 'senza-analisi' && !(senzaDopo === 'sbagliata' && !nelleLinee(record.eval, o.uci))) return senzaDopo;
  const [conf, dopo] = await Promise.all([
    leggi(() => o.dati.confutazioni(p)), leggi(() => o.dati.posizione(positionKey(applicaUci(o.fen, o.uci)))),
  ]);
  return giudicaConDati({ ...o, eval: record.eval, dopo: [conf?.byMove[o.uci], dopo?.eval] });
}
