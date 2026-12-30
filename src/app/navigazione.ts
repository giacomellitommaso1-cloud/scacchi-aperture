// Menù e nomi delle rotte (DESIGN_V3 4.0): cinque voci, in basso sul telefono e a sinistra su tablet e PC.
import type { ChiaveTesto } from '../testi';
import type { NomeSegno } from '../ui/Icona';
import type { Rotta } from './router';

export type VoceMenu = 'oggi' | 'repertorio' | 'puzzle' | 'palestra' | 'partite';

export interface Voce {
  rotta: VoceMenu;
  etichetta: ChiaveTesto;
  icona: NomeSegno;
  /** Tasto dopo «G» (scorciatoia, DESIGN_V3 4.28). */
  tasto: string;
}

export const VOCI: readonly Voce[] = [
  { rotta: 'oggi', etichetta: 'nav.oggi', icona: 'oggi', tasto: 'o' },
  { rotta: 'repertorio', etichetta: 'nav.aperture', icona: 'aperture', tasto: 'a' },
  { rotta: 'puzzle', etichetta: 'nav.puzzle', icona: 'puzzlePezzo', tasto: 'p' },
  { rotta: 'palestra', etichetta: 'nav.palestra', icona: 'palestra', tasto: 'l' },
  { rotta: 'partite', etichetta: 'nav.partite', icona: 'partite', tasto: 't' },
];

/** La voce del menù da evidenziare per ogni rotta (la sezione da cui ci si arriva). */
export const VOCE_DI: Record<Rotta, VoceMenu> = {
  oggi: 'oggi', allenamento: 'oggi', serie: 'oggi', personalizza: 'oggi', impostazioni: 'oggi', statistiche: 'oggi',
  errori: 'oggi', 'da-dove-parti': 'oggi', 'primi-passi': 'oggi',
  repertorio: 'repertorio', esplora: 'repertorio',
  puzzle: 'puzzle',
  palestra: 'palestra', corso: 'palestra', giorno: 'palestra', gara: 'palestra', duello: 'palestra', botta: 'palestra',
  valuta: 'palestra', elo: 'palestra', linea: 'palestra', maestri: 'palestra',
  partite: 'partite', analisi: 'partite', 'errori-miei': 'partite',
};

/** Titolo della scheda del browser (e delle pagine provvisorie). */
export const TITOLI: Record<Rotta, ChiaveTesto> = {
  oggi: 'nav.oggi', repertorio: 'nav.aperture', esplora: 'esplora.titolo', allenamento: 'all.titolo', puzzle: 'nav.puzzle',
  palestra: 'pal.titolo', partite: 'partite.titolo', corso: 'corso.titolo', statistiche: 'stat.titolo',
  impostazioni: 'imp.titolo', personalizza: 'pers.titolo', serie: 'serie.titolo', giorno: 'giorno.titolo', gara: 'pal.titolo',
  duello: 'duello.titolo', botta: 'botta.titolo', valuta: 'pal.valuta', elo: 'pal.elo', linea: 'linea.titolo',
  errori: 'mappa.titolo', maestri: 'maestri.titolo', 'errori-miei': 'errori.titolo', analisi: 'analisi.titolo',
  'primi-passi': 'passi.titolo', 'da-dove-parti': 'parti.titolo',
};

/** Rotte senza la loro schermata: mostrano `screens/Provvisoria`. Chi ne costruisce una la toglie da qui. */
export const PROVVISORIE = [
  'partite', 'serie', 'giorno', 'gara', 'duello', 'botta', 'valuta', 'elo', 'linea', 'errori', 'maestri', 'errori-miei',
  'analisi', 'primi-passi', 'da-dove-parti',
] as const satisfies readonly Rotta[];
export type RottaProvvisoria = (typeof PROVVISORIE)[number];
