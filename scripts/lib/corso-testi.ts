// Controlli sui testi delle lezioni, usati dalle prove dei moduli Tattica e Principi: legano le frasi alla scacchiera.
import { Chess } from 'chess.js';
import type { Color, PieceSymbol, Square } from 'chess.js';
import { uciDi } from './corso-controlli';

/** Come `!`, ma con un errore che dice che cosa manca (file rotto). */
export function trova<V>(x: V | null | undefined, cosa: string): V {
  if (x === null || x === undefined) throw new Error(cosa);
  return x;
}

/** Parole di giudizio che nessun dato del corso dimostra. */
const GIUDIZI = ['vince', 'decisiv', 'imparabile', 'forzat', 'migliore', 'miglior '] as const;
export const giudizi = (testo: string): string[] => GIUDIZI.filter((w) => testo.toLowerCase().includes(w));

/** Case citate in un testo, senza doppioni, in ordine alfabetico. */
export const caseCitate = (testo: string): string[] => [...new Set(testo.match(/\b[a-h][1-8]\b/g) ?? [])].sort();

/** La posizione data e quelle che si ottengono giocando una dopo l'altra le mosse della linea. */
export function posizioniLungo(fen: string, linea: readonly string[] = []): string[] {
  const g = new Chess(fen);
  return [fen, ...linea.map((m) => { g.move(uciDi(m)); return g.fen(); })];
}

const PEZZI: Record<string, PieceSymbol> = { re: 'k', donna: 'q', torre: 'r', alfiere: 'b', cavallo: 'n', pedone: 'p' };

/** Frasi «<pezzo> [bianco|nero] [è] in <casa>» del testo che non sono vere in nessuna delle posizioni date. */
export function pezziFuoriPosto(testo: string, posizioni: readonly string[]): string[] {
  const scacchiere = posizioni.map((f) => new Chess(f));
  const frasi = testo.matchAll(/\b(re|donna|torre|alfiere|cavallo|pedone)(?: (bianc[oa]|ner[oa]))?(?: è)? in ([a-h][1-8])\b/gi);
  return [...frasi].filter((m) => {
    const tipo = PEZZI[m[1]!.toLowerCase()];
    const colore: Color | undefined = m[2] === undefined ? undefined : m[2].startsWith('bianc') ? 'w' : 'b';
    return !scacchiere.some((g) => {
      const p = g.get(m[3] as Square) ?? null;
      return p !== null && p !== undefined && p.type === tipo && (colore === undefined || p.color === colore);
    });
  }).map((m) => m[0].toLowerCase());
}
