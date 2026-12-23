// Verifica dei fatti (SPEC 3.8, tabella dei tipi): ogni fatto si ricalcola dai dati collegati.
// Regola n.1: un dato mancante, troppo poco profondo o non determinabile NON conferma nulla (il fatto è rifiutato).
// Funzioni pure: niente DOM, niente `node:`.
import {
  analizzaStoria, applicaUci, attacchiDifese, caricaPosizione, centro, donnaPresto, materiale, pezziIndifesi,
  positionKey, sicurezzaRe, stessoPezzo, sviluppo, torriCollegate, uciToSan,
} from '../chess';
import type { Lato } from '../chess';
import { difesaDi } from './difesa';
import { saldoQuiete } from './quiete';
import { effettiDellaMossa } from './effetti';
import type { Color, Distacco, Evaluation, Fact, Opening, PositionRecord, Principle, Puzzle, RepertoireTree } from '../model';
import { LIVE_ENGINE, MIN_EVAL_DEPTH, MIN_TOLERANCE_CP, GAP_MINIMAL_CP, MIN_GAMES_POSITION, SOUND_LOSS_CP, TACTIC_GAIN, TRAP_LOSS_CP, WORD_SCALE_CP } from '../params';
import { lineScore, otherColor, povScore, sideToMove, usableEval } from '../repertoire/score';

/** Dati a cui i fatti sono collegati. Il chiamante li prende dai file (pipeline, validatore) o dall'analisi dal vivo. */
export interface ExplainData {
  position(key: string): PositionRecord | undefined;
  tree?(id: string): RepertoireTree | undefined;
  opening?(id: string): Opening | undefined;
  puzzle?(id: string): Puzzle | undefined;
  principle?(id: string): Principle | undefined;
  /** Nome italiano di una famiglia di aperture dal glossario (per i nomi delle varianti senza voce propria). */
  /** Nome italiano di un'apertura dal nome inglese (per riconoscere i nomi citati nei pro e contro). */
  nameIt?(name: string): string | undefined;
  /** Mosse UCI dalla posizione iniziale che portano a `key` (serve ai controlli con la storia: ha arroccato, stesso pezzo, donna presto). */
  history?(key: string): readonly string[] | undefined;
  /** Profondità minima delle valutazioni: può solo ALZARE il minimo di SPEC (MIN_EVAL_DEPTH = 18), mai abbassarlo. */
  minDepth?: number;
  /**
   * Analisi calcolata ora nel browser (SPEC 3.10.2-3): il minimo scende a `LIVE_ENGINE.minDepth` e valgono solo i fatti di
   * `FATTI_DAL_VIVO`. Solo per la confutazione dal vivo: mai nella pipeline, nel validatore o per i dati salvati.
   */
  dalVivo?: boolean;
  /** Con `dalVivo`: è la confutazione di un mio errore, che ammette anche `FATTI_CONFUTAZIONE_DAL_VIVO`. */
  confutazione?: boolean;
}

/** I soli fatti ammessi nella spiegazione dal vivo (SPEC 3.10.3). */
export const FATTI_DAL_VIVO: ReadonlySet<Fact['type']> = new Set(['materiale', 'matto', 'valutazione', 'statico', 'effetto']);
/**
 * In più, solo per la confutazione dal vivo (V1-076, `ExplainData.confutazione`): la risposta migliore e, dentro la sola analisi
 * salvata della posizione, il confronto con la mia mossa.
 */
export const FATTI_CONFUTAZIONE_DAL_VIVO: ReadonlySet<Fact['type']> = new Set(['migliore', 'confronto', 'perdita']);

/**
 * Dal vivo un confronto tra mosse (`confronto`, `perdita`) vale solo dentro UNA analisi (SPEC 3.10.3): la mossa deve avere la sua
 * linea nella stessa valutazione della posizione, mai in quella di un'altra posizione (V1-076).
 */
function fuoriDallaStessaAnalisi(f: Fact, data: ExplainData): boolean {
  if (f.type !== 'confronto' && f.type !== 'perdita') return false;
  const uci = f.type === 'confronto' ? f.b : f.uci;
  return !evalOf(data, f.pos)?.pvs.some((x) => x.moves[0] === uci);
}

export type FactCheck = { ok: true } | { ok: false; reason: string };
const yes: FactCheck = { ok: true };
const no = (reason: string): FactCheck => ({ ok: false, reason });

const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const PERCENT_TOLERANCE = 0.5; // SPEC 3.8: frequenza, tolleranza 0,5 punti

/** FEN completa dalla chiave di posizione (4 campi). */
export const keyToFen = (key: string): string => `${key} 0 1`;

/** Tratto invertito (e niente en passant): la posizione della "minaccia" (SPEC 3.5). */
export function flipTurn(key: string): string {
  const f = key.split(' ');
  f[1] = f[1] === 'w' ? 'b' : 'w';
  f[3] = '-';
  return f.join(' ');
}

