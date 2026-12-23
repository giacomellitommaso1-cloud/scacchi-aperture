// data:spiegazioni (V1-023, SPEC 3.5, 3.8 e 4.2): posizioni del lotto e spiegazioni automatiche delle mosse degli alberi pubblicati.
// Regola n.1: qui non c'è nessun testo. I fatti si ricavano dai dati (valutazioni, frequenze, aperture) e da chess.js; il testo lo
// compilano i modelli di `core/explain`, che riverificano ogni fatto. Dove i fatti non bastano: nessuna spiegazione (contata).
// Funzioni pure: niente file, niente rete.
import { applicaUci, materiale, positionKey, uciToSan } from '../../src/core/chess';
import { difesaDi } from '../../src/core/explain/difesa';
import { saldoQuiete } from '../../src/core/explain/quiete';
import { distaccoDi, effettiDellaMossa, generaSpiegazione, wordScaleOf } from '../../src/core/explain';
import type { ExplainData, FattiSpiegazione, Lexicon, Punizione } from '../../src/core/explain';
import type { Color, Evaluation, Explanation, Fact, Level, LevelStats, Opening, PositionRecord, RepertoireTree } from '../../src/core/model';
import { ERROR_MIN_ADVANTAGE_CP, MIN_GAMES_MOVE, MIN_GAMES_POSITION, SOUND_LOSS_CP } from '../../src/core/params';
import { buildTree, keyLineOf, lineScore, povScore, sideToMove, usableEval } from '../../src/core/repertoire';
import type { TreeDataProvider } from '../../src/core/repertoire';
import { jsonStabile } from './segreti';

const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const fenDi = (key: string): string => `${key} 0 1`;
/** Semimosse esaminate al massimo per dire che una linea cambia il materiale. */
const MAX_SEMIMOSSE_MATERIALE = 8;
const MAX_MATTO = 10;

// ---- Posizioni che servono agli alberi --------------------------------------------------------------------------------
/** Chiavi chieste a `buildTree` per ricostruire un albero pubblicato (le stesse che chiederà il validatore V5). */
export async function chiaviDellAlbero(
  albero: RepertoireTree, aperture: readonly Opening[], dati: TreeDataProvider,
): Promise<{ stats: Set<string>; valutazioni: Set<string> }> {
  const stats = new Set<string>();
  const valutazioni = new Set<string>();
  const linea = albero.key === undefined ? undefined : keyLineOf(aperture, albero.key, albero.color, albero.firstMove);
  if (linea === undefined) throw new Error(`Albero ${albero.id}: chiave assente dalle aperture`);
  const registra: TreeDataProvider = {
    stats: (k, f) => { stats.add(k); return dati.stats(k, f); },
    valutazione: (k) => { valutazioni.add(k); return dati.valutazione(k); },
    nomi: (k) => dati.nomi(k),
    ...(dati.filtrata ? { filtrata: (k: string) => dati.filtrata!(k) } : {}),
  };
  const r = await buildTree({
    color: albero.color, level: albero.level, key: albero.key!, keyLine: linea,
    ...(albero.firstMove !== undefined ? { firstMove: albero.firstMove } : {}),
  }, registra);
  if (r.stato !== 'completo') throw new Error(`Albero ${albero.id}: con i dati di oggi è ${r.stato}: rilancia data:repertori`);
  if (jsonStabile(r.tree!.nodes) !== jsonStabile(albero.nodes)) throw new Error(`Albero ${albero.id}: diverso da quello nel file: rilancia data:repertori`);
  return { stats, valutazioni };
}

/** Id delle aperture per posizione finale, nell'ordine (linea più corta, poi nome, poi id). */
export function aperturePerPosizione(aperture: readonly Opening[]): Map<string, Opening[]> {
  const m = new Map<string, Opening[]>();
  for (const o of aperture) m.set(o.key, [...(m.get(o.key) ?? []), o]);
  for (const l of m.values()) l.sort((a, b) => a.uci.length - b.uci.length || ordina(a.name, b.name) || ordina(a.id, b.id));
  return m;
}

/** Record di una posizione: solo ciò che c'è (statistiche per livello, valutazione usabile, aperture con nome). */
export function record(
  key: string, stats: Partial<Record<Level, LevelStats>>, evals: ReadonlyMap<string, Evaluation>, nomi: ReadonlyMap<string, readonly Opening[]>,
): PositionRecord {
  const e = evals.get(key);
  const op = nomi.get(key);
  return {
    key,
    ...(op && op.length > 0 ? { openings: op.map((o) => o.id).sort(ordina) } : {}),
    ...(Object.keys(stats).length > 0 ? { stats } : {}),
    ...(usableEval(e) ? { eval: e } : {}),
  };
}

