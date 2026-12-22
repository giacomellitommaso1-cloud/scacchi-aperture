// Modelli di frase automatici (V1-020, SPEC 3.8 "Spiegazioni automatiche" e 3.10.3).
// Funzioni pure: niente DOM, niente `node:`, niente rete. Regola n.1:
//  - una frase (un'"unità") compare solo se i suoi fatti ci sono; il testo è compilato solo dai fatti ricevuti;
//  - ogni mossa sta in `[[l:...]]`; ogni giudizio ha il suo `[[f:n]]` (lessico dei giudizi);
//  - il risultato passa SEMPRE da `verifyExplanation`: le frasi rifiutate si tolgono, e se non resta abbastanza è "analisi non disponibile".
// Le varianti equivalenti di una frase si scelgono con un hash deterministico di `pos + move` (più l'identificativo della frase).
import { applicaUci, caricaPosizione, positionKey } from '../chess';
import type { Color, Explanation, ExplanationType, Fact } from '../model';
import { COVERAGE_AT_MOVE, ERROR_MIN_ADVANTAGE_CP, EXPLANATION_SENTENCES, FORBIDDEN_TEXT_WORDS, PROS_CONS_MIN_SHARE_DIFF, SOUND_LOSS_CP, SYSTEM_INDEX_PLIES_MY_MOVES } from '../params';
import { scalePoints } from '../repertoire/metrics';
import { atLeast } from '../repertoire/num';
import { sideToMove } from '../repertoire/score';
import { composizioneMateriale, nomeQuantita, pezziProvati } from './composizione';
import type { ExplainData } from './facts';
import type { Lexicon } from './lexicon';
import { factFavored } from './facts';
import { countSentences } from './markup';
import { verifyExplanation } from './verify';

/** Versione dei modelli: sale quando cambia il testo di una frase o una condizione. */
export const TEMPLATE_VERSION = 6;
/** Il solo messaggio quando i fatti non bastano. Mai un testo di riempimento. */
export const ANALISI_NON_DISPONIBILE = 'Analisi non disponibile';

type F<T extends Fact['type']> = Extract<Fact, { type: T }>;

/** Fatti già costruiti dal chiamante (pipeline, validatore, analisi dal vivo). Ogni fatto è poi RIVERIFICATO con i dati del contesto. */
export interface FattiSpiegazione {
  /** `mossa`, `errore-avversario`, `confutazione`, `fuori-repertorio`: valutazione di Q (dopo la mossa). `piano`: della posizione P. */
  valutazione?: F<'valutazione'>;
  /** `piano`: valutazione alla fine della linea. */
  valutazioneFine?: F<'valutazione'>;
  /** Prima linea dell'analisi: in P (la mossa migliore qui) o in Q (la risposta migliore). */
  migliore?: F<'migliore'>;
  perdita?: F<'perdita'>;
  materiale?: F<'materiale'>;
  matto?: F<'matto'>;
  minaccia?: F<'minaccia'>;
  /** Frequenza della mossa spiegata in P (tipi con mossa). */
  frequenza?: F<'frequenza'>;
  /** `piano`: frequenze delle mosse della linea (la posizione del fatto è P o una posizione della linea). */
  frequenze?: F<'frequenza'>[];
  /** Fatto `nome` e testo del nome (dall'indice delle aperture, preso dal chiamante). */
  nome?: F<'nome'>;
  nomeTesto?: string;
  statici?: F<'statico'>[];
  /** `puzzle`. */
  tema?: F<'tema'>;
  /** `puzzle`: la soluzione dell'archivio (UCI) dalla posizione mostrata; sia `materiale` sia `matto` devono avere `puzzleId`. */
  soluzione?: F<'soluzione'>;
  /** `pro` e `contro`: le due metriche (la mia e quella dell'altra proposta) e il nome dell'altra proposta. */
  metriche?: { mia: F<'metrica'>; altra: F<'metrica'>; etichettaAltra: string };
  /** `piano`: linea di esempio (UCI) da P. `puzzle`: soluzione (UCI) da P. */
  linea?: string[];
  /** `fuori-repertorio`: la mossa del repertorio in P. */
  mossaRepertorio?: string;
}

export interface ContestoSpiegazione {
  /** P: posizione (chiave) prima della mossa spiegata; per piani e pro/contro, la posizione di riferimento. */
  pos: string;
  /** Mossa spiegata (UCI). Obbligatoria per `mossa`, `errore-avversario`, `confutazione`, `puzzle`, `fuori-repertorio`. */
  move?: string;
  /** Dati per la verifica dei fatti (gli stessi del validatore). */
  data: ExplainData;
  lexicon: Lexicon;
  /** Identificativi delle fonti dei dati collegati (SPEC 3.8, `Explanation.src`): almeno uno. */
  src: string[];
  /** `dal-vivo`: solo fatti `materiale`, `matto`, `valutazione` e `statico` (SPEC 3.10.3). Predefinito: `salvata`. */
  modo?: 'salvata' | 'dal-vivo';
  /** SOLO PER LE PROVE: forza l'indice della variante (modulo il numero di varianti di ogni frase), per provarle tutte con la verifica. */
  varianteForzata?: number;
}

export type RisultatoSpiegazione =
  | {
    ok: true; spiegazione: Explanation;
    /** Frasi rifiutate dalla verifica (o dai loro fatti) e tolte. */
    frasiRifiutate: number;
    /** Frasi non usate perché fuori dal tetto di frasi del tipo (o con un modello non a frase singola). */
    frasiEscluse: number;
  }
  | { ok: false; testo: typeof ANALISI_NON_DISPONIBILE; motivo: string };

// ---- hash e varianti -----------------------------------------------------------------------------

