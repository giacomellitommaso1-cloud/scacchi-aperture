// Ricostruzione di un albero di repertorio (SPEC 3.6) dai soli dati pubblicati, con `core/repertoire` (V5).
// Ogni decisione è una chiamata alle funzioni di core: `chooseMyMove` (3.6.3), `selectOpponentMoves` (3.6.2),
// `reachAfterOpponent` (3.6.1), `computeMetrics` (3.6.4). Qui solo la visita dell'albero e la lettura dei dati.
// Convenzioni (DECISIONS, V1-021): la radice è la chiave dell'albero (o la posizione iniziale se non ne ha una);
// `firstMove` non entra nella visita; `ply` e il conteggio delle mie mosse partono dalla radice.
import { applicaUci, positionKey } from '../../../src/core/chess';
import type { Color, Evaluation, Level, PositionRecord, TreeMetrics, TreeNode } from '../../../src/core/model';
import { MIN_EVAL_DEPTH, SOUND_LOSS_CP } from '../../../src/core/params';
import {
  chooseMyMove, computeMetrics, oppRulesForLevel, opponentErrorKind, reachAfterOpponent, reachedDepth,
  selectOpponentMoves, sideToMove, toTreeMetrics,
} from '../../../src/core/repertoire';
import type { AfterData, KeyStep, PositionStats } from '../../../src/core/repertoire';
import { POSIZIONE_INIZIALE } from './legalita';

/** Chiave della posizione iniziale. */
export const CHIAVE_INIZIALE = positionKey(`${POSIZIONE_INIZIALE} 0 1`);
/** Sicurezza: un albero oltre questo numero di nodi è un dato sospetto, la ricostruzione si ferma. */
export const MAX_NODI_ALBERO = 20000;

export interface IngressoAlbero {
  color: Color;
  level: Level;
  /** Chiave dell'albero (radice). Se manca si usa la posizione iniziale. */
  key?: string;
  maxMoves: number;
  toleranceCp: number;
  minDepth?: number;
  /** Posizioni pubblicate per chiave. */
  posizioni: ReadonlyMap<string, PositionRecord>;
  /** Mosse dall'inizio per chiave (dalle aperture pubblicate): servono alla linea della chiave (popolarità). */
  storia: ReadonlyMap<string, readonly string[]>;
  /** Mosse scelte dall'utente, per percorso (regola 2 di 3.6.3): dal file, perché la scelta non si ricava dai dati. */
  scelte: ReadonlyMap<string, string>;
}

export interface Ricostruito {
  nodi: TreeNode[];
  /** Percorso di ogni nodo: le mosse dalla radice separate da spazi ("" per la radice). */
  percorsi: string[];
  errori: string[];
  /** Metriche ricalcolate; `undefined` se una metrica non è calcolabile con i dati. */
  metriche?: TreeMetrics;
}

interface Coda {
  key: string;
  fen: string;
  ply: number;
  reach: number;
  main: boolean;
  /** Mie mosse già giocate dalla radice. */
  mosseMie: number;
  /** Ultima mossa dell'avversario e valutazione della posizione prima di essa (per la regola 1). */
  ultimaOpp?: { uci: string; padre?: Evaluation };
  parent?: number;
  via?: string;
  percorso: string;
}

/** FEN dopo una mossa, o `undefined` se la mossa non è legale (la legalità è di V3/V4: qui non si inventa nulla). */
function dopo(fen: string, uci: string): { fen: string; key: string } | undefined {
  try {
    const f = applicaUci(fen, uci);
    return { fen: f, key: positionKey(f) };
  } catch {
    return undefined;
  }
}

/** Mossa più giocata a un livello (a parità, la prima in ordine UCI). */
function piuGiocata(r: PositionRecord | undefined, level: Level): string | undefined {
  const mosse = r?.stats?.[level]?.moves ?? [];
  const ordinate = [...mosse].sort((a, b) => b.games - a.games || (a.uci < b.uci ? -1 : a.uci > b.uci ? 1 : 0));
  return ordinate[0]?.uci;
}

const unisci = (percorso: string, uci: string): string => (percorso === '' ? uci : `${percorso} ${uci}`);

/** Linea della chiave dalla posizione iniziale: un passo per mossa, con le partite dei dati (se ci sono). */
function lineaDellaChiave(i: IngressoAlbero): KeyStep[] | undefined {
  if (i.key === undefined) return [];
  const mosse = i.storia.get(i.key);
  if (!mosse) return undefined;
  const passi: KeyStep[] = [];
  let fen = `${CHIAVE_INIZIALE} 0 1`;
  for (const uci of mosse) {
    const pos = positionKey(fen);
    const st = i.posizioni.get(pos)?.stats?.[i.level];
    const games = st?.moves.find((m) => m.uci === uci)?.games;
    passi.push({ pos, uci, mine: sideToMove(pos) === i.color, games, gamesPosition: st?.games });
    const d = dopo(fen, uci);
    if (!d) return undefined;
    fen = d.fen;
  }
  return positionKey(fen) === i.key ? passi : undefined;
}

