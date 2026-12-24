// Valutazioni del motore per gli esempi del corso con `check: 'principio'` (V1-055): formato del file
// `data/riferimento/corso-valutazioni.json` (lo scrive `data:corso-valutazioni`, lo legge V9) e divisione delle mosse che
// migliorano il principio in `expect` (perdono al massimo `CORSO_MAX_LOSS_CP`) e `avoid`. Funzioni pure.
// Regola n.1: se una valutazione manca, è poco profonda o senza fonte non si classifica nulla.
import { Chess } from 'chess.js';
import { mosseCheMigliorano, positionKey } from '../../src/core/chess';
import type { CheckMigliorabile } from '../../src/core/chess';
import { validateEvaluation } from '../../src/core/model';
import type { Evaluation, SourceRegistry } from '../../src/core/model';
import { lineScore, povScore, sideToMove } from '../../src/core/repertoire/score';
import { CORSO_MAX_LOSS_CP, FORMAT_VERSION_CORSO_VALUTAZIONI, MATE_SCORE, PIPELINE_ENGINE } from '../../src/core/params';

export const FILE_VALUTAZIONI_CORSO = 'data/riferimento/corso-valutazioni.json';

/** Una valutazione salvata: l'`Evaluation` del modello (fonte, profondità, nodi, linee dal lato del Bianco) e quando è stata calcolata. */
export interface VoceValutazione {
  data: string;
  eval: Evaluation;
}
export interface FileValutazioniCorso {
  formatVersion: number;
  /** Parametri del motore usati da `data:corso-valutazioni`. */
  parametri: Record<string, string | number>;
  /** Chiave della posizione (`positionKey`) -> valutazione. */
  valutazioni: Record<string, VoceValutazione>;
}

/** Ciò che serve per classificare: le voci del file e il registro delle fonti. `problema`: perché il file non si può usare. */
export interface ValutazioniCorso {
  voci: Readonly<Record<string, unknown>>;
  fonti: SourceRegistry;
  problema?: string;
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Il file letto dal validatore o dallo script, controllato solo nella forma esterna. */
export function valutazioniDaFile(valore: unknown, fonti: SourceRegistry): ValutazioniCorso {
  if (!isObj(valore) || valore['formatVersion'] !== FORMAT_VERSION_CORSO_VALUTAZIONI || !isObj(valore['valutazioni'])) {
    return { voci: {}, fonti, problema: 'con formato non valido' };
  }
  return { voci: valore['valutazioni'], fonti };
}

/** Valutazione usabile della posizione `fen`, oppure il motivo per cui non lo è. */
export function valutazioneDi(fen: string, v: ValutazioniCorso): { eval: Evaluation } | { motivo: string } {
  const chiave = positionKey(fen);
  const voce = Object.hasOwn(v.voci, chiave) ? v.voci[chiave] : undefined;
  if (voce === undefined) return { motivo: 'valutazione mancante' };
  if (!isObj(voce) || !isObj(voce['eval'])) return { motivo: 'valutazione non valida' };
  if (typeof voce['data'] !== 'string' || !/^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(voce['data'])) return { motivo: 'valutazione senza data' };
  // Schema del modello: fonte nel registro, profondità >= minima (Regola n.1), linee con cp o matto.
  const errori = validateEvaluation(voce['eval'], { sources: v.fonti });
  if (errori.length > 0) return { motivo: `valutazione rifiutata (${errori[0]!.path}: ${errori[0]!.reason})` };
  const e = voce['eval'] as unknown as Evaluation;
  if (v.fonti[e.src]!.kind !== 'stockfish-pipeline') return { motivo: `valutazione con una fonte non del motore (${e.src})` };
  if (lineScore(e.pvs[0]) === undefined) return { motivo: 'valutazione senza punteggio' };
  // La linea deve essere giocabile da questa posizione: una valutazione di un'altra posizione non passa.
  const g = new Chess(fen);
  try {
    for (const m of e.pvs[0]!.moves) g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
  } catch {
    return { motivo: 'la linea della valutazione non è legale dalla posizione' };
  }
  return { eval: e };
}

/** FEN dopo una mossa legale. */
export function fenDopo(fen: string, uci: string): string {
  const g = new Chess(fen);
  g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  return g.fen();
}

export interface MossaValutata {
  uci: string;
  /** Centipedoni persi rispetto alla mossa migliore, dal lato di chi muove (mai negativi). Con i matti vale la scala di SPEC 3.1. */
  perditaCp: number;
}
export interface Classificazione {
  expect: MossaValutata[];
  avoid: MossaValutata[];
  /** Valutazioni che mancano o non si possono usare: se non è vuoto, `expect` e `avoid` sono incompleti e non si confrontano. */
  problemi: string[];
}

/** Vero se il punteggio (lato di chi muove) è un matto a suo favore. */
const mattoAFavore = (s: number): boolean => s > MATE_SCORE / 2;

/**
 * Perdita di una mossa. Se dopo la mossa c'è ancora un matto a favore la perdita è zero (un matto più lungo non è un errore);
 * negli altri casi è la differenza dei punteggi: perdere un matto, o prenderlo, dà una perdita enorme.
 */
export function perditaCp(prima: number, dopo: number): number {
  return mattoAFavore(dopo) ? 0 : Math.max(0, prima - dopo);
}

/** Divide le mosse che migliorano il principio. Lancia, come `mosseCheMigliorano`, se chi muove è sotto scacco. */
export function classificaMosse(fen: string, check: CheckMigliorabile, v: ValutazioniCorso, soglia: number = CORSO_MAX_LOSS_CP): Classificazione {
  const out: Classificazione = { expect: [], avoid: [], problemi: [] };
  const mosse = mosseCheMigliorano(fen, check);
  if (v.problema !== undefined) {
    out.problemi.push(`${FILE_VALUTAZIONI_CORSO} ${v.problema}: valutazione mancante`);
    return out;
  }
  const lato = sideToMove(fen);
  const punteggio = (e: Evaluation): number => povScore(lineScore(e.pvs[0])!, lato);
  const radice = valutazioneDi(fen, v);
  if ('motivo' in radice) out.problemi.push(`posizione: ${radice.motivo}`);
  for (const uci of mosse) {
    const dopo = fenDopo(fen, uci);
    const g = new Chess(dopo);
    let s: number;
    // Matto e stallo non si chiedono al motore (non ci sono mosse): li dice chess.js.
    if (g.isCheckmate()) s = MATE_SCORE;
    else if (g.isStalemate()) s = 0;
    else {
      const e = valutazioneDi(dopo, v);
      if ('motivo' in e) {
        out.problemi.push(`dopo ${uci}: ${e.motivo}`);
        continue;
      }
      s = punteggio(e.eval);
    }
    if ('motivo' in radice) continue;
    const perdita = perditaCp(punteggio(radice.eval), s);
    (perdita <= soglia ? out.expect : out.avoid).push({ uci, perditaCp: perdita });
  }
  return out;
}

/** Posizioni da valutare per un esempio: quella di partenza (più linee) e quelle dopo ogni mossa che migliora e non chiude la partita. */
export function posizioniDaValutare(fen: string, check: CheckMigliorabile): { fen: string; multipv: number }[] {
  const figli = mosseCheMigliorano(fen, check).map((m) => fenDopo(fen, m)).filter((f) => new Chess(f).moves().length > 0);
  return [{ fen, multipv: PIPELINE_ENGINE.multipvMine }, ...figli.map((f) => ({ fen: f, multipv: PIPELINE_ENGINE.multipvOther }))];
}
