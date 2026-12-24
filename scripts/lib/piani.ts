// data:piani (V1-022 parte 2, SPEC 3.7 e 4.3 A): conteggi dei Maestri (`/masters` dell'Opening Explorer) per le chiavi d'apertura,
// fatti «obiettivo e piani» (`core/plans`, struttura con `core/chess`) e schede per l'app. Solo conteggi: mai partite, mai testi di partite.
// Il token lo conosce solo il client HTTP (`lib/http.ts`): qui non si legge, non si scrive, non si stampa.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { applicaUci, positionKey } from '../../src/core/chess';
import { generaSpiegazione, wordScaleOf } from '../../src/core/explain';
import type { ExplainData, Lexicon } from '../../src/core/explain';
import type { Evaluation, Fact, Level, PlanRecord, PlansFile, PositionRecord, SourceRef } from '../../src/core/model';
import { FORMAT_VERSION, registryFrom, validatePlansFile, validateSourceRef } from '../../src/core/model';
import { EXPLORER_MOVES_REQUESTED, PIPELINE_ENGINE } from '../../src/core/params';
import { calcolaFattiPiano } from '../../src/core/plans';
import type { EsitoFattiPiano, FattiPiano, FornitoreMaestri, PosizioneMaestri } from '../../src/core/plans';
import { lineScore, povScore, usableEval } from '../../src/core/repertoire';
import { ErroreLimite, cacheValida, fenDaChiave, statsDaRisposta } from './frequenze';
import type { EsitoChiave } from './repertori';
import type { ChiaveCandidata } from './grafo';
import type { ClientHttp } from './http';
import { ErroreCacheAssente } from './http';
import { jsonStabile } from './segreti';
import { ErroreTokenMancante, RADICE } from './token';
import type { VoceInsieme } from './valutazioni';

export const BASE_MASTERS = 'https://explorer.lichess.ovh/masters';
export const ID_FONTE_MASTERS = 'lichess-masters';
export const FILE_MASTERS_PIANI = join(RADICE, 'data', 'riferimento', 'masters-piani.json.gz');
export const FILE_PIANI = join(RADICE, 'public', 'data', 'piani.json.gz');
/** Il solo testo di una scheda senza dati (SPEC 3.7, DESIGN 3.4). */
export const SCHEDA_NON_DISPONIBILE = 'Scheda non ancora disponibile';

const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const slug = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// ---- Richiesta ------------------------------------------------------------------------------------------------------
/** Indirizzo per posizione: `/masters?fen=...&moves=20&topGames=0` (SPEC 4.3 A). Nessun token nell'indirizzo. */
export function urlMasters(key: string): string {
  const p = new URLSearchParams({ fen: fenDaChiave(key), moves: String(EXPLORER_MOVES_REQUESTED), topGames: '0' });
  return `${BASE_MASTERS}?${p.toString()}`;
}

/** Risposta → conteggi (partite della posizione e per mossa). Ogni mossa è verificata con chess.js (`statsDaRisposta`); il resto si butta. */
export function posizioneDaRisposta(corpo: string, key: string): PosizioneMaestri {
  const s = statsDaRisposta(corpo, fenDaChiave(key), ID_FONTE_MASTERS);
  return { games: s.games, moves: s.moves.map((m) => ({ uci: m.uci, games: m.games })) };
}

export interface OpzioniFonteMasters {
  client: ClientHttp;
  /** Massimo di richieste in rete (di questa istanza). */
  limiteRete?: number;
  /** Chiamato prima di ogni richiesta in rete; se dà true ci si ferma con `ErroreLimite`. */
  fermare?: () => boolean;
  /** Con `--solo-cache`: conteggi già salvati nel repository, per le posizioni assenti dalla cache (clone pulito). */
  riserva?: FileMastersPiani;
}

/**
 * Fornitore dei conteggi dei Maestri: cache su disco del client (una richiesta alla volta, 429 = attesa di almeno un minuto), poi rete.
 * `undefined` = non in cache e rete non consentita (`--solo-cache`): dato non disponibile, mai uno zero.
 */
