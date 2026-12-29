// V1-009: Stockfish in Node (pacchetto npm `stockfish` 19.0.2, variante full single-thread).
// Pool di processi figli, uno per analisi alla volta. Risultati ripetibili: Threads 1, Hash 64,
// `ucinewgame` prima di ogni posizione, `go nodes`. Regola n.1: nessun valore inventato; se il motore
// non raggiunge la profondità minima il risultato lo dice (`sufficiente: false`).
import { spawn } from 'node:child_process';
import type { ChildProcessWithoutNullStreams } from 'node:child_process';
import { createRequire } from 'node:module';
import { basename } from 'node:path';
import { createInterface } from 'node:readline';
import { Chess } from 'chess.js';
import { applicaUci, arroccoUciStandard } from '../../src/core/chess';
import type { Evaluation, PvLine } from '../../src/core/model';
import { MAX_PV_PLIES, MIN_EVAL_DEPTH, PIPELINE_ENGINE } from '../../src/core/params';

/** File del pacchetto usato: variante full single-thread (28 KB di JS + 99 MB di wasm accanto). */
export const FILE_MOTORE = 'stockfish-19-single.js';
export const TIMEOUT_ANALISI_MS = 120_000;
const TIMEOUT_AVVIO_MS = 60_000;

export class ErroreMotore extends Error {
  constructor(messaggio: string) {
    super(messaggio);
    this.name = 'ErroreMotore';
  }
}

/** Percorso del file del motore, controllato (deve essere proprio la full single-thread). */
export function percorsoMotore(): string {
  const richiesta = createRequire(import.meta.url);
  const trovato = (richiesta('stockfish') as { findEngine: (k: string) => string }).findEngine('single');
  if (basename(trovato) !== FILE_MOTORE) throw new ErroreMotore(`File del motore inatteso: ${trovato}`);
  return trovato;
}

// ---- Parser delle righe `info` -------------------------------------------------------------------
export interface InfoMotore {
  depth: number;
  multipv: number;
  /** Dal punto di vista di chi muove (come lo scrive il motore). */
  cp?: number;
  mate?: number;
  nodes: number;
  pv: string[];
}

/**
 * Valida solo le righe complete: `depth`, `score cp|mate` (senza lowerbound/upperbound), `nodes` e `pv`.
 * Qualunque altra riga (info string, currmove, righe parziali) restituisce null.
 */
export function leggiInfo(riga: string): InfoMotore | null {
  if (!riga.startsWith('info ')) return null;
  const t = riga.trim().split(/\s+/);
  let depth: number | undefined, multipv = 1, cp: number | undefined, mate: number | undefined, nodes: number | undefined;
  let pv: string[] | undefined;
  for (let i = 1; i < t.length; i++) {
    const k = t[i];
    if (k === 'depth') depth = Number(t[++i]);
    else if (k === 'multipv') multipv = Number(t[++i]);
    else if (k === 'nodes') nodes = Number(t[++i]);
    else if (k === 'score') {
      const tipo = t[++i], v = Number(t[++i]);
      if (tipo === 'cp') cp = v;
      else if (tipo === 'mate') mate = v;
      else return null;
    } else if (k === 'lowerbound' || k === 'upperbound') return null;
    else if (k === 'pv') {
      pv = t.slice(i + 1);
      break;
    } else if (k === 'string') return null;
  }
  const intero = (n: number | undefined): n is number => n !== undefined && Number.isInteger(n);
  if (!intero(depth) || depth < 1 || !intero(nodes) || !Number.isInteger(multipv) || multipv < 1 || !pv || pv.length === 0) return null;
  if ((cp === undefined) === (mate === undefined)) return null;
  if (cp !== undefined && !Number.isInteger(cp)) return null;
  if (mate !== undefined && !Number.isInteger(mate)) return null;
  const r: InfoMotore = { depth, multipv, nodes, pv };
  if (cp !== undefined) r.cp = cp;
  if (mate !== undefined) r.mate = mate;
  return r;
}

/** Converte la PV in UCI standard (arrocco) verificando ogni mossa con chess.js; al massimo `MAX_PV_PLIES` semimosse. */
export function normalizzaPv(fen: string, pv: readonly string[]): string[] {
  const out: string[] = [];
  let f = fen;
  for (const m of pv.slice(0, MAX_PV_PLIES)) {
    let u: string;
    try {
      u = arroccoUciStandard(f, m);
      f = applicaUci(f, u); // lancia se illegale
    } catch (e) {
      throw new ErroreMotore(`Il motore ha dato una mossa illegale "${m}" in "${f}": ${(e as Error).message}`);
    }
    out.push(u);
  }
  return out;
}

/**
 * Sceglie le linee di una sola profondità: la massima in cui sono presenti tutte le linee attese (1..attese).
 * Le linee di profondità diverse non si mescolano mai. Se nessuna profondità è completa restituisce null.
 */
