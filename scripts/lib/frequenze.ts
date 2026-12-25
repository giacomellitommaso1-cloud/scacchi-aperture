// Fonte delle frequenze dall'Opening Explorer di Lichess (SPEC 4.3 A): richieste, cache, checkpoint, potatura.
// Si salvano solo i conteggi (licenza delle risposte non dichiarata). Il token lo conosce solo il client HTTP.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { applicaUci, arroccoUciStandard, positionKey } from '../../src/core/chess';
import { FORMAT_VERSION, registryFrom, validateLevelStats, validateSourceRef } from '../../src/core/model';
import type { Level, LevelStats, SourceRef } from '../../src/core/model';
import { EXPLORER_MOVES_REQUESTED, FINESTRA, LEVEL_REQUEST_ORDER, LEVELS, MIN_GAMES_MOVE, SPEEDS } from '../../src/core/params';
import type { ClientHttp } from './http';
import { ErroreCacheAssente } from './http';
import { jsonStabile, scriviSicuro } from './segreti';
import { RADICE } from './token';

export const BASE_EXPLORER = 'https://explorer.lichess.ovh/lichess';
export const CARTELLA_INDICE = join(RADICE, '.cache', 'frequenze');
export const CARTELLA_CHECKPOINT = join(RADICE, 'data', 'checkpoint');
export const idFonteLivello = (l: Level): string => `explorer-l${l}`;
export const fileIndice = (l: Level, cartella: string = CARTELLA_INDICE): string => join(cartella, `l${l}.json.gz`);
export const fileCheckpoint = (l: Level, cartella: string = CARTELLA_CHECKPOINT): string => join(cartella, `frequenze-l${l}.json.gz`);

// ---- Indirizzi ----------------------------------------------------------------------------------
/** FEN per l'explorer a partire dalla chiave: i contatori non contano per l'explorer e non devono cambiare la cache. */
export const fenDaChiave = (key: string): string => `${key} 0 1`;

/** Indirizzo della richiesta per (posizione, livello): dipende solo dalla chiave e dai parametri di `params.ts`. */
export function urlExplorer(key: string, level: Level): string {
  const p = new URLSearchParams({
    variant: 'standard', fen: fenDaChiave(key), speeds: SPEEDS.join(','), ratings: LEVELS[level].ratings.join(','),
    since: FINESTRA.since, until: FINESTRA.until, moves: String(EXPLORER_MOVES_REQUESTED), topGames: '0', recentGames: '0',
  });
  return `${BASE_EXPLORER}?${p.toString()}`;
}

// ---- Risposta -> LevelStats --------------------------------------------------------------------
export class ErroreRisposta extends Error {
  constructor(messaggio: string) {
    super(messaggio);
    this.name = 'ErroreRisposta';
  }
}
const intero = (v: unknown, dove: string): number => {
  if (typeof v !== 'number' || !Number.isInteger(v) || v < 0) throw new ErroreRisposta(`${dove}: numero intero non negativo atteso, trovato ${JSON.stringify(v)}`);
  return v;
};

/**
 * Converte il corpo di una risposta dell'explorer in `LevelStats` (solo conteggi). Ogni mossa viene giocata con
 * chess.js nella posizione (l'arrocco "re sulla torre" diventa l'arrocco standard): una mossa illegale ferma tutto.
 * `otherGames` = partite della posizione meno quelle delle mosse elencate (comprende le partite finite lì).
 */
