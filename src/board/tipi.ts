import type { MossaUtente, Orientamento } from './logica';

export type StileScacchiera = 'prato' | 'classico' | 'contrasto';

/** Interfaccia della scacchiera per i moduli futuri. */
export interface ProprietaScacchiera {
  /** Posizione da mostrare (FEN completa). */
  fen: string;
  /** Il lato che sta in basso. Predefinito: `bianco`. */
  orientamento?: Orientamento;
  /** `true` blocca ogni input (tocco e trascinamento); si sblocca rimettendo `false`. */
  bloccata?: boolean;
  /** Ultima mossa da evidenziare, in UCI (es. `e2e4`). */
  ultimaMossa?: string;
  /**
   * Mossa UCI da mostrare sulla scacchiera, con animazione, a partire dalla posizione mostrata.
   * Non è una mossa dell'utente: non chiama `onMossa`. Si riattiva cambiando valore.
   */
  mossaDaMostrare?: string;
  /** Aspetto delle caselle. Predefinito: `prato`. */
  stile?: StileScacchiera;
  /**
   * Chiamata quando l'utente gioca una mossa legale (già con la promozione scelta).
   * Se restituisce `false` la mossa è rifiutata e la scacchiera torna alla `fen` ricevuta.
   */
  onMossa?: (mossa: MossaUtente) => boolean | void;
  /** Lato massimo in px (predefinito 640). Il lato reale è un multiplo di 8. */
  latoMassimo?: number;
  /** Testo per i lettori di schermo (predefinito: "Scacchiera, bianco in basso"). */
  etichetta?: string;
}

/** Controllo restituito da `montaScacchiera`. */
export interface ControlloScacchiera {
  /** Passa le proprietà nuove (tutte, anche quelle invariate). */
  aggiorna(proprieta: ProprietaScacchiera): void;
  /** Rimuove la scacchiera e i suoi ascoltatori. */
  distruggi(): void;
}
