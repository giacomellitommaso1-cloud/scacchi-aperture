// Costruzione unica dell'albero di un repertorio (SPEC 3.6.2-3.6.5, V1-066). Funzione pura: nessun Node, DOM o rete.
// I dati arrivano da un fornitore iniettato (frequenze, valutazioni, nomi d'apertura); la usano la pipeline (`data:grafo`,
// `data:repertori`), il validatore (V5) e l'app quando l'utente cambia una mossa.
//
// Scelta asincrona: nel browser le frequenze e le valutazioni stanno in file che si caricano su richiesta; ogni metodo del
// fornitore può quindi restituire un valore o una Promise. A parità di dati il risultato è identico (nessun caso, nessun orologio).
// Regola n.1: un dato che manca ferma l'albero in quel punto (foglia `analisi-non-disponibile`) e finisce tra i pendenti; mai uno zero.
import { applicaUci, contaMosseLegali, positionKey, uciToSan } from '../chess';
import type { Color, Evaluation, Level, LevelStats, Opening, RepertoireTree, TreeNode } from '../model/types';
import { EXPLORER_MOVES_REQUESTED, MIN_EVAL_DEPTH, MIN_PVS_MY_POSITION, WRONG_MOVE_MIN_FREQ } from '../params';
import { computeMetrics, toTreeMetrics } from './metrics';
import type { KeyStep, MetricName, TreeMetricsResult } from './metrics';
import { atLeast } from './num';
import { oppRulesForLevel, opponentErrorKind, selectOpponentMoves } from './opponent';
import type { AfterData } from './opponent';
import { chooseMyMove } from './mine';
import { moveFreq } from './reach';
import { sideToMove, usableEval } from './score';
import { clampMaxMoves, clampToleranceCp } from './tolerance';

export const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const byGamesThenUci = (a: { uci: string; games: number }, b: { uci: string; games: number }): number => b.games - a.games || cmp(a.uci, b.uci);

type MaybePromise<T> = T | Promise<T>;

/** Fornitore dei dati di un albero (un livello). Nessun metodo inventa: se non sa, dice `null` o `undefined`. */
export interface TreeDataProvider {
  /** Frequenze della posizione al livello dell'albero; `null` se non ci sono (o non sono state scaricate). */
  stats(key: string, fen: string): MaybePromise<LevelStats | null>;
  /** Valutazione nota della posizione, con fonte e profondità. */
  valutazione(key: string): MaybePromise<Evaluation | undefined>;
  /** Nomi (da `chess-openings`) delle aperture che finiscono in quella posizione. */
  nomi(key: string): MaybePromise<readonly string[]>;
  /** Vero se le frequenze vengono da un checkpoint filtrato (mosse rare tolte): l'assenza di una mossa non vuol dire zero. Predefinito: falso. */
  filtrata?(key: string): boolean;
}

export interface BuildTreeOptions {
  color: Color;
  level: Level;
  /** Nome inglese della chiave d'apertura (famiglia o variante di primo livello, come in `chess-openings`). Con `keyLine`. */
  key?: string;
  /** Linea più corta della chiave (UCI) dalla posizione iniziale: finisce con una mossa del mio colore. */
  keyLine?: readonly string[];
  /** Negli alberi del Nero: alla radice l'avversario gioca solo questa mossa. */
  firstMove?: string;
  maxMoves?: number;
  toleranceCp?: number;
  /** Mosse scelte dall'utente: chiave di posizione -> UCI (regola 2 di SPEC 3.6.3). */
  userChoices?: Readonly<Record<string, string>>;
  id?: string;
  /** Posizione di partenza (predefinita: la posizione iniziale; la radice dell'albero è sempre la posizione iniziale). */
  fen?: string;
}

/** Una mia posizione `padre` dove la fascia gioca la mossa `w` diversa dalla mia `mia` (soglia `WRONG_MOVE_MIN_FREQ`). */
export interface VoceC4 {
  padre: string; mia: string; w: string; key: string; fen: string; reach: number; freq: number; games: number;
}
/** Una mia posizione con la mia mossa scelta e le sue statistiche; `null` = dato non noto (denominatore della quota C4, SPEC 3.10). */
export interface MiaPosizione { padre: string; mia: string; partitePadre: number | null; partiteMia: number | null }

