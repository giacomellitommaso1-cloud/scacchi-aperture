/**
 * Struttura dei pedoni calcolata sulla FEN (V1-067).
 * Modulo puro: niente DOM, niente `node:`. Legge solo il primo campo della FEN
 * (la disposizione dei pezzi); gli altri campi si ignorano.
 *
 * Definizioni (geometriche, standard). «Davanti» per il Bianco = traverse
 * più alte, per il Nero = traverse più basse.
 * - pedoni centrali: i pedoni di quel colore sulle colonne d ed e;
 * - colonna aperta: nessun pedone, di nessun colore, sulla colonna;
 * - colonna semiaperta per un colore: nessun pedone di quel colore sulla
 *   colonna e almeno uno dell'avversario;
 * - isolato: nessun pedone dello stesso colore sulle colonne adiacenti
 *   (a ha solo b; h ha solo g);
 * - doppiato: ogni pedone di una colonna con due o più pedoni dello stesso
 *   colore (si elencano tutti i pedoni della colonna);
 * - passato: nessun pedone avversario davanti a lui, né sulla sua colonna né
 *   sulle colonne adiacenti (i pedoni avversari alla pari o dietro non contano);
 * - bloccato: un pezzo qualsiasi, di qualunque colore, sulla casa subito
 *   davanti (dato in più: i «passati bloccati» sono l'intersezione con `passati`).
 *
 * Errore: una FEN non valida fa lanciare `ErroreFenStruttura` con un messaggio
 * chiaro. Sono non valide: campo vuoto, numero di traverse diverso da 8,
 * traversa che non somma 8 case, caratteri non ammessi, più di 8 pedoni per
 * colore, pedoni sulla prima o sull'ultima traversa.
 *
 * Ordinamento: case per colonna (a..h) e poi traversa crescente; colonne a..h.
 */

import type { Lato, PerLato } from "./principles";

export type ColonnaLettera = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h";

export interface StrutturaLato {
  /** Tutti i pedoni del colore. */
  pedoni: string[];
  /** Pedoni sulle colonne d ed e. */
  pedoniCentrali: string[];
  /** Colonne senza pedoni di nessun colore (uguali per i due lati). */
  colonneAperte: ColonnaLettera[];
  /** Colonne senza pedoni di questo colore ma con almeno uno avversario. */
  colonneSemiaperte: ColonnaLettera[];
  isolati: string[];
  doppiati: string[];
  passati: string[];
  /** Pedoni con un pezzo (qualsiasi) sulla casa davanti. */
  bloccati: string[];
}

/** Stessa forma degli altri moduli di `core/chess`: chiavi `bianco` e `nero`. */
export type StrutturaPedoni = PerLato<StrutturaLato>;

// Parser FEN proprio (non `caricaPosizione`/`ErroreScacchi`): accetta anche la sola parte
// dei pezzi e non richiede i re, quindi chess.js non va bene.
export class ErroreFenStruttura extends Error {
  constructor(messaggio: string) {
    super(messaggio);
    this.name = "ErroreFenStruttura";
  }
}

const COLONNE: readonly ColonnaLettera[] = ["a", "b", "c", "d", "e", "f", "g", "h"];

type Griglia = (string | null)[][]; // [traversa 0..7][colonna 0..7], traversa 0 = prima

function leggiGriglia(fen: string): Griglia {
  if (typeof fen !== "string" || fen.trim() === "") {
    throw new ErroreFenStruttura("FEN vuota o non è una stringa");
  }
  const traverse = fen.trim().split(/\s+/)[0]!.split("/");
  if (traverse.length !== 8) {
    throw new ErroreFenStruttura(`FEN non valida: servono 8 traverse, trovate ${traverse.length}`);
  }
  const griglia: Griglia = Array.from({ length: 8 }, () => Array<string | null>(8).fill(null));
  traverse.forEach((testo, i) => {
    const r = 7 - i;
    let c = 0;
    for (const ch of testo) {
      if (/[1-8]/.test(ch)) {
        c += Number(ch);
      } else if (/[pnbrqkPNBRQK]/.test(ch)) {
        if (c > 7) throw new ErroreFenStruttura(`FEN non valida: traversa troppo lunga («${testo}»)`);
        griglia[r]![c] = ch;
        c += 1;
      } else {
        throw new ErroreFenStruttura(`FEN non valida: carattere «${ch}» non ammesso`);
      }
    }
    if (c !== 8) {
      throw new ErroreFenStruttura(`FEN non valida: la traversa «${testo}» non somma 8 case`);
    }
  });
  return griglia;
}

const nomeCasa = (c: number, r: number): string => `${COLONNE[c]}${r + 1}`;

function calcolaLato(g: Griglia, colore: Lato): StrutturaLato {
  const mio = colore === "bianco" ? "P" : "p";
  const altro = colore === "bianco" ? "p" : "P";
  const passo = colore === "bianco" ? 1 : -1;

  const miei: { c: number; r: number }[] = [];
  const avversari: { c: number; r: number }[] = [];
  for (let c = 0; c < 8; c++) {
    for (let r = 0; r < 8; r++) {
      if (g[r]![c] === mio) miei.push({ c, r });
      else if (g[r]![c] === altro) avversari.push({ c, r });
    }
  }
  if (miei.length > 8) throw new ErroreFenStruttura("FEN non valida: più di 8 pedoni per colore");
  if (miei.some((p) => p.r === 0 || p.r === 7)) {
    throw new ErroreFenStruttura("FEN non valida: pedone sulla prima o sull'ultima traversa");
  }

  const perColonna = (lista: { c: number }[], c: number) => lista.filter((p) => p.c === c).length;
  const conMiei = (c: number) => perColonna(miei, c) > 0;
  const conAvv = (c: number) => perColonna(avversari, c) > 0;

  const pedoni = miei; // già ordinati per colonna e traversa
  const nomi = (f: (p: { c: number; r: number }) => boolean) =>
    pedoni.filter(f).map((p) => nomeCasa(p.c, p.r));

  return {
    pedoni: nomi(() => true),
    pedoniCentrali: nomi((p) => p.c === 3 || p.c === 4),
    colonneAperte: COLONNE.filter((_, c) => !conMiei(c) && !conAvv(c)),
    colonneSemiaperte: COLONNE.filter((_, c) => !conMiei(c) && conAvv(c)),
    isolati: nomi((p) => !(p.c > 0 && conMiei(p.c - 1)) && !(p.c < 7 && conMiei(p.c + 1))),
    doppiati: nomi((p) => perColonna(miei, p.c) >= 2),
    passati: nomi(
      (p) =>
        !avversari.some((a) => Math.abs(a.c - p.c) <= 1 && (a.r - p.r) * passo > 0),
    ),
    bloccati: nomi((p) => g[p.r + passo]![p.c] !== null),
  };
}

/** Calcola la struttura dei pedoni dei due colori. Vedi le definizioni sopra. */
export function strutturaPedoni(fen: string): StrutturaPedoni {
  const g = leggiGriglia(fen);
  return { bianco: calcolaLato(g, "bianco"), nero: calcolaLato(g, "nero") };
}