export function statsDaRisposta(corpo: string, fen: string, src: string): LevelStats {
  let r: unknown;
  try {
    r = JSON.parse(corpo);
  } catch {
    throw new ErroreRisposta('risposta non JSON');
  }
  if (r === null || typeof r !== 'object' || !Array.isArray((r as { moves?: unknown }).moves)) throw new ErroreRisposta('risposta senza elenco `moves`');
  const o = r as { white: unknown; draws: unknown; black: unknown; moves: unknown[] };
  const white = intero(o.white, 'white'), draws = intero(o.draws, 'draws'), black = intero(o.black, 'black');
  const games = white + draws + black;
  const moves: LevelStats['moves'] = [];
  const viste = new Set<string>();
  let somma = 0;
  for (const [i, mm] of o.moves.entries()) {
    const m = mm as { uci?: unknown; white: unknown; draws: unknown; black: unknown };
    if (typeof m.uci !== 'string') throw new ErroreRisposta(`moves[${i}].uci mancante`);
    const uci = arroccoUciStandard(fen, m.uci);
    try {
      applicaUci(fen, uci);
    } catch {
      throw new ErroreRisposta(`mossa illegale "${m.uci}" nella posizione "${fen}"`);
    }
    if (viste.has(uci)) throw new ErroreRisposta(`mossa ripetuta "${uci}"`);
    viste.add(uci);
    const w = intero(m.white, `moves[${i}].white`), d = intero(m.draws, `moves[${i}].draws`), b = intero(m.black, `moves[${i}].black`);
    moves.push({ uci, games: w + d + b, white: w, draws: d, black: b });
    somma += w + d + b;
  }
  if (somma > games) throw new ErroreRisposta(`la somma delle mosse (${somma}) supera le partite della posizione (${games})`);
  if (moves.length > EXPLORER_MOVES_REQUESTED) throw new ErroreRisposta(`più di ${EXPLORER_MOVES_REQUESTED} mosse`);
  moves.sort((a, b) => b.games - a.games || (a.uci < b.uci ? -1 : a.uci > b.uci ? 1 : 0));
  return { src, games, white, draws, black, moves, otherGames: games - somma };
}

// ---- Potatura per campione piccolo (SPEC 4.3) ---------------------------------------------------
/**
 * Una posizione figlia si chiede solo se, nella risposta del padre allo stesso livello, la mossa che la raggiunge ha
 * almeno `minGames` partite, oppure non è elencata ma la 20ª mossa elencata ne ha almeno tante.
 */
export function figlioAmmesso(padre: LevelStats | null, uci: string, minGames: number = MIN_GAMES_MOVE): boolean {
  if (padre === null) return false;
  const m = padre.moves.find((x) => x.uci === uci);
  if (m) return m.games >= minGames;
  if (padre.moves.length < EXPLORER_MOVES_REQUESTED) return false; // l'elenco è completo: la mossa non è mai stata giocata
  return Math.min(...padre.moves.map((x) => x.games)) >= minGames;
}

// ---- Grafo delle posizioni di C1 ----------------------------------------------------------------
export interface NodoC1 {
  key: string;
  fen: string;
  /** Semimosse minime dalla posizione iniziale. */
  ply: number;
  /** Mosse che portano a un'altra posizione di C1, in ordine di UCI. */
  figli: { uci: string; key: string }[];
}
export interface GrafoC1 {
  radice: string;
  nodi: Map<string, NodoC1>;
}

/** Costruisce il grafo di C1 rigiocando con chess.js tutte le linee (prefissi condivisi giocati una volta sola). */
export function costruisciGrafoC1(linee: readonly (readonly string[])[], fenIniziale: string): GrafoC1 {
  const radice = positionKey(fenIniziale);
  const nodi = new Map<string, NodoC1>([[radice, { key: radice, fen: fenIniziale, ply: 0, figli: [] }]]);
  const prefissi = new Map<string, string>([['', fenIniziale]]); // prefisso UCI -> FEN
  for (const linea of linee) {
    let prefisso = '';
    let fenPadre = fenIniziale;
    for (const [i, uci] of linea.entries()) {
      const nuovoPrefisso = prefisso === '' ? uci : `${prefisso} ${uci}`;
      let fen = prefissi.get(nuovoPrefisso);
      if (fen === undefined) {
        fen = applicaUci(fenPadre, uci);
        prefissi.set(nuovoPrefisso, fen);
      }
      const keyPadre = positionKey(fenPadre), key = positionKey(fen);
      const padre = nodi.get(keyPadre)!;
      let nodo = nodi.get(key);
      if (!nodo) {
        nodo = { key, fen, ply: i + 1, figli: [] };
        nodi.set(key, nodo);
      } else if (i + 1 < nodo.ply) nodo.ply = i + 1;
      if (!padre.figli.some((f) => f.uci === uci)) padre.figli.push({ uci, key });
      prefisso = nuovoPrefisso;
      fenPadre = fen;
    }
  }
  for (const n of nodi.values()) n.figli.sort((a, b) => (a.uci < b.uci ? -1 : a.uci > b.uci ? 1 : 0));
  return { radice, nodi };
}

