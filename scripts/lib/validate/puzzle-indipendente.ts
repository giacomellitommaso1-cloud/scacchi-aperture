// Controllo INDIPENDENTE delle spiegazioni dei puzzle (V1-072, Regola n.1). Non usa `verifyFact`, `verifyExplanation`,
// `saldoDopoRisposta` né `fattiDelPuzzle`: solo chess.js e le regole scritte qui sotto. Serve a un secondo occhio sul testo
// e sui fatti già giudicati da `core`. Il dizionario dei temi (`THEME_IT`) è solo un'etichetta per leggere il testo.
// Regole (da V1-052 e SPEC 3.11):
//  - la posizione mostrata è quella dopo la prima mossa dell'archivio; la soluzione è il resto delle mosse, tutte legali;
//  - `materiale` = il MINIMO del guadagno per il lato su tutte le risposte legali dell'avversario dopo l'ultima mossa (saldo prudente);
//  - `matto` = la soluzione finisce con scacco matto secondo chess.js, lunghezza dispari, lato = chi muove per primo;
//  - un nome di pezzi («una torre», «due pedoni») vale solo se la soluzione, da sola, cattura solo quei pezzi (nessuna perdita, nessuna promozione);
//  - ogni frase con «matto», «vince», «deve trovare», «tema» o «soluzione» cita un fatto del tipo giusto con il numero giusto.
import { Chess } from 'chess.js';
import type { Move } from 'chess.js';
import { THEME_IT } from '../../../src/core/explain';

export const VALORE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9 };
const NUMERI: Record<string, number> = { un: 1, uno: 1, una: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10 };
const UCI = /^[a-h][1-8][a-h][1-8][qrbn]?$/;

type Lato = 'w' | 'b';

/** Solo la parte del puzzle che serve al controllo (campi dell'archivio). */
export interface PuzzleControllato {
  id: string;
  fen: string;
  moves: readonly string[];
  themes: readonly string[];
  src: string;
}

/** Campi di una spiegazione che il controllo legge (forma di `Explanation` senza tipi di core). */
export interface SpiegazionePuzzle {
  type?: string;
  author?: string;
  pos?: string;
  move?: string;
  base?: string;
  deep?: string;
  src?: string[];
  facts?: { type?: string; [k: string]: unknown }[];
}

/** Vero se la mossa è in forma UCI (quattro caselle, lettera della promozione facoltativa). */
function uciValido(u: string): boolean {
  return UCI.test(u);
}

/** Gioca una sequenza UCI da `fen` con chess.js. Esito: FEN finale o il motivo del rifiuto. */
export function giocaSequenza(fen: string, mosse: readonly string[]): { ok: true; fen: string } | { ok: false; motivo: string } {
  let g: Chess;
  try {
    g = new Chess(fen);
  } catch {
    return { ok: false, motivo: 'FEN non valida' };
  }
  for (const u of mosse) {
    if (!uciValido(u)) return { ok: false, motivo: `mossa non in UCI: ${String(u)}` };
    let m: Move;
    try {
      m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u.length === 5 ? (u[4] as 'q' | 'r' | 'b' | 'n') : undefined });
    } catch {
      return { ok: false, motivo: `mossa illegale ${u}` };
    }
    // chess.js sceglie la donna se la promozione manca: qui la lettera deve esserci e coincidere.
    if ((m.promotion ?? '') !== (u.length === 5 ? u[4] : '')) return { ok: false, motivo: `promozione non coerente in ${u}` };
  }
  return { ok: true, fen: g.fen() };
}

/** Chiave di posizione (primi quattro campi di chess.js, come `positionKey`). `null` se la FEN non è valida. */
export function chiaveDi(fen: string): string | null {
  try {
    return new Chess(fen).fen().split(' ').slice(0, 4).join(' ');
  } catch {
    return null;
  }
}

/** Materiale netto per `lato` (re escluso). */
export function materialeNetto(fen: string, lato: Lato): number {
  const g = new Chess(fen);
  let s = 0;
  for (const riga of g.board()) {
    for (const c of riga) {
      if (c && c.type !== 'k') s += (VALORE[c.type] ?? 0) * (c.color === lato ? 1 : -1);
    }
  }
  return s;
}

/** Guadagno prudente per `lato`: il minimo, sulle risposte legali dell'avversario, del bilancio dopo la soluzione. */
export function guadagnoPrudente(fenMostrata: string, fenFinale: string, lato: Lato): number {
  const inizio = materialeNetto(fenMostrata, lato);
  const risposte = new Chess(fenFinale).moves({ verbose: true });
  if (risposte.length === 0) return materialeNetto(fenFinale, lato) - inizio;
  let minimo = Infinity;
  for (const r of risposte) {
    const h = new Chess(fenFinale);
    h.move({ from: r.from, to: r.to, promotion: r.promotion });
    minimo = Math.min(minimo, materialeNetto(h.fen(), lato) - inizio);
  }
  return minimo;
}