/** FNV-1a a 32 bit: deterministico, uguale in Node e nel browser. */
export function hashDeterministico(testo: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < testo.length; i++) {
    h ^= testo.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** Indice della variante: hash di `pos + move` (più l'identificativo della frase, così le frasi dello stesso testo non variano tutte insieme). */
export function indiceVariante(pos: string, move: string | undefined, idFrase: string, quante: number): number {
  // FNV-1a ha il bit basso poco mescolato: si aggiunge un passaggio finale (come murmur3) prima del resto.
  let h = hashDeterministico(`${pos}|${move ?? ''}|${idFrase}`);
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b) >>> 0;
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35) >>> 0;
  h ^= h >>> 16;
  return (h >>> 0) % quante;
}

// ---- unità (una frase) ---------------------------------------------------------------------------

interface Unit {
  id: string;
  /** Ordine nel testo. */
  ordine: number;
  /** Priorità per la versione base (1 = prima); assente = solo approfondita. */
  base?: number;
  /** Frase che dà senso alla spiegazione (un giudizio, un'idea): serve almeno una. */
  core?: boolean;
  facts: Fact[];
  /** Varianti equivalenti; `{F0}`, `{F1}`... = riferimenti ai fatti di `facts`. */
  varianti: string[];
}

const MAX_BASE_UNITS = 3;
const LIVE_FACTS: ReadonlySet<Fact['type']> = new Set(['materiale', 'matto', 'valutazione', 'statico']);

const NOME_COLORE: Record<Color, string> = { w: 'Bianco', b: 'Nero' };
const col = (c: Color): string => `il ${NOME_COLORE[c]}`;
const LATO_COLORE: Record<string, Color> = { bianco: 'w', nero: 'b' };
const PEZZO: Record<string, { n: string; art: string; f: boolean }> = {
  p: { n: 'pedone', art: 'il', f: false }, n: { n: 'cavallo', art: 'il', f: false }, b: { n: 'alfiere', art: "l'", f: false },
  r: { n: 'torre', art: 'la', f: true }, q: { n: 'donna', art: 'la', f: true }, k: { n: 're', art: 'il', f: false },
};
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const isSq = (s: unknown): s is string => typeof s === 'string' && /^[a-h][1-8]$/.test(s);

/** Percentuale col numero come nel fatto, con la virgola (al massimo un decimale). */
function pct(x: number): string {
  return `${Math.round(x * 10) / 10}`.replace('.', ',');
}
/**
 * Percentuale da stampare: ricalcolata dai dati (mosse della fascia / partite della fascia) e accettata solo se il fatto
 * è entro 0,05 punti (più stretta della tolleranza di 0,5 del verificatore): il numero mostrato è quello dei dati.
 */
function percentDaiDati(c: Ctx, f: F<'frequenza'>): number | undefined {
  const ls = c.data.position(f.pos)?.stats?.[f.level];
  const mv = ls?.moves.find((m) => m.uci === f.uci);
  if (!ls || !mv || !(ls.games > 0)) return undefined;
  const p = (mv.games / ls.games) * 100;
  return Math.abs(p - f.percent) <= 0.05 ? p : undefined;
}
/** Numero "in lettere" per le mosse (matto in N). */
const MOSSE: Record<number, string> = { 1: 'una mossa', 2: 'due mosse', 3: 'tre mosse', 4: 'quattro mosse', 5: 'cinque mosse', 6: 'sei mosse', 7: 'sette mosse', 8: 'otto mosse', 9: 'nove mosse', 10: 'dieci mosse' };

/** Temi con un nome italiano pronto (vocabolario, non contenuto scacchistico). */
export const THEME_IT: Record<string, string> = {
  fork: 'la forchetta', pin: "l'inchiodatura", skewer: "l'infilata", discoveredAttack: "l'attacco di scoperta",
  hangingPiece: 'un pezzo lasciato senza difesa', trappedPiece: 'un pezzo intrappolato',
};

/** Pezzo che sta sulla casa `sq` in `key`, se c'è. */
function pezzoSu(key: string, sq: string): { n: string; art: string; f: boolean } | undefined {
  try {
    const p = caricaPosizione(`${key} 0 1`).get(sq as never);
    return p ? PEZZO[p.type] : undefined;
  } catch {
    return undefined;
  }
}

interface Ctx {
  tipo: ExplanationType;
  pos: string;
  move?: string;
  /** Q: posizione dopo la mossa spiegata. */
  q?: string;
  modo: 'salvata' | 'dal-vivo';
  data: ExplainData;
}
const ammesso = (c: Ctx, t: Fact['type']): boolean => c.modo !== 'dal-vivo' || LIVE_FACTS.has(t);
/** `P`, `Q` o `undefined` per la base di una linea in una posizione nota. */
function marcatore(c: Ctx, key: string): 'P' | 'Q' | undefined {
  return key === c.pos ? 'P' : c.q !== undefined && key === c.q ? 'Q' : undefined;
}
const linea = (base: string, mosse: readonly string[]): string => `[[l:${base}:${mosse.join(' ')}]]`;

// ---- frasi comuni --------------------------------------------------------------------------------

function uValutazione(c: Ctx, f: F<'valutazione'> | undefined, id: string, ordine: number, quando: string, base?: number): Unit | undefined {
  if (!f || !ammesso(c, 'valutazione')) return undefined;
  const k = col(f.side);
  let v: string[];
  switch (f.scale) {
    case 'equilibrio':
      v = [`${quando} la posizione è in equilibrio {F0}.`, `${quando} le due parti sono in equilibrio {F0}.`];
      break;
    case 'leggero-vantaggio':
      v = [`${quando} ${k} ha un leggero vantaggio {F0}.`, `${quando} il vantaggio è del ${NOME_COLORE[f.side]}, ma è leggero {F0}.`];
      break;
    case 'vantaggio-chiaro':
      v = [`${quando} ${k} ha un vantaggio chiaro {F0}.`, `${quando} il vantaggio del ${NOME_COLORE[f.side]} è chiaro {F0}.`];
      break;
    case 'vantaggio-decisivo':
      v = [`${quando} ${k} ha un vantaggio decisivo {F0}.`, `${quando} il vantaggio del ${NOME_COLORE[f.side]} è decisivo {F0}.`];
      break;
  }
  const u: Unit = { id, ordine, core: true, facts: [f], varianti: v };
  if (base !== undefined) u.base = base;
  return u;
}

