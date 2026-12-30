// V1-018 data:valutazioni (SPEC 4.5): valutazioni delle posizioni dell'insieme, in ordine di priorità
// archivio di Lichess -> cloud eval -> Stockfish in Node. Questo modulo non avvia nulla da solo: filtro dell'archivio,
// conversione delle linee, scelta della fonte, formato dei file (checkpoint e cache) e cloud eval con client iniettato.
// Regola n.1: ogni valutazione ha fonte e profondità; ogni linea è rigiocata con chess.js prima di essere salvata.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { gunzipSync, gzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { FORMAT_VERSION, registryFrom, validateEvaluation, validateSourceRef } from '../../src/core/model';
import type { Evaluation, PvLine, SourceRef } from '../../src/core/model';
import { CLOUD_EVAL_MAX_PER_RUN, CLOUD_EVAL_MULTIPV, MAX_PV_PLIES, MIN_EVAL_DEPTH, MIN_PVS_MY_POSITION } from '../../src/core/params';
import { fenDaChiave, sha256 } from './frequenze';
import type { ClientHttp } from './http';
import { ErroreCacheAssente } from './http';
import { scriviSicuro } from './segreti';
import { analizzaConRaddoppio } from './stockfish';

// ---- Fonti ---------------------------------------------------------------------------------------
export const NOMI_FONTE = ['archivio', 'cloud', 'stockfish'] as const;
export type NomeFonte = (typeof NOMI_FONTE)[number];
/** Id delle voci del registro delle fonti (kind uguale all'id). */
export const ID_FONTE: Record<NomeFonte, string> = { archivio: 'lichess-eval-archive', cloud: 'lichess-cloud-eval', stockfish: 'stockfish-pipeline' };
/** Profondità massima ammessa dal modello dei dati (`validateEvaluation`): l'archivio ha anche valori più alti (es. 245). */
export const MAX_EVAL_DEPTH = 200;
export const URL_ARCHIVIO = 'https://database.lichess.org/lichess_db_eval.jsonl.zst';
export const URL_CLOUD = 'https://lichess.org/api/cloud-eval';
export const nomeFonte = (src: string): NomeFonte | undefined => NOMI_FONTE.find((n) => ID_FONTE[n] === src);
/** Priorità: più basso = preferito (SPEC 4.5). */
const priorita = (e: Evaluation): number => {
  const n = nomeFonte(e.src);
  return n === undefined ? NOMI_FONTE.length : NOMI_FONTE.indexOf(n);
};

/**
 * Aggiunge al registro `fonti` i metadati della fonte di un'analisi copiata da un altro file. Stesso id con altri metadati
 * (un altro passaggio sull'archivio, altri parametri del motore) = errore: non si etichetta un'analisi con quelli di un'altra.
 */
export function aggiungiFonte(fonti: Record<string, SourceRef>, fonte: SourceRef): void {
  const gia = fonti[fonte.id];
  if (gia && !isDeepStrictEqual(gia, fonte)) throw new Error(`Fonte "${fonte.id}": due passaggi con metadati diversi (${gia.retrievedAt} e ${fonte.retrievedAt}); i file di valutazioni non si possono mescolare`);
  fonti[fonte.id] = fonte;
}

// ---- Posizioni e linee --------------------------------------------------------------------------
export const fenCompleta = (chiave: string): string => fenDaChiave(chiave);
export function mosseLegali(chiave: string): number {
  return new Chess(fenCompleta(chiave)).moves().length;
}

export class ErroreLinea extends Error {
  constructor(messaggio: string) {
    super(messaggio);
    this.name = 'ErroreLinea';
  }
}

/**
 * Converte una linea UCI scritta come Chess960 (arrocco = re che cattura la propria torre, es. e1h1) in UCI standard
 * (e1g1), rigiocando ogni mossa con chess.js. Una mossa illegale lancia `ErroreLinea`. Al massimo `max` semimosse.
 * Una sola istanza di chess.js per linea (V1-070: prima si ricaricava la FEN tre volte per mossa, ~4 ms per riga che corrisponde).
 * Stesse regole di `arroccoUciStandard` e `applicaUci` di `src/core/chess`: re che prende la propria torre sulla stessa traversa,
 * a distanza di almeno 2 colonne; una promozione superflua (es. e2e4q) è rifiutata.
 */
export function lineaUciStandard(fen: string, linea: string | readonly string[], max: number = MAX_PV_PLIES): { moves: string[]; arrocchi: number } {
  const token = typeof linea === 'string' ? linea.split(' ').filter((t) => t !== '') : [...linea];
  if (token.length === 0) throw new ErroreLinea('linea vuota');
  const moves: string[] = [];
  let arrocchi = 0;
  let g: Chess;
  try {
    g = new Chess(fen);
  } catch (e) {
    throw new ErroreLinea(`mossa "${token[0]}" non legale in "${fen}": FEN non valida (${(e as Error).message})`);
  }
  for (const m of token.slice(0, max)) {
    const p = REGEX_UCI.exec(m);
    if (!p) throw new ErroreLinea(`mossa "${m}" non legale in "${g.fen()}": UCI non valido: "${m}"`);
    const da = p[1]!, a = p[2]!, promo = p[3];
    let verso = a;
    if (!promo && da[1] === a[1] && Math.abs(a.charCodeAt(0) - da.charCodeAt(0)) >= 2) {
      const re = g.get(da as never), bersaglio = g.get(a as never);
      if (re && re.type === 'k' && bersaglio && bersaglio.type === 'r' && bersaglio.color === re.color) {
        verso = `${a[0]! > da[0]! ? 'g' : 'c'}${da[1]}`;
        arrocchi++;
      }
    }
    try {
      const mossa = g.move({ from: da, to: verso, promotion: promo });
      if ((mossa.promotion ?? undefined) !== promo) throw new Error('promozione non valida');
    } catch (e) {
      // Dopo un errore `g` può avere già giocato la mossa (promozione superflua): la FEN del messaggio è solo indicativa.
      throw new ErroreLinea(`mossa "${m}" non legale in "${g.fen()}": ${(e as Error).message}`);
    }
    moves.push(verso === a ? m : `${da}${verso}`);
  }
  return { moves, arrocchi };
}
const REGEX_UCI = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/;

/** Una valutazione serve se ha la profondità minima e abbastanza linee (o tutte le mosse legali se sono meno). */
export function accettabile(e: Evaluation | undefined, linee: number, legali: number, minDepth: number = MIN_EVAL_DEPTH): boolean {
  return e !== undefined && e.depth >= minDepth && e.pvs.length >= Math.min(linee, legali);
}

/**
 * Fra due valutazioni della stessa posizione: prima quella che serve, poi la fonte di priorità più alta
 * (archivio, cloud, Stockfish), poi la più profonda, poi quella con più linee; a parità resta `a`.
 */
export function migliore(a: Evaluation | undefined, b: Evaluation | undefined, linee: number, legali: number): Evaluation | undefined {
  if (a === undefined || b === undefined) return a ?? b;
  const sa = accettabile(a, linee, legali), sb = accettabile(b, linee, legali);
  if (sa !== sb) return sa ? a : b;
  if (sa) {
    if (priorita(a) !== priorita(b)) return priorita(a) < priorita(b) ? a : b;
    if (a.depth !== b.depth) return a.depth > b.depth ? a : b;
    return b.pvs.length > a.pvs.length ? b : a;
  }
  if (a.pvs.length !== b.pvs.length) return a.pvs.length > b.pvs.length ? a : b;
  return b.depth > a.depth ? b : a;
}

