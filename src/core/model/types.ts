// Tipi del modello dei dati (SPEC 3, revisione 2). Solo dichiarazioni: nessuna logica.
// Regola n.1: ogni dato scacchistico ha `src`, che punta a una voce del registro delle fonti (SourceRef).

export const FORMAT_VERSION = 1;

export type Level = 1 | 2 | 3 | 4 | 5;
export type Color = 'w' | 'b';

// ---- 3.2 Fonti ---------------------------------------------------------------------------------
export const SOURCE_KINDS = [
  'chess-openings', 'lichess-explorer', 'lichess-masters', 'lichess-games-archive',
  'lichess-cloud-eval', 'lichess-eval-archive', 'stockfish-pipeline',
  'lichess-puzzles', 'lichess-broadcast', 'team-text', 'derived',
] as const;
export type SourceKind = (typeof SOURCE_KINDS)[number];
export type SourceParamValue = string | number | string[];

export interface SourceRef {
  id: string;
  kind: SourceKind;
  url: string; // mai con token o dati personali
  retrievedAt: string;
  version: string;
  license: string;
  params: Record<string, SourceParamValue>;
}
/** `public/data/sources.json` */
export interface SourcesFile {
  formatVersion: number;
  sources: SourceRef[];
}

// ---- 3.4 Aperture ------------------------------------------------------------------------------
export interface Opening {
  id: string;
  eco: string;
  name: string;
  nameIt?: string;
  family: string;
  uci: string[];
  key: string;
  firstMove: string;
  src: string;
  /** Partite di ogni livello (1-5) che passano dalla posizione dell'apertura, ogni `popularity.per` partite; assente = nessuna. */
  pop?: number[];
}
export interface OpeningsFile {
  formatVersion: number;
  /** Fonti di `Opening.pop` (una per livello) e scala. */
  popularity?: { src: string[]; per: number };
  openings: Opening[];
}

// ---- 3.5 Posizioni -----------------------------------------------------------------------------
export interface MoveStats {
  uci: string;
  games: number;
  white: number;
  draws: number;
  black: number;
}
export interface LevelStats {
  src: string;
  games: number;
  white: number;
  draws: number;
  black: number;
  moves: MoveStats[];
  otherGames: number;
}
export interface PvLine {
  moves: string[];
  cp?: number;
  mate?: number;
}
export interface Evaluation {
  src: string;
  depth: number; // OBBLIGATORIA (Regola n.1)
  knodes?: number;
  nodes?: number;
  multipv: number;
  pvs: PvLine[];
}
export interface PositionRecord {
  key: string;
  openings?: string[];
  stats?: Partial<Record<Level, LevelStats>>;
  eval?: Evaluation;
  threat?: Evaluation;
  explanations?: Record<string, Explanation>;
}
/** `public/data/pos/<hh>.json.gz` */
export interface PositionBucketFile {
  formatVersion: number;
  bucket: string; // "00".."ff"
  records: PositionRecord[];
}

// ---- 3.10 Confutazioni (conf/) -----------------------------------------------------------------
export interface RefutationSet {
  key: string; // P: posizione in cui muovo io
  byMove: Record<string, Evaluation>; // w (UCI) -> eval(P+w)
}
/** `public/data/conf/<hh>.json.gz` */
export interface RefutationBucketFile {
  formatVersion: number;
  bucket: string;
  sets: RefutationSet[];
}

// ---- 3.6 Repertorio ----------------------------------------------------------------------------
export const MY_MOVE_RULES = ['punizione', 'scelta', 'identita', 'migliore'] as const;
export type MyMoveRule = (typeof MY_MOVE_RULES)[number];
export const OPP_CLASSES = ['solida', 'errore-utile'] as const;
export const OPP_WHY = ['vantaggio', 'tattica', 'trappola'] as const;
export const EXCLUDED_REASONS = ['rara', 'campione-piccolo', 'non-utile'] as const;
export const LEAF_REASONS = ['copertura', 'profondita', 'dati-insufficienti', 'analisi-non-disponibile'] as const;

