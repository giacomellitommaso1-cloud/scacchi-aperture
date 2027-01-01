// Modelli di frase automatici (V1-020, SPEC 3.8 "Spiegazioni automatiche" e 3.10.3).
// Funzioni pure: niente DOM, niente `node:`, niente rete. Regola n.1:
//  - una frase (un'"unità") compare solo se i suoi fatti ci sono; il testo è compilato solo dai fatti ricevuti;
//  - ogni mossa sta in `[[l:...]]`; ogni giudizio ha il suo `[[f:n]]` (lessico dei giudizi);
//  - il risultato passa SEMPRE da `verifyExplanation`: le frasi rifiutate si tolgono, e se non resta abbastanza è "analisi non disponibile".
// Le varianti equivalenti di una frase si scelgono con un hash deterministico di `pos + move` (più l'identificativo della frase).
import { applicaUci, caricaPosizione, positionKey, uciToSan } from '../chess';
import type { Color, Explanation, ExplanationType, Fact } from '../model';
import { COVERAGE_AT_MOVE, ERROR_MIN_ADVANTAGE_CP, EXPLANATION_SENTENCES, FORBIDDEN_TEXT_WORDS, MATERIAL_VALUES, SOUND_LOSS_CP, SYSTEM_INDEX_PLIES_MY_MOVES } from '../params';
import { differenzaConta } from '../repertoire/metrics';
import { sideToMove } from '../repertoire/score';
import { nomeQuantita, provaDelFatto } from './composizione';
import { pedoni } from './numeri';
import { PRIORITA_MINORE, clausoleRisposta, conArticolo, frasiEffetti } from './effetti-testi';
import type { ExplainData } from './facts';
import { PAROLE_FASCIA } from './fasce';
import type { Lexicon } from './lexicon';
import type { MaterialePerso } from './quiete';
import { FATTI_CONFUTAZIONE_DAL_VIVO, FATTI_DAL_VIVO, factFavored } from './facts';
import { countSentences } from './markup';
import { verifyExplanation } from './verify';

/** Versione dei modelli: sale quando cambia il testo di una frase o una condizione. */
export const TEMPLATE_VERSION = 16;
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
  /** Effetti della mossa spiegata (in P): il «perché» (V1-075). */
  effetti?: F<'effetto'>[];
  /** `mossa`: confronto tra la mossa spiegata e le prime scelte del motore (in P). */
  confronto?: F<'confronto'>;
  /** `mossa`: la risposta più giocata della fascia in Q (fatto `frequenza` con `top`). */
  rispostaFrequente?: F<'frequenza'>;
  /** `mossa`: la risposta del motore in Q. */
  risposta?: F<'migliore'>;
  /** Effetti della risposta del motore (in Q): che cosa fa, o che cosa concede l'errore. */
  effettiRisposta?: F<'effetto'>[];
  /** `errore-avversario`: la risposta migliore è una presa confermata dalla linea del motore (V1-077). */
  punizione?: Punizione;
  /** `puzzle`. */
  tema?: F<'tema'>;
  /** `puzzle`: la soluzione dell'archivio (UCI) dalla posizione mostrata; sia `materiale` sia `matto` devono avere `puzzleId`. */
  soluzione?: F<'soluzione'>;
  /** `pro` e `contro`: le due metriche (la mia e quella dell'altra proposta) e il nome dell'altra proposta. */
  metriche?: { mia: F<'metrica'>; altra: F<'metrica'>; etichettaAltra: string };
  /** `piano`: linea di esempio (UCI) da P. `puzzle`: soluzione (UCI) da P. */
  linea?: string[];
  /** `fuori-repertorio` e `confutazione`: la mossa del repertorio in P. */
  mossaRepertorio?: string;
  /** `confutazione`: il materiale che perdo davvero (`materialePerso`), per la frase «perdi». Non è un fatto del testo. */
  perso?: MaterialePerso;
  /** `confutazione`: la prima scelta dell'analisi nella posizione P (quando il distacco non si può misurare). */
  miglioreQui?: F<'migliore'>;
  /** `confutazione`: effetti della mossa giusta in P (quella del repertorio, altrimenti la prima scelta dell'analisi). */
  effettiGiusta?: F<'effetto'>[];
}

/**
 * La mossa con cui si punisce l'errore: la risposta migliore in Q è una presa e lungo la linea del motore chi prende resta avanti
 * rispetto a Q (lo controlla chi costruisce i fatti; ogni fatto è poi riverificato).
 */
export interface Punizione {
  /** Effetto `cattura` della risposta (in Q). */
  cattura: F<'effetto'>;
  /** Saldo lungo l'inizio della linea del motore da Q. */
  materiale: F<'materiale'>;
  /** Presente solo se il pezzo preso è indifeso in Q. */
  indifeso?: F<'statico'>;
  /** Presente solo se la mossa sbagliata era essa stessa una presa: allora non si dice che si «vince» il pezzo. */
  presaPrima?: F<'effetto'>;
  /** Il guadagno non si prova fino in fondo alla linea (o c'era già prima della mossa): non si dice «guadagna». */
  nonResta?: true;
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
  /** Fatto di poco peso: nella versione base solo se non c'è altro. */
  minore?: boolean;
  facts: Fact[];
  /** Varianti equivalenti; `{F0}`, `{F1}`... = riferimenti ai fatti di `facts`. */
  varianti: string[];
}