// ---- Scelta della fonte (archivio -> cloud -> Stockfish) -----------------------------------------
export interface FonteValutazione {
  nome: NomeFonte;
  /** Valutazione della posizione o `null` se la fonte non ce l'ha. Può rifiutare con un errore: la posizione passa alla fonte successiva. */
  ottieni(chiave: string, linee: number): Promise<Evaluation | null>;
}
export interface EsitoScelta {
  evaluation?: Evaluation;
  fonte?: NomeFonte;
  /** Fonti interrogate che non hanno dato una valutazione utilizzabile, con il motivo. */
  tentativi: { fonte: NomeFonte; motivo: 'assente' | 'insufficiente' | 'errore'; /** Causa, solo per `errore` (429 esaurito, rete...). */ errore?: string }[];
}
/**
 * Prova le fonti nell'ordine dato (archivio, cloud, Stockfish). La prima che dà una valutazione accettabile
 * (profondità >= minima e abbastanza linee) vince; una valutazione insufficiente non si usa mai: si passa oltre.
 */
export async function scegliFonte(chiave: string, linee: number, fonti: readonly FonteValutazione[], minDepth: number = MIN_EVAL_DEPTH): Promise<EsitoScelta> {
  const legali = mosseLegali(chiave);
  const tentativi: EsitoScelta['tentativi'] = [];
  for (const f of fonti) {
    let e: Evaluation | null;
    try {
      e = await f.ottieni(chiave, linee);
    } catch (err) {
      tentativi.push({ fonte: f.nome, motivo: 'errore', errore: err instanceof Error ? err.message : String(err) });
      continue;
    }
    if (e === null) tentativi.push({ fonte: f.nome, motivo: 'assente' });
    else if (!accettabile(e, linee, legali, minDepth)) tentativi.push({ fonte: f.nome, motivo: 'insufficiente' });
    else return { evaluation: e, fonte: f.nome, tentativi };
  }
  return { tentativi };
}

// ---- Archivio delle valutazioni: filtro ------------------------------------------------------------
export interface StatFiltro {
  righe: number;
  righeMalformate: number;
  /** Righe la cui posizione è tra le chiavi cercate. */
  corrispondenze: number;
  /** Valutazioni con profondità >= minima delle righe che corrispondono. */
  valutazioniProfonde: number;
  /** Valutazioni salvate (una per posizione). */
  scelte: number;
  /** Valutazioni scartate perché una linea non è legale (mai salvate). */
  lineeIllegali: number;
  /** Mosse di arrocco Chess960 convertite in UCI standard nelle valutazioni salvate. */
  arrocchiConvertiti: number;
  /** Posizioni con la sola valutazione sotto la profondità minima. */
  soloSottoProfondita: number;
  /** Valutazioni scartate perché più profonde di `MAX_EVAL_DEPTH` (il modello non le ammette; sono ricerche di matto). */
  oltreProfondita: number;
}
export const statFiltroVuote = (): StatFiltro => ({ righe: 0, righeMalformate: 0, corrispondenze: 0, valutazioniProfonde: 0, scelte: 0, lineeIllegali: 0, arrocchiConvertiti: 0, soloSottoProfondita: 0, oltreProfondita: 0 });

interface PvGrezza { cp?: number; mate?: number; line: string }
interface EvalGrezza { pvs: PvGrezza[]; knodes: number; depth: number }
const INIZIO_RIGA = '{"fen":"';

/** Estrae la chiave dalla riga senza leggere il JSON (formato dell'archivio: `{"fen":"<4 campi>","evals":[...]}`). */
export function chiaveDaRiga(riga: string): string | null {
  if (!riga.startsWith(INIZIO_RIGA)) return null;
  const fine = riga.indexOf('"', INIZIO_RIGA.length);
  if (fine < 0) return null;
  const k = riga.slice(INIZIO_RIGA.length, fine);
  if (k.includes('\\')) { // escape JSON nella FEN (mai visto nell'archivio): si legge il JSON, come prima del filtro veloce
    try {
      const f = (JSON.parse(riga) as { fen?: unknown }).fen;
      return typeof f === 'string' ? f : null;
    } catch {
      return null;
    }
  }
  return k;
}

function leggiEvalGrezze(riga: string): EvalGrezza[] | null {
  let o: unknown;
  try {
    o = JSON.parse(riga);
  } catch {
    return null;
  }
  const evals = (o as { evals?: unknown } | null)?.evals;
  if (!Array.isArray(evals)) return null;
  const out: EvalGrezza[] = [];
  for (const e of evals as Record<string, unknown>[]) {
    const pvs = e['pvs'];
    if (!Number.isInteger(e['depth']) || (e['depth'] as number) < 1 || typeof e['knodes'] !== 'number' || !Array.isArray(pvs) || pvs.length === 0) return null;
    for (const p of pvs as Record<string, unknown>[]) {
      const cp = p['cp'], mate = p['mate'];
      if (typeof p['line'] !== 'string' || (cp === undefined) === (mate === undefined)) return null;
      if (cp !== undefined && !Number.isInteger(cp)) return null;
      if (mate !== undefined && (!Number.isInteger(mate) || mate === 0)) return null;
    }
    out.push(e as unknown as EvalGrezza);
  }
  return out;
}

/**
 * Archivio e cloud di Lichess a volte ripetono una linea (V2-017): di due linee con la stessa prima mossa resta la prima.
 * `multipv` è il numero di linee che restano.
 */
export function senzaDoppioni(pvs: readonly PvLine[]): PvLine[] {
  return unaPerMossa(pvs, (p) => p.moves[0]!);
}
function unaPerMossa<T>(linee: readonly T[], prima: (l: T) => string): T[] {
  const viste = new Set<string>();
  return linee.filter((l) => !viste.has(prima(l)) && viste.add(prima(l)) !== undefined);
}

/**
 * Converte una valutazione dell'archivio in `Evaluation` (UCI standard, linee rigiocate); lancia `ErroreLinea` se una linea è illegale.
 * Segno: `cp` e `mate` dell'archivio sono dal punto di vista del **Bianco** (come `Evaluation`, SPEC 3.1), quindi si copiano senza
 * cambiarli, anche con il Nero al tratto. La pagina database.lichess.org non lo dice: provato con Stockfish locale
 * (`scripts/verifica-segno-archivio.ts`, esito in docs/DECISIONS.md).
 */
export function daArchivio(chiave: string, e: EvalGrezza): { evaluation: Evaluation; arrocchi: number } {
  let arrocchi = 0;
  const fen = fenCompleta(chiave);
  const pvs = senzaDoppioni(e.pvs.map((p) => {
    const l = lineaUciStandard(fen, p.line);
    arrocchi += l.arrocchi;
    return p.cp !== undefined ? { moves: l.moves, cp: p.cp } : { moves: l.moves, mate: p.mate! };
  }));
  return { evaluation: { src: ID_FONTE.archivio, depth: e.depth, knodes: e.knodes, multipv: pvs.length, pvs }, arrocchi };
}

export interface RisultatoFiltro {
  trovate: Map<string, Evaluation>;
  stat: StatFiltro;
}

/**
 * Legge l'archivio riga per riga e tiene solo le posizioni con chiave in `chiavi`. Per ogni posizione sceglie la valutazione
 * con profondità massima tra quelle con almeno `MIN_PVS_MY_POSITION` linee (o tutte le mosse legali); se non ce ne sono,
 * la più profonda con la profondità minima. L'archivio non si salva: passa e basta.
 * Le righe devono avere la chiave a 4 campi (senza contatori); le chiavi con casa en passant coincidono con quelle di
 * chess.js perché l'archivio la scrive solo se la presa è legale (verificato su 1.158 righe, nessuna differenza).
 */
