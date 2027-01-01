// data:puzzle (SPEC 3.11): archivio puzzle di Lichess letto in streaming, filtrato, collegato alle famiglie e selezionato.
// Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/data-puzzle.ts [--solo-cache] [--prova --limite-byte=30000000]
//  - L'archivio (circa 0,31 GB) non viene mai salvato né tenuto in memoria: si legge a blocchi, riga per riga.
//  - Dopo la lettura il risultato della passata (solo i candidati scelti, pochi MB) va in .cache/puzzle/passata.json:
//    con --solo-cache lo script lo riusa senza rete. Per ripartire dopo un errore basta rilanciare (la passata dura pochi minuti).
//  - --prova: legge solo l'inizio dell'archivio e scrive in .cache/puzzle/prova (non tocca public/data, né fonti, né riepiloghi).
// Produce: public/data/puzzles/{index,f-<famiglia>,t-<tema>}.json.gz, reports/data/puzzle.json, fonte "lichess-puzzles".
import { puzzleDelleEdizioni } from './lib/giorno-file';
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { applicaUci } from '../src/core/chess';
import { FORMAT_VERSION, registryFrom, validatePuzzlesFile } from '../src/core/model';
import type { OpeningsFile, Puzzle } from '../src/core/model';
import { BUDGET, COURSE_THEMES, LEVELS, PUZZLE_FILTER, PUZZLE_OPENING_TAG_MAX_MOVE, PUZZLE_SELECTION } from '../src/core/params';
import { ClientHttp } from './lib/http';
import { leggiOpzioni } from './lib/opzioni';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';
import { righeZstd, nuovoStato } from './lib/zstd';
import { collega, confronta, famiglieDelTag, controllaIntestazione, costruisciIndice, difficolta, fascia, leggiRiga, passaFiltro, Secchi } from './lib/puzzle';
import type { Difficolta } from './lib/puzzle';

export const ID_FONTE = 'lichess-puzzles';
const URL_PUZZLE = 'https://database.lichess.org/lichess_db_puzzle.csv.zst';
const APERTURE = join(RADICE, 'public', 'data', 'openings.json.gz');
const argomento = (nome: string): string | undefined => process.argv.find((a) => a.startsWith(`--${nome}=`))?.split('=')[1];
const prova = process.argv.includes('--prova');
const limiteByte = argomento('limite-byte') === undefined ? undefined : Number(argomento('limite-byte'));
if (limiteByte !== undefined && (!prova || !Number.isFinite(limiteByte) || limiteByte <= 0)) throw new Error('--limite-byte vale solo con --prova e deve essere un numero positivo');
const CARTELLA_CACHE = join(RADICE, '.cache', 'puzzle');
const CARTELLA_USCITA = prova ? join(CARTELLA_CACHE, 'prova') : join(RADICE, 'public', 'data', 'puzzles');
const FILE_PASSATA = join(CARTELLA_CACHE, prova ? 'passata-prova.json' : 'passata.json');
const TEMI_CORSO: readonly string[] = COURSE_THEMES;

const opz = leggiOpzioni();
const inizio = Date.now();
const aperture = (JSON.parse(gunzipSync(readFileSync(APERTURE)).toString('utf8')) as OpeningsFile).openings;
const indice = costruisciIndice(aperture);

interface Statistiche {
  righe: number; scartiFiltro: { rd: number; popolarita: number; giocate: number }; passanoFiltro: number;
  tutte: Quota; filtrati: Quota; mosseIllegali: number; puzzleVerificati: number;
  tagNonRiconosciuti: Record<string, number>;
  byteCompressiLetti: number; byteDecompressi: number; fine: string;
}
interface Quota { conTag: number; conTagIgnoratiMossa20: number; tagTotali: number; tagRiconosciuti: number; conAlmenoUnTagRiconosciuto: number; conFamiglia: number }
const quotaVuota = (): Quota => ({ conTag: 0, conTagIgnoratiMossa20: 0, tagTotali: 0, tagRiconosciuti: 0, conAlmenoUnTagRiconosciuto: 0, conFamiglia: 0 });