const MAX_BASE_UNITS = 3;
const MAX_FRASI_EFFETTI = 3;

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
const ammesso = (c: Ctx, t: Fact['type']): boolean => c.modo !== 'dal-vivo' || FATTI_DAL_VIVO.has(t) || (c.data.confutazione === true && FATTI_CONFUTAZIONE_DAL_VIVO.has(t));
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
  const prova = provaDelFatto(f, factFavored(f));
  const nome = nomeQuantita(prova);
  const n = Math.abs(f.points);
  const soluz = intro.includes('soluzione'); // per i puzzle solo la virgola, mai «soluzione L:»
  const varianti = f.minimo === true
    // Quantità incerta (restano prese alla fine della linea): si dice solo che il materiale si guadagna.
    ? [`${intro} ${l}, ${k} guadagna materiale {F0}.`, ...(soluz ? [] : [`${intro} ${l}: ${k} guadagna materiale {F0}.`])]
    : nome !== undefined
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
  const l = `[[l:P:${f.uci}]]`;
  const n = conArticolo('nel', p);
  const chi = `giocatori ${PAROLE_FASCIA[f.level]}`;
  const u: Unit = {
    id, ordine, facts: [f],
    varianti: f.top === true
      ? [`Nelle partite tra ${chi} è la mossa più giocata qui: ${l} compare ${n} delle partite {F0}.`, `${l} è la scelta più giocata tra ${chi} in questa posizione, ${n} delle partite {F0}.`]
      : [`Nelle partite tra ${chi} la mossa ${l} si gioca ${n} dei casi {F0}.`, `La mossa ${l} compare ${n} delle partite tra ${chi} {F0}.`, `Tra ${chi} ${l} si vede ${n} delle partite {F0}.`],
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
    case 'non-ripreso': {
      const sq = p['casa'];
      if (!isSq(sq)) return undefined;
      const x = pezzoSu(f.pos, sq);
      if (!x) return undefined;
      const art = `${x.art}${x.art === "l'" ? '' : ' '}${x.n}`;
      const preso = x.f ? 'presa' : 'preso';
      const perche = p['motivo'] === 'scacco' ? ', perché la presa darebbe scacco' : p['motivo'] === 'solo-re' ? `: a proteggerl${x.f ? 'a' : 'o'} c'è solo il re, che lì non può riprendere` : '';
      return [`Se ${art} in ${sq} viene ${preso}, non si può riprendere${perche} {F0}.`, `${cap(art)} in ${sq}, una volta ${preso}, non si può riprendere${perche} {F0}.`];
    }
    case 'indifeso': {
      const sq = p['casa'];
      if (!isSq(sq)) return undefined;
      const x = pezzoSu(f.pos, sq);
      if (!x) return undefined;
      const ind = x.f ? 'indifesa' : 'indifeso';
      const art = `${cap(x.art)}${x.art === "l'" ? '' : ' '}`;
      return [`${art}${x.n} in ${sq} è ${ind} {F0}.`, `In ${sq} ${art.toLowerCase()}${x.n} è ${ind} {F0}.`];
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

/** Le frasi del «perché»: la versione base prende le due più importanti. `base` = priorità della prima (assente: solo approfondita). */
function uEffetti(c: Ctx, fs: F<'effetto'>[] | undefined, ordine: number, base?: number): Unit[] {
  if (!fs || !ammesso(c, 'effetto')) return [];
  const miei = fs.filter((f) => f.pos === c.pos && f.uci === c.move);
  return frasiEffetti(miei).slice(0, MAX_FRASI_EFFETTI).map((e, i) => {
    const u: Unit = { id: e.id, ordine: ordine + i / 10, core: true, facts: e.fatti, varianti: e.varianti };
    if (e.priorita >= PRIORITA_MINORE) u.minore = true;
    if (base !== undefined && i < 2 && !e.soloApprofondita) u.base = base + i / 10;
    return u;
  });
}

/** Risposta migliore in Q con quello che fa: è ciò che l'errore concede. */
function uRispostaConEffetti(c: Ctx, f: F<'migliore'> | undefined, effetti: F<'effetto'>[] | undefined, ordine: number, base?: number): Unit | undefined {
  const u = uRispostaMigliore(c, f, ordine);
  if (!u || !f) return u;
  if (base !== undefined) u.base = base;
  const cose = ammesso(c, 'effetto') ? clausoleRisposta((effetti ?? []).filter((e) => e.pos === f.pos && e.uci === f.uci)) : [];
  if (cose.length === 0) return u;
  const testo = cose.map((x, i) => `${x.testo} {F${i + 1}}`).join(' e ');
  u.facts = [f, ...cose.map((x) => x.fatto)];
  u.varianti = [`La risposta migliore è [[l:Q:${f.uci}]] {F0}, che ${testo}.`, `L'avversario ha come mossa migliore [[l:Q:${f.uci}]] {F0}, che ${testo}.`];
  return u;
}

/** Risposta migliore in Q (errore dell'avversario, confutazione). */
function uRispostaMigliore(c: Ctx, f: F<'migliore'> | undefined, ordine: number): Unit | undefined {
  if (!f || !ammesso(c, 'migliore') || c.q === undefined || f.pos !== c.q) return undefined;
  return { id: 'risposta', ordine, core: true, facts: [f], varianti: [`La risposta migliore è [[l:Q:${f.uci}]] {F0}.`, `Per l'avversario la mossa migliore è [[l:Q:${f.uci}]] {F0}.`] };
}

// ---- unità per tipo ------------------------------------------------------------------------------

function unitaMossa(c: Ctx, x: FattiSpiegazione): Unit[] {
  // Base (al massimo 3): la valutazione c'è sempre, con le due cose più importanti del «perché»; nel testo il perché viene prima.
  const out: (Unit | undefined)[] = [];
  out.push(...uEffetti(c, x.effetti, 1, 3));
  const soggetto = c.move?.slice(2, 4);
  const giaDetto = (x.effetti ?? []).some((e) => e.pos === c.pos && e.uci === c.move);
  // Dopo «l'avversario può riprendere» la frase sul pezzo mosso senza difesa sarebbe un doppione o una contraddizione: si toglie.
  const siRiprende = (x.effetti ?? []).some((e) => e.kind === 'cattura' && e.params['riprende'] === 'si');
  const statici = x.statici?.filter((f) => !(siRiprende && f.params['casa'] === soggetto));
  out.push(...uStatici(c, statici, 3, 6).map((u) => {
    const f = u.facts[0];
    if (!giaDetto || f?.type !== 'statico' || f.kind !== 'indifeso' || f.params['casa'] !== soggetto) return u;
    const pz = pezzoSu(f.pos, String(f.params['casa']));
    const ind = pz?.f ? 'indifesa' : 'indifeso';
    // Il pezzo si nomina sempre: «lì» dopo una frase su un altro pezzo non si capisce a chi si riferisce.
    const chi = `${pz?.art ?? 'il'}${pz?.art === "l'" ? '' : ' '}${pz?.n ?? 'pezzo'}`;
    return { ...u, varianti: [`In ${soggetto} ${chi} è ${ind} {F0}.`, `${cap(chi)}, in ${soggetto}, è ${ind} {F0}.`] };
  }));
  if (x.minaccia && ammesso(c, 'minaccia') && c.q !== undefined && x.minaccia.pos === c.q) {
    const k = col(sideToMove(c.pos));
    out.push({
      id: 'minaccia', ordine: 4, base: 2.5, core: true, facts: [x.minaccia],
      varianti: x.minaccia.effect === 'matto' ? [`Con questa mossa ${k} minaccia di dare matto {F0}.`, `Questa mossa permette al ${NOME_COLORE[sideToMove(c.pos)]} di minacciare il matto {F0}.`]
        : [`Con questa mossa ${k} crea una minaccia sul materiale {F0}.`, `Questa mossa crea una minaccia sul materiale per ${k} {F0}.`],
    });
  }
  out.push(uMateriale(c, x.materiale, 'materiale', 4.5, 'Seguendo la linea', 2), uMatto(c, x.matto, 'matto', 4.6, 1));
  out.push(uNome(c, x, 5, 7));
  out.push(uValutazione(c, x.valutazione && x.valutazione.pos === c.q ? x.valutazione : undefined, 'valutazione', 6, 'Dopo questa mossa', 0));
  out.push(uPrincipio(c, x.effetti, 6.5));
  out.push(uMigliore(c, x, 7));
  out.push(uFrequenza(c, x.frequenza, 'frequenza', 8));
  out.push(...uRisposte(c, x, 9));
  const unita = out.filter((u): u is Unit => u !== undefined);
  // Un fatto di poco peso (una casa tolta a un pezzo, una colonna) entra nella versione base solo se non c'è di meglio.
  const diPeso = unita.some((u) => u.base !== undefined && u.core && u.id !== 'valutazione' && u.id !== 'nome' && !u.minore);
  if (diPeso) for (const u of unita) if (u.minore) delete u.base;
  return unita;
}

/** Effetti che dicono già qualcosa di concreto: con uno di questi il principio generale non aggiunge nulla. */
const CONCRETI: ReadonlySet<string> = new Set(['doppio-attacco', 'scacco', 'para-scacco', 'cattura', 'mette-in-salvo', 'difende', 'attacca', 'inchioda', 'sfida-centro', 'apre']);

/** Il principio dell'apertura che la mossa segue (solo nell'approfondita, e solo se la mossa non ha altro di concreto da dire). */
function uPrincipio(c: Ctx, fs: F<'effetto'>[] | undefined, ordine: number): Unit | undefined {
  if (!ammesso(c, 'effetto')) return undefined;
  const miei = (fs ?? []).filter((f) => f.pos === c.pos && f.uci === c.move);
  if (miei.some((f) => CONCRETI.has(f.kind))) return undefined;
  const trova = (k: string): F<'effetto'> | undefined => miei.find((f) => f.kind === k);
  const casi: [F<'effetto'> | undefined, string[]][] = [
    [trova('arrocco'), [
      "Mettere presto il re al riparo è uno dei principi dell'apertura {F0}.",
      "Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro {F0}.",
    ]],
    [trova('sviluppa'), [
      "Portare fuori cavalli e alfieri è uno dei principi dell'apertura {F0}.",
      "Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri {F0}.",
      "È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri {F0}.",
    ]],
    [trova('occupa-centro'), [
      "Lottare per il centro è uno dei principi dell'apertura {F0}.",
      "Tra i principi dell'apertura c'è quello di prendersi spazio al centro {F0}.",
    ]],
  ];
  const c0 = casi.find(([f]) => f !== undefined);
  return c0 ? { id: 'principio', ordine, facts: [c0[0]!], varianti: c0[1] } : undefined;
}

/** La prima scelta dell'analisi e, se c'è il confronto, quanto sono distanti la mossa spiegata e l'alternativa. */
function uMigliore(c: Ctx, x: FattiSpiegazione, ordine: number): Unit | undefined {
  const m = x.migliore;
  if (!m || !ammesso(c, 'migliore') || m.pos !== c.pos) return undefined;
  const prima = m.uci === c.move;
  const k = x.confronto;
  const unita = (facts: Fact[], varianti: string[]): Unit => ({ id: 'migliore', ordine, core: true, facts, varianti });
  if (k && ammesso(c, 'confronto') && k.pos === c.pos && k.a === m.uci && (prima ? k.secondo : k.b === c.move)) {
    const altra = `[[l:P:${prima ? k.b : k.a}]]`;
    const testi: Record<F<'confronto'>['distacco'], string[]> = prima
      ? {
        minimo: [`È la prima scelta dell'analisi, ma la seconda, ${altra}, è quasi allo stesso livello {F0}{F1}.`, `L'analisi la mette davanti alla mossa ${altra}, che però è quasi allo stesso livello {F0}{F1}.`],
        piccolo: [`È la prima scelta dell'analisi: la seconda, ${altra}, resta poco indietro {F0}{F1}.`, `L'analisi la preferisce alla mossa ${altra}, anche se la differenza tra le due è piccola {F0}{F1}.`],
        sensibile: [`È la prima scelta dell'analisi, e con la seconda, ${altra}, la differenza è sensibile {F0}{F1}.`, `L'analisi la preferisce alla mossa ${altra}, che resta più indietro {F0}{F1}.`],
      }
      : {
        minimo: [`L'analisi preferisce ${altra}, ma questa mossa è quasi allo stesso livello {F0}{F1}.`, `La prima scelta dell'analisi è ${altra}: giocare l'una o l'altra è quasi la stessa cosa {F0}{F1}.`],
        piccolo: [`L'analisi preferisce ${altra}, e questa mossa resta poco indietro {F0}{F1}.`, `La prima scelta dell'analisi è ${altra}, con una differenza piccola rispetto a questa {F0}{F1}.`],
        sensibile: [`L'analisi preferisce ${altra}, e la differenza con questa mossa è sensibile {F0}{F1}.`, `La prima scelta dell'analisi è ${altra}: questa mossa resta più indietro {F0}{F1}.`],
      };
    return unita([m, k], testi[k.distacco]);
  }
  const u = `[[l:P:${m.uci}]]`;
  return unita([m], prima
    ? ['È anche la mossa migliore in questa posizione {F0}.', "È la prima scelta dell'analisi in questa posizione {F0}.", "Tra le mosse possibili, l'analisi la mette al primo posto {F0}."]
    : [`In questa posizione l'analisi preferisce ${u} {F0}.`, `Qui l'analisi indica come prima scelta ${u} {F0}.`, `Al primo posto l'analisi mette ${u} {F0}.`]);
}

/** Che cosa aspettarsi dopo: la risposta più giocata della fascia e quella dell'analisi (con ciò che fa). */
function uRisposte(c: Ctx, x: FattiSpiegazione, ordine: number): Unit[] {
  if (c.q === undefined) return [];
  const chi = sideToMove(c.q) === 'w' ? 'del Bianco' : 'del Nero';
  const freq = x.rispostaFrequente;
  const analisi = x.risposta && ammesso(c, 'migliore') && x.risposta.pos === c.q ? x.risposta : undefined;
  const p = freq && ammesso(c, 'frequenza') && freq.pos === c.q && freq.top === true ? percentDaiDati(c, freq) : undefined;
  const out: Unit[] = [];
  if (freq && p !== undefined) {
    const q = `[[l:Q:${freq.uci}]]`;
    const n = conArticolo('nel', pct(p));
    const tra = `tra giocatori ${PAROLE_FASCIA[freq.level]}`;
    if (analisi?.uci === freq.uci) {
      out.push({ id: 'risposta-fascia', ordine, facts: [freq, analisi], varianti: [
        `La risposta più giocata ${chi} ${tra}, ${q}, compare ${n} delle partite ed è anche quella dell'analisi {F0}{F1}.`,
        `Aspettati ${q}: è la risposta più giocata ${chi} ${tra} (${n} delle partite) e l'analisi la sceglie anche lei {F0}{F1}.`,
      ] });
      return out;
    }
    out.push({ id: 'risposta-fascia', ordine, facts: [freq], varianti: [
      `La risposta più giocata ${chi} ${tra} è ${q}, che compare ${n} delle partite {F0}.`,
      `T${tra.slice(1)} la risposta più giocata ${chi} è ${q}: la trovi ${n} delle partite {F0}.`,
      `Aspettati soprattutto ${q}, la risposta più giocata ${chi} ${tra}: compare ${n} delle partite {F0}.`,
    ] });
  }
  if (analisi) {
    const q = `[[l:Q:${analisi.uci}]]`;
    const cosa = ammesso(c, 'effetto') ? clausoleRisposta((x.effettiRisposta ?? []).filter((e) => e.pos === analisi.pos && e.uci === analisi.uci))[0] : undefined;
    out.push(cosa
      ? { id: 'risposta-analisi', ordine: ordine + 0.5, facts: [analisi, cosa.fatto], varianti: [`Per l'analisi la risposta è ${q} {F0}, che ${cosa.testo} {F1}.`, `L'analisi risponde con ${q} {F0}, che ${cosa.testo} {F1}.`] }
      : { id: 'risposta-analisi', ordine: ordine + 0.5, facts: [analisi], varianti: [`Per l'analisi la risposta è ${q} {F0}.`, `L'analisi risponde con ${q} {F0}.`] });
  }
  return out;
}

/** «Il cavallo in d4 è indifeso: con Dxd4 il Bianco lo prende». Dice «vince» solo con il saldo del motore e senza prese prima. */
function uPunizione(c: Ctx, x: FattiSpiegazione): { unit: Unit; vince: boolean } | undefined {
  const p = x.punizione;
  const m = x.migliore;
  if (!p || !m || !ammesso(c, 'effetto') || !ammesso(c, 'materiale') || c.q === undefined) return undefined;
  if (m.pos !== c.q || p.cattura.pos !== c.q || p.cattura.uci !== m.uci || p.cattura.kind !== 'cattura' || p.materiale.base !== c.q) return undefined;
  const preso = PEZZO[p.cattura.params['preso'] ?? ''];
  const casa = p.cattura.params['casa'];
  if (!preso || !isSq(casa)) return undefined;
  const chi = col(sideToMove(c.q));
  const pz = `${preso.art}${preso.art === "l'" ? '' : ' '}${preso.n} in ${casa}`;
  const lo = preso.f ? 'la' : 'lo';
  const mossa = `[[l:Q:${m.uci}]]`;
  const uguale = p.cattura.params['conto'] === 'uguale';
  // Il guadagno si dice solo se vale quanto il pezzo preso e la linea lo prova (la frase nomina quel pezzo, e il verificatore
  // confronta le due cose), e se la mossa sbagliata non aveva preso niente.
  const guadagna = !uguale && p.presaPrima === undefined && p.nonResta !== true && p.materiale.side === sideToMove(c.q)
    && p.materiale.minimo !== true && p.materiale.points === MATERIAL_VALUES[p.cattura.params['preso'] as keyof typeof MATERIAL_VALUES]
    && nomeQuantita(provaDelFatto(p.materiale, factFavored(p.materiale))) !== undefined;
  const senzaRisposta = p.cattura.params['riprende'] === 'no';
  if (!p.indifeso && !guadagna && !senzaRisposta) return undefined;
  const facts: Fact[] = [m, p.cattura];
  const rif = ['{F0}', '{F1}'];
  if (p.indifeso) { facts.push(p.indifeso); rif.push(`{F${facts.length - 1}}`); }
  if (guadagna) { facts.push(p.materiale); rif.push(`{F${facts.length - 1}}`); }
  const r = rif.join('');
  const ind = preso.f ? 'indifesa' : 'indifeso';
  const coda = uguale ? ' e il materiale dei due colori torna uguale' : guadagna ? ' e guadagna materiale' : '';
  const verbo = uguale ? 'riprende' : 'prende';
  const varianti = p.indifeso
    ? [`${cap(pz)} è ${ind}: con ${mossa} ${chi} ${lo} ${verbo}${coda} ${r}.`, `${cap(pz)} è ${ind}, e con ${mossa} ${chi} ${lo} ${verbo}${coda} ${r}.`]
    : [`Con ${mossa} ${chi} prende ${pz}${senzaRisposta ? ' senza che si possa riprendere' : ''}${coda} ${r}.`];
  return { unit: { id: 'punizione', ordine: 1.5, base: 1.1, core: true, facts, varianti }, vince: guadagna };
}

function unitaErroreAvversario(c: Ctx, x: FattiSpiegazione): Unit[] {
  // Prima che cosa concede l'errore (materiale, matto, risposta con i suoi effetti), poi la valutazione.
  const out: (Unit | undefined)[] = [uPerdita(c, x.perdita, 1, 'avversario')];
  const pun = uPunizione(c, x);
  const presa = pun ? x.punizione!.cattura.params['casa'] : undefined;
  const lasciati = x.statici?.filter((f) => f.kind === 'indifeso' && f.params['casa'] !== presa);
  // Se la punizione dice già che cosa si vince, la linea lunga resta solo nell'approfondita; se è la stessa mossa, non si ripete.
  const stessa = pun?.vince === true && x.materiale !== undefined && x.punizione!.materiale.line.join(' ') === x.materiale.line.join(' ');
  const mat = stessa ? undefined : uMateriale(c, x.materiale, 'materiale', 2, 'Rispondendo con la linea', pun?.vince ? undefined : 2);
  const matto = uMatto(c, x.matto, 'matto', 2.5, 1.5);
  out.push(...uStatici(c, lasciati, 1.5, 2.5));
  out.push(pun?.unit, mat, matto);
  if (!pun) out.push(uRispostaConEffetti(c, x.migliore, x.effettiRisposta, 3, 3));
  out.push(uValutazione(c, x.valutazione && x.valutazione.pos === c.q ? x.valutazione : undefined, 'valutazione', 4, 'Dopo [[l:P:' + (c.move ?? '') + ']]', 1.2));
  out.push(uFrequenza(c, x.frequenza, 'frequenza', 5, 4));
  // Gli effetti «buoni» della mossa sbagliata («si mette al sicuro», «protegge») confonderebbero: qui non si dicono.
  return out.filter((u): u is Unit => u !== undefined);
}

/** Quanto resta indietro la mossa sbagliata rispetto alla prima scelta (SPEC 3.10, V1-076): a parole, mai in numeri. */
function uDistacco(c: Ctx, x: FattiSpiegazione, ordine: number, base?: number): Unit | undefined {
  const k = x.confronto;
  if (!k || !ammesso(c, 'confronto') || k.pos !== c.pos || k.b !== c.move) return undefined;
  const a = `[[l:P:${k.a}]]`;
  const chi = k.a === x.mossaRepertorio ? "la mossa del repertorio" : "la prima scelta dell'analisi";
  // «ed e5»: la mossa di un pedone della colonna e comincia con la stessa vocale.
  const e = k.a.startsWith('e') && uciToSan(`${c.pos} 0 1`, k.a).startsWith('e') ? 'ed' : 'e';
  const testi: Record<F<'confronto'>['distacco'], string[]> = {
    minimo: [`La tua mossa è quasi allo stesso livello di ${a}, ${chi} {F0}.`, `Tra la tua mossa ${e} ${a}, ${chi}, è quasi la stessa cosa {F0}.`],
    piccolo: [`La differenza tra la tua mossa ${e} ${a}, ${chi}, è piccola {F0}.`, `Rispetto a ${a}, ${chi}, la tua mossa resta di poco indietro {F0}.`],
    sensibile: [`La differenza tra la tua mossa ${e} ${a}, ${chi}, è sensibile {F0}.`, `Rispetto a ${a}, ${chi}, la tua mossa resta più indietro {F0}.`],
  };
  const u: Unit = { id: 'distacco', ordine, core: true, facts: [k], varianti: testi[k.distacco] };
  if (base !== undefined) u.base = base;
  return u;
}

/** Senza un distacco misurabile: quale mossa preferisce l'analisi salvata della posizione. */
function uPreferita(c: Ctx, x: FattiSpiegazione, ordine: number, base?: number): Unit | undefined {
  const m = x.miglioreQui;
  if (!m || !ammesso(c, 'migliore') || m.pos !== c.pos || m.uci === c.move) return undefined;
  const a = `[[l:P:${m.uci}]]`;
  const u: Unit = { id: 'preferita', ordine, core: true, facts: [m], varianti: [`In questa posizione l'analisi preferisce ${a} {F0}.`, `Qui l'analisi indica come prima scelta ${a} {F0}.`] };
  if (base !== undefined) u.base = base;
  return u;
}

/** Che cosa fa invece la mossa giusta: i suoi effetti sulla scacchiera. */
function uGiusta(c: Ctx, x: FattiSpiegazione, ordine: number, base?: number): Unit | undefined {
  if (!ammesso(c, 'effetto')) return undefined;
  const cose = clausoleRisposta((x.effettiGiusta ?? []).filter((e) => e.pos === c.pos && e.uci !== c.move));
  const uci = cose[0]?.fatto.uci;
  if (uci === undefined) return undefined;
  const m = `[[l:P:${uci}]]`;
  const testo = cose.map((e, i) => `${e.testo} {F${i}}`).join(' e ');
  const chi = uci === x.mossaRepertorio ? `la mossa del repertorio, ${m},` : m;
  const u: Unit = { id: 'giusta', ordine, core: true, facts: cose.map((e) => e.fatto), varianti: [`Invece ${chi} ${testo}.`] };
  if (base !== undefined) u.base = base;
  return u;
}

/**
 * La spiegazione di un mio errore (SPEC 3.10, V1-076): quanto perde, che cosa concede, che cosa fa invece la mossa giusta.
 * La versione base ha al massimo tre frasi in quest'ordine di precedenza.
 */
function unitaConfutazione(c: Ctx, x: FattiSpiegazione): Unit[] {
  const errore = x.perdita !== undefined && x.perdita.minCp > SOUND_LOSS_CP;
  const perdita = errore ? uPerdita(c, x.perdita, 1, 'tua') : undefined;
  const distacco = uDistacco(c, x, 1.2, errore ? 5 : 1);
  const pun = uPunizione(c, x);
  const matto = uMatto(c, x.matto, 'matto', 2.4, 1.5);
  // Se la punizione dice già che cosa si vince, la linea lunga resta nell'approfondita.
  const mat = uMateriale(c, x.materiale, 'materiale', 2.6, "Se l'avversario risponde con la linea", pun?.vince ? undefined : 1.6);
  const presa = pun ? x.punizione!.cattura.params['casa'] : undefined;
  const rinuncia = x.effetti?.filter((f) => f.kind === 'perde-arrocco');
  const out: (Unit | undefined)[] = [
    perdita, distacco, distacco ? undefined : uPreferita(c, x, 1.2, errore ? 5 : 1),
    pun ? { ...pun.unit, base: 1.4 } : uRispostaConEffetti(c, x.migliore, x.effettiRisposta, 2, 2),
    matto, mat,
    uGiusta(c, x, 3, 2.5),
    ...uEffetti(c, rinuncia, 1.5, 2.2),
    uValutazione(c, x.valutazione && x.valutazione.pos === c.q ? x.valutazione : undefined, 'valutazione', 4, 'Dopo [[l:P:' + (c.move ?? '') + ']]', 3),
    uFrequenza(c, x.frequenza, 'frequenza', 6),
    // La punizione dice già che il pezzo preso è attaccato e indifeso; «non si può riprendere» con il suo motivo resta.
    ...uStatici(c, x.statici?.filter((f) => !(pun && f.kind !== 'non-ripreso' && (f.params['casa'] === presa || f.params['a'] === presa))), 5),
  ];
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
    const tra = `tra giocatori ${PAROLE_FASCIA[f.level]}`;
    out.push({
      id: `freq${i}`, ordine: 4 + i / 10, ...(i === 0 ? { base: 3 } : {}), facts: [f],
      varianti: qui ? [`In questa posizione la mossa ${l} si gioca ${conArticolo('nel', p)} delle partite ${tra} {F0}.`, `Qui la mossa ${l} compare ${conArticolo('nel', p)} delle partite ${tra} {F0}.`]
        : [`Più avanti, in questa linea, la mossa ${l} si gioca ${conArticolo('nel', p)} delle partite ${tra} {F0}.`, `Poco dopo la mossa ${l} compare ${conArticolo('nel', p)} delle partite ${tra} {F0}.`],
    });
  });
  out.push(...uStatici(c, x.statici, 5));
  // «Alla fine di questa linea»: solo se la linea c'è e la valutazione è della sua posizione finale.
  const fine = percorso?.[percorso.length - 1];
  out.push(uValutazione(c, x.valutazioneFine && fine !== undefined && x.valutazioneFine.pos === fine ? x.valutazioneFine : undefined, 'valutazioneFine', 6, 'Alla fine di questa linea'));
  return out.filter((u): u is Unit => u !== undefined);
}

