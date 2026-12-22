// Risoluzione di un puzzle mossa per mossa (V1-052). La posizione mostrata è quella DOPO `moves[0]` (SPEC 3.11);
// la soluzione parte da `moves[1]`: le mosse in posizione pari sono di chi risolve, le altre dell'avversario.
// Regole: la mossa giusta è quella della soluzione; l'ultima mossa di chi risolve vale anche se è un altro scacco matto
// (nei matti in 1 vale ogni matto). Al primo errore c'è un secondo tentativo, al secondo si può vedere la soluzione.
import { applicaUci, arroccoUciStandard, caricaPosizione } from '../core/chess';
import { soluzioneDelPuzzle } from '../core/explain';
import type { Color, Puzzle } from '../core/model';

export const ERRORI_MASSIMI = 2;

export interface StatoPuzzle {
  puzzle: Puzzle;
  /** Posizione mostrata all'inizio (FEN completa). */
  fenIniziale: string;
  /** Posizione corrente, con il tratto a chi risolve. */
  fen: string;
  /** Mosse della soluzione (UCI). */
  soluzione: readonly string[];
  /** Indice della prossima mossa di chi risolve. */
  passo: number;
  errori: number;
  esito: 'in-corso' | 'risolto' | 'fallito';
  /** Chi risolve. */
  lato: Color;
}

/** Vero se chi risolve ha già provato almeno una mossa (giusta o sbagliata) e il puzzle non è ancora concluso: uscendo conta come «tentato». */
export const tentatoSenzaFinire = (s: StatoPuzzle): boolean => s.esito === 'in-corso' && (s.passo > 0 || s.errori > 0);

export type Risposta =
  | { tipo: 'illegale' }
  /** Mossa giusta, ma il puzzle continua: `risposta` è la mossa dell'avversario (già giocata in `stato`). */
  | { tipo: 'giusta'; stato: StatoPuzzle; fenDopoMossa: string; risposta: string }
  | { tipo: 'risolto'; stato: StatoPuzzle; fenDopoMossa: string }
  /** Primo errore: la mossa si annulla e c'è un secondo tentativo. */
  | { tipo: 'sbagliata'; stato: StatoPuzzle }
  /** Secondo errore: si può vedere la soluzione. */
  | { tipo: 'fallito'; stato: StatoPuzzle };

/** Stato iniziale, o `null` se il puzzle non ha una soluzione legale (non si propone). */
export function iniziaPuzzle(p: Puzzle): StatoPuzzle | null {
  const s = soluzioneDelPuzzle(p);
  if ('error' in s) return null;
  return { puzzle: p, fenIniziale: s.fen, fen: s.fen, soluzione: s.line, passo: 0, errori: 0, esito: 'in-corso', lato: s.side };
}

const normalizza = (fen: string, uci: string): string => {
  try { return arroccoUciStandard(fen, uci); } catch { return uci; }
};

/** Puzzle di matto: tema `mate`, `mateIn1`, `mateIn2`... */
const puzzleDiMatto = (p: Puzzle): boolean => p.themes.some((t) => /^mate(In\d+)?$/.test(t));

/** Gioca la mossa di chi risolve (UCI standard, con la lettera della promozione). */
export function giocaPuzzle(s: StatoPuzzle, uci: string): Risposta {
  if (s.esito !== 'in-corso') return { tipo: 'illegale' };
  let dopo: string;
  try {
    dopo = applicaUci(s.fen, uci);
  } catch {
    return { tipo: 'illegale' };
  }
  const attesa = s.soluzione[s.passo]!;
  const ultima = s.passo === s.soluzione.length - 1;
  const mossa = normalizza(s.fen, uci);
  const giusta = mossa === normalizza(s.fen, attesa) || (ultima && puzzleDiMatto(s.puzzle) && caricaPosizione(dopo).isCheckmate());
  if (!giusta) {
    const errori = s.errori + 1;
    if (errori >= ERRORI_MASSIMI) return { tipo: 'fallito', stato: { ...s, errori, esito: 'fallito' } };
    return { tipo: 'sbagliata', stato: { ...s, errori } };
  }
  if (ultima) return { tipo: 'risolto', fenDopoMossa: dopo, stato: { ...s, fen: dopo, passo: s.passo + 1, esito: 'risolto' } };
  const risposta = s.soluzione[s.passo + 1]!;
  return { tipo: 'giusta', fenDopoMossa: dopo, risposta, stato: { ...s, fen: applicaUci(dopo, risposta), passo: s.passo + 2 } };
}

/** «Vedi la soluzione»: si riparte dalla posizione mostrata e si gioca tutta la soluzione (le stesse mosse della spiegazione). */
export function soluzioneDaMostrare(s: StatoPuzzle): { fen: string; mosse: string[] } {
  return { fen: s.fenIniziale, mosse: [...s.soluzione] };
}