// ---- Fatti di una mossa ------------------------------------------------------------------------------------------------
export interface ContestoMossa {
  data: ExplainData;
  /** Aperture per posizione (per il nome di Q). */
  nomi: ReadonlyMap<string, readonly Opening[]>;
  level: Level;
}

const netto = (fen: string, side: Color): number => {
  const m = materiale(fen);
  return side === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
};
const cattura = (fen: string, uci: string): boolean => /[x=]/.test(uciToSan(fen, uci));

/**
 * Cambio di materiale lungo la prima linea del motore da `base`: la linea più corta che finisce «tranquilla», il cui saldo resta uguale in
 * tutti i punti tranquilli successivi e dopo la quale chi guadagna è davvero avanti (una semplice ricattura non è «vincere»). In più la
 * valutazione di `base` deve dare a chi guadagna almeno `ERROR_MIN_ADVANTAGE_CP`: un pedone che il motore considera compensato (gambetto,
 * presa temporanea oltre la fine della linea) non si presenta come «vinto».
 */
export function materialeDellaLinea(base: string, valutazione: Evaluation): { line: string[]; side: Color; points: number; minimo?: true } | undefined {
  const pv = valutazione.pvs[0]!.moves;
  const punteggio = lineScore(valutazione.pvs[0]!);
  if (punteggio === undefined) return undefined;
  const fens = [fenDi(base)];
  for (const m of pv) fens.push(applicaUci(fens[fens.length - 1]!, m));
  const delta = (n: number): number => netto(fens[n]!, 'w') - netto(fens[0]!, 'w');
  const tranquilli: number[] = [];
  for (let n = 1; n < pv.length; n++) if (!cattura(fens[n]!, pv[n]!)) tranquilli.push(n);
  for (const n of tranquilli) {
    if (n > MAX_SEMIMOSSE_MATERIALE) break;
    const d = delta(n);
    if (d === 0 || tranquilli.length < 2) continue;
    const dopo = tranquilli.filter((x) => x > n);
    if (dopo.length === 0 || dopo.some((x) => delta(x) !== d)) continue;
    const side: Color = d > 0 ? 'w' : 'b';
    if (netto(fens[n]!, side) <= 0 || povScore(punteggio, side) < ERROR_MIN_ADVANTAGE_CP) continue;
    // Se alla fine della linea restano prese possibili che cambiano il conto, la quantità non si dice (e senza guadagno, niente).
    const quiete = saldoQuiete(fens[n]!, side) - netto(fens[0]!, side);
    if (!(quiete > 0)) return undefined;
    const punti = Math.min(Math.abs(d), quiete);
    return { line: pv.slice(0, n), side, points: punti, ...(quiete !== Math.abs(d) ? { minimo: true as const } : {}) };
  }
  return undefined;
}

/**
 * La punizione di un errore (V1-077): la prima mossa del motore da `q` è una presa e, in ogni punto delle prime semimosse della
 * linea, chi prende resta avanti di materiale rispetto a `q` (uno scambio alla pari non passa). Il saldo dichiarato è quello del
 * primo punto «tranquillo» ed è il minimo di quelle semimosse. La valutazione deve dare a chi prende almeno `ERROR_MIN_ADVANTAGE_CP`.
 */
export function punizioneDi(
  q: string, valutazione: Evaluation, effettiRisposta: readonly Extract<Fact, { type: 'effetto' }>[], presaPrima: Extract<Fact, { type: 'effetto' }> | undefined,
): Punizione | undefined {
  const presa = effettiRisposta.find((f) => f.kind === 'cattura');
  const punteggio = lineScore(valutazione.pvs[0]!);
  const side = sideToMove(q);
  if (!presa || punteggio === undefined || povScore(punteggio, side) < ERROR_MIN_ADVANTAGE_CP) return undefined;
  const pv = valutazione.pvs[0]!.moves;
  if (pv[0] !== presa.uci) return undefined;
  const fens = [fenDi(q)];
  for (const m of pv.slice(0, MAX_SEMIMOSSE_MATERIALE + 1)) fens.push(applicaUci(fens[fens.length - 1]!, m));
  const saldi = fens.slice(1, MAX_SEMIMOSSE_MATERIALE + 1).map((f) => netto(f, side) - netto(fens[0]!, side));
  const minimo = Math.min(...saldi);
  if (!(minimo > 0)) return undefined;
  let n = 1;
  while (n < fens.length - 1 && n < pv.length && /[x=]/.test(uciToSan(fens[n]!, pv[n]!))) n++;
  if (saldi[n - 1] !== minimo) return undefined;
  const casa = presa.params['casa']!;
  const d = difesaDi(fenDi(q), casa);
  // Con le prese ancora possibili alla fine della linea la quantità non è certa: resta solo «guadagna materiale».
  const quiete = saldoQuiete(fens[n]!, side) - netto(fens[0]!, side);
  if (!(quiete > 0)) return undefined;
  const punti = Math.min(minimo, quiete);
  return {
    cattura: presa,
    materiale: { type: 'materiale', base: q, line: pv.slice(0, n), side, points: punti, ...(quiete !== minimo ? { minimo: true as const } : {}) },
    ...(d && d.difensori.length === 0 && d.senzaRicattura.length > 0 ? { indifeso: { type: 'statico', pos: q, kind: 'indifeso', params: { casa } } } : {}),
    ...(presaPrima ? { presaPrima } : {}),
  };
}