/** Scala a parole (SPEC 3.1) per un punteggio dal punto di vista di un lato. */
export function wordScaleOf(pov: number): 'equilibrio' | 'leggero-vantaggio' | 'vantaggio-chiaro' | 'vantaggio-decisivo' | undefined {
  if (!Number.isFinite(pov)) return undefined;
  const a = Math.abs(pov);
  if (a < WORD_SCALE_CP.balanced) return 'equilibrio';
  if (pov < 0) return undefined; // svantaggio: si dice dal punto di vista dell'altro lato
  if (a < WORD_SCALE_CP.slight) return 'leggero-vantaggio';
  if (a < WORD_SCALE_CP.clear) return 'vantaggio-chiaro';
  return 'vantaggio-decisivo';
}

/** Profondità minima effettiva: mai sotto quella di SPEC/params per il contesto (un `minDepth` più basso o non numerico è ignorato). */
export function minDepthOf(data: ExplainData): number {
  const d = data.minDepth;
  const minimo = data.dalVivo === true ? LIVE_ENGINE.minDepth : MIN_EVAL_DEPTH;
  return typeof d === 'number' && Number.isFinite(d) ? Math.max(d, minimo) : minimo;
}

function evalOf(data: ExplainData, key: string, which: 'eval' | 'threat' = 'eval'): Evaluation | undefined {
  const e = data.position(key)?.[which];
  return usableEval(e, minDepthOf(data)) ? e : undefined;
}

function tryFen(key: string): { fen: string } | { error: string } {
  try {
    const g = caricaPosizione(keyToFen(key));
    return { fen: g.fen() };
  } catch {
    return { error: `posizione non valida: ${key}` };
  }
}

/** Gioca una linea UCI (legale mossa per mossa); restituisce la FEN finale o l'errore. */
export function playLine(fen: string, moves: readonly string[]): { fen: string } | { error: string } {
  let cur = fen;
  for (const m of moves) {
    try {
      cur = applicaUci(cur, m);
    } catch {
      return { error: `mossa illegale ${m}` };
    }
  }
  return { fen: cur };
}

/** Punteggio netto del materiale per `side` (senza re, valori di MATERIAL_VALUES). */
function net(fen: string, side: Color): number {
  const m = materiale(fen);
  return side === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
}

function isPrefix(line: readonly string[], pv: readonly string[]): boolean {
  return line.length <= pv.length && line.every((m, i) => pv[i] === m);
}


// ---- puzzle: fatti verificati sulla soluzione dell'archivio (V1-052) ------------------------------

/**
 * Posizione mostrata e soluzione di un puzzle dell'archivio: la FEN dell'archivio è PRIMA della mossa dell'avversario;
 * la posizione mostrata è quella dopo `moves[0]`, la soluzione parte da `moves[1]` (SPEC 3.11). Solo se tutta la linea è legale.
 */
export function soluzioneDelPuzzle(puzzle: Puzzle): { fen: string; key: string; line: string[]; side: Color } | { error: string } {
  if (!Array.isArray(puzzle.moves) || puzzle.moves.length < 2) return { error: `il puzzle ${puzzle.id} non ha una soluzione` };
  let fen: string;
  try {
    fen = applicaUci(puzzle.fen, puzzle.moves[0]!);
  } catch {
    return { error: `la prima mossa del puzzle ${puzzle.id} è illegale` };
  }
  const line = puzzle.moves.slice(1);
  const r = playLine(fen, line);
  if ('error' in r) return { error: `la soluzione del puzzle ${puzzle.id} non è legale: ${r.error}` };
  const key = positionKey(fen);
  return { fen, key, line, side: sideToMove(key) };
}

/**
 * Casa in cui la soluzione (dalla posizione mostrata `fenSoluzione`) finisce con una cattura o una promozione che l'avversario può
 * ricatturare sulla stessa casa; altrimenti `undefined`. Il saldo di una linea così non si prova (V1-052). Unica regola: la usano
 * `verifyFact` (materiale) e `fattiDelPuzzle`, che quindi non produce un fatto che il verificatore rifiuterebbe.
 */
export function casaRicatturabile(fenSoluzione: string, line: readonly string[]): string | undefined {
  if (line.length === 0) return undefined;
  const ultima = line[line.length - 1]!;
  const prima = playLine(fenSoluzione, line.slice(0, -1));
  if ('error' in prima || !/[x=]/.test(uciToSan(prima.fen, ultima))) return undefined;
  const fin = playLine(fenSoluzione, line);
  if ('error' in fin) return undefined;
  const a = ultima.slice(2, 4);
  return caricaPosizione(fin.fen).moves({ verbose: true }).some((m) => m.to === a && m.captured !== undefined) ? a : undefined;
}

/**
 * Materiale guadagnato da `side` seguendo la soluzione, in modo prudente (Regola n.1): il MINIMO del bilancio su tutte le risposte
 * legali dell'avversario dopo l'ultima mossa. Se la partita è finita (matto o stallo) vale il bilancio così com'è.
 */
