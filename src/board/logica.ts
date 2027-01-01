// Logica pura della scacchiera (nessun DOM): destinazioni legali, promozione, applicazione delle mosse.
// Ogni mossa passa da chess.js: una mossa illegale non esiste per questo modulo.
import { Chess } from 'chess.js';
import type { Move, Square } from 'chess.js';
import { applicaUci, arroccoUciStandard, sanToUci } from '../core/chess';
import type { TestiScacchiera } from './tipi';

export type Orientamento = 'bianco' | 'nero';
export type PezzoPromozione = 'q' | 'r' | 'b' | 'n';
export const PEZZI_PROMOZIONE: readonly PezzoPromozione[] = ['q', 'r', 'n', 'b'];

/** Mossa giocata dall'utente sulla scacchiera. */
export interface MossaUtente {
  /** UCI standard, con la lettera del pezzo se è una promozione (es. `e7e8q`). Arrocco: `e1g1`. */
  uci: string;
  /** SAN con lettere internazionali (es. `Nf3`). */
  san: string;
  da: string;
  a: string;
  promozione?: PezzoPromozione;
  fenPrima: string;
  fenDopo: string;
}

function carica(fen: string): Chess {
  return new Chess(fen);
}

/** `bianco` o `nero`: chi deve muovere. */
export function latoAlTratto(fen: string): Orientamento {
  return carica(fen).turn() === 'w' ? 'bianco' : 'nero';
}

/** Destinazioni legali per ogni casa di partenza (formato adatto a Chessground). */
export function destinazioni(fen: string): Map<string, string[]> {
  const mappa = new Map<string, string[]>();
  for (const m of carica(fen).moves({ verbose: true })) {
    const lista = mappa.get(m.from) ?? [];
    mappa.set(m.from, lista);
    // L'arrocco si può giocare anche toccando il re e poi la sua torre.
    for (const a of [m.to, ...torreArrocco(m)]) if (!lista.includes(a)) lista.push(a);
  }
  return mappa;
}

/** Vero se il re del lato al tratto è sotto scacco. */
export function inScacco(fen: string): boolean {
  return carica(fen).inCheck();
}

/** Vero se la mossa da->a è una promozione (serve scegliere il pezzo). */
export function richiedePromozione(fen: string, da: string, a: string): boolean {
  return carica(fen)
    .moves({ verbose: true })
    .some((m) => m.from === da && m.to === a && m.promotion !== undefined);
}

/** La casa della torre, se la mossa è un arrocco. */
function torreArrocco(m: Move): string[] {
  const corto = m.flags.includes('k');
  return corto || m.flags.includes('q') ? [`${corto ? 'h' : 'a'}${m.from[1]}`] : [];
}

function trovaMossa(fen: string, da: string, a: string, promozione?: PezzoPromozione): { g: Chess; mossa: Move } | null {
  const g = carica(fen);
  const mossa = g.moves({ verbose: true }).find((m) => m.from === da && (m.to === a || torreArrocco(m).includes(a)) && (m.promotion ?? undefined) === promozione);
  return mossa ? { g, mossa } : null;
}

/**
 * Gioca da->a (con la promozione, se serve). Restituisce `null` se la mossa è illegale
 * o se manca la scelta del pezzo per una promozione.
 */
export function giocaMossa(fen: string, da: string, a: string, promozione?: PezzoPromozione): MossaUtente | null {
  const trovata = trovaMossa(fen, da, a, promozione);
  if (!trovata) return null;
  const { g, mossa } = trovata;
  g.move(mossa);
  return {
    uci: `${mossa.from}${mossa.to}${mossa.promotion ?? ''}`,
    san: mossa.san,
    da: mossa.from,
    a: mossa.to,
    ...(mossa.promotion ? { promozione: mossa.promotion as PezzoPromozione } : {}),
    fenPrima: fen,
    fenDopo: g.fen(),
  };
}

/** Applica una mossa UCI (anche arrocco Chess960) e dà le case da evidenziare. Lancia se illegale. */
export function applicaMossaUci(fen: string, uci: string): { fen: string; da: string; a: string } {
  const standard = arroccoUciStandard(fen, uci);
  return { fen: applicaUci(fen, uci), da: standard.slice(0, 2), a: standard.slice(2, 4) };
}

/** Case da evidenziare per un UCI; `undefined` se il testo non è un UCI. */
export function caseDaUci(uci: string | undefined): [string, string] | undefined {
  const m = uci ? /^([a-h][1-8])([a-h][1-8])[qrbn]?$/.exec(uci) : null;
  return m ? [m[1]!, m[2]!] : undefined;
}

