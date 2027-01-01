import type { MossaUtente, Orientamento, TipoSuono } from './logica';

/** Tipo di segno: giusta/suggerita (verde, piena), confutazione o errore (rossa, tratteggiata), alternativa (blu, puntinata). */
export type TipoSegno = 'giusta' | 'errore' | 'alternativa' | 'maestro';

/** Freccia da disegnare. La scacchiera non sceglie mai le frecce: arrivano da chi la usa, dai dati. */
export interface FrecciaScacchiera {
  da: string;
  a: string;
  tipo: TipoSegno;
}

/** Cerchio attorno a una casa. */
export interface CerchioScacchiera {
  casa: string;
  tipo: TipoSegno;
}

/** Linea di mosse da mostrare una dopo l'altra, a partire dalla posizione mostrata. */
export interface LineaScacchiera {
  /** Cambiando `id` la linea riparte (anche con le stesse mosse: "Ripeti"). */
  id: string | number;
  /** Mosse in UCI. */
  mosse: string[];
  /** Millisecondi per mossa (predefinito 400). */
  passoMs?: number;
}

export type EsitoLinea = 'finita' | 'interrotta' | 'illegale';

export type { TipoSuono };

/**
 * Tutte le parole che la scacchiera mostra o fa leggere: il modulo non ne ha di sue, le passa chi la monta
 * (`ui/Scacchiera` le prende da `testi/scacchiera`, nella lingua attiva).
 */
export interface TestiScacchiera {
  /** Nomi dei pezzi per lettera SAN (`P` il pedone), con l'iniziale maiuscola. */
  pezzi: Record<'K' | 'Q' | 'R' | 'B' | 'N' | 'P', string>;
  arroccoCorto: string;
  arroccoLungo: string;
  vaIn(pezzo: string, casa: string): string;
  prende(pezzo: string, casa: string): string;
  /** Aggiunta per la promozione, col nome del pezzo. */
  promosso(pezzo: string): string;
  scacco: string;
  matto: string;
  daA(da: string, a: string): string;
  casaVuota(casa: string): string;
  casaPiena(casa: string, pezzo: string, bianco: boolean): string;
  elencoSegni: string;
  freccia(tipo: TipoSegno, mossa: string): string;
  cerchio(tipo: TipoSegno, casa: string): string;
  caselle: string;
  etichetta(orientamento: Orientamento): string;
  sceltaPromozione: string;
  selezionato(casa: string, mosse: string[]): string;
  nessunaMossa(casa: string): string;
  selezioneAnnullata: string;
  nonPossibile: string;
  campoMossa: string;
  campoEsempio: string;
  gioca: string;
  scriviMossa: string;
  toccaA(lato: Orientamento): string;
  mossaIllegale: string;
}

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
  /**
   * Chiamata quando l'utente gioca una mossa legale (già con la promozione scelta).
   * Se restituisce `false` la mossa è rifiutata e la scacchiera torna alla `fen` ricevuta.
   */
  onMossa?: (mossa: MossaUtente) => boolean | void;
  /**
   * Se c'è, la scacchiera serve a indicare le case: un tocco (o Invio) su una casa chiama questa funzione, e nessun
   * pezzo si muove né si seleziona. `bloccata` la spegne.
   */
  onCasa?: (casa: string) => void;
  /** Frecce da mostrare (verde piena, rossa tratteggiata, blu puntinata). Si disegnano in 250 ms. */
  frecce?: FrecciaScacchiera[];
  /** Cerchi attorno alle caselle. */
  cerchi?: CerchioScacchiera[];
  /**
   * Linea di mosse animata, 400 ms per mossa. Si interrompe toccando la scacchiera, premendo un tasto,
   * con `interrompiLinea()` o togliendo la proprietà. Non chiama `onMossa`.
   * La prop `fen` resta la fonte di verità: con esito `interrotta` la scacchiera torna a `fen` (e `ultimaMossa`).
   * Chi vuole fermarsi sulla posizione intermedia segue i passi con `onPassoLinea` e aggiorna `fen`.
   */
  lineaDaMostrare?: LineaScacchiera;
  /** Dopo ogni mossa della linea: `indice` parte da 0, `fen` è la posizione dopo la mossa. */
  onPassoLinea?: (indice: number, uci: string, fen: string) => void;
  /** Quando la linea finisce, viene interrotta o incontra una mossa illegale. `passi` = mosse mostrate. */
  onLineaFinita?: (esito: EsitoLinea, passi: number) => void;
  /** La scelta della promozione si è aperta (`chiudi` la annulla) o chiusa (`null`). */
  onPromozione?: (chiudi: (() => void) | null) => void;
  /**
   * L'utente può tracciare frecce ed evidenziare caselle col tasto destro (predefinito: sì, anche a scacchiera
   * bloccata). I segni restano dentro la scacchiera: nessun richiamo, nessun salvataggio; li cancellano il clic
   * sinistro, una mossa e ogni cambio di posizione. Non toccano `frecce`, `cerchi` e ultima mossa.
   */
  segniUtente?: boolean;
  /** Modalità «disegna» (predefinito: no): il dito traccia i segni, non muove i pezzi e non scorre la pagina. */
  modoDisegna?: boolean;
  /** Cambiando numero si cancellano tutti i segni dell'utente («Cancella i segni», che a tocco non ha altro modo). */
  cancellaSegni?: number;
  /** Suoni attivi (predefinito: no). */
  suoni?: boolean;
  /** Volume da 0 a 1 (predefinito 0,5). */
  volume?: number;
  /** Scorciatoia "/" per scrivere una mossa (predefinito: sì). Si ignora nei campi di testo e a scacchiera bloccata. */
  tastiera?: boolean;
  /** Lato massimo in px (predefinito 640). Il lato reale è un multiplo di 8. */
  latoMassimo?: number;
  /** Testo per i lettori di schermo (predefinito: `TestiScacchiera.etichetta`, che dice chi sta in basso). */
  etichetta?: string;
}

/** Controllo restituito da `montaScacchiera`. */
export interface ControlloScacchiera {
  /** Passa le proprietà nuove (tutte, anche quelle invariate). */
  aggiorna(proprieta: ProprietaScacchiera, testi?: TestiScacchiera): void;
  /** Ferma la linea animata, se c'è (la posizione resta dov'è). */
  interrompiLinea(): void;
  /** Suona un effetto (per esempio `giusto` o `errore`) se i suoni sono attivi. */
  suona(tipo: TipoSuono): void;
  /** Apre il campo per scrivere una mossa (es. e2e4) e vi porta il focus. */
  apriCampoMosse(): void;
  /** Rimuove la scacchiera e i suoi ascoltatori. */
  distruggi(): void;
}
