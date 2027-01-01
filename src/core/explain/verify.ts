// Verifica di una spiegazione intera (SPEC 3.8, V6): formato, fatti veri, linee legali, giudizi confermati, lunghezze.
import { Chess, type Square } from 'chess.js';
import { applicaUci, caricaPosizione, positionKey } from '../chess';
import { checkMarkup, validateFact } from '../model';
import type { Errors, Evaluation, Explanation, Fact } from '../model';
import { EXPLANATION_SENTENCES, TACTIC_GAIN, WORD_SCALE_CP } from '../params';
import type { ProCon } from '../repertoire/proposals';
import { factPositions, verifyFact } from './facts';
import type { ExplainData } from './facts';
import { analyzeText, findLooseMove, linePositions, parseMarkup } from './markup';
import type { TextAnalysis } from './markup';
import type { Lexicon } from './lexicon';
import type { FattoPartita, IngressoPartita } from './partita';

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

// ---- errori in partita (SPEC_ANALISI 4, A6) -------------------------------------------------------
// Controllo INDIPENDENTE dei fatti di `partita.ts`: di quel file si leggono solo i tipi. Posizioni, materiale, prese,
// difensori e probabilità si ricalcolano qui con chess.js. Nel dubbio si rifiuta.

type Lato = 'w' | 'b';
const VALORE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const NOME_PEZZO: Record<string, string> = { pedone: 'p', pedoni: 'p', cavallo: 'n', cavalli: 'n', alfiere: 'b', alfieri: 'b', torre: 'r', torri: 'r', donna: 'q', donne: 'q' };
const QUANTI: Record<string, number> = { un: 1, una: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8 };

function mossa(g: Chess, uci: string): { captured?: string | undefined; promotion?: string | undefined } {
  return g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), ...(uci[4] ? { promotion: uci[4] } : {}) });
}
function dopoMosse(fen: string, mosse: readonly string[]): Chess {
  const g = new Chess(fen);
  for (const m of mosse) mossa(g, m);
  return g;
}
function bilancio(g: Chess, c: Lato): number {
  return g.board().flat().reduce((a, q) => (q ? a + (q.color === c ? 1 : -1) * VALORE[q.type]! : a), 0);
}
/** Il meglio che chi muove ottiene continuando solo a prendere (o fermandosi). Sotto scacco deve rispondere. */
function soloPrese(g: Chess, alfa: number, beta: number, resta: number): number {
  const fermo = bilancio(g, g.turn());
  if (resta === 0) return fermo;
  const scacco = g.inCheck();
  const prese = g.moves({ verbose: true }).filter((m) => scacco || m.captured || m.promotion);
  if (prese.length === 0) return scacco ? -1000 : fermo;
  let meglio = scacco ? -Infinity : fermo;
  if (meglio >= beta) return meglio;
  for (const m of prese.sort((a, b) => VALORE[b.captured ?? 'k']! - VALORE[a.captured ?? 'k']!)) {
    g.move(m);
    const v = -soloPrese(g, -beta, -Math.max(alfa, meglio), resta - 1);
    g.undo();
    meglio = Math.max(meglio, v);
    if (meglio >= beta) break;
  }
  return meglio;
}
/** Materiale per `c` alla fine della linea, solo se lì non restano prese che lo cambiano. */
function contoFermo(fen: string, linea: readonly string[], c: Lato): number | undefined {
  const g = dopoMosse(fen, linea);
  const s = bilancio(g, c);
  if (g.isCheckmate()) return s;
  const v = soloPrese(g, -Infinity, Infinity, 8);
  return (g.turn() === c ? v : -v) === s ? s : undefined;
}
const inizia = (linea: readonly string[], pv: readonly string[]): boolean => linea.length > 0 && linea.every((m, i) => pv[i] === m);

interface Punteggio { cp?: number; matto?: number; vince?: Lato }
function punteggio(e: Evaluation): Punteggio | undefined {
  const l = e.pvs[0];
  if (!l) return undefined;
  if (l.mate) return { matto: Math.abs(l.mate), vince: l.mate > 0 ? 'w' : 'b' };
  return l.cp === undefined ? undefined : { cp: l.cp };
}
const centi = (p: Punteggio, c: Lato): number => (p.vince ? (p.vince === c ? 1000 : -1000) : Math.max(-1000, Math.min(1000, (c === 'w' ? 1 : -1) * p.cp!)));
const vittoria = (cp: number): number => 2 / (1 + Math.exp(-0.00368208 * cp)) - 1;

