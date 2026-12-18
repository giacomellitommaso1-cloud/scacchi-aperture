// Mosse e posizioni legali (V3). Usa chess.js e la chiave di `core/chess`: nessuna regola di scacchi scritta qui.
// Le mosse devono essere UCI standard: l'arrocco è "e1g1", non "e1h1" (chess.js lo rifiuta).
import { Chess } from 'chess.js';
import { positionKey } from '../../../src/core/chess';
import { accorcia } from './tipi';

export const POSIZIONE_INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const UCI_RE = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/;

/** Istanza di chess.js dalla FEN, o `undefined` se la FEN non si carica. */
export function caricaFen(fen: string): Chess | undefined {
  try {
    return new Chess(fen);
  } catch {
    return undefined;
  }
}

/** Vero se la chiave (4 campi) è normalizzata da `positionKey` e la posizione si carica. */
export function chiaveValida(key: string): boolean {
  try {
    return positionKey(`${key} 0 1`) === key;
  } catch {
    return false;
  }
}

/** Gioca una mossa UCI standard sull'istanza. Vero se è legale (e la promozione è quella scritta). */
export function giocaUci(g: Chess, uci: string): boolean {
  const m = UCI_RE.exec(uci);
  if (!m) return false;
  const promo = m[3];
  try {
    const mossa = g.move({ from: m[1]!, to: m[2]!, promotion: promo });
    return (mossa.promotion ?? undefined) === promo;
  } catch {
    return false;
  }
}

export type Sequenza = { ok: true; fen: string } | { ok: false; motivo: string };

/** Gioca una sequenza di mosse UCI da una FEN; dice la prima mossa illegale. */
export function sequenza(fen: string, mosse: readonly unknown[]): Sequenza {
  const g = caricaFen(fen);
  if (!g) return { ok: false, motivo: 'posizione di partenza non valida' };
  for (let i = 0; i < mosse.length; i++) {
    const uci = mosse[i];
    if (typeof uci !== 'string' || !giocaUci(g, uci)) {
      return { ok: false, motivo: `mossa ${i + 1} "${accorcia(uci, 12)}" illegale` };
    }
  }
  return { ok: true, fen: g.fen() };
}

/** FEN completa da una chiave (con mezzamossa e numero neutri). */
export const fenDaChiave = (key: string): string => `${key} 0 1`;

/** Chiave della posizione in cui muove l'altro lato (per l'analisi "cosa minaccia"). */
export function chiaveAltroLato(key: string): string {
  const [pl, lato, cast] = key.split(' ');
  return `${pl} ${lato === 'w' ? 'b' : 'w'} ${cast} -`;
}

/** FEN dopo una mossa (anche in forma di sequenza di una sola mossa), o `undefined` se illegale. */
export function fenDopo(key: string, uci: string): string | undefined {
  const r = sequenza(fenDaChiave(key), [uci]);
  return r.ok ? r.fen : undefined;
}

/** Chiave normalizzata e riconoscibile; restituisce il motivo, o `undefined` se va bene. */
export function motivoChiave(key: unknown): string | undefined {
  if (typeof key !== 'string') return 'chiave mancante o non testuale';
  if (!chiaveValida(key)) return `chiave "${accorcia(key, 60)}" non normalizzata o posizione non valida (la chiave deve coincidere con positionKey)`;
  return undefined;
}

/** Gioca una mossa in UCI standard (come `giocaUci`) o in SAN (come la scrive chess.js). Vero se è legale. */
export function giocaMossa(g: Chess, mossa: string): boolean {
  if (UCI_RE.test(mossa)) return giocaUci(g, mossa);
  try {
    return g.move(mossa) !== null;
  } catch {
    return false;
  }
}

/** Come `sequenza`, ma accetta le mosse in UCI o in SAN (per le mosse attese degli esempi del corso). */
export function sequenzaMiste(fen: string, mosse: readonly unknown[]): Sequenza {
  const g = caricaFen(fen);
  if (!g) return { ok: false, motivo: 'posizione di partenza non valida' };
  for (let i = 0; i < mosse.length; i++) {
    const m = mosse[i];
    if (typeof m !== 'string' || !giocaMossa(g, m)) {
      return { ok: false, motivo: `mossa ${i + 1} "${accorcia(m, 12)}" illegale` };
    }
  }
  return { ok: true, fen: g.fen() };
}