export class FonteMasters {
  readonly contatori = { rete: 0, cache: 0, assenti: 0 };
  /** Chiavi richieste e assenti dalla cache con `--solo-cache`. */
  readonly assenti = new Set<string>();
  private readonly viste = new Map<string, PosizioneMaestri | null>();
  private dataMin: string | undefined;
  constructor(private readonly o: OpzioniFonteMasters) {}

  /** Data (ISO) dello scaricamento più vecchio tra le risposte viste. */
  get retrievedAt(): string | undefined {
    return this.dataMin;
  }
  /** Posizioni viste (con o senza partite). */
  get numeroViste(): number {
    return this.viste.size;
  }

  readonly stats: FornitoreMaestri = async (key) => {
    if (this.viste.has(key)) return this.viste.get(key);
    const url = urlMasters(key);
    const inCache = cacheValida(this.o.client, url);
    if (!inCache && !this.o.client.soloCache) {
      if (this.o.fermare?.() === true) throw new ErroreLimite('interrotto');
      if (this.o.limiteRete !== undefined && this.contatori.rete >= this.o.limiteRete) throw new ErroreLimite('limite', this.o.limiteRete);
    }
    let r;
    try {
      r = await this.o.client.get(url);
    } catch (e) {
      if (!(e instanceof ErroreCacheAssente)) throw e;
      const salvata = this.o.riserva?.posizioni[key];
      if (salvata !== undefined) {
        const data = this.o.riserva!.fonte.retrievedAt;
        if (this.dataMin === undefined || data < this.dataMin) this.dataMin = data;
        const v = salvata[0] > 0 ? { games: salvata[0], moves: salvata[1].map(([uci, games]) => ({ uci, games })) } : null;
        this.viste.set(key, v);
        this.contatori.cache++;
        return v;
      }
      this.contatori.assenti++;
      this.assenti.add(key);
      return undefined; // non si memorizza: non è una risposta
    }
    if (r.daCache) this.contatori.cache++;
    else this.contatori.rete++;
    if (this.dataMin === undefined || r.scaricataIl < this.dataMin) this.dataMin = r.scaricataIl;
    const pos = r.stato === 404 ? null : posizioneDaRisposta(r.corpo, key);
    const v = pos !== null && pos.games > 0 ? pos : null;
    this.viste.set(key, v);
    return v;
  };

  /** Risposta già vista per la chiave (`null` = senza partite); `undefined` se non vista. */
  vista(key: string): PosizioneMaestri | null | undefined {
    return this.viste.get(key);
  }
}

// ---- Chiavi ---------------------------------------------------------------------------------------------------------
export interface ChiavePiano {
  /** Chiave (4 campi) della posizione dopo la linea più corta della chiave d'apertura. */
  key: string;
  fen: string;
  /** Nomi inglesi (da `chess-openings`) che portano in questa posizione. */
  nomi: string[];
  livelli: Level[];
}

/**
 * Chiavi per i piani: le posizioni delle chiavi scelte da `data:repertori` (stesse scelte, stessi alberi) i cui alberi si pubblicano o si
 * potranno pubblicare (`completo`, e con `soloCompleti` falso anche `incompleto`: i dati mancanti si possono ottenere); non gli alberi
 * `non-idonea` né `non-calcolabile`. `famiglie` aggiunge le chiavi candidate che sono famiglie di `chess-openings` (SPEC 3.7). Posizioni uguali si uniscono.
 */
