// Markup delle spiegazioni (SPEC 3.8): `[[l:<P|Q|chiave>:<uci> ...]]` e `[[f:<n>]]`; frasi e regola dei giudizi.
// Funzioni pure: niente DOM, niente `node:`. Il controllo di FORMATO (parentesi, lunghezza, nomi di fonte) è `checkMarkup` di core/model.
import { isKey, isUci } from '../model';
import { applicaUci, caricaPosizione, positionKey } from '../chess';
import { maxExplanationChars } from '../params';
import { parolaProvata, provaDelFatto } from './composizione';
import { factFavored, factKeys } from './facts';
import type { ExplainData } from './facts';
import { controllaFasce } from './fasce';
import { controllaAffermazioni, controllaFraseMetrica, controllaPrese, nomiDeiFatti, senzaNomi } from './regole-testo';
import { sideToMove } from '../repertoire/score';
import { hasForeignScript, isNegated, judgmentHits, normalizeText, words } from './lexicon';
import type { Lexicon } from './lexicon';
import type { Color, Fact } from '../model';

export type Token =
  | { kind: 'text'; text: string }
  | { kind: 'line'; base: string; moves: string[] }
  | { kind: 'fact'; n: number };

/** Divide il testo in pezzi di testo, linee e riferimenti ai fatti. Errore se il markup non è ben formato. */
export function parseMarkup(text: string): { tokens: Token[]; errors: string[] } {
  const tokens: Token[] = [];
  const errors: string[] = [];
  if (text.length > maxExplanationChars) return { tokens, errors: [`testo troppo lungo: ${text.length} caratteri, al massimo ${maxExplanationChars}`] };
  const re = /\[\[([^\]\r\n]*)\]\]/g;
  let last = 0;
  for (let m = re.exec(text); m !== null; m = re.exec(text)) {
    if (m.index > last) tokens.push({ kind: 'text', text: text.slice(last, m.index) });
    last = m.index + m[0].length;
    const body = m[1]!;
    const f = /^f:(\d+)$/.exec(body);
    const l = /^l:([^:]+):(.*)$/.exec(body);
    if (f) tokens.push({ kind: 'fact', n: Number(f[1]) });
    else if (l) {
      const moves = l[2]!.trim().split(/\s+/).filter((x) => x !== '');
      if (moves.length === 0) errors.push(`linea senza mosse: [[${body}]]`);
      else if (!moves.every(isUci)) errors.push(`nel markup le mosse sono in UCI: [[${body}]]`);
      else if (l[1] !== 'P' && l[1] !== 'Q' && !isKey(l[1]!)) errors.push(`base della linea non valida: [[${body}]]`);
      else tokens.push({ kind: 'line', base: l[1]!, moves });
    } else errors.push(`markup sconosciuto: [[${body}]]`);
  }
  if (last < text.length) tokens.push({ kind: 'text', text: text.slice(last) });
  const rest = tokens.filter((t): t is Extract<Token, { kind: 'text' }> => t.kind === 'text').map((t) => t.text).join(' ');
  if (/\[\[|\]\]/.test(rest)) errors.push('parentesi del markup non chiuse');
  return { tokens, errors };
}

export interface Sentence {
  /** Testo senza markup (le linee e i fatti spariscono). */
  text: string;
  lines: Extract<Token, { kind: 'line' }>[];
  /** Numeri (da 1) dei fatti citati nella frase. */
  facts: number[];
}

const HAS_WORD = /[\p{L}\p{N}]/u;
/** Dopo un numero di mossa ("1.") viene una mossa: la frase non finisce lì. */
const MOVE_START = /^\s*(?:[KQRBNDTAC\u2654-\u265F]?[a-h]?[1-8]?[x×:]?[a-h][1-8]|[Oo0]-[Oo0]|\.\.\.)/iu;
/** Abbreviazioni che finiscono con il punto ma non chiudono la frase. */
const ABBREVIATION = /(?:^|[^\p{L}\p{N}])(?:ecc|es|p\.es|ad\s+es|cfr|ca|pag|ss|sig|dott|ing|prof|vs)$/iu;

/**
 * Frasi del testo. Una frase finisce con `.`, `!`, `?` seguiti da spazio o dalla fine di un pezzo di testo.
 * Un riferimento `[[f:n]]` o una linea messi dopo il punto (frase senza parole) appartengono alla frase precedente.
 */
