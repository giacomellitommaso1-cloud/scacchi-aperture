// data:spiegazioni (V1-023, SPEC 3.5, 3.8 e 4.2): posizioni del lotto e spiegazioni automatiche delle mosse degli alberi pubblicati.
// Regola n.1: qui non c'è nessun testo. I fatti si ricavano dai dati (valutazioni, frequenze, aperture) e da chess.js; il testo lo
// compilano i modelli di `core/explain`, che riverificano ogni fatto. Dove i fatti non bastano: nessuna spiegazione (contata).
// Funzioni pure: niente file, niente rete.
import { applicaUci, attacchiDifese, caricaPosizione, centro, materiale, positionKey, sviluppo, uciToSan } from '../../src/core/chess';
import type { Lato } from '../../src/core/chess';
import { generaSpiegazione, verifyFact, wordScaleOf } from '../../src/core/explain';
import type { ExplainData, FattiSpiegazione, Lexicon } from '../../src/core/explain';
import type { Color, Evaluation, Explanation, Fact, Level, LevelStats, Opening, PositionRecord, RepertoireTree } from '../../src/core/model';
import { ERROR_MIN_ADVANTAGE_CP, SOUND_LOSS_CP } from '../../src/core/params';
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
  const linea = albero.key === undefined ? undefined : keyLineOf(aperture, albero.key);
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
export function materialeDellaLinea(base: string, valutazione: Evaluation): { line: string[]; side: Color; points: number } | undefined {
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
    return { line: pv.slice(0, n), side, points: Math.abs(d) };
  }
  return undefined;
}

/** Fatti statici di Q causati dalla mossa: nuovo attacco del pezzo mosso, pezzo mosso indifeso, pedone al centro, primo sviluppo, arrocco. */
export function staticiDellaMossa(p: string, q: string, uci: string, data: ExplainData): Extract<Fact, { type: 'statico' }>[] {
  const da = uci.slice(0, 2), a = uci.slice(2, 4);
  const mover = sideToMove(p);
  const lato: Lato = mover === 'w' ? 'bianco' : 'nero';
  const prima = attacchiDifese(fenDi(p));
  const dopo = attacchiDifese(fenDi(q));
  const pezzo = caricaPosizione(fenDi(q)).get(a as never);
  const out: Extract<Fact, { type: 'statico' }>[] = [];
  const valore: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  // Attacco nuovo: un pezzo avversario (non il re) che il pezzo mosso ora può catturare e prima no. Il più prezioso, poi la casa.
  const giaPrima = new Set(prima.filter((x) => x.attaccanti.includes(da)).map((x) => x.casa));
  const bersaglio = dopo
    .filter((x) => x.lato !== lato && x.pezzo !== 'k' && x.attaccanti.includes(a) && !giaPrima.has(x.casa))
    .filter((x) => pezzo !== undefined && (x.indifeso === true || valore[x.pezzo]! >= valore[pezzo.type]!))
    .sort((x, y) => valore[y.pezzo]! - valore[x.pezzo]! || ordina(x.casa, y.casa))[0];
  if (bersaglio) out.push({ type: 'statico', pos: q, kind: 'attacca', params: { da: a, a: bersaglio.casa } });
  const mio = dopo.find((x) => x.casa === a);
  if (mio && mio.pezzo !== 'k' && mio.attaccanti.length > 0 && mio.indifeso === true) out.push({ type: 'statico', pos: q, kind: 'indifeso', params: { casa: a } });
  if (pezzo?.type === 'p' && centro(fenDi(q))[lato].pedoni.includes(a)) out.push({ type: 'statico', pos: q, kind: 'centro', params: { lato, casa: a } });
  const s0 = sviluppo(fenDi(p))[lato].sviluppati, s1 = sviluppo(fenDi(q))[lato].sviluppati;
  if (s0 === 0 && s1 > 0) out.push({ type: 'statico', pos: q, kind: 'sviluppo', params: { lato, sviluppati: s1 } });
  if (pezzo?.type === 'k' && Math.abs(da.charCodeAt(0) - a.charCodeAt(0)) === 2) {
    const f: Extract<Fact, { type: 'statico' }> = { type: 'statico', pos: q, kind: 'arrocco', params: { lato, stato: 'ha-arroccato' } };
    if (verifyFact(f, data).ok) out.push(f); // serve la storia delle mosse (solo posizioni con nome): altrimenti niente
  }
  return out;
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
    fatti.frequenza = { type: 'frequenza', pos: p, level: c.level, uci, percent: (m.games / st.games) * 100 };
    src.add(st.src);
  }

  // Materiale e matto: solo sulle linee del motore, e solo se la mossa spiegata non è essa stessa una presa (sarebbe uno scambio).
  if (!cattura(fenP, uci)) {
    const base = errore ? q : p;
    const e = errore ? eQ : eP?.pvs[0]?.moves[0] === uci ? eP : undefined;
    if (e) {
      const mat = materialeDellaLinea(base, e);
      if (mat && (!errore || mat.side !== mover)) fatti.materiale = { type: 'materiale', base, line: mat.line, side: mat.side, points: mat.points };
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
    fatti.nomeTesto = op.nameIt ?? op.name;
    src.add(op.src);
  }
  const statici = staticiDellaMossa(p, q, uci, c.data);
  if (statici.length > 0) fatti.statici = statici;
  return { tipo: errore ? 'errore-avversario' : 'mossa', fatti, src: [...src].sort(ordina) };
}

/** Le mosse da spiegare di un albero: la mia mossa di ogni mio nodo e ogni mossa dell'avversario preparata. */
export function mosseDellAlbero(t: Pick<RepertoireTree, 'nodes'>): { pos: string; uci: string }[] {
  return t.nodes.flatMap((n) => [
    ...(n.my ? [{ pos: n.key, uci: n.my.uci }] : []),
    ...(n.opp ?? []).map((o) => ({ pos: n.key, uci: o.uci })),
  ]);
}

export type EsitoMossa = { ok: true; spiegazione: Explanation } | { ok: false; motivo: string };

export function spiegaMossa(p: string, uci: string, c: ContestoMossa, lessico: Lexicon): EsitoMossa {
  const f = fattiDellaMossa(p, uci, c);
  const r = generaSpiegazione(f.tipo, f.fatti, { pos: p, move: uci, data: c.data, lexicon: lessico, src: f.src });
  return r.ok ? { ok: true, spiegazione: r.spiegazione } : { ok: false, motivo: r.motivo };
}