/** Il nome dell'altra proposta e, per la copertura con il Nero, la prima mossa del Bianco del gruppo. */
interface Confronto { a: number; b: number; altra: string; primaMossaBianco?: string | undefined; nero: boolean; fascia?: string | undefined }
interface TestiMetrica {
  /** Più alto è meglio per chi studia? */
  piu: boolean;
  pro: (x: Confronto) => string;
  contro: (x: Confronto) => string;
  /** Che cosa vuol dire il numero (solo nell'approfondita): niente cifre e niente giudizi. */
  significato: string;
}

/** Percentuale come la mostra la schermata (intera; sotto l'1% «meno dell'1%»), con l'articolo richiesto. */
function quota(q: number, prefisso: 'il' | 'del' | 'nel'): string {
  // «una frequenza inferiore all'1%», ma «meno dell'1% delle partite» e «in meno dell'1% delle linee».
  if (q > 0 && q < 0.01) return prefisso === 'del' ? "inferiore all'1%" : `${prefisso === 'nel' ? 'in ' : ''}meno ${conArticolo('del', '1')}`;
  return conArticolo(prefisso, String(Math.round(q * 100)));
}
/** Con il Nero la copertura conta tutte le partite, anche quelle in cui il Bianco comincia in un altro modo: va detto. */
const suTutte = (x: Confronto): string => (x.nero && x.primaMossaBianco !== undefined
  ? ` (si contano tutte le partite con il Nero, anche quelle in cui il Bianco non comincia con [[l:P:${x.primaMossaBianco}]])` : '');