export interface OppMove {
  uci: string;
  freq: number; // frazione 0..1
  games: number;
  cls: (typeof OPP_CLASSES)[number];
  why?: (typeof OPP_WHY)[number][];
  ext?: true;
}
export interface ExcludedMove {
  uci: string;
  freq: number;
  reason: (typeof EXCLUDED_REASONS)[number];
}
export interface TreeNode {
  key: string;
  ply: number;
  reach: number; // frazione 0..1
  parent?: number; // indice nell'elenco dei nodi
  via?: string;
  main?: true;
  my?: { uci: string; rule: MyMoveRule };
  opp?: OppMove[];
  excluded?: ExcludedMove[];
  leaf?: (typeof LEAF_REASONS)[number];
}
export interface TreeMetrics {
  solidityCp: number;
  popularity: number;
  theoryLoad: number;
  coverage5: number;
  S: number;
  T: number;
}
export interface RepertoireTree {
  id: string;
  color: Color;
  level: Level;
  key?: string;
  /** Etichetta basata sulle mosse quando il nome dell'apertura farebbe pensare all'altro colore (V1-077). */
  label?: string;
  firstMove?: string;
  params: Record<string, number>;
  nodes: TreeNode[];
  metrics: TreeMetrics;
}
// ---- Albero unico (SPEC_UNICA 1.4): un solo albero per apertura, unione delle fasce --------------
// In SPEC_UNICA si chiama `RepertoireTree`: qui ha un nome suo finché i file per fascia sono ancora letti (fino a U8).
/**
 * Mossa dell'avversario: `freq`, partite, classe e motivi sono quelli della fascia `da` (nessuna media). `freqTutti` è la
 * frequenza su tutte le partite delle fasce presenti nella posizione (`statisticheDi(record, 'tutti')`): è quella da usare
 * per confrontare mosse sorelle, che in `freq` possono venire da fasce diverse.
 */
export interface OppMoveUnita extends OppMove { da: Level; freqTutti?: number }
export interface ExcludedMoveUnita extends ExcludedMove { da: Level; freqTutti?: number }
export interface NodoUnito extends Omit<TreeNode, 'opp' | 'excluded'> {
  /** La prima fascia il cui albero contiene il nodo; `reach` è quello di questa fascia. */
  giro: Level;
  fasce: Level[];
  /** Fasce in cui il nodo è una foglia, in ordine crescente: una linea finisce anche qui. */
  fine?: Level[];
  /** `reach` nella fascia `fine[0]` (il giro della linea che finisce qui). C'è se e solo se c'è `fine`. */
  reachFine?: number;
  opp?: OppMoveUnita[];
  excluded?: ExcludedMoveUnita[];
}
export interface MetricheUnite {
  solidityCp: number;
  popularity: number;
  /** Mie posizioni distinte fino a ogni giro, da 1 a 5. */
  positions: number[];
}
export interface AlberoUnito {
  /** Quello della v1 senza la cifra della fascia: "w-italian-game". */
  id: string;
  color: Color;
  key?: string;
  label?: string;
  firstMove?: string;
  /** Posizione che dà il nome all'apertura (`posizioneChiave`). Non sta nei file: la aggiunge chi carica l'albero per studiarlo. */
  posizioneChiave?: string;
  /** Fasce unite, in ordine crescente. */
  bands: Level[];
  params: Partial<Record<Level, Record<string, number>>>;
  nodes: NodoUnito[];
  metrics: MetricheUnite;
}

// ---- File degli alberi uniti (SPEC_UNICA 5): `rep/index.json.gz` e `rep/<id>.json.gz` ------------
/** `public/data/rep/<id>.json.gz`: un solo albero. `src` = fonte derivata dell'albero. */
export interface FileAlberoUnito { formatVersion: number; src: string; tree: AlberoUnito }
export type GruppoProposte = 'bianco' | 'e4' | 'd4';
export interface VoceIndiceRepertorio {
  id: string;
  src: string;
  color: Color;
  key: string;
  nameIt?: string;
  label?: string;
  firstMove?: string;
  bands: Level[];
  /** Falso per le aperture generiche del Bianco: restano nei file ma non si offrono a chi non le ha già scelte. */
  listed: boolean;
  metrics: MetricheUnite;
}
/** Confronto con un'altra proposta dello stesso gruppo: solo numeri (i testi li compone l'interfaccia). */
export interface ConfrontoProposta {
  metric: 'solidity' | 'popularity' | 'positions';
  value: number;
  other: { treeId: string; value: number };
}
export interface PropostaUnita {
  id: string;
  treeId: string;
  group: GruppoProposte;
  /** Posto nel gruppo, da 1; la prima è «Per cominciare». */
  order: number;
  pros: ConfrontoProposta[];
  cons: ConfrontoProposta[];
}
export interface IndiceRepertori {
  formatVersion: number;
  /** Versione della sequenza delle gare (SPEC_HUB 6.1): la scrive `data:bundle`. */
  seq?: string;
  trees: VoceIndiceRepertorio[];
  proposals: PropostaUnita[];
}