interface Passata {
  formatVersion: number; etag: string; lastModified: string; byteTotali: number; letturaIl: string; prova: boolean;
  stat: Statistiche; tagDistinti: { totale: number; riconosciuti: number };
  secchi: Record<string, Puzzle[]>;
}

async function passata(): Promise<Passata> {
  if (opz.soloCache) {
    if (!existsSync(FILE_PASSATA)) throw new Error('--solo-cache: manca il risultato della passata precedente (nessuna rete usata).');
    const p = JSON.parse(readFileSync(FILE_PASSATA, 'utf8')) as Passata;
    if (p.prova !== prova) throw new Error('--solo-cache: la passata salvata è di un altro tipo (prova o completa).');
    return p;
  }
  const delGiorno = puzzleDelleEdizioni(RADICE);
  const client = new ClientHttp({ log: (m) => console.log(`  [avviso] ${m}`) });
  const secchi = new Secchi<Puzzle>();
  const stat: Statistiche = {
    righe: 0, scartiFiltro: { rd: 0, popolarita: 0, giocate: 0 }, passanoFiltro: 0, tutte: quotaVuota(), filtrati: quotaVuota(),
    mosseIllegali: 0, puzzleVerificati: 0, tagNonRiconosciuti: {}, byteCompressiLetti: 0, byteDecompressi: 0, fine: '',
  };
  const tagDistinti = new Map<string, boolean>();
  const letturaIl = new Date().toISOString();
  let etag = '', lastModified = '', byteTotali = 0;
  console.log(`Lettura in streaming di ${URL_PUZZLE}${limiteByte ? ` (prova: ${limiteByte} byte)` : ''}...`);
  await client.flusso(URL_PUZZLE, async (corpo, intest) => {
    etag = intest.get('etag') ?? '';
    lastModified = intest.get('last-modified') ?? '';
    byteTotali = Number(intest.get('content-length') ?? 0);
    const stato = nuovoStato();
    let intestazione = true;
    for await (const riga of righeZstd(corpo as unknown as AsyncIterable<Uint8Array>, stato, limiteByte ? { maxByteLetti: limiteByte } : {})) {
      if (intestazione) { controllaIntestazione(riga); intestazione = false; continue; }
      if (riga === '') continue;
      stat.righe++;
      if (stat.righe % 500_000 === 0) console.log(`  ${stat.righe} righe, ${(stato.byteLetti / 1e6).toFixed(0)} MB letti, ${((Date.now() - inizio) / 1000).toFixed(0)} s`);
      const r = leggiRiga(riga);
      const col = collega(r, indice);
      // Quota di tag riconosciuti su tutto l'archivio (prima del filtro).
      const conta = (q: Quota): void => {
        if (r.tagsGrezzi.length === 0) return;
        q.conTag++;
        if (col.ignorati) { q.conTagIgnoratiMossa20++; return; }
        q.tagTotali += r.tagsGrezzi.length;
        q.tagRiconosciuti += col.riconosciuti;
        if (col.riconosciuti > 0) q.conAlmenoUnTagRiconosciuto++;
        if (col.famiglie.length > 0) q.conFamiglia++;
      };
      conta(stat.tutte);
      if (r.tagsGrezzi.length > 0 && !col.ignorati) {
        for (const t of r.tagsGrezzi) {
          const ok = famiglieDelTag(t, indice) !== undefined;
          tagDistinti.set(t, ok);
          if (!ok) stat.tagNonRiconosciuti[t] = (stat.tagNonRiconosciuti[t] ?? 0) + 1;
        }
      }
      if (!passaFiltro(r)) {
        if (r.rd > PUZZLE_FILTER.maxRd) stat.scartiFiltro.rd++;
        else if (r.popularity < PUZZLE_FILTER.minPopularity) stat.scartiFiltro.popolarita++;
        else stat.scartiFiltro.giocate++;
        continue;
      }
      stat.passanoFiltro++;
      conta(stat.filtrati);
      if (delGiorno.has(r.id)) continue; // la sfida del giorno non si ripete nelle raccolte (V16)
      const bFam = fascia(r.rating);
      const bTema = fascia(r.rating, PUZZLE_SELECTION.courseMaxRating);
      const chiavi: string[] = [];
      if (bFam !== null) for (const f of col.famiglie) chiavi.push(`f:${indice.slug.get(f)!}:${bFam}`);
      if (bTema !== null) for (const t of r.themes) if (TEMI_CORSO.includes(t)) chiavi.push(`t:${t}:${bTema}`);
      if (chiavi.length === 0) continue;
      const p: Puzzle = {
        id: r.id, fen: r.fen, moves: r.moves, rating: r.rating, rd: r.rd, popularity: r.popularity, plays: r.plays,
        themes: r.themes, openingTags: col.tags, families: col.famiglie, rowHash: r.rowHash, src: ID_FONTE,
      };
      const accetta = chiavi.filter((k) => secchi.entrerebbe(k, p));
      if (accetta.length === 0) continue;
      // Ogni mossa è verificata con chess.js (core/chess) prima di entrare nella selezione.
      stat.puzzleVerificati++;
      try {
        let fen = r.fen;
        for (const m of r.moves) fen = applicaUci(fen, m);
      } catch {
        stat.mosseIllegali++;
        continue;
      }
      for (const k of accetta) secchi.inserisci(k, p);
    }
    stat.byteCompressiLetti = stato.byteLetti;
    stat.byteDecompressi = stato.byteDecompressi;
    stat.fine = stato.fine;
    if (stato.fine !== 'fine-file' && !(limiteByte && stato.fine === 'limite-byte')) throw new Error(`Lettura interrotta prima della fine dell'archivio (${stato.fine}).`);
    if (!limiteByte && byteTotali > 0 && stato.byteLetti !== byteTotali) throw new Error(`Byte letti (${stato.byteLetti}) diversi da Content-Length (${byteTotali}): archivio incompleto.`);
    return null;
  });
  const s: Record<string, Puzzle[]> = {};
  for (const k of secchi.chiavi) s[k] = [...secchi.elementi(k)];
  const p: Passata = {
    formatVersion: FORMAT_VERSION, etag, lastModified, byteTotali, letturaIl, prova,
    stat, tagDistinti: { totale: tagDistinti.size, riconosciuti: [...tagDistinti.values()].filter(Boolean).length }, secchi: s,
  };
  scriviSicuro(FILE_PASSATA, JSON.stringify(p));
  return p;
}