export async function filtraArchivio(righe: AsyncIterable<string>, chiavi: ReadonlySet<string>, o: { minDepth?: number; inizia?: Map<string, Evaluation> } = {}): Promise<RisultatoFiltro> {
  const f = new FiltroArchivio(chiavi, o.minDepth, o.inizia);
  for await (const riga of righe) f.riga(riga);
  return f.risultato();
}

/**
 * Il filtro dell'archivio riga per riga, con lo stato fuori dal ciclo (V1-070): chi legge può salvare le valutazioni trovate e le
 * statistiche anche se il flusso cade a metà. Il filtro è veloce perché la chiave si estrae con operazioni sulle stringhe
 * (`chiaveDaRiga`) e `JSON.parse` e il rigioco con chess.js si fanno solo per le righe la cui chiave è cercata.
 */
export class FiltroArchivio {
  readonly stat = statFiltroVuote();
  /** Valutazioni trovate dall'ultimo `preleva` (o tutte, se non si preleva mai). */
  private trovate: Map<string, Evaluation>;
  private readonly sotto = new Set<string>();
  /** Modifiche a `sotto` dopo l'ultimo punto sicuro: chiave e presenza di prima. */
  private diario: [string, boolean][] = [];
  /** Tempo speso sulle righe che corrispondono (JSON.parse + chess.js), in ms. Solo misura, non entra nei dati. */
  msCorrispondenze = 0;
  constructor(private readonly chiavi: ReadonlySet<string>, private readonly minDepth: number = MIN_EVAL_DEPTH, inizia?: Map<string, Evaluation>) {
    this.trovate = inizia ?? new Map<string, Evaluation>();
  }

  get numeroChiavi(): number { return this.chiavi.size; }

  /** Lo stato attuale è quello a cui tornare dopo una caduta. */
  segnaSicuro(): void { this.diario = []; }
  /** Torna all'ultimo punto sicuro: statistiche e insieme delle chiavi viste solo sotto la profondità. */
  ripristina(stat: StatFiltro): void {
    for (const [k, cera] of this.diario.reverse()) {
      if (cera) this.sotto.add(k);
      else this.sotto.delete(k);
    }
    this.diario = [];
    Object.assign(this.stat, stat);
  }
  /** Si riparte dall'inizio dell'archivio. */
  azzera(): void {
    this.sotto.clear();
    this.diario = [];
    Object.assign(this.stat, statFiltroVuote());
  }

  riga(riga: string): void {
    const stat = this.stat;
    stat.righe++;
    const k = chiaveDaRiga(riga);
    if (k === null) {
      if (riga !== '') stat.righeMalformate++;
      return;
    }
    if (stat.righe <= 100 && k.split(' ').length !== 4) throw new Error(`Formato dell'archivio inatteso: la chiave "${k}" non ha 4 campi`);
    if (!this.chiavi.has(k)) return;
    const t0 = performance.now();
    try {
      this.corrisponde(k, riga);
    } finally {
      this.msCorrispondenze += performance.now() - t0;
    }
  }

  private corrisponde(k: string, riga: string): void {
    const { stat, trovate } = this;
    stat.corrispondenze++;
    const grezze = leggiEvalGrezze(riga);
    if (grezze === null) {
      stat.righeMalformate++;
      return;
    }
    let legali: number | undefined;
    const assai = (e: EvalGrezza): boolean => e.pvs.length >= MIN_PVS_MY_POSITION || e.pvs.length >= (legali ??= mosseLegali(k));
    // I doppioni si tolgono prima di confrontare: `[a,a,b]` conta due linee, non tre.
    const profonde = grezze.filter((e) => e.depth >= this.minDepth && e.depth <= MAX_EVAL_DEPTH)
      .map((e) => ({ ...e, pvs: unaPerMossa(e.pvs, (p) => p.line.trim().split(' ')[0]!) }));
    stat.oltreProfondita += grezze.filter((e) => e.depth > MAX_EVAL_DEPTH).length;
    stat.valutazioniProfonde += profonde.length;
    if (profonde.length === 0) {
      if (!this.sotto.has(k) && !trovate.has(k)) {
        this.sotto.add(k);
        this.diario.push([k, false]);
        stat.soloSottoProfondita++;
      }
      return;
    }
    // Ordine di preferenza: abbastanza linee, profondità, linee, nodi (poi l'ordine nella riga).
    const ordinate = profonde.map((e, i) => ({ e, i, a: assai(e) ? 1 : 0 }))
      .sort((x, y) => y.a - x.a || y.e.depth - x.e.depth || y.e.pvs.length - x.e.pvs.length || y.e.knodes - x.e.knodes || x.i - y.i);
    for (const { e } of ordinate) {
      let c: { evaluation: Evaluation; arrocchi: number };
      try {
        c = daArchivio(k, e);
      } catch (err) {
        if (!(err instanceof ErroreLinea)) throw err;
        stat.lineeIllegali++;
        continue; // si prova la valutazione successiva
      }
      const prima = trovate.get(k);
      const nuova = migliore(prima, c.evaluation, MIN_PVS_MY_POSITION, legali ?? (legali = mosseLegali(k)));
      if (nuova !== prima) {
        trovate.set(k, nuova!);
        if (prima === undefined) stat.scelte++;
        stat.arrocchiConvertiti += c.arrocchi;
      }
      if (this.sotto.delete(k)) {
        this.diario.push([k, true]);
        stat.soloSottoProfondita--;
      }
      break;
    }
  }

  /** Valutazioni trovate dall'ultimo prelievo; il filtro riparte con una mappa vuota (chi preleva le mette nei dati). */
  preleva(): Map<string, Evaluation> {
    const t = this.trovate;
    this.trovate = new Map();
    return t;
  }

  /** Esito se non si è mai prelevato (uso di `filtraArchivio`). */
  risultato(): RisultatoFiltro {
    this.stat.scelte = this.trovate.size;
    return { trovate: this.trovate, stat: this.stat };
  }
}

// ---- Passaggio sull'archivio: esito e registrazione -----------------------------------------------------------
/** Lettura completa = arrivata a fine file e con tutti i byte dichiarati da `content-length` (senza `content-length` non si può dire). */
export const letturaCompleta = (stato: { fine: string; byteLetti: number }, byteTotali: number): boolean =>
  stato.fine === 'fine-file' && byteTotali > 0 && stato.byteLetti === byteTotali;
/** Numero di posizioni da chiedere al cloud: quello richiesto, mai oltre il massimo per esecuzione (500). */
export const limiteCloud = (richiesto: number | undefined, massimo: number = CLOUD_EVAL_MAX_PER_RUN): number => Math.min(richiesto ?? massimo, massimo);

export interface EsitoApplicazione { salvateInsieme: number; salvateFigli: number; scartatePerLinee: number; registrato: boolean }
/**
 * Mette nei dati le valutazioni trovate nell'archivio. Sono dati veri anche se la lettura è incompleta (interrotta, `--prova`):
 * si salvano sempre. Ma `cercate`, `genitori` e `archivio` (la copertura, che dice "questa posizione non c'è, inutile rileggere")
 * si scrivono solo con `completo`. Una valutazione di una posizione dell'insieme con meno linee di quelle richieste (`linee`)
 * non si salva: non deve sembrare "presente" a `data:grafo`; la posizione passa a cloud o Stockfish.
 * I figli (fuori dall'insieme) vanno nella cache dei figli.
 */