export type ProposalCategory = 'sistema' | 'classica-tattica';
/**
 * La categoria scritta nel file: la casella, oppure `altra` per un ripiego che non è né un sistema né una «classica e tattica»
 * (mai un'etichetta non vera). Il tipo resta aperto a `string` perché una schermata senza voce per `altra` non mostri niente;
 * i soli valori ammessi li controllano `validateProposal` e V5.
 */
export type CategoriaProposta = ProposalCategory | (string & Record<never, never>);
export interface Proposal {
  id: string;
  treeId: string;
  category: CategoriaProposta;
  pros: Explanation[];
  cons: Explanation[];
  planId?: string;
  /**
   * Presente solo se la proposta è un ripiego (SPEC 3.6.4, V1-077): nel gruppo manca una chiave del tipo cercato e si propone la
   * seconda migliore. `message` dice che cosa manca; `keyClass` è il tipo vero della chiave (`altra`: né sistema né classica e
   * tattica, e allora anche `category` è `altra`).
   */
  fallback?: ProposalFallback;
}
export interface ProposalFallback {
  message: string;
  keyClass: ProposalCategory | 'altra';
}
/** `public/data/rep/<livello>.json.gz` */
export interface RepertoireFile {
  formatVersion: number;
  level: Level;
  trees: RepertoireTree[];
  proposals: Proposal[];
}

// ---- 3.7 Obiettivo e piani ---------------------------------------------------------------------
// Il formato esatto non è fissato dalla SPEC: questa è la forma minima dei fatti elencati in 3.7.
export interface PlanRecord {
  id: string;
  key: string; // posizione della chiave (famiglia o variante)
  src: string[]; // fonti `lichess-masters` usate
  mainLine: string[]; // UCI, al massimo 12 semimosse
  pawnPushes: { uci: string; weight: number }[];
  castling: { w: number; b: number } | null; // quote 0..1; `null` = non calcolabile dai dati (mai uno zero)
  /** Quota (0..1) delle partite coperte dai rami su cui poggia `castling`; presente se e solo se `castling` non è `null`. */
  castlingReach?: number;
  structure: { centralPawns: number; openFiles: string[]; halfOpenFiles: string[]; isolated: string[]; doubled: string[]; passed: string[] };
  /** Case di arrivo di cavalli e alfieri; `color` è il colore del pezzo (le due parti non si sommano mai). */
  pieceSquares: { piece: 'N' | 'B'; color: 'w' | 'b'; square: string; weight: number }[];
  evalKey: Evaluation;
  evalEnd: Evaluation;
  explanation: Explanation;
}
export interface PlansFile {
  formatVersion: number;
  plans: PlanRecord[];
}

// ---- 3.8 Spiegazioni e fatti -------------------------------------------------------------------
export const EXPLANATION_TYPES = ['mossa', 'errore-avversario', 'confutazione', 'piano', 'pro', 'contro', 'puzzle', 'fuori-repertorio'] as const;
export type ExplanationType = (typeof EXPLANATION_TYPES)[number];
export const WORD_SCALE = ['equilibrio', 'leggero-vantaggio', 'vantaggio-chiaro', 'vantaggio-decisivo'] as const;
export type WordScaleLabel = (typeof WORD_SCALE)[number];
export const STATIC_KINDS = ['attacca', 'indifeso', 'non-ripreso', 'centro', 'sviluppo', 'arrocco'] as const;
/** Metriche d'albero (SPEC 3.6.4) citabili da un fatto `metrica` (V1-019, da V1-016). */
export const METRIC_NAMES = ['solidity', 'popularity', 'theoryLoad', 'coverage5', 'S', 'T'] as const;
export type MetricFactName = (typeof METRIC_NAMES)[number];
/** Tipi di fatto (SPEC 3.8; `metrica` aggiunto da V1-019). */
export type Distacco = 'minimo' | 'piccolo' | 'sensibile';
export const FACT_TYPES = ['valutazione', 'migliore', 'perdita', 'materiale', 'matto', 'minaccia', 'frequenza', 'risultati', 'statico', 'principio', 'nome', 'tema', 'metrica', 'soluzione', 'effetto', 'confronto'] as const;