function uMateriale(c: Ctx, f: F<'materiale'> | undefined, id: string, ordine: number, intro: string, base?: number): Unit | undefined {
  if (!f || !ammesso(c, 'materiale') || f.points === 0) return undefined;
  const mk = marcatore(c, f.base);
  if (!mk || f.line.length === 0) return undefined;
  const l = linea(mk, f.line);
  const k = col(f.side);
  const verbo = f.points > 0 ? 'vince' : 'perde';
  // I nomi dei pezzi solo se la linea, rigiocata, li prova (composizione.ts); altrimenti una formula neutra in punti-pedone.
  const prova = pezziProvati(composizioneMateriale(f.base, f.line), factFavored(f));
  const nome = nomeQuantita(prova);
  const n = Math.abs(f.points);
  const soluz = intro.includes('soluzione'); // per i puzzle solo la virgola, mai «soluzione L:»
  const varianti = nome !== undefined
    ? [`${intro} ${l}, ${k} ${verbo} ${nome} {F0}.`, ...(soluz ? [] : [`${intro} ${l}: ${k} ${verbo} ${nome} {F0}.`])]
    : (() => {
      const v = f.points > 0 ? 'guadagna' : 'perde';
      const q = `l'equivalente di ${n} ${n === 1 ? 'pedone' : 'pedoni'}`;
      return [`${intro} ${l}, ${k} ${v} materiale, ${q} {F0}.`, ...(soluz ? [] : [`${intro} ${l}: ${k} ${v} materiale, ${q} {F0}.`])];
    })();
  const u: Unit = { id, ordine, core: true, facts: [f], varianti };
  if (base !== undefined) u.base = base;
  return u;
}

function uMatto(c: Ctx, f: F<'matto'> | undefined, id: string, ordine: number, base?: number): Unit | undefined {
  if (!f || !ammesso(c, 'matto') || marcatore(c, f.base) === undefined) return undefined;
  const n = MOSSE[f.inN] ?? `${f.inN} mosse`;
  const k = col(f.side);
  const u: Unit = { id, ordine, core: true, facts: [f], varianti: [`${cap(k)} può dare matto in ${n} {F0}.`, `${cap(k)} ha il matto in ${n} {F0}.`] };
  if (base !== undefined) u.base = base;
  return u;
}

function uFrequenza(c: Ctx, f: F<'frequenza'> | undefined, id: string, ordine: number, base?: number): Unit | undefined {
  if (!f || !ammesso(c, 'frequenza') || f.pos !== c.pos || f.uci !== c.move) return undefined;
  const calcolata = percentDaiDati(c, f);
  if (calcolata === undefined) return undefined;
  const p = pct(calcolata);
  const u: Unit = {
    id, ordine, facts: [f],
    varianti: [`Nelle partite di questa fascia la mossa [[l:P:${f.uci}]] si gioca nel ${p}% dei casi {F0}.`, `La mossa [[l:P:${f.uci}]] compare nel ${p}% delle partite di questa fascia {F0}.`],
  };
  if (base !== undefined) u.base = base;
  return u;
}

/** Una frase per ogni fatto statico ammesso: attacca, indifeso, centro, sviluppo, arrocco. */
function uStatici(c: Ctx, fs: F<'statico'>[] | undefined, ordine: number, baseDelPrimo?: number): Unit[] {
  const out: Unit[] = [];
  if (!fs || !ammesso(c, 'statico')) return out;
  for (const f of fs) {
    const v = testoStatico(f);
    if (!v) continue;
    const u: Unit = { id: `statico${out.length}`, ordine: ordine + out.length / 10, core: true, facts: [f], varianti: v };
    if (out.length === 0 && baseDelPrimo !== undefined) u.base = baseDelPrimo;
    out.push(u);
    if (out.length >= 3) break;
  }
  return out;
}

function testoStatico(f: F<'statico'>): string[] | undefined {
  const p = f.params;
  const lato = typeof p['lato'] === 'string' ? LATO_COLORE[p['lato']] : undefined;
  switch (f.kind) {
    case 'attacca': {
      const da = p['da'], a = p['a'];
      if (!isSq(da) || !isSq(a)) return undefined;
      const x = pezzoSu(f.pos, da), y = pezzoSu(f.pos, a);
      if (!x || !y) return undefined;
      return [`${cap(x.art)}${x.art === "l'" ? '' : ' '}${x.n} in ${da} attacca ${y.art}${y.art === "l'" ? '' : ' '}${y.n} in ${a} {F0}.`,
        `${cap(x.art)}${x.art === "l'" ? '' : ' '}${x.n} in ${da} sta attaccando ${y.art}${y.art === "l'" ? '' : ' '}${y.n} in ${a} {F0}.`];
    }
    case 'indifeso': {
      const sq = p['casa'];
      if (!isSq(sq)) return undefined;
      const x = pezzoSu(f.pos, sq);
      if (!x) return undefined;
      const ind = x.f ? 'indifesa' : 'indifeso';
      const art = `${cap(x.art)}${x.art === "l'" ? '' : ' '}`;
      return [`${art}${x.n} in ${sq} è ${ind} {F0}.`, `${art}${x.n} in ${sq} resta ${ind} {F0}.`];
    }
    case 'centro': {
      const sq = p['casa'];
      if (!lato || !isSq(sq)) return undefined;
      return [`${cap(col(lato))} ha un pedone in ${sq}, una casa del centro {F0}.`];
    }
    case 'sviluppo': {
      const n = p['sviluppati'];
      if (!lato || typeof n !== 'number') return undefined;
      return n === 0 ? [`${cap(col(lato))} non ha ancora sviluppato cavalli e alfieri {F0}.`]
        : [`${cap(col(lato))} ha già sviluppato almeno un cavallo o un alfiere {F0}.`];
    }
    case 'arrocco': {
      if (!lato) return undefined;
      switch (p['stato']) {
        case 'ha-arroccato': return [`${cap(col(lato))} ha arroccato {F0}.`];
        case 'diritto-corto': return [`${cap(col(lato))} ha ancora il diritto di arroccare dalla parte del re {F0}.`];
        case 'diritto-lungo': return [`${cap(col(lato))} ha ancora il diritto di arroccare dalla parte della donna {F0}.`];
        case 'casa-iniziale': return [`Il re del ${NOME_COLORE[lato]} è ancora sulla casa iniziale {F0}.`];
        default: return undefined;
      }
    }
  }
}

