// Tipi di SPEC_ANALISI 6.1. Con lo schema 2 (A1) passano in core/model; i due archivi qui sotto sono
// le interfacce che `storage` dovrà realizzare.
import type { PosizioneAnalizzata } from '../core/analisi';
import type { Color, Evaluation, UserBase } from '../core/model';

export type Fonte = 'chesscom' | 'lichess' | 'pgn';
export type Risultato = '1-0' | '0-1' | '1/2-1/2' | '*';

export interface ImportedGame extends UserBase {
  id: string; // "chesscom:<codice>" · "lichess:<codice>" · "pgn:<sha256>"
  source: Fonte;
  url?: string;
  playedAt?: string;
  myColor: Color;
  myElo?: number;
  oppElo?: number;
  result: Risultato;
  ending?: string;
  speed?: string;
  timeControl?: string;
  /** Mosse in UCI standard dalla posizione iniziale. */
  moves: string[];
  clocksMs?: number[];
}

export interface GameAnalysis {
  gameId: string;
  formatVersion: number;
  engine: string;
  analyzedAt: string;
  complete: boolean;
  /** Per la stessa posizione può esserci più di una voce (una per passata). */
  positions: PosizioneAnalizzata[];
}

export interface Mistake extends UserBase {
  id: string; // "<colore>:<chiave di posizione>"
  gameId: string;
  ply: number; // indice della posizione prima dell'errore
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

export interface ArchivioPartite {
  leggi(id: string): Promise<ImportedGame | undefined>;
  salva(partita: ImportedGame): Promise<void>;
}

export interface ArchivioAnalisi {
  leggi(gameId: string): Promise<GameAnalysis | undefined>;
  /** Sostituisce l'analisi della partita. Il limite `keepAnalyses` lo applica l'archivio. */
  salva(analisi: GameAnalysis): Promise<void>;
}

export type Mosse = Pick<ImportedGame, 'moves' | 'clocksMs'>;

/** Partita trovata, solo in memoria: i nomi non si salvano mai. */
export interface PartitaTrovata
  extends Omit<ImportedGame, keyof UserBase | 'myColor' | 'myElo' | 'oppElo' | 'moves' | 'clocksMs'> {
  /** Contate senza rigiocarle. */
  semimosse: number;
  /** Rigioca la partita quando viene scelta; lancia `ErroreImportazione` se non si legge. */
  mosse(): Mosse;
  nomi: { w?: string; b?: string };
  elo: { w?: number; b?: number };
  /** Dal nome utente; per il PGN manca e va chiesto. */
  myColor?: Color;
  /** Meno di `minPlies` semimosse: in elenco, ma non si analizza. */
  troppoCorta: boolean;
}