const p = await passata();
const contaPer = <T>(xs: readonly T[], f: (x: T) => string): Record<string, number> => {
  const o: Record<string, number> = {};
  for (const x of xs) o[f(x)] = (o[f(x)] ?? 0) + 1;
  return Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
};

// ---- File di uscita ------------------------------------------------------------------------------
const perFile = new Map<string, Map<string, Puzzle>>(); // nome file -> id -> puzzle
for (const [chiave, lista] of Object.entries(p.secchi)) {
  const [tipo, nome] = chiave.split(':') as [string, string];
  const file = `${tipo}-${nome}`;
  if (!perFile.has(file)) perFile.set(file, new Map());
  for (const x of lista) perFile.get(file)!.set(x.id, x);
}
const fonteLocale = { id: ID_FONTE, kind: 'lichess-puzzles' as const, url: URL_PUZZLE, retrievedAt: p.letturaIl, version: `etag ${p.etag}; last-modified ${p.lastModified}`, license: 'CC0-1.0',
  params: {
    etag: p.etag, lastModified: p.lastModified, byteArchivio: p.byteTotali, byteCompressiLetti: p.stat.byteCompressiLetti, righeLette: p.stat.righe,
    maxRd: PUZZLE_FILTER.maxRd, minPopularity: PUZZLE_FILTER.minPopularity, minPlays: PUZZLE_FILTER.minPlays,
    perFascia: PUZZLE_SELECTION.perBand, ampiezzaFascia: PUZZLE_SELECTION.bandWidth, ratingMin: PUZZLE_SELECTION.minRating, ratingMax: PUZZLE_SELECTION.maxRating,
    ratingMaxCorso: PUZZLE_SELECTION.courseMaxRating, temiCorso: [...COURSE_THEMES], mossaMaxTag: PUZZLE_OPENING_TAG_MAX_MOVE,
  } };
