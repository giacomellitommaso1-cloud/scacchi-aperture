// Logica pura della scacchiera (nessun DOM): destinazioni legali, promozione, applicazione delle mosse.
// Ogni mossa passa da chess.js: una mossa illegale non esiste per questo modulo.
import { Chess } from 'chess.js';
import type { Move } from 'chess.js';
import { applicaUci, arroccoUciStandard } from '../core/chess';

export type Orientamento = 'bianco' | 'nero';
export type PezzoPromozione = 'q' | 'r' | 'b' | 'n';
export const PEZZI_PROMOZIONE: readonly PezzoPromozione[] = ['q', 'r', 'n', 'b'];

/** Mossa giocata dall'utente sulla scacchiera. */
export interface MossaUtente {
  /** UCI standard, con la lettera del pezzo se è una promozione (es. `e7e8q`). Arrocco: `e1g1`. */
  uci: string;
  /** SAN con lettere internazionali (es. `Nf3`). */
  san: string;
  da: string;
  a: string;
  promozione?: PezzoPromozione;
  fenPrima: string;
  fenDopo: string;
}

function carica(fen: string): Chess {
  return new Chess(fen);
}

/** `bianco` o `nero`: chi deve muovere. */
export function latoAlTratto(fen: string): Orientamento {
  return carica(fen).turn() === 'w' ? 'bianco' : 'nero';
}

/** Destinazioni legali per ogni casa di partenza (formato adatto a Chessground). */
export function destinazioni(fen: string): Map<string, string[]> {
  const mappa = new Map<string, string[]>();
  for (const m of carica(fen).moves({ verbose: true })) {
    const lista = mappa.get(m.from);
    if (!lista) mappa.set(m.from, [m.to]);
    else if (!lista.includes(m.to)) lista.push(m.to);
  }
  return mappa;
}

/** Vero se il re del lato al tratto è sotto scacco. */
export function inScacco(fen: string): boolean {
  return carica(fen).inCheck();
}

/** Vero se la mossa da->a è una promozione (serve scegliere il pezzo). */
export function richiedePromozione(fen: string, da: string, a: string): boolean {
  return carica(fen)
    .moves({ verbose: true })
    .some((m) => m.from === da && m.to === a && m.promotion !== undefined);
}

function trovaMossa(fen: string, da: string, a: string, promozione?: PezzoPromozione): { g: Chess; mossa: Move } | null {
  const g = carica(fen);
  const mossa = g.moves({ verbose: true }).find((m) => m.from === da && m.to === a && (m.promotion ?? undefined) === promozione);
  return mossa ? { g, mossa } : null;
}

/**
 * Gioca da->a (con la promozione, se serve). Restituisce `null` se la mossa è illegale
 * o se manca la scelta del pezzo per una promozione.
 */
export function giocaMossa(fen: string, da: string, a: string, promozione?: PezzoPromozione): MossaUtente | null {
  const trovata = trovaMossa(fen, da, a, promozione);
  if (!trovata) return null;
  const { g, mossa } = trovata;
  g.move(mossa);
  return {
    uci: `${mossa.from}${mossa.to}${mossa.promotion ?? ''}`,
    san: mossa.san,
    da: mossa.from,
    a: mossa.to,
    ...(mossa.promotion ? { promozione: mossa.promotion as PezzoPromozione } : {}),
    fenPrima: fen,
    fenDopo: g.fen(),
  };
}

/** Applica una mossa UCI (anche arrocco Chess960) e dà le case da evidenziare. Lancia se illegale. */
export function applicaMossaUci(fen: string, uci: string): { fen: string; da: string; a: string } {
  const standard = arroccoUciStandard(fen, uci);
  return { fen: applicaUci(fen, uci), da: standard.slice(0, 2), a: standard.slice(2, 4) };
}

/** Case da evidenziare per un UCI; `undefined` se il testo non è un UCI. */
export function caseDaUci(uci: string | undefined): [string, string] | undefined {
  const m = uci ? /^([a-h][1-8])([a-h][1-8])[qrbn]?$/.exec(uci) : null;
  return m ? [m[1]!, m[2]!] : undefined;
}

export function coloreChessground(o: Orientamento): 'white' | 'black' {
  return o === 'bianco' ? 'white' : 'black';
}

const NOMI_PEZZI: Record<string, string> = { K: 'Re', Q: 'Donna', R: 'Torre', B: 'Alfiere', N: 'Cavallo' };

/** Frase per i lettori di schermo, es. "Cavallo in f3", "Pedone in e4", "Arrocco corto". */
export function annuncioMossa(san: string): string {
  if (san.startsWith('O-O-O')) return 'Arrocco lungo';
  if (san.startsWith('O-O')) return 'Arrocco corto';
  const m = /^([KQRBN])?[a-h]?[1-8]?(x)?([a-h][1-8])(?:=([QRBN]))?/.exec(san);
  if (!m) return san;
  const pezzo = m[1] ? NOMI_PEZZI[m[1]]! : 'Pedone';
  const base = `${pezzo} ${m[2] ? 'prende in' : 'in'} ${m[3]}`;
  const promo = m[4] ? `, promosso a ${NOMI_PEZZI[m[4]]!.toLowerCase()}` : '';
  const fine = san.endsWith('#') ? '. Scacco matto' : san.endsWith('+') ? '. Scacco' : '';
  return base + promo + fine;
}

/** Lato della scacchiera: il multiplo di 8 px più grande che sta nello spazio, entro il massimo. */
export function latoScacchiera(disponibile: number, massimo = 640): number {
  const lato = Math.floor(Math.min(disponibile, massimo) / 8) * 8;
  return Math.max(lato, 0);
}
