// Controllo INDIPENDENTE del materiale «vinto» o «perso» (Regola n.1). Non usa `core/explain`: rigioca la linea intera con
// chess.js e vale solo ciò che resta alla fine tranquilla. Due misure, e serve che concordino: l'ultimo punto fermo della
// linea (la mossa dopo non prende, non promuove e non dà scacco) e il conto in fondo, quando le prese sono finite.
import { Chess } from 'chess.js';

const VAL: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
type Lato = 'w' | 'b';

const gioca = (g: Chess, u: string): ReturnType<Chess['move']> => g.move({ from: u.slice(0, 2), to: u.slice(2, 4), ...(u[4] ? { promotion: u[4] } : {}) });
const conto = (g: Chess, c: Lato): number => g.board().flat().reduce((a, q) => a + (q ? (q.color === c ? 1 : -1) * VAL[q.type]! : 0), 0);

/** Il meglio di chi muove continuando solo a prendere (o fermandosi); sotto scacco deve rispondere. */
function prese(g: Chess, alfa: number, beta: number, resta: number): number {
  const fermo = conto(g, g.turn());
  if (resta === 0) return fermo;
  const scacco = g.inCheck();
  const mosse = g.moves({ verbose: true }).filter((m) => scacco || m.captured || m.promotion).sort((a, b) => VAL[b.captured ?? 'k']! - VAL[a.captured ?? 'k']!);
  if (mosse.length === 0) return scacco ? -1000 : fermo;
  let meglio = scacco ? -Infinity : fermo;
  for (const m of mosse) {
    if (meglio >= beta) break;
    g.move(m);
    meglio = Math.max(meglio, -prese(g, -beta, -Math.max(alfa, meglio), resta - 1));
    g.undo();
  }
  return meglio;
}
function aPreseFinite(g: Chess, c: Lato): number {
  if (g.isCheckmate()) return conto(g, c);
  const v = prese(g, -Infinity, Infinity, 8);
  return g.turn() === c ? v : -v;
}

interface Esito { delta: number; pezzi: string[] }

/** Cambio di materiale per `c` che resta lungo `linea` da `fen`, rispetto a `partenza`. `undefined`: nessun punto fermo. */
function resta(fen: string, linea: readonly string[], c: Lato, partenza: Chess): (Esito & { inFondo: number }) | undefined {
  const g = new Chess(fen);
  const fatte = linea.map((u) => gioca(g, u));
  const inFondo = aPreseFinite(g, c) - conto(partenza, c);
  // Si torna indietro fino all'ultimo punto fermo.
  for (let n = linea.length; n > 0; n--, g.undo()) {
    const dopo = fatte[n];
    if (dopo && (dopo.captured || dopo.promotion || /[+#]/.test(dopo.san))) continue;
    if (aPreseFinite(g, c) !== conto(g, c)) continue;
    const fermo = conto(g, c) - conto(partenza, c);
    const delta = fermo < 0 && inFondo < 0 ? Math.max(fermo, inFondo) : fermo > 0 && inFondo > 0 ? Math.min(fermo, inFondo) : 0;
    const quanti = (x: Chess, t: string): number => x.board().flat().reduce((a, q) => a + (q && q.type === t ? (q.color === c ? 1 : -1) : 0), 0);
    return { delta, inFondo, pezzi: Object.keys(VAL).filter((t) => t !== 'k' && quanti(g, t) < quanti(partenza, t)) };
  }
  return undefined;
}

export interface Perdita { netto: number; adesso: number; pezzi: string[] }

/** Chi muove in `pos` perde materiale con `move`, e resta perso? `dopo`: la linea dalla posizione dopo; `migliore`: la prima scelta da `pos`. */
export function perditaVera(pos: string, move: string, dopo: readonly string[], migliore?: readonly string[]): Perdita | undefined {
  const P = new Chess(`${pos} 0 1`);
  const c = P.turn() as Lato;
  const Q = new Chess(`${pos} 0 1`);
  gioca(Q, move);
  const mio = resta(Q.fen(), dopo, c, P);
  if (!mio || !(mio.delta < 0) || migliore?.[0] === move) return undefined;
  let adesso = -mio.delta;
  if (migliore && migliore.length > 0) {
    const altro = resta(P.fen(), migliore, c, P);
    adesso = Math.min(adesso, (altro ? altro.delta : resta0(P, migliore, c)) - mio.delta);
  }
  return adesso > 0 ? { netto: -mio.delta, adesso, pezzi: mio.pezzi } : undefined;
}
function resta0(P: Chess, linea: readonly string[], c: Lato): number {
  const g = new Chess(P.fen());
  for (const u of linea) gioca(g, u);
  return aPreseFinite(g, c) - conto(P, c);
}

interface Fatto { type: string; [k: string]: unknown }
export interface LineeMateriale {
  pos: string;
  move?: string | undefined;
  /** La linea del motore dalla posizione prima della mossa. */
  daP?: readonly string[] | undefined;
  /** La linea del motore dalla posizione dopo la mossa. */
  daQ?: readonly string[] | undefined;
}

/** Ogni fatto «materiale» del motore: il guadagno resta fino in fondo; dopo la mossa, chi ha mosso lo perde adesso. */
/** `esatto`: testi composti in automatico, che dicono la quantità; i testi a mano dicono solo che il materiale si guadagna. */
export function controllaMateriale(fatti: readonly Fatto[], x: LineeMateriale, esatto = true): string[] {
  const out: string[] = [];
  for (const f of fatti) {
    if (f.type !== 'materiale' || f['puzzleId'] !== undefined) continue;
    try {
      const base = String(f['base']);
      const lato = f['side'] as Lato;
      const punti = esatto ? Number(f['points']) : 1;
      const linea = base === x.pos ? x.daP : x.daQ;
      if (!linea) { out.push('materiale: manca la linea del motore'); continue; }
      const B = new Chess(`${base} 0 1`);
      const e = resta(B.fen(), linea, lato, B);
      if (!e || e.delta < punti) out.push(`materiale: il guadagno di ${punti} non resta in fondo alla linea`);
      const mosso = x.pos.split(' ')[1];
      if (base !== x.pos && x.move !== undefined && lato !== mosso) {
        const perso = perditaVera(x.pos, x.move, linea, x.daP);
        if (!perso || perso.netto < punti) out.push(`materiale: i ${punti} punti non si perdono con questa mossa`);
      }
    } catch {
      out.push('materiale: linea non rigiocabile');
    }
  }
  return out;
}
