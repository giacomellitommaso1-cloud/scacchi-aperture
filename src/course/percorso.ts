// Ordine delle lezioni, avanzamento e posizione da mostrare in ogni passo (V1-057). Funzioni pure.
import type { CourseProgress, Lesson, Step } from '../core/model';
import { dopoMossa } from './esempio';

export type Modulo = Lesson['module'];
export const MODULI: readonly { id: Modulo; titolo: string }[] = [
  { id: 'basi', titolo: 'Basi' },
  { id: 'tattica', titolo: 'Tattica' },
  { id: 'principi', titolo: 'Principi' },
];

const posto = (m: Modulo): number => MODULI.findIndex((x) => x.id === m);

export const ordinaLezioni = (l: readonly Lesson[]): Lesson[] =>
  [...l].sort((a, b) => posto(a.module) - posto(b.module) || a.order - b.order || (a.id < b.id ? -1 : 1));

export type Avanzamento = ReadonlyMap<string, CourseProgress>;

export const completata = (a: Avanzamento, id: string): boolean => a.get(id)?.state === 'completata';

/** La lezione da «Continua»: la prima lasciata a metà, altrimenti la prima non completata. */
export function daContinuare(lezioni: readonly Lesson[], a: Avanzamento): Lesson | undefined {
  const ordinate = ordinaLezioni(lezioni);
  return ordinate.find((l) => a.get(l.id)?.state === 'in-corso') ?? ordinate.find((l) => !completata(a, l.id));
}

/** La lezione che viene dopo nell'ordine del corso. */
export function successiva(lezioni: readonly Lesson[], id: string): Lesson | undefined {
  const ordinate = ordinaLezioni(lezioni);
  const i = ordinate.findIndex((l) => l.id === id);
  return i < 0 ? undefined : ordinate[i + 1];
}

/** Passo (da 0) da cui si riprende: quello salvato; una lezione completata si rilegge dall'inizio. */
export function passoIniziale(l: Lesson, p: CourseProgress | undefined): number {
  if (!p || p.state === 'completata') return 0;
  return Math.max(0, Math.min(l.steps.length - 1, p.step ?? 0));
}

export interface PosizioneConcetto {
  fen: string;
  /** Ultima mossa da evidenziare; assente con la posizione di partenza. */
  mossa?: string;
  lato: 'w' | 'b';
  /** Da dire all'utente se la scacchiera non mostra la mossa che ha giocato. */
  cambio?: 'altra-mossa' | 'partenza';
}

/**
 * Scacchiera di un passo «concetto»: segue l'esempio precedente. Il campo `mostra` del concetto sceglie la posizione di partenza
 * ("prima") o quella dopo una mossa di `expect`; senza, la mossa giocata dall'utente o la prima di `expect`.
 * `null` se non c'è un esempio prima.
 */
export function posizioneDelConcetto(passi: readonly Step[], indice: number, giocate: (i: number) => string | undefined): PosizioneConcetto | null {
  const concetto = passi[indice];
  const mostra = concetto?.type === 'concetto' ? concetto.mostra : undefined;
  for (let i = indice - 1; i >= 0; i--) {
    const p = passi[i]!;
    if (p.type === 'esercizi') return null;
    if (p.type !== 'esempio') continue;
    const salvata = giocate(i);
    const giocata = salvata !== undefined && p.expect.includes(salvata) ? salvata : undefined;
    const lato = p.fen.split(' ')[1] === 'b' ? 'b' : 'w';
    if (mostra === 'prima') return { fen: p.fen, lato, ...(giocata === undefined ? {} : { cambio: 'partenza' }) };
    const mossa = mostra ?? giocata ?? p.expect[0]!;
    const fen = dopoMossa(p.fen, mossa);
    if (fen === null) return null;
    return { fen, mossa, lato, ...(giocata === undefined || giocata === mossa ? {} : { cambio: 'altra-mossa' }) };
  }
  return null;
}
