// Parametri del punteggio dei puzzle (SPEC_PUZZLE_V2 2 e 3). Qui e non in `core/params.ts` per tenere il modulo da solo.
export const PUNTEGGIO = {
  /** Partenza: punteggio, incertezza, volatilità. */
  r: 1000,
  rd: 200,
  vol: 0.06,
  /** Costante di sistema di Glicko-2: quanto può cambiare la volatilità (Glickman consiglia 0,3-1,2; l'esempio usa 0,5). */
  tau: 0.5,
  /** Sopra questa incertezza si mostra «provvisorio». */
  rdProvvisorio: 110,
  /** Finestra dei puzzle attorno al punteggio: l'incertezza, tra questi due estremi. */
  finestraMin: 100,
  finestraMax: 200,
} as const;

/** Quota di puzzle per fase di gioco (nei dati metà sono finali: senza quote prevarrebbero). */
export const QUOTE_FASI = { apertura: 0.25, mediogioco: 0.45, finale: 0.3 } as const;
/** Su quanti degli ultimi puzzle con punteggio si controllano le quote. */
export const FINESTRA_FASI = 20;

/** Prova iniziale: di quanto sale o scende la difficoltà dopo ciascuna delle 6 risposte, e i limiti del risultato. */
export const PROVA = { inizio: 1000, passi: [400, 350, 300, 200, 150, 100], min: 400, max: 2900 } as const;
