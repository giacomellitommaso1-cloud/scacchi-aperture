// Parametri del progetto: UNICA FONTE (SPEC 3.3, revisione 2, e gli altri valori nominati nella SPEC).
// Pipeline, app e validatore leggono solo da qui. Per cambiare un valore serve una nuova versione dei dati.
// Nota: la "finestra" dell'explorer si chiama `FINESTRA` perché il test dei confini vieta in `core` la
// parola riservata del browser.
import type { Level } from './model/types';

export const LEVELS_LIST: readonly Level[] = [1, 2, 3, 4, 5];

/** Fasce dell'Opening Explorer; una partita entra nella fascia della media dei due rating. */
export const RATING_BANDS = [0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500] as const;

export interface LevelParams {
  label: string; // DESIGN 3.1
  ratings: readonly number[]; // fasce dell'explorer
  /** Copertura minima τ, come frazione (4% = 0.04). */
  coverageMin: number;
  /** Frequenza minima f_min, come frazione. */
  freqMin: number;
  defaultExplanation: 'base' | 'approfondita';
  puzzleCenter: number;
}
export const LEVELS: Readonly<Record<Level, LevelParams>> = {
  1: { label: 'Principiante (fino a 999)', ratings: [0], coverageMin: 0.04, freqMin: 0.1, defaultExplanation: 'base', puzzleCenter: 800 },
  2: { label: 'Intermedio (1000-1399)', ratings: [1000, 1200], coverageMin: 0.02, freqMin: 0.07, defaultExplanation: 'base', puzzleCenter: 1200 },
  3: { label: 'Avanzato (1400-1799)', ratings: [1400, 1600], coverageMin: 0.01, freqMin: 0.05, defaultExplanation: 'base', puzzleCenter: 1600 },
  4: { label: 'Esperto (1800-2199)', ratings: [1800, 2000], coverageMin: 0.005, freqMin: 0.04, defaultExplanation: 'approfondita', puzzleCenter: 2000 },
  5: { label: 'Maestro (2200 e oltre)', ratings: [2200, 2500], coverageMin: 0.0025, freqMin: 0.03, defaultExplanation: 'approfondita', puzzleCenter: 2400 },
};
/** Fasce in più da provare al livello 5 solo se l'API le accetta (IPOTESI, SPEC 3.3). */
export const LEVEL5_EXTRA_RATINGS = [2800, 3200] as const;
/** Ordine delle richieste all'explorer: il livello 2 è quello da cui parte l'utente (SPEC 4.3). */
export const LEVEL_REQUEST_ORDER: readonly Level[] = [2, 3, 1, 4, 5];

// ---- Frequenze (explorer) ----------------------------------------------------------------------
export const SPEEDS = ['rapid', 'classical'] as const;
/** Ultimi 12 mesi completi, fissati alla prima esecuzione e registrati nella fonte. */
export const FINESTRA = { since: '2025-12', until: '2026-11', months: 12 } as const;
export const MIN_GAMES_POSITION = 50;
export const MIN_GAMES_MOVE = 20;
export const EXPLORER_MOVES_REQUESTED = 20;
export const STORED_MOVES = { minPercent: 1, minGames: 5, max: 20 } as const;
export const EXPLORER_PAUSE_MS = 2000;
/** Ogni quante richieste in rete lo script scrive il riepilogo della corsa (con la stima del tempo rimanente) e ogni quante stampa una riga. */
export const EXPLORER_SUMMARY_EVERY = 1000;
export const EXPLORER_PROGRESS_EVERY = 100;
export const RATE_LIMIT_WAIT_MS = 60_000;
export const RATE_LIMIT_WAIT_MAX_MS = 600_000;
export const HTTP_MAX_ATTEMPTS = 5;
export const HTTP_TIMEOUT_MS = 30_000;
/** Potatura per campione piccolo (SPEC 4.3): usa MIN_GAMES_MOVE. */

