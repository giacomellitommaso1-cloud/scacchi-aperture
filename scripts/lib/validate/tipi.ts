// Tipi comuni a tutti i controlli di `npm run validate` (SPEC 6).
// Ogni controllo è una funzione pura sul contesto: riceve i file, restituisce scarti e avvisi.
import type { Errors, SourceRegistry } from '../../../src/core/model';

/** Archivio delle aperture pubblicato: lo usano V7 (famiglie dei puzzle) e V10 (nomi del glossario). */
export const APERTURE_FILE = 'public/data/openings.json.gz';

/** Un contenuto (o un file) rifiutato: file, identificativo, tipo di controllo, motivo in italiano. */
export interface Scarto {
  file: string;
  id: string;
  tipo: string;
  motivo: string;
}

export interface EsitoControllo {
  id: string;
  nome: string;
  /** Unità controllate da questo controllo (informativo: l'esito complessivo usa V1). */
  controllati: number;
  scarti: Scarto[];
  avvisi: string[];
}

export interface Controllo {
  id: string;
  nome: string;
  esegui(ctx: Contesto): EsitoControllo;
}

/** Controllo asincrono: V5 e V8 chiamano `buildTree` e `calcolaFattiPiano`, che sono asincroni. */
export interface ControlloAsincrono {
  id: string;
  nome: string;
  esegui(ctx: Contesto): Promise<EsitoControllo>;
}

export type ControlloQualsiasi = Controllo | ControlloAsincrono;

export type LetturaJson = { ok: true; valore: unknown } | { ok: false; motivo: string };

/** Origine del registro delle fonti usato dai controlli. */
export type OrigineRegistro = 'public' | 'cache' | 'assente';

export interface Contesto {
  /** Radice del progetto (cartella con package.json). */
  radice: string;
  /** Vero in CI: il validatore non usa mai `.cache/`. */
  ci: boolean;
  /** Valore di LICHESS_TOKEN dall'ambiente. Non va mai stampato né scritto. */
  tokenLichess?: string;
  /** Percorsi relativi con "/" dei file di public/data e data/manual, ordinati. */
  file: string[];
  /** Byte su disco (compressi, come sono nel bundle). */
  byte(rel: string): number;
  /** Byte grezzi del file (per SHA-256). */
  leggiGrezzo(rel: string): Buffer;
  /** JSON del file; se il nome finisce in `.gz` lo decomprime (con controllo dei due byte magici). */
  leggiJson(rel: string): LetturaJson;
  /** Vero se il file esiste nella radice, anche fuori da public/data (es. `data/riferimento/`). Serve a dire «assente» da «rovinato». */
  esiste(rel: string): boolean;
  /** Registro delle fonti in uso (vuoto se assente). */
  registro: SourceRegistry;
  registroOrigine: OrigineRegistro;
  /** Percorso relativo del registro in uso (o quello atteso se assente). */
  registroPercorso: string;
  /** Errori del registro di ripiego (.cache), già validato con lo schema. */
  registroErrori: string[];
  /** Vero se esiste `.cache/fonti/sources.json`, anche quando non si usa (validazione severa). */
  registroInCache: boolean;
  /** Vero con `--locale` (sviluppo): l'esito non vale come prova finale. Senza, la validazione è severa. */
  locale: boolean;
  /** Vero con `--profondo`: confronto con l'archivio dei puzzle (rowHash) dalla cache `.cache/puzzle`. Mai in CI. */
  profondo: boolean;
  /** Id delle aperture in public/data/openings.json.gz, se il file esiste e si legge. */
  idAperture: Set<string> | undefined;
}

/** Testo breve per i messaggi: niente valori lunghi o ostili. */
export function accorcia(s: unknown, max = 80): string {
  const t = typeof s === 'string' ? s : JSON.stringify(s) ?? String(s);
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

/** Motivo di uno scarto dagli errori di un validatore di schema: primi tre, in una riga. */
export function motivoDa(errori: Errors): string {
  const parti = errori.slice(0, 3).map((e) => (e.path === '' ? e.reason : `${e.path}: ${e.reason}`));
  if (errori.length > 3) parti.push(`e altri ${errori.length - 3}`);
  return parti.join('; ');
}