export function applicaPassaggioArchivio(o: {
  v: Valutazioni; figli: Valutazioni; trovate: ReadonlyMap<string, Evaluation>;
  /** Posizioni dell'insieme: chiave -> linee richieste. */
  linee: ReadonlyMap<string, number>;
  /** Chiavi dell'insieme cercate in questo passaggio (non già coperte). */
  daRegistrare: Iterable<string>;
  conFigli: boolean; completo: boolean; archivio: Record<string, unknown>;
}): EsitoApplicazione {
  const r: EsitoApplicazione = { salvateInsieme: 0, salvateFigli: 0, scartatePerLinee: 0, registrato: false };
  for (const [k, e] of o.trovate) {
    const richieste = o.linee.get(k);
    const legali = mosseLegali(k);
    if (richieste !== undefined) {
      if (!accettabile(e, richieste, legali)) {
        r.scartatePerLinee++;
        continue;
      }
      o.v.evals.set(k, migliore(o.v.evals.get(k), e, richieste, legali)!);
      r.salvateInsieme++;
    } else {
      o.figli.evals.set(k, migliore(o.figli.evals.get(k), e, MIN_PVS_MY_POSITION, legali)!);
      r.salvateFigli++;
    }
  }
  if (o.completo) {
    for (const k of o.daRegistrare) o.v.cercate.add(k);
    if (o.conFigli) for (const k of o.linee.keys()) o.figli.genitori.add(k);
    o.v.archivio = o.archivio;
    r.registrato = true;
  }
  return r;
}

/** Valutazioni dei figli trovate in un passaggio precedente, ora entrate nell'insieme: passano a `v` solo se bastano per quella posizione. */
export function promuoviFigli(v: Valutazioni, figli: Valutazioni, linee: ReadonlyMap<string, number>): number {
  let n = 0;
  for (const [k, richieste] of linee) {
    const e = figli.evals.get(k);
    if (e && !v.evals.has(k) && accettabile(e, richieste, mosseLegali(k))) {
      v.evals.set(k, e);
      n++;
    }
  }
  return n;
}

// ---- Cloud eval -----------------------------------------------------------------------------------
export interface StatCloud { richieste: number; trovate: number; assenti: number; scartate: number; errori: number }
export const statCloudVuote = (): StatCloud => ({ richieste: 0, trovate: 0, assenti: 0, scartate: 0, errori: 0 });

export function urlCloud(chiave: string, multipv: number = CLOUD_EVAL_MULTIPV): string {
  return `${URL_CLOUD}?${new URLSearchParams({ fen: fenCompleta(chiave), multiPv: String(multipv) }).toString()}`;
}

/**
 * Risposta del cloud eval -> `Evaluation`. `cp` e `mate` sono dal punto di vista del Bianco (documentazione dell'API: schema CloudEval,
 * "from White's point of view"), quindi si copiano senza cambiarli; arrocco convertito; linee rigiocate; profondità oltre 200 scartata.
 */
export function daCloud(chiave: string, corpo: unknown): Evaluation {
  const o = corpo as { depth?: unknown; knodes?: unknown; pvs?: unknown } | null;
  if (!o || !Number.isInteger(o.depth) || typeof o.knodes !== 'number' || !Array.isArray(o.pvs) || o.pvs.length === 0) throw new ErroreLinea('risposta del cloud eval incompleta');
  if ((o.depth as number) < 1 || (o.depth as number) > MAX_EVAL_DEPTH) throw new ErroreLinea(`profondità ${String(o.depth)} fuori dai limiti del modello (1-${MAX_EVAL_DEPTH}): risposta scartata`);
  const fen = fenCompleta(chiave);
  const pvs = senzaDoppioni((o.pvs as Record<string, unknown>[]).map((p): PvLine => {
    const cp = p['cp'], mate = p['mate'];
    if (typeof p['moves'] !== 'string' || (cp === undefined) === (mate === undefined)) throw new ErroreLinea('linea del cloud eval incompleta');
    const l = lineaUciStandard(fen, p['moves']);
    if (cp !== undefined) {
      if (!Number.isInteger(cp)) throw new ErroreLinea('cp non intero');
      return { moves: l.moves, cp: cp as number };
    }
    if (!Number.isInteger(mate) || mate === 0) throw new ErroreLinea('mate non valido');
    return { moves: l.moves, mate: mate as number };
  }));
  return { src: ID_FONTE.cloud, depth: o.depth as number, knodes: o.knodes, multipv: pvs.length, pvs };
}

/**
 * Cloud eval di Lichess: una richiesta alla volta (il client mette la coda e la pausa fra le richieste), cache su disco
 * (200 e 404 non si richiedono più), su 429 il client attende almeno 60 s e riprova. `null` = posizione non nel cloud (404).
 */
export class FonteCloud implements FonteValutazione {
  readonly nome = 'cloud' as const;
  readonly stat = statCloudVuote();
  /** Chiavi di cui il cloud ha risposto 404 (da registrare per non richiederle dopo una perdita della cache). */
  readonly assenti = new Set<string>();
  /**
   * Data di scaricamento (ISO) delle risposte 200 convertite in valutazione, per chiave. Le risposte 404 non ne fanno parte:
   * dicono "non nel cloud" (si registrano solo in `assenti`), non sono dati usati e non entrano nella data della fonte.
   */
  readonly date = new Map<string, string>();
  constructor(private readonly client: ClientHttp, private readonly multipv: number = CLOUD_EVAL_MULTIPV) {}

  async ottieni(chiave: string): Promise<Evaluation | null> {
    this.stat.richieste++;
    let r;
    try {
      r = await this.client.get(urlCloud(chiave, this.multipv));
    } catch (e) {
      if (e instanceof ErroreCacheAssente) throw e;
      this.stat.errori++;
      throw e;
    }
    if (r.stato === 404) {
      this.stat.assenti++;
      this.assenti.add(chiave);
      return null;
    }
    try {
      const e = daCloud(chiave, JSON.parse(r.corpo));
      this.date.set(chiave, r.scaricataIl);
      this.stat.trovate++;
      return e;
    } catch (e) {
      if (!(e instanceof ErroreLinea) && !(e instanceof SyntaxError)) throw e;
      this.stat.scartate++; // risposta con una linea illegale: mai salvata
      return null;
    }
  }
}

// ---- Minaccia (`threat`, SPEC 4.5.4) ------------------------------------------------------------------
/**
 * FEN della posizione con il tratto passato all'altro lato (casa en passant tolta). `null` se non si può
 * (il lato al tratto è sotto scacco: chi ha appena mosso dà scacco) o se l'altro lato non ha mosse.
 */
export function fenMinaccia(chiave: string): string | null {
  const g = new Chess(fenCompleta(chiave));
  if (g.inCheck()) return null;
  const [pezzi, tratto, arrocco] = chiave.split(' ');
  const fen = `${pezzi} ${tratto === 'w' ? 'b' : 'w'} ${arrocco} - 0 1`;
  const h = new Chess(fen);
  return h.moves().length === 0 ? null : fen;
}