export type Fact =
  | { type: 'valutazione'; pos: string; side: Color; scale: WordScaleLabel }
  | { type: 'migliore'; pos: string; uci: string }
  | { type: 'perdita'; pos: string; uci: string; minCp: number }
  // `puzzleId` (V1-052): il fatto si verifica sulla soluzione dell'archivio dei puzzle (non su una valutazione del motore).
  | { type: 'materiale'; base: string; line: string[]; side: Color; points: number; puzzleId?: string; minimo?: boolean }
  | { type: 'matto'; base: string; side: Color; inN: number; puzzleId?: string }
  | { type: 'minaccia'; pos: string; uci: string; effect: 'materiale' | 'matto' }
  // `top` (V1-077): la mossa è la più giocata della posizione per la fascia.
  | { type: 'frequenza'; pos: string; level: Level; uci: string; percent: number; top?: boolean }
  // Confronto con la prima scelta del motore `a`; `secondo`: `b` è la seconda linea (V1-077).
  | { type: 'confronto'; pos: string; a: string; b: string; distacco: Distacco; secondo: boolean }
  | { type: 'risultati'; pos: string; level: Level; white: number; draws: number; black: number }
  | { type: 'statico'; pos: string; kind: (typeof STATIC_KINDS)[number]; params: Record<string, string | number> }
  // Effetto di una mossa (V1-075): `pos` è la posizione PRIMA di `uci`; i tipi e i parametri sono in core/explain/effetti.ts.
  | { type: 'effetto'; pos: string; uci: string; kind: string; params: Record<string, string> }
  | { type: 'principio'; pos: string; id: string; outcome: string }
  | { type: 'nome'; pos: string; openingId: string }
  | { type: 'tema'; puzzleId: string; theme: string }
  // Metrica d'albero: `value` nell'unità salvata in `TreeMetrics` (solidity in cp; popularity, coverage5, S, T quote 0..1; theoryLoad numero di posizioni).
  | { type: 'metrica'; treeId: string; metric: MetricFactName; value: number }
  // Soluzione di un puzzle (V1-052): mosse UCI dell'archivio dalla posizione mostrata (dopo `moves[0]`) e fonte (`Puzzle.src`).
  | { type: 'soluzione'; puzzleId: string; line: string[]; src: string };
export type FactType = Fact['type'];

export interface Explanation {
  pos: string;
  move?: string;
  type: ExplanationType;
  author: 'auto' | 'coach';
  /**
   * Colore a cui il testo dice «tu»: c'è in tutte e sole le spiegazioni pubblicate con `author: 'coach'` e tipo `mossa`
   * (lo mette la pubblicazione, dal file d'origine; i file in data/manual non lo contengono).
   */
  you?: 'w' | 'b';
  base: string;
  deep: string;
  /**
   * La frase del maestro (V2-032): al massimo 12 parole. Nei file c'è solo se scritta a mano; per le altre la calcola
   * `core/explain` dai fatti (`fraseDi`), quando la posizione viene letta.
   */
  frase?: string;
  facts: Fact[];
  src: string[];
  template?: string;
}

// ---- 3.9 Principi ------------------------------------------------------------------------------
export const PRINCIPLE_CHECKS = ['sviluppo', 'centro', 'sicurezzaRe', 'stessoPezzo', 'donnaPresto', 'pezziIndifesi', 'torriCollegate'] as const;
export interface Principle {
  id: string;
  text: string;
  status: 'bozza' | 'approvato';
  check: (typeof PRINCIPLE_CHECKS)[number];
  params?: Record<string, number>;
  src: string; // fonte `team-text` (V1-006)
}
export interface PrinciplesFile {
  formatVersion: number;
  principles: Principle[];
}

// ---- 3.11 Puzzle -------------------------------------------------------------------------------
export interface Puzzle {
  id: string;
  fen: string;
  moves: string[];
  rating: number;
  rd: number;
  popularity: number;
  plays: number;
  themes: string[];
  openingTags: string[];
  families: string[];
  rowHash: string;
  src: string;
}
export interface PuzzlesFile {
  formatVersion: number;
  puzzles: Puzzle[];
}