export function saldoDopoRisposta(fenMostrata: string, fenFinale: string, side: Color): number {
  const inizio = net(fenMostrata, side);
  const g = caricaPosizione(fenFinale);
  const risposte = g.moves({ verbose: true });
  if (risposte.length === 0) return net(fenFinale, side) - inizio;
  let minimo = Infinity;
  for (const m of risposte) {
    const h = caricaPosizione(fenFinale);
    h.move(m);
    minimo = Math.min(minimo, net(h.fen(), side) - inizio);
  }
  return minimo;
}

const sameLine = (a: readonly string[], b: readonly string[]): boolean => a.length === b.length && a.every((m, i) => b[i] === m);

/**
 * Verifica `materiale` e `matto` con `puzzleId`: sulla soluzione dell'archivio, rigiocata con chess.js, senza valutazione del motore.
 * La base deve essere la posizione mostrata e la linea (per `materiale`) tutta la soluzione.
 */
function checkSuSoluzione(f: Extract<Fact, { type: 'materiale' | 'matto' }>, data: ExplainData): FactCheck {
  const pz = f.puzzleId !== undefined ? data.puzzle?.(f.puzzleId) : undefined;
  if (!pz) return no(`puzzle sconosciuto: ${String(f.puzzleId)}`);
  const sol = soluzioneDelPuzzle(pz);
  if ('error' in sol) return no(sol.error);
  if (f.base !== sol.key) return no('la base non è la posizione mostrata del puzzle');
  const fin = playLine(sol.fen, sol.line);
  if ('error' in fin) return no(fin.error);
  if (f.type === 'materiale') {
    if (!sameLine(f.line, sol.line)) return no('la linea non coincide con la soluzione del puzzle');
    // Una soluzione che finisce con una cattura (o promozione) ricatturabile non prova il saldo: l'ultima mossa deve essere "tranquilla".
    const a = casaRicatturabile(sol.fen, sol.line);
    if (a !== undefined) return no(`la soluzione finisce con una cattura o promozione in ${a} che l'avversario può ricatturare`);
    const delta = saldoDopoRisposta(sol.fen, fin.fen, f.side);
    if (f.points <= 0) return no(`i punti del materiale devono essere positivi, non ${f.points}`);
    return delta === f.points ? yes : no(`seguendo la soluzione il materiale per ${f.side} cambia di ${delta} punti, non di ${f.points}`);
  }
  // matto: la posizione finale è scacco matto secondo chess.js; il lato che matta è chi muove per primo (soluzione di lunghezza dispari).
  if (!caricaPosizione(fin.fen).isCheckmate()) return no('la posizione alla fine della soluzione non è scacco matto');
  if (sol.line.length % 2 === 0) return no('la soluzione ha un numero pari di mosse: chi dà matto non è chi muove per primo');
  if (sol.side !== f.side) return no(`il matto è del lato ${sol.side}, non ${f.side}`);
  const n = (sol.line.length + 1) / 2;
  return n === f.inN ? yes : no(`il matto è in ${n}, non in ${f.inN}`);
}

// ---- storia -------------------------------------------------------------------------------------

/** Storia valida per `pos`: giocata dalla posizione iniziale arriva davvero a `pos`. */
function historyFor(data: ExplainData, pos: string): readonly string[] | undefined {
  const h = data.history?.(pos);
  if (!h) return undefined;
  const r = playLine(INITIAL_FEN, h);
  if ('error' in r) return undefined;
  return positionKey(r.fen) === pos ? h : undefined;
}

// ---- valori dei fatti statici e dei principi ----------------------------------------------------

/** Valore (testo) di un campo di un controllo di principio per un lato, o `undefined` se non determinabile con i dati. */
export function principleValue(check: Principle['check'], pos: string, lato: Lato, campo: string, history?: readonly string[]): string | undefined {
  const t = tryFen(pos);
  if ('error' in t) return undefined;
  const sn = (b: boolean): string => (b ? 'si' : 'no');
  switch (check) {
    case 'sviluppo':
      return campo === 'sviluppati' ? String(sviluppo(t.fen)[lato].sviluppati) : undefined;
    case 'centro': {
      const c = centro(t.fen)[lato];
      return campo === 'pedoni' ? String(c.pedoni.length) : campo === 'attacchi' ? String(c.attacchi) : undefined;
    }
    case 'sicurezzaRe': {
      const s = sicurezzaRe(t.fen)[lato];
      if (campo === 'su-casa-iniziale') return sn(s.suCasaIniziale);
      if (campo === 'diritto-corto') return sn(s.diritti.corto);
      if (campo === 'diritto-lungo') return sn(s.diritti.lungo);
      // `postoArrocco` descrive solo dove sta il re: NON dice che ha arroccato (limite V1-004).
      if (campo === 'posto-arrocco') return s.postoArrocco ?? 'nessuno';
      if (campo === 'ha-arroccato') {
        if (!history) return undefined; // senza storia non si sa
        return sn(analizzaStoria(history).some((m) => m.arrocco && m.lato === lato));
      }
      return undefined;
    }
    case 'stessoPezzo':
      if (campo !== 'occorrenze' || !history) return undefined;
      return String(stessoPezzo(history).filter((x) => x.lato === lato).length);
    case 'donnaPresto':
      if (campo !== 'presto' || !history) return undefined;
      return sn(donnaPresto(history).some((x) => x.lato === lato));
    case 'pezziIndifesi': {
      if (campo !== 'numero') return undefined;
      // Limite V1-004: con un pezzo del lato non determinabile (lato al tratto sotto scacco) il conteggio non vale.
      if (attacchiDifese(t.fen).some((a) => a.lato === lato && !a.determinabile)) return undefined;
      return String(pezziIndifesi(t.fen)[lato].length);
    }
    case 'torriCollegate':
      return campo === 'collegate' ? sn(torriCollegate(t.fen)[lato].collegate) : undefined;
  }
}

