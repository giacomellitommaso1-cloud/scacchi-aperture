import { Chess } from "chess.js";
import type { Move, PieceSymbol } from "chess.js";
import { MATERIAL_VALUES } from "../params";

/** Errore per mosse o posizioni non valide. */
export class ErroreScacchi extends Error {
  constructor(messaggio: string) {
    super(messaggio);
    this.name = "ErroreScacchi";
  }
}

/** Carica una FEN con chess.js; una FEN non valida lancia `ErroreScacchi`. */
export function caricaPosizione(fen: string): Chess {
  try {
    return new Chess(fen);
  } catch (e) {
    throw new ErroreScacchi(
      `FEN non valida: "${fen}" (${(e as Error).message})`,
    );
  }
}

/**
 * Memoria delle funzioni pure su FEN: il ricalcolo delle linee nell'app rigioca le stesse posizioni per ogni fascia e per ogni
 * mossa provata, e quasi tutto il suo tempo era qui. Gli errori non si ricordano. Piena, si svuota.
 */
const MEMORIA_MAX = 20_000;
function ricordata<T>(memoria: Map<string, T>, chiave: string, calcola: () => T): T {
  let v = memoria.get(chiave);
  if (v === undefined) {
    v = calcola();
    if (memoria.size >= MEMORIA_MAX) memoria.clear();
    memoria.set(chiave, v);
  }
  return v;
}
const chiavi = new Map<string, string>();
const dopoMossa = new Map<string, string>();
const quanteLegali = new Map<string, number>();

/** Quante mosse legali ha la posizione. */
export const contaMosseLegali = (fen: string): number => ricordata(quanteLegali, fen, () => caricaPosizione(fen).moves().length);

/**
 * Chiave di posizione: primi 4 campi della FEN; casa en passant solo se la presa è legale.
 * FEN non valide: errore (i diritti di arrocco non vengono verificati).
 * chess.js 1.4 in `fen()` scrive la casa en passant solo se esiste una presa legale
 * (anche non inchiodata): lo verificano i test, comprese FEN esterne con il campo riscritto.
 */
export function positionKey(fen: string): string {
  // Tutti e quattro i campi vengono da chess.js, dopo la validazione.
  return ricordata(chiavi, fen, () => caricaPosizione(fen).fen().split(" ").slice(0, 4).join(" "));
}

function parteUci(uci: string): {
  da: string;
  a: string;
  promo: string | undefined;
} {
  const m = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(uci);
  if (!m) throw new ErroreScacchi(`UCI non valido: "${uci}"`);
  return { da: m[1]!, a: m[2]!, promo: m[3] };
}

/** Versione interna di `arroccoUciStandard` che riceve l'istanza già creata. */
function arroccoSuIstanza(g: Chess, uci: string): string {
  const { da, a, promo } = parteUci(uci);
  const re = g.get(da as never);
  const bersaglio = g.get(a as never);
  if (
    !re ||
    re.type !== "k" ||
    !bersaglio ||
    bersaglio.type !== "r" ||
    bersaglio.color !== re.color ||
    promo
  ) {
    return uci;
  }
  if (da[1] !== a[1]) return uci;
  // Solo il re che "prende" la propria torre è arrocco 960. Un re che sale su una
  // casa adiacente occupata dalla propria torre non è una mossa legale: resta invariata.
  if (Math.abs(a.charCodeAt(0) - da.charCodeAt(0)) < 2) return uci;
  return `${da}${a[0]! > da[0]! ? "g" : "c"}${da[1]}`;
}

/**
 * Converte l'arrocco UCI Chess960 ("re prende torre", es. e1h1) in UCI standard (e1g1).
 * Le altre mosse restano invariate. Serve la posizione per riconoscere l'arrocco.
 * NB: qui NON si controllano i diritti di arrocco: lo fa chess.js dopo, quando la mossa
 * convertita viene giocata (un arrocco senza diritti dà quindi "mossa illegale").
 */
export function arroccoUciStandard(fen: string, uci: string): string {
  return arroccoSuIstanza(caricaPosizione(fen), uci);
}