// ---- Formato dei file (checkpoint e cache) ----------------------------------------------------------------
/**
 * File `tipo: "valutazioni"`, JSON compatto in gzip:
 *  - `fonti`: voci del registro delle fonti usate (SourceRef);
 *  - `evals` e `threat`: chiave -> [codiceFonte, profondità, knodes|null, nodi|null, [[cp|null, mate|null, "mosse UCI"], ...]];
 *    codiceFonte 0 = archivio, 1 = cloud, 2 = Stockfish; `multipv` = numero di linee; `threat` ha la chiave della posizione
 *    originale e la valutazione della posizione con il tratto passato;
 *  - `cercate`: chiavi cercate nell'archivio in un passaggio completo (trovate o no);
 *  - `genitori`: chiavi di cui sono stati cercati anche i figli (una mossa legale); i figli trovati stanno in `evals`;
 *  - `cloudAssenti`: chiavi per cui il cloud non ha dato una valutazione utilizzabile (404, risposta scartata o troppo poco profonda);
 *  - `fallite`: chiavi che Stockfish non ha portato alla profondità minima: [profondità, nodi];
 *  - `minacceFallite`: lo stesso per `threat` (non si riprovano senza `--ritenta-fallite`);
 *  - `archivio`: misure dell'ultimo passaggio completo.
 */
export interface Valutazioni {
  /** Lettura dell'archivio interrotta, da cui riprendere (V1-070); `null` se non c'è. */
  lettura: LetturaParziale | null;
  fonti: Record<string, SourceRef>;
  evals: Map<string, Evaluation>;
  threat: Map<string, Evaluation>;
  cercate: Set<string>;
  genitori: Set<string>;
  cloudAssenti: Set<string>;
  fallite: Map<string, [number, number]>;
  minacceFallite: Map<string, [number, number]>;
  archivio: Record<string, unknown> | null;
}
export const valutazioniVuote = (): Valutazioni => ({ lettura: null, fonti: {}, evals: new Map(), threat: new Map(), cercate: new Set(), genitori: new Set(), cloudAssenti: new Set(), fallite: new Map(), minacceFallite: new Map(), archivio: null });

/**
 * Registra nel registro delle fonti ogni fonte usata da una valutazione (`evals` o `threat`) di `v`, prima di ogni scrittura:
 * un checkpoint scritto a metà di uno stadio si deve poter rileggere (`validateEvaluation` vuole la fonte nel registro).
 * `fabbriche[src]` riceve la voce esistente (o undefined) e restituisce quella da tenere; senza fabbrica la voce deve già esserci.
 */
export type FabbricheFonti = Record<string, (esistente: SourceRef | undefined) => SourceRef>;
export function assicuraFonti(v: Valutazioni, fabbriche: FabbricheFonti): void {
  const usate = new Set<string>();
  for (const e of v.evals.values()) usate.add(e.src);
  for (const e of v.threat.values()) usate.add(e.src);
  for (const src of [...usate].sort(ord)) {
    const f = fabbriche[src];
    if (f === undefined) {
      if (v.fonti[src] === undefined) throw new Error(`Fonte "${src}" usata da una valutazione ma senza voce nel registro e senza modo di crearla`);
      continue;
    }
    const nuova = f(v.fonti[src]);
    if (nuova.id !== src) throw new Error(`La fonte creata per "${src}" ha id "${nuova.id}"`);
    v.fonti[src] = nuova;
  }
}

const aSecondi = (iso: string): string => iso.replace(/\.\d{3}Z$/, 'Z');
/**
 * Voce del registro per il cloud eval: `retrievedAt` = data **minima** di scaricamento delle risposte usate (la più vecchia: è la
 * garanzia più prudente su quanto sono aggiornate), `params.scaricateAl` = la massima. Si uniscono alla voce già nel checkpoint
 * (valutazioni di esecuzioni precedenti). I 404 non contano: non sono dati usati.
 */
export function fonteCloudAggiornata(esistente: SourceRef | undefined, date: readonly string[], multiPv: number = CLOUD_EVAL_MULTIPV): SourceRef {
  const tutte = [...date.map(aSecondi)];
  if (esistente) tutte.push(aSecondi(esistente.retrievedAt), aSecondi(String(esistente.params?.['scaricateAl'] ?? esistente.retrievedAt)));
  if (tutte.length === 0) throw new Error('Valutazioni del cloud eval senza data di scaricamento');
  tutte.sort(ord);
  return {
    id: ID_FONTE.cloud, kind: 'lichess-cloud-eval', url: URL_CLOUD, retrievedAt: tutte[0]!, version: 'API cloud-eval (risposte salvate in cache)',
    license: 'non dichiarata dalla fonte (si salvano valutazioni e linee, non il testo delle risposte)',
    params: { multiPv, maxPerEsecuzione: CLOUD_EVAL_MAX_PER_RUN, scaricateAl: tutte[tutte.length - 1]! },
  };
}

/**
 * Stato di un passaggio dell'archivio interrotto (V1-070), salvato nel checkpoint a ogni salvataggio periodico e a ogni caduta.
 * `offset` è l'inizio (in byte, nel file compresso) del primo frame pzstd non ancora elaborato: tutte le righe dei frame
 * precedenti sono già state filtrate e le valutazioni trovate stanno nei dati. `resto` è l'inizio di riga già letto e non finito
 * (le righe non coincidono con i confini dei frame). `stat` si riferisce alla lettura fino a `offset`.
 */
export interface LetturaParziale {
  identita: IdentitaArchivio;
  /** Impronta dell'insieme di chiavi cercate: se cambia, la lettura riparte da 0 (vedi DECISIONS, V1-070). */
  impronta: string;
  offset: number;
  resto: string;
  stat: StatFiltro;
}
export interface IdentitaArchivio { contentLength: number; etag: string; lastModified: string }

type Compatta = [number, number, number | null, number | null, [number | null, number | null, string][]];
export function compattaEval(e: Evaluation): Compatta {
  const codice = NOMI_FONTE.findIndex((n) => ID_FONTE[n] === e.src);
  if (codice < 0) throw new Error(`Fonte sconosciuta "${e.src}"`);
  return [codice, e.depth, e.knodes ?? null, e.nodes ?? null, e.pvs.map((p) => [p.cp ?? null, p.mate ?? null, p.moves.join(' ')])];
}
export function espandiEval(c: Compatta): Evaluation {
  const [codice, depth, knodes, nodes, pvs] = c;
  const nome = NOMI_FONTE[codice];
  if (nome === undefined) throw new Error(`Codice di fonte ${codice} sconosciuto`);
  // Anche i file già scritti possono avere il doppione: si toglie alla lettura, senza rifare l'archivio.
  const linee = senzaDoppioni(pvs.map(([cp, mate, mosse]) => (cp !== null ? { moves: mosse.split(' '), cp } : { moves: mosse.split(' '), mate: mate! })));
  const e: Evaluation = { src: ID_FONTE[nome], depth, multipv: linee.length, pvs: linee };
  if (knodes !== null) e.knodes = knodes;
  if (nodes !== null) e.nodes = nodes;
  return e;
}

const ord = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const ordinata = <T>(m: ReadonlyMap<string, T>, f: (v: T) => unknown): Record<string, unknown> => {
  const o: Record<string, unknown> = {};
  for (const k of [...m.keys()].sort(ord)) o[k] = f(m.get(k)!);
  return o;
};

/** Testo del file (JSON compatto, chiavi in ordine): stessi dati, stessi byte. */
export function testoValutazioni(v: Valutazioni): string {
  const fonti: Record<string, SourceRef> = {};
  for (const k of Object.keys(v.fonti).sort(ord)) fonti[k] = v.fonti[k]!;
  return JSON.stringify({
    formatVersion: FORMAT_VERSION, tipo: 'valutazioni', fonti,
    archivio: v.archivio,
    ...(v.lettura ? { lettura: v.lettura } : {}),
    cercate: [...v.cercate].sort(ord), genitori: [...v.genitori].sort(ord), cloudAssenti: [...v.cloudAssenti].sort(ord),
    fallite: ordinata(v.fallite, (x) => x), minacceFallite: ordinata(v.minacceFallite, (x) => x),
    evals: ordinata(v.evals, compattaEval), threat: ordinata(v.threat, compattaEval),
  });
}