/** Pezzi persi meno pezzi presi (per tipo) da `c` tra due posizioni. */
function saldoPezzi(prima: Chess, dopo: Chess, c: Lato): Record<string, number> {
  const out: Record<string, number> = { p: 0, n: 0, b: 0, r: 0, q: 0 };
  for (const [g, segno] of [[prima, 1], [dopo, -1]] as const) {
    for (const q of g.board().flat()) if (q && q.type !== 'k') out[q.type]! += segno * (q.color === c ? 1 : -1);
  }
  return out;
}

function fattoPartita(f: FattoPartita, x: IngressoPartita, tutti: readonly FattoPartita[]): string | undefined {
  const P = `${x.p} 0 1`;
  const giocata = dopoMosse(P, [x.uci]);
  const Q = giocata.fen();
  const io = new Chess(P).turn() as Lato;
  const lui: Lato = io === 'w' ? 'b' : 'w';
  const prima = punteggio(x.prima);
  const dopo = x.dopo ? punteggio(x.dopo) : giocata.isStalemate() ? { cp: 0 } : undefined;
  if (!prima || !dopo) return 'manca un punteggio';
  const pvP = x.prima.pvs[0]!.moves;
  const pvQ = x.dopo?.pvs[0]?.moves ?? [];
  const matto = (fen: string, linea: string[], pv: readonly string[], inN: number, semimosse: number): string | undefined => {
    if (inN > TACTIC_GAIN.mateMoves) return 'matto troppo lungo';
    if (!inizia(linea, pv)) return 'la linea non è quella del motore';
    const fine = dopoMosse(fen, linea);
    if (linea.length > 1 && !(linea.length === semimosse && fine.isCheckmate())) return 'la linea mostrata non finisce con il matto';
    if (inN === 1 && !fine.isCheckmate()) return 'la mossa non dà matto';
    return undefined;
  };
  const scambioGiusto = (s: { persi: Partial<Record<string, number>>; presi: Partial<Record<string, number>>; punti: number }, fine: Chess, segno: 1 | -1): string | undefined => {
    const conto = saldoPezzi(new Chess(P), fine, io);
    for (const t of ['p', 'n', 'b', 'r', 'q']) if ((s.persi[t] ?? 0) - (s.presi[t] ?? 0) !== conto[t]) return 'i pezzi del saldo non tornano';
    const punti = (bilancio(fine, io) - bilancio(new Chess(P), io)) * segno;
    return punti > 0 && punti === s.punti ? undefined : `il saldo è di ${punti} punti, non di ${s.punti}`;
  };
  switch (f.tipo) {
    case 'matto-concesso':
      if (dopo.vince !== lui || dopo.matto !== f.inN || prima.vince === lui) return 'il matto non è concesso da questa mossa';
      return matto(Q, f.linea, pvQ, f.inN, 2 * f.inN - 1);
    case 'perdita-materiale': {
      if (!inizia(f.linea, pvQ)) return 'la linea non è quella del motore';
      if (contoFermo(Q, f.linea, io) === undefined) return 'restano prese alla fine della linea';
      if (seguito(Q, pvQ, f.linea.length)) return 'dopo la linea c’è una presa o uno scacco';
      const no = scambioGiusto(f, dopoMosse(Q, f.linea), -1);
      if (no) return no;
      // La mossa giocata che cattura o promuove va detta a parte, con il conto della sola linea.
      const fatta = mossa(new Chess(P), x.uci);
      const g = f.giocata;
      if (g?.preso !== fatta.captured || g?.promosso !== fatta.promotion) return 'ciò che la mossa giocata prende o promuove non è quello';
      if (g) {
        const fine = dopoMosse(Q, f.linea);
        const conto = saldoPezzi(new Chess(Q), fine, io);
        for (const t of ['p', 'n', 'b', 'r', 'q'] as const) if ((g.poi.persi[t] ?? 0) - (g.poi.presi[t] ?? 0) !== conto[t]) return 'i pezzi del conto dopo la mossa non tornano';
        if (bilancio(new Chess(Q), io) - bilancio(fine, io) !== g.poi.punti) return 'i punti del conto dopo la mossa non tornano';
      }
      // La stessa perdita non deve esserci anche seguendo la prima scelta.
      const inizio = bilancio(new Chess(P), io);
      const conMigliore = contoMigliore(P, pvP, io);
      if (conMigliore === undefined || conMigliore <= inizio - f.punti) return 'la perdita c’è anche con la prima scelta';
      // Né deve rientrare più avanti lungo la linea dopo la mossa.
      const poi = contoMigliore(Q, pvQ, io);
      if (contoInFondo(Q, pvQ, io) >= inizio) return 'in fondo alla linea la perdita rientra';
      return poi !== undefined && poi <= inizio - f.punti ? undefined : 'più avanti la perdita rientra';
    }
    case 'occasione': {
      if (!inizia(f.linea, pvP) || f.linea[0] === x.uci) return 'la linea non è la prima scelta, o è la mossa giocata';
      if (f.cosa === 'matto') {
        if (prima.vince !== io || prima.matto !== f.inN || dopo.vince === io) return 'non c’era un matto da mancare';
        return matto(P, f.linea, pvP, f.inN, 2 * f.inN - 1);
      }
      if (seguito(P, pvP, f.linea.length)) return 'dopo la linea c’è una presa o uno scacco';
      const conMigliore = contoFermo(P, f.linea, io);
      if (conMigliore === undefined || conMigliore <= bilancio(new Chess(P), io)) return 'la linea non guadagna materiale';
      const mio = contoMigliore(Q, pvQ, io) ?? (x.dopo ? undefined : bilancio(giocata, io));
      if (mio === undefined || mio >= conMigliore) return 'con la mossa giocata si guadagna lo stesso';
      const poi = contoMigliore(P, pvP, io);
      if (poi === undefined || poi <= mio) return 'più avanti il guadagno svanisce';
      if (contoInFondo(P, pvP, io) <= bilancio(new Chess(P), io)) return 'in fondo alla linea il guadagno svanisce';
      if (f.cosa === 'materiale') return scambioGiusto(f, dopoMosse(P, f.linea), 1);
      const pre = x.precedente;
      if (!pre) return 'manca la mossa precedente';
      const g = new Chess(`${pre.p} 0 1`);
      const m = mossa(g, pre.uci);
      if (g.fen().split(' ').slice(0, 3).join(' ') !== new Chess(P).fen().split(' ').slice(0, 3).join(' ')) return 'la mossa precedente non porta qui';
      return m.captured && pre.uci.slice(2, 4) === f.casa && f.linea[0]!.slice(2, 4) === f.casa && new Chess(P).get(f.casa as Square)?.type === f.pezzo ? undefined : 'non è una ripresa';
    }
    case 'pezzo-preso': {
      const perso = tutti.find((y) => y.tipo === 'perdita-materiale');
      const risposta = pvQ[0];
      if (!perso || !risposta || risposta.slice(2, 4) !== f.casa) return 'la prima risposta non prende lì';
      const g = new Chess(Q);
      const vittima = g.get(f.casa as Square);
      if (vittima?.type !== f.pezzo || vittima.color !== io || g.get(risposta.slice(0, 2) as Square)?.type !== f.con) return 'i pezzi non sono quelli';
      const difensori = g.attackers(f.casa as Square, io);
      mossa(g, risposta);
      const riprese = g.moves({ verbose: true }).filter((m) => m.to === f.casa && m.captured);
      const vera = riprese.length > 0 ? 'difeso' : difensori.length === 0 ? 'nessuna' : 'non-ripreso';
      return vera === f.difesa ? undefined : `la difesa è "${vera}"`;
    }
    case 'gia-attaccato': {
      if (x.uci.slice(0, 2) === f.casa || x.uci.slice(2, 4) === f.casa) return 'il pezzo è stato mosso';
      const g = new Chess(P);
      const pz = g.get(f.casa as Square);
      if (pz?.type !== f.pezzo || pz.color !== io) return 'il pezzo non era lì';
      return g.attackers(f.casa as Square, lui).length > 0 && g.attackers(f.casa as Square, io).length === 0 ? undefined : 'prima non era attaccato e senza difesa';
    }
    case 'altro-problema': {
      if (prima.vince || dopo.vince) return 'con un matto di mezzo il materiale non si confronta';
      const punti = tutti.reduce((a, y) => (y.tipo === 'perdita-materiale' || y.tipo === 'occasione'
        ? a + Math.abs(bilancio(dopoMosse(y.tipo === 'occasione' ? P : Q, y.linea), io) - bilancio(new Chess(P), io)) : a), 0);
      return punti > 0 && punti * 100 < (centi(prima, io) - centi(dopo, io)) / 2 ? undefined : 'il materiale spiega almeno metà del calo';
    }
    case 'migliore':
      return pvP[0] === f.uci && f.uci !== x.uci ? undefined : 'non è la prima scelta';
    case 'vantaggio-decisivo':
      return centi(dopo, io) <= -WORD_SCALE_CP.clear && centi(prima, io) > -WORD_SCALE_CP.clear ? undefined : 'il vantaggio non diventa decisivo';
  }
}