// ---- Regole del repertorio ---------------------------------------------------------------------
export interface Adjustable {
  default: number;
  min: number;
  max: number;
  step: number;
}
/** Impostazioni dell'utente in "Avanzate". */
export const TOLERANCE_CP: Adjustable = { default: 30, min: 10, max: 50, step: 5 };
export const MAX_MOVES: Adjustable = { default: 20, min: 6, max: 20, step: 1 };
export const MAX_PLIES_FROM_START = 40; // massimo 40 semimosse dalla posizione iniziale
export const MAIN_LINE_MIN_MOVES = 10;
/** Estremo basso dell'intervallo di toleranza: le confutazioni precalcolate valgono per ogni tolleranza. */
export const MIN_TOLERANCE_CP = 10;
export const SOUND_LOSS_CP = 50;
/**
 * Profondità massima che una valutazione può dichiarare: è il massimo di Stockfish (`MAX_PLY = 246`, ciclo
 * `rootDepth + 1 < MAX_PLY`), raggiunto nelle posizioni con matto forzato. Sorgente ufficiale, versione 19:
 * https://github.com/official-stockfish/Stockfish/blob/sf_19/src/types.h#L116
 * https://github.com/official-stockfish/Stockfish/blob/sf_19/src/search.cpp#L333
 */
export const MAX_EVAL_DEPTH = 245;
/** Distacco «minimo» tra due mosse nel confronto delle spiegazioni (centesimi di pedone). Scelta del team. */
export const GAP_MINIMAL_CP = 15;
export const ERROR_MIN_ADVANTAGE_CP = 50;
/** Scala a parole (SPEC 3.1): solo per i testi e per il fatto `valutazione`. */
export const WORD_SCALE_CP = { balanced: 30, slight: 100, clear: 300 } as const;
export const TACTIC_GAIN = { points: 2, plies: 6, mateMoves: 5 } as const;
export const TRAP_LOSS_CP = 150;
export const WRONG_MOVE_MIN_FREQ = { percent: 1, games: 10 } as const;
/** Valore di un matto nel confronto (SPEC 3.1): ±(MATE_SCORE − 100·|mate|). */
export const MATE_SCORE = 100_000;
export const MATE_PLY_COST = 100;
/** V2-018: semimosse della linea del motore entro cui si guarda se un candidato cede materiale. */
export const MATERIAL_HORIZON_PLIES = 7;
export const MATERIAL_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9 } as const;
/** Quanti candidati di mossa tiene l'analisi nelle mie posizioni. */
export const MIN_PVS_MY_POSITION = 3;

// ---- Metriche e proposte (SPEC 3.6.4) ----------------------------------------------------------
/** Soglie delle scale a 5 punti: punteggio 5 se il valore raggiunge la prima soglia, 4 la seconda, ecc. */
export const SCALES = {
  solidity: { thresholds: [-10, -25, -50, -80], direction: 'higher-better' },
  popularity: { thresholds: [0.2, 0.1, 0.05, 0.02], direction: 'higher-better' },
  // Tarate sugli alberi veri (da circa 10 a 60 posizioni, V1-077): con 30/60/100/200 quasi tutti avevano 5 punti.
  theoryLoad: { thresholds: [15, 20, 25, 40], direction: 'lower-better' },
} as const;
export const ELIGIBILITY = { minSolidityCp: -60, minPopularity: 0.01 } as const;
export const SYSTEM_INDEX_MIN = 0.6;
export const SYSTEM_INDEX_PLIES_MY_MOVES = 5;
export const KEYS_PER_GROUP = 12;
/**
 * Identità di una chiave candidata (V1-073, DA RIVEDERE): le mie prime N mosse della sua linea, in qualunque ordine. Per ogni
 * identità resta una sola chiave. Nero: 1 (la mia risposta alla prima mossa: oltre, le mosse dipendono già da ciò che fa il Bianco).
 * Bianco: 3 (l'Italiana si distingue alla terza mia mossa, 1.d4 con Af4 alla seconda).
 */
export const IDENTITY_MY_MOVES = { w: 3, b: 1 } as const;
/** Chiavi provate per ogni identità (la più popolare e le riserve), finché l'albero risulta non idoneo (V1-073). */
export const IDENTITY_MAX_KEYS = 3;
/**
 * Due proposte dello stesso gruppo sono diverse solo se le posizioni in comune in cui gioco la stessa mossa (pesate con `reach`,
 * dalla mia seconda mossa) sono al massimo questa quota del repertorio più piccolo. DA RIVEDERE.
 */