/** Esito canonico di un fatto `principio`: `<lato>:<campo>=<valore>` (es. `bianco:sviluppati=2`). `undefined` se non determinabile. */
export function principleOutcome(check: Principle['check'], pos: string, lato: Lato, campo: string, history?: readonly string[]): string | undefined {
  const v = principleValue(check, pos, lato, campo, history);
  return v === undefined ? undefined : `${lato}:${campo}=${v}`;
}

function parseOutcome(outcome: string): { lato: Lato; campo: string; valore: string } | undefined {
  const m = /^(bianco|nero):([a-z-]+)=([a-z0-9-]+)$/.exec(outcome);
  return m ? { lato: m[1] as Lato, campo: m[2]!, valore: m[3]! } : undefined;
}

function exactParams(params: Record<string, string | number>, keys: readonly string[]): string | undefined {
  const ks = Object.keys(params);
  if (ks.length !== keys.length || !keys.every((k) => Object.hasOwn(params, k))) return `parametri attesi: ${keys.join(', ')}`;
  return undefined;
}
const isLato = (v: unknown): v is Lato => v === 'bianco' || v === 'nero';
const isSquare = (v: unknown): v is string => typeof v === 'string' && /^[a-h][1-8]$/.test(v);

function checkStatico(f: Extract<Fact, { type: 'statico' }>, data: ExplainData): FactCheck {
  const t = tryFen(f.pos);
  if ('error' in t) return no(t.error);
  const p = f.params;
  const bad = (keys: readonly string[]): FactCheck | undefined => {
    const r = exactParams(p, keys);
    return r ? no(`fatto statico "${f.kind}": ${r}`) : undefined;
  };
  switch (f.kind) {
    case 'attacca': {
      const b = bad(['da', 'a']);
      if (b) return b;
      if (!isSquare(p['da']) || !isSquare(p['a'])) return no('attacca: "da" e "a" devono essere case');
      const x = attacchiDifese(t.fen).find((a) => a.casa === p['a']);
      if (!x) return no(`attacca: nessun pezzo sulla casa ${p['a']}`);
      return x.attaccanti.includes(p['da']) ? yes : no(`attacca: ${p['da']} non ha una cattura legale su ${p['a']}`);
    }
    case 'indifeso': {
      const b = bad(['casa']);
      if (b) return b;
      if (!isSquare(p['casa'])) return no('indifeso: "casa" non valida');
      const x = attacchiDifese(t.fen).find((a) => a.casa === p['casa']);
      if (!x) return no(`indifeso: nessun pezzo sulla casa ${p['casa']}`);
      // Limite V1-004: con `determinabile: false` il fatto non si può verificare.
      if (!x.determinabile || x.indifeso === null) return no('indifeso: non determinabile (lato del pezzo al tratto e sotto scacco)');
      if (x.pezzo === 'k') return no('indifeso: il re non si cattura');
      const d = difesaDi(t.fen, p['casa']);
      if (!d || d.senzaRicattura.length === 0) return no(`indifeso: il pezzo in ${p['casa']} ha una ricattura per ogni cattura`);
      return d.difensori.length === 0 ? yes : no(`indifeso: il pezzo in ${p['casa']} è protetto da ${d.difensori.join(', ')} (al più non si può riprendere)`);
    }
    case 'non-ripreso': {
      const b = bad(['casa', 'da', 'motivo']);
      if (b) return b;
      if (!isSquare(p['casa']) || !isSquare(p['da'])) return no('non-ripreso: "casa" o "da" non validi');
      const d = difesaDi(t.fen, p['casa']);
      const presa = d?.senzaRicattura.find((y) => y.da === p['da']);
      if (!d || !presa) return no(`non-ripreso: la cattura da ${p['da']} su ${p['casa']} si può riprendere (o non c'è)`);
      if (d.difensori.length === 0) return no('non-ripreso: nessun pezzo protegge la casa, il fatto giusto è "indifeso"');
      return presa.motivo === p['motivo'] ? yes : no(`non-ripreso: il motivo è "${presa.motivo}", non "${String(p['motivo'])}"`);
    }
    case 'centro': {
      const b = bad(['lato', 'casa']);
      if (b) return b;
      if (!isLato(p['lato']) || !isSquare(p['casa'])) return no('centro: "lato" o "casa" non validi');
      return centro(t.fen)[p['lato']].pedoni.includes(p['casa']) ? yes : no(`centro: nessun pedone ${p['lato']} su ${p['casa']}`);
    }
    case 'sviluppo': {
      const b = bad(['lato', 'sviluppati']);
      if (b) return b;
      if (!isLato(p['lato']) || typeof p['sviluppati'] !== 'number') return no('sviluppo: parametri non validi');
      const v = sviluppo(t.fen)[p['lato']].sviluppati;
      return v === p['sviluppati'] ? yes : no(`sviluppo: i pezzi sviluppati sono ${v}, non ${p['sviluppati']}`);
    }
    case 'arrocco': {
      const b = bad(['lato', 'stato']);
      if (b) return b;
      if (!isLato(p['lato']) || typeof p['stato'] !== 'string') return no('arrocco: parametri non validi');
      const campi: Record<string, [string, string]> = {
        'diritto-corto': ['diritto-corto', 'si'], 'diritto-lungo': ['diritto-lungo', 'si'], 'casa-iniziale': ['su-casa-iniziale', 'si'],
        'posto-corto': ['posto-arrocco', 'corto'], 'posto-lungo': ['posto-arrocco', 'lungo'], 'ha-arroccato': ['ha-arroccato', 'si'],
      };
      const c = campi[p['stato']];
      if (!c) return no(`arrocco: stato sconosciuto "${p['stato']}"`);
      const h = p['stato'] === 'ha-arroccato' ? historyFor(data, f.pos) : undefined;
      if (p['stato'] === 'ha-arroccato' && !h) return no('arrocco: "ha arroccato" richiede la storia delle mosse che porta alla posizione (postoArrocco non basta)');
      const v = principleValue('sicurezzaRe', f.pos, p['lato'], c[0], h);
      return v === c[1] ? yes : no(`arrocco: ${p['stato']} non risulta dai dati`);
    }
  }
}