export function chiaviPerPiani(o: {
  alberi: ReadonlyMap<Level, readonly EsitoChiave[]>; candidate: readonly ChiaveCandidata[]; fenIniziale: string;
  soloCompleti?: boolean; famiglie?: ReadonlySet<string>;
  /** Posizioni che il corso cita dai Maestri (`posizioniDelCorso`): entrano anche se l'apertura non è tra le proposte. */
  corso?: readonly { fen: string; nomi: readonly string[] }[];
}): ChiavePiano[] {
  const perPosizione = new Map<string, { fen: string; nomi: Set<string>; livelli: Set<Level> }>();
  /** Linea della chiave di un albero: un nome può avere una chiave del Bianco e una del Nero (V1-073). */
  const lineaDi = (nome: string, g: EsitoChiave['gruppo']): string[] => {
    const c = o.candidate.find((x) => x.nome === nome && x.color === g.color && (g.color === 'w' || x.primaMossa === g.primaMossa));
    if (!c) throw new Error(`Chiave senza linea: ${nome}`);
    return c.linea;
  };
  const aggiungi = (nome: string, linea: readonly string[], livello: Level | undefined): void => {
    const fen = linea.reduce((f, u) => applicaUci(f, u), o.fenIniziale);
    const key = positionKey(fen);
    const v = perPosizione.get(key) ?? { fen, nomi: new Set<string>(), livelli: new Set<Level>() };
    v.nomi.add(nome);
    if (livello !== undefined) v.livelli.add(livello);
    perPosizione.set(key, v);
  };
  for (const [l, alberi] of o.alberi) {
    for (const a of alberi) {
      const ok = a.esito.stato === 'completo' || (o.soloCompleti !== true && a.esito.stato === 'incompleto');
      if (ok) aggiungi(a.nome, lineaDi(a.nome, a.gruppo), l);
    }
  }
  // Di una famiglia conta la linea più corta (un nome può avere anche una seconda chiave, del Nero).
  const corte = new Map<string, readonly string[]>();
  for (const c of o.candidate) if (o.famiglie?.has(c.nome) && (corte.get(c.nome)?.length ?? Infinity) > c.linea.length) corte.set(c.nome, c.linea);
  for (const [nome, linea] of corte) aggiungi(nome, linea, undefined);
  for (const c of o.corso ?? []) {
    const key = positionKey(c.fen);
    const v = perPosizione.get(key) ?? { fen: c.fen, nomi: new Set<string>(), livelli: new Set<Level>() };
    for (const nome of c.nomi) v.nomi.add(nome);
    perPosizione.set(key, v);
  }
  return [...perPosizione].sort(([a], [b]) => ordina(a, b)).map(([key, v]) => ({ key, fen: v.fen, nomi: [...v.nomi].sort(ordina), livelli: [...v.livelli].sort((a, b) => a - b) }));
}

/**
 * Posizioni degli esempi del corso con fonte `lichess-masters`: la loro scheda deve esistere anche quando le proposte cambiano, o la lezione
 * resta senza i fatti che cita. Il nome viene da `chess-openings` (`nomi`: posizione -> nomi); una posizione senza nome ferma tutto.
 */
export function posizioniDelCorso(file: readonly unknown[], nomi: ReadonlyMap<string, readonly string[]>): { fen: string; nomi: string[] }[] {
  const lezioni = file.flatMap((f) => (f as { lessons: { id: string; steps: { fen?: string; src?: string }[] }[] }).lessons);
  return lezioni.flatMap((l) => l.steps.flatMap((s) => {
    if (s.src !== ID_FONTE_MASTERS || s.fen === undefined) return [];
    const n = nomi.get(positionKey(s.fen));
    if (!n) throw new Error(`Lezione ${l.id}: la posizione citata dai Maestri non ha un nome in chess-openings`);
    return [{ fen: s.fen, nomi: [...n] }];
  }));
}

// ---- File dei conteggi (data/riferimento/masters-piani.json.gz) -----------------------------------------------------
export type EsitoChiaveFile = 'completo' | 'poche-partite';
export interface FileMastersPiani {
  formatVersion: number;
  tipo: 'masters-piani';
  /** Fonte `lichess-masters`: indirizzo, data dello scaricamento più vecchio, parametri. */
  fonte: SourceRef;
  /** Chiavi calcolate (conclusive) e il loro esito. */
  chiavi: { key: string; nomi: string[]; esito: EsitoChiaveFile }[];
  /** Conteggi per posizione: `[partite, [[uci, partite], ...]]`. Nient'altro. */
  posizioni: Record<string, [number, [string, number][]]>;
}

export function fonteMasters(retrievedAt: string): SourceRef {
  return {
    id: ID_FONTE_MASTERS, kind: 'lichess-masters', url: BASE_MASTERS, retrievedAt, version: 'Opening Explorer, /masters (archivio dei Maestri)',
    license: 'non dichiarata (si salvano solo i conteggi)',
    params: { since: 'non impostato (tutto l\'archivio)', until: 'non impostato (tutto l\'archivio)', moves: EXPLORER_MOVES_REQUESTED, topGames: 0 },
  };
}

