// Quali file dei puzzle leggere e quanti (V1-052, SPEC 3.11). Con l'indice (conteggi per difficoltà) si scelgono solo i file che hanno
// puzzle della difficoltà richiesta; poi si leggono uno alla volta, fermandosi quando ci sono abbastanza puzzle per una serie.
import type { Level, Puzzle } from '../core/model';
import { filtraPerDifficolta, ordinaPuzzle, quantiPuzzle } from './filtri';
import type { Difficolta, StatoTentativi } from './filtri';
import { iniziaPuzzle } from './risoluzione';
import { DIMENSIONE_SERIE, prossimaSerie } from './serie';
import type { LettorePuzzle } from './lettore';
import type { IndicePuzzle, VocePuzzle } from './tipi';

/**
 * File da leggere, in ordine (prima quelli con più puzzle della difficoltà scelta; zero puzzle = file escluso).
 * - `apertura === null` e senza `mie` («Qualsiasi apertura»): prima i file dei temi (rating 400-2000), poi quelli delle famiglie come
 *   secondo giro, se quelli dei temi finiscono senza fare una serie; se già dai conteggi i temi non bastano, solo le famiglie.
 * - `apertura` = una famiglia: il suo file. `mie` (con `apertura` nulla): le famiglie del repertorio.
 */
export function fileDaLeggere(
  indice: IndicePuzzle,
  scelta: { apertura: string | null; mie?: readonly string[] },
  livello: Level,
  d: Difficolta,
): string[] {
  const conPuzzle = (voci: readonly VocePuzzle[]) =>
    voci
      .map((v) => ({ file: v.file, n: quantiPuzzle(v, livello, d) }))
      .filter((v) => v.n > 0)
      .sort((a, b) => b.n - a.n || (a.file < b.file ? -1 : 1));
  const famiglie = (ids: readonly string[]) => indice.families.filter((f) => ids.includes(f.id));
  if (scelta.apertura !== null) return conPuzzle(famiglie([scelta.apertura])).map((f) => f.file);
  if (scelta.mie) return conPuzzle(famiglie(scelta.mie)).map((f) => f.file);
  const temi = conPuzzle(indice.themes);
  const tutte = conPuzzle(indice.families).map((f) => f.file);
  if (temi.reduce((somma, t) => somma + t.n, 0) >= DIMENSIONE_SERIE) return [...temi.map((t) => t.file), ...tutte];
  return tutte;
}

export interface Lettura {
  /** Puzzle della difficoltà scelta, iniziabili, dei file letti finora. */
  grezzi: Puzzle[];
  /** File ancora da leggere (per «Ancora 5»). */
  rimasti: string[];
}

/**
 * Legge i file uno alla volta (in ordine) finché ci sono almeno `DIMENSIONE_SERIE` puzzle proponibili (non ancora visti in questa
 * sessione); aggiunge a `gia` quelli letti. Nessun file viene letto due volte.
 */
export async function leggiFinoAUnaSerie(
  lettore: Pick<LettorePuzzle, 'file'>,
  file: readonly string[],
  livello: Level,
  d: Difficolta,
  stato: StatoTentativi,
  visti: ReadonlySet<string> = new Set(),
  gia: readonly Puzzle[] = [],
): Promise<Lettura> {
  let grezzi = [...gia];
  const rimasti = [...file];
  const bastano = (): boolean => prossimaSerie(ordinaPuzzle(grezzi, livello, stato), visti).length >= DIMENSIONE_SERIE;
  while (rimasti.length > 0 && !bastano()) {
    const f = await lettore.file(rimasti.shift()!);
    // Lo stesso puzzle può stare nel file di un tema e in quello di una famiglia: entra una volta sola.
    const letti = new Set(grezzi.map((p) => p.id));
    grezzi = grezzi.concat(filtraPerDifficolta(f.puzzles, livello, d).filter((p) => !letti.has(p.id) && iniziaPuzzle(p) !== null));
  }
  return { grezzi, rimasti };
}

/**
 * «Ancora 5» con più varietà: se restano file, ne legge UNO nuovo (quindi di solito un altro tema) e la serie parte dai suoi puzzle;
 * se non bastano, si completa con quelli già letti. Se non restano file, vale la regola di `leggiFinoAUnaSerie`.
 */
export async function leggiAncoraVariata(
  lettore: Pick<LettorePuzzle, 'file'>,
  rimasti: readonly string[],
  livello: Level,
  d: Difficolta,
  stato: StatoTentativi,
  visti: ReadonlySet<string>,
  gia: readonly Puzzle[],
): Promise<Lettura & { serie: Puzzle[] }> {
  let grezzi = [...gia];
  let resto = [...rimasti];
  let nuovi: Puzzle[] = [];
  while (resto.length > 0 && nuovi.length === 0) {
    const f = await lettore.file(resto.shift()!);
    nuovi = filtraPerDifficolta(f.puzzles, livello, d).filter((p) => iniziaPuzzle(p) !== null && !gia.some((g) => g.id === p.id));
    grezzi = grezzi.concat(nuovi);
  }
  const dalNuovo = prossimaSerie(ordinaPuzzle(nuovi, livello, stato), visti);
  const scelti = new Set([...visti, ...dalNuovo.map((p) => p.id)]);
  const letti = await leggiFinoAUnaSerie(lettore, resto, livello, d, stato, scelti, grezzi);
  const completa = prossimaSerie(ordinaPuzzle(letti.grezzi, livello, stato), scelti, DIMENSIONE_SERIE - dalNuovo.length);
  return { grezzi: letti.grezzi, rimasti: letti.rimasti, serie: [...dalNuovo, ...completa] };
}