export function scegliLinee(infos: readonly InfoMotore[], attese: number, distinte = false): { depth: number; righe: InfoMotore[]; nodes: number } | null {
  const perProfondita = new Map<number, Map<number, InfoMotore>>();
  for (const i of infos) {
    let m = perProfondita.get(i.depth);
    if (!m) perProfondita.set(i.depth, (m = new Map()));
    m.set(i.multipv, i); // a parità di profondità e linea vale l'ultima
  }
  for (const depth of [...perProfondita.keys()].sort((a, b) => b - a)) {
    const m = perProfondita.get(depth)!;
    const righe: InfoMotore[] = [];
    for (let k = 1; k <= attese; k++) {
      const r = m.get(k);
      if (!r) break;
      righe.push(r);
    }
    // Ricerca interrotta a metà iterazione: alla stessa profondità possono restare due linee con la stessa prima mossa
    // (una superata). Con `distinte` un insieme così non vale: si scende alla profondità precedente.
    if (righe.length === attese && (!distinte || new Set(righe.map((r) => r.pv[0])).size === attese)) return { depth, righe, nodes: Math.max(...righe.map((r) => r.nodes)) };
  }
  return null;
}

// ---- Analisi -------------------------------------------------------------------------------------
export interface OpzioniAnalisi {
  /** Nodi massimi (`go nodes`). */
  nodi: number;
  multipv: number;
  /** Id della fonte (registro SourceRef) scritto in `Evaluation.src`. */
  src: string;
  /** Profondità minima per `sufficiente` (default `MIN_EVAL_DEPTH`). */
  profonditaMinima?: number;
  timeoutMs?: number;
  /** Rifiuta le profondità in cui due linee hanno la stessa prima mossa (vedi `scegliLinee`). */
  lineeDistinte?: boolean;
}

export interface RisultatoAnalisi {
  /** Valutazione dal punto di vista del Bianco (SPEC 3.1); `depth` è la profondità realmente raggiunta, unica per tutte le linee (la massima in cui ci sono tutte quelle attese). */
  evaluation: Evaluation;
  /** false se la profondità raggiunta è sotto la minima: il chiamante raddoppia i nodi o dichiara "analisi non disponibile". */
  sufficiente: boolean;
  nodiRichiesti: number;
}

function haMosse(fen: string): boolean {
  return new Chess(fen).moves().length > 0;
}

/** Un processo del motore. Un'analisi alla volta. */
export class Processo {
  private figlio: ChildProcessWithoutNullStreams | null = null;
  private chiusoDefinitivo = false;
  private ascolto: ((riga: string) => void) | null = null;
  private fine: ((e: Error) => void) | null = null;

  async avvia(): Promise<void> {
    if (this.chiusoDefinitivo) throw new ErroreMotore('Pool chiuso');
    const f = spawn(process.execPath, [percorsoMotore()], { stdio: 'pipe' });
    this.figlio = f;
    f.stderr.on('data', () => undefined);
    // Scrivere su un processo morto dà EPIPE: va gestito, altrimenti Node va in crash.
    f.stdin.on('error', (e) => this.fine?.(new ErroreMotore(`Scrittura sul motore fallita: ${e.message}`)));
    f.on('error', (e) => this.fine?.(new ErroreMotore(`Processo del motore: ${e.message}`)));
    f.on('exit', (codice) => {
      if (this.figlio === f) this.figlio = null;
      this.fine?.(new ErroreMotore(`Il motore è terminato (codice ${codice})`));
    });
    createInterface({ input: f.stdout }).on('line', (r) => this.ascolto?.(r));
    await this.attendi((r) => r.startsWith('uciok'), () => this.invia('uci'), TIMEOUT_AVVIO_MS, 'avvio');
    this.invia(`setoption name Threads value ${PIPELINE_ENGINE.threads}`);
    this.invia(`setoption name Hash value ${PIPELINE_ENGINE.hashMb}`);
    await this.attendi((r) => r.startsWith('readyok'), () => this.invia('isready'), TIMEOUT_AVVIO_MS, 'isready');
  }

  private invia(c: string): void {
    if (!this.figlio) throw new ErroreMotore('Il motore non è in esecuzione');
    this.figlio.stdin.write(`${c}\n`);
  }