/** Il nome è testo libero: lo si usa solo se è il nome dell'apertura (dai dati, se il contesto li dà) e non ha mosse, numeri o parole vietate. */
function nomePulito(t: string): boolean {
  const x = t.trim();
  if (x === '' || x.length > 120 || /\d/.test(x) || /[\[\]{}]/.test(x)) return false;
  if (FORBIDDEN_TEXT_WORDS.some((w) => x.toLowerCase().includes(w))) return false;
  if (/(?:^|[^\p{L}])(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x?[a-h][1-8]|O-O)(?![\p{L}])/u.test(x)) return false; // mosse (SAN)
  return true;
}
const norm = (t: string): string => t.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');

function uNome(c: Ctx, fatti: FattiSpiegazione, ordine: number, base?: number): Unit | undefined {
  const f = fatti.nome;
  if (!f || !ammesso(c, 'nome')) return undefined;
  let t = fatti.nomeTesto;
  const op = c.data.opening?.(f.openingId);
  if (op) {
    // Il nome si ricava dai dati; un testo del chiamante vale solo se è lo stesso nome (italiano o originale).
    const nomi = [op.name, ...(op.nameIt ? [op.nameIt] : [])];
    if (t !== undefined && !nomi.some((n) => norm(n) === norm(t!))) return undefined;
    t = op.nameIt ?? op.name;
  }
  if (!t || !nomePulito(t)) return undefined;
  t = t.trim();
  const v = f.pos === c.q ? [`Con questa mossa si arriva alla posizione chiamata «${t}» {F0}.`, `Questa mossa porta alla posizione chiamata «${t}» {F0}.`]
    : f.pos === c.pos ? [`Questa posizione si chiama «${t}» {F0}.`, `Siamo nella posizione chiamata «${t}» {F0}.`] : undefined;
  if (!v) return undefined;
  const u: Unit = { id: 'nome', ordine, facts: [f], varianti: v };
  if (base !== undefined) u.base = base;
  return u;
}

function uPerdita(c: Ctx, f: F<'perdita'> | undefined, ordine: number, soggetto: 'tua' | 'avversario'): Unit | undefined {
  if (!f || !ammesso(c, 'perdita') || f.pos !== c.pos || f.uci !== c.move) return undefined;
  const errore = f.minCp > SOUND_LOSS_CP;
  const v = soggetto === 'tua'
    ? errore ? ['La tua mossa [[l:P:{U}]] è un errore {F0}.', 'Giocare [[l:P:{U}]] è un errore {F0}.'] : ['Con [[l:P:{U}]] la tua posizione peggiora {F0}.', 'Dopo [[l:P:{U}]] la tua posizione peggiora {F0}.']
    : errore ? ['La mossa [[l:P:{U}]] è un errore {F0}.', 'Giocare [[l:P:{U}]] è un errore {F0}.'] : ['Con [[l:P:{U}]] la posizione dell\'avversario peggiora {F0}.', 'Dopo [[l:P:{U}]] la posizione dell\'avversario peggiora {F0}.'];
  return { id: 'perdita', ordine, base: 1, core: true, facts: [f], varianti: v.map((s) => s.replaceAll('{U}', f.uci)) };
}

/** Risposta migliore in Q (errore dell'avversario, confutazione). */
function uRispostaMigliore(c: Ctx, f: F<'migliore'> | undefined, ordine: number): Unit | undefined {
  if (!f || !ammesso(c, 'migliore') || c.q === undefined || f.pos !== c.q) return undefined;
  return { id: 'risposta', ordine, core: true, facts: [f], varianti: [`La risposta migliore è [[l:Q:${f.uci}]] {F0}.`, `Per l'avversario la mossa migliore è [[l:Q:${f.uci}]] {F0}.`] };
}

// ---- unità per tipo ------------------------------------------------------------------------------