if (!prova) registraFonte(fonteLocale);
const fonte = fonteLocale;

const dimensioni: Record<string, number> = {};
const scritti = new Set<string>();
const scrivi = (nome: string, valore: unknown): void => {
  const testo = JSON.stringify(valore);
  const gz = gzipSync(Buffer.from(testo), { level: 9 });
  if (gz.length > BUDGET.fileBytes) throw new Error(`${nome}.json.gz supera il limite di ${BUDGET.fileBytes} byte (${gz.length}).`);
  scriviSicuro(join(CARTELLA_USCITA, `${nome}.json.gz`), gz, { controllo: testo });
  dimensioni[nome] = gz.length;
  scritti.add(`${nome}.json.gz`);
};
const registro = registryFrom([fonte]);
const conteggi = (lista: readonly Puzzle[]): Record<string, Record<Difficolta, number>> => {
  const o: Record<string, Record<Difficolta, number>> = {};
  for (const [lv, def] of Object.entries(LEVELS)) {
    const c: Record<Difficolta, number> = { easy: 0, medium: 0, hard: 0 };
    for (const x of lista) { const d = difficolta(x.rating, def.puzzleCenter); if (d) c[d]++; }
    o[lv] = c;
  }
  return o;
};
/** Quanti puzzle ogni 100 punti di rating (SPEC_UNICA 3): sostituisce `difficulty`, che resta finché l'app la legge. */
const perCento = (lista: readonly Puzzle[]): Record<string, number> => contaPer(lista, (x) => String(Math.floor(x.rating / 100) * 100));
const famiglieIdx: unknown[] = [], temiIdx: unknown[] = [];
const nomeFamiglia = new Map([...indice.slug].map(([f, s]) => [s, f]));
for (const file of [...perFile.keys()].sort()) {
  const lista = [...perFile.get(file)!.values()].sort((a, b) => a.rating - b.rating || (a.id < b.id ? -1 : 1));
  const errori = validatePuzzlesFile({ formatVersion: FORMAT_VERSION, puzzles: lista }, { sources: registro });
  if (errori.length > 0) throw new Error(`${file}: puzzle non validi: ${JSON.stringify(errori.slice(0, 3))}`);
  scrivi(file, { formatVersion: FORMAT_VERSION, puzzles: lista });
  const nome = file.slice(2);
  if (file.startsWith('f-')) {
    const famiglia = nomeFamiglia.get(nome);
    if (!famiglia) throw new Error(`Famiglia sconosciuta nel file ${file}`);
    famiglieIdx.push({ family: famiglia, id: nome, file, count: lista.length, difficulty: conteggi(lista), bands: perCento(lista) });
  } else temiIdx.push({ theme: nome, file, count: lista.length, difficulty: conteggi(lista), bands: perCento(lista) });
}
// La raccolta generale (data:puzzle-generale) resta: i suoi file g-* non si cancellano e la sua voce nell'indice si riporta.
const vecchioIndice = join(CARTELLA_USCITA, 'index.json.gz');
const general = existsSync(vecchioIndice) ? (JSON.parse(gunzipSync(readFileSync(vecchioIndice)).toString('utf8')) as { general?: unknown }).general : undefined;
scrivi('index', { formatVersion: FORMAT_VERSION, src: ID_FONTE, families: famiglieIdx, themes: temiIdx, ...(general === undefined ? {} : { general }) });
for (const f of existsSync(CARTELLA_USCITA) ? readdirSync(CARTELLA_USCITA) : []) {
  if (f.endsWith('.json.gz') && !f.startsWith('g-') && !scritti.has(f)) rmSync(join(CARTELLA_USCITA, f)); // file di una corsa precedente
}