/** La mossa del motore che segue le prime `n` è una presa, una promozione o uno scacco: il conto non è fermo. */
function seguito(fen: string, pv: readonly string[], n: number): boolean {
  if (n >= pv.length) return false;
  const g = dopoMosse(fen, pv.slice(0, n));
  const m = mossa(g, pv[n]!);
  return !!m.captured || !!m.promotion || g.inCheck();
}

/** Materiale per `c` all'ultimo punto fermo di tutta la linea. */
function contoMigliore(fen: string, pv: readonly string[], c: Lato): number | undefined {
  for (let n = pv.length; n > 0; n--) {
    if (seguito(fen, pv, n)) continue;
    const v = contoFermo(fen, pv.slice(0, n), c);
    if (v !== undefined) return v;
  }
  return undefined;
}

/** Materiale per `c` in fondo a tutta la linea, quando le prese sono finite. */
function contoInFondo(fen: string, pv: readonly string[], c: Lato): number {
  const g = dopoMosse(fen, pv);
  if (g.isCheckmate()) return bilancio(g, c);
  const v = soloPrese(g, -Infinity, Infinity, 8);
  return g.turn() === c ? v : -v;
}

/** Che cosa dice la frase e quali fatti la devono sostenere. */
function fraseSostenuta(frase: string, fatti: readonly FattoPartita[]): string[] {
  const errori: string[] = [];
  const testo = frase.replace(/\[\[[^\]]*\]\]/g, ' ').toLowerCase();
  const ha = (...t: FattoPartita['tipo'][]): boolean => fatti.some((f) => t.includes(f.tipo));
  if (fatti.length === 0) errori.push('frase senza un fatto');
  if (/matto/.test(testo)) {
    const m = fatti.find((f) => f.tipo === 'matto-concesso' || (f.tipo === 'occasione' && f.cosa === 'matto')) as { inN: number } | undefined;
    const n = /in (una|due|tre|quattro|cinque) moss/.exec(testo)?.[1];
    if (!m) errori.push('«matto» senza il fatto');
    else if (n && QUANTI[n] !== m.inN) errori.push('numero di mosse del matto sbagliato');
  }
  if (/già/.test(testo) && !ha('gia-attaccato')) errori.push('«già» senza il fatto');
  if (/senza difesa/.test(testo) && !fatti.some((f) => f.tipo === 'pezzo-preso' && f.difesa === 'nessuna')) errori.push('«senza difesa» senza il fatto');
  if (/non puoi riprendere/.test(testo) && !fatti.some((f) => f.tipo === 'pezzo-preso' && f.difesa === 'non-ripreso')) errori.push('«non puoi riprendere» senza il fatto');
  if (/dovevi riprendere/.test(testo) && !fatti.some((f) => f.tipo === 'occasione' && f.cosa === 'ripresa')) errori.push('ripresa senza il fatto');
  if (/(^| )perdi /.test(testo) && !ha('perdita-materiale')) errori.push('«perdi» senza il fatto');
  if (/guadagn/.test(testo) && !ha('perdita-materiale', 'occasione')) errori.push('guadagno senza il fatto');
  if (/più forte/.test(testo) && !ha('migliore')) errori.push('«più forte» senza il fatto');
  if (/decisivo/.test(testo) && !ha('vantaggio-decisivo')) errori.push('«decisivo» senza il fatto');
  if (/unico problema/.test(testo) && !ha('altro-problema')) errori.push('«non è l’unico problema» senza il fatto');

  // Case e nomi di pezzo: solo quelli dei fatti citati.
  const case_ = fatti.flatMap((f) => ('casa' in f ? [f.casa] : []));
  for (const c of testo.match(/(?<![\p{L}\p{N}])[a-h][1-8](?![\p{L}\p{N}])/gu) ?? []) if (!case_.includes(c)) errori.push(`casa ${c} non provata`);
  const pezzi = new Set<string>(fatti.flatMap((f) => {
    if (f.tipo === 'pezzo-preso') return [f.pezzo, f.con];
    if (f.tipo === 'gia-attaccato' || (f.tipo === 'occasione' && f.cosa === 'ripresa')) return [f.pezzo];
    const equivalente = /equivalente/.test(testo) ? ['p'] : [];
    if (f.tipo === 'perdita-materiale' && f.giocata) {
      const g = f.giocata;
      return [...Object.keys(g.poi.persi), ...Object.keys(g.poi.presi), ...(g.preso ? [g.preso] : []), ...(g.promosso ? [g.promosso, 'p'] : []), ...equivalente];
    }
    if (f.tipo === 'perdita-materiale' || (f.tipo === 'occasione' && f.cosa === 'materiale')) return [...Object.keys(f.persi), ...Object.keys(f.presi), ...equivalente];
    return [];
  }));
  const parole = testo.match(/\p{L}+/gu) ?? [];
  parole.forEach((w, i) => {
    const t = NOME_PEZZO[w];
    if (!t) return;
    if (!pezzi.has(t)) errori.push(`«${w}» senza un fatto che ne parli`);
    // «due pedoni»: la quantità deve comparire in un saldo.
    const n = QUANTI[parole[i - 1] ?? ''];
    if (n !== undefined && n > 1 && !/equivalente/.test(testo)
      && !fatti.flatMap((f) => (f.tipo === 'perdita-materiale' && f.giocata ? [f.giocata.poi] : 'persi' in f ? [f] : []))
        .some((s) => s.persi[t as 'p'] === n || s.presi[t as 'p'] === n)) errori.push(`quantità di «${w}» non provata`);
  });
  return errori;
}

