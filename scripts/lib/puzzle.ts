// data:puzzle (SPEC 3.11): funzioni pure per leggere, filtrare, collegare e scegliere i puzzle dell'archivio.
import { createHash } from 'node:crypto';
import { PUZZLE_DIFFICULTY, PUZZLE_FILTER, PUZZLE_OPENING_TAG_MAX_MOVE, PUZZLE_SELECTION } from '../../src/core/params';

export const COLONNE = ['PuzzleId', 'FEN', 'Moves', 'Rating', 'RatingDeviation', 'Popularity', 'NbPlays', 'Themes', 'GameUrl', 'OpeningTags', 'DailyDate'] as const;

export interface RigaPuzzle {
  id: string;
  fen: string;
  moves: string[];
  rating: number;
  rd: number;
  popularity: number;
  plays: number;
  themes: string[];
  tagsGrezzi: string[];
  mossaFen: number;
  rowHash: string;
}

export const sha1 = (testo: string): string => createHash('sha1').update(testo).digest('hex');

/** Controlla l'intestazione: errore esplicito se l'archivio cambia formato. */
export function controllaIntestazione(riga: string): void {
  const atteso = COLONNE.join(',');
  if (riga !== atteso) throw new Error(`Intestazione dell'archivio puzzle inattesa: "${riga.slice(0, 200)}" (attesa "${atteso}")`);
}

const intero = (s: string, nome: string, riga: string): number => {
  if (!/^-?\d+$/.test(s)) throw new Error(`Campo ${nome} non numerico ("${s}") nella riga "${riga.slice(0, 120)}"`);
  return Number(s);
};

/** Una riga dell'archivio (10 campi, nessuna virgoletta). Errore se il formato non è quello atteso. */
export function leggiRiga(riga: string): RigaPuzzle {
  const c = riga.split(',');
  if (c.length !== COLONNE.length) throw new Error(`Riga con ${c.length} campi invece di ${COLONNE.length}: "${riga.slice(0, 120)}"`);
  const [id, fen, moves, rating, rd, popularity, plays, themes, , tags] = c as string[] as [string, string, string, string, string, string, string, string, string, string, string];
  if (!/^[A-Za-z0-9]{3,12}$/.test(id)) throw new Error(`PuzzleId non valido: "${id}"`);
  const mossaFen = Number(fen.split(' ')[5]);
  if (!Number.isInteger(mossaFen) || mossaFen < 1) throw new Error(`FEN senza numero di mossa valido (puzzle ${id})`);
  const m = moves.split(' ').filter((x) => x !== '');
  if (m.length < 2) throw new Error(`Puzzle ${id}: meno di 2 mosse`);
  return {
    id, fen, moves: m, rating: intero(rating, 'Rating', riga), rd: intero(rd, 'RatingDeviation', riga),
    popularity: intero(popularity, 'Popularity', riga), plays: intero(plays, 'NbPlays', riga),
    themes: themes.split(' ').filter((x) => x !== ''), tagsGrezzi: tags.split(' ').filter((x) => x !== ''), mossaFen, rowHash: sha1(riga),
  };
}

/** Filtro di qualità (SPEC 3.11). */
export const passaFiltro = (r: RigaPuzzle): boolean => r.rd <= PUZZLE_FILTER.maxRd && r.popularity >= PUZZLE_FILTER.minPopularity && r.plays >= PUZZLE_FILTER.minPlays;