function trovaSu(g: Chess, fen: string, uci: string): Move {
  const { da, a, promo } = parteUci(arroccoSuIstanza(g, uci));
  let m: Move;
  try {
    m = g.move({ from: da, to: a, promotion: promo });
  } catch {
    throw new ErroreScacchi(`Mossa illegale "${uci}" nella posizione "${fen}"`);
  }
  // chess.js ignora una promozione superflua (es. e2e4q): qui la rifiutiamo.
  if ((m.promotion ?? undefined) !== promo) {
    throw new ErroreScacchi(`Mossa illegale "${uci}" nella posizione "${fen}"`);
  }
  return m;
}

/** UCI (anche Chess960 per l'arrocco) → SAN con lettere internazionali. */
export function uciToSan(fen: string, uci: string): string {
  return trovaSu(caricaPosizione(fen), fen, uci).san;
}

/**
 * SAN → UCI standard. Usa `strict: true`: accetta solo la SAN vera (con disambiguazione,
 * senza forme permissive). Le SAN dei dati esterni vanno quindi controllate in questa modalità.
 */
export function sanToUci(fen: string, san: string): string {
  const g = caricaPosizione(fen);
  let m: Move;
  try {
    m = g.move(san, { strict: true });
  } catch {
    throw new ErroreScacchi(`Mossa illegale "${san}" nella posizione "${fen}"`);
  }
  return `${m.from}${m.to}${m.promotion ?? ""}`;
}

/** FEN dopo aver giocato una mossa UCI (anche Chess960 per l'arrocco). */
export function applicaUci(fen: string, uci: string): string {
  return ricordata(dopoMossa, `${fen}|${uci}`, () => {
    const g = caricaPosizione(fen);
    trovaSu(g, fen, uci);
    return g.fen();
  });
}

export interface SanParti {
  /** Lettera del pezzo (K Q R B N); `null` per pedone e arrocco. */
  pezzo: "K" | "Q" | "R" | "B" | "N" | null;
  /** Disambiguazione (colonna, traversa o casa di partenza), o stringa vuota. */
  partenza: string;
  cattura: boolean;
  /** Casa d'arrivo; `null` per l'arrocco. */
  casa: string | null;
  promozione: "Q" | "R" | "B" | "N" | null;
  arrocco: "corto" | "lungo" | null;
  suffisso: "" | "+" | "#";
}

/** Scompone una SAN (lettere internazionali) nelle sue parti. */
export function parseSan(san: string): SanParti {
  const suffisso = san.endsWith("#") ? "#" : san.endsWith("+") ? "+" : "";
  const corpo = suffisso ? san.slice(0, -1) : san;
  if (corpo === "O-O" || corpo === "O-O-O") {
    return {
      pezzo: null,
      partenza: "",
      cattura: false,
      casa: null,
      promozione: null,
      arrocco: corpo === "O-O" ? "corto" : "lungo",
      suffisso,
    };
  }
  const m = /^([KQRBN])?([a-h]?[1-8]?)(x)?([a-h][1-8])(?:=([QRBN]))?$/.exec(
    corpo,
  );
  if (!m) throw new ErroreScacchi(`SAN non valida: "${san}"`);
  return {
    pezzo: (m[1] as SanParti["pezzo"]) ?? null,
    partenza: m[2] ?? "",
    cattura: m[3] === "x",
    casa: m[4]!,
    promozione: (m[5] as SanParti["promozione"]) ?? null,
    arrocco: null,
    suffisso,
  };
}

/** Materiale (senza re) di ciascun colore, con i valori di `MATERIAL_VALUES` (core/params.ts). */
export function materiale(fen: string): { bianco: number; nero: number } {
  caricaPosizione(fen); // valida la FEN (lancia ErroreScacchi se non valida)
  const campo = fen.trim().split(/\s+/)[0]!;
  const r = { bianco: 0, nero: 0 };
  for (const c of campo) {
    const t = c.toLowerCase() as PieceSymbol;
    if (t in MATERIAL_VALUES) {
      const v = MATERIAL_VALUES[t as keyof typeof MATERIAL_VALUES];
      if (c === t) r.nero += v;
      else r.bianco += v;
    }
  }
  return r;
}
