// Dal markup delle spiegazioni (SPEC 3.8, `core/explain`) ai segmenti da mostrare. Funzioni pure, senza DOM.
// Questo file NON contiene testi scacchistici: trasforma soltanto testi che arrivano come dati.
import type { Explanation } from '../core/model/types';
import { SOUND_LOSS_CP } from '../core/params';
import { applicaUci, caricaPosizione, uciToSan } from '../core/chess';
import { parseMarkup } from '../core/explain/markup';

export interface MossaLinea {
  uci: string;
  /** SAN con lettere internazionali (la presentazione la sceglie `ui/notazione`). */
  san: string;
}

export type Segmento =
  | { tipo: 'testo'; testo: string }
  | {
      tipo: 'linea';
      /** FEN da cui parte la linea. */
      fen: string;
      mosse: MossaLinea[];
    };

export interface DatiSpiegazione {
  /** Chiave della posizione prima della mossa spiegata (4 campi della FEN). */
  pos: string;
  /** Mossa spiegata (UCI), se c'è: serve alla base `Q`. */
  move?: string;
  /** Colore a cui il testo dice «tu» (solo testi del coach su una mossa). */
  you?: 'w' | 'b';
  base: string;
  deep: string;
}

export interface Paragrafo {
  segmenti: Segmento[];
}

/** Da una chiave (o FEN) a una FEN completa. */
export function fenDaChiave(chiave: string): string {
  return chiave.trim().split(/\s+/).length >= 6 ? chiave : `${chiave} 0 1`;
}

function fenDiBase(base: string, pos: string, move: string | undefined): string {
  if (base === 'P') return fenDaChiave(pos);
  if (base === 'Q') {
    if (!move) throw new Error('base Q senza mossa');
    return applicaUci(fenDaChiave(pos), move);
  }
  return fenDaChiave(base);
}

/**
 * Converte un testo con markup in paragrafi di segmenti (i paragrafi sono separati da una riga vuota).
 * `[[f:n]]` sparisce. Se il markup è malformato o una linea è illegale restituisce `null`:
 * l'app mostra allora "Analisi non disponibile", non un testo a metà (Regola n.1).
 */
export function segmentiDaMarkup(testo: string, pos: string, move?: string): Paragrafo[] | null {
  if (testo.trim() === '') return null;
  const { tokens, errors } = parseMarkup(testo);
  if (errors.length > 0) return null;
  const paragrafi: Paragrafo[] = [{ segmenti: [] }];
  const corrente = (): Segmento[] => paragrafi[paragrafi.length - 1]!.segmenti;
  try {
    for (const t of tokens) {
      if (t.kind === 'fact') continue;
      if (t.kind === 'line') {
        const fen = fenDiBase(t.base, pos, move);
        caricaPosizione(fen);
        let f = fen;
        const mosse: MossaLinea[] = [];
        for (const uci of t.moves) {
          mosse.push({ uci, san: uciToSan(f, uci) });
          f = applicaUci(f, uci);
        }
        corrente().push({ tipo: 'linea', fen, mosse });
        continue;
      }
      const pezzi = t.text.split(/\n\s*\n/);
      pezzi.forEach((pezzo, i) => {
        if (i > 0) paragrafi.push({ segmenti: [] });
        if (pezzo !== '') corrente().push({ tipo: 'testo', testo: pezzo.replace(/\s*\n\s*/g, ' ') });
      });
    }
  } catch {
    return null;
  }
  // Tolto il riferimento a un fatto resta lo spazio che lo precedeva: «il tema è la forchetta .» diventa «la forchetta.».
  for (const p of paragrafi) {
    const out: Segmento[] = [];
    for (const sg of p.segmenti) {
      if (sg.tipo === 'testo' && /^[.,;:!?]/.test(sg.testo)) {
        const prec = out[out.length - 1];
        if (prec && prec.tipo === 'testo') {
          prec.testo = prec.testo.replace(/\s+$/, '');
          if (prec.testo === '') out.pop();
        }
      }
      out.push(sg);
    }
    p.segmenti = out;
  }
  const pieni = paragrafi.filter((p) => p.segmenti.some((s) => s.tipo === 'linea' || s.testo.trim() !== ''));
  return pieni.length > 0 ? pieni : null;
}

/** I segmenti fino alla prima fine di frase (punto, esclamativo o interrogativo seguito da spazio o da niente). */
export function primaFrase(paragrafi: readonly Paragrafo[]): Segmento[] {
  const fuori: Segmento[] = [];
  for (const s of paragrafi[0]?.segmenti ?? []) {
    const fine = s.tipo === 'testo' ? /[.!?](?=\s|$)/.exec(s.testo) : null;
    if (s.tipo === 'testo' && fine) {
      fuori.push({ tipo: 'testo', testo: s.testo.slice(0, fine.index + 1) });
      break;
    }
    fuori.push(s);
  }
  return fuori;
}

/** Titolo per l'errore dell'avversario: «non funziona» non si dice se la perdita registrata nei fatti è piccola. */
export const erroreLieve = (x: Explanation): boolean =>
  x.facts.some((f) => f.type === 'perdita' && f.minCp <= SOUND_LOSS_CP) && !x.facts.some((f) => f.type === 'materiale' || f.type === 'matto' || (f.type === 'perdita' && f.minCp > SOUND_LOSS_CP));