// ---- 3.12 Corso --------------------------------------------------------------------------------
export const EXAMPLE_CHECKS = ['mosse-legali', 'scacco', 'matto', 'stallo', 'materiale', 'principio'] as const;
export type Step =
  // `mostra`: scacchiera di un concetto dopo un esempio. "prima" = posizione dell'esempio; una mossa (UCI, tra quelle di `expect`)
  // = posizione dopo quella. Assente = dopo la mossa giocata dall'utente.
  | { type: 'concetto'; text: string; mostra?: string }
  // `principle`: obbligatorio con `check: 'principio'` (id di un principio di `principi.json`), vietato con gli altri check.
  // Con `principio`, `expect` = mosse che migliorano il principio e non perdono più di `CORSO_MAX_LOSS_CP`; `avoid` = le altre
  // che lo migliorano (obbligatorio se ce ne sono, assente se no, vietato con gli altri check): seguono il principio ma costano.
  // `puzzleId` (facoltativo): la FEN è la posizione mostrata del puzzle e la sua soluzione è in `expect`.
  | { type: 'esempio'; fen: string; prompt: string; expect: string[]; check: (typeof EXAMPLE_CHECKS)[number]; principle?: string; avoid?: string[]; puzzleId?: string; src: string }
  | { type: 'esercizi'; theme: string; count: number };
export interface Lesson {
  id: string;
  module: 'basi' | 'tattica' | 'principi';
  order: number;
  title: string;
  status: 'bozza' | 'approvato';
  steps: Step[];
}
export interface CourseFile {
  formatVersion: number;
  lessons: Lesson[];
}

// ---- 3.13 Dati dell'utente ---------------------------------------------------------------------
export interface UserBase {
  createdAt: string;
  updatedAt: string;
  deleted: boolean;
}
export type Notation = 'simboli' | 'lettere';
export type ExplanationDepth = 'base' | 'approfondita';
export interface Profile extends UserBase {
  id: 'profile';
  /** Difficoltà di partenza dei puzzle, dalla prova iniziale (400-2900). */
  puzzleStart?: number;
  color?: Color;
  notation?: Notation;
  theme?: 'chiaro' | 'scuro' | 'sistema';
  boardStyle?: string;
  explanation?: ExplanationDepth;
  sound?: { enabled?: boolean; volume?: number };
  reducedMotion?: boolean;
  plan?: {
    dailyNew?: number; dailyReviews?: number;
    /** Tetto di tempo al giorno: 5, 10 (predefinito), 20 o 30 (`TETTO.minuti`). */
    minutes?: number;
    /** Come si ripassa: tutta la linea (predefinito) o solo la posizione. */
    ripassi?: 'linea' | 'posizione';
    /** Ultima proposta di programma a cui l'utente ha risposto. */
    lastProposalAt?: string;
  };
  advanced?: { toleranceCp?: number; maxMoves?: number };
  /**
   * Borsa aperta delle preferenze (SPEC_HUB 1.2): valori ammessi e predefiniti in `PREFERENZE` (core/params). Chiavi e valori
   * sconosciuti si conservano com'erano: chi legge usa il predefinito (e legge con `Object.hasOwn`).
   */
  prefs?: Record<string, string>;
  /** Solo per la schermata Oggi «La mia»: ordine e accensione dei riquadri. Id sconosciuti e doppioni si conservano (vale il primo). */
  oggi?: { id: string; on: boolean }[];
}
export interface RepertoireRecord extends UserBase {
  id: string; // UUID
  color: Color;
  /** Albero unico scelto, es. "w-italian-game". Assente = repertorio v1 non riconosciuto: si vede come non disponibile. */
  treeId?: string;
  choices: { key: string; uci: string }[];
  dataVersion: string;
}
export interface Card extends UserBase {
  id: string; // `${color}:${key}`
  uci: string;
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  reps: number;
  lapses: number;
  state: 0 | 1 | 2 | 3;
  last_review?: string;
  suspended: boolean;
}
export interface Review {
  id: string; // UUID (i ripassi non hanno createdAt/updatedAt/deleted: solo aggiunte)
  cardId: string;
  ts: string;
  rating: 1 | 2 | 3 | 4;
  answerUci: string;
  correct: boolean;
  hintUsed: boolean;
  ms: number;
  log?: Record<string, string | number>; // campi del log ts-fsrs
  deviceId: string;
  /** Giorno locale "AAAA-MM-GG" al momento della risposta: lo scrive `storage`. Assente nei record della versione 1. */
  day?: string;
  /** Posto nella storia della scheda quando le date non bastano (orologio tornato indietro): lo scrive `storage`. */
  ordine?: number;
}
export interface PuzzleAttempt extends UserBase {
  id: string;
  puzzleId: string;
  ts: string;
  solved: boolean;
  firstTry: boolean;
  ms: number;
  /** I temi del puzzle al momento del tentativo. */
  themes?: string[];
  /** Rating del puzzle: serve a ritrovarlo nella raccolta per fasce («Rivedi i puzzle sbagliati»). */
  puzzleRating?: number;
  /** Punteggio personale dopo la risposta (Glicko-2); assente = tentativo senza punteggio. */
  score?: { r: number; rd: number; vol: number };
  /** Giorno locale del tentativo: lo scrive `storage`. Assente nei record della versione 1. */
  day?: string;
  /** Come `Review.ordine`, sulla storia di tutti i tentativi. */
  ordine?: number;
}
export interface CourseProgress extends UserBase {
  lessonId: string;
  state: 'non-iniziata' | 'in-corso' | 'completata';
  completedAt?: string;
  /** Giorno locale di `completedAt`: lo scrive `storage`. */
  completedDay?: string;
  /** Passo a cui si è arrivati (da 0) ed esercizi già fatti: servono a riprendere dal punto giusto. */
  step?: number;
  done?: number;
}
export const ENGINE_FULL_STATES = ['assente', 'in-corso', 'pronto', 'non-disponibile'] as const;
/** Dati del dispositivo: NON vanno nel backup. */
export interface Meta {
  id: string;
  deviceId: string;
  schemaVersion: number;
  lastBackupAt?: string;
  persist?: boolean;
  sessions: number;
  engineFull?: { state: (typeof ENGINE_FULL_STATES)[number]; piecesPresent: number[]; version?: string; failedStarts?: number; abandonedStarts?: number };
  strongAnalysis?: boolean;
  /** Nomi utente per scaricare le partite: solo sul dispositivo. Mai password o token. */
  accounts?: { chesscom?: string; lichess?: string };
}
/** Piano di oggi (SPEC 3.13): calcolato, è una proposta e non un limite. Non si salva. */
export interface DailyPlan {
  date: string; // AAAA-MM-GG locale
  reviewIds: string[];
  newIds: string[];
  estimatedMinutes: number;
  extraBlocks: number; // quante volte è stato usato "Ancora 5 minuti"
}

