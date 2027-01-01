// data:puzzle-generale (SPEC_PUZZLE_V2 sezione 1): raccolta generale dei puzzle, senza legami con le aperture nella scelta.
// Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/data-puzzle-generale.ts [--solo-cache]
//  - L'archivio non si salva: si legge in streaming; restano solo le righe candidate in .cache/puzzle/generale-candidati.csv.gz
//    (con i dati della lettura in generale-candidati.json). Con --solo-cache si riparte da lì, senza rete.
// Produce: public/data/puzzles/g-<rating>.json.gz, la voce `general` di index.json.gz, reports/data/puzzle-generale.json,
// fonte "lichess-puzzles-generale". Non tocca i file f-<famiglia> e t-<tema>. Dopo: npm run data:bundle.
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { applicaUci } from '../src/core/chess';
import { loadLexicon } from '../src/core/explain';
import { FORMAT_VERSION, registryFrom, validatePuzzleIndex, validatePuzzlesFile } from '../src/core/model';
import type { OpeningsFile, Puzzle, SourceRef } from '../src/core/model';
import { PUZZLE_FILTER, PUZZLE_OPENING_TAG_MAX_MOVE, PUZZLE_SELECTION } from '../src/core/params';
import { ClientHttp } from './lib/http';
import { leggiOpzioni } from './lib/opzioni';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import { puzzleDelleEdizioni } from './lib/giorno-file';
import { scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';
import { righeZstd, nuovoStato } from './lib/zstd';
import { collega, controllaIntestazione, costruisciIndice, leggiRiga, passaFiltro, COLONNE } from './lib/puzzle';
import type { RigaPuzzle } from './lib/puzzle';
import { cella, contaTemi, fasciaGenerale, GENERALE, ID_FONTE_GENERALE, Migliori, nomeFile, scegliFascia, temiGuida } from './lib/puzzle-generale';
import type { IndiceGenerale } from './lib/puzzle-generale';
import { esaminaPuzzle } from './lib/validate/v13-spiegazioni-puzzle';

const URL_PUZZLE = 'https://database.lichess.org/lichess_db_puzzle.csv.zst';
const CARTELLA_CACHE = join(RADICE, '.cache', 'puzzle');
const FILE_CANDIDATI = join(CARTELLA_CACHE, 'generale-candidati.csv.gz');
const FILE_META = join(CARTELLA_CACHE, 'generale-candidati.json');
const CARTELLA = join(RADICE, 'public', 'data', 'puzzles');

interface Meta {
  formatVersion: number; prova: boolean; etag: string; lastModified: string; byteArchivio: number; letturaIl: string;
  righeLette: number; passanoFiltro: number; inFascia: number; candidati: number; perCella: number;
}

const opz = leggiOpzioni();
const inizio = Date.now();
const secondi = (): string => `${((Date.now() - inizio) / 1000).toFixed(0)} s`;

interface Candidato { id: string; popularity: number; plays: number; riga: string }

async function leggiArchivio(): Promise<{ meta: Meta; righe: string[] }> {
  if (opz.soloCache) {
    if (!existsSync(FILE_CANDIDATI) || !existsSync(FILE_META)) throw new Error('--solo-cache: mancano i candidati della lettura precedente (nessuna rete usata).');
    const meta = JSON.parse(readFileSync(FILE_META, 'utf8')) as Meta;
    if (meta.perCella !== GENERALE.perCella) throw new Error('--solo-cache: i candidati salvati sono di altri parametri: rileggi l\'archivio.');
    return { meta, righe: gunzipSync(readFileSync(FILE_CANDIDATI)).toString('utf8').split('\n').slice(1).filter((x) => x !== '') };
  }
  const client = new ClientHttp({ log: (m) => console.log(`  [avviso] ${m}`) });
  const migliori = new Migliori<Candidato>();
  const meta: Meta = { formatVersion: FORMAT_VERSION, prova: false, etag: '', lastModified: '', byteArchivio: 0, letturaIl: new Date().toISOString(), righeLette: 0, passanoFiltro: 0, inFascia: 0, candidati: 0, perCella: GENERALE.perCella };
  console.log(`Lettura in streaming di ${URL_PUZZLE}...`);
  await client.flusso(URL_PUZZLE, async (corpo, intest) => {
    meta.etag = intest.get('etag') ?? '';
    meta.lastModified = intest.get('last-modified') ?? '';
    meta.byteArchivio = Number(intest.get('content-length') ?? 0);
    const stato = nuovoStato();
    let intestazione = true;
    for await (const riga of righeZstd(corpo as unknown as AsyncIterable<Uint8Array>, stato)) {
      if (intestazione) { controllaIntestazione(riga); intestazione = false; continue; }
      if (riga === '') continue;
      meta.righeLette++;
      if (meta.righeLette % 500_000 === 0) console.log(`  ${meta.righeLette} righe, ${(stato.byteLetti / 1e6).toFixed(0)} MB letti, ${secondi()}`);
      const r = leggiRiga(riga);
      if (!passaFiltro(r)) continue;
      meta.passanoFiltro++;
      const banda = fasciaGenerale(r.rating);
      if (banda === null) continue;
      meta.inFascia++;
      const c: Candidato = { id: r.id, popularity: r.popularity, plays: r.plays, riga };
      const cl = cella(r);
      for (const t of temiGuida(r.themes)) migliori.inserisci(`${banda}|${t}|${cl}`, c);
    }
    if (stato.fine !== 'fine-file') throw new Error(`Lettura interrotta prima della fine dell'archivio (${stato.fine}).`);
    if (meta.byteArchivio > 0 && stato.byteLetti !== meta.byteArchivio) throw new Error(`Byte letti (${stato.byteLetti}) diversi da Content-Length (${meta.byteArchivio}): archivio incompleto.`);
    return null;
  });
  const righe = migliori.distinti().map((c) => c.riga);
  meta.candidati = righe.length;
  const testo = `${[COLONNE.join(','), ...righe].join('\n')}\n`;
  scriviSicuro(FILE_CANDIDATI, gzipSync(Buffer.from(testo), { level: 6 }), { controllo: testo });
  scriviSicuro(FILE_META, JSON.stringify(meta));
  return { meta, righe };
}

const gz = (rel: string): unknown => JSON.parse(gunzipSync(readFileSync(join(RADICE, rel))).toString('utf8'));
const aperture = (gz('public/data/openings.json.gz') as OpeningsFile).openings;
const indiceFamiglie = costruisciIndice(aperture);

const { meta, righe } = await leggiArchivio();
console.log(`${righe.length} candidati (${secondi()}); scelta e verifica...`);

const fonte: SourceRef = {
  id: ID_FONTE_GENERALE, kind: 'lichess-puzzles', url: URL_PUZZLE, retrievedAt: meta.letturaIl, version: `etag ${meta.etag}; last-modified ${meta.lastModified}`, license: 'CC0-1.0',
  params: {
    etag: meta.etag, lastModified: meta.lastModified, byteArchivio: meta.byteArchivio, righeLette: meta.righeLette,
    maxRd: PUZZLE_FILTER.maxRd, minPopularity: PUZZLE_FILTER.minPopularity, minPlays: PUZZLE_FILTER.minPlays,
    perFascia: GENERALE.perFascia, perCella: GENERALE.perCella, ampiezzaFascia: PUZZLE_SELECTION.bandWidth,
    ratingMin: PUZZLE_SELECTION.minRating, ratingMax: PUZZLE_SELECTION.maxRating, mossaMaxTag: PUZZLE_OPENING_TAG_MAX_MOVE,
  },
};
const registro = registryFrom([fonte]);
const leggiJson = (rel: string): unknown => JSON.parse(readFileSync(join(RADICE, rel), 'utf8'));
const pubblicate = (leggiJson('public/data/sources.json') as { sources: SourceRef[] }).sources.filter((s) => s.id !== fonte.id);
const tutteLeFonti = registryFrom([...pubblicate, fonte]);
const lessico = loadLexicon(leggiJson('data/manual/lessico-giudizi.json'), { sources: tutteLeFonti });

const comePuzzle = (r: RigaPuzzle): Puzzle => {
  const col = collega(r, indiceFamiglie);
  return { id: r.id, fen: r.fen, moves: r.moves, rating: r.rating, rd: r.rd, popularity: r.popularity, plays: r.plays,
    themes: r.themes, openingTags: col.tags, families: col.famiglie, rowHash: r.rowHash, src: ID_FONTE_GENERALE };
};
const perFascia = new Map<number, Puzzle[]>();
for (const riga of righe) {
  const p = comePuzzle(leggiRiga(riga));
  const b = fasciaGenerale(p.rating)!;
  if (!perFascia.has(b)) perFascia.set(b, []);
  perFascia.get(b)!.push(p);
}

// Ogni puzzle scelto ha mosse legali (chess.js) e una spiegazione che supera gli stessi controlli di `validate` (V13).
const scarti = { mossaIllegale: 0, spiegazione: 0 };
const motiviScarto: Record<string, number> = {};
// I puzzle delle edizioni della sfida del giorno, già pubblicate e congelate, non entrano nelle raccolte (SPEC_HUB 5).
const delGiorno = puzzleDelleEdizioni(RADICE);
const accetta = (p: Puzzle): boolean => {
  if (delGiorno.has(p.id)) return false;
  try {
    let fen = p.fen;
    for (const m of p.moves) fen = applicaUci(fen, m);
  } catch {
    scarti.mossaIllegale++;
    return false;
  }
  const e = esaminaPuzzle(p, lessico, registro);
  if (e.motivi.length > 0) {
    scarti.spiegazione++;
    const m = e.motivi[0]!.replace(/«[^»]*»|\([^)]*\)|[a-h][1-8]|\d+/g, '').slice(0, 100);
    motiviScarto[m] = (motiviScarto[m] ?? 0) + 1;
    return false;
  }
  return true;
};