export function coloreChessground(o: Orientamento): 'white' | 'black' {
  return o === 'bianco' ? 'white' : 'black';
}

/** Frase per i lettori di schermo, es. "Cavallo in f3", "Pedone in e4", "Arrocco corto". */
export function annuncioMossa(san: string, t: TestiScacchiera): string {
  if (san.startsWith('O-O-O')) return t.arroccoLungo;
  if (san.startsWith('O-O')) return t.arroccoCorto;
  const m = /^([KQRBN])?[a-h]?[1-8]?(x)?([a-h][1-8])(?:=([QRBN]))?/.exec(san);
  if (!m) return san;
  const nome = (lettera: string) => t.pezzi[lettera as keyof TestiScacchiera['pezzi']];
  const base = m[2] ? t.prende(nome(m[1] ?? 'P'), m[3]!) : t.vaIn(nome(m[1] ?? 'P'), m[3]!);
  const promo = m[4] ? t.promosso(nome(m[4])) : '';
  const fine = san.endsWith('#') ? t.matto : san.endsWith('+') ? t.scacco : '';
  return base + promo + fine;
}

/** Lato della scacchiera: il multiplo di 8 px più grande che sta nello spazio, entro il massimo. */
export function latoScacchiera(disponibile: number, massimo = 640): number {
  const lato = Math.floor(Math.min(disponibile, massimo) / 8) * 8;
  return Math.max(lato, 0);
}

// ---------------------------------------------------------------------------------------------
// Etichette delle caselle (DESIGN 4.7), cursore da tastiera, mosse digitate, tipo di suono.
// ---------------------------------------------------------------------------------------------

/** Nome di una casa per i lettori di schermo: "e4, pedone bianco" oppure "e4, vuota". */
export function etichettaCasa(casa: string, pezzo: { type: string; color: string } | null | undefined, t: TestiScacchiera): string {
  if (!pezzo) return t.casaVuota(casa);
  return t.casaPiena(casa, t.pezzi[pezzo.type.toUpperCase() as keyof TestiScacchiera['pezzi']], pezzo.color === 'w');
}

/** Le 64 etichette ("e4, pedone bianco") di una posizione. */
export function etichetteCaselle(fen: string, t: TestiScacchiera): Map<string, string> {
  const g = carica(fen);
  const mappa = new Map<string, string>();
  for (const riga of g.board()) {
    for (const c of riga) if (c) mappa.set(c.square, etichettaCasa(c.square, c, t));
  }
  for (const f of 'abcdefgh') {
    for (let r = 1; r <= 8; r++) {
      const casa = `${f}${r}`;
      if (!mappa.has(casa)) mappa.set(casa, etichettaCasa(casa, null, t));
    }
  }
  return mappa;
}

export type TastoDirezione = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown' | 'Home' | 'End';

/**
 * Sposta il cursore da tastiera: le frecce vanno nella direzione che si vede sullo schermo
 * (con il nero in basso "su" porta verso la riga 1). Ai bordi il cursore resta dov'è.
 */
export function spostaCursore(casa: string, tasto: TastoDirezione, orientamento: Orientamento): string {
  let col = casa.charCodeAt(0) - 97;
  let riga = Number(casa[1]) - 1;
  const s = orientamento === 'bianco' ? 1 : -1; // verso "destra" e "su" sullo schermo
  const limita = (n: number) => Math.min(7, Math.max(0, n));
  if (tasto === 'ArrowRight') col = limita(col + s);
  else if (tasto === 'ArrowLeft') col = limita(col - s);
  else if (tasto === 'ArrowUp') riga = limita(riga + s);
  else if (tasto === 'ArrowDown') riga = limita(riga - s);
  else if (tasto === 'Home') col = orientamento === 'bianco' ? 0 : 7;
  else col = orientamento === 'bianco' ? 7 : 0;
  return `${String.fromCharCode(97 + col)}${riga + 1}`;
}

export type MossaDigitata =
  | { tipo: 'mossa'; mossa: MossaUtente }
  | { tipo: 'promozione'; da: string; a: string }
  | { tipo: 'errore'; motivo: MotivoErrore };

export type MotivoErrore = 'vuota' | 'illegale' | { tocca: Orientamento };