export function splitSentences(tokens: readonly Token[]): Sentence[] {
  const out: Sentence[] = [];
  let cur: Sentence = { text: '', lines: [], facts: [] };
  // Vero finché dopo una fine di frase non è arrivato altro testo: un fatto o una linea in questo stato appartengono alla frase precedente.
  let afterBreak = false;
  const flush = (): void => {
    if (cur.text === '' && cur.lines.length === 0 && cur.facts.length === 0) return;
    out.push(cur);
    cur = { text: '', lines: [], facts: [] };
    afterBreak = true;
  };
  const target = (): Sentence => (afterBreak && cur.text.trim() === '' && out.length > 0 ? out[out.length - 1]! : cur);
  tokens.forEach((t, ti) => {
    if (t.kind === 'fact') target().facts.push(t.n);
    else if (t.kind === 'line') {
      const s = target();
      s.lines.push(t);
      if (s === cur) cur.text += ' ';
    } else {
      const re = /[.!?…]+(?=\s|$)/g;
      let from = 0;
      for (let m = re.exec(t.text); m !== null; m = re.exec(t.text)) {
        const before = cur.text + t.text.slice(from, m.index);
        const after = t.text.slice(m.index + m[0].length);
        const isMoveNumber = /(?:^|[^\p{L}\p{N}.,])\d{1,3}$/u.test(before) && /^\.{1,3}$/.test(m[0]) && (MOVE_START.test(after) || (after.trim() === '' && tokens[ti + 1]?.kind === 'line'));
        if (isMoveNumber || (m[0] === '.' && ABBREVIATION.test(before))) continue; // "1. e4", "ecc.", "p.es.": non è la fine di una frase
        cur.text += t.text.slice(from, m.index + m[0].length);
        from = m.index + m[0].length;
        flush();
      }
      cur.text += t.text.slice(from);
      if (cur.text.trim() !== '') afterBreak = false;
    }
  });
  flush();
  // Pezzi senza parole (solo fatti o linee dopo il punto): si uniscono alla frase precedente.
  const merged: Sentence[] = [];
  for (const s of out) {
    const prev = merged[merged.length - 1];
    if (!HAS_WORD.test(s.text) && prev) {
      prev.lines.push(...s.lines);
      prev.facts.push(...s.facts);
    } else merged.push({ text: s.text.trim(), lines: [...s.lines], facts: [...s.facts] });
  }
  return merged;
}

/** Numero di frasi del testo (con la regola di `splitSentences`). */
export function countSentences(text: string): number {
  return splitSentences(parseMarkup(text).tokens).length;
}

// ---- mosse citate fuori dal markup --------------------------------------------------------------

const PIECE = '[KQRBNDTAC]'; // lettere internazionali e italiane (maiuscole e minuscole: flag `i`)
const NB = '(?<![\\p{L}\\p{N}])'; // niente lettera o cifra prima
const NA = '(?![\\p{L}\\p{N}])'; // niente lettera o cifra dopo
const MOVE_PATTERNS: RegExp[] = [
  new RegExp(`${NB}[a-h][1-8][a-h][1-8][qrbn]?${NA}`, 'iu'), // UCI
  new RegExp(`${NB}[a-h][1-8]\\s?[-x×:]\\s?[a-h][1-8]${NA}`, 'iu'), // e2-e4, e2xe4
  new RegExp(`${NB}${PIECE}[a-h]?[1-8]?[x×:]?[a-h][1-8](?:[+#]|${NA})`, 'iu'), // SAN con pezzo (anche nf3, Cf3)
  new RegExp(`${NB}[a-h][x×:][a-h][1-8]${NA}`, 'iu'), // presa di pedone
  new RegExp(`${NB}[a-h][18]\\s?[=(]?\\s?[QRBNDTAC]${NA}`, 'iu'), // promozione
  new RegExp(`${NB}[a-h][1-8][+#]`, 'iu'), // casa con scacco o matto ("e4+")
  new RegExp(`(?<![\\p{L}\\p{N}-])(?:o-o(?:-o)?|0-0(?:-0)?)(?![\\p{L}\\p{N}-])`, 'iu'), // arrocco
  new RegExp(`${NB}\\d+\\s?\\.{1,3}\\s*(?:${PIECE}?[a-h]?[1-8]?[x×:]?[a-h][1-8]|[o0]-[o0])`, 'iu'), // numero di mossa seguito da una mossa
  /[\u2654-\u265F]/u, // figurine scacchistiche: ♘f3
  // verbo di movimento seguito da una casa: "va in f3", "porta il cavallo in e5"
  new RegExp(`(?<![\\p{L}])(?:va|vanno|sale|scende|arriva|passa|porta|portare|muove|muovere|gioca|giocare|giocando|spost\\p{L}*|avanz\\p{L}*)\\s+(?:[\\p{L}']+\\s+){0,3}?(?:in|su|a|verso)\\s+[a-h][1-8]${NA}`, 'iu'),
];