// ---- File di indice e di checkpoint (stesso formato) -------------------------------------------
/** Una posizione in forma compatta: [white, draws, black, [[uci, white, draws, black], ...]]. */
export type VoceCompatta = [number, number, number, [string, number, number, number][]];
export interface FileFrequenze {
  formatVersion: number;
  tipo: 'frequenze';
  livello: Level;
  src: string;
  fonte: SourceRef;
  /** Vero solo se la visita del livello è finita senza limiti, interruzioni o risposte mancanti. */
  completo: boolean;
  posizioni: number;
  entries: Record<string, VoceCompatta>;
}

export const compatta = (s: LevelStats): VoceCompatta => [s.white, s.draws, s.black, s.moves.map((m) => [m.uci, m.white, m.draws, m.black])];
export function espandi(v: VoceCompatta, src: string): LevelStats {
  const moves = v[3].map(([uci, white, draws, black]) => ({ uci, games: white + draws + black, white, draws, black }));
  const games = v[0] + v[1] + v[2];
  return { src, games, white: v[0], draws: v[1], black: v[2], moves, otherGames: games - moves.reduce((a, m) => a + m.games, 0) };
}

export function costruisciFile(level: Level, fonte: SourceRef, dati: ReadonlyMap<string, LevelStats>, completo: boolean): FileFrequenze {
  const chiavi = [...dati.keys()].sort();
  const entries: Record<string, VoceCompatta> = {};
  for (const k of chiavi) entries[k] = compatta(dati.get(k)!);
  return { formatVersion: FORMAT_VERSION, tipo: 'frequenze', livello: level, src: idFonteLivello(level), fonte, completo, posizioni: chiavi.length, entries };
}

/** Scrive il file (JSON con chiavi ordinate, gzip livello 9): stessi dati, stessi byte. Restituisce byte e sha256. */
export function scriviFileFrequenze(percorso: string, file: FileFrequenze): { byte: number; sha256: string } {
  const testo = JSON.stringify(file); // ordine delle chiavi fisso per costruzione (entries inserite in ordine di chiave)
  const gz = gzipSync(Buffer.from(testo), { level: 9 });
  scriviSicuro(percorso, gz, { controllo: testo });
  return { byte: gz.length, sha256: sha256(gz) };
}
export const sha256 = (b: Buffer | string): string => createHash('sha256').update(b).digest('hex');

/** Legge e controlla un file di indice o di checkpoint. Lancia un errore se non coincide con i parametri attuali. */
export function leggiFileFrequenze(percorso: string, level: Level): FileFrequenze {
  let f: FileFrequenze;
  try {
    f = JSON.parse(gunzipSync(readFileSync(percorso)).toString('utf8')) as FileFrequenze;
  } catch (e) {
    throw new Error(`file ${percorso} rovinato o illeggibile (${(e as Error).message}): cancellalo e rilancia`);
  }
  if (f.formatVersion !== FORMAT_VERSION || f.tipo !== 'frequenze') throw new Error(`${percorso}: formato non riconosciuto`);
  if (f.livello !== level) throw new Error(`${percorso}: è del livello ${f.livello}, atteso ${level}`);
  const errFonte = validateSourceRef(f.fonte);
  if (errFonte.length > 0) throw new Error(`${percorso}: fonte non valida`);
  const attesa = fonteLivello(level, f.fonte.retrievedAt);
  if (JSON.stringify(f.fonte.params) !== JSON.stringify(attesa.params) || f.fonte.id !== attesa.id) {
    throw new Error(`${percorso}: parametri della fonte diversi da quelli attuali di params.ts (serve una nuova versione dei dati)`);
  }
  if (typeof f.entries !== 'object' || f.entries === null) throw new Error(`${percorso}: mancano le voci (entries): cancellalo e rilancia`);
  if (f.src !== idFonteLivello(level)) throw new Error(`${percorso}: la fonte delle voci è "${f.src}", attesa "${idFonteLivello(level)}"`);
  const ctx = { sources: registryFrom([f.fonte]) };
  for (const [k, v] of Object.entries(f.entries)) {
    const errori = validateLevelStats(espandi(v, f.src), ctx);
    if (errori.length > 0) throw new Error(`${percorso}: voce "${k}" non valida: ${JSON.stringify(errori[0])}`);
  }
  return f;
}

