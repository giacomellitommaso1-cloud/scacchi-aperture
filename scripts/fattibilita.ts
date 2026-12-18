// V1-010: misure di fattibilità (explorer, dimensioni archivi, quota di OpeningTags nei puzzle).
// Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/fattibilita.ts [--richieste=100]
// Le risposte restano in .cache/http (la pipeline vera le riusa). Il token non viene mai scritto né stampato.
import { Chess } from 'chess.js';
import { LEVELS, FINESTRA, SPEEDS, EXPLORER_MOVES_REQUESTED, MIN_GAMES_POSITION, RATE_LIMIT_WAIT_MS } from '../src/core/params';
import { ClientHttp, HOST_CONSENTITI } from './lib/http';
import { righeZstd, nuovoStato } from './lib/zstd';
import type { SourceRef } from '../src/core/model';
import { scriviRiepilogo, registraFonte } from './lib/fonti';

const N = Number(process.argv.find((a) => a.startsWith('--richieste='))?.split('=')[1] ?? 100);
const BASE = 'https://explorer.lichess.ovh/lichess';
const URL_PUZZLE = 'https://database.lichess.org/lichess_db_puzzle.csv.zst';
const URL_EVAL = 'https://database.lichess.org/lichess_db_eval.jsonl.zst';
const URL_APERTURE = (l: string): string => `https://raw.githubusercontent.com/lichess-org/chess-openings/master/${l}.tsv`;
const MAX_BYTE_PUZZLE = 30_000_000;

interface MossaExplorer { uci: string; san: string; white: number; draws: number; black: number }
interface RispostaExplorer { white: number; draws: number; black: number; moves: MossaExplorer[] }

const log429: string[] = [];
const altriAvvisi: string[] = [];
/** Attese dei ritentativi realmente fatte (ms misurati, non stimati): le pause normali tra richieste (1 s) non contano. */
const attese = { conteggio: 0, ms: 0 };
const client = new ClientHttp({
  log: (m) => {
    (m.includes('risposta 429') ? log429 : altriAvvisi).push(m);
    console.log(`  [avviso] ${m}`);
  },
  attendi: async (ms) => {
    const t = Date.now();
    await new Promise<void>((ok) => setTimeout(ok, ms));
    if (ms >= RATE_LIMIT_WAIT_MS) {
      attese.conteggio++;
      attese.ms += Date.now() - t;
    }
  },
});

const epd = (fen: string): string => fen.split(' ').slice(0, 4).join(' ');
const totale = (x: { white: number; draws: number; black: number }): number => x.white + x.draws + x.black;

function urlExplorer(fen: string): string {
  const p = new URLSearchParams({
    variant: 'standard', fen, speeds: SPEEDS.join(','), ratings: LEVELS[2].ratings.join(','),
    since: FINESTRA.since, until: FINESTRA.until, moves: String(EXPLORER_MOVES_REQUESTED), topGames: '0', recentGames: '0',
  });
  return `${BASE}?${p.toString()}`;
}

/** Gioca una mossa UCI con chess.js; per l'arrocco accetta anche la forma "re sulla torre". */
function gioca(fen: string, uci: string): string | null {
  const c = new Chess(fen);
  const from = uci.slice(0, 2), to = uci.slice(2, 4), promotion = uci.length > 4 ? uci[4] : undefined;
  try {
    c.move({ from, to, promotion });
    return c.fen();
  } catch {
    const arrocco: Record<string, string> = { e1h1: 'g1', e1a1: 'c1', e8h8: 'g8', e8a8: 'c8' };
    const alt = arrocco[uci];
    if (alt) {
      try { c.move({ from, to: alt }); return c.fen(); } catch { /* sotto */ }
    }
    return null;
  }
}

