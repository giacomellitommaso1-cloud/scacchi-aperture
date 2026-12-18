// Parte pura del motore nel browser: lettura delle righe UCI e conversione in `Evaluation`.
// Nessun Worker e nessun DOM, così si prova con test veloci. Regola n.1: ciò che non è completo e
// verificabile non diventa un risultato (si restituisce `null`, mai un valore inventato).
import { applicaUci, arroccoUciStandard, caricaPosizione } from '../core/chess';
import type { Evaluation, PvLine } from '../core/model';
import { MAX_PV_PLIES } from '../core/params';

/** Riga `info` completa, con il punteggio dal lato di chi muove (come lo scrive il motore). */
export interface InfoMotore {
  depth: number;
  multipv: number;
  cp?: number;
  mate?: number;
  nodes: number;
  pv: string[];
}

/**
 * Accetta solo righe complete: `depth`, `score cp|mate` (senza lowerbound/upperbound), `nodes` e `pv`.
 * Qualunque altra riga (info string, currmove, righe parziali o rovinate) dà `null`.
 */
export function leggiInfo(riga: string): InfoMotore | null {
  if (!riga.startsWith('info ')) return null;
  const t = riga.trim().split(/\s+/);
  let depth: number | undefined;
  let multipv = 1;
  let cp: number | undefined;
  let mate: number | undefined;
  let nodes: number | undefined;
  let pv: string[] | undefined;
  for (let i = 1; i < t.length; i++) {
    const k = t[i];
    if (k === 'depth') depth = Number(t[++i]);
    else if (k === 'multipv') multipv = Number(t[++i]);
    else if (k === 'nodes') nodes = Number(t[++i]);
    else if (k === 'score') {
      const tipo = t[++i];
      const v = Number(t[++i]);
      if (tipo === 'cp') cp = v;
      else if (tipo === 'mate') mate = v;
      else return null;
    } else if (k === 'lowerbound' || k === 'upperbound' || k === 'string') return null;
    else if (k === 'pv') {
      pv = t.slice(i + 1);
      break;
    }
  }
  const intero = (n: number | undefined): n is number => n !== undefined && Number.isInteger(n);
  if (!intero(depth) || depth < 1 || !intero(nodes) || nodes < 0 || !Number.isInteger(multipv) || multipv < 1) return null;
  if (!pv || pv.length === 0 || !pv.every((m) => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m))) return null;
  if ((cp === undefined) === (mate === undefined)) return null;
  if (cp !== undefined && !Number.isInteger(cp)) return null;
  if (mate !== undefined && !Number.isInteger(mate)) return null;
  return { depth, multipv, ...(cp !== undefined ? { cp } : { mate }), nodes, pv };
}

/** Errore di un risultato che non si può usare (mossa illegale nella PV, ecc.). */
export class ErroreUci extends Error {
  constructor(messaggio: string) {
    super(messaggio);
    this.name = 'ErroreUci';
  }
}

/** PV in UCI standard (arrocco `e1g1`), al massimo `MAX_PV_PLIES` semimosse; lancia se una mossa è illegale. */
export function normalizzaPv(fen: string, pv: readonly string[]): string[] {
  const out: string[] = [];
  let f = fen;
  for (const m of pv.slice(0, MAX_PV_PLIES)) {
    let u: string;
    try {
      u = arroccoUciStandard(f, m);
      f = applicaUci(f, u);
    } catch (e) {
      throw new ErroreUci(`Mossa illegale "${m}" in "${f}": ${(e as Error).message}`);
    }
    out.push(u);
  }
  return out;
}

/** Vero se è il Bianco a muovere nella FEN (lancia se la FEN non è valida). */
export function biancoAlTratto(fen: string): boolean {
  return caricaPosizione(fen).turn() === 'w';
}

/**
 * Trasforma l'ultima riga di una profondità in `Evaluation` con il punteggio dal lato del Bianco.
 * `multipv` è 1: l'app chiede una sola linea.
 */
export function daInfo(fen: string, info: InfoMotore, src: string): Evaluation {
  const segno = biancoAlTratto(fen) ? 1 : -1;
  const linea: PvLine = { moves: normalizzaPv(fen, info.pv) };
  if (info.cp !== undefined) linea.cp = segno * info.cp + 0; // + 0 evita -0
  else linea.mate = segno * info.mate! + 0;
  return { src, depth: info.depth, nodes: info.nodes, multipv: 1, pvs: [linea] };
}

/** Sceglie l'ultima riga completa della prima linea (multipv 1): è la più profonda raggiunta. */
export function ultimaLinea(infos: readonly InfoMotore[]): InfoMotore | null {
  let migliore: InfoMotore | null = null;
  for (const i of infos) if (i.multipv === 1 && (!migliore || i.depth >= migliore.depth)) migliore = i;
  return migliore;
}
