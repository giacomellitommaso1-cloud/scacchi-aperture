// data:confronto-motori (V1-064): confronto tra Stockfish leggero (quello del browser) e completo (quello della pipeline)
// su posizioni dopo errori reali della fascia. Nessuna rete. Ripartibile: i risultati parziali stanno in `.cache/confronto-motori/`.
// Uso: npx tsx scripts/data-confronto-motori.ts [--posizioni=N] [--solo-rapporto]
//   (consigliato: nice -n 10 npm run data:confronto-motori)
// Da zero: cancella `.cache/confronto-motori/`. La selezione si salva alla prima esecuzione, così la ripresa lavora sulle stesse posizioni
// anche se nel frattempo `data:valutazioni` ha aggiunto dati.
import { spawn } from 'node:child_process';
import type { ChildProcessWithoutNullStreams } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { createInterface } from 'node:readline';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { positionKey } from '../src/core/chess';
import { LIVE_ENGINE, MIN_EVAL_DEPTH, PIPELINE_ENGINE, SOUND_LOSS_CP, WRONG_MOVE_MIN_FREQ } from '../src/core/params';
import { lineScore } from '../src/core/repertoire/score';
import { SRC_MOTORE } from '../src/engine/motore';
import { daInfo, leggiInfo, ultimaLinea } from '../src/engine/uci';
import type { InfoMotore } from '../src/engine/uci';
import type { Evaluation } from '../src/core/model';
import { CARTELLA_RIEPILOGHI } from './lib/fonti';
import { fenDaChiave } from './lib/frequenze';
import { jsonStabile } from './lib/segreti';
import { analizzaConRaddoppio, PoolStockfish } from './lib/stockfish';
import { RADICE } from './lib/token';
import { leggiValutazioniNote } from './lib/valutazioni';
import { mediana, POSIZIONI_CONFRONTO, SEME_CONFRONTO, scegliPosizioni, statisticheConfronto, trovaErrori } from './lib/confronto-motori';
import type { Coppia, Errore, Esito, VoceFreq } from './lib/confronto-motori';

const CACHE = join(RADICE, '.cache', 'confronto-motori');
const FILE_SELEZIONE = join(CACHE, 'selezione.json');
const FILE_RISULTATI = join(CACHE, 'risultati.jsonl');
const RAPPORTO = join(CARTELLA_RIEPILOGHI, 'confronto-motori.json');
const LIVELLI_USATI = [2, 3];

const argv = process.argv.slice(2);
const opzione = (nome: string): string | undefined => argv.find((a) => a.startsWith(`--${nome}=`))?.split('=')[1];
const N = Number(opzione('posizioni') ?? POSIZIONI_CONFRONTO);
const soloRapporto = argv.includes('--solo-rapporto');

const sha = (p: string): string => createHash('sha256').update(readFileSync(p)).digest('hex');
const richiesta = createRequire(import.meta.url);
const cartellaPacchetto = dirname(richiesta.resolve('stockfish/package.json'));
const versionePacchetto = (JSON.parse(readFileSync(join(cartellaPacchetto, 'package.json'), 'utf8')) as { version: string }).version;
const FILE_LEGGERO = join(cartellaPacchetto, 'bin', 'stockfish-19-lite-single.js');
const FILE_LEGGERO_WASM = FILE_LEGGERO.replace(/\.js$/, '.wasm');
const FILE_PUBLIC = join(RADICE, 'public', 'engine', 'stockfish-19-lite-single.js');
const FILE_PUBLIC_WASM = FILE_PUBLIC.replace(/\.js$/, '.wasm');

// ---- Motore leggero come nel browser (src/engine/motore.ts; stesso codice UCI, ma non `creaMotore`): Hash 16, ucinewgame, `go movetime 2000 depth 18`,
// tempo totale 5000 ms, profondità minima 10, una sola linea, ultima riga completa letta con `src/engine/uci`.
class Leggero {
  private f: ChildProcessWithoutNullStreams | null = null;
  private ascolto: ((r: string) => void) | null = null;

  async avvia(): Promise<void> {
    this.f = spawn(process.execPath, [FILE_LEGGERO], { stdio: 'pipe' });
    this.f.stderr.on('data', () => undefined);
    createInterface({ input: this.f.stdout }).on('line', (r) => this.ascolto?.(r));
    await this.attendi('uciok', 'uci');
    this.f.stdin.write(`setoption name Hash value ${LIVE_ENGINE.hashMb}\n`);
    await this.attendi('readyok', 'isready');
  }