/** SPEC_UNICA 3: una percentuale dice sempre di quali giocatori è. */
const diChi = (x: Confronto): string => (x.fascia === undefined ? '' : ` tra i giocatori ${x.fascia}`);

const METRICA: Record<string, TestiMetrica> = {
  solidity: {
    piu: true,
    pro: (x) => `Parti da una posizione più solida: dopo le mosse di partenza la valutazione del computer per te cambia di ${pedoni(x.a)} pedoni, contro ${pedoni(x.b)} con ${x.altra}`,
    contro: (x) => `Parti da una posizione meno solida: dopo le mosse di partenza la valutazione del computer per te cambia di ${pedoni(x.a)} pedoni, contro ${pedoni(x.b)} con ${x.altra}`,
    significato: 'La valutazione del computer dice quanto è buona per te la posizione: il confronto è con la posizione di inizio partita.',
  },
  popularity: {
    piu: true,
    pro: (x) => `Scelta più comune: i giocatori ${x.fascia} fanno queste mosse di partenza con una frequenza ${quota(x.a, 'del')}, contro una ${quota(x.b, 'del')} per ${x.altra}`,
    contro: (x) => `Scelta meno comune: i giocatori ${x.fascia} fanno queste mosse di partenza con una frequenza ${quota(x.a, 'del')}, contro una ${quota(x.b, 'del')} per ${x.altra}`,
    significato: "Questo numero guarda solo le mosse del tuo colore: quante volte vedrai la posizione dipende anche dall'avversario.",
  },
  theoryLoad: {
    piu: false,
    pro: (x) => `Meno da studiare: le posizioni da imparare sono ${Math.round(x.a)}, contro ${Math.round(x.b)} di ${x.altra}`,
    contro: (x) => `Più da studiare: le posizioni da imparare sono ${Math.round(x.a)}, contro ${Math.round(x.b)} di ${x.altra}`,
    significato: 'In ogni posizione da imparare devi ricordare la mossa preparata.',
  },
  coverage5: {
    piu: true,
    pro: (x) => `Più prevedibile: ${quota(x.a, 'il')} delle partite${diChi(x)} segue le tue linee fino alla tua 5ª mossa, contro ${quota(x.b, 'il')} di ${x.altra}${suTutte(x)}`,
    contro: (x) => `Meno prevedibile: solo ${quota(x.a, 'il')} delle partite${diChi(x)} segue le tue linee fino alla tua 5ª mossa, contro ${quota(x.b, 'il')} di ${x.altra}${suTutte(x)}`,
    significato: 'Finché la partita segue le tue linee, la mossa da giocare la conosci già.',
  },
  S: {
    piu: true,
    pro: (x) => `Schema più ripetitivo nelle linee preparate${diChi(x).replace('tra i', 'per i')}: le tue prime ${SYSTEM_INDEX_PLIES_MY_MOVES} mosse sono le stesse ${quota(x.a, 'nel')} delle linee, contro ${quota(x.b, 'il')} di ${x.altra}`,
    contro: (x) => `Cambi mosse più spesso nelle linee preparate${diChi(x).replace('tra i', 'per i')}: le tue prime ${SYSTEM_INDEX_PLIES_MY_MOVES} mosse sono le stesse solo ${quota(x.a, 'nel')} delle linee, contro ${quota(x.b, 'il')} di ${x.altra}`,
    significato: "Quando le prime mosse sono sempre le stesse, le giochi senza dover guardare che cosa fa l'avversario.",
  },
  T: {
    piu: true,
    pro: (x) => `Più occasioni da sfruttare${diChi(x)}: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità ${quota(x.a, 'del')}, contro una ${quota(x.b, 'del')} per ${x.altra}`,
    contro: (x) => `Meno occasioni da sfruttare${diChi(x)}: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità ${quota(x.a, 'del')}, contro una ${quota(x.b, 'del')} per ${x.altra}`,
    significato: "Sono le mosse dell'avversario per cui ti prepari una risposta perché gli costano qualcosa.",
  },
};

