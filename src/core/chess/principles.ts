// Fatti statici e controlli dei principi dell'apertura (SPEC 3.8 e 3.9).
// Funzioni pure: niente DOM, niente `node:`. Restituiscono dati strutturati, mai testo né giudizi.
import { Chess, type Color, type PieceSymbol, type Square } from "chess.js";
import { PRINCIPLES } from "../params";
import { arroccoUciStandard, caricaPosizione, ErroreScacchi } from "./chess";

/** Lato nella lingua del progetto. */
export type Lato = "bianco" | "nero";
export interface PerLato<T> {
  bianco: T;
  nero: T;
}

const COLORE: Record<Lato, Color> = { bianco: "w", nero: "b" };
const LATI: readonly Lato[] = ["bianco", "nero"];
const FILE = "abcdefgh";
const CASE_CENTRO = ["d4", "e4", "d5", "e5"] as const;
const CASE_LEGGERI_INIZIALI: PerLato<readonly string[]> = {
  bianco: ["b1", "c1", "f1", "g1"],
  nero: ["b8", "c8", "f8", "g8"],
};

function tutteLeCase(): Square[] {
  const r: Square[] = [];
  for (let t = 8; t >= 1; t--) for (const f of FILE) r.push(`${f}${t}` as Square);
  return r;
}
const CASE = tutteLeCase();

// ---- sviluppo ----------------------------------------------------------------------------------
export interface Sviluppo {
  /** Pezzi leggeri (cavalli e alfieri) sulla scacchiera non più sulle case iniziali dei pezzi leggeri (0-4). */
  sviluppati: number;
  /** Le case di quei pezzi. */
  case: string[];
}

function sviluppoSuIstanza(g: Chess, lato: Lato): Sviluppo {
  const c = COLORE[lato];
  const case_: string[] = [];
  for (const sq of CASE) {
    const p = g.get(sq);
    if (!p || p.color !== c || (p.type !== "n" && p.type !== "b")) continue;
    if (!CASE_LEGGERI_INIZIALI[lato].includes(sq)) case_.push(sq);
  }
  return { sviluppati: Math.min(case_.length, 4), case: case_ };
}

/** Pezzi leggeri non più sulle case iniziali, per lato. */
export function sviluppo(fen: string): PerLato<Sviluppo> {
  const g = caricaPosizione(fen);
  return { bianco: sviluppoSuIstanza(g, "bianco"), nero: sviluppoSuIstanza(g, "nero") };
}

// ---- attacchi e difese -------------------------------------------------------------------------
export interface AttaccoDifesa {
  casa: string;
  /** Tipo del pezzo (p n b r q k). */
  pezzo: PieceSymbol;
  lato: Lato;
  /**
   * Case dei pezzi avversari con almeno una cattura LEGALE di questo pezzo (inchiodature e scacchi rispettati;
   * un attaccante inchiodato o un re davanti a una casa difesa non contano). Il pedone che cattura en passant
   * conta solo per il lato che ha il tratto: per l'altro lato l'en passant non esiste.
   * Per il re (che non si cattura) sono i pezzi che gli danno scacco.
   */
  attaccanti: string[];
  /**
   * Difensori "sicuri": case dei pezzi dello stesso colore che possono ricatturare legalmente dopo OGNI cattura legale
   * possibile (ogni attaccante, ogni promozione). Prudente: un pezzo che risponde solo ad alcuni attaccanti non è elencato
   * (vedi `ricatturePerAttaccante`). Senza attaccanti legali: i pezzi che difenderebbero la casa (re escluso quando
   * la casa è battuta, inchiodati esclusi). Per il re è vuoto. La ricattura en passant si valuta sulla casa d'arrivo
   * del pedone che cattura.
   */
  difensori: string[];
  /** Per ogni attaccante legale: i pezzi che possono ricatturare dopo ogni sua cattura (intersezione tra le promozioni). */
  ricatturePerAttaccante: Record<string, string[]>;
  /**
   * Esiste almeno una cattura legale dopo la quale il lato del pezzo non ha nessuna ricattura legale. Re escluso (sempre false).
   * LIMITE ACCETTATO: se il lato del pezzo ha il tratto ed è sotto scacco (`determinabile: false`) vale `null`
   * (non determinato), `difensori` e `ricatturePerAttaccante` sono vuoti; `attaccanti` resta valido.
   * Chi lo usa non deve citare indifeso/difensori in quel caso.
   */
  indifeso: boolean | null;
  /** `false` quando indifeso/difensori non si possono determinare (lato del pezzo al tratto e sotto scacco). */
  determinabile: boolean;
}