/** Normalizzazione dei nomi (uguale a quella misurata in V1-010): apostrofi tolti, non alfanumerici in "_", minuscole. */
export const normalizza = (s: string): string => s.replace(/['’]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '').toLowerCase();

export interface IndiceFamiglie {
  /** nome normalizzato (di una variante o di una famiglia) -> famiglie (nomi come in chess-openings) */
  perNome: Map<string, string[]>;
  /** famiglia -> identificativo del file */
  slug: Map<string, string>;
}

export function costruisciIndice(aperture: readonly { name: string; family: string }[]): IndiceFamiglie {
  const perNome = new Map<string, Set<string>>();
  const aggiungi = (nome: string, fam: string): void => {
    const k = normalizza(nome);
    if (k === '') return;
    if (!perNome.has(k)) perNome.set(k, new Set());
    perNome.get(k)!.add(fam);
  };
  for (const o of aperture) {
    aggiungi(o.name, o.family);
    aggiungi(o.family, o.family);
  }
  const famiglie = [...new Set(aperture.map((o) => o.family))].sort();
  const slug = new Map<string, string>();
  const usati = new Map<string, string>();
  for (const f of famiglie) {
    const s = normalizza(f);
    if (s === '') throw new Error(`Famiglia senza identificativo: "${f}"`);
    if (usati.has(s)) throw new Error(`Due famiglie con lo stesso identificativo "${s}": "${usati.get(s)}" e "${f}"`);
    usati.set(s, f);
    slug.set(f, s);
  }
  return { perNome: new Map([...perNome].map(([k, v]) => [k, [...v].sort()])), slug };
}

/**
 * Famiglie di un tag: corrispondenza esatta con un nome di chess-openings; per i tag "<nome>_Other_variations"
 * (voce generica dell'archivio puzzle) si cerca il nome senza il suffisso, sempre tra i nomi di chess-openings.
 */
export function famiglieDelTag(tag: string, idx: IndiceFamiglie): string[] | undefined {
  const k = normalizza(tag);
  return idx.perNome.get(k) ?? (k.endsWith('_other_variations') ? idx.perNome.get(k.slice(0, -'_other_variations'.length)) : undefined);
}

/** Famiglie collegate ai tag (solo puzzle iniziati prima della mossa 20); `riconosciuti` e `totali` contano i tag. */
export function collega(r: RigaPuzzle, idx: IndiceFamiglie): { tags: string[]; famiglie: string[]; riconosciuti: number; ignorati: boolean } {
  if (r.tagsGrezzi.length === 0) return { tags: [], famiglie: [], riconosciuti: 0, ignorati: false };
  if (r.mossaFen >= PUZZLE_OPENING_TAG_MAX_MOVE) return { tags: [], famiglie: [], riconosciuti: 0, ignorati: true };
  const fam = new Set<string>();
  let riconosciuti = 0;
  for (const t of r.tagsGrezzi) {
    const f = famiglieDelTag(t, idx);
    if (f) {
      riconosciuti++;
      for (const x of f) fam.add(x);
    }
  }
  return { tags: r.tagsGrezzi, famiglie: [...fam].sort(), riconosciuti, ignorati: false };
}

/** Inizio della fascia larga 100 punti, o null se fuori da 400-2999. */
export function fascia(rating: number, massimo: number = PUZZLE_SELECTION.maxRating): number | null {
  const { minRating, bandWidth } = PUZZLE_SELECTION;
  if (rating < minRating) return null;
  const f = minRating + Math.floor((rating - minRating) / bandWidth) * bandWidth;
  return f > massimo ? null : f;
}

export type Difficolta = 'easy' | 'medium' | 'hard';
/** Difficoltà rispetto al centro `c` del livello (SPEC 3.11); null se fuori da tutte e tre. */
export function difficolta(rating: number, centro: number): Difficolta | null {
  const { easyFrom, mediumFrom, hardFrom, hardTo, minRating } = PUZZLE_DIFFICULTY;
  const da = (x: number): number => Math.max(minRating, centro + x);
  if (rating >= da(easyFrom) && rating < da(mediumFrom)) return 'easy';
  if (rating >= da(mediumFrom) && rating < centro + hardFrom) return 'medium';
  if (rating >= centro + hardFrom && rating < centro + hardTo) return 'hard';
  return null;
}

/** Ordine di scelta: Popularity, poi NbPlays (decrescenti), poi id (crescente). Non dipende dall'ordine di lettura. */
export function confronta(a: { popularity: number; plays: number; id: string }, b: { popularity: number; plays: number; id: string }): number {
  return b.popularity - a.popularity || b.plays - a.plays || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

/** Insieme di "secchi" (chiave -> i migliori N), con memoria limitata. */
export class Secchi<T extends { popularity: number; plays: number; id: string }> {
  private readonly m = new Map<string, T[]>();
  constructor(private readonly max: number = PUZZLE_SELECTION.perBand) {}
  /** True se l'elemento entrerebbe nel secchio (senza inserirlo). */
  entrerebbe(chiave: string, x: T): boolean {
    const l = this.m.get(chiave);
    return !l || l.length < this.max || confronta(x, l[l.length - 1]!) < 0;
  }
  inserisci(chiave: string, x: T): void {
    let l = this.m.get(chiave);
    if (!l) this.m.set(chiave, (l = []));
    l.push(x);
    l.sort(confronta);
    if (l.length > this.max) l.length = this.max;
  }
  get chiavi(): string[] { return [...this.m.keys()].sort(); }
  elementi(chiave: string): readonly T[] { return this.m.get(chiave) ?? []; }
}
