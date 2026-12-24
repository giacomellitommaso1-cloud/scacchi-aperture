// Fatti della scheda "Obiettivo e piani" (SPEC 3.7, V1-022 parte 2). Funzione pura e asincrona sui SOLI conteggi dei Maestri
// (partite per posizione e per mossa): la usano `data:piani` per calcolarli e il validatore V8 (V1-068) per ricalcolarli.
// Nessuna frase e nessuna mossa scritta a mano: tutto viene dai conteggi e dalle regole di chess.js.
//
// Definizioni (DECISIONS, V1-022 data:piani; la SPEC dà le soglie, qui si fissano i dettagli):
//  - albero delle continuazioni: dalla posizione della chiave, ogni mossa elencata con g partite nella posizione di n partite porta a un
//    figlio con reach = reach(padre) × g/n; il figlio c'è se reach >= pawnPushMinReach (5%) ed entro maxPlies (12) semimosse;
//    si espande solo un nodo con meno di maxPlies semimosse (servono le sue statistiche);
//  - linea più giocata: dalla chiave si segue la mossa più frequente (parità: UCI in ordine alfabetico) finché ha almeno il 25% delle
//    partite della posizione e almeno 50 partite, per al massimo 12 semimosse;
//  - spinta di pedone: mossa di pedone, di uno dei due colori, che cattura un pedone (anche en passant) oppure dopo la quale il
//    pedone mosso attacca un pedone nemico; vale se è uno spigolo dell'albero (il figlio c'è); peso = reach del figlio, sommato per mossa;
//  - arrocco: sui nodi a esattamente maxPlies semimosse, quota (pesata con reach) con il re in g1/c1 (g8/c8) e nessun diritto d'arrocco;
//    se non ci sono nodi a quella profondità la quota non esiste (`arrocco: null`: non si inventa uno zero);
//  - case dei pezzi leggeri: case di arrivo di cavalli e alfieri sugli spigoli dell'albero, peso = reach del figlio, sommato per (colore, pezzo, casa);
//  - struttura: `strutturaPedoni` (V1-067) sulla posizione alla fine della linea più giocata.
// Pesi sommati su più spigoli: si limitano a 1 (un peso è una quota di partite).
import { applicaUci, caricaPosizione, positionKey, strutturaPedoni } from '../chess';
import type { StrutturaPedoni } from '../chess';
import { MIN_GAMES_POSITION, PLANS } from '../params';
import { atLeast } from '../repertoire/num';

/** Conteggi dei Maestri in una posizione: partite della posizione e partite per mossa (solo conteggi, mai partite). */
export interface PosizioneMaestri {
  games: number;
  moves: { uci: string; games: number }[];
}
type Maybe<T> = T | Promise<T>;
/**
 * Fornitore dei conteggi per chiave di posizione (4 campi). `null`: nessuna partita (o risposta 404), dato noto;
 * `undefined`: dato non disponibile (non scaricato): il calcolo non si conclude e la chiave va tra i `mancanti`.
 */
export type FornitoreMaestri = (key: string) => Maybe<PosizioneMaestri | null | undefined>;

export interface ParametriPiani {
  mainLineMinShare: number; mainLineMinGames: number; maxPlies: number; pawnPushMinReach: number; minGamesPosition: number;
}
export const PARAMETRI_PIANI: ParametriPiani = { ...PLANS, minGamesPosition: MIN_GAMES_POSITION };

export interface StrutturaPiano {
  /** Chiave della posizione a cui si riferisce (fine della linea più giocata). */
  key: string;
  /** Pedoni centrali (d, e) dei due colori, in totale. */
  centralPawns: number;
  /** Colonne aperte (uguali per i due colori). */
  openFiles: string[];
  /** Colonne semiaperte, nella forma `w:e` (nessun pedone bianco, almeno uno nero) o `b:e`. */
  halfOpenFiles: string[];
  /** Case dei pedoni isolati, doppiati e passati (le case dicono il colore). */
  isolated: string[]; doubled: string[]; passed: string[];
}

export interface FattiPiano {
  /** Partite dei Maestri nella posizione della chiave. */
  partite: number;
  mainLine: string[];
  /** Chiave della posizione alla fine della linea più giocata (= la chiave se la linea è vuota). */
  mainLineEnd: string;
  pawnPushes: { uci: string; weight: number }[];
  /** Quote con il re arrocato (e diritto perso) a maxPlies semimosse; `null` se nessun nodo dell'albero arriva a quella profondità. */
  castling: { w: number; b: number } | null;
  /** Nodi a maxPlies semimosse e loro reach totale: su cosa poggia `castling`. */
  castlingHorizon: { nodes: number; reach: number };
  structure: StrutturaPiano;
  pieceSquares: { piece: 'N' | 'B'; color: 'w' | 'b'; square: string; weight: number }[];
  /** Posizioni (chiavi) di cui si sono usati i conteggi, in ordine: servono a ricalcolare e a salvare solo quelle. */
  posizioni: string[];
}