function unitaMossa(c: Ctx, x: FattiSpiegazione): Unit[] {
  const out: (Unit | undefined)[] = [uNome(c, x, 1, 6)];
  out.push(...uStatici(c, x.statici, 2, 5));
  if (x.minaccia && ammesso(c, 'minaccia') && c.q !== undefined && x.minaccia.pos === c.q) {
    const k = col(sideToMove(c.pos));
    out.push({
      id: 'minaccia', ordine: 3, base: 3, core: true, facts: [x.minaccia],
      varianti: x.minaccia.effect === 'matto' ? [`Con questa mossa ${k} minaccia di dare matto {F0}.`, `Questa mossa permette al ${NOME_COLORE[sideToMove(c.pos)]} di minacciare il matto {F0}.`]
        : [`Con questa mossa ${k} crea una minaccia sul materiale {F0}.`, `Questa mossa crea una minaccia sul materiale per ${k} {F0}.`],
    });
  }
  out.push(uMateriale(c, x.materiale, 'materiale', 4, 'Seguendo la linea', 2), uMatto(c, x.matto, 'matto', 5, 1));
  out.push(uValutazione(c, x.valutazione && x.valutazione.pos === c.q ? x.valutazione : undefined, 'valutazione', 6, 'Dopo questa mossa', 4));
  if (x.migliore && ammesso(c, 'migliore') && x.migliore.pos === c.pos) {
    const m = x.migliore.uci;
    out.push({
      id: 'migliore', ordine: 7, core: true, facts: [x.migliore],
      varianti: m === c.move ? ['È anche la mossa migliore in questa posizione {F0}.', "L'analisi la indica come la mossa migliore {F0}."] : [`In questa posizione l'analisi preferisce [[l:P:${m}]] {F0}.`, `Qui l'analisi indica come prima scelta [[l:P:${m}]] {F0}.`],
    });
  }
  out.push(uFrequenza(c, x.frequenza, 'frequenza', 8));
  return out.filter((u): u is Unit => u !== undefined);
}

function unitaErroreAvversario(c: Ctx, x: FattiSpiegazione): Unit[] {
  const out: (Unit | undefined)[] = [uPerdita(c, x.perdita, 1, 'avversario')];
  out.push(uFrequenza(c, x.frequenza, 'frequenza', 2, 3));
  out.push(uRispostaMigliore(c, x.migliore, 3));
  out.push(uMateriale(c, x.materiale, 'materiale', 4, 'Rispondendo con la linea', 2), uMatto(c, x.matto, 'matto', 5, 2));
  out.push(uValutazione(c, x.valutazione && x.valutazione.pos === c.q ? x.valutazione : undefined, 'valutazione', 6, 'Dopo [[l:P:' + (c.move ?? '') + ']]', 4));
  out.push(...uStatici(c, x.statici, 7));
  return out.filter((u): u is Unit => u !== undefined);
}

function unitaConfutazione(c: Ctx, x: FattiSpiegazione): Unit[] {
  const out: (Unit | undefined)[] = [uPerdita(c, x.perdita, 1, 'tua')];
  out.push(uMateriale(c, x.materiale, 'materiale', 2, "Se l'avversario risponde con la linea", 2), uMatto(c, x.matto, 'matto', 3, 2));
  out.push(uValutazione(c, x.valutazione && x.valutazione.pos === c.q ? x.valutazione : undefined, 'valutazione', 4, 'Dopo [[l:P:' + (c.move ?? '') + ']]', 3));
  out.push(uRispostaMigliore(c, x.migliore, 5));
  out.push(uFrequenza(c, x.frequenza, 'frequenza', 6));
  out.push(...uStatici(c, x.statici, 7));
  return out.filter((u): u is Unit => u !== undefined);
}

/** Chiavi delle posizioni dopo ogni mossa della linea (da P); `undefined` se la linea è vuota o ha una mossa illegale. */
function posizioniLinea(pos: string, mosse: readonly string[] | undefined): string[] | undefined {
  if (!mosse || mosse.length === 0) return undefined;
  try {
    let fen = `${pos} 0 1`;
    return mosse.map((m) => positionKey((fen = applicaUci(fen, m))));
  } catch {
    return undefined;
  }
}

function unitaPiano(c: Ctx, x: FattiSpiegazione): Unit[] {
  const out: (Unit | undefined)[] = [uNome(c, x, 1, 5)];
  const percorso = posizioniLinea(c.pos, x.linea);
  if (x.linea && percorso) {
    out.push({ id: 'linea', ordine: 2, base: 2, facts: [], varianti: [`Una linea possibile da questa posizione è ${linea('P', x.linea)}.`, `Da qui si può continuare con ${linea('P', x.linea)}.`] });
  }
  out.push(uValutazione(c, x.valutazione && x.valutazione.pos === c.pos ? x.valutazione : undefined, 'valutazione', 3, 'Qui', 1));
  (x.frequenze ?? []).forEach((f, i) => {
    if (!ammesso(c, 'frequenza')) return;
    const qui = f.pos === c.pos;
    // «Più avanti»: solo se la posizione del fatto sta sulla linea di esempio E la mossa del fatto è la mossa successiva della linea.
    if (!qui && !(percorso?.some((k, j) => k === f.pos && x.linea?.[j + 1] === f.uci))) return;
    const calcolata = percentDaiDati(c, f);
    if (calcolata === undefined) return;
    const l = `[[l:${qui ? 'P' : f.pos}:${f.uci}]]`;
    const p = pct(calcolata);
    out.push({
      id: `freq${i}`, ordine: 4 + i / 10, ...(i === 0 ? { base: 3 } : {}), facts: [f],
      varianti: qui ? [`In questa posizione la mossa ${l} si gioca nel ${p}% delle partite {F0}.`, `Qui la mossa ${l} compare nel ${p}% delle partite {F0}.`]
        : [`Più avanti, in questa linea, la mossa ${l} si gioca nel ${p}% delle partite {F0}.`, `Poco dopo la mossa ${l} compare nel ${p}% delle partite {F0}.`],
    });
  });
  out.push(...uStatici(c, x.statici, 5));
  // «Alla fine di questa linea»: solo se la linea c'è e la valutazione è della sua posizione finale.
  const fine = percorso?.[percorso.length - 1];
  out.push(uValutazione(c, x.valutazioneFine && fine !== undefined && x.valutazioneFine.pos === fine ? x.valutazioneFine : undefined, 'valutazioneFine', 6, 'Alla fine di questa linea'));
  return out.filter((u): u is Unit => u !== undefined);
}

