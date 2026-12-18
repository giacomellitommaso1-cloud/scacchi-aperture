// Lettura del token Lichess: variabile d'ambiente, poi file .env nella radice. Mai stampato né scritto.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';

export const RADICE = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

export const MESSAGGIO_TOKEN_MANCANTE =
  'Manca LICHESS_TOKEN: senza il token l\'Opening Explorer risponde 401. Aggiungilo all\'ambiente (o al file .env) e rilancia: lo script riparte dalla cache.';
export const MESSAGGIO_TOKEN_RIFIUTATO =
  'Il token Lichess è stato rifiutato (401): è scaduto o revocato. Creane uno nuovo, aggiornalo nell\'ambiente (o in .env) e rilancia: la cache è conservata.';

export class ErroreTokenMancante extends Error {
  constructor(messaggio = MESSAGGIO_TOKEN_MANCANTE) {
    super(messaggio);
    this.name = 'ErroreTokenMancante';
  }
}

/** Token da `env` (di norma process.env) o, se manca, da `<radice>/.env`. Restituisce undefined se assente. */
export function leggiToken(opz: { env?: NodeJS.ProcessEnv; radice?: string } = {}): string | undefined {
  const env = opz.env ?? process.env;
  const daEnv = env['LICHESS_TOKEN']?.trim();
  if (daEnv) return daEnv;
  const file = join(opz.radice ?? RADICE, '.env');
  if (!existsSync(file)) return undefined;
  try {
    const v = parseEnv(readFileSync(file, 'utf8'))['LICHESS_TOKEN']?.trim();
    return v ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Per gli script dell'explorer: se il token manca si ferma subito, senza richieste. */
export function richiediToken(opz: { env?: NodeJS.ProcessEnv; radice?: string } = {}): string {
  const t = leggiToken(opz);
  if (!t) throw new ErroreTokenMancante();
  return t;
}
