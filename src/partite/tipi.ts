// Tipi di SPEC_ANALISI. Quelli salvati stanno in core/model (schema 2); qui restano le interfacce degli
// archivi (realizzate in `archivio.ts`) e ciò che vive solo in memoria.
import type { Color, GameAnalysis, ImportedGame, UserBase } from '../core/model';

export type { GameAnalysis, ImportedGame, Mistake } from '../core/model';
export type Fonte = ImportedGame['source'];
export type Risultato = ImportedGame['result'];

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