export const PROPOSALS_MAX_SHARED_MOVES = 0.5;
export const FIRST_MOVE_MIN_SHARE = 0.1;
export const MIN_PROPOSALS_PER_COLOR_LEVEL = 2;
/** Copertura "alla mossa 5" (SPEC 3.6.4, tabella delle metriche): numero della mia mossa. */
export const COVERAGE_AT_MOVE = 5;
/**
 * Pro e contro (SPEC 3.6.4): differenza minima tra due proposte perché diventi un pro o un contro; sotto, non si dice niente.
 * Scelte del team per un giocatore di circa 1000, DA RIVEDERE (DECISIONS, V1-077):
 *  - `solidity` 30 cp: è la soglia `WORD_SCALE_CP.balanced`, sotto la quale la schermata chiama il cambio «quasi invariato»;
 *  - `popularity`, `coverage5`, `T` 5 punti percentuali: meno di una partita in venti di differenza non si nota;
 *  - `theoryLoad` 10 posizioni: meno di così è la differenza di una sola sessione di studio;
 *  - `S` 15 punti percentuali: è un indice grossolano (insiemi di prime mosse), differenze piccole non cambiano come si studia.
 */
export const PROS_CONS_MIN_DIFF = { solidity: WORD_SCALE_CP.balanced, popularity: 0.05, theoryLoad: 10, coverage5: 0.05, S: 0.15, T: 0.05 } as const;

// ---- Obiettivo e piani (SPEC 3.7) --------------------------------------------------------------
export const PLANS = { mainLineMinShare: 0.25, mainLineMinGames: 50, maxPlies: 12, pawnPushMinReach: 0.05 } as const;
/** Fatti mostrati sotto il testo della scheda: quante voci per colore e il peso minimo (quota di partite, limite inferiore) di una casa. */
export const PLAN_CARD = { pieceSquaresPerColor: 3, pawnPushesPerColor: 3, minSquareWeight: 0.1,
  /** Come sopra, per le spinte e catture di pedone. */
  minPushWeight: 0.1,
  /** Sotto questa quota di partite coperte (`castlingReach`) l'arrocco è «non disponibile». */
  minCastlingReach: 0.2 } as const;

// ---- Valutazioni e motore (SPEC 3.5, 3.10, 4.5) ------------------------------------------------
export const MIN_EVAL_DEPTH = 18;
export const MAX_PV_PLIES = 12;
export const PIPELINE_ENGINE = {
  name: 'stockfish 19.0.2 full single',
  nodes: 2_000_000,
  refutationNodes: 1_000_000,
  hashMb: 64,
  threads: 1,
  pool: 3,
  multipvMine: 3,
  multipvOther: 1,
  maxDoublings: 1,
} as const;
export const CLOUD_EVAL_MAX_PER_RUN = 500;
export const CLOUD_EVAL_MULTIPV = 5;
export const LIVE_ENGINE = { movetimeMs: 2000, maxDepth: 18, hashMb: 16, totalLimitMs: 5000, minDepth: 10, liveMaxPlies: 8 } as const;
/**
 * Motore completo nel browser (V1-063, SPEC 3.10.5): download a pezzi, verifica e uso offline.
 * I nomi dei file e la dimensione dei pezzi li decide `scripts/copy-engine.mjs` (il manifest li descrive).
 */
export const ENGINE_FULL = {
  version: '19.0.2',
  /** Cache Storage in cui stanno script e wasm: il service worker risponde a `engine/full/stockfish-19-single.*` da qui. */
  cacheName: 'motore-completo-19.0.2',
  dir: 'engine/full/',
  scriptFile: 'stockfish-19-single.js',
  wasmFile: 'stockfish-19-single.wasm',
  manifestFile: 'manifest.json',
  /** Spazio libero richiesto prima di iniziare: pezzi e file finale esistono insieme per un momento. */
  minFreeBytes: 250 * 1024 * 1024,
  /** Memoria del dispositivo (GB, `navigator.deviceMemory`): sotto questo valore il motore completo non si propone. */
  minDeviceMemoryGb: 4,
  /** Avvii falliti di seguito dopo i quali si torna alla lite e lo stato diventa `non-disponibile`. */
  maxFailedStarts: 2,
  /** Sessioni di fila in cui il completo è stato lasciato per lentezza (nessun `readyok` entro la richiesta): poi `non-disponibile`. */
  maxAbandonedStarts: 3,
  /** Un Worker che non risponde `readyok` entro questo tempo conta come avvio fallito (prova: avvio stimato 4,5 s a CPU 4x). */
  startTimeoutMs: 20_000,
} as const;