/** Una mossa scritta nel testo (SAN, UCI, arrocco) fuori da `[[l:...]]`; una casa sola ("e4") non è una mossa. */
export function findLooseMove(plain: string): string | undefined {
  for (const re of MOVE_PATTERNS) {
    const m = re.exec(normalizeText(plain));
    if (m) return m[0].trim();
  }
  return undefined;
}

// ---- analisi di un testo ------------------------------------------------------------------------

export interface TextContext {
  /** Posizione P della spiegazione (chiave). */
  pos: string;
  /** Mossa spiegata (UCI), se c'è: serve a Q. */
  move?: string;
  /** Per ogni fatto (indice 0 = fatto 1): `true` se verificato. */
  factOk: readonly boolean[];
  /** I fatti, per sapere di che tipo sono. */
  facts: readonly Fact[];
  lexicon: Lexicon;
  /** Per leggere i nomi esatti dei fatti `nome` e `metrica`; senza, nessun testo tra «» si ignora. */
  data?: ExplainData;
}

export interface SentenceCheck {
  text: string;
  ok: boolean;
  errors: string[];
}

function resolveBase(base: string, c: Pick<TextContext, 'pos' | 'move'>): string | { error: string } {
  if (base === 'P') return c.pos;
  if (base === 'Q') {
    if (!c.move) return { error: 'la linea parte da Q ma la spiegazione non ha una mossa' };
    try {
      return positionKey(applicaUci(`${c.pos} 0 1`, c.move));
    } catch {
      return { error: `la mossa spiegata ${c.move} è illegale` };
    }
  }
  return base;
}

/** Controlla una linea del markup: la posizione di partenza esiste e ogni mossa è legale. */
export function checkLine(line: Extract<Token, { kind: 'line' }>, c: TextContext): string | undefined {
  const base = resolveBase(line.base, c);
  if (typeof base !== 'string') return base.error;
  let fen: string;
  try {
    fen = caricaPosizione(`${base} 0 1`).fen();
  } catch {
    return `posizione non valida nella linea: ${base}`;
  }
  for (const m of line.moves) {
    try {
      fen = applicaUci(fen, m);
    } catch {
      return `mossa illegale ${m} nella linea [[l:${line.base}:${line.moves.join(' ')}]]`;
    }
  }
  return undefined;
}

/** Posizioni (chiavi) toccate dalle linee del testo: la base di ogni linea e la posizione dopo ogni sua mossa. Linee illegali: si fermano alla prima mossa illegale. */
export function linePositions(tokens: readonly Token[], pos: string, move?: string): string[] {
  const out: string[] = [];
  const ctx = { pos, ...(move !== undefined ? { move } : {}) } as Pick<TextContext, 'pos' | 'move'>;
  for (const t of tokens) {
    if (t.kind !== 'line') continue;
    const base = resolveBase(t.base, ctx);
    if (typeof base !== 'string') continue;
    out.push(base);
    try {
      let fen = caricaPosizione(`${base} 0 1`).fen();
      for (const m of t.moves) {
        fen = applicaUci(fen, m);
        out.push(positionKey(fen));
      }
    } catch {
      /* linea non valida: la segnala checkLine */
    }
  }
  return out;
}

export interface TextAnalysis {
  sentences: SentenceCheck[];
  /** Errori del markup (non legati a una frase). */
  errors: string[];
  count: number;
  ok: boolean;
}