export type MotivoNonIdonea =
  | 'mossa-fuori-tolleranza' // una mia mossa della chiave non è tra i candidati entro la tolleranza
  | 'mossa-non-scelta' // è candidata ma la regola «punizione» ha scelto un'altra mossa
  | 'mossa-avversario-non-inclusa' // una mossa dell'avversario sulla linea della chiave non entra nell'albero
  | 'frequenza-non-nota' // una mia mossa della chiave non ha una frequenza nemmeno nella risposta senza filtro (oltre le 20 mosse, o posizione senza partite): non si può mai conoscere
  | 'profondita'; // la profondità massima ferma la linea prima della chiave

export interface NonIdonea { motivo: MotivoNonIdonea; ply: number; uci: string }

/** Una metrica (o l'albero) che non si calcola anche con tutti i dati: serve una decisione, non altro scaricamento. */
export interface NonCalcolabile { metrica: MetricName | 'albero'; motivo: string }

export interface PendentiAlbero {
  /** Valutazioni che servono e mancano (o sono troppo poco profonde): chiave -> linee richieste, in ordine di chiave. */
  valutazioni: [string, number][];
  /** Posizioni di cui servono le frequenze, in ordine di chiave. */
  frequenze: string[];
}

export interface BuildTreeResult {
  /**
   * `non-idonea`: la chiave non raggiunge la sua posizione, o una sua mossa non ha una frequenza conoscibile (nessuna metrica).
   * `incompleto`: ci sono dati da ottenere (almeno un pendente). `non-calcolabile`: nessun dato da ottenere, ma una metrica
   * non si calcola (ragione in `nonCalcolabile`, presa da `metrics`). Mai `incompleto` senza pendenti.
   */
  stato: 'completo' | 'incompleto' | 'non-calcolabile' | 'non-idonea';
  nonIdonea?: NonIdonea;
  nonCalcolabile?: NonCalcolabile[];
  /** Albero di SPEC 3.6.5: solo se la chiave è raggiunta e tutte le metriche sono calcolabili. */
  tree?: RepertoireTree;
  nodes: TreeNode[];
  /** FEN di ogni nodo (stesso indice di `nodes`). */
  fens: string[];
  metrics?: TreeMetricsResult;
  pendenti: PendentiAlbero;
  /** Posizioni `P+m` valutate per decidere (non sono nodi dell'albero se la mossa non entra): chiave -> FEN. */
  appoggio: Map<string, string>;
  c4: VoceC4[];
  /** Tutte le mie posizioni con una mossa scelta, anche senza mosse sopra soglia. */
  mie: MiaPosizione[];
  /** Mie posizioni rimaste senza mossa per un dato mancante. */
  mieSenzaMossa: number;
}

/**
 * Linea più corta (parità: ordine alfabetico delle mosse UCI) tra le aperture il cui nome o la cui famiglia è `key`.
 * Con `color` contano solo le linee che finiscono con una mossa di quel colore, con `firstMove` solo quelle che cominciano così
 * (V1-073: un nome può avere una chiave del Bianco e una del Nero, per esempio `King's Pawn Game`).
 */
export function keyLineOf(
  aperture: readonly Pick<Opening, 'name' | 'family' | 'uci'>[], key: string, color?: Color, firstMove?: string,
): string[] | undefined {
  let best: string[] | undefined;
  for (const o of aperture) {
    if (o.family !== key && o.name.split(',')[0] !== key) continue;
    if (o.uci.length === 0) continue;
    if (color !== undefined && (o.uci.length % 2 === 1) !== (color === 'w')) continue;
    if (firstMove !== undefined && o.uci[0] !== firstMove) continue;
    if (best === undefined || o.uci.length < best.length || (o.uci.length === best.length && o.uci.join(' ') < best.join(' '))) best = o.uci;
  }
  return best;
}

/**
 * Partite di una mossa in una posizione, o `undefined` se non si sa. Mossa elencata: le sue partite. Non elencata:
 * zero solo se `otherGames` è 0 (tutte le partite sono nelle mosse elencate) oppure se la risposta è grezza dell'explorer
 * e ha meno di 20 mosse (elenco completo). Da un checkpoint filtrato o con 20 mosse l'assenza vuol dire «non nota».
 * `filtrata` = la risposta può avere mosse tolte (checkpoint).
 */
