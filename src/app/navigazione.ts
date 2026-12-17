import type { NomeIcona } from '../ui/icone';
import type { Rotta } from './router';

export interface Voce {
  rotta: Rotta;
  etichetta: string;
  icona: NomeIcona;
  /** Tasto dopo «G» (scorciatoia, DESIGN 7). */
  tasto?: string;
}

/** Telefono (< 600 px): 5 voci. */
export const VOCI_TELEFONO: Voce[] = [
  { rotta: 'oggi', etichetta: 'Oggi', icona: 'casa' },
  { rotta: 'esplora', etichetta: 'Esplora', icona: 'bussola' },
  { rotta: 'repertorio', etichetta: 'Repertorio', icona: 'libro' },
  { rotta: 'puzzle', etichetta: 'Puzzle', icona: 'puzzle' },
  { rotta: 'altro', etichetta: 'Altro', icona: 'altro' },
];

/** Tablet e PC: tutte le voci. */
export const VOCI_LATERALI: Voce[] = [
  { rotta: 'oggi', etichetta: 'Oggi', icona: 'casa', tasto: 'O' },
  { rotta: 'esplora', etichetta: 'Esplora', icona: 'bussola', tasto: 'E' },
  { rotta: 'repertorio', etichetta: 'Repertorio', icona: 'libro', tasto: 'R' },
  { rotta: 'puzzle', etichetta: 'Puzzle', icona: 'puzzle', tasto: 'P' },
  { rotta: 'corso', etichetta: 'Corso', icona: 'corso' },
  { rotta: 'statistiche', etichetta: 'Statistiche', icona: 'statistiche', tasto: 'S' },
  { rotta: 'impostazioni', etichetta: 'Impostazioni', icona: 'impostazioni' },
];

/** Voci raccolte sotto «Altro» sul telefono. */
export const VOCI_ALTRO: Voce[] = VOCI_LATERALI.filter((v) =>
  ['corso', 'statistiche', 'impostazioni'].includes(v.rotta),
);

const SOTTO_ALTRO: Rotta[] = ['altro', 'corso', 'statistiche', 'impostazioni'];

/** Voce della barra inferiore da evidenziare per una rotta. */
export function rottaEvidenziataTelefono(r: Rotta): Rotta {
  if (SOTTO_ALTRO.includes(r)) return 'altro';
  if (r === 'allenamento') return 'oggi';
  return r;
}

export function rottaEvidenziataLaterale(r: Rotta): Rotta {
  return r === 'allenamento' ? 'oggi' : r === 'altro' ? 'impostazioni' : r;
}

export const TITOLI: Record<Rotta, string> = {
  oggi: 'Oggi',
  esplora: 'Esplora',
  repertorio: 'Repertorio',
  allenamento: 'Allenamento',
  puzzle: 'Puzzle',
  corso: 'Corso',
  statistiche: 'Statistiche',
  impostazioni: 'Impostazioni',
  altro: 'Altro',
};
