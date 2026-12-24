// Controlli contro la scrittura di segreti su disco (token Lichess). Usati da cache, registro e riepiloghi.
import { mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { hasSecret } from '../../src/core/model';

/** Segno di un token Lichess personale (`lip_...`). */
const TOKEN_LIKE = /\blip_[A-Za-z0-9_]{6,}/;

export class ErroreSegreto extends Error {
  constructor(dove: string) {
    super(`Rifiuto di scrivere ${dove}: il testo contiene un token o un dato riservato.`);
    this.name = 'ErroreSegreto';
  }
}

/** Toglie il token da un messaggio (errori di rete, log). */
export function oscura(testo: string, token?: string): string {
  let t = testo;
  if (token) t = t.split(token).join('***');
  return t.replace(/\blip_[A-Za-z0-9_]{6,}/g, '***');
}

/** Vero se il testo contiene il token esatto o qualcosa che somiglia a un token. */
export function contieneToken(testo: string, token?: string, pattern = true): boolean {
  return (token !== undefined && token.length > 0 && testo.includes(token)) || (pattern && TOKEN_LIKE.test(testo));
}

/**
 * Scrittura atomica con controllo del segreto. `rigido` (metadati: registro e riepiloghi) rifiuta anche
 * le parole riservate (`hasSecret`); per i corpi delle risposte in cache basta il controllo del token.
 */
export function scriviSicuro(percorso: string, testo: string | Buffer, opzioni: { token?: string; rigido?: boolean; pattern?: boolean; controllo?: string } = {}): void {
  // Un file binario (per esempio gzip) non si può controllare: chi scrive passa il testo da cui l'ha ricavato.
  if (typeof testo !== 'string' && opzioni.controllo === undefined) throw new Error(`Scrittura di ${percorso}: per un file binario serve \`controllo\` (il testo originale)`);
  const daControllare = typeof testo === 'string' ? testo : opzioni.controllo!;
  if (contieneToken(daControllare, opzioni.token, opzioni.pattern ?? true) || (opzioni.rigido === true && hasSecret(daControllare))) throw new ErroreSegreto(percorso);
  mkdirSync(dirname(percorso), { recursive: true });
  const tmp = `${percorso}.tmp-${process.pid}`;
  try {
    writeFileSync(tmp, testo);
    renameSync(tmp, percorso);
  } catch (e) {
    rmSync(tmp, { force: true });
    throw e;
  }
}

/** JSON con chiavi in ordine alfabetico: stesso input, stessi byte. */
export function jsonStabile(v: unknown): string {
  const ordina = (x: unknown): unknown => {
    if (Array.isArray(x)) return x.map(ordina);
    if (x !== null && typeof x === 'object') {
      return Object.fromEntries(Object.entries(x as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([k, val]) => [k, ordina(val)]));
    }
    return x;
  };
  return JSON.stringify(ordina(v), null, 2) + '\n';
}