  /** Invia i comandi e aspetta la riga che soddisfa `fineSe`; riceve tutte le righe in `perRiga`. */
  private attendi(fineSe: (r: string) => boolean, partenza: () => void, timeoutMs: number, cosa: string, perRiga?: (r: string) => void): Promise<void> {
    // Se `chiudi()` è arrivata fra due `attendi` consecutive (non c'era nulla da rifiutare), la successiva rifiuta subito.
    if (this.chiusoDefinitivo) return Promise.reject(new ErroreMotore('Pool chiuso'));
    return new Promise((ok, ko) => {
      const chiudi = (): void => {
        clearTimeout(t);
        this.ascolto = null;
        this.fine = null;
      };
      const t = setTimeout(() => {
        chiudi();
        ko(new ErroreMotore(`Timeout (${timeoutMs} ms) del motore: ${cosa}`));
      }, timeoutMs);
      this.ascolto = (r) => {
        perRiga?.(r);
        if (fineSe(r)) {
          chiudi();
          ok();
        }
      };
      this.fine = (e) => {
        chiudi();
        ko(e);
      };
      try {
        partenza();
      } catch (e) {
        chiudi();
        ko(e as Error);
      }
    });
  }

  async analizza(fen: string, o: OpzioniAnalisi): Promise<RisultatoAnalisi> {
    const bianco = fen.split(' ')[1] === 'w';
    const tutte: InfoMotore[] = [];
    const attese = Math.min(o.multipv, new Chess(fen).moves().length);
    await this.attendi((r) => r.startsWith('readyok'), () => {
      this.invia('ucinewgame');
      this.invia(`setoption name MultiPV value ${o.multipv}`);
      this.invia('isready');
    }, TIMEOUT_AVVIO_MS, 'ucinewgame');
    await this.attendi((r) => r.startsWith('bestmove'), () => {
      this.invia(`position fen ${fen}`);
      this.invia(`go nodes ${o.nodi}`);
    }, o.timeoutMs ?? TIMEOUT_ANALISI_MS, `analisi di "${fen}"`, (r) => {
      const i = leggiInfo(r);
      if (i) tutte.push(i);
    });
    // Tutte le linee devono venire dalla stessa profondità (la massima in cui ci sono tutte quelle attese).
    const scelte = scegliLinee(tutte, attese, o.lineeDistinte);
    if (!scelte) throw new ErroreMotore(`Il motore non ha dato ${attese} linee complete alla stessa profondità per "${fen}"`);
    const { righe, depth, nodes } = scelte;
    const segno = bianco ? 1 : -1; // il motore scrive dal lato di chi muove: si riporta al Bianco
    const pvs: PvLine[] = righe.map((r) => {
      const linea: PvLine = { moves: normalizzaPv(fen, r.pv) };
      if (r.cp !== undefined) linea.cp = segno * r.cp + 0; // + 0 evita -0
      else linea.mate = segno * r.mate! + 0;
      return linea;
    });
    // `multipv` = numero di linee reali (il tipo Evaluation richiede pvs.length <= multipv).
    const evaluation: Evaluation = { src: o.src, depth, nodes, multipv: pvs.length, pvs };
    return { evaluation, sufficiente: depth >= (o.profonditaMinima ?? MIN_EVAL_DEPTH), nodiRichiesti: o.nodi };
  }

  /** Chiusura pulita: `quit`, poi kill se non esce entro 2 s. */
  async chiudi(): Promise<void> {
    this.chiusoDefinitivo = true;
    // La richiesta in corso (avvio o analisi) si rifiuta subito e il suo timer si cancella.
    const inCorso = this.fine;
    this.ascolto = null;
    this.fine = null;
    inCorso?.(new ErroreMotore('Pool chiuso'));
    const f = this.figlio;
    if (!f) return;
    const uscito = new Promise<void>((ok) => (f.exitCode !== null || f.signalCode !== null ? ok() : f.once('exit', () => ok())));
    try {
      f.stdin.write('quit\n');
      f.stdin.end();
    } catch {
      /* già chiuso */
    }
    const t = setTimeout(() => f.kill('SIGKILL'), 2000);
    await uscito;
    clearTimeout(t);
    this.figlio = null;
  }

  abbatti(): void {
    this.ascolto = null;
    this.fine = null;
    this.figlio?.kill('SIGKILL');
    this.figlio = null;
  }
}

export interface OpzioniPool {
  dimensione?: number;
}

interface Richiesta {
  fen: string;
  opzioni: OpzioniAnalisi;
  ok: (r: RisultatoAnalisi) => void;
  ko: (e: Error) => void;
}

/** Pool di processi del motore (default `PIPELINE_ENGINE.pool`). Ogni processo analizza una posizione alla volta. */
export class PoolStockfish {
  private readonly liberi: Processo[] = [];
  private readonly tutti: Processo[] = [];
  private readonly coda: Richiesta[] = [];
  private chiuso = false;
  private avvio: Promise<void> | null = null;
  readonly dimensione: number;

  constructor(o: OpzioniPool = {}) {
    this.dimensione = o.dimensione ?? PIPELINE_ENGINE.pool;
    if (!Number.isInteger(this.dimensione) || this.dimensione < 1) throw new ErroreMotore('Dimensione del pool non valida');
  }