export function scriviFileValutazioni(percorso: string, v: Valutazioni): { byte: number; sha256: string } {
  const testo = testoValutazioni(v);
  const gz = gzipSync(Buffer.from(testo), { level: 9 });
  scriviSicuro(percorso, gz, { controllo: testo });
  return { byte: gz.length, sha256: sha256(gz) };
}

/** Legge e controlla un file di valutazioni (`.json.gz` o `.json`). Ogni valutazione è validata (fonte nel registro, profondità >= minima). */
export function leggiFileValutazioni(percorso: string): Valutazioni {
  let f: Record<string, unknown>;
  try {
    const grezzo = readFileSync(percorso);
    f = JSON.parse((percorso.endsWith('.gz') ? gunzipSync(grezzo) : grezzo).toString('utf8')) as Record<string, unknown>;
  } catch (e) {
    throw new Error(`file ${percorso} rovinato o illeggibile (${(e as Error).message}): cancellalo e rilancia`);
  }
  if (f['formatVersion'] !== FORMAT_VERSION || f['tipo'] !== 'valutazioni') throw new Error(`${percorso}: formato non riconosciuto`);
  const v = valutazioniVuote();
  v.fonti = (f['fonti'] ?? {}) as Record<string, SourceRef>;
  for (const [id, s] of Object.entries(v.fonti)) {
    if (validateSourceRef(s).length > 0 || s.id !== id) throw new Error(`${percorso}: fonte "${id}" non valida`);
  }
  const ctx = { sources: registryFrom(Object.values(v.fonti)) };
  const leggi = (campo: string, dove: Map<string, Evaluation>): void => {
    for (const [k, c] of Object.entries((f[campo] ?? {}) as Record<string, Compatta>)) {
      let e: Evaluation;
      try {
        e = espandiEval(c);
      } catch (err) {
        throw new Error(`${percorso}: voce "${k}" non leggibile: ${(err as Error).message}`);
      }
      const errori = validateEvaluation(e, ctx);
      if (errori.length > 0) throw new Error(`${percorso}: valutazione "${k}" non valida: ${JSON.stringify(errori[0])}`);
      dove.set(k, e);
    }
  };
  leggi('evals', v.evals);
  leggi('threat', v.threat);
  for (const k of (f['cercate'] ?? []) as string[]) v.cercate.add(k);
  for (const k of (f['genitori'] ?? []) as string[]) v.genitori.add(k);
  for (const k of (f['cloudAssenti'] ?? []) as string[]) v.cloudAssenti.add(k);
  for (const [k, x] of Object.entries((f['fallite'] ?? {}) as Record<string, [number, number]>)) v.fallite.set(k, x);
  for (const [k, x] of Object.entries((f['minacceFallite'] ?? {}) as Record<string, [number, number]>)) v.minacceFallite.set(k, x);
  v.archivio = (f['archivio'] ?? null) as Record<string, unknown> | null;
  const l = f['lettura'] as LetturaParziale | undefined;
  if (l !== undefined) {
    if (!l || !Number.isInteger(l.offset) || l.offset < 0 || typeof l.resto !== 'string' || typeof l.impronta !== 'string' || typeof l.identita?.contentLength !== 'number') throw new Error(`${percorso}: "lettura" non valida`);
    v.lettura = l;
  }
  return v;
}

/**
 * Valutazioni note per `data:grafo`: tutti i file `*.json.gz` e `*.json` della cartella della cache e il checkpoint (se esiste).
 * Cartella e checkpoint assenti = nessuna valutazione. Per ogni posizione vale `migliore` (accettabile
 * con le linee richieste dove muovo io, poi fonte, profondità, linee): una valutazione più profonda ma con meno linee non ne sostituisce una
 * che serve. A parità resta la prima trovata.
 */
// DA RIVEDERE (V1-025): tra due valutazioni si chiedono sempre 3 linee, anche per le posizioni dell'avversario dove ne basta 1.
// Cambia solo quale delle due resta quando ci sono entrambe; non si tocca per non cambiare i dati già pubblicati.
export function leggiValutazioniNote(cartella: string, checkpoint?: string): Map<string, Evaluation> {
  const file: string[] = [];
  if (checkpoint !== undefined && existsSync(checkpoint)) file.push(checkpoint);
  if (existsSync(cartella)) file.push(...readdirSync(cartella).filter((n) => /\.json(\.gz)?$/.test(n)).sort().map((n) => join(cartella, n)));
  const out = new Map<string, Evaluation>();
  for (const p of file) {
    for (const [k, e] of leggiFileValutazioni(p).evals) {
      const prima = out.get(k);
      out.set(k, prima === undefined ? e : migliore(prima, e, MIN_PVS_MY_POSITION, mosseLegali(k))!);
    }
  }
  return out;
}

// ---- Insieme da valutare (prodotto da data:grafo) --------------------------------------------------------------
export interface VoceInsieme { chiave: string; gruppi: string[]; linee: number; pesoC4: number | null }
export function leggiInsieme(percorso: string): VoceInsieme[] {
  let f: { tipo?: string; posizioni?: [string, string, number, number | null][] };
  try {
    f = JSON.parse(gunzipSync(readFileSync(percorso)).toString('utf8')) as typeof f;
  } catch (e) {
    throw new Error(`file ${percorso} rovinato o assente (${(e as Error).message}): rilancia data:grafo`);
  }
  if (f.tipo !== 'grafo-posizioni' || !Array.isArray(f.posizioni)) throw new Error(`${percorso}: non è un file di posizioni del grafo`);
  return f.posizioni.map(([chiave, gruppi, linee, pesoC4]) => ({ chiave, gruppi: gruppi.split(','), linee, pesoC4 }));
}
/** Chiavi delle valutazioni che servono agli alberi (da `pendenti.json.gz`); file assente = elenco vuoto. */
export function leggiPendenti(percorso: string): Map<string, number> {
  if (!existsSync(percorso)) return new Map();
  const f = JSON.parse(gunzipSync(readFileSync(percorso)).toString('utf8')) as { tipo?: string; valutazioniPerGliAlberi?: [string, number][] };
  if (f.tipo !== 'grafo-pendenti') throw new Error(`${percorso}: non è un file di pendenti del grafo`);
  return new Map(f.valutazioniPerGliAlberi ?? []);
}

const PRIORITA_GRUPPO = ['C2', 'C1', 'C3', 'C4'];
/**
 * Ordine di lavoro (deterministico): prima i pendenti degli alberi (sbloccano l'ondata successiva), poi per gruppo
 * (C2, C1, C3, C4); dentro C4 per peso decrescente (SPEC 3.10); a parità per chiave.
 */
export function ordinaLavoro(voci: readonly VoceInsieme[], pendenti: ReadonlyMap<string, number>): VoceInsieme[] {
  const gruppo = (v: VoceInsieme): number => Math.min(...v.gruppi.map((g) => PRIORITA_GRUPPO.indexOf(g)).filter((i) => i >= 0), PRIORITA_GRUPPO.length);
  return [...voci].sort((a, b) =>
    Number(pendenti.has(b.chiave)) - Number(pendenti.has(a.chiave)) || gruppo(a) - gruppo(b) || (b.pesoC4 ?? 0) - (a.pesoC4 ?? 0) || ord(a.chiave, b.chiave));
}