/** La frase di un errore di `mossaDaTesto`. */
export function fraseErrore(motivo: MotivoErrore, t: TestiScacchiera): string {
  return motivo === 'vuota' ? t.scriviMossa : motivo === 'illegale' ? t.mossaIllegale : t.toccaA(motivo.tocca);
}

/**
 * Interpreta una mossa scritta a mano: UCI ("e2e4", "e7e8q", anche con trattino "e2-e4")
 * oppure SAN ("Cf3" non è accettato: si usano le lettere internazionali, "Nf3", "O-O").
 * Una promozione senza il pezzo ("e7e8") chiede la scelta.
 */
export function mossaDaTesto(fen: string, testo: string): MossaDigitata {
  const t = testo.trim().replace(/\s+/g, '').replace(/^([a-h][1-8])[-x]?(?=[a-h][1-8])/i, '$1');
  if (!t) return { tipo: 'errore', motivo: 'vuota' };
  const uci = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/i.exec(t);
  if (uci) {
    const da = uci[1]!.toLowerCase();
    const a = uci[2]!.toLowerCase();
    const promo = uci[3]?.toLowerCase() as PezzoPromozione | undefined;
    // Arrocco scritto come mossa del re (e1g1) è già la forma standard di chess.js.
    // Pezzo del lato che non ha il tratto: il messaggio dice di chi tocca, non "mossa non legale".
    const pezzo = carica(fen).get(da as Square);
    const tratto = latoAlTratto(fen);
    if (pezzo && (pezzo.color === 'w' ? 'bianco' : 'nero') !== tratto) return { tipo: 'errore', motivo: { tocca: tratto } };
    if (!promo && richiedePromozione(fen, da, a)) return { tipo: 'promozione', da, a };
    const m = giocaMossa(fen, da, a, promo);
    return m ? { tipo: 'mossa', mossa: m } : { tipo: 'errore', motivo: 'illegale' };
  }
  // SAN severa (stessa funzione dei dati): poi la mossa passa da `giocaMossa`.
  try {
    const u = sanToUci(fen, t);
    const mossa = giocaMossa(fen, u.slice(0, 2), u.slice(2, 4), (u[4] || undefined) as PezzoPromozione | undefined);
    return mossa ? { tipo: 'mossa', mossa } : { tipo: 'errore', motivo: 'illegale' };
  } catch {
    // Mossa scritta in SAN che sarebbe legale per l'altro lato (es. "Nf3" col Nero al tratto): come per l'UCI si dice di chi tocca.
    if (sanDelLatoSenzaTratto(fen, t)) return { tipo: 'errore', motivo: { tocca: latoAlTratto(fen) } };
    return { tipo: 'errore', motivo: 'illegale' };
  }
}

/** Vero se `san` sarebbe una mossa legale per l'altro colore (stessa posizione, tratto invertito, senza presa al varco). */
function sanDelLatoSenzaTratto(fen: string, san: string): boolean {
  const parti = fen.trim().split(/\s+/);
  if (parti.length < 4) return false;
  parti[1] = parti[1] === 'w' ? 'b' : 'w';
  parti[3] = '-';
  try {
    sanToUci(parti.join(' '), san);
    return true;
  } catch {
    return false;
  }
}

export type TipoSuono = 'mossa' | 'cattura' | 'scacco' | 'arrocco' | 'computer' | 'giusto' | 'errore';

/** Suono di una mossa dal suo SAN: scacco prima di cattura, cattura prima di arrocco e mossa semplice. */
export function tipoSuonoMossa(san: string): 'mossa' | 'cattura' | 'scacco' | 'arrocco' {
  if (/[+#]$/.test(san)) return 'scacco';
  if (san.includes('x')) return 'cattura';
  if (san.startsWith('O-O')) return 'arrocco';
  return 'mossa';
}

/** SAN di una mossa UCI in una posizione, `null` se non è legale. */
export function sanDaUci(fen: string, uci: string): string | null {
  try {
    const standard = arroccoUciStandard(fen, uci);
    const m = carica(fen).move({
      from: standard.slice(0, 2),
      to: standard.slice(2, 4),
      ...(standard[4] ? { promotion: standard[4] } : {}),
    });
    return m.san;
  } catch {
    return null;
  }
}

/** Frase per una freccia: con la mossa legale in SAN usa la sua frase, altrimenti "da e2 a e4". */
export function descrizioneMossaFreccia(fen: string, da: string, a: string, t: TestiScacchiera): string {
  const san = sanDaUci(fen, `${da}${a}`);
  return san ? annuncioMossa(san, t) : t.daA(da, a);
}