// ---- Schema 2: risposte, partite, analisi, errori in partita (SPEC_V2 1.1, SPEC_ANALISI 6.1) -----
/**
 * I tipi di risposta che l'app conosce. L'archivio e il backup accettano anche parole nuove (`^[a-z][a-z-]{0,19}$`,
 * SPEC_HUB 1.3): chi legge ignora quelle che non sono in questo elenco.
 */
export const ANSWER_KINDS = ['linea', 'sfida', 'maestri', 'errori', 'gara', 'giorno', 'valuta', 'elo'] as const;
export const ANSWER_RESULTS = ['giusta', 'equivalente', 'vicina', 'sbagliata', 'mostrata', 'senza-analisi'] as const;
/** Archivio `answers`: solo aggiunte. */
export interface ExtraAnswer {
  id: string; // UUID
  ts: string;
  kind: (typeof ANSWER_KINDS)[number];
  run: string; // UUID della sessione
  /** linea: id della linea · maestri e errori: id della partita (tolto se la partita si elimina). */
  ref?: string;
  /** gara: `r:<cardId>` · giorno: `<n>:p:<id>` o `<n>:v:<chiave>` · valuta: `v:<chiave>` · elo: `e:<id>`. */
  item: string;
  answerUci?: string;
  result: (typeof ANSWER_RESULTS)[number];
  ms: number;
  deviceId: string;
  /** Giorno locale al momento della risposta: lo scrive `storage`. */
  day?: string;
}