/** Cattura simulata `da` -> `verso` su una copia (senza promozioni né en passant): vero se il re di chi muove non resta sotto attacco. Serve solo per la "difesa" di un pezzo non attaccato. */
function catturaLegale(g: Chess, da: Square, verso: Square): boolean {
  const c = new Chess(g.fen(), { skipValidation: true });
  const pezzo = c.get(da);
  if (!pezzo) return false;
  c.remove(da);
  c.remove(verso);
  c.put({ type: pezzo.type, color: pezzo.color }, verso);
  const casaRe = pezzo.type === "k" ? verso : CASE.find((sq) => {
    const x = c.get(sq);
    return x?.type === "k" && x.color === pezzo.color;
  });
  if (!casaRe) return true;
  return !c.isAttacked(casaRe, pezzo.color === "w" ? "b" : "w");
}

/**
 * Il calcolo è puro e costoso (decine di millisecondi per posizione: gioca ogni cattura e ogni ricattura) e il verificatore dei
 * fatti lo chiede molte volte per la stessa posizione: senza memoria i test con tanti fatti statici superavano il tempo limite.
 */
const MEMORIA_ATTACCHI = new Map<string, AttaccoDifesa[]>();
const copia = (a: AttaccoDifesa): AttaccoDifesa => ({
  ...a, attaccanti: [...a.attaccanti], difensori: [...a.difensori],
  ricatturePerAttaccante: Object.fromEntries(Object.entries(a.ricatturePerAttaccante).map(([k, v]) => [k, [...v]])),
});

/** Per ogni pezzo sulla scacchiera, chi lo attacca e chi lo difende (tenendo conto delle inchiodature, dei re e dell'en passant). Ordine: dalla casa a8 alla h1. */
export function attacchiDifese(fen: string): AttaccoDifesa[] {
  let r = MEMORIA_ATTACCHI.get(fen);
  if (!r) {
    r = calcolaAttacchiDifese(fen);
    if (MEMORIA_ATTACCHI.size >= 500) MEMORIA_ATTACCHI.clear();
    MEMORIA_ATTACCHI.set(fen, r);
  }
  // Copie: chi riceve l'elenco può modificarlo senza toccare la memoria.
  return r.map(copia);
}

function calcolaAttacchiDifese(fen: string): AttaccoDifesa[] {
  const g = caricaPosizione(fen);
  const r: AttaccoDifesa[] = [];
  for (const sq of CASE) {
    const p = g.get(sq);
    if (!p) continue;
    const altro: Color = p.color === "w" ? "b" : "w";
    const lato: Lato = p.color === "w" ? "bianco" : "nero";
    if (p.type === "k") {
      r.push({ casa: sq, pezzo: "k", lato, attaccanti: [...g.attackers(sq, altro)].sort(), difensori: [], ricatturePerAttaccante: {}, indifeso: false, determinabile: true });
      continue;
    }
    // Posizione con il tratto all'avversario: se non ce l'ha davvero si gira il turno (e l'en passant sparisce).
    let h = g;
    if (g.turn() !== altro) {
      const campi = g.fen().split(" ");
      campi[1] = altro;
      campi[3] = "-";
      h = new Chess(campi.join(" "), { skipValidation: true });
    }
    const catture = h.moves({ verbose: true }).filter((m) => m.captured && (m.isEnPassant() ? `${m.to[0]}${m.from[1]}` === sq : m.to === sq));
    const sottoScacco = g.turn() === p.color && g.isCheck();
    const ricatture = new Map<string, Set<string>[]>(); // attaccante -> una serie di ricatture per ogni variante di cattura
    let indifeso = false;
    for (const m of catture) {
      if (sottoScacco) {
        // Dopo la cattura il lato del pezzo avrebbe ancora il re sotto scacco: le ricatture non sono valutabili.
        ricatture.set(m.from, [new Set()]);
        continue;
      }
      h.move({ from: m.from, to: m.to, promotion: m.promotion });
      const da = new Set(h.moves({ verbose: true }).filter((x) => x.to === m.to && x.captured).map((x) => x.from as string));
      h.undo();
      if (da.size === 0) indifeso = true;
      ricatture.set(m.from, [...(ricatture.get(m.from) ?? []), da]);
    }
    const attaccanti = [...ricatture.keys()].sort();
    const ricatturePerAttaccante: Record<string, string[]> = {};
    for (const att of attaccanti) {
      const varianti = ricatture.get(att)!;
      ricatturePerAttaccante[att] = [...varianti[0]!].filter((x) => varianti.every((v) => v.has(x))).sort();
    }
    if (sottoScacco) {
      r.push({ casa: sq, pezzo: p.type, lato, attaccanti, difensori: [], ricatturePerAttaccante: {}, indifeso: null, determinabile: false });
      continue;
    }
    let difensori: string[];
    if (attaccanti.length === 0) {
      difensori = [...g.attackers(sq, p.color)].filter((da) => catturaLegale(g, da, sq)).sort();
    } else {
      difensori = ricatturePerAttaccante[attaccanti[0]!]!.filter((x) => attaccanti.every((att) => ricatturePerAttaccante[att]!.includes(x)));
    }
    r.push({ casa: sq, pezzo: p.type, lato, attaccanti, difensori, ricatturePerAttaccante, indifeso, determinabile: true });
  }
  return r;
}