export const GRAPH_CAP_POSITIONS = 150_000;
export const FIRST_STEP_SHARE = { c3MinShare: 0.1, c3MinGames: 50 } as const;
export const BUCKET_COUNT = 256;
export const OPENING_ID_LENGTH = 10;

// ---- Puzzle (SPEC 3.11) ------------------------------------------------------------------------
export const PUZZLE_FILTER = { maxRd: 90, minPopularity: 80, minPlays: 300 } as const;
export const PUZZLE_SELECTION = { perBand: 10, bandWidth: 100, minRating: 400, maxRating: 2900, courseMaxRating: 2000 } as const;
export const COURSE_THEMES = ['hangingPiece', 'fork', 'pin', 'skewer', 'discoveredAttack', 'mateIn1', 'mateIn2', 'trappedPiece'] as const;
export const PUZZLE_DIFFICULTY = { easyFrom: -450, mediumFrom: -150, hardFrom: 150, hardTo: 450, minRating: 400 } as const;
export const PUZZLE_OPENING_TAG_MAX_MOVE = 20;

// ---- Piano di oggi, ripetizione dilazionata (SPEC 3.13) ----------------------------------------
export const DAILY_NEW: Adjustable = { default: 5, min: 0, max: 30, step: 1 };
export const DAILY_REVIEWS: Adjustable = { default: 100, min: 0, max: 300, step: 10 };
export const EXTRA_MINUTES = 5;
/**
 * `passSeconds` = un passaggio (mia mossa nota rigiocata per arrivare a una posizione); `errorSeconds` = ciò che un errore
 * aggiunge (guardare la confutazione), che la risposta non misura [IPOTESI, SPEC_MEMORIA 10]. `maxSeconds` = tetto a una
 * risposta lasciata in sospeso.
 */
export const TIME_PER_CARD = { reviewSeconds: 20, newSeconds: 60, passSeconds: 3, errorSeconds: 25, maxSeconds: 60, minSamples: 20, windowDays: 30 } as const;
export const SRS = { desiredRetention: 0.9, maximumIntervalDays: 365, enableFuzz: false, againRequeueAfter: 3 } as const;
export const BACKUP_REMINDER_DAYS = 7;

// ---- Metodo per memorizzare (SPEC_MEMORIA, V2-001) ----------------------------------------------
export const METODO = {
  /** Ripassi in scadenza tenuti da parte per l'intermezzo di ogni tappa. */
  intermezzo: 5,
  /** Giri di richiamo al massimo: poi si va avanti comunque. */
  maxGiri: 3,
  /** Linee di «Gioca l'apertura». */
  partite: 5,
} as const;
/** Proposta di cambiare le mosse nuove al giorno. Soglie [IPOTESI]. */
export const PROGRAMMA = { giorni: 14, minCampioni: 20, sotto: 0.7, sopra: 0.9, passo: 2, min: 2, ogniGiorni: 7 } as const;
/** «Da dove parti»: posizioni della prova. I minuti scelti lì sono il tetto (`TETTO`). */
/** Con al massimo `erroriPerContinuare` errori in un blocco si offre «Continua la prova» (SPEC_UNICA 1.5). */
export const PARTENZA = { posizioni: 12, erroriPerContinuare: 2 } as const;
/** Primo ripasso di ciò che si sapeva già: scaglionato su questi giorni secondo il posto della linea nella sessione. */
export const SCAGLIONE_GIORNI = 7;
/**
 * Tetto di tempo al giorno (SPEC_MEMORIA 10): l'utente sceglie i minuti; le mosse nuove sono un massimo che ne segue.
 * Le nuove si propongono solo se c'è tempo per almeno `minNuove`.
 */
export const TETTO = { minuti: [5, 10, 20, 30], predefinito: 10, nuovePerMinuti: { 5: 3, 10: 5, 20: 8, 30: 10 }, minNuove: 2,
  /** Il piano riempie solo questa parte del tetto: il resto è riserva per errori e ripetizioni del giorno (dalla simulazione). */
  margine: 0.9 } as const;
/** Passaggi ridotti: oltre `oltre` mie mosse sicure (stabilità in giorni) sul tratto, si giocano solo le ultime `ultime`. */
export const PASSAGGI = { oltre: 6, stabilitaSicura: 21, ultime: 3 } as const;
export const PERSIST_FROM_SESSION = 3;