async function misuraExplorer(): Promise<Record<string, unknown>> {
  const start = new Chess().fen();
  const coda: string[] = [start];
  const viste = new Set<string>([epd(start)]);
  let rete = 0, daCache = 0, errori = 0, posizioniConDati = 0, mosseIllegali = 0, mosseGiocate = 0, nodiPotati = 0;
  const tempiMs: number[] = [];
  const t0 = Date.now();
  while (coda.length > 0 && rete < N) {
    const fen = coda.shift()!;
    const url = urlExplorer(fen);
    const reteAvanti = client.statistiche.rete;
    const t = Date.now();
    let r: RispostaExplorer | null;
    try {
      r = await client.getJson<RispostaExplorer>(url);
    } catch (e) {
      errori++;
      console.log(`  errore: ${(e as Error).message.slice(0, 200)}`);
      if ((e as Error).name === 'ErroreTokenRifiutato') throw e;
      continue;
    }
    if (client.statistiche.rete > reteAvanti) { rete++; tempiMs.push(Date.now() - t); } else daCache++;
    if (!r || !Array.isArray(r.moves)) continue;
    posizioniConDati++;
    for (const m of r.moves) {
      if (totale(m) < MIN_GAMES_POSITION) { nodiPotati++; continue; }
      mosseGiocate++;
      const nuovo = gioca(fen, m.uci);
      if (!nuovo) { mosseIllegali++; continue; }
      const k = epd(nuovo);
      if (viste.has(k)) continue;
      viste.add(k);
      coda.push(nuovo);
    }
    if (rete > 0 && rete % 10 === 0 && tempiMs.length === rete) console.log(`  ${rete}/${N} richieste, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  }
  const secondi = (Date.now() - t0) / 1000;
  const ordinati = [...tempiMs].sort((a, b) => a - b);
  const q = (p: number): number => ordinati[Math.min(ordinati.length - 1, Math.floor(p * ordinati.length))] ?? 0;
  // Velocità senza le attese: si sommano le attese dei ritentativi realmente fatte (misurate in `attendi`).
  const n429 = log429.length;
  const secondiAttesa = attese.ms / 1000;
  return {
    richiesteInRete: rete, richiesteDaCache: daCache, errori, risposte429: n429, altriAvvisi: altriAvvisi.length,
    attesePerRitentativi: attese.conteggio, secondiDiAttesaMisurati: Math.round(secondiAttesa * 10) / 10,
    richiesteAlSecondoSenzaAttese: Math.round((rete / Math.max(1, secondi - secondiAttesa)) * 1000) / 1000,
    secondiTotali: Math.round(secondi * 10) / 10, richiesteAlSecondo: Math.round((rete / secondi) * 1000) / 1000,
    tempoMedioRichiestaMs: Math.round(tempiMs.reduce((a, b) => a + b, 0) / Math.max(1, tempiMs.length)),
    tempoMedianoMs: q(0.5), tempoP95Ms: q(0.95), tempoMassimoMs: ordinati.at(-1) ?? 0,
    posizioniConDati, posizioniDistinteViste: viste.size, codaResidua: coda.length,
    mosseSeguite: mosseGiocate, mosseIllegaliOScartateDaChessJs: mosseIllegali, mosseSottoSoglia: nodiPotati,
  };
}

async function testa(url: string): Promise<Record<string, unknown>> {
  const u = new URL(url);
  if (u.protocol !== 'https:' || !HOST_CONSENTITI.includes(u.host)) throw new Error(`Host non consentito: ${u.host}`);
  const res = await fetch(url, { method: 'HEAD', headers: { 'user-agent': 'dati-aperture/1.0' }, redirect: 'manual', signal: AbortSignal.timeout(30_000) });
  if (res.status !== 200) throw new Error(`HEAD ${url}: risposta ${res.status} (atteso 200)`);
  const len = Number(res.headers.get('content-length') ?? NaN);
  return {
    url, stato: res.status, byte: Number.isFinite(len) ? len : null,
    gigabyte: Number.isFinite(len) ? Math.round((len / 1e9) * 100) / 100 : null,
    lastModified: res.headers.get('last-modified'), etag: res.headers.get('etag'),
  };
}

const normalizza = (s: string): string => s.replace(/['’]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '').toLowerCase();

interface InfoAperture { nomi: Set<string>; righe: number; scaricataIl: string; etag: string[] }
async function nomiAperture(): Promise<InfoAperture> {
  const nomi = new Set<string>();
  let righe = 0;
  let scaricataIl = '';
  const etag: string[] = [];
  for (const l of ['a', 'b', 'c', 'd', 'e']) {
    const r = await client.get(URL_APERTURE(l));
    if (r.scaricataIl > scaricataIl) scaricataIl = r.scaricataIl;
    etag.push(r.intestazioni['etag'] ?? '');
    const linee = r.corpo.split('\n').filter((x) => x.trim() !== '');
    for (const riga of linee.slice(1)) {
      const nome = riga.split('\t')[1];
      if (!nome) continue;
      righe++;
      nomi.add(normalizza(nome));
    }
  }
  return { nomi, righe, scaricataIl, etag };
}

async function misuraPuzzle(ap: InfoAperture): Promise<Record<string, unknown>> {
  const { nomi, righe: righeAperture } = ap;
  const stato = nuovoStato();
  let puzzle = 0, conTag = 0, conTagRiconosciuto = 0, tuttiRiconosciuti = 0, tagTotali = 0, tagRiconosciuti = 0;
  const distinti = new Map<string, boolean>();
  let intestazione = '';
  let idxTag = -1;
  const t0 = Date.now();
  await client.flusso(URL_PUZZLE, async (corpo) => {
    for await (const riga of righeZstd(corpo as unknown as AsyncIterable<Uint8Array>, stato, { maxByteLetti: MAX_BYTE_PUZZLE })) {
      if (intestazione === '') {
        intestazione = riga;
        idxTag = riga.split(',').indexOf('OpeningTags');
        if (idxTag < 0) throw new Error('Colonna OpeningTags non trovata');
        continue;
      }
      const campi = riga.split(',');
      puzzle++;
      const tags = (campi[idxTag] ?? '').split(' ').filter((t) => t !== '');
      if (tags.length === 0) continue;
      conTag++;
      let ric = 0;
      for (const t of tags) {
        const ok = nomi.has(normalizza(t));
        tagTotali++;
        if (ok) { ric++; tagRiconosciuti++; }
        distinti.set(t, ok);
      }
      if (ric > 0) conTagRiconosciuto++;
      if (ric === tags.length) tuttiRiconosciuti++;
    }
    return null;
  });
  const dist = [...distinti.values()];
  const pct = (a: number, b: number): number => (b === 0 ? 0 : Math.round((a / b) * 10000) / 100);
  return {
    url: URL_PUZZLE, intestazione, byteCompressiLetti: stato.byteLetti, byteDecompressiLetti: stato.byteDecompressi,
    motivoFine: stato.fine, secondi: Math.round((Date.now() - t0) / 100) / 10,
    nomiApertureArchivio: nomi.size, righeApertureArchivio: righeAperture,
    puzzleCampione: puzzle, puzzleConOpeningTags: conTag, quotaPuzzleConTagPercento: pct(conTag, puzzle),
    puzzleConAlmenoUnTagRiconosciuto: conTagRiconosciuto, quotaSuiPuzzleConTagPercento: pct(conTagRiconosciuto, conTag),
    puzzleConTuttiITagRiconosciuti: tuttiRiconosciuti, quotaTuttiRiconosciutiPercento: pct(tuttiRiconosciuti, conTag),
    tagTotali, tagRiconosciuti, quotaTagRiconosciutiPercento: pct(tagRiconosciuti, tagTotali),
    tagDistinti: dist.length, tagDistintiRiconosciuti: dist.filter(Boolean).length,
    nota: 'Campione = inizio dell\'archivio (non casuale: l\'ordine del file non è garantito neutro). Normalizzazione: apostrofi tolti, caratteri non alfanumerici in "_" (ripetuti uniti), minuscole.',
  };
}

const arrotonda = (x: number, d = 1): number => Math.round(x * 10 ** d) / 10 ** d;

/** Avvertenza generata solo dai contatori misurati (niente testo scritto a mano sui numeri). */
function avvertenza(e: Record<string, unknown>): string {
  const rete = e['richiesteInRete'] as number, n429 = e['risposte429'] as number;
  const cache = e['richiesteDaCache'] as number;
  const con = e['richiesteAlSecondo'] as number, senza = e['richiesteAlSecondoSenzaAttese'] as number;
  const sec = e['secondiDiAttesaMisurati'] as number;
  const base = `Misura su ${rete} richieste in rete (altre ${cache} servite dalla cache, non contate): ${n429} risposte 429, ${sec} s di attesa misurati; ${con} richieste/s con le attese, ${senza} senza.`;
  if (n429 === 0) return `${base} Nessun 429 nel campione: la stima non ne include e il limite reale può scattare con più richieste consecutive.`;
  return `${base} Una risposta 429 ogni ${arrotonda(rete / n429)} richieste in rete (campione di ${n429} eventi: frequenza reale non verificata). La stima "con attese" le include, quella "senza attese" no.`;
}

async function main(): Promise<void> {
  const adesso = new Date().toISOString();
  console.log(`Explorer: ${N} richieste nuove in rete, livello 2, ratings=${LEVELS[2].ratings.join(',')}, ${SPEEDS.join('+')}, ${FINESTRA.since}..${FINESTRA.until}`);
  const explorer = await misuraExplorer();
  console.log(JSON.stringify(explorer));
  console.log('Archivi (HEAD)...');
  const archivi = { puzzle: await testa(URL_PUZZLE), valutazioni: await testa(URL_EVAL) };
  console.log(JSON.stringify(archivi));
  console.log('Aperture e puzzle: lettura dell\'inizio in streaming...');
  const ap = await nomiAperture();
  const inizioPuzzle = new Date().toISOString();
  const puzzle = await misuraPuzzle(ap);
  console.log(JSON.stringify(puzzle));

  const rate = explorer['richiesteAlSecondo'] as number;
  const stima = (richieste: number, r: number = rate): number => arrotonda(richieste / r / 3600);
  const rateSenza = explorer['richiesteAlSecondoSenzaAttese'] as number;
  const oreExplorer = { richieste60k: stima(60_000), richieste100k: stima(100_000), senzaAttese: { richieste60k: stima(60_000, rateSenza), richieste100k: stima(100_000, rateSenza) } };
  const oreAltre = { min: 4, max: 22, nota: 'Fasi non-explorer della SPEC 4.6 non misurate qui: totale SPEC 21-50 h meno explorer 17-28 h.' };
  const totale = { min: arrotonda(oreExplorer.richieste60k + oreAltre.min), max: arrotonda(oreExplorer.richieste100k + oreAltre.max) };
  const totaleSenza = { min: arrotonda(oreExplorer.senzaAttese.richieste60k + oreAltre.min), max: arrotonda(oreExplorer.senzaAttese.richieste100k + oreAltre.max) };

  const fonti: SourceRef[] = [
    { id: 'fattibilita-explorer', kind: 'lichess-explorer', url: BASE, retrievedAt: adesso, version: 'misura V1-010', license: 'non dichiarata (solo conteggi)',
      params: { livello: 2, ratings: LEVELS[2].ratings.join(','), speeds: SPEEDS.join(','), since: FINESTRA.since, until: FINESTRA.until, moves: EXPLORER_MOVES_REQUESTED, richieste: N } },
    { id: 'fattibilita-puzzle', kind: 'lichess-puzzles', url: URL_PUZZLE, retrievedAt: inizioPuzzle, version: String(archivi.puzzle['lastModified'] ?? archivi.puzzle['etag'] ?? 'sconosciuta'), license: 'CC0-1.0',
      params: { byteTotali: (archivi.puzzle['byte'] as number | null) ?? 0, byteCompressiLetti: puzzle['byteCompressiLetti'] as number, puzzleCampione: puzzle['puzzleCampione'] as number } },
    { id: 'fattibilita-valutazioni', kind: 'lichess-eval-archive', url: URL_EVAL, retrievedAt: adesso, version: String(archivi.valutazioni['lastModified'] ?? archivi.valutazioni['etag'] ?? 'sconosciuta'), license: 'CC0-1.0',
      params: { byteTotali: (archivi.valutazioni['byte'] as number | null) ?? 0, soloIntestazioni: 'HEAD' } },
    { id: 'fattibilita-chess-openings', kind: 'chess-openings', url: 'https://github.com/lichess-org/chess-openings', retrievedAt: ap.scaricataIl, version: `ramo master; etag ${ap.etag.join(' ')}`, license: 'CC0-1.0',
      params: { files: ['a.tsv', 'b.tsv', 'c.tsv', 'd.tsv', 'e.tsv'], righe: ap.righe, urlBase: URL_APERTURE('<a-e>') } },
  ];
  for (const f of fonti) registraFonte(f);

  const riepilogo = {
    explorer, archivi, puzzle,
    stime: {
      oreExplorer, oreAltreFasi: oreAltre, orePipelineCompleta: totale, orePipelineSenzaAttese: totaleSenza, tettoOreSpec5: 50,
      dentroIlTetto: totale.max <= 50,
      avvertenza: avvertenza(explorer),
    },
    fontiUsate: fonti.map((f) => ({ id: f.id, tipo: f.kind, url: f.url, data: f.retrievedAt, versione: f.version })),
    parametri: { livello: 2, ratings: [...LEVELS[2].ratings], speeds: [...SPEEDS], finestra: FINESTRA, moves: EXPLORER_MOVES_REQUESTED, richiesteCampione: N },
  };
  const file = scriviRiepilogo({ passo: 'fattibilita', fonti: fonti.map((f) => f.id), dati: riepilogo });
  console.log(`Scritto ${file}`);
  console.log(`Richieste servite dalla cache: ${explorer['richiesteDaCache']}; in rete: ${explorer['richiesteInRete']}`);
  console.log(`Tempo explorer stimato: ${oreExplorer.richieste60k}-${oreExplorer.richieste100k} h; pipeline: ${totale.min}-${totale.max} h (tetto 50)`);
}
main().catch((e: unknown) => { console.error(`ERRORE: ${(e as Error).message}`); process.exit(1); });