  private attendi(fine: string, comando: string, perRiga?: (r: string) => void, timeoutMs = 60_000): Promise<void> {
    return new Promise((ok, ko) => {
      const t = setTimeout(() => ko(new Error(`Timeout in attesa di ${fine}`)), timeoutMs);
      this.ascolto = (r) => {
        perRiga?.(r);
        if (r.startsWith(fine)) {
          clearTimeout(t);
          this.ascolto = null;
          ok();
        }
      };
      this.f!.stdin.write(`${comando}\n`);
    });
  }

  async analizza(fen: string): Promise<{ esito: Esito | null; ms: number; motivo?: string }> {
    const infos: InfoMotore[] = [];
    const inizio = Date.now();
    // Come il browser: ucinewgame e position senza `isready` in mezzo (il motore elabora i comandi in ordine).
    this.f!.stdin.write('ucinewgame\n');
    this.f!.stdin.write(`position fen ${fen}\n`);
    await this.attendi('bestmove', `go movetime ${LIVE_ENGINE.movetimeMs} depth ${LIVE_ENGINE.maxDepth}`, (r) => {
      const i = leggiInfo(r);
      if (i) infos.push(i);
    }, LIVE_ENGINE.totalLimitMs * 4);
    const ms = Date.now() - inizio;
    if (ms > LIVE_ENGINE.totalLimitMs) return { esito: null, ms, motivo: 'tempo-scaduto' };
    const u = ultimaLinea(infos);
    if (!u) return { esito: null, ms, motivo: 'senza-risultato' };
    if (u.depth < LIVE_ENGINE.minDepth) return { esito: null, ms, motivo: 'profondita-insufficiente' };
    return { esito: esitoDa(daInfo(fen, u, SRC_MOTORE.lite)), ms };
  }

  chiudi(): void {
    this.f?.stdin.write('quit\n');
    this.f?.stdin.end();
    setTimeout(() => this.f?.kill('SIGKILL'), 2000).unref();
  }
}

function esitoDa(e: Evaluation): Esito {
  const l = e.pvs[0]!;
  return { mossa: l.moves[0]!, punteggio: lineScore(l)!, depth: e.depth };
}

// ---- Selezione --------------------------------------------------------------------------------------
interface Selezione {
  seme: string;
  richieste: number;
  livelli: number[];
  candidati: number;
  scelte: Errore[];
  fonti: { frequenze: Record<string, { retrievedAt: string; params: unknown }>; valutazioni: { file: string; sha256: string }[] };
  creataIl: string;
}

function leggiFrequenze(l: number): { entries: Map<string, VoceFreq>; fonte: { retrievedAt: string; params: unknown } } {
  const f = JSON.parse(gunzipSync(readFileSync(join(RADICE, 'data', 'checkpoint', `frequenze-l${l}.json.gz`))).toString('utf8')) as { entries: Record<string, VoceFreq>; fonte: { retrievedAt: string; params: unknown } };
  return { entries: new Map(Object.entries(f.entries)), fonte: { retrievedAt: f.fonte.retrievedAt, params: f.fonte.params } };
}

function selezionaOCarica(): Selezione {
  if (existsSync(FILE_SELEZIONE)) {
    const s = JSON.parse(readFileSync(FILE_SELEZIONE, 'utf8')) as Selezione;
    if (s.richieste === N && s.seme === SEME_CONFRONTO) return s;
    throw new Error(`${FILE_SELEZIONE} è di un'altra corsa (richieste ${s.richieste}): cancella .cache/confronto-motori/ per ricominciare`);
  }
  const livelli = new Map<number, Map<string, VoceFreq>>();
  const fonti: Selezione['fonti']['frequenze'] = {};
  for (const l of LIVELLI_USATI) {
    const { entries, fonte } = leggiFrequenze(l);
    livelli.set(l, entries);
    fonti[`l${l}`] = fonte;
  }
  const checkpoint = join(RADICE, 'data', 'checkpoint', 'valutazioni.json.gz');
  const evals = leggiValutazioniNote(join(RADICE, '.cache', 'valutazioni'), checkpoint);
  const candidati = trovaErrori(livelli, evals);
  const scelte = scegliPosizioni(candidati, N, SEME_CONFRONTO);
  const s: Selezione = {
    seme: SEME_CONFRONTO, richieste: N, livelli: LIVELLI_USATI, candidati: candidati.length, scelte,
    fonti: { frequenze: fonti, valutazioni: [{ file: 'data/checkpoint/valutazioni.json.gz', sha256: sha(checkpoint) }, { file: '.cache/valutazioni/archivio-figli.json.gz', sha256: sha(join(RADICE, '.cache', 'valutazioni', 'archivio-figli.json.gz')) }] },
    creataIl: new Date().toISOString(),
  };
  mkdirSync(CACHE, { recursive: true });
  writeFileSync(FILE_SELEZIONE, JSON.stringify(s));
  return s;
}