// ---- Seconda fase: linea del giorno, sfida, mappa degli errori (SPEC_V2 7) ----------
/** `minGiro`: si pesca fino al giro dopo quello in corso, e mai meno di questo (SPEC_UNICA). */
export const LINE_OF_DAY = { minMyMoves: 2, minGiro: 2 } as const;
/**
 * Sfida a tempo. `minutes` 0 = senza limite. I puzzle stanno tra `r + puzzleFrom` e `r + puzzleTo`; se sono meno di
 * `minPuzzles` la finestra scende di `puzzleStep` alla volta. `waitDataMs` = attesa massima dei dati per il giudizio.
 */
export const CHALLENGE = {
  minutes: [1, 3, 5, 0], defaultMinutes: 3, minPositions: 5, maxGapMs: 2000, rightMs: 600, wrongMs: 1500,
  puzzleFrom: -300, puzzleTo: -50, puzzleMaxMyMoves: 2, minPuzzles: 10, puzzleStep: 200, waitDataMs: 1500,
} as const;
/** Mappa degli errori: sotto le soglie non si conclude nulla. */
export const ERROR_MAP = {
  minAnswers: 20, minPerOpening: 10, minErrorsPerPosition: 2, minPerTheme: 5, maxPositions: 10, trainPositions: 5, windowDays: 30,
} as const;

/** «Indovina la mossa» (SPEC_V2 6). I criteri di scelta e di analisi li usa `data:maestri`. */
export const GUESS = {
  minElo: 2500, title: 'GM', minClockMinutes: 60, minWinnerMoves: 20, maxWinnerMoves: 40, finalAdvantageCp: 300,
  maxGames: 100, maxPerGroup: 12, treePliesCap: 10, firstMove: 6, lastFirstMove: 12, maxQuestions: 20,
  equivalentCp: 30, decisiveCp: 500, multipv: 5, nodes: 4_000_000, playedNodes: 2_000_000, multipvWide: 10,
  gamesPerFile: 20, maxHours: 6,
} as const;

// ---- Corso (V1-055) ----------------------------------------------------------------------------
/**
 * Con `check: 'principio'` una mossa che migliora il principio è giusta (`expect`) solo se perde al massimo questo rispetto
 * alla mossa migliore; altrimenti va in `avoid`. È la stessa soglia della mossa «solida» (`SOUND_LOSS_CP`). DA RIVEDERE.
 */
export const CORSO_MAX_LOSS_CP = SOUND_LOSS_CP;
/** Formato di `data/riferimento/corso-valutazioni.json`. */
export const FORMAT_VERSION_CORSO_VALUTAZIONI = 1;

// ---- Allenamento: fuori repertorio e statistiche (V1-033) --------------------------------------
/** Quante mie mosse si giocano al massimo dopo che l'avversario è uscito dal repertorio (DESIGN 3.7: «[N]»). DA RIVEDERE. */
export const OUT_OF_BOOK_MAX_MY_MOVES = 3;
export const STATS = { errorWindowDays: 30, chartDays: 28, maxFrequentErrors: 10 } as const;

// ---- Spiegazioni (SPEC 3.8, V6) ----------------------------------------------------------------
export const EXPLANATION_SENTENCES = {
  coach: { base: { min: 2, max: 4 }, deep: { min: 4, max: 8 } },
  auto: { base: { min: 1, max: 4 }, deep: { min: 2, max: 8 } },
} as const;
/** Parole che non devono comparire nei testi per l'utente (SPEC 3.2). */
export const FORBIDDEN_TEXT_WORDS = ['lichess', 'stockfish', 'explorer', 'database'] as const;

// ---- Budget (SPEC 5) ---------------------------------------------------------------------------
const MB = 1024 * 1024;
export const BUDGET = {
  dataTotalBytes: 32 * MB,
  confTotalBytes: 8 * MB,
  fileBytes: 5 * MB,
  bucketBytes: 80 * 1024,
  openingsIndexBytes: 150 * 1024,
  offlineBaseBytes: 35 * MB,
  repoFileBytes: 10 * MB,
} as const;

// ---- Motore completo facoltativo (SPEC 3.10.5) -------------------------------------------------
export const FULL_ENGINE = { pieces: 5, pieceBytes: 20_000_000, minDeviceMemoryGb: 4, minFreeMb: 250, maxStartMs: 15_000, maxExtraMemoryMb: 400, minGainPoints: 5 } as const;