/** Numeri in lettere (e "un/uno/una"): valore. */
const NUMBER_WORDS: Record<string, number> = {
  un: 1, uno: 1, una: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10,
};
/** Quantità non esprimibili con certezza: la frase che le usa con il materiale è rifiutata. */
const AMBIGUOUS_QTY = new Set(['paio', 'paia', 'coppia', 'coppie', 'doppio', 'doppia', 'doppi', 'mezzo', 'mezza', 'mezzi', 'mezze']);
/** Nomi dei pezzi (singolare e plurale, senza accenti): valore in punti e plurale. "pezzo" 3, "qualità" 2 (torre contro pezzo leggero). */
const PIECE_WORDS: Record<string, { value: number; plural: boolean }> = {
  pedone: { value: 1, plural: false }, pedoni: { value: 1, plural: true },
  cavallo: { value: 3, plural: false }, cavalli: { value: 3, plural: true },
  alfiere: { value: 3, plural: false }, alfieri: { value: 3, plural: true },
  torre: { value: 5, plural: false }, torri: { value: 5, plural: true },
  donna: { value: 9, plural: false }, donne: { value: 9, plural: true },
  regina: { value: 9, plural: false }, regine: { value: 9, plural: true },
  pezzo: { value: 3, plural: false }, pezzi: { value: 3, plural: true },
  qualita: { value: 2, plural: false },
};

/** Formula neutra «l'equivalente di N pedoni» (solo pedone/pedoni, con la cifra N subito dopo «di»): parla di punti, non di pezzi. */
function equivalente(ws: string[], i: number, q: number): boolean {
  return /^pedon[ei]$/.test(ws[i]!) && ws[i - 1] === String(q) && ws[i - 2] === 'di' && ws[i - 3] === 'equivalente';
}

/** Quanti punti di materiale nomina la frase: `points`, oppure `error` se la quantità non è certa; `undefined` se non c'è materiale. */
function materialQuantity(plain: string, materialJudgment: boolean): { points: number; word: string; count: number; circa: boolean } | { error: string } | undefined {
  const ws = words(plain);
  const pieces: number[] = [];
  ws.forEach((w, i) => { if (Object.hasOwn(PIECE_WORDS, w)) pieces.push(i); });
  const isQty = (w: string): boolean => Object.hasOwn(NUMBER_WORDS, w) || AMBIGUOUS_QTY.has(w) || /^\d+$/.test(w);
  if (pieces.length === 0) {
    if (materialJudgment && ws.some((w) => (isQty(w) && NUMBER_WORDS[w] !== 1 && w !== 'un' && w !== 'uno' && w !== 'una') || AMBIGUOUS_QTY.has(w))) {
      return { error: 'quantità senza il nome del pezzo: riformulare' };
    }
    return undefined;
  }
  const qtys = pieces.map((i) => {
    for (let j = i - 1; j >= Math.max(0, i - 3); j--) {
      const w = ws[j]!;
      if (Object.hasOwn(PIECE_WORDS, w)) break;
      if (AMBIGUOUS_QTY.has(w)) return 'ambigua' as const;
      if (Object.hasOwn(NUMBER_WORDS, w)) return NUMBER_WORDS[w]!;
      if (/^\d+$/.test(w)) return Number(w);
    }
    return PIECE_WORDS[ws[i]!]!.plural ? ('ignota' as const) : 1;
  });
  const explicit = qtys.some((q) => q === 'ambigua' || (typeof q === 'number' && q !== 1));
  if (!materialJudgment && !explicit) return undefined;
  if (pieces.length > 1) return { error: 'più quantità di materiale nella stessa frase: riformulare' };
  const q = qtys[0]!;
  if (typeof q !== 'number') return { error: `quantità di materiale ${q === 'ambigua' ? 'ambigua' : 'non indicata'}: riformulare` };
  const word = ws[pieces[0]!]!;
  return { points: q * PIECE_WORDS[word]!.value, word, count: q, circa: equivalente(ws, pieces[0]!, q) };
}

/**
 * Il nome del pezzo («un pezzo», «due pedoni»...) è provato dalla linea del fatto? Stessa regola del generatore (`provaDelFatto`):
 * se la linea non dà gli stessi punti del fatto, non si può rigiocare o ha una promozione, nessun nome è provato.
 */
function composizioneConferma(f: Extract<Fact, { type: 'materiale' }>, parola: string, quanti: number): boolean {
  return parolaProvata(parola, quanti, provaDelFatto(f, factFavored(f)));
}