/** Legge un JSON di lavoro; se è rovinato dà un messaggio chiaro invece di un errore di JSON. */
export function leggiJson<T>(percorso: string): T {
  try {
    return JSON.parse(readFileSync(percorso, 'utf8')) as T;
  } catch {
    throw new Error(`file ${percorso} rovinato: cancellalo e rilancia`);
  }
}

/** Checkpoint = posizioni del checkpoint precedente unite a quelle viste da questa istanza (nessun doppione, nessuna perdita). */
export function costruisciCheckpoint(level: Level, fonte: Pick<FonteExplorer, 'source' | 'visteConDati'>, precedente: ReadonlyMap<string, LevelStats> | undefined, completo: boolean): FileFrequenze {
  const unione = new Map<string, LevelStats>([...(precedente ?? []), ...fonte.visteConDati(level)]);
  return costruisciFile(level, fonte.source(level), unione, completo);
}

export function fonteLivello(level: Level, retrievedAt: string): SourceRef {
  return {
    id: idFonteLivello(level), kind: 'lichess-explorer', url: BASE_EXPLORER, retrievedAt, version: `finestra ${FINESTRA.since}..${FINESTRA.until}`,
    license: 'non dichiarata (si salvano solo i conteggi)',
    params: { livello: level, ratings: LEVELS[level].ratings.join(','), speeds: SPEEDS.join(','), since: FINESTRA.since, until: FINESTRA.until, moves: EXPLORER_MOVES_REQUESTED, minGamesMove: MIN_GAMES_MOVE },
  };
}

/** Vero solo se il file in cache esiste ed è utilizzabile (come lo intende il client): un file rovinato conta come assente. */
export function cacheValida(client: ClientHttp, url: string): boolean {
  const p = client.percorsoCache(url);
  if (!existsSync(p)) return false;
  try {
    const c = JSON.parse(readFileSync(p, 'utf8')) as { stato?: unknown; corpo?: unknown; url?: unknown };
    return (c.stato === 200 || c.stato === 404) && typeof c.corpo === 'string' && c.url === url;
  } catch {
    return false;
  }
}

// ---- Fonte --------------------------------------------------------------------------------------
export interface FrequencySource {
  id: 'explorer' | 'archivio';
  stats(key: string, fen: string, level: Level): Promise<LevelStats | null>;
  source(level: Level): SourceRef;
}

/** Il limite di richieste in rete è stato raggiunto (opzione --limite). */
export class ErroreLimite extends Error {
  constructor(readonly motivo: 'limite' | 'interrotto', readonly limite = 0) {
    super(motivo === 'limite' ? `Limite di ${limite} richieste in rete raggiunto` : 'Interruzione richiesta');
    this.name = 'ErroreLimite';
  }
}

export interface OpzioniFonte {
  client: ClientHttp;
  /** Risposte note da un checkpoint, per livello (usate solo se manca in cache). */
  checkpoint?: Partial<Record<Level, Map<string, LevelStats>>>;
  /** Data di scaricamento dei checkpoint (minima), per livello. */
  dataCheckpoint?: Partial<Record<Level, string>>;
  /** Massimo di richieste in rete (da questa istanza). */
  limiteRete?: number;
  /** Chiamato prima di ogni richiesta in rete; se restituisce true la fonte si ferma con ErroreLimite. */
  fermare?: () => boolean;
}

export class FonteExplorer implements FrequencySource {
  readonly id = 'explorer' as const;
  /** Risposte ottenute da questa istanza, per livello (null = senza dati). */
  private readonly viste: Record<number, Map<string, LevelStats | null>> = { 1: new Map(), 2: new Map(), 3: new Map(), 4: new Map(), 5: new Map() };
  private readonly date: Partial<Record<Level, string>> = {};
  readonly contatori = { rete: 0, cache: 0, checkpoint: 0, assenti: 0 };

  constructor(private readonly o: OpzioniFonte) {
    for (const [l, d] of Object.entries(o.dataCheckpoint ?? {})) this.date[Number(l) as Level] = d;
  }

  /** Data del primo scaricamento visto per il livello (ISO), o l'adesso se non ce n'è. */
  retrievedAt(level: Level): string {
    return this.date[level] ?? new Date().toISOString();
  }
  source(level: Level): SourceRef {
    return fonteLivello(level, this.retrievedAt(level));
  }
  private nota(level: Level, quando: string): void {
    const prima = this.date[level];
    if (prima === undefined || quando < prima) this.date[level] = quando;
  }