export function partiteMossa(s: LevelStats, uci: string, filtrata: boolean): number | undefined {
  const m = s.moves.find((x) => x.uci === uci);
  if (m) return m.games;
  if (s.otherGames === 0) return 0;
  if (!filtrata && s.moves.length < EXPLORER_MOVES_REQUESTED) return 0;
  return undefined;
}

const slug = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
/** Identificativo di un albero: colore e livello, nome della chiave, prima mossa del Bianco (alberi del Nero). */
export const idAlbero = (color: Color, level: Level, key: string, firstMove?: string): string => `${color}${level}-${slug(key)}${firstMove ? `-${firstMove}` : ''}`;

interface Interno {
  fen: string;
  /** Mie mosse già giocate fino a qui. */
  mie: number;
  onMain: boolean;
  /** Il cammino dalla radice coincide con la linea della chiave. */
  sullaLinea: boolean;
  mancaDato: boolean;
  /** Mosse dell'avversario con campione e copertura sufficienti ma senza dati per decidere. */
  mancanti: string[];
  /** Mosse candidate (entro la tolleranza) nella mia posizione. */
  candidati?: string[];
}

/** Nomi di aperture che per il Nero fanno pensare a una mossa del Bianco. */
const NOMI_DEL_BIANCO: ReadonlySet<string> = new Set(["King's Pawn Game", "Queen's Pawn Game"]);

/** «Rispondere 1...e5 a 1.e4»: solo per il Nero e solo per quei nomi; dalle prime due mosse della linea della chiave, senza inventare nomi. */
export function etichettaNero(color: Color, key: string | undefined, keyLine: readonly string[]): string | undefined {
  const [bianco, nero] = keyLine;
  if (color !== 'b' || key === undefined || !NOMI_DEL_BIANCO.has(key) || bianco === undefined || nero === undefined) return undefined;
  const fen = `${INITIAL_FEN}`;
  return `Rispondere 1...${uciToSan(applicaUci(fen, bianco), nero)} a 1.${uciToSan(fen, bianco)}`;
}