// ---- Limiti dei validatori (robustezza contro file ostili o corrotti) --------------------------
/** Errori conservati per ogni validazione; gli altri sono contati ("altri N errori omessi"). */
export const MAX_VALIDATION_ERRORS = 100;
/** Elementi massimi di un elenco generico o di uno store del backup: ben oltre i dati reali (archivio puzzle filtrato < 50.000), ma abbastanza basso da fermare un file gonfiato. */
export const MAX_ARRAY_ITEMS = 200_000;
/** Mosse massime in una linea UCI (aperture, linee del motore, esempi): una partita di 500 semimosse è già assurda. */
export const MAX_UCI_LIST = 500;
/** Elementi massimi di un elenco di testi (temi, fonti, attese): sono elenchi brevi per natura. */
export const MAX_STR_LIST = 200;
/** Nodi massimi di un albero di repertorio (il livello massimo ha pochi migliaia di nodi). */
export const MAX_TREE_NODES = 100_000;
/** Alberi massimi in un file di repertorio (un file ha pochi alberi per natura). */
export const MAX_TREES_PER_FILE = 500;
/** Nodi massimi sommati su TUTTI gli alberi di un file di repertorio (i tetti per elenco non bastano da soli). */
export const MAX_FILE_NODES = 200_000;
/** Record massimi in un secchio di posizioni (il budget è 80 KB per secchio: il tetto è molto più largo dei dati reali). */
export const MAX_BUCKET_RECORDS = 100_000;
/** Lunghezza massima in caratteri di `base` e `deep` di una spiegazione (le vere sono di poche centinaia). */
export const maxExplanationChars = 10_000;
/** Lunghezza massima dei valori incollati nei messaggi d'errore. */
export const MAX_ERROR_CLIP = 80;

// ---- Principi dell'apertura (SPEC 3.9) ---------------------------------------------------------
/**
 * SPEC 3.9, `stessoPezzo` e `donnaPresto`: "prima di aver sviluppato almeno 2 pezzi leggeri".
 * Numero di pezzi leggeri sviluppati da cui in poi muovere due volte lo stesso pezzo o la donna non è più "presto".
 * Valore preso dalla SPEC, DA RIVEDERE (DECISIONS, V1-004).
 */
export const PRINCIPLES = { minLightDeveloped: 2 } as const;

// ---- Piano di oggi: dettagli (V1-029) ----------------------------------------------------------
/** Finestra (ore) in cui `core/srs` cerca la mezzanotte locale: i giorni durano 23-25 ore. */
export const DAY_SEARCH_WINDOW_HOURS = 49;

// ---- Fase 2: hub, serie, minigiochi e gare (SPEC_HUB, H01) -------------------------------------
/** Limiti di `prefs`, di `oggi` e dei testi di un `Run`: servono alla validazione dei dati e dei backup. */
export const DATI_UTENTE = { vociMax: 40, valoreMax: 60, testoRunMax: 100 } as const;
/**
 * Preferenze in `profile.prefs` (SPEC_HUB 1.2): chiave, valori che l'app conosce e predefinito (`null` = nessuno). Un valore
 * sconosciuto si conserva e vale il predefinito. `contrasto` è la quarta raccolta di colori.
 */
export const PREFERENZE = {
  oggi: { valori: ['pulita', 'completa', 'mia'], predefinito: 'pulita' },
  colori: { valori: ['registro', 'circolo', 'legno', 'contrasto'], predefinito: 'registro' },
  maestro: { valori: ['ada', 'bruno', 'tasso'], predefinito: 'bruno' },
  /** Dove sta il maestro in allenamento. `maestro-sopra` = scacchiera in basso (predefinito). */
  allenamento: { valori: ['maestro-sopra', 'maestro-sotto'], predefinito: 'maestro-sopra' },
  momento: { valori: ['mattina', 'pausa', 'cena'], predefinito: null },
  lingua: { valori: ['it', 'en'], predefinito: 'it' },
  /** Voce del maestro. */
  voce: { valori: ['spenta', 'accesa'], predefinito: 'spenta' },
} as const;

/** Serie (2.1-2.2): risposte perché un giorno valga, riposi a settimana, peso di una lezione completata. */
export const SERIE = { risposte: 5, riposi: 2, lezione: 5 } as const;
/** Programma di oggi (2.3). `puzzleBreve` vale con il tetto `minutiBreve`; `secondiPuzzle` finché non c'è la media personale. */
export const PROGRAMMA_OGGI = { puzzle: 3, puzzleBreve: 2, minutiBreve: 5, secondiPuzzle: 40 } as const;