function unitaProContro(c: Ctx, x: FattiSpiegazione): Unit[] {
  const m = x.metriche;
  if (!m || m.mia.metric !== m.altra.metric || m.etichettaAltra.trim() === '') return [];
  const def = METRICA[m.mia.metric];
  if (!def) return [];
  // Stessa regola di `prosCons` (proposals.ts): una soglia per metrica.
  if (!differenzaConta(m.mia.metric, m.mia.value, m.altra.value)) return [];
  const migliore = def.piu ? m.mia.value > m.altra.value : m.mia.value < m.altra.value;
  if (c.tipo === 'pro' ? !migliore : migliore) return [];
  const albero = c.data.tree?.(m.mia.treeId);
  const fascia = albero?.level === undefined ? undefined : PAROLE_FASCIA[albero.level];
  // La popolarità è di una fascia: senza sapere quale, non si dice.
  if (m.mia.metric === 'popularity' && fascia === undefined) return [];
  const corpo = (c.tipo === 'pro' ? def.pro : def.contro)({
    a: m.mia.value, b: m.altra.value, altra: `«${m.etichettaAltra.trim()}»`, nero: albero?.color === 'b', primaMossaBianco: albero?.firstMove, fascia,
  });
  return [
    { id: 'metrica', ordine: 1, base: 1, core: true, facts: [m.mia, m.altra], varianti: [`${corpo} {F0}{F1}.`] },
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