function checkPrincipio(f: Extract<Fact, { type: 'principio' }>, data: ExplainData): FactCheck {
  const pr = data.principle?.(f.id);
  if (!pr) return no(`principio sconosciuto: ${f.id}`);
  const o = parseOutcome(f.outcome);
  if (!o) return no(`esito del principio non valido: "${f.outcome}" (forma attesa: <lato>:<campo>=<valore>)`);
  const needsHistory = pr.check === 'stessoPezzo' || pr.check === 'donnaPresto' || o.campo === 'ha-arroccato';
  const h = needsHistory ? historyFor(data, f.pos) : undefined;
  if (needsHistory && !h) return no('il controllo richiede la storia delle mosse che porta alla posizione');
  const v = principleValue(pr.check, f.pos, o.lato, o.campo, h);
  if (v === undefined) return no(`controllo "${pr.check}" non determinabile per il campo "${o.campo}"`);
  return v === o.valore ? yes : no(`controllo "${pr.check}": ${o.campo} vale ${v}, non ${o.valore}`);
}

// ---- verifica di ogni tipo ----------------------------------------------------------------------

const METRIC_FIELD = { solidity: 'solidityCp', popularity: 'popularity', theoryLoad: 'theoryLoad', coverage5: 'coverage5', S: 'S', T: 'T' } as const;

/**
 * Quanto `uci` resta dietro la prima scelta, per chi muove: dalle linee MultiPV oppure dalla valutazione della posizione figlia.
 * `undefined` con un matto di mezzo, senza dati, o se `uci` risulta migliore della prima scelta.
 */
export function distaccoDi(data: ExplainData, pos: string, e: Evaluation, uci: string): Distacco | undefined {
  const mover = sideToMove(pos);
  const prima = e.pvs[0]!;
  let altra = e.pvs.find((x) => x.moves[0] === uci);
  if (!altra) {
    const r = playLine(keyToFen(pos), [uci]);
    if ('error' in r) return undefined;
    altra = evalOf(data, positionKey(r.fen))?.pvs[0];
  }
  if (!altra || typeof prima.cp !== 'number' || typeof altra.cp !== 'number') return undefined;
  const d = povScore(lineScore(prima)!, mover) - povScore(lineScore(altra)!, mover);
  if (d < 0) return undefined;
  return d <= GAP_MINIMAL_CP ? 'minimo' : d <= SOUND_LOSS_CP ? 'piccolo' : 'sensibile';
}

/** Verifica un fatto contro i dati collegati. Mai eccezioni: un problema è un fatto rifiutato con il motivo. */
export function verifyFact(f: Fact, data: ExplainData): FactCheck {
  try {
    if (data.dalVivo === true && !FATTI_DAL_VIVO.has(f.type) && !(data.confutazione === true && FATTI_CONFUTAZIONE_DAL_VIVO.has(f.type))) return no(`il fatto "${f.type}" non è ammesso nell'analisi dal vivo`);
    if (data.dalVivo === true && fuoriDallaStessaAnalisi(f, data)) return no(`il fatto "${f.type}" confronta analisi diverse: non ammesso dal vivo`);
    return verifyFactUnsafe(f, data);
  } catch (err) {
    return no(`verifica impossibile: ${(err as Error).message}`);
  }
}

