// Spiegazione automatica della soluzione di un puzzle (V1-052, SPEC 3.11; spostata in core da V1-072). Non scrive nessun testo: costruisce i FATTI
// dalla soluzione dell'archivio (`soluzione`, `tema`, `materiale` rigiocato con chess.js, `matto` secondo chess.js) e chiede a
// `generaSpiegazione` il testo, che passa sempre da `verifyExplanation`. Se i fatti non bastano: nessuna spiegazione.
// Sta in `core` perché l'app (src/puzzles) e `npm run validate` (scripts/lib) usano lo stesso codice (SPEC 2).
import { caricaPosizione, positionKey } from '../chess';
import type { Explanation, Puzzle } from '../model';
import { casaRicatturabile, playLine, saldoDopoRisposta, soluzioneDelPuzzle } from './facts';
import type { ExplainData } from './facts';
import type { Lexicon } from './lexicon';
import { THEME_IT, generaSpiegazione } from './templates';
import type { FattiSpiegazione } from './templates';

export function datiPuzzle(p: Puzzle): ExplainData {
  return { position: () => undefined, puzzle: (id) => (id === p.id ? p : undefined) };
}

/** Fatti della soluzione di un puzzle, o `null` se la soluzione dell'archivio non è legale. */
export function fattiDelPuzzle(p: Puzzle, temaLezione?: string): FattiSpiegazione | null {
  const s = soluzioneDelPuzzle(p);
  if ('error' in s) return null;
  const fin = playLine(s.fen, s.line);
  if ('error' in fin) return null;
  const fatti: FattiSpiegazione = { soluzione: { type: 'soluzione', puzzleId: p.id, line: s.line, src: p.src } };
  // Da una lezione si nomina il suo tema, se il puzzle ce l'ha. Se i modelli non hanno il nome di quel tema (i matti) non se ne
  // nomina un altro: la frase sul matto viene già dal fatto `matto`.
  const scelto = temaLezione !== undefined && p.themes.includes(temaLezione) ? temaLezione : undefined;
  const tema = (scelto !== undefined ? [scelto] : p.themes).find((t) => Object.hasOwn(THEME_IT, t));
  if (tema) fatti.tema = { type: 'tema', puzzleId: p.id, theme: tema };
  if (s.line.length % 2 === 1 && caricaPosizione(fin.fen).isCheckmate()) {
    fatti.matto = { type: 'matto', base: s.key, side: s.side, inN: (s.line.length + 1) / 2, puzzleId: p.id };
  }
  // Se la soluzione finisce con il matto il materiale non conta: la frase sarebbe ridondante.
  // Se finisce con una cattura ricatturabile il saldo non si prova (stessa regola di `verifyFact`): nessun fatto materiale (V1-072).
  const delta = fatti.matto || casaRicatturabile(s.fen, s.line) !== undefined ? 0 : saldoDopoRisposta(s.fen, fin.fen, s.side);
  if (delta > 0 && delta <= 100) fatti.materiale = { type: 'materiale', base: s.key, line: s.line, side: s.side, points: delta, puzzleId: p.id };
  return fatti;
}

/** La spiegazione della soluzione, o `null` ("analisi non disponibile") se i fatti non bastano o la verifica la rifiuta. */
export function spiegaPuzzle(p: Puzzle, lessico: Lexicon, temaLezione?: string): Explanation | null {
  const fatti = fattiDelPuzzle(p, temaLezione);
  const s = soluzioneDelPuzzle(p);
  if (!fatti || 'error' in s) return null;
  const r = generaSpiegazione('puzzle', fatti, { pos: positionKey(s.fen), move: s.line[0]!, data: datiPuzzle(p), lexicon: lessico, src: [p.src] });
  return r.ok ? r.spiegazione : null;
}