const fasce: IndiceGenerale['bands'] = [];
const tutti: Puzzle[] = [];
const dimensioni: Record<string, number> = {};
const scritti = new Set<string>();
const scrivi = (nome: string, valore: unknown): void => {
  const testo = JSON.stringify(valore);
  const dati = gzipSync(Buffer.from(testo), { level: 9 });
  if (nome !== 'index' && dati.length > GENERALE.byteFile) throw new Error(`${nome}.json.gz supera ${GENERALE.byteFile} byte (${dati.length}).`);
  scriviSicuro(join(CARTELLA, `${nome}.json.gz`), dati, { controllo: testo });
  dimensioni[nome] = dati.length;
  scritti.add(`${nome}.json.gz`);
};
for (const banda of [...perFascia.keys()].sort((a, b) => a - b)) {
  const lista = scegliFascia(perFascia.get(banda)!, accetta).sort((a, b) => a.rating - b.rating || (a.id < b.id ? -1 : 1));
  if (lista.length === 0) continue;
  const errori = validatePuzzlesFile({ formatVersion: FORMAT_VERSION, puzzles: lista }, { sources: registro });
  if (errori.length > 0) throw new Error(`fascia ${banda}: puzzle non validi: ${JSON.stringify(errori.slice(0, 3))}`);
  scrivi(nomeFile(banda), { formatVersion: FORMAT_VERSION, puzzles: lista });
  fasce.push({ rating: banda, file: nomeFile(banda), count: lista.length });
  tutti.push(...lista);
  console.log(`  fascia ${banda}: ${lista.length} puzzle, ${dimensioni[nomeFile(banda)]} byte (${secondi()})`);
}
for (const f of readdirSync(CARTELLA)) if (/^g-\d+\.json\.gz$/.test(f) && !scritti.has(f)) rmSync(join(CARTELLA, f));