  /** Risposte (con dati) di questa istanza per il livello, in ordine di chiave. */
  visteConDati(level: Level): Map<string, LevelStats> {
    const out = new Map<string, LevelStats>();
    for (const k of [...this.viste[level]!.keys()].sort()) {
      const v = this.viste[level]!.get(k);
      if (v) out.set(k, v);
    }
    return out;
  }
  numeroViste(level: Level): number {
    return this.viste[level]!.size;
  }

  async stats(key: string, fen: string, level: Level): Promise<LevelStats | null> {
    const memo = this.viste[level]!;
    if (positionKey(fen) !== key) throw new Error(`La FEN "${fen}" non corrisponde alla chiave "${key}"`);
    if (memo.has(key)) return memo.get(key)!;
    const src = idFonteLivello(level);
    const url = urlExplorer(key, level);
    const fenReale = fenDaChiave(key);
    let risultato: LevelStats | null;
    const inCache = cacheValida(this.o.client, url);
    const daCheckpoint = this.o.checkpoint?.[level]?.get(key);
    if (!inCache && daCheckpoint) {
      this.contatori.checkpoint++;
      risultato = daCheckpoint;
    } else {
      if (!inCache && !this.o.client.soloCache) {
        if (this.o.fermare?.() === true) throw new ErroreLimite('interrotto');
        if (this.o.limiteRete !== undefined && this.contatori.rete >= this.o.limiteRete) throw new ErroreLimite('limite', this.o.limiteRete);
      }
      try {
        const r = await this.o.client.get(url);
        if (r.daCache) this.contatori.cache++;
        else this.contatori.rete++;
        this.nota(level, r.scaricataIl);
        risultato = r.stato === 404 ? null : statsDaRisposta(r.corpo, fenReale, src);
      } catch (e) {
        if (!(e instanceof ErroreCacheAssente)) throw e;
        this.contatori.assenti++;
        return null; // non si memorizza: non è una risposta dell'explorer
      }
    }
    memo.set(key, risultato);
    return risultato;
  }
}

// ---- Cache vecchia: indirizzi con i contatori della partita ------------------------------------
/**
 * Le prime misure (V1-010) usavano la FEN completa con i contatori; la cache attuale usa `fenDaChiave`. Per non
 * riscaricare, ogni risposta vecchia con gli stessi parametri viene copiata sotto l'indirizzo attuale.
 * Restituisce quante ne ha copiate.
 */
export function migraCacheVecchia(client: ClientHttp, cartellaHost: string): number {
  if (!existsSync(cartellaHost)) return 0;
  let copiate = 0;
  for (const nome of readdirSync(cartellaHost).sort()) {
    if (!nome.endsWith('.json')) continue;
    let c: { url?: unknown; stato?: unknown; corpo?: unknown };
    try {
      c = JSON.parse(readFileSync(join(cartellaHost, nome), 'utf8')) as typeof c;
    } catch {
      continue;
    }
    if (typeof c.url !== 'string' || !c.url.startsWith(`${BASE_EXPLORER}?`) || (c.stato !== 200 && c.stato !== 404) || typeof c.corpo !== 'string') continue;
    const u = new URL(c.url);
    const fen = u.searchParams.get('fen');
    if (!fen) continue;
    let key: string;
    try {
      key = positionKey(fen);
    } catch {
      continue;
    }
    const livello = ([1, 2, 3, 4, 5] as Level[]).find((l) => LEVELS[l].ratings.join(',') === u.searchParams.get('ratings'));
    if (livello === undefined) continue;
    const nuovo = urlExplorer(key, livello);
    if (nuovo === c.url) continue;
    const a = new URL(nuovo);
    a.searchParams.delete('fen');
    u.searchParams.delete('fen');
    if (a.searchParams.toString() !== u.searchParams.toString()) continue; // altri parametri: non è la stessa richiesta
    const dest = client.percorsoCache(nuovo);
    if (existsSync(dest)) continue;
    mkdirSync(join(dest, '..'), { recursive: true });
    scriviSicuro(dest, JSON.stringify({ ...c, url: nuovo }));
    copiate++;
  }
  return copiate;
}