const METRICA: Record<string, { piu: boolean; frase: (a: string, b: string, o: string) => string; significato: string; fmt: (v: number) => string }> = {
  solidity: {
    piu: true, fmt: (v) => `${v > 0 ? '+' : ''}${Math.round(v)}`,
    frase: (a, b, o) => `Dalla posizione iniziale alla posizione chiave la valutazione per il tuo colore cambia di ${a} punti, rispetto a ${b} di ${o}`,
    significato: 'La solidità dice di quanto cambia la valutazione per il tuo colore dalla posizione iniziale alla posizione chiave; la scala del motore conta cento punti per un pedone.',
  },
  popularity: {
    piu: true, fmt: (v) => pct(v * 100),
    frase: (a, b, o) => `Le mosse di partenza sono giocate dal ${a}% delle partite della fascia, rispetto al ${b}% di ${o}`,
    significato: 'La popolarità dice quante partite della fascia seguono le tue mosse di partenza.',
  },
  theoryLoad: {
    piu: false, fmt: (v) => String(Math.round(v)),
    frase: (a, b, o) => `Devi imparare ${a} posizioni, rispetto a ${b} di ${o}`,
    significato: 'Il carico di teoria è il numero di posizioni da imparare.',
  },
  coverage5: {
    piu: true, fmt: (v) => pct(v * 100),
    frase: (a, b, o) => `Dopo ${COVERAGE_AT_MOVE} tue mosse il repertorio copre il ${a}% delle partite della fascia, rispetto al ${b}% di ${o}`,
    significato: 'La copertura dice quante partite della fascia sono già comprese dopo le prime mosse.',
  },
  S: {
    piu: true, fmt: (v) => pct(v * 100),
    frase: (a, b, o) => `Le prime ${SYSTEM_INDEX_PLIES_MY_MOVES} mosse sono le stesse nel ${a}% delle linee, rispetto al ${b}% di ${o}`,
    significato: 'Questo indice dice quanto le prime mosse sono sempre le stesse.',
  },
  T: {
    piu: true, fmt: (v) => pct(v * 100),
    frase: (a, b, o) => `La probabilità che l'avversario giochi una mossa che costa almeno ${ERROR_MIN_ADVANTAGE_CP} punti è del ${a}%, rispetto al ${b}% di ${o}`,
    significato: "Più il valore è alto, più spesso nelle partite di questa fascia l'avversario gioca mosse che gli costano; la scala del motore conta cento punti per un pedone.",
  },
};

function unitaProContro(c: Ctx, x: FattiSpiegazione): Unit[] {
  const m = x.metriche;
  if (!m || m.mia.metric !== m.altra.metric || m.etichettaAltra.trim() === '') return [];
  const def = METRICA[m.mia.metric];
  if (!def) return [];
  // Stessa regola di `prosCons` (proposals.ts): per le metriche con scala contano i punti 1-5 (pari: niente), per le altre una differenza di almeno PROS_CONS_MIN_SHARE_DIFF.
  let migliore: boolean, peggiore: boolean;
  if (m.mia.metric === 'solidity' || m.mia.metric === 'popularity' || m.mia.metric === 'theoryLoad') {
    const pm = scalePoints(m.mia.metric, m.mia.value), po = scalePoints(m.mia.metric, m.altra.value);
    if (pm === undefined || po === undefined || pm === po) return [];
    migliore = pm > po;
    peggiore = pm < po;
  } else {
    const diff = m.mia.value - m.altra.value;
    if (!atLeast(Math.abs(diff), PROS_CONS_MIN_SHARE_DIFF)) return [];
    migliore = def.piu ? diff > 0 : diff < 0;
    peggiore = !migliore;
  }
  if (c.tipo === 'pro' && !migliore) return [];
  if (c.tipo === 'contro' && !peggiore) return [];
  // Il nome dell'altra proposta sta a metà frase: minuscolo se non è un nome proprio (nessun'altra maiuscola nel nome).
  const et = m.etichettaAltra.trim();
  const etichetta = /\p{Lu}/u.test(et.slice(1)) ? et : `${et.charAt(0).toLowerCase()}${et.slice(1)}`;
  const corpo = def.frase(def.fmt(m.mia.value), def.fmt(m.altra.value), etichetta);
  // Nessun giudizio nell'introduzione («punto a favore/sfavore» non è nel lessico, quindi il verificatore non lo confermerebbe): chi sia pro e chi contro lo decide `prosCons`, qui compaiono solo i numeri.
  const intro = ['Confronto con un\'altra proposta: ', 'Un numero da confrontare: '];
  return [
    { id: 'metrica', ordine: 1, base: 1, core: true, facts: [m.mia, m.altra], varianti: intro.map((i) => `${i}${corpo.charAt(0).toLowerCase()}${corpo.slice(1)} {F0}{F1}.`) },
    { id: 'significato', ordine: 2, facts: [], varianti: [def.significato] },
  ];
}