const tutti = new Map<string, Puzzle>();
for (const m of perFile.values()) for (const [id, x] of m) tutti.set(id, x);
const selezionati = [...tutti.values()].sort(confronta);
const totaleByte = Object.values(dimensioni).reduce((a, b) => a + b, 0);
const pct = (a: number, b: number): number => (b === 0 ? 0 : Math.round((a / b) * 10000) / 100);
const nonRic = Object.entries(p.stat.tagNonRiconosciuti).sort(([a, x], [b, y]) => y - x || (a < b ? -1 : 1)).slice(0, 25);
const quote = (q: Quota): Record<string, number> => ({
  puzzleConTag: q.conTag, puzzleConTagIgnoratiPerMossa: q.conTagIgnoratiMossa20, tagTotali: q.tagTotali, tagRiconosciuti: q.tagRiconosciuti,
  quotaTagRiconosciutiPercento: pct(q.tagRiconosciuti, q.tagTotali),
  puzzleConAlmenoUnTagRiconosciuto: q.conAlmenoUnTagRiconosciuto, quotaPuzzleConTagRiconosciutoPercento: pct(q.conAlmenoUnTagRiconosciuto, q.conTag - q.conTagIgnoratiMossa20),
  puzzleConFamiglia: q.conFamiglia,
});
const dati = {
  prova, righeLette: p.stat.righe, byteCompressiLetti: p.stat.byteCompressiLetti, byteDecompressi: p.stat.byteDecompressi, fineLettura: p.stat.fine,
  etag: p.etag, lastModified: p.lastModified, byteArchivio: p.byteTotali,
  filtro: { maxRd: PUZZLE_FILTER.maxRd, minPopularity: PUZZLE_FILTER.minPopularity, minPlays: PUZZLE_FILTER.minPlays, passano: p.stat.passanoFiltro, scartatiPerRd: p.stat.scartiFiltro.rd, scartatiPerPopolarita: p.stat.scartiFiltro.popolarita, scartatiPerGiocate: p.stat.scartiFiltro.giocate },
  tagTuttiIPuzzle: quote(p.stat.tutte), tagPuzzleFiltrati: quote(p.stat.filtrati),
  tagDistinti: p.tagDistinti.totale, tagDistintiRiconosciuti: p.tagDistinti.riconosciuti, tagNonRiconosciutiPiuFrequenti: nonRic.map(([tag, n]) => ({ tag, n })),
  verificaMosse: {
    nota: 'puzzleVerificatiConChessJs conta tutti i candidati controllati con chess.js, compresi quelli poi sostituiti nella selezione; tutti i puzzle pubblicati sono verificati.',
    puzzleVerificatiConChessJs: p.stat.puzzleVerificati, scartatiPerMossaIllegale: p.stat.mosseIllegali },
  selezione: {
    puzzleDistinti: selezionati.length, file: perFile.size, famiglieConPuzzle: famiglieIdx.length, temi: temiIdx.length,
    perFascia: contaPer(selezionati, (x) => String(fascia(x.rating) ?? 'fuori')), perTema: contaPer(selezionati, (x) => x.themes.filter((t) => TEMI_CORSO.includes(t)).join('+') || '-'),
    puzzleConFamiglia: selezionati.filter((x) => x.families.length > 0).length,
    perFamiglia: Object.fromEntries((famiglieIdx as { family: string; count: number }[]).map((f) => [f.family, f.count])),
    perLivelloEDifficolta: conteggi(selezionati),
  },
  byteFile: { ...dimensioni, totale: totaleByte, limiteSingoloFile: BUDGET.fileBytes, limiteDatiTotali: BUDGET.dataTotalBytes },
  convenzioni: 'fen = FEN originale dell\'archivio (prima della mossa dell\'avversario); posizione mostrata = dopo moves[0]; la soluzione parte da moves[1].',
  parametri: fonteLocale.params,
};
if (!prova) {
  const file = scriviRiepilogo({ passo: 'puzzle', fonti: [ID_FONTE], dati });
  console.log(`Riepilogo: ${file}`);
}
console.log(`puzzle: ${p.stat.righe} righe, ${p.stat.passanoFiltro} dopo il filtro, ${selezionati.length} selezionati in ${perFile.size} file; ${totaleByte} byte; tag riconosciuti ${pct(p.stat.tutte.tagRiconosciuti, p.stat.tutte.tagTotali)}%; ${((Date.now() - inizio) / 1000).toFixed(1)} s`);