const COLOR_WORDS: Record<string, Color> = {
  bianco: 'w', bianca: 'w', bianchi: 'w', bianche: 'w', nero: 'b', nera: 'b', neri: 'b', nere: 'b',
};

/** Cifre fuori dal markup (escluse le case a-h1-8): "il 70%", "+1.5", "300 partite", e "per cento". */
function hasNumber(plain: string): boolean {
  const rest = plain.replace(/(?<![\p{L}\p{N}])[a-h][1-8](?![\p{L}\p{N}])/giu, ' ');
  return /\d/.test(rest) || /\bper\s*cento\b|\bpercent/i.test(rest);
}

/**
 * Analisi di un testo con markup: per ogni frase, legalità delle linee, mosse citate fuori dal markup e regola dei giudizi
 * (ogni radice del lessico richiede un `[[f:n]]` a un fatto VERO con la chiave giusta, `factKeys`). Il testo è prima normalizzato
 * (NFKC, senza caratteri invisibili) e rifiutato se ha lettere non latine. Una frase con un giudizio preceduto da una negazione
 * ("non vince", "nessuna minaccia") è rifiutata; una cifra fuori dal markup richiede un fatto vero nella stessa frase. Quantità di materiale ("due pedoni", "la donna", "un pezzo"):
 * servono un fatto `materiale` con `points` uguale al valore calcolato (pedone 1, cavallo/alfiere 3, torre 5, donna 9, "pezzo" 3, "qualità" 2,
 * per la quantità); quantità ambigue (paio, coppia, mezzo, plurale senza numero) o più pezzi nella frase: rifiutata. Voci con `lato`: due o più
 * colori nella frase = rifiutata; nessun colore = si usa chi ha appena mosso in P (solo con una mossa spiegata), altrimenti rifiutata.
 */