  private async assicuraAvvio(): Promise<void> {
    this.avvio ??= (async () => {
      try {
        for (let i = 0; i < this.dimensione; i++) {
          if (this.chiuso) throw new ErroreMotore('Pool chiuso');
          const p = new Processo();
          this.tutti.push(p);
          await p.avvia();
          this.liberi.push(p);
        }
      } catch (e) {
        // Avvio fallito: si abbattono i processi già partiti e si azzera lo stato, così si può riprovare.
        this.tutti.splice(0).forEach((p) => p.abbatti());
        this.liberi.length = 0;
        this.avvio = null;
        throw e;
      }
    })();
    return this.avvio;
  }

  /** Analizza una posizione (FEN). Errore esplicito se il motore non risponde entro il tempo limite. */
  async analizza(fen: string, opzioni: OpzioniAnalisi): Promise<RisultatoAnalisi> {
    if (this.chiuso) throw new ErroreMotore('Pool chiuso');
    if (!Number.isInteger(opzioni.nodi) || opzioni.nodi < 1 || !Number.isInteger(opzioni.multipv) || opzioni.multipv < 1) {
      throw new ErroreMotore('Parametri non validi: nodi e multipv devono essere interi >= 1');
    }
    if (!haMosse(fen)) throw new ErroreMotore(`Posizione senza mosse legali (matto o stallo): "${fen}"`);
    await this.assicuraAvvio();
    if (this.chiuso) throw new ErroreMotore('Pool chiuso');
    return new Promise((ok, ko) => {
      this.coda.push({ fen, opzioni, ok, ko });
      this.smista();
    });
  }

  private smista(): void {
    while (!this.chiuso && this.coda.length > 0 && this.liberi.length > 0) {
      const p = this.liberi.shift()!;
      const r = this.coda.shift()!;
      p.analizza(r.fen, r.opzioni).then(
        (v) => {
          this.liberi.push(p);
          r.ok(v);
          this.smista();
        },
        (e: Error) => {
          // Dopo un errore o un timeout il processo non è più affidabile: si sostituisce (non se il pool è chiuso).
          p.abbatti();
          if (this.chiuso) {
            r.ko(e);
            return;
          }
          const n = new Processo();
          const k = this.tutti.indexOf(p);
          if (k >= 0) this.tutti[k] = n;
          r.ko(e);
          n.avvia().then(
            () => {
              this.liberi.push(n);
              this.smista();
            },
            (e2: Error) => {
              // Non si riesce a riavviare: il pool resta con meno processi; se non ne ha più, le richieste in coda falliscono.
              const i = this.tutti.indexOf(n);
              if (i >= 0) this.tutti.splice(i, 1);
              if (this.tutti.length === 0) this.coda.splice(0).forEach((q) => q.ko(e2));
            },
          );
        },
      );
    }
  }

  /** Chiusura pulita di tutti i processi (`quit`). */
  async chiudi(): Promise<void> {
    this.chiuso = true;
    this.coda.splice(0).forEach((q) => q.ko(new ErroreMotore('Pool chiuso')));
    // Prima si chiudono i processi (rifiutando subito avvio e analisi in corso), poi si aspetta la fine dell'avvio.
    await Promise.all(this.tutti.map((p) => p.chiudi()));
    try {
      await this.avvio;
    } catch {
      /* avvio fallito o interrotto: si chiude comunque */
    }
    await Promise.all(this.tutti.map((p) => p.chiudi()));
  }
}

/**
 * Analisi con la regola della SPEC 4.5: se la profondità è sotto la minima si raddoppiano i nodi (al massimo
 * `raddoppi` volte, predefinito `PIPELINE_ENGINE.maxDoublings`). Accetta anche un motore finto con la stessa forma di `analizza`. Se resta insufficiente il risultato lo dice (`sufficiente: false`).
 */
export async function analizzaConRaddoppio<O extends { nodi: number }, R extends { sufficiente: boolean }>(
  pool: { analizza(fen: string, opzioni: O): Promise<R> }, fen: string, opzioni: O, raddoppi: number = PIPELINE_ENGINE.maxDoublings,
): Promise<R> {
  let nodi = opzioni.nodi;
  let r = await pool.analizza(fen, { ...opzioni, nodi });
  for (let i = 0; i < raddoppi && !r.sufficiente; i++) {
    nodi *= 2;
    r = await pool.analizza(fen, { ...opzioni, nodi });
  }
  return r;
}

/** Parametri della voce del registro delle fonti (`SourceRef.params`, SPEC 3.2) per un'analisi del motore. */
export function parametriFonteMotore(nodi: number, multipv: number): { engine: string; nodes: number; multipv: number; hash: number } {
  return { engine: PIPELINE_ENGINE.name, nodes: nodi, multipv, hash: PIPELINE_ENGINE.hashMb };
}
