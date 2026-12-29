// data:maestri (SPEC_V2 6): partite di «Indovina la mossa» dalle trasmissioni di database.lichess.org (CC BY-SA 4.0).
// Passo 1: un mese alla volta, filtri misurabili, restano le candidate (`.cache/maestri`).
// Passo 2: Stockfish locale sulle partite scelte; si salva dopo ogni posizione (`.cache/maestri/stato.json.gz`,
// copia in `data/checkpoint/maestri.json.gz`): rilanciandolo riparte da lì.
// Passo 3: `public/data/maestri` si scrive solo quando la raccolta è completa (poi va lanciato `data:bundle`).
// Uso: npm run data:maestri -- [--minuti N] [--partite N (prova: scrive in .cache/maestri/prova)] [--solo-filtri] [--pubblica]
import { closeSync, copyFileSync, createReadStream, existsSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeSync } from 'node:fs';
import { setPriority } from 'node:os';
import { dirname, join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { applicaUci } from '../src/core/chess';
import { FORMAT_VERSION } from '../src/core/model';
import type { AlberoUnito, Evaluation, GuessGame, GuessGamesFile, GuessIndexFile, GuessQuestion, Opening, SourceRef } from '../src/core/model';
import { ricercheContraddittorie } from '../src/core/maestri';
import { GUESS, MIN_EVAL_DEPTH, PIPELINE_ENGINE, SOUND_LOSS_CP } from '../src/core/params';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import { ClientHttp } from './lib/http';
import {
  LICENZA_MAESTRI, accorciaEval, ammetti, aperturePerChiave, conteggiVuoti, famigliaDiChiave, fensDi, filtra, mossaSolida,
  ordinaCandidate, partitePgn, scegli, semimosseDaChiedere, senzaDoppioni, servonoPiuLinee, vantaggioChiaro,
} from './lib/maestri';
import type { Ammessa, Candidata, Conteggi, DatiRepertorio, Stato } from './lib/maestri';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { PoolStockfish, analizzaConRaddoppio, parametriFonteMotore } from './lib/stockfish';
import { RADICE } from './lib/token';
import { nuovoStato, righeZstd } from './lib/zstd';

const MESI = ['2025-12', '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];
const PROCESSI = 3;
const PARTITE_INSIEME = 2;
const SRC_MOTORE = 'stockfish-maestri';
const CACHE = join(RADICE, '.cache', 'maestri');
const STATO = join(CACHE, 'stato.json.gz');
const CHECKPOINT = join(RADICE, 'data', 'checkpoint', 'maestri.json.gz');
const DATI = join(RADICE, 'public', 'data');
const urlMese = (m: string): string => `https://database.lichess.org/broadcast/lichess_db_broadcast_${m}.pgn.zst`;

// ---- Opzioni -------------------------------------------------------------------------------------
const arg = process.argv.slice(2);
const valore = (nome: string): number | undefined => {
  const i = arg.findIndex((a) => a === nome || a.startsWith(`${nome}=`));
  if (i < 0) return undefined;
  const v = Number(arg[i]!.includes('=') ? arg[i]!.split('=')[1] : arg[i + 1]);
  if (!Number.isFinite(v) || v <= 0) throw new Error(`${nome}: serve un numero maggiore di 0`);
  return v;
};
const minuti = valore('--minuti') ?? GUESS.maxHours * 60;
const prova = valore('--partite');
const soloFiltri = arg.includes('--solo-filtri');
const pubblicaParziale = arg.includes('--pubblica');

// ---- Stato ---------------------------------------------------------------------------------------
interface Mese {
  etag: string;
  lastModified: string;
  bytes: number;
  retrievedAt: string;
  conteggi: Conteggi;
  candidate: Candidata[];
}
interface Posizione { ply: number; domanda?: GuessQuestion; escluso?: 'profondita' | 'mossa-debole' | 'matto-senza-linea' | 'ricerche-contraddittorie' }
interface Analisi { finale?: { eval?: Evaluation; matto?: true }; posizioni: Record<string, Posizione> }
interface StatoLavoro {
  formatVersion: 1;
  license: typeof LICENZA_MAESTRI;
  motore: Record<string, string | number>;
  criteri?: typeof CRITERI;
  iniziato?: string;
  secondi: number;
  mesi: Record<string, Mese>;
  partite: Record<string, Analisi>;
}

const MOTORE = {
  ...parametriFonteMotore(GUESS.nodes, GUESS.multipv),
  playedNodes: GUESS.playedNodes, multipvWide: GUESS.multipvWide, minDepth: MIN_EVAL_DEPTH, maxDoublings: PIPELINE_ENGINE.maxDoublings, threads: PIPELINE_ENGINE.threads,
};

/** Criteri da cui dipende ciò che è salvato: le candidate dei mesi e l'esito di ogni posizione. Gli altri si applicano in lettura. */
const CRITERI = {
  filtri: { minElo: GUESS.minElo, title: GUESS.title, minClockMinutes: GUESS.minClockMinutes, minWinnerMoves: GUESS.minWinnerMoves, maxWinnerMoves: GUESS.maxWinnerMoves },
  analisi: { equivalentCp: GUESS.equivalentCp, decisiveCp: GUESS.decisiveCp, soundLossCp: SOUND_LOSS_CP },
};

function caricaStato(): StatoLavoro {
  const file = existsSync(STATO) ? STATO : existsSync(CHECKPOINT) ? CHECKPOINT : undefined;
  const nuovo: StatoLavoro = { formatVersion: 1, license: LICENZA_MAESTRI, motore: MOTORE, criteri: CRITERI, secondi: 0, mesi: {}, partite: {} };
  if (!file) return nuovo;
  const s = JSON.parse(gunzipSync(readFileSync(file)).toString('utf8')) as StatoLavoro;
  if (jsonStabile(s.motore) !== jsonStabile(MOTORE)) {
    console.log('Parametri del motore cambiati: le analisi salvate non si riusano.');
    return { ...nuovo, mesi: s.mesi };
  }
  // Uno stato salvato senza criteri è stato preparato con quelli attuali (mai cambiati da quando esiste).
  const prima = s.criteri ?? CRITERI;
  if (jsonStabile(prima.filtri) !== jsonStabile(CRITERI.filtri)) {
    console.log('Filtri delle partite cambiati: i mesi si rileggono.');
    s.mesi = {};
  }
  if (jsonStabile(prima.analisi) !== jsonStabile(CRITERI.analisi)) {
    console.log('Criteri delle domande cambiati: le analisi salvate non si riusano.');
    s.partite = {};
  }
  s.criteri = CRITERI;
  return s;
}

const stato = caricaStato();
function salva(): void {
  const testo = JSON.stringify(stato);
  const gz = gzipSync(Buffer.from(testo), { level: 6 });
  scriviSicuro(STATO, gz, { controllo: testo });
  scriviSicuro(CHECKPOINT, gz, { controllo: testo });
}

// ---- Passo 1: scarico e filtri -------------------------------------------------------------------
const http = new ClientHttp({ log: (m) => console.log(m), inattivitaMs: 120_000 });

/** File del mese in `.cache/maestri/dl` (scaricato una volta sola). */
async function archivio(mese: string): Promise<{ file: string; etag: string; lastModified: string; bytes: number; retrievedAt: string }> {
  const file = join(CACHE, 'dl', `lichess_db_broadcast_${mese}.pgn.zst`);
  const meta = `${file}.json`;
  if (existsSync(file) && existsSync(meta)) return { file, ...(JSON.parse(readFileSync(meta, 'utf8')) as { etag: string; lastModified: string; bytes: number; retrievedAt: string }) };
  mkdirSync(join(CACHE, 'dl'), { recursive: true });
  const url = urlMese(mese);
  let info: { etag: string; lastModified: string; bytes: number; retrievedAt: string };
  if (existsSync(file)) {
    // File messo a mano nella cache: si chiede un solo byte per versione e dimensione, e si controlla che coincidano.
    info = await http.flusso(url, async (_c, h) => ({
      etag: h.get('etag') ?? '', lastModified: h.get('last-modified') ?? '', bytes: Number(h.get('content-range')?.split('/')[1]), retrievedAt: statSync(file).mtime.toISOString(),
    }), { range: 0 });
    if (statSync(file).size !== info.bytes) throw new Error(`${file}: dimensione diversa da quella del server (${info.bytes} byte): cancellalo e rilancia`);
  } else {
    console.log(`Scarico ${url}`);
    const parziale = `${file}.parziale`;
    info = await http.flusso(url, async (corpo, h) => {
      const fd = openSync(parziale, 'w');
      let n = 0;
      try {
        for await (const c of corpo) {
          writeSync(fd, c);
          n += c.length;
        }
      } finally {
        closeSync(fd);
      }
      const attesi = Number(h.get('content-length'));
      if (attesi !== n) throw new Error(`Scarico incompleto di ${url}: ${n} byte su ${attesi}`);
      return { etag: h.get('etag') ?? '', lastModified: h.get('last-modified') ?? '', bytes: n, retrievedAt: new Date().toISOString() };
    });
    renameSync(parziale, file);
  }
  scriviSicuro(meta, jsonStabile(info));
  return { file, ...info };
}

/** Candidate di un mese. Il PGN delle candidate resta in `.cache` per `validate --profondo`. */
async function filtraMese(mese: string): Promise<Mese> {
  const fileMese = join(CACHE, 'mesi', `${mese}.json.gz`);
  const gia = stato.mesi[mese];
  if (gia && existsSync(fileMese)) return gia;
  const a = await archivio(mese);
  const conteggi = conteggiVuoti();
  const candidate: Candidata[] = [];
  const pgn: Record<string, string> = {};
  for await (const g of partitePgn(righeZstd(createReadStream(a.file), nuovoStato()))) {
    const c = filtra(g, conteggi);
    if (c) {
      candidate.push(c);
      pgn[c.id] = g;
    }
  }
  const testo = JSON.stringify({ month: mese, license: LICENZA_MAESTRI, pgn });
  scriviSicuro(fileMese, gzipSync(Buffer.from(testo), { level: 6 }), { controllo: testo });
  const m: Mese = { etag: a.etag, lastModified: a.lastModified, bytes: a.bytes, retrievedAt: a.retrievedAt, conteggi, candidate };
  stato.mesi[mese] = m;
  salva();
  return m;
}

// ---- Dati dell'app: aperture e alberi pubblicati ---------------------------------------------------
const leggiGz = <T>(p: string): T => JSON.parse(gunzipSync(readFileSync(join(DATI, p))).toString('utf8')) as T;
function datiRepertorio(): DatiRepertorio {
  const perChiave = aperturePerChiave(leggiGz<{ openings: Opening[] }>('openings.json.gz').openings);
  const famiglie = new Set<string>();
  const nodi = { w: new Set<string>(), b: new Set<string>() };
  for (const nome of readdirSync(join(DATI, 'rep')).sort()) {
    if (!/^[wb]-.*\.json\.gz$/.test(nome)) continue;
    const t = leggiGz<{ tree: AlberoUnito }>(`rep/${nome}`).tree;
    if (t.key) famiglie.add(famigliaDiChiave(t.key));
    for (const n of t.nodes) nodi[t.color].add(n.key);
  }
  if (famiglie.size === 0) throw new Error('Nessun albero di repertorio in public/data/rep');
  return { famiglie, nodi, perChiave };
}

// ---- Passo 2: analisi ----------------------------------------------------------------------------
const inizio = Date.now();
const scadenza = inizio + minuti * 60_000;
let interrotto = false;
for (const s of ['SIGINT', 'SIGTERM'] as const) process.on(s, () => { interrotto = true; console.log(`${s}: finisco le analisi in corso e mi fermo.`); });
const fermo = (): boolean => interrotto || Date.now() >= scadenza;

/** Al massimo `PROCESSI` lavori insieme: quelli in attesa non partono se è ora di fermarsi. */
let liberi = PROCESSI;
const attesa: (() => void)[] = [];
async function conPosto<T>(f: () => Promise<T>): Promise<T | undefined> {
  if (liberi > 0) liberi--;
  else await new Promise<void>((ok) => attesa.push(ok));
  try {
    return fermo() ? undefined : await f();
  } finally {
    const p = attesa.shift();
    if (p) p();
    else liberi++;
  }
}

const pool = new PoolStockfish({ dimensione: PROCESSI });
let posizioniFatte = 0;
async function analizza(fen: string, nodi: number, multipv: number): Promise<Evaluation | null> {
  const r = await analizzaConRaddoppio(pool, fen, { nodi, multipv, src: SRC_MOTORE, timeoutMs: 900_000, lineeDistinte: true });
  stato.iniziato ??= new Date().toISOString();
  return r.sufficiente ? accorciaEval(r.evaluation, fen, Math.min(multipv, new Chess(fen).moves().length), SRC_MOTORE) : null;
}

async function analizzaPosizione(ply: number, fen: string, mossa: string): Promise<Posizione> {
  let eval_ = await analizza(fen, GUESS.nodes, GUESS.multipv);
  if (!eval_) return { ply, escluso: 'profondita' };
  const dopo = applicaUci(fen, mossa);
  const chiusa = new Chess(dopo).moves().length === 0;
  let played: Evaluation | undefined;
  const nelleLinee = (e: Evaluation): boolean => e.pvs.some((p) => p.moves[0] === mossa);
  const serveDopo = async (e: Evaluation): Promise<'ok' | 'matto-senza-linea' | 'profondita'> => {
    if (nelleLinee(e) || played) return 'ok';
    if (chiusa) return 'matto-senza-linea';
    const d = await analizza(dopo, GUESS.playedNodes, 1);
    if (!d) return 'profondita';
    played = d;
    return 'ok';
  };
  let esito = await serveDopo(eval_);
  if (esito !== 'ok') return { ply, escluso: esito };
  const q = (): GuessQuestion => ({ ply, eval: eval_!, ...(!nelleLinee(eval_!) && played ? { played } : {}) });
  if (ricercheContraddittorie({ fen, partita: mossa, domanda: q() })) return { ply, escluso: 'ricerche-contraddittorie' };
  if (!mossaSolida(fen, mossa, q())) return { ply, escluso: 'mossa-debole' };
  if (servonoPiuLinee(fen, mossa, q())) {
    eval_ = await analizza(fen, GUESS.nodes, GUESS.multipvWide);
    if (!eval_) return { ply, escluso: 'profondita' };
    esito = await serveDopo(eval_);
    if (esito !== 'ok') return { ply, escluso: esito };
    if (ricercheContraddittorie({ fen, partita: mossa, domanda: q() })) return { ply, escluso: 'ricerche-contraddittorie' };
    if (!mossaSolida(fen, mossa, q())) return { ply, escluso: 'mossa-debole' };
  }
  return { ply, domanda: q() };
}

/** Vantaggio finale e domande di una partita; salva dopo ogni posizione e salta quelle già fatte. */
async function analizzaPartita(c: Ammessa): Promise<void> {
  const fens = fensDi(c.moves);
  const a = (stato.partite[c.id] ??= { posizioni: {} });
  if (!a.finale) {
    const ultima = fens[fens.length - 1]!;
    const chess = new Chess(ultima);
    if (chess.isCheckmate()) a.finale = chess.turn() === c.winner ? {} : { matto: true };
    else if (chess.moves().length === 0) a.finale = {};
    else {
      const e = await conPosto(() => analizza(ultima, GUESS.playedNodes, 1));
      if (e === undefined) return;
      a.finale = e ? { eval: e } : {};
    }
    salva();
  }
  if (!passaFinale(a, c)) return;
  await Promise.all(semimosseDaChiedere(c.moves.length, c.winner, c.semimosseNome).filter((p) => !a.posizioni[p]).map(async (ply) => {
    const r = await conPosto(() => analizzaPosizione(ply, fens[ply]!, c.moves[ply]!));
    if (!r) return;
    a.posizioni[ply] = r;
    posizioniFatte++;
    salva();
  }));
}

const passaFinale = (a: Analisi, c: Ammessa): boolean => a.finale?.matto === true || vantaggioChiaro(a.finale?.eval, c.winner);
const daChiedere = (c: Ammessa): number[] => semimosseDaChiedere(c.moves.length, c.winner, c.semimosseNome);
const contraddittoria = (c: Ammessa, q: GuessQuestion, fen: string): boolean => ricercheContraddittorie({ fen, partita: c.moves[q.ply]!, domanda: q });
/** Le domande pubblicabili: fuori quelle in cui le due ricerche si contraddicono. */
function domandeDi(c: Ammessa): GuessQuestion[] {
  const fens = fensDi(c.moves);
  return daChiedere(c).flatMap((p) => {
    const q = stato.partite[c.id]?.posizioni[p]?.domanda;
    return q && !contraddittoria(c, q, fens[p]!) ? [q] : [];
  });
}
/** Toglie le domande salvate che i criteri di oggi analizzerebbero con più linee: si rifanno come in una corsa da zero. */
function togliDaRifare(partite: readonly Ammessa[]): void {
  let n = 0;
  for (const c of partite) {
    const a = stato.partite[c.id];
    if (!a) continue;
    const fens = fensDi(c.moves);
    for (const [k, p] of Object.entries(a.posizioni)) {
      const q = p.domanda;
      if (!q || q.eval.pvs.length > GUESS.multipv || contraddittoria(c, q, fens[q.ply]!)) continue;
      if (!servonoPiuLinee(fens[q.ply]!, c.moves[q.ply]!, q)) continue;
      delete a.posizioni[k];
      n++;
    }
  }
  if (n > 0) console.log(`Posizioni da rifare con più linee: ${n}`);
}
function statoDi(c: Ammessa): Stato {
  const a = stato.partite[c.id];
  if (!a?.finale) return 'da-fare';
  if (!passaFinale(a, c)) return 'no';
  if (daChiedere(c).some((p) => !a.posizioni[p])) return 'da-fare';
  return domandeDi(c).length > 0 ? 'si' : 'no';
}

// ---- Passo 3: file -------------------------------------------------------------------------------
function fontiDi(partite: readonly GuessGame[], totali: number): SourceRef[] {
  const perMese = new Map<string, number>();
  for (const g of partite) perMese.set(g.src, (perMese.get(g.src) ?? 0) + 1);
  const mesi: SourceRef[] = [...perMese.keys()].sort().map((id) => {
    const mese = id.replace('broadcast-', '');
    const m = stato.mesi[mese]!;
    return {
      id, kind: 'lichess-broadcast', url: urlMese(mese), retrievedAt: m.retrievedAt,
      version: `etag ${m.etag.replace(/"/g, '')}; ${m.lastModified}`, license: LICENZA_MAESTRI,
      params: { months: [mese], gamesRead: m.conteggi.tutte, gamesKept: perMese.get(id)!, gamesCandidate: m.conteggi.mosse },
    };
  });
  const motore: SourceRef = {
    id: SRC_MOTORE, kind: 'stockfish-pipeline', url: 'https://www.npmjs.com/package/stockfish', retrievedAt: stato.iniziato!,
    version: '19.0.2 (variante full single-thread)', license: 'GPL-3.0-or-later (motore); le valutazioni sono calcolate dal team',
    params: { ...MOTORE, partite: totali },
  };
  return [...mesi, motore];
}

const scriviGz = (file: string, v: unknown): void => {
  const testo = jsonStabile(v);
  scriviSicuro(file, gzipSync(Buffer.from(testo), { level: 9 }), { controllo: testo });
};

function scriviFile(cartella: string, scelte: readonly Ammessa[]): GuessGame[] {
  const partite: GuessGame[] = scelte.map((c) => {
    const a = stato.partite[c.id]!;
    const mese = Object.keys(stato.mesi).sort().find((m) => stato.mesi[m]!.candidate.some((x) => x.id === c.id))!;
    return {
      id: c.id, src: `broadcast-${mese}`, url: c.url,
      ...(c.white !== undefined ? { white: c.white } : {}), ...(c.black !== undefined ? { black: c.black } : {}),
      whiteElo: c.whiteElo, blackElo: c.blackElo, event: c.event, date: c.date, ...(c.round !== undefined ? { round: c.round } : {}),
      opening: c.opening, winner: c.winner, moves: c.moves,
      ...(a.finale?.eval ? { finalEval: a.finale.eval } : {}),
      questions: domandeDi(c),
    };
  });
  const indice: GuessIndexFile = { formatVersion: FORMAT_VERSION, license: LICENZA_MAESTRI, games: [] };
  // Si scrive tutto in una cartella temporanea e poi si rinomina: un'interruzione non lascia file mancanti o mescolati.
  const nuova = join(CACHE, 'scrittura', 'nuova'), vecchia = join(CACHE, 'scrittura', 'vecchia');
  rmSync(join(CACHE, 'scrittura'), { recursive: true, force: true });
  for (let i = 0; i * GUESS.gamesPerFile < partite.length; i++) {
    const gruppo = partite.slice(i * GUESS.gamesPerFile, (i + 1) * GUESS.gamesPerFile);
    const file: GuessGamesFile = { formatVersion: FORMAT_VERSION, games: gruppo };
    scriviGz(join(nuova, `g-${i}.json.gz`), file);
    gruppo.forEach((g, k) => {
      const { id, url, white, black, whiteElo, blackElo, event, date, round, opening, winner } = g;
      indice.games.push({
        id, url, ...(white !== undefined ? { white } : {}), ...(black !== undefined ? { black } : {}), whiteElo, blackElo, event, date,
        ...(round !== undefined ? { round } : {}), opening, winner, file: `g-${i}`, family: scelte[i * GUESS.gamesPerFile + k]!.family, questions: g.questions.length, plies: g.questions.map((q) => q.ply),
      });
    });
  }
  scriviGz(join(nuova, 'index.json.gz'), indice);
  mkdirSync(dirname(cartella), { recursive: true });
  if (existsSync(cartella)) renameSync(cartella, vecchia);
  renameSync(nuova, cartella);
  rmSync(vecchia, { recursive: true, force: true });
  return partite;
}

/** Cartella di prova con la forma di una radice del progetto, per provare i controlli senza toccare `public/data`. */
function scriviProva(scelte: readonly Ammessa[]): string {
  const radice = join(CACHE, 'prova');
  rmSync(radice, { recursive: true, force: true });
  const dati = join(radice, 'public', 'data');
  mkdirSync(join(dati, 'rep'), { recursive: true });
  copyFileSync(join(DATI, 'openings.json.gz'), join(dati, 'openings.json.gz'));
  for (const n of readdirSync(join(DATI, 'rep'))) if (/^[wb]-/.test(n)) copyFileSync(join(DATI, 'rep', n), join(dati, 'rep', n));
  const partite = scriviFile(join(dati, 'maestri'), scelte);
  scriviSicuro(join(dati, 'sources.json'), jsonStabile({ formatVersion: FORMAT_VERSION, sources: fontiDi(partite, partite.length) }));
  return radice;
}

// ---- Esecuzione ----------------------------------------------------------------------------------
async function main(): Promise<void> {
  setPriority(10); // `nice`: i processi del motore ereditano la priorità
  for (const mese of MESI) {
    if (fermo()) return console.log('Fermato durante lo scarico: rilancia per continuare.');
    await filtraMese(mese);
  }
  const rep = datiRepertorio();
  const meseDi = new Map(MESI.flatMap((m) => stato.mesi[m]!.candidate.map((c) => [c.id, m] as const)));
  const ammesse = MESI.flatMap((m) => stato.mesi[m]!.candidate).flatMap((c) => ammetti(c, rep) ?? []);
  const ordinate = ordinaCandidate(senzaDoppioni(ammesse));
  console.log(`Mese    | ${['tutte', 'standard', 'vincitore', 'Elo', 'GM', 'cadenza', '20-40', 'famiglia', 'uniche'].join(' | ')}`);
  for (const m of MESI) {
    const n = stato.mesi[m]!.conteggi;
    console.log(`${m} | ${[n.tutte, n.standard, n.vincitore, n.elo, n.gm, n.cadenza, n.mosse, ammesse.filter((c) => meseDi.get(c.id) === m).length, ordinate.filter((c) => meseDi.get(c.id) === m).length].join(' | ')}${n.illeggibili ? ` (illeggibili: ${n.illeggibili})` : ''}`);
  }
  const max = prova ?? GUESS.maxGames;
  console.log(`Candidate: ${ordinate.length}; con il tetto di ${GUESS.maxPerGroup} per famiglia e colore, prima del motore: ${scegli(ordinate, () => 'da-fare', Infinity).length}`);
  if (soloFiltri) return;
  togliDaRifare(ordinate);

  // Partite in ordine di scelta; due insieme per non lasciare processi fermi. Il risultato non dipende dall'ordine di calcolo.
  const inCorso = new Set<string>();
  let errore: unknown;
  const operaio = async (): Promise<void> => {
    while (!fermo() && errore === undefined) {
      const c = scegli(ordinate, statoDi, max).find((x) => statoDi(x) === 'da-fare' && !inCorso.has(x.id));
      if (!c) return;
      inCorso.add(c.id);
      try {
        await analizzaPartita(c);
      } catch (e) {
        errore = e;
      }
      inCorso.delete(c.id);
      const s = statoDi(c);
      if (s !== 'da-fare') {
        const pronte = scegli(ordinate, statoDi, max).filter((x) => statoDi(x) === 'si').length;
        console.log(`[${Math.round((Date.now() - inizio) / 1000)} s] ${c.id} ${c.family} (${c.winner}): ${s === 'si' ? `${domandeDi(c).length} domande` : 'scartata'}; pronte ${pronte}`);
      }
    }
  };
  try {
    await Promise.all(Array.from({ length: PARTITE_INSIEME }, operaio));
  } finally {
    await pool.chiudi();
    stato.secondi += Math.round((Date.now() - inizio) / 1000);
    salva();
  }
  if (errore !== undefined) throw errore;

  const scelte = scegli(ordinate, statoDi, max);
  const complete = scelte.filter((c) => statoDi(c) === 'si');
  const finita = complete.length === scelte.length;
  console.log(`Questa esecuzione: ${posizioniFatte} posizioni in ${Math.round((Date.now() - inizio) / 1000)} s. Partite complete: ${complete.length} su ${scelte.length}.`);
  if (prova !== undefined) {
    if (complete.length === 0) return;
    console.log(`File di prova in ${scriviProva(complete)}`);
    return;
  }
  if (!finita && !pubblicaParziale) return console.log('Raccolta non completa: public/data non si tocca. Rilancia per continuare (o --pubblica per pubblicare le sole complete).');
  if (complete.length === 0) return console.log('Nessuna partita completa: niente da pubblicare.');
  const partite = scriviFile(join(DATI, 'maestri'), complete);
  const fonti = fontiDi(partite, partite.length);
  for (const f of fonti) registraFonte(f);
  const posizioni = complete.flatMap((c) => daChiedere(c).map((p) => stato.partite[c.id]!.posizioni[p]!));
  const escluse = (m: Posizione['escluso']): number => posizioni.filter((p) => p.escluso === m).length;
  const contraddette = escluse('ricerche-contraddittorie') + complete.reduce((n, c) => {
    const fens = fensDi(c.moves);
    return n + daChiedere(c).filter((p) => { const q = stato.partite[c.id]!.posizioni[p]!.domanda; return q !== undefined && contraddittoria(c, q, fens[p]!); }).length;
  }, 0);
  scriviRiepilogo({
    passo: 'maestri',
    fonti: fonti.map((f) => f.id),
    dati: {
      partite: partite.length, completa: finita, famiglie: [...rep.famiglie].sort(),
      domande: partite.reduce((a, g) => a + g.questions.length, 0),
      escluse: { profondita: escluse('profondita'), mossaDebole: escluse('mossa-debole'), mattoSenzaLinea: escluse('matto-senza-linea'), ricercheContraddittorie: contraddette },
      mesi: Object.fromEntries(MESI.map((m) => [m, stato.mesi[m]!.conteggi])),
      candidate: ordinate.length, motore: MOTORE,
    },
  });
  console.log(`Scritte ${partite.length} partite in public/data/maestri. Ora: npm run data:bundle, poi npm run validate.`);
}

main().catch((e: unknown) => {
  console.error(e);
  process.exit(1);
});