export interface PezzoIndifeso extends AttaccoDifesa {
  /** Sempre vuoto: esiste una cattura senza ricattura, quindi nessun difensore è sicuro contro ogni cattura. */
  difensori: [];
  indifeso: true;
}

/**
 * Pezzi (re escluso) per cui esiste una cattura legale dell'avversario senza alcuna ricattura legale, per lato.
 * Un pezzo attaccato solo da pezzi inchiodati non conta; due attaccanti con difensori complementari (uno per attaccante) non è indifeso.
 */
export function pezziIndifesi(fen: string): PerLato<PezzoIndifeso[]> {
  const r: PerLato<PezzoIndifeso[]> = { bianco: [], nero: [] };
  for (const a of attacchiDifese(fen)) {
    if (a.pezzo === "k" || a.indifeso !== true) continue;
    r[a.lato].push(a as PezzoIndifeso);
  }
  return r;
}

// ---- centro ------------------------------------------------------------------------------------
export interface CentroLato {
  /** Case centrali (d4 e4 d5 e5) occupate da pedoni di questo lato. */
  pedoni: string[];
  /** Numero totale di attacchi di questo lato sulle quattro case centrali (somma dei pezzi che attaccano ogni casa). */
  attacchi: number;
  /** Attacchi per ciascuna casa centrale. */
  perCasa: Record<(typeof CASE_CENTRO)[number], number>;
}

/** Pedoni su d4/e4/d5/e5 e numero di attacchi su quelle case, per lato. */
export function centro(fen: string): PerLato<CentroLato> {
  const g = caricaPosizione(fen);
  const r = {} as PerLato<CentroLato>;
  for (const lato of LATI) {
    const c = COLORE[lato];
    const perCasa = {} as CentroLato["perCasa"];
    const pedoni: string[] = [];
    let attacchi = 0;
    for (const sq of CASE_CENTRO) {
      const p = g.get(sq);
      if (p && p.type === "p" && p.color === c) pedoni.push(sq);
      perCasa[sq] = g.attackers(sq, c).length;
      attacchi += perCasa[sq];
    }
    r[lato] = { pedoni, attacchi, perCasa };
  }
  return r;
}

// ---- sicurezza del re --------------------------------------------------------------------------
export interface SicurezzaRe {
  /** Casa del re, o `null` se manca. */
  casaRe: string | null;
  /** Il re è sulla sua casa iniziale (e1 / e8). */
  suCasaIniziale: boolean;
  /** Diritti d'arrocco rimasti secondo la FEN. */
  diritti: { corto: boolean; lungo: boolean };
  /**
   * Il re sta in una casa da arrocco: g con la torre amica in f (corto) o c con la torre amica in d (lungo),
   * sulla prima traversa. NON significa "ha arroccato" (il re può esserci arrivato con altre mosse):
   * per sapere se ha arroccato si usa `analizzaStoria().arrocco`.
   */
  postoArrocco: "corto" | "lungo" | null;
}

