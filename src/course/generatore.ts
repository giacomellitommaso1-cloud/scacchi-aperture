// Esercizi di «Primi passi» ricavati dalle regole (SPEC_HUB 7, compito H13). Nessun testo e nessun giudizio di qualità:
// le risposte sono tutte e sole le mosse legali secondo chess.js che soddisfano la richiesta. Funzioni pure, stesso seme = stessi esercizi.
import { applicaUci, caricaPosizione } from '../core/chess';
import { PRIMI_PASSI } from '../core/params';

export type TappaGenerata = 1 | 2 | 3 | 4 | 5;
export type PezzoEsercizio = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type TipoEsercizio = 'porta' | 'cattura' | 'case' | 'scacco';

/** La tappa 6 (matto) non si genera: usa i puzzle con questo tema (`puzzles`). */
export const TAPPA_MATTO = { tappa: 6, tema: 'mateIn1' } as const;

/** Chiavi dei testi che servono per le consegne degli esercizi (da scrivere in `data/manual/primi-passi.json`). */
export const CHIAVI_CONSEGNA = ['porta1', 'porta2', 'cattura', 'case', 'scacco'] as const;
export type ChiaveConsegna = (typeof CHIAVI_CONSEGNA)[number];

interface Base {
  tappa: TappaGenerata;
  /** Muove sempre il Bianco; niente arrocco, presa al varco o promozione. */
  fen: string;
  /** Il pezzo bianco da muovere e la sua casa di partenza. */
  pezzo: PezzoEsercizio;
  da: string;
  consegna: ChiaveConsegna;
  /** Identifica ciò che l'utente vede di diverso (senza i re di contorno): serve a non ripetere. */
  firma: string;
}

export type Esercizio =
  /** `soluzioni`: tutte le sequenze di mosse UCI, lunghe `mosse`. Tra la prima e la seconda muove ancora il Bianco. */
  | (Base & { tipo: 'porta'; casa: string; mosse: 1 | 2; soluzioni: string[][] })
  | (Base & { tipo: 'cattura'; casa: string; soluzioni: string[][] })
  | (Base & { tipo: 'scacco'; soluzioni: string[][] })
  /** `case`: tutte e sole le case da toccare, in ordine alfabetico. */
  | (Base & { tipo: 'case'; case: string[] });

// ---- caso: mulberry32, solo interi (stessa sequenza su ogni dispositivo) ----
type Caso = (n: number) => number;
function creaCaso(seme: number): Caso {
  let a = seme >>> 0;
  return (n) => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) % n;
  };
}
const scegli = <T>(c: Caso, v: readonly T[]): T => v[c(v.length)]!;

// ---- posizioni ----
type Scacchiera = Map<string, string>; // casa -> lettera FEN
const COLONNE = 'abcdefgh';
const nome = (colonna: number, traversa: number): string => `${COLONNE[colonna]}${traversa}`;
const distanza = (a: string, b: string): number =>
  Math.max(Math.abs(a.charCodeAt(0) - b.charCodeAt(0)), Math.abs(Number(a[1]) - Number(b[1])));

function fenDi(s: Scacchiera): string {
  const righe: string[] = [];
  for (let t = 8; t >= 1; t--) {
    let riga = '';
    let vuote = 0;
    for (let c = 0; c < 8; c++) {
      const p = s.get(nome(c, t));
      if (!p) { vuote++; continue; }
      riga += (vuote || '') + p;
      vuote = 0;
    }
    righe.push(riga + (vuote || ''));
  }
  return `${righe.join('/')} w - - 0 1`;
}

/** Una casa libera a caso, con la traversa nell'intervallo. */
function casaLibera(c: Caso, s: Scacchiera, min = 1, max = 8): string {
  for (;;) {
    const casa = nome(c(8), min + c(max - min + 1));
    if (!s.has(casa)) return casa;
  }
}

/** Nessuno dei due re è sotto scacco e i re non si toccano. */
function calma(s: Scacchiera): boolean {
  let bianco = '';
  let nero = '';
  for (const [casa, p] of s) {
    if (p === 'K') bianco = casa;
    else if (p === 'k') nero = casa;
  }
  if (distanza(bianco, nero) < 2) return false;
  const g = caricaPosizione(fenDi(s));
  return !g.isAttacked(bianco as 'a1', 'b') && !g.isAttacked(nero as 'a1', 'w');
}

