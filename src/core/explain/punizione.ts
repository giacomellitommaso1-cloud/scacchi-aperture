// La punizione di un errore (V1-077): usata dalla pipeline (`errore-avversario`) e dalle confutazioni in allenamento (V1-076).
import { applicaUci, materiale, uciToSan } from '../chess';
import type { Color, Evaluation, Fact } from '../model';
import { ERROR_MIN_ADVANTAGE_CP } from '../params';
import { lineScore, povScore, sideToMove } from '../repertoire/score';
import { difesaDi } from './difesa';
import { esitoLinea, saldoQuiete } from './quiete';
import type { MaterialePerso } from './quiete';
import type { Punizione } from './templates';

/** Semimosse esaminate al massimo per dire che una linea cambia il materiale. */
export const MAX_SEMIMOSSE_MATERIALE = 8;

const fenDi = (key: string): string => `${key} 0 1`;
const netto = (fen: string, side: Color): number => {
  const m = materiale(fen);
  return side === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
};

/**
 * La punizione di un errore (V1-077): la prima mossa del motore da `q` è una presa e, in ogni punto delle prime semimosse della
 * linea, chi prende resta avanti di materiale rispetto a `q` (uno scambio alla pari non passa). Il saldo dichiarato è quello del
 * primo punto «tranquillo» ed è il minimo di quelle semimosse. La valutazione deve dare a chi prende almeno `ERROR_MIN_ADVANTAGE_CP`.
 */
export function punizioneDi(
  q: string, valutazione: Evaluation, effettiRisposta: readonly Extract<Fact, { type: 'effetto' }>[], presaPrima: Extract<Fact, { type: 'effetto' }> | undefined,
  perso: MaterialePerso | undefined,
): Punizione | undefined {
  const presa = effettiRisposta.find((f) => f.kind === 'cattura');
  const punteggio = lineScore(valutazione.pvs[0]!);
  const side = sideToMove(q);
  if (!presa || punteggio === undefined || povScore(punteggio, side) < ERROR_MIN_ADVANTAGE_CP) return undefined;
  const pv = valutazione.pvs[0]!.moves;
  if (pv[0] !== presa.uci) return undefined;
  const fens = [fenDi(q)];
  for (const m of pv.slice(0, MAX_SEMIMOSSE_MATERIALE + 1)) fens.push(applicaUci(fens[fens.length - 1]!, m));
  const saldi = fens.slice(1, MAX_SEMIMOSSE_MATERIALE + 1).map((f) => netto(f, side) - netto(fens[0]!, side));
  const minimo = Math.min(...saldi);
  if (!(minimo > 0)) return undefined;
  let n = 1;
  while (n < fens.length - 1 && n < pv.length && /[x=]/.test(uciToSan(fens[n]!, pv[n]!))) n++;
  if (saldi[n - 1] !== minimo) return undefined;
  const casa = presa.params['casa']!;
  const d = difesaDi(fenDi(q), casa);
  // Con le prese ancora possibili alla fine della linea la quantità non è certa: resta solo «guadagna materiale».
  const quiete = saldoQuiete(fens[n]!, side) - netto(fens[0]!, side);
  if (!(quiete > 0)) return undefined;
  const punti = Math.min(minimo, quiete);
  // «Guadagna materiale» solo se alla fine tranquilla della linea intera il guadagno c'è ancora, e chi ha sbagliato lo perde adesso.
  const inFondo = esitoLinea(fens[0]!, pv, side, netto(fens[0]!, side));
  const resta = inFondo !== undefined && inFondo >= punti && perso !== undefined && perso.netto >= punti;
  return {
    cattura: presa,
    materiale: { type: 'materiale', base: q, line: pv.slice(0, n), side, points: punti, ...(quiete !== minimo ? { minimo: true as const } : {}) },
    ...(d && d.difensori.length === 0 && d.senzaRicattura.length > 0 ? { indifeso: { type: 'statico', pos: q, kind: 'indifeso', params: { casa } } } : {}),
    ...(presaPrima ? { presaPrima } : {}),
    ...(resta ? {} : { nonResta: true as const }),
  };
}