// ---- Calcolo -----------------------------------------------------------------------------------------
interface RigaRisultato extends Coppia {
  motivoLeggero?: string;
  motivoCompleto?: string;
  nodiCompleto?: number;
}
function leggiRisultati(): Map<string, RigaRisultato> {
  const m = new Map<string, RigaRisultato>();
  if (!existsSync(FILE_RISULTATI)) return m;
  for (const r of readFileSync(FILE_RISULTATI, 'utf8').split('\n')) {
    if (!r.trim()) continue;
    try {
      const x = JSON.parse(r) as RigaRisultato;
      m.set(x.key, x);
    } catch {
      /* riga troncata da un'interruzione: la posizione si rifà */
    }
  }
  return m;
}

async function calcola(s: Selezione, fatti: Map<string, RigaRisultato>): Promise<void> {
  const da = s.scelte.filter((e) => !fatti.has(e.key));
  if (da.length === 0) return;
  console.log(`Da calcolare: ${da.length} posizioni (già fatte: ${fatti.size})`);
  const leggero = new Leggero();
  const pool = new PoolStockfish({ dimensione: 1 });
  let fermo = false;
  process.on('SIGINT', () => (fermo = true));
  process.on('SIGTERM', () => (fermo = true));
  try {
    await leggero.avvia();
    let i = 0;
    for (const e of da) {
      if (fermo) break;
      const fen = `${fenDaChiave(e.key)}`;
      if (new Chess(fen).moves().length === 0) throw new Error(`Posizione senza mosse: ${e.key}`);
      const l = await leggero.analizza(fen);
      let completo: Esito | null = null;
      let nodi: number | undefined;
      let motivoCompleto: string | undefined;
      const r = await analizzaConRaddoppio(pool, fen, { nodi: PIPELINE_ENGINE.refutationNodes, multipv: 1, src: SRC_MOTORE.completo });
      if (r.sufficiente) {
        completo = esitoDa(r.evaluation);
        nodi = r.evaluation.nodes;
      } else motivoCompleto = 'profondita-sotto-18';
      const riga: RigaRisultato = { key: e.key, leggero: l.esito, completo, leggeroMs: l.ms };
      if (l.motivo) riga.motivoLeggero = l.motivo;
      if (motivoCompleto) riga.motivoCompleto = motivoCompleto;
      if (nodi !== undefined) riga.nodiCompleto = nodi;
      const esistente = existsSync(FILE_RISULTATI) ? readFileSync(FILE_RISULTATI, 'utf8') : '';
      // se un'interruzione ha lasciato una riga troncata senza `\n`, la nuova riga non deve incollarvisi
      appendFileSync(FILE_RISULTATI, `${esistente.length > 0 && !esistente.endsWith('\n') ? '\n' : ''}${JSON.stringify(riga)}\n`);
      fatti.set(e.key, riga);
      if (++i % 10 === 0) console.log(`${fatti.size}/${s.scelte.length}`);
    }
  } finally {
    leggero.chiudi();
    await pool.chiudi();
  }
}

// ---- Rapporto ----------------------------------------------------------------------------------------
function conta<T>(v: readonly T[], chiave: (x: T) => string): Record<string, number> {
  const o: Record<string, number> = {};
  for (const x of v) o[chiave(x)] = (o[chiave(x)] ?? 0) + 1;
  return Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
}