const reNero = (s: Scacchiera): string => [...s].find(([, p]) => p === 'k')![0];
/** In questa disposizione il Bianco sta dando scacco. */
const daScacco = (s: Scacchiera): boolean => caricaPosizione(fenDi(s)).isAttacked(reNero(s) as 'a1', 'w');

const CASE = [...COLONNE].flatMap((col) => [1, 2, 3, 4, 5, 6, 7, 8].map((t) => `${col}${t}`));
/**
 * Dove può andare il pezzo in `da`, per scegliere in fretta (le `moves` di chess.js sono lente su migliaia di tentativi).
 * Si usa SOLO dove non ci sono inchiodature né scacchi al Bianco; il pedone, che non muove come attacca, passa da `moves`.
 */
function arrivi(s: Scacchiera, da: string): string[] {
  const g = caricaPosizione(fenDi(s));
  if (s.get(da) === 'P') return g.moves({ square: da as 'a1', verbose: true }).map((m) => m.to);
  const re = s.get(da) === 'K';
  return CASE.filter((q) => {
    const p = s.get(q);
    if (p && (p === p.toUpperCase() || p === 'k')) return false;
    return g.attackers(q as 'a1', 'w').includes(da as 'a1') && !(re && g.isAttacked(q as 'a1', 'b'));
  });
}
const spostato = (s: Scacchiera, da: string, a: string): Scacchiera => {
  const n = new Map(s);
  n.set(a, n.get(da)!);
  n.delete(da);
  return n;
};

/** Protagonista bianco e i due re; con il re come protagonista, il re nero sta ad almeno 3 case. */
function base(c: Caso, pezzo: PezzoEsercizio): { s: Scacchiera; da: string } | null {
  const s: Scacchiera = new Map();
  const da = casaLibera(c, s, pezzo === 'p' ? 2 : 1, pezzo === 'p' ? 6 : 8);
  s.set(da, pezzo.toUpperCase());
  if (pezzo !== 'k') s.set(casaLibera(c, s), 'K');
  const nero = casaLibera(c, s);
  if (pezzo === 'k' && distanza(da, nero) < 3) return null;
  s.set(nero, 'k');
  return { s, da };
}

const PEZZI_NERI = ['p', 'n', 'b', 'r'] as const;
/** Aggiunge un pezzo nero (mai un pedone in prima o ottava). */
function aggiungiNero(c: Caso, s: Scacchiera, casa?: string): string {
  const tipo = scegli(c, PEZZI_NERI);
  const dove = casa ?? casaLibera(c, s, tipo === 'p' ? 2 : 1, tipo === 'p' ? 7 : 8);
  s.set(dove, tipo === 'p' && (dove[1] === '1' || dove[1] === '8') ? 'n' : tipo);
  return dove;
}

/** Pedone: un pezzo nero in presa in diagonale, a sinistra o a destra. */
function neroDavanti(c: Caso, s: Scacchiera, da: string): boolean {
  const colonna = COLONNE.indexOf(da[0]!) + (c(2) ? 1 : -1);
  if (colonna < 0 || colonna > 7) return false;
  const casa = nome(colonna, Number(da[1]) + 1);
  if (s.has(casa)) return false;
  aggiungiNero(c, s, casa);
  return true;
}

// ---- i quattro tipi: ogni funzione fa UN tentativo, `null` = scartato ----
type Testa = Pick<Base, 'tappa' | 'pezzo'>;

function porta(c: Caso, t: Testa, mosse: 1 | 2): Esercizio | null {
  const b = base(c, t.pezzo);
  if (!b) return null;
  const { s, da } = b;
  if (!calma(s)) return null;
  const prime = arrivi(s, da);
  let casa: string;
  const soluzioni: string[][] = [];
  if (mosse === 1) {
    if (!prime.length) return null;
    casa = scegli(c, prime);
    if (daScacco(spostato(s, da, casa))) return null;
    soluzioni.push([da + casa]);
  } else {
    casa = casaLibera(c, s);
    if (prime.includes(casa)) return null;
    for (const via of prime) {
      const dopo = spostato(s, da, via);
      // Muove ancora il Bianco: nessuna prima mossa può dare scacco.
      if (daScacco(dopo)) return null;
      if (arrivi(dopo, via).includes(casa)) {
        if (daScacco(spostato(dopo, via, casa))) return null;
        soluzioni.push([da + via, via + casa]);
      }
    }
    if (!soluzioni.length) return null;
  }
  return { ...t, tipo: 'porta', fen: fenDi(s), da, casa, mosse, soluzioni, consegna: mosse === 1 ? 'porta1' : 'porta2', firma: `porta:${t.pezzo}${da}-${casa}` };
}