export async function buildTree(o: BuildTreeOptions, dati: TreeDataProvider): Promise<BuildTreeResult> {
  const fen0 = o.fen ?? INITIAL_FEN;
  const keyLine = o.keyLine ?? [];
  if ((o.key === undefined) !== (o.keyLine === undefined)) throw new Error('key e keyLine vanno indicate insieme');
  if (o.keyLine !== undefined && (o.keyLine.length === 0 || (o.keyLine.length % 2 === 1) !== (o.color === 'w'))) {
    throw new Error('la linea della chiave deve finire con una mossa del mio colore');
  }
  if (o.color === 'b' && o.firstMove !== undefined && o.keyLine !== undefined && o.firstMove !== o.keyLine[0]) {
    throw new Error('firstMove deve essere la prima mossa della linea della chiave');
  }
  const maxMoves = clampMaxMoves(o.maxMoves);
  const toleranceCp = clampToleranceCp(o.toleranceCp);
  const rules = oppRulesForLevel(o.level, maxMoves);
  const nodes: TreeNode[] = [{ key: positionKey(fen0), ply: 0, reach: 1, main: true }];
  const ints: Interno[] = [{ fen: fen0, mie: 0, onMain: true, sullaLinea: o.key !== undefined, mancaDato: false, mancanti: [] }];
  const appoggio = new Map<string, string>();
  const c4: VoceC4[] = [];
  const mie: MiaPosizione[] = [];
  const richieste = new Map<string, number>();
  const frequenze = new Set<string>();
  let mieSenzaMossa = 0;
  const chiedi = (key: string, linee: number): void => { richieste.set(key, Math.max(richieste.get(key) ?? 0, linee)); };
  const filtrata = (k: string): boolean => dati.filtrata?.(k) ?? false;
  // Piccola cache dentro la costruzione: la stessa posizione si chiede più volte (C4, avversario, passi della chiave).
  // Il fornitore può comunque avere una sua cache (nel browser conviene: legge file su richiesta).
  const cacheStats = new Map<string, LevelStats | null>();
  const stats = async (key: string, fen: string): Promise<LevelStats | null> => {
    if (cacheStats.has(key)) return cacheStats.get(key)!;
    const s = await dati.stats(key, fen);
    const r = s === null || s === undefined ? null : s;
    if (r === null) frequenze.add(key);
    cacheStats.set(key, r);
    return r;
  };
  const figlio = (i: number, uci: string, reach: number, mie_: number, onMain: boolean): void => {
    const n = nodes[i]!;
    const p = ints[i]!;
    const fen = applicaUci(p.fen, uci);
    nodes.push({ key: positionKey(fen), ply: n.ply + 1, reach, parent: i, via: uci, ...(onMain ? { main: true as const } : {}) });
    ints.push({ fen, mie: mie_, onMain, sullaLinea: p.sullaLinea && n.ply < keyLine.length && keyLine[n.ply] === uci, mancaDato: false, mancanti: [] });
  };

  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i]!;
    const p = ints[i]!;
    if (sideToMove(n.key) === o.color) {
      // ---- tocca a me
      const legali = contaMosseLegali(p.fen);
      if (legali === 0) { n.leaf = 'copertura'; continue; }
      const e = await dati.valutazione(n.key);
      if (!usableEval(e, MIN_EVAL_DEPTH) || e.pvs.length < Math.min(MIN_PVS_MY_POSITION, legali)) {
        chiedi(n.key, Math.min(MIN_PVS_MY_POSITION, legali));
        n.leaf = 'analisi-non-disponibile'; p.mancaDato = true; mieSenzaMossa++;
        continue;
      }
      const errore = n.parent === undefined ? 'no' : opponentErrorKind(await dati.valutazione(nodes[n.parent]!.key), e, n.via!, o.color);
      // Identità (SPEC 3.6.3, regola 3 precisata): sulla linea della chiave la sua mossa successiva; altrove il nome.
      const sullaLineaPrima = p.sullaLinea && n.ply < keyLine.length;
      const nomiDopo = new Map<string, readonly string[]>();
      if (o.key !== undefined && !sullaLineaPrima) {
        for (const pv of e.pvs) {
          const u = pv.moves[0];
          if (u === undefined || nomiDopo.has(u)) continue;
          nomiDopo.set(u, await dati.nomi(positionKey(applicaUci(p.fen, u))));
        }
      }
      // Le analisi delle posizioni dopo una mossa si leggono solo se la scelta le chiede (V2-018): poi si sceglie di nuovo.
      const lineeDopo = new Map<string, readonly string[] | undefined>();
      const daLeggere = new Set<string>();
      const scegli = () => chooseMyMove({
        myColor: o.color, evalP: e, fen: p.fen, opponentError: errore, toleranceCp,
        ...(o.userChoices?.[n.key] !== undefined ? { userChoice: o.userChoices[n.key]! } : {}),
        ...(sullaLineaPrima ? { keyLineNext: keyLine[n.ply]! } : {}),
        ...(o.key !== undefined && !sullaLineaPrima ? { identityKey: o.key, namesAfter: (u: string) => nomiDopo.get(u) ?? [], lineAfter: (u: string) => {
          if (!lineeDopo.has(u)) daLeggere.add(u);
          return lineeDopo.get(u);
        } } : {}),
      });
      let scelta = scegli();
      while (daLeggere.size > 0) {
        for (const u of daLeggere) {
          const dopo = await dati.valutazione(positionKey(applicaUci(p.fen, u)));
          lineeDopo.set(u, usableEval(dopo, MIN_EVAL_DEPTH) ? dopo.pvs[0]!.moves : undefined);
        }
        daLeggere.clear();
        scelta = scegli();
      }
      if (!scelta.ok) { n.leaf = scelta.leaf; p.mancaDato = true; mieSenzaMossa++; continue; }
      p.candidati = scelta.candidates.map((c) => c.uci);
      n.my = { uci: scelta.uci, rule: scelta.rule };
      figlio(i, scelta.uci, n.reach, p.mie + 1, p.onMain);
      // ---- C4: ogni mossa frequente della fascia diversa dalla mia
      const s = await stats(n.key, p.fen);
      const mia = s && s.games > 0 ? partiteMossa(s, scelta.uci, filtrata(n.key)) : undefined;
      mie.push({ padre: n.key, mia: scelta.uci, partitePadre: s && s.games > 0 ? s.games : null, partiteMia: mia ?? null });
      if (s && s.games > 0) {
        for (const m of s.moves.slice().sort(byGamesThenUci)) {
          if (m.uci === scelta.uci || m.games < WRONG_MOVE_MIN_FREQ.games || !atLeast(m.games * 100 / s.games, WRONG_MOVE_MIN_FREQ.percent)) continue;
          const f = applicaUci(p.fen, m.uci);
          c4.push({ padre: n.key, mia: scelta.uci, w: m.uci, key: positionKey(f), fen: f, reach: n.reach, freq: moveFreq(m.games, s.games), games: m.games });
        }
      }
      continue;
    }
    // ---- tocca all'avversario
    const sAll = await stats(n.key, p.fen);
    if (sAll === null) p.mancaDato = true; // frequenze assenti: non si sa se la posizione è «rara»
    // Radice degli alberi del Nero: si considera solo `firstMove` (le altre prime mosse hanno un loro albero).
    const soloPrima = n.ply === 0 && o.firstMove !== undefined;
    const s = soloPrima && sAll ? { ...sAll, moves: sAll.moves.filter((m) => m.uci === o.firstMove) } : sAll;
    const evalP = await dati.valutazione(n.key);
    if (!usableEval(evalP, MIN_EVAL_DEPTH)) chiedi(n.key, 1);
    const after: Record<string, AfterData> = {};
    if (s && s.games >= rules.minGamesPosition) {
      for (const m of s.moves) {
        const freq = moveFreq(m.games, s.games);
        const coperta = atLeast(freq, rules.freqMin) && atLeast(n.reach * freq, rules.coverageMin);
        if (m.games < rules.minGamesMove || !(coperta || p.onMain)) continue;
        const f = applicaUci(p.fen, m.uci);
        const k = positionKey(f);
        appoggio.set(k, f);
        const ev = await dati.valutazione(k);
        if (!usableEval(ev, MIN_EVAL_DEPTH)) chiedi(k, 1);
        const sf = await stats(k, f);
        const piu = sf && sf.games > 0 ? sf.moves.slice().sort(byGamesThenUci)[0] : undefined;
        after[m.uci] = { ...(ev ? { eval: ev } : {}), ...(piu ? { mostPlayedUci: piu.uci } : {}) };
      }
    }
    const sel = selectOpponentMoves({
      fen: p.fen, myColor: o.color, reach: n.reach, stats: s ? { games: s.games, moves: s.moves } : undefined, evalP, after,
      onMainLine: p.onMain, myMovesPlayed: p.mie, rules,
    });
    if (sel.excluded.length > 0) n.excluded = sel.excluded;
    if (sel.leaf) { n.leaf = sel.leaf; if (sel.leaf === 'analisi-non-disponibile') p.mancaDato = true; }
    p.mancanti = sel.missing;
    if (sel.included.length > 0) n.opp = sel.included;
    for (const m of sel.included) figlio(i, m.uci, n.reach * m.freq, p.mie, p.onMain && m.uci === sel.mainUci);
  }

  const pendenti = (): PendentiAlbero => ({ valutazioni: [...richieste].sort(([a], [b]) => cmp(a, b)), frequenze: [...frequenze].sort(cmp) });
  const conPendenti = (): boolean => richieste.size > 0 || frequenze.size > 0;
  const baseCon = (p: PendentiAlbero) => ({ nodes, fens: ints.map((x) => x.fen), pendenti: p, appoggio, c4, mie, mieSenzaMossa });
  if (o.key === undefined) return { stato: conPendenti() ? 'incompleto' : 'completo', ...baseCon(pendenti()) };
  const base = baseCon(pendenti());
  // `incompleto` ha senso solo se c'è qualcosa da ottenere: altrimenti sarebbe uno stato che non si chiude mai.
  const fermoSenzaPendenti = (): BuildTreeResult => ({
    stato: 'non-calcolabile', ...base,
    nonCalcolabile: [{ metrica: 'albero', motivo: 'la linea della chiave si ferma per un dato mancante che nessun pendente richiede' }],
  });

  // ---- La chiave raggiunge la sua posizione? Si segue la linea dalla radice.
  let cur = 0;
  let j = 0;
  for (; j < keyLine.length; j++) {
    const next = nodes.findIndex((x, idx) => idx > cur && x.parent === cur && x.via === keyLine[j]);
    if (next < 0) break;
    cur = next;
  }
  if (j < keyLine.length) {
    // Non raggiunta: se è colpa di un dato mancante non si può dire che sia non idonea.
    const nodo = nodes[cur]!;
    const int = ints[cur]!;
    const uci = keyLine[j]!;
    if (int.mancaDato || int.mancanti.includes(uci)) return base.pendenti.valutazioni.length + base.pendenti.frequenze.length > 0 ? { stato: 'incompleto', ...base } : fermoSenzaPendenti();
    const mio = sideToMove(nodo.key) === o.color;
    const motivo: MotivoNonIdonea = nodo.leaf === 'profondita' ? 'profondita'
      : mio ? (int.candidati?.includes(uci) ? 'mossa-non-scelta' : 'mossa-fuori-tolleranza') : 'mossa-avversario-non-inclusa';
    return { stato: 'non-idonea', nonIdonea: { motivo, ply: nodo.ply, uci }, ...base };
  }

  // ---- Metriche (SPEC 3.6.4) sull'albero e sulla linea della chiave
  const passi: KeyStep[] = [];
  let nonNota: NonIdonea | undefined;
  let fen = fen0;
  for (const [idx, uci] of keyLine.entries()) {
    const pos = positionKey(fen);
    const mine = (o.color === 'w') === (idx % 2 === 0);
    const step: KeyStep = { pos, uci, mine };
    if (mine) {
      const s = await stats(pos, fen);
      if (s && s.games > 0) {
        const g = partiteMossa(s, uci, filtrata(pos));
        if (g !== undefined) { step.games = g; step.gamesPosition = s.games; }
      }
      if (step.games === undefined) {
        // Frequenze assenti o mossa «non nota» da un checkpoint filtrato: la posizione è un pendente (da scaricare, senza filtro).
        // Già senza filtro e ancora non nota (oltre le 20 mosse, o posizione senza partite): scaricare non serve più, la chiave non è idonea.
        if (s !== null && !filtrata(pos)) nonNota ??= { motivo: 'frequenza-non-nota', ply: idx, uci };
        else frequenze.add(pos);
      }
    }
    passi.push(step);
    fen = applicaUci(fen, uci);
  }
  if (nonNota !== undefined) return { stato: 'non-idonea', nonIdonea: nonNota, ...base };
  const keyPos = positionKey(fen);
  const startEval = await dati.valutazione(nodes[0]!.key);
  const keyEval = await dati.valutazione(keyPos);
  const metrics = computeMetrics({ color: o.color, nodes, startPos: nodes[0]!.key, ...(startEval ? { startEval } : {}), keyPos, ...(keyEval ? { keyEval } : {}), keyLine: passi });
  const tm = toTreeMetrics(metrics);
  // La solidità chiede le valutazioni di partenza e della chiave a profondità sufficiente: se non ci sono, sono pendenti.
  if (!usableEval(startEval, MIN_EVAL_DEPTH)) chiedi(nodes[0]!.key, 1);
  if (!usableEval(keyEval, MIN_EVAL_DEPTH)) chiedi(keyPos, 1);
  const params: Record<string, number> = { ...rules, toleranceCp, minPvsMyPosition: MIN_PVS_MY_POSITION };
  const etichetta = etichettaNero(o.color, o.key, keyLine);
  const tree: RepertoireTree | undefined = tm === undefined ? undefined : {
    id: o.id ?? idAlbero(o.color, o.level, o.key, o.firstMove), color: o.color, level: o.level,
    key: o.key, ...(o.firstMove !== undefined ? { firstMove: o.firstMove } : {}), params, nodes, metrics: tm,
    ...(etichetta !== undefined ? { label: etichetta } : {}),
  };
  const fin = pendenti();
  const senzaPendenti = fin.valutazioni.length === 0 && fin.frequenze.length === 0;
  // `completo` solo se l'albero c'è e non resta nulla da ottenere. Senza albero: con pendenti `incompleto` (i dati possono cambiare
  // l'albero); senza pendenti la metrica non si calcola neanche con tutti i dati: `non-calcolabile`, con la ragione di `metrics`.
  if (tree !== undefined) return { stato: senzaPendenti ? 'completo' : 'incompleto', ...base, pendenti: fin, metrics, tree };
  if (!senzaPendenti) return { stato: 'incompleto', ...base, pendenti: fin, metrics };
  const nomi: MetricName[] = ['solidity', 'popularity', 'theoryLoad', 'coverage5', 'S', 'T'];
  const motivi: NonCalcolabile[] = [];
  for (const n of nomi) {
    const m = metrics[n];
    if (!m.available) motivi.push({ metrica: n, motivo: m.reason });
  }
  return { stato: 'non-calcolabile', ...base, pendenti: fin, metrics, nonCalcolabile: motivi };
}