/** Cosa fa `lato` nella soluzione: pezzi catturati dal lato, pezzi persi, promozioni. */
export function composizione(fenMostrata: string, soluzione: readonly string[], lato: Lato): { catture: Record<string, number>; perdite: number; promozioni: number } {
  const g = new Chess(fenMostrata);
  const out = { catture: {} as Record<string, number>, perdite: 0, promozioni: 0 };
  for (const u of soluzione) {
    const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u.length === 5 ? (u[4] as 'q' | 'r' | 'b' | 'n') : undefined });
    if (m.color === lato) {
      if (m.captured) out.catture[m.captured] = (out.catture[m.captured] ?? 0) + 1;
      if (m.promotion) out.promozioni++;
    } else if (m.captured) {
      out.perdite++;
    }
  }
  return out;
}

/** Numero scritto in lettere (fino a dieci) o in cifre. `undefined` se non è un numero. */
function numero(t: string): number | undefined {
  if (/^\d+$/.test(t)) return Number(t);
  return NUMERI[t.toLowerCase()];
}

const NUM_RE = '(un|una|uno|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|\\d+)';

/** Colore citato nella frase («il Bianco», «il Nero»); `undefined` se non c'è o se ce ne sono due. */
function coloreCitato(testo: string): Lato | undefined {
  const b = /\b[Ii]l Bianco\b/.test(testo);
  const n = /\b[Ii]l Nero\b/.test(testo);
  if (b === n) return undefined;
  return b ? 'w' : 'b';
}

/**
 * Quantità di materiale citata nella frase: punti e, se è un nome di pezzi, la classe (p, r, q, minori).
 * `undefined` se la frase non ha una quantità riconoscibile.
 */
export function quantitaCitata(testo: string): { punti: number; nome?: { classi: string[]; n: number } } | undefined {
  let m = /\b(un pedone|un pezzo|una torre|la donna)\b/.exec(testo);
  if (m) {
    const k = m[1];
    if (k === 'un pedone') return { punti: 1, nome: { classi: ['p'], n: 1 } };
    if (k === 'un pezzo') return { punti: 3, nome: { classi: ['n', 'b'], n: 1 } };
    if (k === 'una torre') return { punti: 5, nome: { classi: ['r'], n: 1 } };
    return { punti: 9, nome: { classi: ['q'], n: 1 } };
  }
  m = new RegExp(`\\bl'equivalente di ${NUM_RE} pedon[ei]\\b`).exec(testo);
  if (m) {
    const n = numero(m[1]!);
    return n === undefined ? undefined : { punti: n };
  }
  m = new RegExp(`\\b${NUM_RE} (pedoni|pezzi|torri|donne)\\b`).exec(testo);
  if (m) {
    const n = numero(m[1]!);
    if (n === undefined) return undefined;
    const sing = m[2]!;
    if (sing === 'pedoni') return { punti: n, nome: { classi: ['p'], n } };
    if (sing === 'pezzi') return { punti: 3 * n, nome: { classi: ['n', 'b'], n } };
    if (sing === 'torri') return { punti: 5 * n, nome: { classi: ['r'], n } };
    return { punti: 9 * n, nome: { classi: ['q'], n } };
  }
  return undefined;
}

/** Il nome dei pezzi regge solo se la soluzione cattura esattamente quei pezzi (nessuna perdita, nessuna promozione). */
export function nomeProvato(nome: { classi: string[]; n: number }, c: { catture: Record<string, number>; perdite: number; promozioni: number }): boolean {
  if (c.perdite > 0 || c.promozioni > 0) return false;
  const tipi = Object.keys(c.catture).filter((t) => (c.catture[t] ?? 0) > 0);
  const totale = tipi.reduce((s, t) => s + (c.catture[t] ?? 0), 0);
  if (totale !== nome.n) return false;
  return tipi.every((t) => nome.classi.includes(t));
}

/** Frasi del testo (markup tolto): la frase è il pezzo fino al punto. */
function frasi(testo: string): { plain: string; refs: number[] }[] {
  const out: { plain: string; refs: number[] }[] = [];
  for (const raw of testo.split(/\.(?=\s|$)/)) {
    const t = raw.trim();
    if (t === '') continue;
    const refs = [...t.matchAll(/\[\[f:(\d+)\]\]/g)].map((m) => Number(m[1]));
    const plain = t.replace(/\[\[l:[^\]]*\]\]/g, 'LINEA').replace(/\[\[f:\d+\]\]/g, '').replace(/\s+/g, ' ').trim();
    out.push({ plain, refs });
  }
  return out;
}

/**
 * Controllo indipendente di una spiegazione di puzzle. Restituisce i motivi (vuoto = confermata).
 * `p` è la voce dell'archivio (come nel file pubblicato), `x` la spiegazione che il generatore ha prodotto.
 */
