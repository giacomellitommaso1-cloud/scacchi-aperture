// Saldo «a bocce ferme» (V1-077): dalla posizione data, chi muove può continuare a prendere (o fermarsi), e l'altro lo stesso.
// Se il risultato è diverso dal materiale che si vede sulla scacchiera, la quantità vinta lungo una linea non è certa.
import { Chess } from 'chess.js';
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