function unitaPuzzle(c: Ctx, x: FattiSpiegazione): Unit[] {
  const out: (Unit | undefined)[] = [];
  const sol = x.soluzione && ammesso(c, 'soluzione') ? x.soluzione : undefined;
  // La linea si scrive solo se è la soluzione dell'archivio (fatto `soluzione`) e comincia dalla mossa spiegata.
  const linea0 = sol && sol.line.length > 0 && sol.line[0] === c.move ? sol : undefined;
  if (linea0) {
    const l = linea('P', linea0.line);
    out.push({ id: 'soluzione', ordine: 1, base: 1, core: true, facts: [linea0], varianti: [`La soluzione è ${l} {F0}.`, `La soluzione del puzzle è ${l} {F0}.`] });
    // Quante mosse deve trovare chi risolve: ricavato dalla lunghezza della soluzione verificata (le mosse a posto dispari sono sue).
    const n = Math.ceil(linea0.line.length / 2);
    const k = col(sideToMove(c.pos));
    out.push({ id: 'lunghezza', ordine: 2, facts: [linea0], varianti: [`${cap(k)} deve trovare ${MOSSE[n] ?? `${n} mosse`} {F0}.`, `Per risolverlo ${k} gioca ${MOSSE[n] ?? `${n} mosse`} {F0}.`] });
  }
  const t = x.tema && ammesso(c, 'tema') ? THEME_IT[x.tema.theme] : undefined;
  if (x.tema && t) {
    out.push({ id: 'tema', ordine: 3, base: 3, core: true, facts: [x.tema], varianti: [`Il tema di questo puzzle è ${t} {F0}.`, `Il puzzle ha come tema ${t} {F0}.`] });
  }
  // Materiale e matto solo se verificati sulla soluzione dell'archivio (`puzzleId`): mai sulla linea del motore.
  if (linea0) {
    const m = x.matto && x.matto.puzzleId !== undefined ? x.matto : undefined;
    if (m && m.inN === 1) out.push(uMatto(c, m, 'matto', 4, 2));
    else if (m && marcatore(c, m.base) === 'P' && ammesso(c, 'matto')) {
      const n = MOSSE[m.inN] ?? `${m.inN} mosse`;
      out.push({ id: 'matto', ordine: 4, base: 2, core: true, facts: [m], varianti: [`Seguendo la soluzione ${linea('P', linea0.line)}, ${col(m.side)} dà matto in ${n} {F0}.`] });
    }
    const mat = x.materiale && x.materiale.puzzleId !== undefined ? x.materiale : undefined;
    out.push(uMateriale(c, mat, 'materiale', 5, 'Seguendo la soluzione'));
  }
  out.push(...uStatici(c, x.statici, 6));
  return out.filter((u): u is Unit => u !== undefined);
}

function unitaFuoriRepertorio(c: Ctx, x: FattiSpiegazione): Unit[] {
  const rep = x.mossaRepertorio;
  if (!rep || rep === c.move) return [];
  const out: (Unit | undefined)[] = [{
    id: 'repertorio', ordine: 1, base: 1, facts: [],
    varianti: [`Questa mossa non è nel tuo repertorio: qui nel repertorio c'è [[l:P:${rep}]].`, `Hai giocato [[l:P:${c.move ?? ''}]], ma nel tuo repertorio c'è [[l:P:${rep}]].`],
  }];
  out.push(uValutazione(c, x.valutazione && x.valutazione.pos === c.q ? x.valutazione : undefined, 'valutazione', 2, 'Dopo [[l:P:' + (c.move ?? '') + ']]', 2));
  out.push(uFrequenza(c, x.frequenza, 'frequenza', 3, 3));
  if (x.migliore && ammesso(c, 'migliore') && x.migliore.pos === c.pos) {
    const m = x.migliore.uci;
    out.push({
      id: 'migliore', ordine: 4, facts: [x.migliore],
      varianti: m === rep ? [`La mossa del repertorio [[l:P:${rep}]] è anche la migliore {F0}.`] : m === c.move ? [`La mossa che hai giocato [[l:P:${m}]] è la migliore in questa posizione {F0}.`] : [`In questa posizione l'analisi preferisce [[l:P:${m}]] {F0}.`],
    });
  }
  out.push(uMateriale(c, x.materiale, 'materiale', 5, 'Seguendo la linea'), uMatto(c, x.matto, 'matto', 6));
  out.push(...uStatici(c, x.statici, 7));
  return out.filter((u): u is Unit => u !== undefined);
}

// ---- costruzione e verifica ----------------------------------------------------------------------

const TIPI_CON_MOSSA: ReadonlySet<ExplanationType> = new Set(['mossa', 'errore-avversario', 'confutazione', 'puzzle', 'fuori-repertorio']);

interface Costruita {
  x: Explanation;
  /** Unità di ogni frase di `base` e di `deep` (una frase per unità). */
  baseUnits: Unit[];
  deepUnits: Unit[];
  /** Per ogni fatto, le unità che lo usano. */
  factUnits: string[][];
}

function costruisci(tipo: ExplanationType, units: Unit[], ctx: ContestoSpiegazione): Costruita | undefined {
  const ordinate = [...units].sort((a, b) => a.ordine - b.ordine);
  const baseSel = ordinate.filter((u) => u.base !== undefined).sort((a, b) => a.base! - b.base!).slice(0, MAX_BASE_UNITS);
  const baseSet = new Set(baseSel.map((u) => u.id));
  const altre = ordinate.filter((u) => !baseSet.has(u.id));
  const deepSet = new Set([...baseSel, ...altre].slice(0, EXPLANATION_SENTENCES.auto.deep.max).map((u) => u.id));
  const baseUnits = ordinate.filter((u) => baseSet.has(u.id));
  const deepUnits = ordinate.filter((u) => deepSet.has(u.id));
  if (baseUnits.length < EXPLANATION_SENTENCES.auto.base.min || deepUnits.length < EXPLANATION_SENTENCES.auto.deep.min) return undefined;
  if (!deepUnits.some((u) => u.core)) return undefined;

  const facts: Fact[] = [];
  const chiavi: string[] = [];
  const factUnits: string[][] = [];
  const num = (f: Fact, id: string): number => {
    const k = JSON.stringify(f);
    let i = chiavi.indexOf(k);
    if (i < 0) {
      chiavi.push(k);
      facts.push(f);
      factUnits.push([]);
      i = facts.length - 1;
    }
    if (!factUnits[i]!.includes(id)) factUnits[i]!.push(id);
    return i + 1;
  };
  const testo = (u: Unit): string | undefined => {
    const i = ctx.varianteForzata !== undefined ? ((ctx.varianteForzata % u.varianti.length) + u.varianti.length) % u.varianti.length
      : indiceVariante(ctx.pos, ctx.move, `${tipo}:${u.id}`, u.varianti.length);
    const v = u.varianti[i]!;
    const t = v.replace(/\{F(\d)\}/g, (_m, d: string) => `[[f:${num(u.facts[Number(d)]!, u.id)}]]`);
    return countSentences(t) === 1 ? t : undefined; // una frase per unità: altrimenti è un errore del modello e si salta
  };
  // La numerazione segue l'ordine della versione approfondita (che contiene anche la base).
  const deepTesti = new Map<string, string>();
  for (const u of deepUnits) {
    const t = testo(u);
    if (t !== undefined) deepTesti.set(u.id, t);
  }
  const deepOk = deepUnits.filter((u) => deepTesti.has(u.id));
  const baseOk = baseUnits.filter((u) => deepTesti.has(u.id));
  if (baseOk.length < EXPLANATION_SENTENCES.auto.base.min || deepOk.length < EXPLANATION_SENTENCES.auto.deep.min) return undefined;
  const x: Explanation = {
    pos: ctx.pos, type: tipo, author: 'auto',
    base: baseOk.map((u) => deepTesti.get(u.id)!).join(' '),
    deep: deepOk.map((u) => deepTesti.get(u.id)!).join(' '),
    facts, src: [...ctx.src], template: `${tipo}@${TEMPLATE_VERSION}`,
  };
  if (ctx.move !== undefined) x.move = ctx.move;
  return { x, baseUnits: baseOk, deepUnits: deepOk, factUnits };
}

