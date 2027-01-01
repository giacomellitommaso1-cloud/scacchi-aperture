// Saldo «a bocce ferme» (V1-077): dalla posizione data, chi muove può continuare a prendere (o fermarsi), e l'altro lo stesso.
// Se il risultato è diverso dal materiale che si vede sulla scacchiera, la quantità vinta lungo una linea non è certa.
import { Chess } from 'chess.js';
import { applicaUci, uciToSan } from '../chess';
import type { Color } from '../model';
import { MATERIAL_VALUES } from '../params';

const PROFONDITA = 8;
const valore = (t: string): number => (t === 'k' ? 0 : MATERIAL_VALUES[t as keyof typeof MATERIAL_VALUES]);

function saldo(g: Chess, c: Color): number {
  let n = 0;
  for (const riga of g.board()) for (const q of riga) if (q) n += (q.color === c ? 1 : -1) * valore(q.type);
  return n;
}

/** Ricerca sulle sole prese e promozioni (sotto scacco: su tutte le risposte), con taglio alfa-beta. Valore per chi muove. */
function cerca(g: Chess, alfa: number, beta: number, resta: number): number {
  const scacco = g.inCheck();
  const fermo = saldo(g, g.turn());
  if (resta === 0) return fermo;
  let migliore = -Infinity;
  if (!scacco) {
    if (fermo >= beta) return fermo;
    migliore = fermo;
    alfa = Math.max(alfa, fermo);
  }
  const mosse = g.moves({ verbose: true }).filter((m) => scacco || m.captured !== undefined || m.promotion !== undefined)
    .sort((x, y) => valore(y.captured ?? 'k') - valore(x.captured ?? 'k'));
  if (mosse.length === 0) return scacco ? -1000 : fermo;
  for (const m of mosse) {
    g.move(m);
    const v = -cerca(g, -beta, -alfa, resta - 1);
    g.undo();
    if (v > migliore) migliore = v;
    if (v >= beta) return v;
    alfa = Math.max(alfa, v);
  }
  return migliore;
}

/** Saldo di materiale per `side` quando le prese sono finite. Un matto in vista vale ±1000. */
export function saldoQuiete(fen: string, side: Color): number {
  const g = new Chess(fen);
  // Matto già dato: il conto non cambia più.
  if (g.isCheckmate()) return saldo(g, side);
  const v = cerca(g, -Infinity, Infinity, PROFONDITA);
  return g.turn() === side ? v : -v;
}

// ---- il materiale alla fine tranquilla di una linea -------------------------------------------------------------------

function fensDi(fen: string, pv: readonly string[]): string[] {
  const fens = [fen];
  for (const m of pv) fens.push(applicaUci(fens[fens.length - 1]!, m));
  return fens;
}

/**
 * Punti «fermi» di tutta la linea: dopo `n` semimosse non restano prese che cambino il conto e la mossa che segue non è una
 * presa, una promozione o uno scacco (dopo uno scacco il conto può ribaltarsi: forchette, infilate).
 * `delta` è il cambio di materiale per `lato` rispetto a `riferimento`.
 */
export function puntiFermi(fen: string, pv: readonly string[], lato: Color, riferimento: number): { n: number; delta: number }[] {
  const fens = fensDi(fen, pv);
  const out: { n: number; delta: number }[] = [];
  for (let n = 1; n < fens.length; n++) {
    if (n < pv.length && /[x=+#]/.test(uciToSan(fens[n]!, pv[n]!))) continue;
    const s = saldo(new Chess(fens[n]!), lato);
    if (saldoQuiete(fens[n]!, lato) === s) out.push({ n, delta: s - riferimento });
  }
  return out;
}

/**
 * Il cambio di materiale per `lato` che RESTA: vale solo se ha lo stesso segno all'ultimo punto fermo della linea e, a prese
 * finite, alla fine della linea; si prende il valore più piccolo. `0`: non resta. `undefined`: la linea non ha un punto fermo.
 */
export function esitoLinea(fen: string, pv: readonly string[], lato: Color, riferimento: number): number | undefined {
  const fermo = puntiFermi(fen, pv, lato, riferimento).at(-1)?.delta;
  if (fermo === undefined) return undefined;
  const fine = saldoQuiete(fensDi(fen, pv).at(-1)!, lato) - riferimento;
  return fermo < 0 && fine < 0 ? Math.max(fermo, fine) : fermo > 0 && fine > 0 ? Math.min(fermo, fine) : 0;
}

export interface MaterialePerso {
  /** Punti sotto rispetto a prima della mossa, alla fine tranquilla della linea. */
  netto: number;
  /** La parte che si perde per colpa di questa mossa (con la prima scelta non si perderebbe). */
  adesso: number;
  /** Tipi di pezzo che all'ultimo punto fermo mancano a chi ha mosso, al netto di quelli presi. */
  pezzi: string[];
}

/**
 * Chi muove in `p` perde materiale con `uci`? Solo se lungo `dopo` (la linea dalla posizione dopo la mossa) resta sotto
 * rispetto a PRIMA della mossa, e rispetto alla prima scelta `migliore` (dalla posizione `p`): il materiale già perso prima
 * non si conta. `undefined` = non provato.
 */
export function materialePerso(p: string, uci: string, dopo: readonly string[], migliore?: readonly string[]): MaterialePerso | undefined {
  const fen = `${p} 0 1`;
  const io = fen.split(' ')[1] as Color;
  const inizio = saldo(new Chess(fen), io);
  const q = applicaUci(fen, uci);
  const resta = esitoLinea(q, dopo, io, inizio);
  if (resta === undefined || !(resta < 0) || migliore?.[0] === uci) return undefined;
  let conMigliore: number | undefined;
  if (migliore && migliore.length > 0) {
    conMigliore = esitoLinea(fen, migliore, io, inizio) ?? saldoQuiete(fensDi(fen, migliore).at(-1)!, io) - inizio;
  }
  const adesso = conMigliore === undefined ? -resta : Math.min(-resta, conMigliore - resta);
  if (!(adesso > 0)) return undefined;
  const ultimo = fensDi(q, dopo)[puntiFermi(q, dopo, io, inizio).at(-1)!.n]!;
  const conta = (f: string, t: string): number => new Chess(f).board().flat().reduce((a, x) => a + (x && x.type === t ? (x.color === io ? 1 : -1) : 0), 0);
  return { netto: -resta, adesso, pezzi: ['q', 'r', 'b', 'n', 'p'].filter((t) => conta(ultimo, t) < conta(fen, t)) };
}
