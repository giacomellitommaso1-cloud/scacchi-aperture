// Lessico dei giudizi compilato (SPEC 3.8, "Regola dei giudizi"). Il file è `data/manual/lessico-giudizi.json`.
import { validateLexiconFile } from '../model';
import type { LexiconEntry, LexiconFile, SourceCtx } from '../model';

export interface Lexicon {
  entries: readonly LexiconEntry[];
}

/**
 * Testo normalizzato PRIMA di ogni controllo (lessico e mosse): NFKC (lettere a larghezza piena, figurine di forma compatibile,
 * legature), senza i caratteri invisibili `\p{Cf}` (spazi di larghezza zero, controlli bidi, trattino morbido) e con i trattini
 * tipografici ridotti a "-". Evita che "vin\u200Bce" o "О-О" (cirillico) passino sotto i controlli.
 */
export function normalizeText(s: string): string {
  return s.normalize('NFKC').replace(/\p{Cf}/gu, '').replace(/[\u2010-\u2015\u2212]/g, '-');
}

/** Vero se il testo ha lettere di alfabeti non latini (omoglifi cirillici o greci): il testo si rifiuta. */
export function hasForeignScript(s: string): boolean {
  return /(?!\p{Script=Latin})\p{L}/u.test(normalizeText(s));
}

/** Minuscolo e senza accenti: "Perdè" e "perde" sono la stessa parola. */
export function normalizeWord(s: string): string {
  return s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/** Parole del testo (lettere e cifre) con minuscole e accenti: serve a distinguere "né" da "ne". */
export function rawWords(text: string): string[] {
  return normalizeText(text).toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

/** Parole del testo (lettere e cifre), normalizzate. */
export function words(text: string): string[] {
  return rawWords(text).map(normalizeWord);
}

/** Lessico dal contenuto del file; un file non valido lancia un errore (mai un lessico a metà). */
export function loadLexicon(json: unknown, ctx: SourceCtx): Lexicon {
  const errs = validateLexiconFile(json, ctx);
  if (errs.length > 0) throw new Error(`lessico dei giudizi non valido: ${errs.map((e) => `${e.path}: ${e.reason}`).join('; ')}`);
  return { entries: (json as LexiconFile).roots.map((r) => ({ ...r, root: normalizeWord(r.root) })) };
}

export interface JudgmentHit {
  entry: LexiconEntry;
  /** Posizione della parola nel testo (indice in `words`). */
  index: number;
}

/** Ogni parola di giudizio del testo, nell'ordine del lessico. Una parola che COMINCIA con la radice (o è uguale, con `exact`). */
export function judgmentHits(text: string, lex: Lexicon): JudgmentHit[] {
  const ws = words(text);
  const out: JudgmentHit[] = [];
  for (const entry of lex.entries) {
    ws.forEach((w, index) => {
      if (entry.exact ? w === entry.root : w.startsWith(entry.root)) out.push({ entry, index });
    });
  }
  return out;
}

/** Voci del lessico che compaiono nel testo. Ordine del lessico, senza doppioni. */
export function findJudgments(text: string, lex: Lexicon): LexiconEntry[] {
  return [...new Set(judgmentHits(text, lex).map((h) => h.entry))];
}

const NEGATIONS = /^(?:non|nessun\p{L}*|né|nemmeno|neppure|neanche|senza|mai|niente|nulla)$/u;
const NEGATION_WINDOW = 4;

/** Vero se una negazione (non, nessun*, né, senza, mai, ...) sta nelle 4 parole prima O dopo la parola di giudizio. "ne" senza accento (pronome) non conta. */
export function isNegated(text: string, index: number): boolean {
  const raw = rawWords(text);
  for (let i = Math.max(0, index - NEGATION_WINDOW); i < index; i++) {
    const w = raw[i]!;
    if (NEGATIONS.test(w)) return true; // il pronome "ne" (senza accento) non nega
  }
  for (let i = index + 1; i <= Math.min(raw.length - 1, index + NEGATION_WINDOW); i++) {
    if (NEGATIONS.test(raw[i]!)) return true; // "il vantaggio decisivo non c'è"
  }
  return false;
}