const compattaPos = (p: PosizioneMaestri): [number, [string, number][]] => [p.games, [...p.moves].sort((a, b) => b.games - a.games || ordina(a.uci, b.uci)).map((m) => [m.uci, m.games])];
const espandiPos = (v: [number, [string, number][]]): PosizioneMaestri | null => (v[0] > 0 ? { games: v[0], moves: v[1].map(([uci, games]) => ({ uci, games })) } : null);

/** File dei conteggi: unisce a un file precedente (che resta com'è per le chiavi non rifatte). Stessi dati, stessi byte. */
export function costruisciFileMasters(nuovo: {
  chiavi: { key: string; nomi: string[]; esito: EsitoChiaveFile }[]; posizioni: ReadonlyMap<string, PosizioneMaestri | null>; retrievedAt: string;
}, precedente?: FileMastersPiani): FileMastersPiani {
  const chiavi = new Map((precedente?.chiavi ?? []).map((c) => [c.key, c] as const));
  for (const c of nuovo.chiavi) chiavi.set(c.key, c);
  const posizioni: FileMastersPiani['posizioni'] = { ...(precedente?.posizioni ?? {}) };
  for (const [k, p] of nuovo.posizioni) posizioni[k] = compattaPos(p ?? { games: 0, moves: [] });
  const retrievedAt = precedente !== undefined && precedente.fonte.retrievedAt < nuovo.retrievedAt ? precedente.fonte.retrievedAt : nuovo.retrievedAt;
  return {
    formatVersion: FORMAT_VERSION, tipo: 'masters-piani', fonte: fonteMasters(retrievedAt),
    chiavi: [...chiavi.values()].sort((a, b) => ordina(a.key, b.key)),
    posizioni: Object.fromEntries(Object.entries(posizioni).sort(([a], [b]) => ordina(a, b))),
  };
}

export const scriviMastersGz = (f: FileMastersPiani): { testo: string; buf: Buffer } => {
  const testo = jsonStabile(f);
  return { testo, buf: gzipSync(Buffer.from(testo), { level: 9 }) };
};

/** Legge e controlla il file dei conteggi. Un file rovinato è un errore, mai uno zero. */
export function leggiFileMasters(percorso: string): FileMastersPiani {
  let f: FileMastersPiani;
  try {
    f = JSON.parse(gunzipSync(readFileSync(percorso)).toString('utf8')) as FileMastersPiani;
  } catch {
    throw new Error(`file ${percorso} rovinato o illeggibile: rilancia data:piani`);
  }
  const errori = controllaFileMasters(f);
  if (errori.length > 0) throw new Error(`${percorso}: ${errori.slice(0, 5).join('; ')}`);
  return f;
}

export function controllaFileMasters(f: unknown): string[] {
  const e: string[] = [];
  const o = f as Partial<FileMastersPiani> | null;
  if (o === null || typeof o !== 'object') return ['non è un oggetto'];
  if (o.tipo !== 'masters-piani') e.push('non è un file di conteggi dei Maestri');
  if (o.formatVersion !== FORMAT_VERSION) e.push(`formatVersion diversa da ${FORMAT_VERSION}`);
  for (const x of validateSourceRef(o.fonte, 'fonte')) e.push(`${x.path}: ${x.reason}`);
  if (o.fonte?.kind !== 'lichess-masters') e.push('la fonte non è `lichess-masters`');
  if (!Array.isArray(o.chiavi)) e.push('manca `chiavi`');
  if (o.posizioni === null || typeof o.posizioni !== 'object' || Array.isArray(o.posizioni)) { e.push('manca `posizioni`'); return e; }
  for (const [k, v] of Object.entries(o.posizioni)) {
    if (!Array.isArray(v) || !Number.isInteger(v[0]) || v[0] < 0 || !Array.isArray(v[1])) { e.push(`${k}: voce non valida`); continue; }
    let somma = 0;
    for (const m of v[1]) {
      if (!Array.isArray(m) || typeof m[0] !== 'string' || !/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m[0]) || !Number.isInteger(m[1]) || m[1] < 0) { e.push(`${k}: mossa non valida`); break; }
      somma += m[1];
    }
    if (somma > v[0]) e.push(`${k}: la somma delle mosse supera le partite`);
    if (v[1].length > EXPLORER_MOVES_REQUESTED) e.push(`${k}: più di ${EXPLORER_MOVES_REQUESTED} mosse`);
  }
  return e;
}