/**
 * Il solo fatto statico che resta (V1-075: attacchi, centro, sviluppo e arrocco sono diventati effetti della mossa): il pezzo mosso
 * si può prendere senza ricattura (senza difensori, oppure con difensori che non possono riprendere).
 */
export function staticiDellaMossa(q: string, uci: string): Extract<Fact, { type: 'statico' }>[] {
  const a = uci.slice(2, 4);
  const d = difesaDi(fenDi(q), a);
  const presa = d?.senzaRicattura[0];
  if (!d || !presa) return [];
  return d.difensori.length === 0 ? [{ type: 'statico', pos: q, kind: 'indifeso', params: { casa: a } }]
    : [{ type: 'statico', pos: q, kind: 'non-ripreso', params: { casa: a, da: presa.da, motivo: presa.motivo } }];
}

const fattoValutazione = (pos: string, e: Evaluation): Extract<Fact, { type: 'valutazione' }> | undefined => {
  const s = lineScore(e.pvs[0])!;
  const b = wordScaleOf(povScore(s, 'w'));
  if (b !== undefined) return { type: 'valutazione', pos, side: 'w', scale: b };
  const n = wordScaleOf(povScore(s, 'b'));
  return n === undefined ? undefined : { type: 'valutazione', pos, side: 'b', scale: n };
};

export interface FattiMossa { tipo: 'mossa' | 'errore-avversario'; fatti: FattiSpiegazione; src: string[] }