export function controllaPuzzleIndipendente(p: PuzzleControllato, x: SpiegazionePuzzle): string[] {
  const motivi: string[] = [];
  const no = (m: string): void => void motivi.push(m);
  if (!Array.isArray(p.moves) || p.moves.length < 2) return ['il puzzle non ha una soluzione (meno di due mosse)'];
  const mostrata = giocaSequenza(p.fen, [p.moves[0]!]);
  if (!mostrata.ok) return [`prima mossa dell'archivio: ${mostrata.motivo}`];
  const soluzione = p.moves.slice(1);
  const fin = giocaSequenza(mostrata.fen, soluzione);
  if (!fin.ok) return [`soluzione dell'archivio: ${fin.motivo}`];
  const chiaveMostrata = chiaveDi(mostrata.fen);
  const lato = new Chess(mostrata.fen).turn() as Lato;
  const nomeLato = lato === 'w' ? 'Bianco' : 'Nero';

  // Forma e posizione della spiegazione.
  if (x.type !== 'puzzle') no(`tipo di spiegazione «${String(x.type)}», atteso «puzzle»`);
  if (x.author !== 'auto') no(`autore «${String(x.author)}», atteso «auto»`);
  if (x.pos !== chiaveMostrata) no(`la posizione spiegata non è quella mostrata del puzzle`);
  if (x.move !== soluzione[0]) no(`la mossa spiegata ${String(x.move)} non è la prima della soluzione ${soluzione[0]}`);
  if (JSON.stringify(x.src ?? []) !== JSON.stringify([p.src])) no(`fonte della spiegazione diversa da quella del puzzle (${p.src})`);

  // Fatti: ciascuno ricalcolato con chess.js.
  const fatti = Array.isArray(x.facts) ? x.facts : [];
  fatti.forEach((f, i) => {
    const n = i + 1;
    if (f.type === 'soluzione') {
      if (f['puzzleId'] !== p.id) no(`fatto ${n} soluzione: puzzle ${String(f['puzzleId'])} diverso da ${p.id}`);
      if (JSON.stringify(f['line']) !== JSON.stringify(soluzione)) no(`fatto ${n} soluzione: la linea non è la soluzione dell'archivio`);
      if (f['src'] !== p.src) no(`fatto ${n} soluzione: fonte diversa`);
    } else if (f.type === 'tema') {
      if (f['puzzleId'] !== p.id) no(`fatto ${n} tema: puzzle diverso`);
      if (!p.themes.includes(String(f['theme']))) no(`fatto ${n} tema: «${String(f['theme'])}» non è tra i temi del puzzle`);
    } else if (f.type === 'matto') {
      if (f['puzzleId'] !== p.id) no(`fatto ${n} matto: puzzle diverso`);
      if (f['base'] !== chiaveMostrata) no(`fatto ${n} matto: la base non è la posizione mostrata`);
      if (!new Chess(fin.fen).isCheckmate()) no(`fatto ${n} matto: la soluzione non finisce con scacco matto`);
      else if (soluzione.length % 2 === 0) no(`fatto ${n} matto: soluzione di lunghezza pari, chi muove per primo non dà matto`);
      else if (f['side'] !== lato) no(`fatto ${n} matto: il lato è ${String(f['side'])}, chi muove per primo è ${lato}`);
      else if (f['inN'] !== (soluzione.length + 1) / 2) no(`fatto ${n} matto: in ${String(f['inN'])} mosse, la soluzione dice ${(soluzione.length + 1) / 2}`);
    } else if (f.type === 'materiale') {
      if (f['puzzleId'] !== p.id) no(`fatto ${n} materiale: puzzle diverso`);
      if (f['base'] !== chiaveMostrata) no(`fatto ${n} materiale: la base non è la posizione mostrata`);
      if (JSON.stringify(f['line']) !== JSON.stringify(soluzione)) no(`fatto ${n} materiale: la linea non è tutta la soluzione`);
      if (f['side'] !== lato) no(`fatto ${n} materiale: lato ${String(f['side'])}, atteso ${lato}`);
      const punti = f['points'];
      const atteso = guadagnoPrudente(mostrata.fen, fin.fen, lato);
      if (typeof punti !== 'number' || punti <= 0) no(`fatto ${n} materiale: punti ${String(punti)} non positivi`);
      else if (punti !== atteso) no(`fatto ${n} materiale: ${punti} punti, il saldo prudente della soluzione è ${atteso}`);
    } else {
      no(`fatto ${n}: tipo «${String(f.type)}» non previsto nei puzzle`);
    }
  });

  // Linee e mosse nel testo: legali dalla posizione di riferimento, e sempre la soluzione dell'archivio.
  const dopoMossa = (): string | undefined => {
    const r = giocaSequenza(mostrata.fen, [String(x.move)]);
    return r.ok ? r.fen : undefined;
  };
  const testi: [string, string | undefined][] = [['base', x.base], ['deep', x.deep]];
  for (const [nome, testo] of testi) {
    if (typeof testo !== 'string' || testo.trim() === '') {
      no(`${nome}: testo mancante`);
      continue;
    }
    for (const l of [...testo.matchAll(/\[\[l:([^:\]]*):([^\]]*)\]\]/g)]) {
      const base = l[1]!;
      const mosse = l[2]!.split(' ').filter((s) => s !== '');
      const partenza = base === 'P' ? mostrata.fen : base === 'Q' ? dopoMossa() : undefined;
      if (partenza === undefined) {
        no(`${nome}: base della linea «${base}» non riconosciuta`);
        continue;
      }
      const r = giocaSequenza(partenza, mosse);
      if (!r.ok) no(`${nome}: linea non legale (${r.motivo})`);
      else if (JSON.stringify(mosse) !== JSON.stringify(soluzione) && base === 'P') no(`${nome}: la linea citata non è la soluzione dell'archivio`);
    }
    for (const fr of frasi(testo)) {
      const { plain, refs } = fr;
      const tipiCitati = refs.map((k) => fatti[k - 1]?.type);
      refs.forEach((k) => {
        if (k < 1 || k > fatti.length) no(`${nome}: [[f:${k}]] non esiste`);
      });
      const tipo = (t: string): boolean => tipiCitati.includes(t);
      const fattoDi = (t: string): Record<string, unknown> | undefined => fatti.find((ff, i) => refs.includes(i + 1) && ff.type === t);
      const dirMatto = /\b(dà|dare|ha il) matto\b|\bmatto in\b/i.test(plain);
      if (dirMatto) {
        if (!tipo('matto')) no(`${nome}: frase sul matto senza un fatto «matto»: «${plain}»`);
        const f = fattoDi('matto');
        const mm = /\bin (una|un|due|tre|quattro|cinque|sei|sette|otto|nove|dieci) mosse?\b/i.exec(plain);
        if (f && mm && numero(mm[1]!) !== f['inN']) no(`${nome}: il matto è in ${mm[1]}, il fatto dice ${String(f['inN'])}`);
        const col = coloreCitato(plain);
        if (f && col && col !== f['side']) no(`${nome}: il matto è dato dal lato sbagliato (${col})`);
      }
      if (/\b(vince|perde|guadagna)\b/i.test(plain)) {
        if (!tipo('materiale')) no(`${nome}: frase sul materiale senza un fatto «materiale»: «${plain}»`);
        const f = fattoDi('materiale');
        const q = quantitaCitata(plain);
        if (!q) no(`${nome}: quantità di materiale non riconosciuta: «${plain}»`);
        else if (f) {
          if (q.punti !== f['points']) no(`${nome}: la frase dice ${q.punti} punti, il fatto ${String(f['points'])}`);
          if (q.nome && !nomeProvato(q.nome, composizione(mostrata.fen, soluzione, lato))) no(`${nome}: il nome dei pezzi non è provato dalla soluzione (perdite, scambi o promozioni)`);
        }
        const col = coloreCitato(plain);
        if (f && col && col !== f['side']) no(`${nome}: il materiale è del lato sbagliato (${col})`);
      }
      if (/\bdeve trovare\b|\bgioca (una|un|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|\d+) mosse\b/i.test(plain)) {
        const mm = new RegExp(`\\b(deve trovare|gioca) ${NUM_RE} mosse\\b`, 'i').exec(plain);
        if (mm && numero(mm[2]!) !== Math.ceil(soluzione.length / 2)) no(`${nome}: la frase dice ${mm[2]} mosse, la soluzione ne ha ${Math.ceil(soluzione.length / 2)} da trovare`);
        if (!tipo('soluzione')) no(`${nome}: frase sul numero di mosse senza il fatto «soluzione»`);
        const col = coloreCitato(plain);
        if (col && col !== lato) no(`${nome}: chi risolve è il ${nomeLato}, la frase dice il lato ${col}`);
      }
      // Frase che comincia con «La soluzione …» (non «Seguendo la soluzione …», che cita il materiale o il matto).
      if (/^La soluzione\b/.test(plain) && !tipo('soluzione')) no(`${nome}: frase sulla soluzione senza il fatto «soluzione»`);
      if (/\btema\b/i.test(plain)) {
        const f = fattoDi('tema');
        if (!f) no(`${nome}: frase sul tema senza il fatto «tema»`);
        else if (!plain.includes(THEME_IT[String(f['theme'])] ?? '\u0000')) no(`${nome}: il nome del tema non è quello del fatto (${String(f['theme'])})`);
      }
    }
  }
  return motivi;
}