/** Fornitore sincrono dal file (per i test e per V8): posizione assente = `undefined` (dato non disponibile). */
export function fornitoreDaFile(f: FileMastersPiani): FornitoreMaestri {
  return (key) => {
    const v = f.posizioni[key];
    return v === undefined ? undefined : espandiPos(v);
  };
}

// ---- Calcolo per una chiave ------------------------------------------------------------------------------------------
export interface EsitoChiavePiano {
  chiave: ChiavePiano;
  esito: EsitoFattiPiano;
}
export async function calcolaChiave(chiave: ChiavePiano, fornitore: FornitoreMaestri): Promise<EsitoChiavePiano> {
  return { chiave, esito: await calcolaFattiPiano(chiave.fen, fornitore) };
}

/** Posizioni che servono alle schede complete: la chiave e la fine della linea più giocata (con la FEN, per valutarle). */
export async function posizioniDeiPiani(f: FileMastersPiani): Promise<{ key: string; fen: string }[]> {
  const out = new Map<string, string>();
  for (const c of f.chiavi) {
    if (c.esito !== 'completo') continue;
    const e = await calcolaFattiPiano(fenDaChiave(c.key), fornitoreDaFile(f));
    if (e.stato !== 'completo') continue;
    out.set(c.key, fenDaChiave(c.key));
    out.set(e.fatti.mainLineEnd, fenDaChiave(e.fatti.mainLineEnd));
  }
  return [...out].sort(([a], [b]) => ordina(a, b)).map(([key, fen]) => ({ key, fen }));
}

/**
 * Posizioni delle schede complete senza una valutazione usabile (la chiave e la fine della linea più giocata), in ordine di
 * chiave: con `data:piani --calcola` le analizza Stockfish con le stesse linee delle posizioni dove muovo io.
 */
export function vociDaValutare(completi: readonly EsitoChiavePiano[], valutazioni: ReadonlyMap<string, Evaluation>): VoceInsieme[] {
  const chiavi = new Set(completi.flatMap((e) => (e.esito.stato === 'completo' ? [e.chiave.key, e.esito.fatti.mainLineEnd] : [])));
  return [...chiavi].filter((k) => !usableEval(valutazioni.get(k))).sort(ordina)
    .map((chiave) => ({ chiave, gruppi: ['piani'], linee: PIPELINE_ENGINE.multipvMine, pesoC4: null }));
}

// ---- Scheda per l'app (public/data/piani.json.gz) -------------------------------------------------------------------------
export type EsitoScheda = { ok: true; piano: PlanRecord } | { ok: false; motivo: string };

/** Fatto `valutazione` dal punto di vista di chi è in vantaggio (o del Bianco in parità): solo se la valutazione è usabile. */
function fattoValutazione(pos: string, e: Evaluation): Extract<Fact, { type: 'valutazione' }> | undefined {
  if (!usableEval(e)) return undefined;
  const s = lineScore(e.pvs[0])!;
  const bianco = wordScaleOf(povScore(s, 'w'));
  if (bianco !== undefined) return { type: 'valutazione', pos, side: 'w', scale: bianco };
  const nero = wordScaleOf(povScore(s, 'b'));
  return nero === undefined ? undefined : { type: 'valutazione', pos, side: 'b', scale: nero };
}

/** `id` di una scheda dai nomi della chiave, prima dell'eventuale suffisso dei doppioni (`distinguiParziali`). */
export const idBasePiano = (nomi: readonly string[]): string => `piano-${slug(nomi[0]!)}`;

/**
 * Scheda di una chiave dai fatti e dalle valutazioni note. Senza i dati che servono, `ok: false` con il motivo: la scheda resta
 * «non ancora disponibile» (mai un riempitivo). Il testo viene dai modelli di frase (`generaSpiegazione`, con la verifica dei fatti):
 * dice solo la linea più giocata e le valutazioni; spinte, arrocco, struttura e case sono nei dati, non ancora nel testo (mancano i tipi di fatto).
 * Scheda parziale: se l'arrocco non è calcolabile resta `castling: null` (l'app lo dichiara non disponibile); gli altri fatti si pubblicano.
 */