export type EsitoFattiPiano =
  | { stato: 'completo'; fatti: FattiPiano }
  /** Meno di `minGamesPosition` partite dei Maestri nella posizione della chiave: «Scheda non ancora disponibile». */
  | { stato: 'non-disponibile'; motivo: 'poche-partite'; partite: number }
  /** Conteggi non disponibili (`undefined`): sono le posizioni da scaricare; nessun fatto parziale. */
  | { stato: 'incompleto'; mancanti: string[] };

const arrotonda = (x: number): number => Math.round(Math.min(1, x) * 1e6) / 1e6;
const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const COLONNE = 'abcdefgh';

/** Mossa di pedone che cattura un pedone o, dopo averla giocata, attacca un pedone nemico. `legale` = la mossa è nella posizione. */
function spintaDiPedone(fen: string, uci: string): { legale: boolean; spinta: boolean; pezzo?: 'n' | 'b'; colore?: 'w' | 'b' } {
  const g = caricaPosizione(fen);
  const m = g.moves({ verbose: true }).find((x) => `${x.from}${x.to}${x.promotion ?? ''}` === uci);
  if (!m) return { legale: false, spinta: false };
  if (m.piece === 'n' || m.piece === 'b') return { legale: true, spinta: false, pezzo: m.piece, colore: m.color };
  if (m.piece !== 'p') return { legale: true, spinta: false };
  if (m.captured === 'p') return { legale: true, spinta: true };
  const col = COLONNE.indexOf(m.to[0]!);
  const traversa = Number(m.to[1]);
  const avanti = traversa + (m.color === 'w' ? 1 : -1);
  if (avanti < 1 || avanti > 8) return { legale: true, spinta: false };
  g.move({ from: m.from, to: m.to, ...(m.promotion ? { promotion: m.promotion } : {}) });
  for (const dc of [-1, 1]) {
    const c = col + dc;
    if (c < 0 || c > 7) continue;
    const p = g.get(`${COLONNE[c]}${avanti}` as never) as { type: string; color: string } | undefined;
    if (p && p.type === 'p' && p.color !== m.color) return { legale: true, spinta: true };
  }
  return { legale: true, spinta: false };
}

/** Re in g1/c1 (g8/c8) e nessun diritto d'arrocco per quel colore. */
function arroccato(fen: string, colore: 'w' | 'b'): boolean {
  const g = caricaPosizione(fen);
  const traversa = colore === 'w' ? '1' : '8';
  const campi = fen.split(' ');
  const diritti = campi[2] ?? '-';
  const persi = colore === 'w' ? !/[KQ]/.test(diritti) : !/[kq]/.test(diritti);
  if (!persi) return false;
  for (const col of ['g', 'c']) {
    const p = g.get(`${col}${traversa}` as never) as { type: string; color: string } | undefined;
    if (p && p.type === 'k' && p.color === colore) return true;
  }
  return false;
}

function riassumiStruttura(key: string, s: StrutturaPedoni): StrutturaPiano {
  const semi = [...s.bianco.colonneSemiaperte.map((c) => `w:${c}`), ...s.nero.colonneSemiaperte.map((c) => `b:${c}`)];
  return {
    key,
    centralPawns: s.bianco.pedoniCentrali.length + s.nero.pedoniCentrali.length,
    openFiles: [...s.bianco.colonneAperte],
    halfOpenFiles: semi.sort(ordina),
    isolated: [...s.bianco.isolati, ...s.nero.isolati].sort(ordina),
    doubled: [...s.bianco.doppiati, ...s.nero.doppiati].sort(ordina),
    passed: [...s.bianco.passati, ...s.nero.passati].sort(ordina),
  };
}

/** Più mosse con lo stesso numero di partite: prima l'UCI in ordine alfabetico (risultato indipendente dall'ordine dei dati). */
const perFrequenza = (a: { uci: string; games: number }, b: { uci: string; games: number }): number => b.games - a.games || ordina(a.uci, b.uci);

/**
 * Calcola i fatti del piano per la posizione della chiave (`fenChiave` completa, `key` = sua chiave) dai conteggi dei Maestri.
 * Le richieste si fanno solo quando servono (il fornitore le fa e le ricorda). Una mossa dei conteggi illegale nella posizione è un errore:
 * i dati scaricati sono stati verificati con chess.js, quindi un caso così indica dati rovinati.
 */