/** Come può finire una partita di Palestra. */
export const RUN_ENDS = ['errore', 'tempo', 'contenuti', 'chiusa'] as const;
/** I giochi che l'app conosce; come per le risposte, parole nuove si accettano e chi legge le ignora. */
export const RUN_GAMES = ['errore', 'tempo', 'duello', 'giorno', 'valuta', 'elo'] as const;
/** Archivio `runs` (SPEC_HUB 1.1): solo aggiunte, nel backup. */
export interface Run {
  /** UUID, lo stesso di `answers.run`. */
  id: string;
  ts: string;
  /** Giorno locale di `ts`: lo scrive `storage`. */
  day: string;
  deviceId: string;
  game: (typeof RUN_GAMES)[number];
  /** Con che cosa si confronta il record: "errore:0k3-7ab", "tempo:3:puzzle". */
  cat: string;
  score: number;
  total: number;
  ms: number;
  end: (typeof RUN_ENDS)[number];
  /** Seme e versione della sequenza (SPEC_HUB 6.1). */
  seed?: string;
  seq?: string;
  /** Sfida del giorno: "A:2026-12-30" (edizione e data). */
  ref?: string;
  /** Sfida del giorno: una lettera per risposta, g / v / x / n. */
  marks?: string;
  /** Duello: punti di chi ha invitato. */
  rival?: number;
}
export const GAME_SOURCES = ['chesscom', 'lichess', 'pgn'] as const;
export const GAME_RESULTS = ['1-0', '0-1', '1/2-1/2', '*'] as const;
/** Partita importata. I nomi dei giocatori non si salvano mai. */
export interface ImportedGame extends UserBase {
  id: string; // "chesscom:<codice>" · "lichess:<codice>" · "pgn:<sha256>"
  source: (typeof GAME_SOURCES)[number];
  url?: string;
  playedAt?: string;
  myColor: Color;
  myElo?: number;
  oppElo?: number;
  result: (typeof GAME_RESULTS)[number];
  ending?: string;
  speed?: string;
  timeControl?: string;
  /** Mosse in UCI standard dalla posizione iniziale. */
  moves: string[];
  clocksMs?: number[];
}
/** Analisi di una partita: ricalcolabile, non va nel backup. */
export interface GameAnalysis {
  gameId: string;
  formatVersion: number;
  engine: string;
  analyzedAt: string;
  complete: boolean;
  /** `pass` 0 = dati dell'app, 1 = veloce, 2 = approfondita. */
  positions: { ply: number; pass: 0 | 1 | 2; eval: Evaluation }[];
}
/** Esercizio nato da un errore in partita. */
export interface Mistake extends UserBase {
  id: string; // "<colore>:<chiave di posizione>"
  gameId: string;
  ply: number;
  playedUci: string;
  before: Evaluation;
  after: Evaluation;
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  reps: number;
  lapses: number;
  state: 0 | 1 | 2 | 3;
  last_review?: string;
  suspended: boolean;
}

// ---- 3.14 Backup -------------------------------------------------------------------------------
export const BACKUP_FORMAT = 'scacchi-aperture-backup';
export const BACKUP_FORMAT_VERSION = 2;
export const BACKUP_STORES = ['profile', 'repertoires', 'cards', 'reviews', 'puzzleAttempts', 'courseProgress', 'answers', 'games', 'mistakes', 'runs'] as const;
export interface Backup {
  format: typeof BACKUP_FORMAT;
  formatVersion: number;
  exportedAt: string;
  app: { version: string; dataVersion: string };
  deviceId: string;
  stores: {
    profile: Profile[];
    repertoires: RepertoireRecord[];
    cards: Card[];
    reviews: Review[];
    puzzleAttempts: PuzzleAttempt[];
    courseProgress: CourseProgress[];
    answers: ExtraAnswer[];
    games: ImportedGame[];
    mistakes: Mistake[];
    runs: Run[];
  };
  sha256: string;
}