function nonDisponibile(motivo: string): RisultatoSpiegazione {
  return { ok: false, testo: ANALISI_NON_DISPONIBILE, motivo };
}

/**
 * Genera la spiegazione automatica di un tipo dai fatti ricevuti. Restituisce `{ ok: true, spiegazione }` solo se la spiegazione
 * passa `verifyExplanation` con i dati del contesto; altrimenti `{ ok: false, testo: 'Analisi non disponibile' }`.
 * Le frasi rifiutate dalla verifica si tolgono (`frasiRifiutate`; `frasiEscluse` sono quelle oltre il tetto del tipo); se ne restano troppo poche, nessun testo.
 */
export function generaSpiegazione(tipo: ExplanationType, fatti: FattiSpiegazione, ctx: ContestoSpiegazione): RisultatoSpiegazione {
  try {
    return genera(tipo, fatti, ctx);
  } catch (err) {
    return nonDisponibile(`errore nel modello: ${(err as Error).message}`);
  }
}

function genera(tipo: ExplanationType, fatti: FattiSpiegazione, ctx: ContestoSpiegazione): RisultatoSpiegazione {
  if (ctx.src.length === 0) return nonDisponibile('nessuna fonte dei dati indicata');
  const c: Ctx = { tipo, pos: ctx.pos, modo: ctx.modo ?? 'salvata', data: ctx.data };
  if (ctx.move !== undefined) c.move = ctx.move;
  if (TIPI_CON_MOSSA.has(tipo)) {
    if (ctx.move === undefined) return nonDisponibile(`il tipo ${tipo} richiede la mossa spiegata`);
    try {
      c.q = positionKey(applicaUci(`${ctx.pos} 0 1`, ctx.move));
    } catch {
      return nonDisponibile(`la mossa ${ctx.move} non è legale nella posizione`);
    }
  } else if (ctx.move !== undefined) return nonDisponibile(`il tipo ${tipo} non ha una mossa spiegata`);
  if ((tipo === 'pro' || tipo === 'contro' || tipo === 'piano') && c.modo === 'dal-vivo') return nonDisponibile(`il tipo ${tipo} non esiste dal vivo`);

  let units: Unit[];
  switch (tipo) {
    case 'mossa': units = unitaMossa(c, fatti); break;
    case 'errore-avversario': units = unitaErroreAvversario(c, fatti); break;
    case 'confutazione': units = unitaConfutazione(c, fatti); break;
    case 'piano': units = unitaPiano(c, fatti); break;
    case 'pro':
    case 'contro': units = unitaProContro(c, fatti); break;
    case 'puzzle': units = unitaPuzzle(c, fatti); break;
    case 'fuori-repertorio': units = unitaFuoriRepertorio(c, fatti); break;
  }
  const iniziali = units.length;
  if (iniziali === 0) return nonDisponibile('mancano i fatti necessari');

  let corrente = units;
  let ultimo = 'mancano i fatti necessari';
  const rifiutate = new Set<string>();
  for (let giro = 0; giro < 6; giro++) {
    const b = costruisci(tipo, corrente, ctx);
    if (!b) return nonDisponibile(`fatti insufficienti dopo aver tolto le frasi non confermate (${ultimo})`);
    const r = verifyExplanation(b.x, ctx.data, ctx.lexicon);
    if (r.ok) {
      const usate = new Set([...b.deepUnits, ...b.baseUnits].map((u) => u.id)).size;
      return { ok: true, spiegazione: b.x, frasiRifiutate: rifiutate.size, frasiEscluse: iniziali - rifiutate.size - usate };
    }
    ultimo = r.issues.map((i) => `${i.path}: ${i.reason}`).slice(0, 3).join(' | ');
    const da = new Set<string>();
    for (const i of r.issues) {
      const m = /^(base|deep)\[frase (\d+)\]$/.exec(i.path);
      const f = /^facts\[(\d+)\]$/.exec(i.path);
      if (m) {
        const u = (m[1] === 'base' ? b.baseUnits : b.deepUnits)[Number(m[2]) - 1];
        if (u) da.add(u.id);
      } else if (f) for (const id of b.factUnits[Number(f[1])] ?? []) da.add(id);
    }
    if (da.size === 0) return nonDisponibile(`verifica non superata: ${ultimo}`);
    for (const id of da) rifiutate.add(id);
    corrente = corrente.filter((u) => !da.has(u.id));
  }
  return nonDisponibile(`verifica non superata: ${ultimo}`);
}