function verifyFactUnsafe(f: Fact, data: ExplainData): FactCheck {
  switch (f.type) {
    case 'valutazione': {
      const t = tryFen(f.pos);
      if ('error' in t) return no(t.error);
      const e = evalOf(data, f.pos);
      if (!e) return no('valutazione non disponibile (assente o troppo poco profonda)');
      const pov = povScore(lineScore(e.pvs[0])!, f.side);
      return wordScaleOf(pov) === f.scale ? yes : no(`la valutazione per ${f.side} (${Math.round(pov)} cp) non è "${f.scale}"`);
    }
    case 'migliore': {
      const t = tryFen(f.pos);
      if ('error' in t) return no(t.error);
      const e = evalOf(data, f.pos);
      if (!e) return no('valutazione non disponibile');
      if (e.pvs[0]!.moves[0] !== f.uci) return no(`la prima linea del motore non comincia con ${f.uci}`);
      const r = playLine(t.fen, [f.uci]);
      return 'error' in r ? no(r.error) : yes;
    }
    case 'perdita': {
      // Una perdita da 0 (o sotto la tolleranza minima) non prova nulla: la mossa migliore non è un errore.
      if (typeof f.minCp !== 'number' || !Number.isFinite(f.minCp) || f.minCp < MIN_TOLERANCE_CP) return no(`perdita: il minimo deve essere almeno ${MIN_TOLERANCE_CP} cp`);
      const t = tryFen(f.pos);
      if ('error' in t) return no(t.error);
      const e = evalOf(data, f.pos);
      if (!e) return no('valutazione della posizione non disponibile');
      const r = playLine(t.fen, [f.uci]);
      if ('error' in r) return no(r.error);
      const mover = sideToMove(f.pos);
      const best = povScore(lineScore(e.pvs[0])!, mover);
      let after: number | undefined;
      const pv = e.pvs.find((x) => x.moves[0] === f.uci);
      if (pv && lineScore(pv) !== undefined) after = povScore(lineScore(pv)!, mover);
      else {
        const child = evalOf(data, positionKey(r.fen));
        if (child) after = povScore(lineScore(child.pvs[0])!, mover);
      }
      if (after === undefined) return no('serve una linea MultiPV per la mossa o la valutazione della posizione figlia');
      const loss = best - after;
      return loss >= f.minCp ? yes : no(`la perdita è ${Math.round(loss)} cp, meno di ${f.minCp}`);
    }
    case 'materiale': {
      if (f.puzzleId !== undefined) return checkSuSoluzione(f, data);
      const t = tryFen(f.base);
      if ('error' in t) return no(t.error);
      const e = evalOf(data, f.base);
      if (!e) return no('valutazione della base non disponibile');
      // Regola: la linea è un prefisso della PRIMA linea del motore e finisce "tranquilla": o coincide con la fine della PV,
      // o la mossa seguente della PV non è una cattura né una promozione (la ricattura è dentro la linea).
      const pv1 = e.pvs[0]!.moves;
      if (f.line.length === 0 || !isPrefix(f.line, pv1)) return no('la linea non è l\'inizio della prima linea del motore');
      const r = playLine(t.fen, f.line);
      if ('error' in r) return no(r.error);
      if (f.line.length < pv1.length) {
        let san: string;
        try {
          san = uciToSan(r.fen, pv1[f.line.length]!);
        } catch {
          return no('la mossa seguente della linea del motore è illegale');
        }
        if (/[x=]/.test(san)) return no(`la linea finisce prima di una cattura o promozione (${san}): includere la ricattura`);
      }
      const delta = net(r.fen, f.side) - net(t.fen, f.side);
      // La quantità vale solo se dopo la linea non restano prese che la cambiano; altrimenti il fatto è un «almeno» (`minimo`).
      const quiete = saldoQuiete(r.fen, f.side) - net(t.fen, f.side);
      if (f.minimo === true) {
        const almeno = Math.min(delta, quiete);
        return almeno > 0 && f.points === almeno && quiete !== delta ? yes : no(`materiale incerto: il minimo provato è ${almeno} punti, non ${f.points}`);
      }
      if (delta !== f.points) return no(`il materiale per ${f.side} cambia di ${delta} punti, non di ${f.points}`);
      return quiete === delta ? yes : no(`la linea finisce con prese ancora possibili (il saldo diventa ${quiete}, non ${delta}): quantità incerta`);
    }
    case 'matto': {
      if (f.puzzleId !== undefined) return checkSuSoluzione(f, data);
      const t = tryFen(f.base);
      if ('error' in t) return no(t.error);
      const e = evalOf(data, f.base);
      if (!e) return no('valutazione non disponibile');
      const mate = e.pvs[0]!.mate;
      if (typeof mate !== 'number' || !Number.isInteger(mate) || mate === 0) return no('la prima linea del motore non è un matto');
      const side: Color = mate > 0 ? 'w' : 'b';
      if (side !== f.side) return no(`il matto è del lato ${side}, non ${f.side}`);
      return Math.abs(mate) === f.inN ? yes : no(`il matto è in ${Math.abs(mate)}, non in ${f.inN}`);
    }
    case 'minaccia': {
      const t = tryFen(f.pos);
      if ('error' in t) return no(t.error);
      const e = evalOf(data, f.pos, 'threat');
      if (!e) return no('analisi della minaccia non disponibile');
      const pv = e.pvs[0]!;
      if (pv.moves[0] !== f.uci) return no(`la minaccia del motore non comincia con ${f.uci}`);
      const flipped = flipTurn(f.pos);
      const tf = tryFen(flipped);
      if ('error' in tf) return no('posizione della minaccia non valida (tratto invertito)');
      const threatSide = sideToMove(flipped);
      const full = playLine(tf.fen, pv.moves);
      if ('error' in full) return no(full.error);
      if (f.effect === 'matto') {
        const mate = pv.mate;
        if (typeof mate !== 'number' || mate === 0) return no('la minaccia non è un matto');
        return (mate > 0 ? 'w' : 'b') === threatSide ? yes : no('il matto della minaccia è dell\'altro lato');
      }
      // Materiale: servono almeno 2 semimosse (altrimenti la ricattura non si vede); il prefisso è pari (conta la risposta
      // dell'avversario), al massimo TACTIC_GAIN.plies semimosse.
      if (pv.moves.length < 2) return no('la linea della minaccia ha una sola semimossa: la ricattura non si vede');
      let n = Math.min(pv.moves.length, TACTIC_GAIN.plies);
      if (n % 2 === 1) n -= 1;
      const r = playLine(tf.fen, pv.moves.slice(0, n));
      if ('error' in r) return no(r.error);
      const gain = net(r.fen, threatSide) - net(tf.fen, threatSide);
      return gain >= TACTIC_GAIN.points ? yes : no(`la linea della minaccia guadagna ${gain} punti, meno di ${TACTIC_GAIN.points}`);
    }
    case 'frequenza': {
      const t = tryFen(f.pos);
      if ('error' in t) return no(t.error);
      const ls = data.position(f.pos)?.stats?.[f.level];
      if (!ls || !(ls.games > 0)) return no('statistiche non disponibili per questa fascia');
      const mv = ls.moves.find((m) => m.uci === f.uci);
      if (!mv) return no(`la mossa ${f.uci} non è tra quelle registrate`);
      const r = playLine(t.fen, [f.uci]);
      if ('error' in r) return no(r.error);
      if (f.top === true) {
        if (ls.games < MIN_GAMES_POSITION) return no(`troppe poche partite (${ls.games}) per dire qual è la mossa più giocata`);
        if (ls.moves.some((m) => m.uci !== f.uci && m.games >= mv.games)) return no(`${f.uci} non è la mossa più giocata`);
      }
      const pct = (mv.games / ls.games) * 100;
      return Math.abs(pct - f.percent) <= PERCENT_TOLERANCE ? yes : no(`la frequenza è ${pct.toFixed(1)}%, non ${f.percent}%`);
    }
    case 'confronto': {
      const t = tryFen(f.pos);
      if ('error' in t) return no(t.error);
      const e = evalOf(data, f.pos);
      if (!e) return no('valutazione della posizione non disponibile');
      if (e.pvs[0]!.moves[0] !== f.a) return no(`la prima linea del motore non comincia con ${f.a}`);
      if (f.a === f.b) return no('confronto: le due mosse sono uguali');
      if (f.secondo && e.pvs[1]?.moves[0] !== f.b) return no(`${f.b} non è la seconda scelta del motore`);
      const d = distaccoDi(data, f.pos, e, f.b);
      return d === f.distacco ? yes : no(`confronto: il distacco è "${d ?? 'non calcolabile'}", non "${f.distacco}"`);
    }
    case 'risultati': {
      const t = tryFen(f.pos);
      if ('error' in t) return no(t.error);
      const ls = data.position(f.pos)?.stats?.[f.level];
      if (!ls || !(ls.games > 0)) return no('statistiche non disponibili per questa fascia');
      const w = (ls.white / ls.games) * 100, d = (ls.draws / ls.games) * 100, b = (ls.black / ls.games) * 100;
      const okAll = Math.abs(w - f.white) <= PERCENT_TOLERANCE && Math.abs(d - f.draws) <= PERCENT_TOLERANCE && Math.abs(b - f.black) <= PERCENT_TOLERANCE;
      return okAll ? yes : no(`i risultati sono ${w.toFixed(1)}/${d.toFixed(1)}/${b.toFixed(1)}, non ${f.white}/${f.draws}/${f.black}`);
    }
    case 'statico':
      return checkStatico(f, data);
    case 'effetto': {
      const t = tryFen(f.pos);
      if ('error' in t) return no(t.error);
      const vero = effettiDellaMossa(f.pos, f.uci).find((x) => x.kind === f.kind);
      if (!vero) return no(`la mossa ${f.uci} non ha l'effetto "${f.kind}"`);
      const ks = Object.keys(vero.params);
      const uguali = Object.keys(f.params).length === ks.length && ks.every((k) => f.params[k] === vero.params[k]);
      return uguali ? yes : no(`effetto "${f.kind}": i parametri non coincidono con quelli ricalcolati`);
    }
    case 'principio':
      return checkPrincipio(f, data);
    case 'nome': {
      const t = tryFen(f.pos);
      if ('error' in t) return no(t.error);
      const rec = data.position(f.pos);
      if (rec?.openings?.includes(f.openingId)) return yes;
      const op = data.opening?.(f.openingId);
      return op && op.key === f.pos ? yes : no(`la posizione non corrisponde all'apertura ${f.openingId}`);
    }
    case 'tema': {
      const pz = data.puzzle?.(f.puzzleId);
      if (!pz) return no(`puzzle sconosciuto: ${f.puzzleId}`);
      return pz.themes.includes(f.theme) ? yes : no(`il puzzle ${f.puzzleId} non ha il tema ${f.theme}`);
    }
    case 'soluzione': {
      const pz = data.puzzle?.(f.puzzleId);
      if (!pz) return no(`puzzle sconosciuto: ${f.puzzleId}`);
      const sol = soluzioneDelPuzzle(pz);
      if ('error' in sol) return no(sol.error);
      if (!sameLine(f.line, sol.line)) return no('la linea citata non coincide con la soluzione del puzzle');
      const r = playLine(sol.fen, f.line); // legale dalla posizione del puzzle (mossa per mossa, con chess.js)
      if ('error' in r) return no(r.error);
      return f.src === pz.src ? yes : no(`la fonte ${f.src} non è quella del puzzle`);
    }
    case 'metrica': {
      const tree = data.tree?.(f.treeId);
      if (!tree) return no(`albero sconosciuto: ${f.treeId}`);
      const v = tree.metrics?.[METRIC_FIELD[f.metric]];
      if (typeof v !== 'number' || !Number.isFinite(v)) return no(`metrica ${f.metric} non disponibile per l'albero`);
      return Math.abs(v - f.value) <= 1e-9 * Math.max(1, Math.abs(v)) ? yes : no(`la metrica ${f.metric} vale ${v}, non ${f.value}`);
    }
  }
}