function cattura(c: Caso, t: Testa): Esercizio | null {
  const b = base(c, t.pezzo);
  if (!b) return null;
  const { s, da } = b;
  let casa: string;
  if (t.pezzo === 'p') {
    if (!neroDavanti(c, s, da)) return null;
    casa = [...s].find(([q, p]) => p !== 'k' && p === p.toLowerCase() && q !== da)![0];
  } else {
    // Si sceglie una casa raggiungibile a scacchiera libera: la conferma resta a chess.js.
    const raggiunte = arrivi(s, da);
    if (!raggiunte.length) return null;
    casa = aggiungiNero(c, s, scegli(c, raggiunte));
  }
  aggiungiNero(c, s); // un pezzo di contorno che non si può prendere
  if (!calma(s)) return null;
  const prese = caricaPosizione(fenDi(s)).moves({ verbose: true }).filter((m) => m.captured);
  // Un solo pezzo prendibile, e solo dal protagonista.
  if (!prese.length || prese.some((m) => m.from !== da || m.to !== casa || m.promotion)) return null;
  return { ...t, tipo: 'cattura', fen: fenDi(s), da, casa, soluzioni: [[da + casa]], consegna: 'cattura', firma: `cattura:${t.pezzo}${da}-${casa}` };
}

function caseRaggiungibili(c: Caso, t: Testa): Esercizio | null {
  const b = base(c, t.pezzo);
  if (!b) return null;
  const { s, da } = b;
  // Il pedone fuori dalla seconda traversa ha una sola casa: gli si mette un pezzo da prendere.
  if (t.pezzo === 'p' && (da[1] !== '2' || c(2)) && !neroDavanti(c, s, da)) return null;
  if (!calma(s)) return null;
  const mosse = caricaPosizione(fenDi(s)).moves({ square: da as 'a1', verbose: true });
  if (mosse.length < 2 || mosse.some((m) => m.promotion)) return null;
  const elenco = mosse.map((m) => m.to as string).sort();
  const neri = [...s].filter(([, p]) => p !== 'k' && p === p.toLowerCase()).map(([q]) => q);
  return { ...t, tipo: 'case', fen: fenDi(s), da, case: elenco, consegna: 'case', firma: `case:${t.pezzo}${da}-${neri.join('')}` };
}

function scacco(c: Caso, t: Testa): Esercizio | null {
  const b = base(c, t.pezzo);
  if (!b) return null;
  const { s, da } = b;
  if (!calma(s)) return null;
  const nero = reNero(s);
  const re = [...s].find(([, p]) => p === 'K')![0];
  // Niente scacchi di scoperta (muovendo il re).
  if (arrivi(s, re).some((q) => daScacco(spostato(s, re, q)))) return null;
  const soluzioni: string[][] = [];
  for (const q of arrivi(s, da)) {
    const dopo = spostato(s, da, q);
    if (!daScacco(dopo)) continue;
    const risposta = caricaPosizione(fenDi(dopo).replace(' w ', ' b '));
    // Niente matti: il matto è la tappa dopo.
    if (risposta.isCheckmate()) return null;
    // Niente scacchi che regalano il pezzo: il Nero ha solo il re, quindi se lo può prendere non c'è compenso. Le risposte
    // sono TUTTI gli scacchi: con uno solo così si scarta l'esercizio.
    if (risposta.moves({ verbose: true }).some((m) => m.to === q)) return null;
    soluzioni.push([da + q]);
  }
  if (!soluzioni.length) return null;
  soluzioni.sort();
  return { ...t, tipo: 'scacco', fen: fenDi(s), da, soluzioni, consegna: 'scacco', firma: `scacco:${t.pezzo}${da}-${nero}` };
}

type Richiesta = { pezzo: PezzoEsercizio } & ({ tipo: 'porta'; mosse: 1 | 2 } | { tipo: 'cattura' | 'case' | 'scacco' });