// ---- Minigiochi: file di `public/data/giochi/` (SPEC_HUB 4) ------------------------------------
export const CLASSI_VALUTA = ['bianco', 'pari', 'nero'] as const;
export type ClasseValuta = (typeof CLASSI_VALUTA)[number];
export const DIFFICOLTA_VALUTA = ['facile', 'media', 'difficile'] as const;
export interface VoceValuta {
  /** `positionKey`: la stessa della posizione in `pos/`. */
  key: string;
  /** Prima linea, centipedoni dal punto di vista del Bianco, come in `pos/`. */
  cp: number;
  depth: number;
  /** `Evaluation.src` della posizione. */
  src: string;
  classe: ClasseValuta;
  difficolta: (typeof DIFFICOLTA_VALUTA)[number];
}
/** `giochi/valuta.json.gz` */
export interface FileValuta {
  formatVersion: number;
  posizioni: VoceValuta[];
}
/** Partita di «Indovina l'Elo». `id` è ricavato dal contenuto (non è l'identificativo dell'archivio). */
export interface PartitaElo {
  id: string;
  w: number;
  b: number;
  r: '1-0' | '0-1' | '1/2-1/2';
  /** Mosse in notazione UCI, separate da spazio. */
  uci: string;
}
/** `giochi/elo.json.gz` */
export interface FileElo {
  formatVersion: number;
  src: string;
  cadenza: string;
  mese: string;
  partite: PartitaElo[];
}

/** Domanda della sfida del giorno: completa, non dipende da altri file. */
export type DomandaGiorno =
  | { tipo: 'puzzle'; puzzle: Puzzle }
  /** `linea` = l'inizio della prima linea del motore (UCI), come in `pos/` quando l'edizione è stata composta. */
  | { tipo: 'valuta'; posizione: VoceValuta & { linea: string[] } };
/** `giochi/giorno-<edizione>.json.gz` (SPEC_HUB 5): un'edizione pubblicata non cambia più. */
export interface FileGiorno {
  formatVersion: number;
  edizione: string;
  /** Primo giorno (AAAA-MM-GG) in cui l'edizione vale. */
  dal: string;
  /** Un elenco di domande per giorno, dalla più facile alla più difficile. */
  giorni: DomandaGiorno[][];
}
/** `data/riferimento/edizioni.json`: le edizioni congelate. `sha256` è del testo JSON (non compresso) del file. */
export interface EdizioniGiorno {
  formatVersion: number;
  edizioni: { edizione: string; dal: string; file: string; sha256: string }[];
}

// ---- 3.15 Manifest -----------------------------------------------------------------------------
export interface ManifestFile {
  path: string;
  bytes: number;
  sha256: string;
}
export interface DataManifest {
  formatVersion: number;
  dataVersion: string;
  params: Record<string, unknown>;
  files: ManifestFile[];
}

// ---- «Indovina la mossa» (SPEC_V2 6.7): file in `public/data/maestri` ---------------------------------
export interface GuessQuestion {
  /** Indice in `moves` (da 0) della mossa del vincitore da indovinare: la posizione è quella dopo `moves.slice(0, ply)`. */
  ply: number;
  /** Posizione prima della mossa: linee in ordine di chi muove, punteggi dal punto di vista del Bianco. */
  eval: Evaluation;
  /** Solo se la mossa della partita non è tra le linee di `eval`: posizione DOPO la mossa, 1 linea. */
  played?: Evaluation;
}
export interface GuessGame {
  /** Ultimo segmento di `url`. */
  id: string;
  /** Fonte `lichess-broadcast` del mese. */
  src: string;
  url: string;
  /** I nomi ci sono solo se presenti nel PGN: non si ricostruiscono. */
  white?: string;
  black?: string;
  whiteElo: number;
  blackElo: number;
  event: string;
  date: string;
  round?: string;
  /** Id dell'ultima apertura con nome. */
  opening: string;
  winner: Color;
  /** UCI standard, partita intera. */
  moves: string[];
  /** Assente solo se finisce con matto. */
  finalEval?: Evaluation;
  questions: GuessQuestion[];
}
export interface GuessIndexEntry extends Pick<GuessGame, 'id' | 'url' | 'white' | 'black' | 'whiteElo' | 'blackElo' | 'event' | 'date' | 'round' | 'opening' | 'winner'> {
  /** `g-0` … `g-4`: il file che contiene la partita. */
  file: string;
  /** Famiglia dell'apertura (come `Opening.family`). */
  family: string;
  /** Quante posizioni si chiedono (`questions.length`). */
  questions: number;
  /** Le semimosse chieste (`questions[i].ply`), in ordine: al catalogo basta l'indice. */
  plies: number[];
}
/** `public/data/maestri/index.json.gz` */
export interface GuessIndexFile {
  formatVersion: number;
  license: 'CC-BY-SA-4.0';
  games: GuessIndexEntry[];
}
/** `public/data/maestri/g-<n>.json.gz` */
export interface GuessGamesFile {
  formatVersion: number;
  games: GuessGame[];
}