export async function calcolaFattiPiano(fenChiave: string, fornitore: FornitoreMaestri, parametri: ParametriPiani = PARAMETRI_PIANI): Promise<EsitoFattiPiano> {
  const rootKey = positionKey(fenChiave);
  const memo = new Map<string, PosizioneMaestri | null | undefined>();
  const usate: string[] = [];
  const mancanti = new Set<string>();
  const leggi = async (key: string): Promise<PosizioneMaestri | null | undefined> => {
    if (memo.has(key)) return memo.get(key);
    const s = await fornitore(key);
    memo.set(key, s);
    if (s === undefined) mancanti.add(key);
    else usate.push(key);
    return s;
  };

  const radice = await leggi(rootKey);
  if (radice === undefined) return { stato: 'incompleto', mancanti: [rootKey] };
  const partiteRadice = radice?.games ?? 0;
  if (radice === null || partiteRadice < parametri.minGamesPosition) return { stato: 'non-disponibile', motivo: 'poche-partite', partite: partiteRadice };

  // ---- Linea più giocata ------------------------------------------------------------------------------
  const mainLine: string[] = [];
  let fen = fenChiave;
  let finePrincipale = rootKey;
  for (let ply = 0; ply < parametri.maxPlies; ply++) {
    const key = positionKey(fen);
    const s = await leggi(key);
    if (s === undefined) break; // dato mancante: l'esito sarà `incompleto`
    if (s === null || s.games <= 0 || s.moves.length === 0) break;
    const migliore = [...s.moves].sort(perFrequenza)[0]!;
    if (migliore.games < parametri.mainLineMinGames || !atLeast(migliore.games / s.games, parametri.mainLineMinShare)) break;
    fen = applicaUci(fen, migliore.uci);
    mainLine.push(migliore.uci);
    finePrincipale = positionKey(fen);
  }
  const fenFine = fen;

  // ---- Albero delle continuazioni (reach >= 5%, al massimo 12 semimosse) ----------------------------
  const spinte = new Map<string, number>();
  const case_ = new Map<string, number>(); // `w:N:f3`
  let orizzonteNodi = 0, orizzonteReach = 0, arrW = 0, arrB = 0;
  const visita = async (nodoFen: string, reach: number, ply: number): Promise<void> => {
    if (ply >= parametri.maxPlies) {
      orizzonteNodi++;
      orizzonteReach += reach;
      if (arroccato(nodoFen, 'w')) arrW += reach;
      if (arroccato(nodoFen, 'b')) arrB += reach;
      return;
    }
    const s = await leggi(positionKey(nodoFen));
    if (s === undefined || s === null || s.games <= 0) return;
    for (const m of [...s.moves].sort(perFrequenza)) {
      if (m.games <= 0) continue;
      const r = reach * (m.games / s.games);
      if (!atLeast(r, parametri.pawnPushMinReach)) continue;
      const info = spintaDiPedone(nodoFen, m.uci);
      if (!info.legale) throw new Error(`Mossa dei conteggi non legale nella posizione: ${m.uci} in "${positionKey(nodoFen)}"`);
      if (info.spinta) spinte.set(m.uci, (spinte.get(m.uci) ?? 0) + r);
      if (info.pezzo) {
        const k = `${info.colore}:${info.pezzo.toUpperCase()}:${m.uci.slice(2, 4)}`;
        case_.set(k, (case_.get(k) ?? 0) + r);
      }
      await visita(applicaUci(nodoFen, m.uci), r, ply + 1);
    }
  };
  await visita(fenChiave, 1, 0);

  if (mancanti.size > 0) return { stato: 'incompleto', mancanti: [...mancanti].sort(ordina) };

  const pawnPushes = [...spinte].map(([uci, w]) => ({ uci, weight: arrotonda(w) })).sort((a, b) => b.weight - a.weight || ordina(a.uci, b.uci));
  const pieceSquares = [...case_].map(([k, w]) => ({ piece: k[2] as 'N' | 'B', color: k[0] as 'w' | 'b', square: k.slice(4), weight: arrotonda(w) }))
    .sort((a, b) => b.weight - a.weight || ordina(a.color, b.color) || ordina(a.piece, b.piece) || ordina(a.square, b.square));
  return {
    stato: 'completo',
    fatti: {
      partite: partiteRadice, mainLine, mainLineEnd: finePrincipale, pawnPushes,
      castling: orizzonteNodi > 0 ? { w: arrotonda(arrW / orizzonteReach), b: arrotonda(arrB / orizzonteReach) } : null,
      castlingHorizon: { nodes: orizzonteNodi, reach: arrotonda(orizzonteReach) },
      structure: riassumiStruttura(finePrincipale, strutturaPedoni(fenFine)), pieceSquares,
      posizioni: [...new Set(usate)].sort(ordina),
    },
  };
}
