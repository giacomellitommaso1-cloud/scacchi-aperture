// Parametri dell'analisi delle partite (SPEC_ANALISI 7). Stanno qui e non in core/params.ts: DA RIVEDERE, unire.
export const GAME_ANALYSIS = {
  fastMs: 500,
  fastMinDepth: 8,
  deepMs: 8000,
  deepDepth: 18,
  criticalDrop: 0.1,
  bestDrop: 0.04,
  inaccuracy: 0.1,
  mistake: 0.2,
  blunder: 0.3,
  keepAnalyses: 100,
  maxMistakesPerGame: 3,
  /** Esercizi dagli errori in un giorno (SPEC_ANALISI 5.2). */
  maxMistakesPerDay: 5,
  minPlies: 10,
  /** Si salva ogni tante posizioni analizzate (2.1) e a ogni pausa. */
  saveEvery: 5,
  /** Margine oltre il tempo di calcolo, per l'avvio del motore. */
  engineMarginMs: 10_000,
  /** Fallimenti di fila dopo i quali ci si ferma. */
  maxFailures: 3,
  /** Oltre questa posizione non si cercano i dati pronti dell'app (nel campione finiscono entro 14). */
  dataMaxPly: 30,
} as const;

/** Importazione delle partite (SPEC_ANALISI 1). */
export const GAME_IMPORT = {
  timeoutMs: 20_000,
  retryAfterMs: 60_000,
  maxPgnBytes: 1024 * 1024,
  maxPgnGames: 50,
  /** Mesi vuoti di Chess.com che si saltano in una sola ricerca. */
  maxEmptyMonths: 6,
  lichessPageSize: 20,
} as const;