// ---- Figli e copertura dell'archivio --------------------------------------------------------------------------
/** Chiavi delle posizioni dopo ogni mossa legale (calcolate con chess.js). */
export function figliDi(chiave: string): string[] {
  const g = new Chess(fenCompleta(chiave));
  const out: string[] = [];
  for (const m of g.moves()) {
    g.move(m);
    out.push(g.fen().split(' ').slice(0, 4).join(' '));
    g.undo();
  }
  return out;
}
export function chiaviFiglie(genitori: Iterable<string>): Set<string> {
  const s = new Set<string>();
  for (const p of genitori) for (const f of figliDi(p)) s.add(f);
  return s;
}

// ---- Stadi: cloud e Stockfish (con salvataggi periodici e arresto pulito) ------------------------------------------
export interface OpzioniStadio {
  voci: readonly VoceInsieme[];
  v: Valutazioni;
  /** Scrive il checkpoint. Chiamata ogni `ogniN` risultati o `ogniMs` millisecondi, e alla fine. */
  salva: () => void;
  /** Vero se è stato chiesto di fermarsi (Ctrl+C): si finisce il lavoro in corso, si salva e si esce. */
  fermo?: () => boolean;
  ogniN?: number;
  ogniMs?: number;
  adesso?: () => number;
  log?: (messaggio: string) => void;
}
class Salvataggi {
  private n = 0;
  private ultimo: number;
  constructor(private readonly o: OpzioniStadio) { this.ultimo = (o.adesso ?? Date.now)(); }
  dopoRisultato(): void {
    this.n++;
    const t = (this.o.adesso ?? Date.now)();
    if (this.n >= (this.o.ogniN ?? 200) || t - this.ultimo >= (this.o.ogniMs ?? 300_000)) this.adesso();
  }
  adesso(): void {
    this.o.salva();
    this.n = 0;
    this.ultimo = (this.o.adesso ?? Date.now)();
  }
}

/** Posizioni che mancano di una valutazione accettabile, nell'ordine dato. */
export function daValutare(voci: readonly VoceInsieme[], v: Valutazioni, minDepth: number = MIN_EVAL_DEPTH): VoceInsieme[] {
  return voci.filter((x) => !accettabile(v.evals.get(x.chiave), x.linee, mosseLegali(x.chiave), minDepth));
}

export interface EsitoCloud { richieste: number; trovate: number; assenti: number; saltateGiaAssenti: number; fermatoDaErrore: string | null }
/**
 * Cloud eval: al massimo `max` posizioni (una richiesta alla volta, nell'ordine di lavoro). Le posizioni già note come
 * assenti non si richiedono più. Il contatore conta le posizioni interrogate in questa esecuzione.
 */
export async function stadioCloud(o: OpzioniStadio & { cloud: FonteValutazione; max: number }): Promise<EsitoCloud> {
  const s = new Salvataggi(o);
  const esito: EsitoCloud = { richieste: 0, trovate: 0, assenti: 0, saltateGiaAssenti: 0, fermatoDaErrore: null };
  for (const voce of daValutare(o.voci, o.v)) {
    if (esito.richieste >= o.max || o.fermo?.()) break;
    if (o.v.cloudAssenti.has(voce.chiave)) {
      esito.saltateGiaAssenti++;
      continue;
    }
    esito.richieste++;
    let r: EsitoScelta;
    try {
      r = await scegliFonte(voce.chiave, voce.linee, [o.cloud]);
    } catch (e) {
      esito.fermatoDaErrore = (e as Error).message;
      break;
    }
    const t = r.tentativi[0];
    if (r.evaluation) {
      o.v.evals.set(voce.chiave, r.evaluation);
      esito.trovate++;
    } else if (t?.motivo === 'errore') {
      // Errore di rete o limite di richieste esaurito: ci si ferma, senza segnare nulla come assente.
      esito.richieste--;
      esito.fermatoDaErrore = `errore del cloud eval su ${voce.chiave}: ${t.errore ?? 'causa sconosciuta'}`;
      break;
    } else {
      o.v.cloudAssenti.add(voce.chiave); // 404, o risposta scartata, o troppo poco profonda: non si richiede più
      esito.assenti++;
    }
    s.dopoRisultato();
  }
  s.adesso();
  return esito;
}

/** Motore di analisi (il pool di Stockfish o un sostituto nei test). */
export interface MotorePool {
  analizza(fen: string, o: { nodi: number; multipv: number; src: string }): Promise<{ evaluation: Evaluation; sufficiente: boolean }>;
}
/** Una posizione con Stockfish: se la profondità è sotto la minima si raddoppiano i nodi (`analizzaConRaddoppio`, SPEC 4.5). */
const analisi = (m: MotorePool, fen: string, o: { nodi: number; multipv: number; raddoppi: number }): ReturnType<MotorePool['analizza']> =>
  analizzaConRaddoppio(m, fen, { nodi: o.nodi, multipv: o.multipv, src: ID_FONTE.stockfish }, o.raddoppi);
/** Una valutazione è usabile se ha la profondità minima e non supera quella massima ammessa dal modello (come per l'archivio e il cloud). */
export const motoreSufficiente = (r: { evaluation: Evaluation; sufficiente: boolean }): boolean => r.sufficiente && r.evaluation.depth <= MAX_EVAL_DEPTH;

export interface EsitoStockfish { calcolate: number; fallite: number; senzaMosse: number; errori: number; fermatoDaErrore: string | null; interrotto: boolean }
/**
 * Stockfish per le posizioni rimaste: `concorrenza` analisi insieme (pool). Nodi e linee secondo la SPEC: `linee` della voce
 * (3 dove muovo io, 1 altrove) con `nodiNormali`; per le posizioni solo C4 `nodiConfutazione` e una linea.
 * Una posizione che non arriva alla profondità minima (o la supera oltre il massimo del modello) anche dopo il raddoppio va in
 * `fallite` e non si riprova, a meno di `ritenta` (`--ritenta-fallite`).
 */
export async function stadioStockfish(o: OpzioniStadio & {
  motore: MotorePool; concorrenza: number; nodiNormali: number; nodiConfutazione: number; raddoppi: number; max?: number; ritenta?: boolean;
}): Promise<EsitoStockfish> {
  const s = new Salvataggi(o);
  const esito: EsitoStockfish = { calcolate: 0, fallite: 0, senzaMosse: 0, errori: 0, fermatoDaErrore: null, interrotto: false };
  const lavoro = daValutare(o.voci, o.v).filter((x) => o.ritenta === true || !o.v.fallite.has(x.chiave));
  let prossimo = 0;
  let avviate = 0;
  let erroriDiSeguito = 0;
  const unLavoratore = async (): Promise<void> => {
    for (;;) {
      if (o.fermo?.() || esito.fermatoDaErrore !== null) {
        if (o.fermo?.()) esito.interrotto = true;
        return;
      }
      if (o.max !== undefined && avviate >= o.max) return;
      const voce = lavoro[prossimo++];
      if (!voce) return;
      avviate++;
      if (mosseLegali(voce.chiave) === 0) {
        esito.senzaMosse++;
        o.v.fallite.set(voce.chiave, [0, 0]); // matto o stallo: nessuna valutazione da calcolare
        s.dopoRisultato();
        continue;
      }
      const soloC4 = voce.gruppi.every((g) => g === 'C4');
      const nodi = soloC4 ? o.nodiConfutazione : o.nodiNormali;
      const multipv = soloC4 ? 1 : voce.linee;
      try {
        const r = await analisi(o.motore, fenCompleta(voce.chiave), { nodi, multipv, raddoppi: o.raddoppi });
        erroriDiSeguito = 0;
        if (motoreSufficiente(r)) {
          o.v.evals.set(voce.chiave, r.evaluation);
          esito.calcolate++;
        } else {
          o.v.fallite.set(voce.chiave, [r.evaluation.depth, r.evaluation.nodes ?? 0]);
          esito.fallite++;
        }
      } catch (e) {
        esito.errori++;
        if (++erroriDiSeguito >= 5) esito.fermatoDaErrore = `5 errori di seguito del motore: ${(e as Error).message}`;
        o.log?.(`  errore del motore su ${voce.chiave}: ${(e as Error).message}`);
        continue;
      }
      s.dopoRisultato();
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, o.concorrenza) }, unLavoratore));
  s.adesso();
  return esito;
}