export function analyzeText(text: string, c: TextContext): TextAnalysis {
  const norm = normalizeText(text);
  if (hasForeignScript(norm)) return { sentences: [], errors: ['il testo ha lettere di un alfabeto non latino (omoglifi): non si può controllare'], count: 0, ok: false };
  const { tokens, errors } = parseMarkup(text.length > maxExplanationChars ? text : norm);
  const sentences: SentenceCheck[] = [];
  if (errors.length > 0) return { sentences, errors, count: 0, ok: false };
  for (const s of splitSentences(tokens)) {
    const errs: string[] = [];
    for (const l of s.lines) {
      const r = checkLine(l, c);
      if (r) errs.push(r);
    }
    const citati = s.facts.filter((n) => c.factOk[n - 1] === true && c.facts[n - 1] !== undefined).map((n) => c.facts[n - 1]!);
    // Il testo tra «» si toglie solo se è esattamente il nome di un fatto vero della frase.
    const testo = senzaNomi(s.text, c.data === undefined ? [] : nomiDeiFatti(citati, c.data));
    const loose = findLooseMove(testo);
    if (loose) errs.push(`mossa "${loose}" scritta fuori da [[l:...]]`);
    for (const n of s.facts) if (n < 1 || n > c.facts.length) errs.push(`[[f:${n}]] punta a un fatto che non esiste`);
    const confirming = s.facts.filter((n) => c.factOk[n - 1] === true && c.facts[n - 1] !== undefined);
    if (hasNumber(testo) && confirming.length === 0) errs.push('numero scritto nel testo senza un fatto vero nella frase');
    const subject: Color | undefined = c.move !== undefined ? sideToMove(c.pos) : undefined;
    const named = [...new Set(words(s.text).map((w) => COLOR_WORDS[w]).filter((x): x is Color => x !== undefined))];
    const reported = new Set<string>();
    const hits = judgmentHits(s.text, c.lexicon);
    const sw = words(testo);
    const metriche = citati.filter((f): f is Extract<Fact, { type: 'metrica' }> => f.type === 'metrica');
    const matEntries = hits.filter((h) => h.entry.confirm?.includes('materiale:+') === true && !isNegated(s.text, h.index)).map((h) => h.entry);
    // "in più" / "di più" = materiale a favore del soggetto; "in meno" / "di meno" con un nome di pezzo: rifiutata (nel dubbio).
    const moreLess = sw.some((w, i) => (w === 'in' || w === 'di') && (sw[i + 1] === 'piu' || sw[i + 1] === 'meno'));
    const hasPieceWord = sw.some((w) => Object.hasOwn(PIECE_WORDS, w));
    const lessHit = sw.some((w, i) => (w === 'in' || w === 'di') && sw[i + 1] === 'meno');
    if (lessHit && hasPieceWord) errs.push('"in meno" / "di meno" con un pezzo: riformulare la frase');
    const matHit = matEntries.length > 0 || (moreLess && hasPieceWord);
    // Nei pro e contro i «pedoni» sono l'unità della valutazione (fatto `metrica`), non materiale preso.
    const diMetrica = !matHit && metriche.length > 0;
    errs.push(...(diMetrica ? controllaFraseMetrica(testo, metriche) : controllaPrese(testo, citati, subject)), ...controllaAffermazioni(testo, citati), ...controllaFasce(testo, citati, metriche.map((f) => c.data?.tree?.(f.treeId)?.level)));
    const qty = diMetrica ? undefined : materialQuantity(testo, matHit);
    // Pronomi di parte ("l'avversario", "suo", "loro"...) in una frase con un lato e senza colore: il soggetto non è chi muove.
    const hasLato = hits.some((h) => h.entry.lato !== undefined && !isNegated(s.text, h.index));
    if (hasLato && named.length === 0 && sw.some((w) => /^(?:avversari|rival)/.test(w) || ['altro', 'altra', 'suo', 'sua', 'loro'].includes(w))) {
      errs.push('soggetto non chiaro (avversario, altro, suo, loro...) senza un colore: riformulare la frase');
    }
    if (qty !== undefined) {
      if ('error' in qty) errs.push(qty.error);
      else {
        const who = named.length === 1 ? named[0]! : named.length === 0 ? subject : undefined;
        const sfav = matEntries.length > 0 && matEntries.every((e) => e.lato === 'sfavorito');
        const want = who === undefined ? undefined : sfav ? (who === 'w' ? 'b' : 'w') : who;
        if (!confirming.some((n) => {
          const f = c.facts[n - 1]!;
          if (f.type !== 'materiale' || f.minimo === true || Math.abs(f.points) !== qty.points) return false;
          // I punti non bastano: +3 può essere tre pedoni. Il nome del pezzo vale solo se la linea del fatto, rigiocata, lo prova.
          // Con «l'equivalente di N pedoni» si parla di punti (formula neutra) e la composizione non serve.
          if (!qty.circa && !composizioneConferma(f, qty.word, qty.count)) return false;
          return !matHit || (want !== undefined && factFavored(f) === want);
        })) {
          errs.push(`quantità di materiale (${qty.points} punti) senza un fatto "materiale" con gli stessi punti e con i pezzi provati dalla linea${matHit ? ' e dal lato giusto' : ''}`);
        }
      }
    }
    for (const h of hits) {
      const j = h.entry;
      if (isNegated(s.text, h.index)) {
        if (!reported.has(`neg:${j.root}`)) errs.push(`giudizio "${j.root}…" dopo una negazione: riformulare la frase`);
        reported.add(`neg:${j.root}`);
        continue;
      }
      const confirmed = confirming.some((n) => {
        const f = c.facts[n - 1]!;
        if (j.confirm !== undefined && !factKeys(f).some((k) => j.confirm!.includes(k))) return false;
        if (j.lato !== undefined) {
          // Lato: un colore nominato; nessun colore = il soggetto implicito (chi ha appena mosso, solo se la spiegazione ha una mossa);
          // due o più colori, o nessun soggetto: la frase è rifiutata (non si capisce chi è il soggetto).
          const who = named.length === 1 ? named[0]! : named.length === 0 ? subject : undefined;
          if (who === undefined) return false;
          const want = j.lato === 'favorito' ? who : who === 'w' ? 'b' : 'w';
          if (factFavored(f) !== want) return false;
        }
        return true;
      });
      if (!confirmed && !reported.has(j.root)) errs.push(`giudizio "${j.root}…" senza un fatto vero che lo confermi`);
      reported.add(j.root);
    }
    sentences.push({ text: s.text, ok: errs.length === 0, errors: errs });
  }
  return { sentences, errors, count: sentences.length, ok: sentences.every((x) => x.ok) };
}
