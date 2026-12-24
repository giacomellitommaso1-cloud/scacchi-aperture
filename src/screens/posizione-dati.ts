// Logica della schermata Posizione (V1-040): trasforma i record di `public/data/pos` in ciò che si mostra.
// Nessun testo né giudizio scacchistico: solo dati letti, o tolti quando non valgono per l'utente (Regola n.1).
import { applicaUci, uciToSan } from '../core/chess';
import type { Evaluation, Explanation, Level, LevelStats } from '../core/model/types';
import { MIN_GAMES_MOVE, MIN_GAMES_POSITION } from '../core/params';
import type { DatoValutazione } from '../ui/valutazione';

/** Lunghezza massima, in semimosse, di una linea mostrata come chip. */
export const SEMIMOSSE_LINEA = 8;
export const LINEE_CONCRETE = 3;

export interface RigaMossa {
  uci: string;
  san: string;
  /** Quota delle partite della fascia, da 0 a 100; `null` = campione troppo piccolo («Poche partite»). */
  percento: number | null;
}

export function sanSicura(fen: string, uci: string): string | null {
  try { return uciToSan(fen, uci); } catch { return null; }
}

/** Mosse più giocate, dalla più frequente. Una mossa non legale nella posizione non si mostra. */
export function righeMosse(fen: string, stats: LevelStats): RigaMossa[] {
  return [...stats.moves]
    .sort((a, b) => b.games - a.games)
    .flatMap((m) => {
      const san = sanSicura(fen, m.uci);
      if (san === null) return [];
      const poche = stats.games < MIN_GAMES_POSITION || m.games < MIN_GAMES_MOVE;
      return [{ uci: m.uci, san, percento: poche ? null : (100 * m.games) / stats.games }];
    });
}

export const testoPercento = (p: number): string => (p < 0.5 ? '<1%' : `${Math.round(p)}%`);

export function datoValutazione(v: { cp?: number; mate?: number } | undefined): DatoValutazione | null {
  if (!v) return null;
  if (v.mate !== undefined) return { matto: v.mate };
  return v.cp !== undefined ? { cp: v.cp } : null;
}

/** Valutazione di una mossa: quella della posizione che si raggiunge (la stessa che si vede giocandola), altrimenti la linea del motore. */
export function valutazioneMossa(dopo: Evaluation | undefined, qui: Evaluation | undefined, uci: string): DatoValutazione | null {
  return datoValutazione(dopo?.pvs[0]) ?? datoValutazione(qui?.pvs.find((pv) => pv.moves[0] === uci));
}

export interface LineaMotore {
  fen: string;
  mosse: { uci: string; san: string }[];
  valutazione: DatoValutazione | null;
}

/** La linea fino alla prima mossa non legale (non dovrebbe esserci), al massimo `SEMIMOSSE_LINEA`. */
function linea(fen: string, pv: Evaluation['pvs'][number]): LineaMotore | null {
  const mosse: LineaMotore['mosse'] = [];
  let f = fen;
  for (const uci of pv.moves.slice(0, SEMIMOSSE_LINEA)) {
    const san = sanSicura(f, uci);
    if (san === null) break;
    mosse.push({ uci, san });
    f = applicaUci(f, uci);
  }
  return mosse.length > 0 ? { fen, mosse, valutazione: datoValutazione(pv) } : null;
}

/** «Alternative» (DESIGN 4.8): le altre linee dell'analisi della posizione da cui è partita la mossa `giocata`. */
export function alternative(fenPrima: string, prima: Evaluation | undefined, giocata: string): LineaMotore[] {
  return (prima?.pvs ?? []).filter((pv) => pv.moves[0] !== giocata).flatMap((pv) => linea(fenPrima, pv) ?? []);
}

/** «Linee concrete»: come può continuare la posizione mostrata, secondo la sua analisi. */
export function lineeConcrete(fen: string, qui: Evaluation | undefined): LineaMotore[] {
  return (qui?.pvs ?? []).slice(0, LINEE_CONCRETE).flatMap((pv) => linea(fen, pv) ?? []);
}

/**
 * Le frasi con frequenze o risultati valgono solo per la fascia per cui sono state scritte: a un altro livello si tolgono.
 * Se non resta testo la spiegazione non c'è (`null`). Se un fatto di un'altra fascia non è legato a nessuna frase,
 * non si sa cosa togliere e si scarta tutto.
 */
export function spiegazionePerLivello(e: Explanation | undefined, livello: Level): Explanation | null {
  if (!e) return null;
  const estranei = e.facts.flatMap((f, i) => ('level' in f && f.level !== undefined && f.level !== livello ? [i + 1] : []));
  if (estranei.length === 0) return e;
  if (!estranei.every((n) => e.base.includes(`[[f:${n}]]`) || e.deep.includes(`[[f:${n}]]`))) return null;
  const pulisci = (testo: string): string =>
    testo
      .split(/\n\s*\n/)
      .map((p) => p.split(/(?<=\]\]\.)\s+/).filter((frase) => !estranei.some((n) => frase.includes(`[[f:${n}]]`))).join(' '))
      .filter((p) => p !== '')
      .join('\n\n');
  const base = pulisci(e.base);
  const deep = pulisci(e.deep);
  return base !== '' && deep !== '' ? { ...e, base, deep } : null;
}
