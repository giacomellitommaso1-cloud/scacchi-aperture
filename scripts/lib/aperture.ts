// Trasformazione delle righe di `lichess-org/chess-openings` (a.tsv ... e.tsv) in `Opening` (SPEC 3.4).
// Ogni riga viene rigiocata con chess.js (tramite core/chess): una riga che non si rigioca ferma tutto.
import { createHash } from 'node:crypto';
import { Chess } from 'chess.js';
import { positionKey, sanToUci } from '../../src/core/chess';
import { OPENING_ID_LENGTH } from '../../src/core/params';
import type { Opening } from '../../src/core/model';

export const INTESTAZIONE_TSV = 'eco\tname\tpgn';

export class ErroreRigaAperture extends Error {
  constructor(readonly file: string, readonly riga: number, messaggio: string) {
    super(`${file}:${riga}: ${messaggio}`);
    this.name = 'ErroreRigaAperture';
  }
}

export interface RigaGrezza {
  file: string;
  /** Numero di riga nel file (1 = intestazione). */
  numero: number;
  eco: string;
  name: string;
  pgn: string;
}

/**
 * Spezza il contenuto di un file .tsv. Fine riga CRLF e righe vuote in fondo al file sono accettate;
 * intestazione diversa, colonne diverse o righe vuote in mezzo: errore con il numero di riga.
 */
export function leggiTsv(file: string, testo: string): RigaGrezza[] {
  const righe = testo.replace(/\r\n/g, '\n').replace(/\n+$/, '').split('\n');
  if (righe[0] !== INTESTAZIONE_TSV) throw new ErroreRigaAperture(file, 1, `intestazione inattesa: "${righe[0] ?? ''}"`);
  return righe.slice(1).map((r, i) => {
    if (r.trim() === '') throw new ErroreRigaAperture(file, i + 2, 'riga vuota in mezzo al file');
    const colonne = r.split('\t');
    if (colonne.length !== 3 || colonne.some((c) => c.trim() === '')) throw new ErroreRigaAperture(file, i + 2, `la riga deve avere 3 colonne piene: "${r}"`);
    return { file, numero: i + 2, eco: colonne[0]!, name: colonne[1]!, pgn: colonne[2]! };
  });
}

/** Mosse SAN di un PGN fatto di soli numeri di mossa e SAN ("1. e4 c5 2. Nf3"). */
export function sanDaPgn(pgn: string): string[] {
  return pgn.split(/\s+/).filter((t) => t !== '' && !/^\d+\.(\.\.)?$/.test(t));
}

export function idApertura(eco: string, name: string, pgn: string): string {
  return createHash('sha1').update(`${eco}|${name}|${pgn}`).digest('hex').slice(0, OPENING_ID_LENGTH);
}

export interface RigaGiocata {
  opening: Omit<Opening, 'src'>;
  /** Chiavi EPD di tutte le posizioni dopo ogni mossa (la posizione iniziale esclusa). */
  chiavi: string[];
}

/** Rigioca la riga con chess.js. Lancia ErroreRigaAperture se una mossa è illegale o il PGN non coincide. */
export function trasformaRiga(r: RigaGrezza): RigaGiocata {
  const dove = (m: string): ErroreRigaAperture => new ErroreRigaAperture(r.file, r.numero, m);
  if (!/^[A-E]\d{2}$/.test(r.eco)) throw dove(`codice ECO non valido: "${r.eco}"`);
  const san = sanDaPgn(r.pgn);
  if (san.length === 0) throw dove('nessuna mossa nel PGN');
  const partita = new Chess();
  const uci: string[] = [];
  const chiavi: string[] = [];
  for (const [i, s] of san.entries()) {
    try {
      uci.push(sanToUci(partita.fen(), s));
      partita.move(s, { strict: true });
    } catch {
      throw dove(`mossa illegale "${s}" (semimossa ${i + 1}) in "${r.pgn}"`);
    }
    chiavi.push(positionKey(partita.fen()));
  }
  // Il PGN ricostruito dalle mosse giocate (con la stessa numerazione) deve coincidere con quello dell'archivio.
  const ricostruito = partita.history().map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}. ${m}` : m)).join(' ');
  if (ricostruito !== r.pgn.replace(/\s+/g, ' ').trim()) throw dove(`il PGN non coincide con la partita rigiocata: "${r.pgn}"`);
  const family = r.name.split(':')[0]!.trim();
  return {
    opening: { id: idApertura(r.eco, r.name, r.pgn), eco: r.eco, name: r.name, family, uci, key: chiavi[chiavi.length - 1]!, firstMove: uci[0]! },
    chiavi,
  };
}

/** Errore se due righe dell'archivio hanno lo stesso identificativo (oppure restituisce gli id in ordine di riga). */
export function controllaIdUnici(aperture: readonly { id: string; eco: string; name: string }[]): void {
  const visti = new Map<string, string>();
  for (const o of aperture) {
    const prima = visti.get(o.id);
    if (prima !== undefined) throw new Error(`Identificativo di apertura duplicato ${o.id}: "${prima}" e "${o.eco} ${o.name}"`);
    visti.set(o.id, `${o.eco} ${o.name}`);
  }
}