// ---- Visita di un livello ----------------------------------------------------------------------
export interface EsitoVisita {
  /** Posizioni chieste (con o senza dati). */
  chieste: number;
  conDati: number;
  senzaPartite: number;
  /** Posizioni di C1 mai chieste (potate o non raggiunte). */
  nonChieste: number;
  completo: boolean;
  motivoStop?: 'limite' | 'interrotto' | 'cache-assente';
}

export interface OpzioniVisita {
  potatura: boolean;
  /** Chiamato dopo ogni posizione; `inCoda` = posizioni già decise ma non ancora chieste. */
  dopoOgni?: (chiave: string, chieste: number, inCoda: number) => void;
}

/** Visita in ampiezza del grafo C1 a un livello: prima i padri, poi i figli, con la potatura per campione piccolo. */
export async function visitaLivello(grafo: GrafoC1, fonte: FrequencySource & { contatori?: { assenti: number } }, level: Level, o: OpzioniVisita): Promise<EsitoVisita> {
  const coda: string[] = [grafo.radice];
  const inserite = new Set<string>(coda);
  let testa = 0, conDati = 0, senzaPartite = 0;
  const assentiPrima = fonte.contatori?.assenti ?? 0;
  try {
    while (testa < coda.length) {
      const nodo = grafo.nodi.get(coda[testa]!)!;
      const stats = await fonte.stats(nodo.key, nodo.fen, level);
      testa++;
      if (stats) {
        if (stats.games > 0) conDati++;
        else senzaPartite++;
      }
      for (const f of nodo.figli) {
        if (inserite.has(f.key)) continue;
        if (!o.potatura || figlioAmmesso(stats, f.uci)) {
          inserite.add(f.key);
          coda.push(f.key);
        }
      }
      o.dopoOgni?.(nodo.key, testa, coda.length - testa);
    }
  } catch (e) {
    if (!(e instanceof ErroreLimite)) throw e;
    return { chieste: testa, conDati, senzaPartite, nonChieste: grafo.nodi.size - testa, completo: false, motivoStop: e.motivo };
  }
  const assenti = (fonte.contatori?.assenti ?? 0) - assentiPrima;
  if (assenti > 0) return { chieste: testa, conDati, senzaPartite, nonChieste: grafo.nodi.size - testa, completo: false, motivoStop: 'cache-assente' };
  return { chieste: testa, conDati, senzaPartite, nonChieste: grafo.nodi.size - testa, completo: true };
}

// ---- Opzioni della riga di comando -------------------------------------------------------------
export interface OpzioniFrequenze {
  soloCache: boolean;
  potatura: boolean;
  livelli: Level[];
  limite?: number;
  pausaMs?: number;
}
export function leggiOpzioniFrequenze(argv: readonly string[]): OpzioniFrequenze {
  const valore = (nome: string): string | undefined => argv.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
  const intPos = (nome: string): number | undefined => {
    const v = valore(nome);
    if (v === undefined) return undefined;
    const n = Number(v);
    if (!Number.isInteger(n) || n <= 0) throw new Error(`--${nome}: serve un intero positivo, trovato "${v}"`);
    return n;
  };
  const noti = new Set(['--solo-cache', '--senza-potatura']);
  for (const a of argv) {
    if (!noti.has(a) && !/^--(livelli|limite|pausa)=/.test(a)) throw new Error(`Opzione sconosciuta: ${a}`);
  }
  const livStr = valore('livelli');
  let livelli: Level[] = [...LEVEL_REQUEST_ORDER];
  if (livStr !== undefined) {
    const richiesti = livStr.split(',').map((x) => Number(x));
    if (richiesti.length === 0 || richiesti.some((x) => ![1, 2, 3, 4, 5].includes(x)) || new Set(richiesti).size !== richiesti.length) throw new Error(`--livelli: servono livelli da 1 a 5 senza ripetizioni, trovato "${livStr}"`);
    livelli = livelli.filter((l) => richiesti.includes(l)); // sempre nell'ordine 2, 3, 1, 4, 5
  }
  return { soloCache: argv.includes('--solo-cache'), potatura: !argv.includes('--senza-potatura'), livelli, limite: intPos('limite'), pausaMs: intPos('pausa') };
}

export { jsonStabile };