/** Re sulla casa iniziale, diritti d'arrocco rimasti, re in g/c con la torre accanto. */
export function sicurezzaRe(fen: string): PerLato<SicurezzaRe> {
  const g = caricaPosizione(fen);
  const campo = g.fen().split(" ")[2]!;
  const r = {} as PerLato<SicurezzaRe>;
  for (const lato of LATI) {
    const c = COLORE[lato];
    const traversa = lato === "bianco" ? "1" : "8";
    const casaRe = CASE.find((sq) => {
      const p = g.get(sq);
      return p?.type === "k" && p.color === c;
    });
    const torreAmica = (sq: string): boolean => {
      const p = g.get(sq as Square);
      return !!p && p.type === "r" && p.color === c;
    };
    let postoArrocco: SicurezzaRe["postoArrocco"] = null;
    if (casaRe === `g${traversa}` && torreAmica(`f${traversa}`)) postoArrocco = "corto";
    else if (casaRe === `c${traversa}` && torreAmica(`d${traversa}`)) postoArrocco = "lungo";
    const k = lato === "bianco" ? "K" : "k";
    const q = lato === "bianco" ? "Q" : "q";
    r[lato] = {
      casaRe: casaRe ?? null,
      suCasaIniziale: casaRe === `e${traversa}`,
      diritti: { corto: campo.includes(k), lungo: campo.includes(q) },
      postoArrocco,
    };
  }
  return r;
}

// ---- torri collegate ---------------------------------------------------------------------------
export interface TorriCollegate {
  /** Case delle torri del lato sulla prima traversa. */
  torri: string[];
  /** Due torri sulla prima traversa senza pezzi in mezzo. */
  collegate: boolean;
}

/** Torri sulla prima traversa senza pezzi in mezzo, per lato. */
export function torriCollegate(fen: string): PerLato<TorriCollegate> {
  const g = caricaPosizione(fen);
  const r = {} as PerLato<TorriCollegate>;
  for (const lato of LATI) {
    const traversa = lato === "bianco" ? "1" : "8";
    const torri: string[] = [];
    for (const f of FILE) {
      const p = g.get(`${f}${traversa}` as Square);
      if (p?.type === "r" && p.color === COLORE[lato]) torri.push(`${f}${traversa}`);
    }
    let collegate = false;
    if (torri.length >= 2) {
      // Le due torri più vicine tra loro: nessun pezzo nelle case tra l'una e l'altra.
      for (let i = 0; i + 1 < torri.length && !collegate; i++) {
        const a = FILE.indexOf(torri[i]![0]!);
        const b = FILE.indexOf(torri[i + 1]![0]!);
        let libero = true;
        for (let x = a + 1; x < b; x++) if (g.get(`${FILE[x]}${traversa}` as Square)) libero = false;
        collegate = libero;
      }
    }
    r[lato] = { torri, collegate };
  }
  return r;
}

// ---- controlli con la storia delle mosse -------------------------------------------------------
export interface MossaStorica {
  /** Semimossa (1 = prima mossa della storia). */
  ply: number;
  lato: Lato;
  pezzo: PieceSymbol;
  da: string;
  a: string;
  /** Mosse già fatte da questo stesso pezzo prima di questa (0 = prima volta). */
  volteMossoPrima: number;
  /**
   * Pezzi leggeri del lato sulla scacchiera non più sulle case iniziali, nella posizione prima della mossa.
   * Conta i pezzi PRESENTI: un pezzo sviluppato e poi catturato abbassa il conteggio.
   */
  sviluppatiPrima: number;
  /** Il pezzo è nato da una promozione (non è il pezzo originale: `pezzo` è il suo tipo attuale). */
  promosso: boolean;
  /** Arrocco (la mossa del re e della torre non è contata come "pezzo mosso"). */
  arrocco: boolean;
}

