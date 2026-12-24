// «Senza difensori» e «non può essere ripreso» sono due cose diverse (Regola n.1, V1-077): la prima dice che nessun pezzo del
// proprietario batte quella casa; la seconda che esiste una cattura legale dopo la quale non c'è nessuna ricattura legale.
// Il motivo («la presa darebbe scacco», «difende solo il re») si dice solo quando la scacchiera lo dimostra.
import { Chess, type Square } from 'chess.js';
import { attacchiDifese, caricaPosizione } from '../chess';

export type MotivoRicattura = '' | 'scacco' | 'solo-re';
export interface Difesa {
  /** Case dei pezzi del proprietario che battono la casa (anche se inchiodati, re compreso). */
  difensori: string[];
  /** Attaccanti con una cattura legale senza ricattura legale (la presa en passant non conta). */
  senzaRicattura: { da: string; motivo: MotivoRicattura }[];
}

/** Perché dopo la cattura `da`x`casa` il proprietario non riprende. */
function motivo(fen: string, da: string, casa: string, difensori: readonly string[]): MotivoRicattura {
  const g = new Chess(fen, { skipValidation: true });
  const p = g.get(casa as Square)!;
  const chi = g.get(da as Square)!;
  const scaccoPrima = reAttaccato(g, p.color);
  g.remove(da as Square);
  g.remove(casa as Square);
  g.put({ type: chi.type, color: chi.color }, casa as Square);
  if (!scaccoPrima && reAttaccato(g, p.color)) return 'scacco';
  if (difensori.length > 0 && difensori.every((d) => g.get(d as Square)?.type === 'k') && g.isAttacked(casa as Square, chi.color)) return 'solo-re';
  return '';
}
function reAttaccato(g: Chess, c: 'w' | 'b'): boolean {
  const re = g.board().flat().find((q) => q && q.type === 'k' && q.color === c);
  return !!re && g.isAttacked(re.square, c === 'w' ? 'b' : 'w');
}

/** Il calcolo è puro e costoso (tutta la scacchiera): generatore e verificatore lo chiedono più volte. */
const MEMORIA = new Map<string, Difesa | undefined>();

/** `undefined` se la casa è vuota, c'è un re o le ricatture non sono determinabili. */
export function difesaDi(posizione: string, casa: string): Difesa | undefined {
  const chiave = `${posizione}|${casa}`;
  if (MEMORIA.has(chiave)) return MEMORIA.get(chiave);
  const r = calcola(posizione, casa);
  if (MEMORIA.size >= 500) MEMORIA.clear();
  MEMORIA.set(chiave, r);
  return r;
}

function calcola(posizione: string, casa: string): Difesa | undefined {
  const fen = caricaPosizione(posizione.split(' ').length > 4 ? posizione : `${posizione} 0 1`).fen();
  const x = attacchiDifese(fen).find((a) => a.casa === casa);
  if (!x || x.pezzo === 'k' || !x.determinabile) return undefined;
  const g = new Chess(fen, { skipValidation: true });
  const p = g.get(casa as Square)!;
  const difensori = g.attackers(casa as Square, p.color).map(String).sort();
  const senzaRicattura = x.attaccanti
    .filter((da) => (x.ricatturePerAttaccante[da]?.length ?? 0) === 0)
    // Presa en passant (pedone sulla stessa traversa): dire che il pezzo è indifeso o non ripreso confonderebbe.
    .filter((da) => !(x.pezzo === 'p' && g.get(da as Square)?.type === 'p' && da[1] === casa[1]))
    .map((da) => ({ da, motivo: motivo(fen, da, casa, difensori) }));
  return { difensori, senzaRicattura };
}