function scriviRapporto(s: Selezione, fatti: Map<string, RigaRisultato>): void {
  const righe = s.scelte.map((e) => fatti.get(e.key)).filter((x): x is RigaRisultato => x !== undefined);
  const nodiC = righe.map((r) => r.nodiCompleto).filter((x): x is number => x !== undefined);
  const rapporto = {
    tipo: 'confronto-motori',
    compito: 'V1-064',
    metadati: {
      data: new Date().toISOString(),
      completo: righe.length === s.scelte.length,
      posizioniRichieste: s.richieste,
      posizioniCandidate: s.candidati,
      posizioniAnalizzate: righe.length,
      selezione: {
        seme: s.seme,
        creataIl: s.creataIl,
        regola: 'posizione subito dopo una mossa giocata dalla fascia (livelli 2 e 3) con almeno 1% e 10 partite della posizione, che perde almeno la soglia rispetto alla migliore (valutazioni dell\'archivio, profondita >= 18, linea migliore di padre e figlio); elenco ordinato per chiave, mescolato con Fisher-Yates e generatore mulberry32 dal seme (FNV-1a), prime N, poi ordinate per chiave',
        sogliaPerditaCp: SOUND_LOSS_CP,
        minimoFrequenzaMossa: WRONG_MOVE_MIN_FREQ,
        perLivelloNota: 'una posizione puo stare in piu livelli (2 e 3): la somma di perLivello supera il numero di posizioni',
        perLivello: conta(s.scelte.flatMap((e) => e.livelli), (l) => `livello-${l}`),
        perLato: conta(s.scelte, (e) => (e.lato === 'w' ? 'mossa-del-bianco' : 'mossa-del-nero')),
        perditaMediana: s.scelte.length ? mediana(s.scelte.map((e) => e.perdita)) : null,
        fonti: s.fonti,
      },
      motori: {
        leggero: {
          nome: SRC_MOTORE.lite, pacchetto: `stockfish ${versionePacchetto}`, file: 'stockfish-19-lite-single.js', sha256Js: sha(FILE_LEGGERO),
          sha256Wasm: sha(FILE_LEGGERO_WASM), identicoAQuelloDelBrowser: existsSync(FILE_PUBLIC) && existsSync(FILE_PUBLIC_WASM) ? sha(FILE_PUBLIC) === sha(FILE_LEGGERO) && sha(FILE_PUBLIC_WASM) === sha(FILE_LEGGERO_WASM) : 'public/engine non presente (si crea con npm run build)',
          parametri: { movetimeMs: LIVE_ENGINE.movetimeMs, maxDepth: LIVE_ENGINE.maxDepth, hashMb: LIVE_ENGINE.hashMb, minDepth: LIVE_ENGINE.minDepth, tempoTotaleMs: LIVE_ENGINE.totalLimitMs, threads: 1, multipv: 1 },
          eseguitoIn: `Node ${process.version} (stesso file WASM del browser, ma non nel browser: la velocita puo differire)`,
        },
        completo: {
          nome: SRC_MOTORE.completo, pacchetto: `stockfish ${versionePacchetto}`, file: 'stockfish-19-single.js', sha256Js: sha(join(cartellaPacchetto, 'bin', 'stockfish-19-single.js')),
          parametri: { nodi: PIPELINE_ENGINE.refutationNodes, nodiRaddoppiatiSeProfonditaSotto: MIN_EVAL_DEPTH, maxRaddoppi: PIPELINE_ENGINE.maxDoublings, hashMb: PIPELINE_ENGINE.hashMb, threads: PIPELINE_ENGINE.threads, multipv: 1 },
          nodiRealiMediana: nodiC.length ? mediana(nodiC) : null,
        },
      },
      macchina: { cpu: 4, nota: 'condivisa con altri processi durante la corsa; il motore leggero usa il tempo reale (2 s), quindi con la macchina carica puo raggiungere meno profondita' },
    },
    risultati: statisticheConfronto(righe),
    motiviNonDisponibile: {
      leggero: conta(righe.filter((r) => !r.leggero), (r) => r.motivoLeggero ?? 'sconosciuto'),
      completo: conta(righe.filter((r) => !r.completo), (r) => r.motivoCompleto ?? 'sconosciuto'),
    },
    posizioni: s.scelte.flatMap((e) => {
      const r = fatti.get(e.key);
      return r ? [{ key: e.key, mossaDellErrore: e.uci, perditaCp: e.perdita, leggero: r.leggero, completo: r.completo, leggeroMs: r.leggeroMs }] : [];
    }),
  };
  mkdirSync(dirname(RAPPORTO), { recursive: true });
  writeFileSync(RAPPORTO, jsonStabile(rapporto));
  console.log(`Rapporto scritto: ${RAPPORTO}`);
  console.log(JSON.stringify(rapporto.risultati, null, 1));
}

async function main(): Promise<void> {
  const s = selezionaOCarica();
  console.log(`Candidati: ${s.candidati}; scelte: ${s.scelte.length} (richieste ${s.richieste})`);
  for (const e of s.scelte) if (positionKey(fenDaChiave(e.key)) !== e.key) throw new Error(`Chiave non canonica: ${e.key}`);
  const fatti = leggiRisultati();
  if (!soloRapporto) await calcola(s, fatti);
  scriviRapporto(s, fatti);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
