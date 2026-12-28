// Raccolta generale dei puzzle (SPEC_PUZZLE_V2 sezione 1, V2-003): parametri e scelta. Funzioni pure, senza rete né disco.
// La scelta non dipende dalle aperture né dall'ordine di lettura dell'archivio: stessi candidati, stessi puzzle.
import { PUZZLE_SELECTION } from '../../src/core/params';
import type { Puzzle } from '../../src/core/model';
import { confronta, fascia } from './puzzle';

export const ID_FONTE_GENERALE = 'lichess-puzzles-generale';

export const GENERALE = {
  /** Puzzle al massimo per fascia di 100 punti (400-2900). */
  perFascia: 2000,
  /** Candidati tenuti per (fascia, tema, fase, colore): i migliori per popolarità, giocate, id. */
  perCella: 60,
  /** Peso massimo di un file (byte compressi). */
  byteFile: 400 * 1024,
  /** Obiettivo per tutta la raccolta (byte compressi). */
  byteTotali: 5 * 1024 * 1024,
} as const;

/** Temi dell'archivio che descrivono fase, lunghezza, origine o esito: non sono un «tipo» di problema e non guidano il bilanciamento. */
export const TEMI_DESCRITTIVI: ReadonlySet<string> = new Set([
  'opening', 'middlegame', 'endgame', 'oneMove', 'short', 'long', 'veryLong',
  'master', 'masterVsMaster', 'superGM', 'crushing', 'advantage', 'equality', 'mix', 'playerGames',
]);
const TEMI_DIFESA: ReadonlySet<string> = new Set(['defensiveMove']);
const TEMI_POSIZIONALI: ReadonlySet<string> = new Set([
  'advancedPawn', 'exposedKing', 'kingsideAttack', 'queensideAttack', 'quietMove', 'zugzwang',
]);

export const GRUPPI = ['matti', 'tattica', 'finali', 'difesa', 'posizionali', 'altro'] as const;
export type Gruppo = (typeof GRUPPI)[number];
/** Tema fittizio di chi ha solo temi descrittivi. */
export const SENZA_TEMA = '-';

export function gruppoDelTema(t: string): Gruppo {
  if (t === SENZA_TEMA) return 'altro';
  if (/^mate|Mate$/.test(t)) return 'matti';
  if (/Endgame$/.test(t)) return 'finali';
  if (TEMI_DIFESA.has(t)) return 'difesa';
  if (TEMI_POSIZIONALI.has(t)) return 'posizionali';
  return 'tattica';
}

/** Temi che contano per il bilanciamento (mai vuoto). */
export function temiGuida(themes: readonly string[]): string[] {
  const t = themes.filter((x) => !TEMI_DESCRITTIVI.has(x));
  return t.length > 0 ? t : [SENZA_TEMA];
}

/** Cella di bilanciamento: fase di gioco e colore di chi risolve (l'opposto di chi muove nella FEN dell'archivio). */
export function cella(p: { fen: string; themes: readonly string[] }): string {
  const fase = p.themes.includes('opening') ? 'apertura' : p.themes.includes('endgame') ? 'finale' : 'mediogioco';
  return `${fase}:${p.fen.split(' ')[1] === 'w' ? 'nero' : 'bianco'}`;
}

/** Fascia della raccolta generale (400..2900) o null. */
export const fasciaGenerale = (rating: number): number | null => fascia(rating, PUZZLE_SELECTION.maxRating);
export const nomeFile = (rating: number): string => `g-${rating}`;

interface Ordinabile { id: string; popularity: number; plays: number }