export function costruisciScheda(chiave: ChiavePiano, fatti: FattiPiano, valutazioni: ReadonlyMap<string, Evaluation>, lessico: Lexicon): EsitoScheda {
  const evKey = valutazioni.get(chiave.key);
  if (!usableEval(evKey)) return { ok: false, motivo: 'valutazione-chiave-mancante' };
  const evFine = valutazioni.get(fatti.mainLineEnd);
  if (!usableEval(evFine)) return { ok: false, motivo: 'valutazione-fine-mancante' };
  const fKey = fattoValutazione(chiave.key, evKey);
  const fFine = fattoValutazione(fatti.mainLineEnd, evFine);
  if (!fKey || !fFine) return { ok: false, motivo: 'valutazione-non-esprimibile' };
  const dati: ExplainData = { position: (k): PositionRecord | undefined => { const e = valutazioni.get(k); return e ? { key: k, eval: e } : undefined; } };
  const src = [ID_FONTE_MASTERS, ...new Set([evKey.src, evFine.src])].sort(ordina);
  const r = generaSpiegazione('piano', {
    ...(fatti.mainLine.length > 0 ? { linea: fatti.mainLine, ...(fatti.mainLineEnd !== chiave.key ? { valutazioneFine: fFine } : {}) } : {}), valutazione: fKey,
  }, { pos: chiave.key, data: dati, lexicon: lessico, src });
  if (!r.ok) return { ok: false, motivo: `spiegazione-non-generata: ${r.motivo}` };
  const s = fatti.structure;
  return {
    ok: true,
    piano: {
      id: idBasePiano(chiave.nomi), key: chiave.key, src: [ID_FONTE_MASTERS], mainLine: fatti.mainLine,
      pawnPushes: fatti.pawnPushes, castling: fatti.castling,
      ...(fatti.castling !== null ? { castlingReach: fatti.castlingHorizon.reach } : {}),
      structure: { centralPawns: s.centralPawns, openFiles: s.openFiles, halfOpenFiles: s.halfOpenFiles, isolated: s.isolated, doubled: s.doubled, passed: s.passed },
      pieceSquares: fatti.pieceSquares, evalKey: evKey, evalEnd: evFine, explanation: r.spiegazione,
    },
  };
}

export function costruisciFilePiani(piani: readonly PlanRecord[]): PlansFile {
  return { formatVersion: FORMAT_VERSION, plans: [...piani].sort((a, b) => ordina(a.id, b.id)) };
}

/** Errori di formato del file (validatore del modello) con il registro delle fonti dato. */
export function erroriFormatoPiani(file: PlansFile, fonti: readonly SourceRef[]): { path: string; reason: string }[] {
  return validatePlansFile(file, { sources: registryFrom(fonti) }).map((e) => ({ path: e.path, reason: e.reason }));
}

export const esisteFile = (p: string): boolean => existsSync(p);

/**
 * Il nome di `chess-openings` può stare su due posizioni. In quel caso la scheda parziale (`castling: null`) prende un suffisso
 * con chi ha il tratto, così non toglie dall'app la scheda completa con lo stesso nome; la completa tiene il suo `id`.
 */
function distinguiParziali(piani: readonly PlanRecord[]): PlanRecord[] {
  const quanti = new Map<string, number>();
  for (const p of piani) quanti.set(p.id, (quanti.get(p.id) ?? 0) + 1);
  return piani.map((p) => (quanti.get(p.id)! > 1 && p.castling === null ? { ...p, id: `${p.id}-tratto-${p.key.split(' ')[1]}` } : p));
}