/** Che cosa chiede ogni tappa: tre esercizi, con i pezzi (e il loro ordine) decisi dal seme. */
function programma(c: Caso, tappa: TappaGenerata): Richiesta[] {
  switch (tappa) {
    case 1: {
      const [x, y] = c(2) ? (['r', 'b'] as const) : (['b', 'r'] as const);
      return [{ tipo: 'case', pezzo: x }, { tipo: 'cattura', pezzo: y }, { tipo: 'porta', pezzo: x, mosse: x === 'b' ? 2 : 1 }];
    }
    case 2: return [{ tipo: 'case', pezzo: 'n' }, { tipo: 'cattura', pezzo: 'n' }, { tipo: 'porta', pezzo: 'n', mosse: 2 }];
    case 3: return [{ tipo: 'porta', pezzo: 'q', mosse: 1 }, { tipo: 'case', pezzo: 'k' }, { tipo: 'cattura', pezzo: scegli(c, ['q', 'k'] as const) }];
    case 4: return [{ tipo: 'porta', pezzo: 'p', mosse: 1 }, { tipo: 'cattura', pezzo: 'p' }, { tipo: 'case', pezzo: 'p' }];
    case 5: {
      const pezzi: PezzoEsercizio[] = ['q', 'r', 'b', 'n'];
      pezzi.splice(c(pezzi.length), 1);
      const primo = c(3);
      return [0, 1, 2].map((i) => ({ tipo: 'scacco', pezzo: pezzi[(primo + i) % 3]! }));
    }
  }
}

const TENTATIVI = 2_000;

/**
 * I tre esercizi di una tappa. `evita` sono le `firma` viste di recente (ad esempio le ultime 10 se l'utente rifà la tappa):
 * non escono di nuovo. Stessi ingressi, stessi esercizi.
 */
export function eserciziTappa(tappa: TappaGenerata, seme: number, evita: Iterable<string> = []): Esercizio[] {
  const c = creaCaso(Math.imul(seme | 0, 0x2c1b3c6d) ^ Math.imul(tappa, 0x297a2d39));
  const viste = new Set(evita);
  const out = programma(c, tappa).map((r) => {
    const t: Testa = { tappa, pezzo: r.pezzo };
    for (let i = 0; i < TENTATIVI; i++) {
      const e = r.tipo === 'porta' ? porta(c, t, r.mosse)
        : r.tipo === 'cattura' ? cattura(c, t)
        : r.tipo === 'case' ? caseRaggiungibili(c, t)
        : scacco(c, t);
      if (e && !viste.has(e.firma)) {
        viste.add(e.firma);
        return e;
      }
    }
    throw new Error(`generatore: nessun esercizio per tappa ${tappa}, seme ${seme}`);
  });
  return out.slice(0, PRIMI_PASSI.eserciziPerTappa);
}

// ---- risposte dell'utente ----

export type EsitoMossa =
  /** `fen`: posizione da mostrare dopo la mossa. */
  | { esito: 'risolto' | 'avanti'; fen: string }
  | { esito: 'sbagliata' | 'illegale' };

/**
 * Giudica la mossa `uci` dopo le mosse giuste già `fatte` (negli esercizi «porta», «cattura», «scacco»).
 * `avanti` = manca la seconda mossa: la `fen` restituita ha ancora il Bianco al tratto.
 */
export function giudicaEsercizio(e: Exclude<Esercizio, { tipo: 'case' }>, fatte: readonly string[], uci: string): EsitoMossa {
  let fen = e.fen;
  const ancoraBianco = (f: string): string => f.replace(/ b (\S+) \S+ /, ' w $1 - ');
  for (const m of fatte) fen = ancoraBianco(applicaUci(fen, m));
  let dopo: string;
  try { dopo = applicaUci(fen, uci); } catch { return { esito: 'illegale' }; }
  const sequenza = [...fatte, uci];
  const buona = e.soluzioni.find((s) => sequenza.every((m, i) => s[i] === m));
  if (!buona) return { esito: 'sbagliata' };
  return buona.length === sequenza.length ? { esito: 'risolto', fen: dopo } : { esito: 'avanti', fen: ancoraBianco(dopo) };
}

export type EsitoCasa = { esito: 'giusta' | 'completato' | 'gia-toccata' | 'sbagliata'; mancanti: number };

/** Giudica una casa toccata nell'esercizio «case»; `toccate` sono quelle giuste già toccate. */
export function giudicaCasa(e: Extract<Esercizio, { tipo: 'case' }>, toccate: readonly string[], casa: string): EsitoCasa {
  const prese = new Set(toccate.filter((q) => e.case.includes(q)));
  const mancanti = e.case.length - prese.size;
  if (!e.case.includes(casa)) return { esito: 'sbagliata', mancanti };
  if (prese.has(casa)) return { esito: 'gia-toccata', mancanti };
  return { esito: mancanti === 1 ? 'completato' : 'giusta', mancanti: mancanti - 1 };
}
