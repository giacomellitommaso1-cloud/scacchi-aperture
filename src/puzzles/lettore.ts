// Lettore dei file dei puzzle (V1-052). Lettura, gzip, cache ed errori sono quelli di `src/data` (V1-024): qui restano solo i percorsi.
import { creaLettoreFile, elenco, formaAperture, lettoreFile } from '../data';
import type { Forma, OpzioniLettura } from '../data';
import type { FilePuzzle, IndicePuzzle } from './tipi';

export { decodifica } from '../data';

/** `base` è la cartella dei puzzle, con la barra finale. Predefinito: `<BASE_URL>data/puzzles/`, con la cache comune dell'app. */
export type OpzioniLettore = OpzioniLettura;

/** Delle aperture di `openings.json.gz` servono solo la chiave di posizione e la famiglia (per «Le mie aperture»). */
export interface ApertureFile {
  openings: { key: string; family: string }[];
}

export interface LettorePuzzle {
  indice(): Promise<IndicePuzzle>;
  /** `openings.json.gz` (una cartella sopra quella dei puzzle). */
  aperture(): Promise<ApertureFile>;
  /** `f-<id>`, `t-<tema>` o `g-<rating>`: nome del file senza estensione. */
  file(nome: string): Promise<FilePuzzle>;
}

const vociConFile = (x: unknown): boolean =>
  elenco(x, 'file') && (x as { difficulty?: unknown }[]).every((v) => typeof v.difficulty === 'object' && v.difficulty !== null);
const fasceValide = (g: unknown): boolean => g === undefined || (typeof g === 'object' && g !== null && elenco((g as { bands?: unknown }).bands, 'file'));
const formaIndice: Forma = (x) => vociConFile(x['families']) && vociConFile(x['themes']) && fasceValide(x['general']);
const formaPuzzle: Forma = (x) => elenco(x['puzzles'], 'id');

export function creaLettore(o: OpzioniLettore = {}): LettorePuzzle {
  // Con le opzioni (test) un lettore proprio sulla cartella dei puzzle; altrimenti quello comune, che parte da `data/`.
  const proprio = o.base !== undefined || o.fetch !== undefined;
  const lettore = proprio ? creaLettoreFile(o) : lettoreFile();
  const cartella = proprio ? '' : 'puzzles/';
  const aperture = proprio ? '../openings.json.gz' : 'openings.json.gz';
  const leggi = <T>(nome: string, forma: Forma): Promise<T> => lettore.leggi<T>(`${cartella}${nome}.json.gz`, forma);
  return {
    indice: () => leggi<IndicePuzzle>('index', formaIndice),
    aperture: () => lettore.leggi<ApertureFile>(aperture, formaAperture),
    file: (nome) => {
      if (!/^([ft]-[A-Za-z0-9_]+|g-[0-9]+)$/.test(nome)) return Promise.reject(new Error(`nome di file non valido: ${nome}`));
      return leggi<FilePuzzle>(nome, formaPuzzle);
    },
  };
}

let predefinito: LettorePuzzle | null = null;
/** Il lettore dell'app (uno solo, con la cache in memoria). */
export function lettorePuzzle(): LettorePuzzle {
  return (predefinito ??= creaLettore());
}