/** Secchi ordinati con inserimento binario: per ogni chiave i migliori `max` secondo `confronta`. */
export class Migliori<T extends Ordinabile> {
  private readonly m = new Map<string, T[]>();
  constructor(private readonly max: number = GENERALE.perCella) {}
  inserisci(chiave: string, x: T): void {
    let l = this.m.get(chiave);
    if (!l) this.m.set(chiave, (l = []));
    if (l.length >= this.max && confronta(x, l[l.length - 1]!) >= 0) return;
    let a = 0, b = l.length;
    while (a < b) {
      const c = (a + b) >> 1;
      if (confronta(x, l[c]!) < 0) b = c; else a = c + 1;
    }
    l.splice(a, 0, x);
    if (l.length > this.max) l.pop();
  }
  /** Gli elementi tenuti, una volta sola ciascuno, in ordine di id. */
  distinti(): T[] {
    const u = new Map<string, T>();
    for (const l of this.m.values()) for (const x of l) u.set(x.id, x);
    return [...u.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  }
}

const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/**
 * Scelta di una fascia. A turno ogni gruppo (matti, tattica, finali, difesa, posizionali, altro) prende un puzzle; dentro il
 * gruppo i temi si alternano, e dentro il tema si alternano le celle fase/colore; in ogni cella vale l'ordine `confronta`.
 * Un gruppo, tema o cella esaurito si salta: dove l'archivio non basta si prende ciò che c'è. Nessun puzzle due volte.
 * `accetta` si chiama solo sui puzzle che stanno per essere scelti; chi è rifiutato lascia il posto al successivo.
 */
export function scegliFascia<T extends Puzzle>(candidati: readonly T[], accetta: (p: T) => boolean = () => true, max: number = GENERALE.perFascia): T[] {
  // gruppo -> tema -> cella -> coda
  const albero = new Map<Gruppo, Map<string, Map<string, T[]>>>();
  for (const p of [...candidati].sort(confronta)) {
    const c = cella(p);
    for (const t of temiGuida(p.themes)) {
      const g = gruppoDelTema(t);
      if (!albero.has(g)) albero.set(g, new Map());
      const temi = albero.get(g)!;
      if (!temi.has(t)) temi.set(t, new Map());
      const celle = temi.get(t)!;
      if (!celle.has(c)) celle.set(c, []);
      celle.get(c)!.push(p);
    }
  }
  const visti = new Set<string>();
  const scelti: T[] = [];
  interface Coda { elementi: T[]; i: number }
  /** Giro a turno: restituisce il prossimo puzzle accettato tra più fonti, o undefined se sono tutte finite. */
  const turno = (fonti: (() => T | undefined)[]): (() => T | undefined) => {
    let k = 0;
    return () => {
      while (fonti.length > 0) {
        k %= fonti.length;
        const x = fonti[k]!();
        if (x !== undefined) { k++; return x; }
        fonti.splice(k, 1);
      }
      return undefined;
    };
  };
  const daCoda = (q: Coda) => (): T | undefined => {
    while (q.i < q.elementi.length) {
      const x = q.elementi[q.i++]!;
      if (visti.has(x.id)) continue;
      visti.add(x.id);
      if (accetta(x)) return x;
    }
    return undefined;
  };
  const prossimo = turno(GRUPPI.filter((g) => albero.has(g)).map((g) => turno(
    [...albero.get(g)!].sort(([a], [b]) => cmp(a, b)).map(([, celle]) => turno(
      [...celle].sort(([a], [b]) => cmp(a, b)).map(([, l]) => daCoda({ elementi: l, i: 0 })),
    )),
  )));
  while (scelti.length < max) {
    const x = prossimo();
    if (x === undefined) break;
    scelti.push(x);
  }
  return scelti;
}

export interface VoceFascia { rating: number; file: string; count: number }
export interface IndiceGenerale { src: string; count: number; bands: VoceFascia[]; themes: Record<string, number> }

/** Quante volte compare ogni tema (un puzzle conta per ciascuno dei suoi temi). Chiavi in ordine alfabetico. */
export function contaTemi(puzzle: readonly { themes: readonly string[] }[]): Record<string, number> {
  const o = new Map<string, number>();
  for (const p of puzzle) for (const t of p.themes) o.set(t, (o.get(t) ?? 0) + 1);
  return Object.fromEntries([...o].sort(([a], [b]) => cmp(a, b)));
}