/** Verifica di una spiegazione di un errore in partita: fatti veri, mosse legali, frasi sostenute, lunghezze. */
export function verificaPartita(
  s: { base: string; deep: string; fatti: readonly FattoPartita[] },
  x: IngressoPartita,
): { ok: boolean; issues: VerifyIssue[] } {
  const issues: VerifyIssue[] = [];
  const bad = (path: string, reason: string): void => void issues.push({ path, reason });
  try {
    s.fatti.forEach((f, i) => {
      const r = fattoPartita(f, x, s.fatti);
      if (r) bad(`facts[${i}]`, `${f.tipo}: ${r}`);
    });
    if (!s.fatti.some((f) => f.tipo === 'matto-concesso' || f.tipo === 'perdita-materiale' || f.tipo === 'occasione')) bad('facts', 'nessun motivo concreto');
    // È davvero un errore? Calo di almeno 0,2, o un matto concesso o mancato.
    const io = new Chess(`${x.p} 0 1`).turn() as Lato;
    const a = punteggio(x.prima);
    const b = x.dopo ? punteggio(x.dopo) : { cp: 0 };
    if (!a || !b) bad('', 'manca un punteggio');
    else if (vittoria(centi(a, io)) - vittoria(centi(b, io)) < 0.2 && !(b.vince && b.vince !== io) && !(a.vince === io && b.vince !== io)) bad('', 'la mossa non è un errore');
    // La base ha una frase in più solo per dire che il materiale non è tutto; l'approfondita aggiunge e può essere vuota.
    const extra = s.fatti.some((f) => f.tipo === 'altro-problema') ? 1 : 0;
    for (const [k, min, max] of [['base', 1, 2 + extra], ['deep', 0, 5]] as const) {
      const frasi = s[k].split(/(?<=\.)\s+/).filter((f) => f !== '');
      if (frasi.length < min || frasi.length > max) bad(k, `${frasi.length} frasi`);
      if (k === 'base') {
        for (const m of s[k].matchAll(/\[\[l:[PQ]:([^\]]+)\]\]/g)) if (m[1]!.split(' ').length > 6) bad(k, 'linea di più di sei semimosse nella base');
      }
      const libero = s[k].replace(/\[\[[^\]]*\]\]/g, ' ');
      const sciolta = findLooseMove(libero);
      if (sciolta) bad(k, `mossa "${sciolta}" fuori dal markup`);
      frasi.forEach((frase, i) => {
        for (const m of frase.matchAll(/\[\[l:([PQ]):([^\]]+)\]\]/g)) {
          try {
            dopoMosse(`${x.p} 0 1`, [...(m[1] === 'Q' ? [x.uci] : []), ...m[2]!.split(' ')]);
          } catch {
            bad(k, `linea illegale ${m[2]}`);
          }
        }
        const citati = [...frase.matchAll(/\[\[f:(\d+)\]\]/g)].map((m) => s.fatti[Number(m[1]) - 1]);
        if (citati.some((f) => !f)) bad(k, 'riferimento a un fatto che non esiste');
        for (const e of fraseSostenuta(frase, citati.filter((f): f is FattoPartita => !!f))) bad(`${k}[frase ${i + 1}]`, e);
      });
    }
  } catch (err) {
    bad('', `verifica impossibile: ${(err as Error).message}`);
  }
  return { ok: issues.length === 0, issues };
}
