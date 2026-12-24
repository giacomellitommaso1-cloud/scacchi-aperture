// Registro delle fonti (`sources.json`, formato SourcesFile di src/core/model) e riepiloghi in reports/data/.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { FORMAT_VERSION, validateSourceRef, validateSourcesFile } from '../../src/core/model';
import type { SourceRef, SourcesFile } from '../../src/core/model';
import { jsonStabile, scriviSicuro } from './segreti';
import { RADICE } from './token';

export const FILE_FONTI = join(RADICE, '.cache', 'fonti', 'sources.json');
export const CARTELLA_RIEPILOGHI = join(RADICE, 'reports', 'data');

const messaggi = (errori: readonly unknown[]): string => errori.map((e) => (typeof e === 'string' ? e : JSON.stringify(e))).join('; ');

/** Legge il registro; se il file non esiste restituisce un registro vuoto; se non è valido lancia un errore. */
export function leggiFonti(file: string = FILE_FONTI): SourcesFile {
  if (!existsSync(file)) return { formatVersion: FORMAT_VERSION, sources: [] };
  const dati: unknown = JSON.parse(readFileSync(file, 'utf8'));
  const errori = validateSourcesFile(dati);
  if (errori.length > 0) throw new Error(`Registro delle fonti non valido (${file}): ${messaggi(errori)}`);
  return dati as SourcesFile;
}

/** Aggiunge o sostituisce (per `id`) una fonte. Valida prima di scrivere; ordine stabile per id. */
export function registraFonte(fonte: SourceRef, file: string = FILE_FONTI): SourcesFile {
  const errori = validateSourceRef(fonte);
  if (errori.length > 0) throw new Error(`Fonte ${fonte.id} non valida: ${messaggi(errori)}`);
  const reg = leggiFonti(file);
  const sources = [...reg.sources.filter((s) => s.id !== fonte.id), fonte].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const nuovo: SourcesFile = { formatVersion: FORMAT_VERSION, sources };
  scriviSicuro(file, jsonStabile(nuovo), { rigido: true });
  return nuovo;
}

export interface Riepilogo {
  passo: string;
  /** Id delle fonti usate (voci di sources.json). */
  fonti: string[];
  /** Conteggi, scarti, parametri: solo numeri, testi e strutture semplici. */
  dati: Record<string, unknown>;
}

/**
 * Scrive `reports/data/<passo>.json`. Nessuna data né durata nel file: stessi input, stessi byte
 * (la durata si stampa solo a console, dal chiamante).
 * (Il momento dell'esecuzione sta già in `retrievedAt` delle fonti.)
 */
export function scriviRiepilogo(r: Riepilogo, cartella: string = CARTELLA_RIEPILOGHI): string {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(r.passo)) throw new Error(`Nome del passo non valido: ${r.passo}`);
  const percorso = join(cartella, `${r.passo}.json`);
  scriviSicuro(percorso, jsonStabile({ formatVersion: FORMAT_VERSION, ...r, fonti: [...r.fonti].sort() }), { rigido: true });
  return percorso;
}