/**
 * Chiavi con cui un fatto VERO può confermare un giudizio (`CONFIRM_KEYS` di core/model): dipendono dal tipo E dal contenuto.
 * `valutazione:equilibrio` solo per l'equilibrio, `valutazione:vantaggio[-grado]` solo per un vantaggio, `materiale:+` solo se il
 * materiale cambia (punti diversi da 0), `minaccia:matto` / `minaccia:materiale` secondo l'effetto, `perdita:errore` solo se
 * il minimo supera `SOUND_LOSS_CP`, `perdita:grave` solo da `TRAP_LOSS_CP` (150 cp). Un fatto statico: `statico:<kind>` e, per l'arrocco, `statico:arrocco:<stato>`.
 */
export function factKeys(f: Fact): string[] {
  switch (f.type) {
    case 'valutazione':
      return f.scale === 'equilibrio' ? ['valutazione:equilibrio'] : ['valutazione:vantaggio', `valutazione:${f.scale}`];
    case 'materiale':
      return typeof f.points === 'number' && f.points !== 0 ? ['materiale:+'] : [];
    case 'minaccia':
      return [`minaccia:${f.effect}`];
    case 'perdita':
      return f.minCp >= TRAP_LOSS_CP ? ['perdita', 'perdita:errore', 'perdita:grave'] : f.minCp > SOUND_LOSS_CP ? ['perdita', 'perdita:errore'] : ['perdita'];
    case 'effetto':
      return [`effetto:${f.kind}`];
    case 'statico': {
      const k = [`statico:${f.kind}`];
      if (f.kind === 'arrocco' && typeof f.params['stato'] === 'string') k.push(`statico:arrocco:${f.params['stato']}`);
      return k;
    }
    default:
      return [f.type];
  }
}

/** Il lato che il fatto favorisce (chi vince materiale, chi ha il vantaggio, chi dà matto o minaccia, chi non sbaglia), se c'è. */
export function factFavored(f: Fact): Color | undefined {
  switch (f.type) {
    case 'valutazione':
      return f.scale === 'equilibrio' ? undefined : f.side;
    case 'materiale':
      return f.points > 0 ? f.side : f.points < 0 ? otherColor(f.side) : undefined;
    case 'matto':
      return f.side;
    case 'minaccia':
      return sideToMove(flipTurn(f.pos));
    case 'perdita':
      return otherColor(sideToMove(f.pos));
    default:
      return undefined;
  }
}

/** Posizioni a cui il fatto è legato (vuoto per `tema`, `metrica` e `soluzione`): devono stare nella spiegazione (P, Q o una linea dichiarata). */
export function factPositions(f: Fact): string[] {
  switch (f.type) {
    case 'materiale':
    case 'matto':
      return [f.base];
    case 'tema':
    case 'metrica':
    case 'soluzione':
      return [];
    default:
      return [f.pos];
  }
}