/** Fatti e tipo della spiegazione di `uci` giocata da `p`: errore se perde più di `SOUND_LOSS_CP` rispetto alla migliore. */
export function fattiDellaMossa(p: string, uci: string, c: ContestoMossa): FattiMossa {
  const fenP = fenDi(p);
  const q = positionKey(applicaUci(fenP, uci));
  const mover = sideToMove(p);
  const recP = c.data.position(p);
  const eP = usableEval(recP?.eval) ? recP!.eval! : undefined;
  const eQ0 = c.data.position(q)?.eval;
  const eQ = usableEval(eQ0) ? eQ0 : undefined;

  let perdita: number | undefined;
  if (eP) {
    const pv = eP.pvs.find((x) => x.moves[0] === uci);
    const dopo = pv && lineScore(pv) !== undefined ? pv : eQ?.pvs[0];
    const s = dopo ? lineScore(dopo) : undefined;
    if (s !== undefined) perdita = povScore(lineScore(eP.pvs[0])!, mover) - povScore(s, mover);
  }
  const errore = perdita !== undefined && perdita > SOUND_LOSS_CP;
  const fatti: FattiSpiegazione = {};
  const src = new Set<string>();
  if (eP) src.add(eP.src);
  if (eQ) src.add(eQ.src);
  if (errore) fatti.perdita = { type: 'perdita', pos: p, uci, minCp: Math.floor(perdita!) };

  if (eQ) {
    const v = fattoValutazione(q, eQ);
    if (v) fatti.valutazione = v;
  }
  if (errore && eQ?.pvs[0]?.moves[0] !== undefined) fatti.migliore = { type: 'migliore', pos: q, uci: eQ.pvs[0].moves[0] };
  else if (!errore && eP?.pvs[0]?.moves[0] !== undefined) fatti.migliore = { type: 'migliore', pos: p, uci: eP.pvs[0].moves[0] };

  const st = recP?.stats?.[c.level];
  const m = st?.moves.find((x) => x.uci === uci);
  if (st && m && st.games > 0) {
    const top = !errore && st.games >= MIN_GAMES_POSITION && st.moves.every((x) => x.uci === uci || x.games < m.games);
    fatti.frequenza = { type: 'frequenza', pos: p, level: c.level, uci, percent: (m.games / st.games) * 100, ...(top ? { top: true as const } : {}) };
    src.add(st.src);
  }

  // Materiale e matto: solo sulle linee del motore, e solo se la mossa spiegata non è essa stessa una presa (sarebbe uno scambio).
  if (!cattura(fenP, uci)) {
    const base = errore ? q : p;
    const e = errore ? eQ : eP?.pvs[0]?.moves[0] === uci ? eP : undefined;
    if (e) {
      const mat = materialeDellaLinea(base, e);
      if (mat && (!errore || mat.side !== mover)) fatti.materiale = { type: 'materiale', base, ...mat };
    }
  }
  const mate = eQ?.pvs[0]?.mate;
  if (typeof mate === 'number' && mate !== 0 && Math.abs(mate) <= MAX_MATTO) {
    const side: Color = mate > 0 ? 'w' : 'b';
    if (errore ? side !== mover : side === mover) fatti.matto = { type: 'matto', base: q, side, inN: Math.abs(mate) };
  }

  const op = c.nomi.get(q)?.[0];
  if (op) {
    fatti.nome = { type: 'nome', pos: q, openingId: op.id };
    // Nome tutto italiano oppure tutto in inglese: mai misti.
    fatti.nomeTesto = op.nameIt ?? op.name;
    src.add(op.src);
  }
  const statici = staticiDellaMossa(q, uci);
  if (statici.length > 0) fatti.statici = statici;
  const effetti = effettiDellaMossa(p, uci);
  if (effetti.length > 0) fatti.effetti = effetti;
  if (!errore) {
    // Confronto con la prima scelta (o, se la mossa è la prima, con la seconda).
    const a = eP?.pvs[0]?.moves[0];
    const b = a === uci ? eP?.pvs[1]?.moves[0] : uci;
    if (eP && a !== undefined && b !== undefined) {
      const distacco = distaccoDi(c.data, p, eP, b);
      if (distacco) fatti.confronto = { type: 'confronto', pos: p, a, b, distacco, secondo: eP.pvs[1]?.moves[0] === b };
    }
    // Dopo la mossa: la risposta più giocata della fascia (una sola, con un campione sufficiente) e quella del motore.
    const sq = c.data.position(q)?.stats?.[c.level];
    const [primo, secondo] = [...(sq?.moves ?? [])].sort((x, y) => y.games - x.games || ordina(x.uci, y.uci));
    if (sq && primo && sq.games >= MIN_GAMES_POSITION && primo.games >= MIN_GAMES_MOVE && primo.games > (secondo?.games ?? 0)) {
      fatti.rispostaFrequente = { type: 'frequenza', pos: q, level: c.level, uci: primo.uci, percent: (primo.games / sq.games) * 100, top: true };
      src.add(sq.src);
    }
    const r = eQ?.pvs[0]?.moves[0];
    if (r !== undefined) {
      fatti.risposta = { type: 'migliore', pos: q, uci: r };
      const cose = effettiDellaMossa(q, r);
      if (cose.length > 0) fatti.effettiRisposta = cose;
    }
  }
  if (errore && fatti.migliore) {
    const risposta = effettiDellaMossa(q, fatti.migliore.uci);
    if (risposta.length > 0) fatti.effettiRisposta = risposta;
    const pun = eQ ? punizioneDi(q, eQ, risposta, cattura(fenP, uci) ? effetti.find((f) => f.kind === 'cattura') : undefined) : undefined;
    if (pun) fatti.punizione = pun;
  }
  return { tipo: errore ? 'errore-avversario' : 'mossa', fatti, src: [...src].sort(ordina) };
}

/** Le mosse da spiegare di un albero: la mia mossa di ogni mio nodo e ogni mossa dell'avversario preparata. */
export function mosseDellAlbero(t: Pick<RepertoireTree, 'nodes'>): { pos: string; uci: string }[] {
  return t.nodes.flatMap((n) => [
    ...(n.my ? [{ pos: n.key, uci: n.my.uci }] : []),
    ...(n.opp ?? []).map((o) => ({ pos: n.key, uci: o.uci })),
  ]);
}

export type EsitoMossa = { ok: true; spiegazione: Explanation; frasiRifiutate: number } | { ok: false; motivo: string };

export function spiegaMossa(p: string, uci: string, c: ContestoMossa, lessico: Lexicon): EsitoMossa {
  const f = fattiDellaMossa(p, uci, c);
  const r = generaSpiegazione(f.tipo, f.fatti, { pos: p, move: uci, data: c.data, lexicon: lessico, src: f.src });
  return r.ok ? { ok: true, spiegazione: r.spiegazione, frasiRifiutate: r.frasiRifiutate } : { ok: false, motivo: r.motivo };
}