/** Gioca la storia (UCI, anche arrocco Chess960) a partire da `fenIniziale` e descrive ogni mossa. */
export function analizzaStoria(mosseUci: readonly string[], fenIniziale?: string): MossaStorica[] {
  const g = fenIniziale ? caricaPosizione(fenIniziale) : caricaPosizione("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
  // identità dei pezzi: casa → numero di mosse fatte nella storia
  const mosse = new Map<string, number>();
  // casa → tipo del pezzo promosso che la occupa (solo pezzi nati da promozione)
  const promossi = new Map<string, PieceSymbol>();
  const out: MossaStorica[] = [];
  mosseUci.forEach((uci, i) => {
    const std = arroccoUciStandard(g.fen(), uci);
    const m = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(std);
    if (!m) throw new ErroreScacchi(`UCI non valido: "${uci}"`);
    const lato: Lato = g.turn() === "w" ? "bianco" : "nero";
    const sviluppatiPrima = sviluppoSuIstanza(g, lato).sviluppati;
    let mv;
    try {
      mv = g.move({ from: m[1]!, to: m[2]!, promotion: m[3] });
    } catch {
      throw new ErroreScacchi(`Mossa illegale "${uci}" alla semimossa ${i + 1}`);
    }
    const volte = mosse.get(mv.from) ?? 0;
    const tipoPromosso = promossi.get(mv.from);
    const arrocco = mv.isKingsideCastle() || mv.isQueensideCastle();
    out.push({
      ply: i + 1,
      lato,
      pezzo: tipoPromosso ?? mv.piece,
      da: mv.from,
      a: mv.to,
      volteMossoPrima: volte,
      sviluppatiPrima,
      promosso: tipoPromosso !== undefined,
      arrocco,
    });
    mosse.delete(mv.from);
    promossi.delete(mv.from);
    mosse.delete(mv.to); // pezzo catturato
    promossi.delete(mv.to);
    if (mv.isEnPassant()) mosse.delete(`${mv.to[0]}${mv.from[1]}`);
    if (mv.promotion) {
      // il pedone diventa un altro pezzo: contatore azzerato e tipo tracciato
      mosse.set(mv.to, 0);
      promossi.set(mv.to, mv.promotion);
    } else {
      mosse.set(mv.to, volte + 1);
      if (tipoPromosso) promossi.set(mv.to, tipoPromosso);
    }
    if (arrocco) {
      const t = mv.from[1]!;
      const corto = mv.isKingsideCastle();
      mosse.delete(`${corto ? "h" : "a"}${t}`);
      mosse.set(`${corto ? "f" : "d"}${t}`, 1);
    }
  });
  return out;
}

export interface StessoPezzo {
  lato: Lato;
  pezzo: PieceSymbol;
  /** Seconda mossa dello stesso pezzo. */
  da: string;
  a: string;
  ply: number;
  sviluppatiPrima: number;
}

/**
 * Pezzo (non pedone, non re, non arrocco) mosso per la seconda volta (o più) prima di aver sviluppato
 * `PRINCIPLES.minLightDeveloped` pezzi leggeri. Ogni occorrenza è una mossa della storia.
 */
export function stessoPezzo(mosseUci: readonly string[], fenIniziale?: string): StessoPezzo[] {
  return analizzaStoria(mosseUci, fenIniziale)
    .filter((m) => !m.arrocco && m.pezzo !== "p" && m.pezzo !== "k" && m.volteMossoPrima >= 1 && m.sviluppatiPrima < PRINCIPLES.minLightDeveloped)
    .map((m) => ({ lato: m.lato, pezzo: m.pezzo, da: m.da, a: m.a, ply: m.ply, sviluppatiPrima: m.sviluppatiPrima }));
}

export interface DonnaPresto {
  lato: Lato;
  /** Prima mossa della donna di questo lato nella storia. */
  da: string;
  a: string;
  ply: number;
  sviluppatiPrima: number;
}

/** Prima mossa della donna originale di ciascun lato, se fatta prima di `PRINCIPLES.minLightDeveloped` pezzi leggeri sviluppati. */
export function donnaPresto(mosseUci: readonly string[], fenIniziale?: string): DonnaPresto[] {
  const viste = new Set<Lato>();
  const r: DonnaPresto[] = [];
  for (const m of analizzaStoria(mosseUci, fenIniziale)) {
    if (m.pezzo !== "q" || m.promosso || viste.has(m.lato)) continue; // una donna promossa non è la donna uscita presto
    viste.add(m.lato);
    if (m.sviluppatiPrima < PRINCIPLES.minLightDeveloped) {
      r.push({ lato: m.lato, da: m.da, a: m.a, ply: m.ply, sviluppatiPrima: m.sviluppatiPrima });
    }
  }
  return r;
}
