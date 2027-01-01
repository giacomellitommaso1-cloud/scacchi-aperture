// L'edizione della sfida del giorno su disco (H09): candidati dall'archivio dei puzzle già letto (nessuna rete), scrittura
// e congelamento. Un'edizione elencata in `data/riferimento/edizioni.json` non si riscrive mai con un contenuto diverso.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import type { DomandaGiorno, EdizioniGiorno, FileGiorno, PuzzlesFile } from '../../src/core/model';

export const FILE_EDIZIONI = 'data/riferimento/edizioni.json';
export const impronta = (testo: string | Buffer): string => createHash('sha256').update(testo).digest('hex');
export const fileEdizione = (edizione: string): string => `giorno-${edizione.toLowerCase()}.json.gz`;

/**
 * L'impronta di ogni domanda di un'edizione, salvata a parte quando si compone dalle fonti: V16 la confronta con il file
 * pubblicato, così una domanda cambiata si trova anche se qualcuno aggiorna l'impronta dell'intero file.
 */
export const fileDomande = (edizione: string): string => `data/riferimento/giorno-${edizione.toLowerCase()}-domande.json`;
export const impronteDomande = (f: FileGiorno, testo: (d: DomandaGiorno) => string): string[] => f.giorni.flat().map((d) => impronta(testo(d)).slice(0, 16));

export function leggiEdizioni(radice: string): EdizioniGiorno {
  const p = join(radice, FILE_EDIZIONI);
  return existsSync(p) ? (JSON.parse(readFileSync(p, 'utf8')) as EdizioniGiorno) : { formatVersion: 1, edizioni: [] };
}

/** Id dei puzzle pubblicati nelle raccolte: la sfida del giorno non li usa. */
export function puzzlePubblicati(cartella: string): Set<string> {
  const out = new Set<string>();
  for (const f of readdirSync(cartella).sort()) {
    if (f === 'index.json.gz' || !f.endsWith('.json.gz')) continue;
    for (const p of (JSON.parse(gunzipSync(readFileSync(join(cartella, f))).toString('utf8')) as PuzzlesFile).puzzles) out.add(p.id);
  }
  return out;
}

/** Id dei puzzle delle edizioni pubblicate: le raccolte generali non devono prenderli. */
export function puzzleDelleEdizioni(radice: string): Set<string> {
  const out = new Set<string>();
  for (const e of leggiEdizioni(radice).edizioni) {
    const p = join(radice, 'public', 'data', 'giochi', e.file);
    if (!existsSync(p)) continue;
    for (const giorno of (JSON.parse(gunzipSync(readFileSync(p)).toString('utf8')) as FileGiorno).giorni) {
      for (const d of giorno) if (d.tipo === 'puzzle') out.add(d.puzzle.id);
    }
  }
  return out;
}