/** Giudizio di una mossa fuori dalle linee (6.2): da questa perdita in su è un errore provato. La soglia buona nelle gare è `SOUND_LOSS_CP`. */
export const GIUDIZIO = { erroreDaCp: 100 } as const;
/** Gare sulle aperture (6.1-6.3). La durata delle gare a tempo sta in `CHALLENGE.minutes`. */
export const GARE = {
  /** Versione dell'algoritmo di `sfida/sequenza.ts`: si alza quando cambia la sequenza (entra in `seq`). */
  versione: 1,
  sogliaCp: SOUND_LOSS_CP,
  /** Il giro cresce di uno ogni tante domande, fino a `giroMax`. */
  domandePerGiro: 10, giroMax: 5,
  /** Le mie prime mosse, giocate dall'app. */
  mosseApp: 2,
  maxSenzaAnalisi: 3,
  pesoFrequenza: 1_000_000,
  cifreSeq: 6,
  apertureConsigliate: 3,
} as const;
/** Link del duello (6.4). */
export const DUELLO = { formato: 1, caratteriApertura: 3, lunghezzaMax: 200, puntiMax: 2303 } as const;

/** «Valuta la posizione» (4.1). Le soglie di «pari» e «meglio» sono quelle delle parole usate altrove. */
export const VALUTA = {
  /** Posizioni a meno di questi centesimi dal confine di una classe: escluse, a un'altra profondità cambierebbero risposta. */
  margineCp: 5,
  profonditaMin: 22, pariFinoCp: WORD_SCALE_CP.balanced, meglioDaCp: WORD_SCALE_CP.slight, oltreEscluseCp: 600,
  perClasse: 400, domande: 10,
} as const;
/** «Indovina l'Elo» (4.2). `fasceDa` = inizio di ogni fascia sulla media dei due rating, dopo quella sotto il primo valore. */
export const ELO = {
  cadenza: 'rapid', fette: 12, fettaBytes: 10_000_000, scaricoMaxBytes: 200_000_000,
  differenzaMax: 100, variazioneMax: 20, mosseMin: 20, mosseMax: 60,
  /** Archivio letto (mese fisso, per la ripetibilità), seme della scelta, numero massimo di fette comprese quelle di riserva. */
  mese: '2026-11', seme: 'elo-1', fetteMax: 19,
  /** Fine per tempo con più di questi secondi sull'orologio di chi doveva muovere: partita lasciata a metà, si scarta. */
  tempoResiduoMaxS: 60,
  fasceDa: [800, 1000, 1200, 1400, 1600, 1800, 2000, 2200], perFascia: 40,
  cursore: { min: 400, max: 2400, passo: 50 }, giustaEntro: 100, vicinaEntro: 250, domande: 5,
  punti: { giusta: 2, vicina: 1, sbagliata: 0 },
} as const;
/** Sfida del giorno (5): fasce di rating dei tre puzzle (tra l'uno e l'altro una domanda di Valuta). */
export const SFIDA_GIORNO = {
  domande: 5, puzzleRating: [[800, 1000], [1200, 1400], [1600, 1800]], giorniEdizione: 365, anticipoGiorni: 30,
  /** Edizione che `data:giochi` compone, e il suo primo giorno. */
  edizione: 'A', dal: '2027-01-01',
  /** Mosse da trovare al massimo in un puzzle; semimosse della linea tenuta con una «Valuta». */
  maxMosseMie: 3, profonditaLineaMax: 6,
  /** Posizioni «Valuta» per classe e difficoltà: uguali per ogni classe, così il posto della domanda non dice la risposta. */
  gradi: { facile: 107, media: 107, difficile: 30 },
} as const;
/** Primi passi (7). */
export const PRIMI_PASSI = { tappe: 6, eserciziPerTappa: 3, caratteriSpiegazione: 160, semiDiProva: 10_000 } as const;
/** Budget della fase 2 (3.2, 3.3, 4.3, 9). */
export const BUDGET_HUB = {
  primoCaricamentoBytes: 90 * 1024, schermataBytes: 50 * 1024, riquadroBytes: 8 * 1024, maestroBytes: 12 * 1024, carattereBytes: 40 * 1024,
  valutaBytes: 30 * 1024, eloBytes: 80 * 1024, giornoBytes: 200 * 1024,
} as const;