/** Rimuove le schede il cui `id` è già preso da un'altra chiave: nessuna delle due si pubblica (non si sceglie «a gusto»), con il motivo per chiave. */
export function escludiIdDoppi(piani: readonly PlanRecord[]): { piani: PlanRecord[]; scartati: { key: string; motivo: string }[] } {
  const distinti = distinguiParziali(piani);
  const perId = new Map<string, PlanRecord[]>();
  for (const p of distinti) perId.set(p.id, [...(perId.get(p.id) ?? []), p]);
  const ok: PlanRecord[] = [];
  const scartati: { key: string; motivo: string }[] = [];
  for (const p of distinti) {
    const gruppo = perId.get(p.id)!;
    if (gruppo.length === 1) { ok.push(p); continue; }
    scartati.push({ key: p.key, motivo: `id-doppio: «${p.id}» è condiviso con ${gruppo.length - 1} altre chiavi` });
  }
  return { piani: ok, scartati: scartati.sort((a, b) => ordina(a.key, b.key)) };
}

export type DecisionePubblicazione = { azione: 'scrivi' } | { azione: 'non-richiesta' } | { azione: 'rifiuta'; messaggio: string };

/** Numero di schede del file pubblicato; 0 se il file non c'è. */
export function schedePubblicate(percorso: string = FILE_PIANI): number {
  if (!existsSync(percorso)) return 0;
  return (JSON.parse(gunzipSync(readFileSync(percorso)).toString('utf8')) as { plans: unknown[] }).plans.length;
}

/** Quando `--pubblica` può scrivere `public/data/piani.json.gz`: solo a ciclo concluso su tutte le chiavi, con almeno una scheda e senza cali rispetto al pubblicato (salvo --accetta-calo). Il file esistente non si tocca mai se si rifiuta. */
export function decidiPubblicazione(o: {
  pubblica: boolean; stop?: 'limite' | 'interrotto' | undefined; calcolate: number; chiavi: number; schede: number; haConteggi: boolean; incomplete?: number;
  pubblicate?: number; accettaCalo?: boolean;
}): DecisionePubblicazione {
  if (!o.pubblica) return { azione: 'non-richiesta' };
  if ((o.incomplete ?? 0) > 0) return { azione: 'rifiuta', messaggio: `Pubblicazione rifiutata: ${o.incomplete} chiavi hanno conteggi ancora da scaricare. public/data/piani.json.gz resta com'è.` };
  if (o.stop !== undefined || o.calcolate < o.chiavi) {
    return { azione: 'rifiuta', messaggio: `Pubblicazione rifiutata: il ciclo si è fermato${o.stop ? ` (${o.stop})` : ''} con ${o.calcolate} chiavi su ${o.chiavi}. Un file con esiti incompleti non si scrive: public/data/piani.json.gz resta com'è. Rilancia --pubblica a ciclo concluso (riparte dalla cache).` };
  }
  if (o.schede === 0) return { azione: 'rifiuta', messaggio: 'Pubblicazione non eseguita: nessuna scheda pubblicabile. public/data/piani.json.gz resta com\'è (se esiste, è una versione precedente).' };
  if (!o.haConteggi) return { azione: 'rifiuta', messaggio: 'Pubblicazione non eseguita: nessun conteggio dei Maestri registrato in questa corsa. public/data/piani.json.gz resta com\'è.' };
  if (!o.accettaCalo && o.schede < (o.pubblicate ?? 0)) return { azione: 'rifiuta', messaggio: `Pubblicazione rifiutata: ${o.schede} schede contro le ${o.pubblicate} pubblicate. public/data/piani.json.gz resta com'è. Se il calo è voluto usa --accetta-calo.` };
  return { azione: 'scrivi' };
}

/** Codice di uscita dello script: 2 se manca o è rifiutato il token (come per data:frequenze), 1 per ogni altro errore. */
export const codiceUscitaErrore = (e: unknown): number => (e instanceof ErroreTokenMancante ? 2 : 1);

/** Attesa che si interrompe al segnale di stop: lancia `ErroreLimite('interrotto')` invece di far ripartire la richiesta prima del tempo (un 429 va rispettato). */
export function attesaInterrompibile(fermare: () => boolean, passoMs = 250, dormi: (ms: number) => Promise<void> = (ms) => new Promise((r) => setTimeout(r, ms))): (ms: number) => Promise<void> {
  return async (ms) => {
    let resta = ms;
    while (resta > 0) {
      if (fermare()) throw new ErroreLimite('interrotto');
      const t = Math.min(passoMs, resta);
      await dormi(t);
      resta -= t;
    }
    if (fermare()) throw new ErroreLimite('interrotto');
  };
}