export interface EsitoMinacce { calcolate: number; nonCalcolabili: number; fallite: number; errori: number; fermatoDaErrore: string | null; primoErrore: string | null }
/**
 * `threat` (SPEC 4.5.4) per le chiavi date: Stockfish sulla posizione con il tratto passato, una linea. Una minaccia che non arriva
 * alla profondità minima va in `minacceFallite` (non si riprova senza `ritenta`); un errore del motore si registra (`primoErrore`, log)
 * e dopo 5 di seguito lo stadio si ferma.
 */
export async function stadioMinacce(o: Omit<OpzioniStadio, 'voci'> & { chiavi: readonly string[]; motore: MotorePool; concorrenza: number; nodi: number; raddoppi: number; ritenta?: boolean }): Promise<EsitoMinacce> {
  const s = new Salvataggi({ ...o, voci: [] });
  const esito: EsitoMinacce = { calcolate: 0, nonCalcolabili: 0, fallite: 0, errori: 0, fermatoDaErrore: null, primoErrore: null };
  const lavoro: [string, string][] = [];
  for (const k of o.chiavi) {
    if (o.v.threat.has(k) || (!o.ritenta && o.v.minacceFallite.has(k))) continue;
    const f = fenMinaccia(k);
    if (f === null) esito.nonCalcolabili++;
    else lavoro.push([k, f]);
  }
  let prossimo = 0;
  let erroriDiSeguito = 0;
  const unLavoratore = async (): Promise<void> => {
    for (;;) {
      if (o.fermo?.() || esito.fermatoDaErrore !== null) return;
      const voce = lavoro[prossimo++];
      if (!voce) return;
      try {
        const r = await analisi(o.motore, voce[1], { nodi: o.nodi, multipv: 1, raddoppi: o.raddoppi });
        erroriDiSeguito = 0;
        if (motoreSufficiente(r)) {
          o.v.threat.set(voce[0], r.evaluation);
          o.v.minacceFallite.delete(voce[0]);
          esito.calcolate++;
        } else {
          o.v.minacceFallite.set(voce[0], [r.evaluation.depth, r.evaluation.nodes ?? 0]);
          esito.fallite++;
        }
      } catch (e) {
        const m = e instanceof Error ? e.message : String(e);
        esito.errori++;
        esito.primoErrore ??= m;
        o.log?.(`  errore del motore sulla minaccia di ${voce[0]}: ${m}`);
        if (++erroriDiSeguito >= 5) esito.fermatoDaErrore = `5 errori di seguito del motore: ${m}`;
        continue;
      }
      s.dopoRisultato();
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, o.concorrenza) }, unLavoratore));
  s.adesso();
  return esito;
}

// ---- Riepilogo (solo dai dati: stessi dati, stessi byte) ---------------------------------------------------------------
const mediana = (x: number[]): number | null => {
  if (x.length === 0) return null;
  const s = [...x].sort((a, b) => a - b);
  return s[Math.floor((s.length - 1) / 2)]!;
};
const quota = (n: number, tot: number): number | null => (tot > 0 ? Math.round((n / tot) * 1e6) / 1e6 : null);

/** Quota per fonte, posizioni rimaste senza analisi (con il motivo) e pendenti degli alberi. Nessuna data, nessuna durata. */
export function riepilogoValutazioni(voci: readonly VoceInsieme[], v: Valutazioni, pendenti: ReadonlyMap<string, number>, minDepth: number = MIN_EVAL_DEPTH): Record<string, unknown> {
  const perFonte: Record<string, number> = Object.fromEntries(NOMI_FONTE.map((n) => [n, 0]));
  const profondita: Record<string, number[]> = Object.fromEntries(NOMI_FONTE.map((n) => [n, []]));
  const perGruppo: Record<string, { posizioni: number; conValutazione: number; archivio: number; cloud: number; stockfish: number; senzaAnalisi: number }> = {};
  const motivi: Record<string, number> = { 'da-calcolare': 0, 'motore-sotto-profondita-minima': 0, 'motore-oltre-profondita-massima': 0, 'nessuna-mossa-legale': 0 };
  let con = 0, senza = 0, conTreLinee = 0, richiedonoTreLinee = 0, pendentiRimasti = 0;
  for (const x of voci) {
    const e = v.evals.get(x.chiave);
    const ok = accettabile(e, x.linee, mosseLegali(x.chiave), minDepth);
    const n = ok ? nomeFonte(e!.src) : undefined;
    if (x.linee >= MIN_PVS_MY_POSITION) {
      richiedonoTreLinee++;
      if (ok) conTreLinee++;
    }
    if (ok) {
      con++;
      if (n) {
        perFonte[n]!++;
        profondita[n]!.push(e!.depth);
      }
    } else {
      senza++;
      const f = v.fallite.get(x.chiave);
      motivi[f === undefined ? 'da-calcolare' : f[0] === 0 && f[1] === 0 ? 'nessuna-mossa-legale'
        : f[0] > MAX_EVAL_DEPTH ? 'motore-oltre-profondita-massima' : 'motore-sotto-profondita-minima']!++;
      if (pendenti.has(x.chiave)) pendentiRimasti++;
    }
    for (const g of x.gruppi) {
      const r = (perGruppo[g] ??= { posizioni: 0, conValutazione: 0, archivio: 0, cloud: 0, stockfish: 0, senzaAnalisi: 0 });
      r.posizioni++;
      if (ok) {
        r.conValutazione++;
        if (n) r[n]++;
      } else r.senzaAnalisi++;
    }
  }
  const perFonteDettaglio = Object.fromEntries(NOMI_FONTE.map((n) => [n, {
    posizioni: perFonte[n], quota: quota(perFonte[n]!, voci.length),
    profondita: { min: profondita[n]!.length ? Math.min(...profondita[n]!) : null, mediana: mediana(profondita[n]!), max: profondita[n]!.length ? Math.max(...profondita[n]!) : null },
  }]));
  return {
    posizioni: voci.length, conValutazione: con, senzaAnalisi: senza, quotaConValutazione: quota(con, voci.length),
    perFonte: perFonteDettaglio,
    perGruppo: Object.fromEntries(Object.entries(perGruppo).sort(([a], [b]) => ord(a, b))),
    mieConTreLinee: { richieste: richiedonoTreLinee, ottenute: conTreLinee },
    motiviSenzaAnalisi: motivi,
    pendentiDegliAlberiRimasti: { totaleInFile: pendenti.size, senzaValutazione: pendentiRimasti },
    cloudNonDisponibili: v.cloudAssenti.size, minacceCalcolate: v.threat.size,
    archivio: { cercateDirettamente: v.cercate.size, ultimoPassaggio: v.archivio },
  };
}