registraFonte(fonte);
const general: IndiceGenerale = { src: ID_FONTE_GENERALE, count: tutti.length, bands: fasce, themes: contaTemi(tutti) };
const indice = { ...(gz('public/data/puzzles/index.json.gz') as Record<string, unknown>), general };
const errori = validatePuzzleIndex(indice, { sources: tutteLeFonti });
if (errori.length > 0) throw new Error(`Indice non valido: ${JSON.stringify(errori.slice(0, 3))}`);
scrivi('index', indice);

const conta = (f: (p: Puzzle) => string[]): Record<string, number> => {
  const o: Record<string, number> = {};
  for (const p of tutti) for (const k of f(p)) o[k] = (o[k] ?? 0) + 1;
  return Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
};
const byteRaccolta = fasce.reduce((a, f) => a + dimensioni[f.file]!, 0);
const riepilogo = scriviRiepilogo({ passo: 'puzzle-generale', fonti: [ID_FONTE_GENERALE], dati: {
  righeLette: meta.righeLette, passanoFiltro: meta.passanoFiltro, inFascia: meta.inFascia, candidati: meta.candidati,
  etag: meta.etag, lastModified: meta.lastModified, byteArchivio: meta.byteArchivio,
  puzzle: tutti.length, scartiAllaScelta: scarti, motiviScartoSpiegazione: motiviScarto,
  perFascia: Object.fromEntries(fasce.map((f) => [String(f.rating), f.count])), perTema: general.themes,
  perFaseEColore: conta((p) => [cella(p)]), conFamiglia: tutti.filter((p) => p.families.length > 0).length,
  byteRaccolta, byteFile: dimensioni, obiettivoByte: GENERALE.byteTotali,
} });
console.log(`puzzle generali: ${tutti.length} in ${fasce.length} file, ${byteRaccolta} byte${byteRaccolta > GENERALE.byteTotali ? ' (oltre l\'obiettivo)' : ''}; scartati ${scarti.spiegazione} per spiegazione, ${scarti.mossaIllegale} per mossa; riepilogo ${riepilogo}; ${secondi()}`);