/** Ricostruisce l'albero: visita in ampiezza, una decisione per nodo, metriche sul risultato. */
export function ricostruisci(i: IngressoAlbero): Ricostruito {
  const errori: string[] = [];
  const regole = oppRulesForLevel(i.level, i.maxMoves);
  const minDepth = i.minDepth ?? MIN_EVAL_DEPTH;
  const rec = (k: string): PositionRecord | undefined => i.posizioni.get(k);
  const radice = i.key ?? CHIAVE_INIZIALE;
  const nodi: TreeNode[] = [];
  const percorsi: string[] = [];
  const coda: Coda[] = [{ key: radice, fen: `${radice} 0 1`, ply: 0, reach: 1, main: true, mosseMie: 0, percorso: '' }];

  for (let n = 0; n < coda.length; n++) {
    if (coda.length > MAX_NODI_ALBERO) {
      errori.push(`albero oltre ${MAX_NODI_ALBERO} nodi: ricostruzione interrotta`);
      break;
    }
    const c = coda[n]!;
    const nodo: TreeNode = { key: c.key, ply: c.ply, reach: c.reach };
    if (c.parent !== undefined) nodo.parent = c.parent;
    if (c.via !== undefined) nodo.via = c.via;
    if (c.main) nodo.main = true;
    nodi.push(nodo);
    percorsi.push(c.percorso);

    if (reachedDepth(c.mosseMie, i.maxMoves)) {
      nodo.leaf = 'profondita';
      continue;
    }
    const valutazione = rec(c.key)?.eval;

    if (sideToMove(c.key) === i.color) {
      // Mia mossa (3.6.3): la regola 1 dipende dall'ultima mossa dell'avversario.
      const errore = c.ultimaOpp ? opponentErrorKind(c.ultimaOpp.padre, valutazione, c.ultimaOpp.uci, i.color, SOUND_LOSS_CP, minDepth) : 'no';
      const r = chooseMyMove({
        myColor: i.color, evalP: valutazione, opponentError: errore, userChoice: i.scelte.get(c.percorso),
        toleranceCp: i.toleranceCp, minDepth,
      });
      if (!r.ok) {
        nodo.leaf = r.leaf;
        continue;
      }
      nodo.my = { uci: r.uci, rule: r.rule };
      const d = dopo(c.fen, r.uci);
      if (!d) {
        errori.push(`nodo "${c.percorso}": mia mossa "${r.uci}" non legale`);
        continue;
      }
      coda.push({ key: d.key, fen: d.fen, ply: c.ply + 1, reach: c.reach, main: c.main, mosseMie: c.mosseMie + 1, parent: n, via: r.uci, percorso: unisci(c.percorso, r.uci) });
      continue;
    }

    // Mossa dell'avversario (3.6.2): campione, utilità, copertura, linea principale.
    const st = rec(c.key)?.stats?.[i.level];
    const statistiche: PositionStats | undefined = st ? { games: st.games, moves: st.moves.map((m) => ({ uci: m.uci, games: m.games })) } : undefined;
    const dopoMossa: Record<string, AfterData | undefined> = {};
    for (const m of st?.moves ?? []) {
      const d = dopo(c.fen, m.uci);
      if (!d) continue;
      const r2 = rec(d.key);
      dopoMossa[m.uci] = { eval: r2?.eval, mostPlayedUci: piuGiocata(r2, i.level) };
    }
    const sel = selectOpponentMoves({
      fen: c.fen, myColor: i.color, reach: c.reach, stats: statistiche, evalP: valutazione, after: dopoMossa,
      onMainLine: c.main, myMovesPlayed: c.mosseMie, rules: regole,
    });
    if (sel.missing.length > 0) errori.push(`nodo "${c.percorso}": mosse senza dati per decidere (${sel.missing.join(', ')})`);
    if (sel.excluded.length > 0) nodo.excluded = sel.excluded;
    if (sel.included.length > 0) nodo.opp = sel.included;
    else nodo.leaf = sel.leaf ?? 'copertura';
    for (const om of sel.included) {
      const d = dopo(c.fen, om.uci);
      if (!d) {
        errori.push(`nodo "${c.percorso}": mossa "${om.uci}" non legale`);
        continue;
      }
      coda.push({
        key: d.key, fen: d.fen, ply: c.ply + 1, reach: reachAfterOpponent(c.reach, om.games, statistiche?.games ?? 0),
        main: sel.mainUci === om.uci, mosseMie: c.mosseMie, ultimaOpp: { uci: om.uci, padre: valutazione },
        parent: n, via: om.uci, percorso: unisci(c.percorso, om.uci),
      });
    }
  }

  const linea = lineaDellaChiave(i);
  if (linea === undefined) {
    errori.push('linea della chiave non nota (apertura assente dall\'archivio o mosse non legali): metriche non calcolabili');
    return { nodi, percorsi, errori };
  }
  const metriche = toTreeMetrics(computeMetrics({
    color: i.color, nodes: nodi, startPos: CHIAVE_INIZIALE, startEval: rec(CHIAVE_INIZIALE)?.eval,
    keyPos: i.key, keyEval: i.key !== undefined ? rec(i.key)?.eval : undefined, keyLine: linea, minDepth,
  }));
  return metriche === undefined ? { nodi, percorsi, errori } : { nodi, percorsi, errori, metriche };
}
