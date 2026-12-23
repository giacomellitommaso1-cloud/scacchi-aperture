// Verifica di una spiegazione intera (SPEC 3.8, V6): formato, fatti veri, linee legali, giudizi confermati, lunghezze.
import { applicaUci, caricaPosizione, positionKey } from '../chess';
import { checkMarkup, validateFact } from '../model';
import type { Errors, Explanation, Fact } from '../model';
import { EXPLANATION_SENTENCES } from '../params';
import type { ProCon } from '../repertoire/proposals';
import { factPositions, verifyFact } from './facts';
import type { ExplainData } from './facts';
import { analyzeText, linePositions, parseMarkup } from './markup';
import type { TextAnalysis } from './markup';
import type { Lexicon } from './lexicon';

export interface VerifyIssue {
  path: string;
  reason: string;
}
export interface VerifyResult {
  ok: boolean;
  issues: VerifyIssue[];
  /** Per ogni fatto, `true` se verificato. */
  factOk: boolean[];
  /** Frasi trovate in `base` e `deep`. */
  sentences: { base: number; deep: number };
  /** Analisi frase per frase (per togliere le frasi non confermate nell'analisi dal vivo). */
  text: { base?: TextAnalysis; deep?: TextAnalysis };
}

/**
 * Verifica una spiegazione. Rifiutata se: un fatto è falso o mal formato; una mossa del markup è illegale; una mossa è scritta
 * fuori da `[[l:...]]`; una frase con una parola del lessico non cita un fatto vero (del tipo giusto); il numero di frasi esce
 * dai limiti dell'autore; il markup è rotto. La coerenza con il registro delle fonti (`src`) è di `validateExplanation`.
 */
export function verifyExplanation(x: Explanation, data: ExplainData, lexicon: Lexicon): VerifyResult {
  try {
    return verifyUnsafe(x, data, lexicon);
  } catch (err) {
    return reject('', `verifica impossibile: ${(err as Error).message}`);
  }
}

function reject(path: string, reason: string): VerifyResult {
  return { ok: false, issues: [{ path, reason }], factOk: [], sentences: { base: 0, deep: 0 }, text: {} };
}

function verifyUnsafe(x: Explanation, data: ExplainData, lexicon: Lexicon): VerifyResult {
  // Mai eccezioni: una spiegazione malformata è rifiutata con il motivo.
  if (typeof x !== 'object' || x === null) return reject('', 'la spiegazione non è un oggetto');
  if (!Array.isArray(x.facts)) return reject('facts', 'i fatti devono essere un elenco');
  if (!Object.hasOwn(EXPLANATION_SENTENCES, x.author)) return reject('author', `autore non valido: ${String(x.author)}`);
  if (typeof x.pos !== 'string') return reject('pos', 'la posizione deve essere un testo');
  if (typeof x.base !== 'string' || typeof x.deep !== 'string') return reject('base', 'base e deep devono essere testi');
  const issues: VerifyIssue[] = [];
  const bad = (path: string, reason: string): void => void issues.push({ path, reason });

  let posOk = true;
  try {
    caricaPosizione(`${x.pos} 0 1`);
  } catch {
    posOk = false;
    bad('pos', `posizione non valida: ${x.pos}`);
  }
  if (posOk && x.move !== undefined) {
    try {
      applicaUci(`${x.pos} 0 1`, x.move);
    } catch {
      bad('move', `la mossa spiegata ${x.move} è illegale in ${x.pos}`);
    }
  }

  // Posizioni della spiegazione: P, Q (dopo la mossa spiegata) e ogni posizione toccata dalle linee dichiarate in base e deep.
  const reach = new Set<string>();
  if (posOk) {
    reach.add(x.pos);
    if (x.move !== undefined) {
      try {
        reach.add(positionKey(applicaUci(`${x.pos} 0 1`, x.move)));
      } catch {
        /* già segnalato sopra */
      }
    }
    for (const k of ['base', 'deep'] as const) for (const q of linePositions(parseMarkup(x[k]).tokens, x.pos, x.move)) reach.add(q);
  }

  const factOk = x.facts.map((f: Fact, i) => {
    const fmt: Errors = validateFact(f, `facts[${i}]`);
    if (fmt.length > 0) {
      for (const e of fmt) bad(e.path, e.reason);
      return false;
    }
    const other = factPositions(f).find((k) => !reach.has(k));
    if (other !== undefined) {
      bad(`facts[${i}]`, `il fatto riguarda un'altra posizione (${other}), non P, Q né una linea dichiarata nel testo`);
      return false;
    }
    const r = verifyFact(f, data);
    if (!r.ok) bad(`facts[${i}]`, `fatto falso o non verificabile (${f.type}): ${r.reason}`);
    return r.ok;
  });

  const out: VerifyResult = { ok: false, issues, factOk, sentences: { base: 0, deep: 0 }, text: {} };
  const limits = EXPLANATION_SENTENCES[x.author];
  for (const k of ['base', 'deep'] as const) {
    const fmt: Errors = [];
    checkMarkup(x[k], x.facts.length, k, fmt);
    for (const e of fmt) bad(e.path, e.reason);
    if (fmt.length > 0) continue;
    const ctx = { pos: x.pos, facts: x.facts, factOk, lexicon, data, ...(x.move !== undefined ? { move: x.move } : {}) };
    const a = analyzeText(x[k], ctx);
    out.text[k] = a;
    out.sentences[k] = a.count;
    for (const e of a.errors) bad(k, e);
    a.sentences.forEach((s, i) => s.errors.forEach((r) => bad(`${k}[frase ${i + 1}]`, r)));
    const { min, max } = limits[k];
    if (a.count < min || a.count > max) bad(k, `${a.count} frasi: per ${x.author} servono da ${min} a ${max}`);
  }
  out.ok = issues.length === 0;
  return out;
}

/** I fatti `metrica` di un pro o contro (SPEC 3.6.4): le due metriche del confronto, nell'ordine di `evidence`. Da V1-016. */
export function factsFromProCon(pc: Pick<ProCon, 'evidence'>): Extract<Fact, { type: 'metrica' }>[] {
  const out: Extract<Fact, { type: 'metrica' }>[] = [];
  for (const ev of pc.evidence) {
    if (ev.kind !== 'metrica') continue;
    // `solidity` nell'evidenza è in cp, come in TreeMetrics.solidityCp: stesso valore, nessuna conversione.
    out.push({ type: 'metrica', treeId: ev.treeId, metric: ev.metric, value: ev.value });
  }
  return out;
}
