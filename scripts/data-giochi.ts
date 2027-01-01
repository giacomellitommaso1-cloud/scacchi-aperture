// data:giochi (SPEC_HUB 4.1 e 5, H08-H09): le domande di «Valuta la posizione», scelte da public/data/pos, e l'edizione della
// sfida del giorno (365 giorni). Nessuna richiesta di rete: i puzzle del giorno vengono dai candidati che `data:puzzle-generale`
// ha già letto dall'archivio (.cache/puzzle).
// Scrive public/data/giochi/{valuta,giorno-a}.json.gz, data/riferimento/edizioni.json e reports/data/ (poi: data:bundle).
// Un'edizione già in edizioni.json è congelata: se il file c'è e ha la sua impronta resta com'è; se manca si ricompone e
// deve uscire identico. Con --uscita <cartella> tutti i file vanno lì: public/data, data/riferimento e reports non si toccano.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { loadLexicon } from '../src/core/explain';
import { applicaUci } from '../src/core/chess';
import { CLASSI_VALUTA, DIFFICOLTA_VALUTA, FORMAT_VERSION, registryFrom, validatePuzzlesFile } from '../src/core/model';
import type { DomandaGiorno, FileGiorno, FileValuta, OpeningsFile, Puzzle, SourceRef } from '../src/core/model';
import { BUDGET_HUB, SFIDA_GIORNO, VALUTA } from '../src/core/params';
import { controllaGradiValuta } from '../src/core/valuta';
import { leggiPosizioni } from './lib/dati-pubblicati';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import { esaminaValuta, MOTIVI_VALUTA, scegliValuta } from './lib/giochi';
import type { CandidataValuta, MotivoValuta } from './lib/giochi';
import { componiGiorni, scegliPuzzle, scegliValutaGiorno } from './lib/giorno';
import { FILE_EDIZIONI, fileDomande, fileEdizione, impronta, impronteDomande, leggiEdizioni, puzzlePubblicati } from './lib/giorno-file';
import { collega, costruisciIndice, leggiRiga } from './lib/puzzle';
import { esaminaPuzzle } from './lib/validate/v13-spiegazioni-puzzle';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';

const argv = process.argv.slice(2);
const i = argv.indexOf('--uscita');
const altrove = i >= 0 ? argv[i + 1] : undefined;
if (argv.length !== (i >= 0 ? 2 : 0) || (i >= 0 && !altrove)) throw new Error('Uso: data-giochi.ts [--uscita <cartella>]');
const uscita = altrove ? resolve(altrove) : join(RADICE, 'public', 'data', 'giochi');

const record = leggiPosizioni(join(RADICE, 'public', 'data'));
const scartate = Object.fromEntries(MOTIVI_VALUTA.map((m) => [m, 0])) as Record<MotivoValuta, number>;
const candidate: CandidataValuta[] = [];
let conValutazione = 0;
for (const r of record.values()) {
  const esito = esaminaValuta(r);
  if (esito === undefined) continue;
  conValutazione++;
  if (typeof esito === 'string') scartate[esito]++;
  else candidate.push(esito);
}
const { voci, troppoVicine } = scegliValuta(candidate);

const perClasse = (elenco: readonly { classe: string; difficolta: string }[]) => Object.fromEntries(CLASSI_VALUTA.map((c) => [c, {
  totale: elenco.filter((v) => v.classe === c).length,
  ...Object.fromEntries(DIFFICOLTA_VALUTA.map((d) => [d, elenco.filter((v) => v.classe === c && v.difficolta === d).length])),
}]));
const problemi = controllaGradiValuta(voci);
for (const c of CLASSI_VALUTA) {
  const n = voci.filter((v) => v.classe === c).length;
  if (n !== VALUTA.perClasse) problemi.push(`classe ${c}: ${n} posizioni invece di ${VALUTA.perClasse}`);
}
if (problemi.length > 0) throw new Error(`Valuta non pubblicabile: ${problemi.join('; ')}`);

const file: FileValuta = { formatVersion: FORMAT_VERSION, posizioni: voci };
const testo = jsonStabile(file);
const buf = gzipSync(Buffer.from(testo), { level: 9 });
if (buf.length > BUDGET_HUB.valutaBytes) throw new Error(`valuta.json.gz è di ${buf.length} byte, il massimo è ${BUDGET_HUB.valutaBytes}`);
mkdirSync(uscita, { recursive: true });
scriviSicuro(join(uscita, 'valuta.json.gz'), buf, { controllo: testo });
const fonti = [...new Set(voci.map((v) => v.src))];
const profondita = voci.map((v) => v.depth).sort((a, b) => a - b);
scriviRiepilogo({
  passo: 'valuta', fonti,
  dati: {
    posizioniLette: record.size, conValutazione, scartate, utilizzabili: candidate.length, utilizzabiliPerClasse: perClasse(candidate),
    saltatePerchéAUnaMossa: troppoVicine, pubblicate: voci.length, pubblicatePerClasse: perClasse(voci), byte: buf.length,
    profonditaMinima: profondita[0], profonditaMediana: profondita[Math.floor(profondita.length / 2)],
    perFonte: Object.fromEntries(fonti.sort().map((f) => [f, voci.filter((v) => v.src === f).length])),
    filtri: { ...VALUTA },
  },
}, altrove ? uscita : undefined);
console.log(`Valuta: ${voci.length} posizioni (utilizzabili ${candidate.length} su ${conValutazione} con valutazione), ${buf.length} byte in ${uscita}`);

// ---- sfida del giorno (H09) -------------------------------------------------------------------------------------------

const ID_FONTE_GIORNO = `lichess-puzzles-giorno-${SFIDA_GIORNO.edizione.toLowerCase()}`;
const nome = fileEdizione(SFIDA_GIORNO.edizione);
const edizioni = leggiEdizioni(RADICE);
const congelata = edizioni.edizioni.find((e) => e.edizione === SFIDA_GIORNO.edizione);
const destinazione = join(uscita, nome);
const leggiGz = <T>(p: string): T => JSON.parse(gunzipSync(readFileSync(p)).toString('utf8')) as T;

if (congelata && existsSync(destinazione)) {
  if (impronta(gunzipSync(readFileSync(destinazione))) !== congelata.sha256) {
    throw new Error(`${nome} non è l'edizione congelata in ${FILE_EDIZIONI}: ripristina il file dal repository.`);
  }
  console.log(`Sfida del giorno: edizione ${congelata.edizione} congelata, invariata.`);
} else {
  const cache = join(RADICE, '.cache', 'puzzle', 'generale-candidati');
  if (!existsSync(`${cache}.csv.gz`)) throw new Error('Mancano i candidati dei puzzle: prima npm run data:puzzle-generale.');
  const meta = JSON.parse(readFileSync(`${cache}.json`, 'utf8')) as { etag: string; lastModified: string; letturaIl: string; righeLette: number };
  const fonte: SourceRef = {
    id: ID_FONTE_GIORNO, kind: 'lichess-puzzles', url: 'https://database.lichess.org/lichess_db_puzzle.csv.zst', retrievedAt: meta.letturaIl,
    version: `etag ${meta.etag}; last-modified ${meta.lastModified}`, license: 'CC0-1.0',
    params: {
      etag: meta.etag, lastModified: meta.lastModified, righeLette: meta.righeLette, edizione: SFIDA_GIORNO.edizione,
      fasce: SFIDA_GIORNO.puzzleRating.map((f) => f.join('-')), maxMosseMie: SFIDA_GIORNO.maxMosseMie,
    },
  };
  const pubblicate = (JSON.parse(readFileSync(join(RADICE, 'public', 'data', 'sources.json'), 'utf8')) as { sources: SourceRef[] }).sources.filter((x) => x.id !== fonte.id);
  const registro = registryFrom([...pubblicate, fonte]);
  const lessico = loadLexicon(JSON.parse(readFileSync(join(RADICE, 'data', 'manual', 'lessico-giudizi.json'), 'utf8')), { sources: registro });
  const famiglie = costruisciIndice(leggiGz<OpeningsFile>(join(RADICE, 'public', 'data', 'openings.json.gz')).openings);

  const esclusi = puzzlePubblicati(join(RADICE, 'public', 'data', 'puzzles'));
  const candidati: Puzzle[] = [];
  for (const riga of gunzipSync(readFileSync(`${cache}.csv.gz`)).toString('utf8').split('\n').slice(1)) {
    if (riga === '') continue;
    const r = leggiRiga(riga);
    if (esclusi.has(r.id) || !SFIDA_GIORNO.puzzleRating.some(([da, a]) => r.rating >= da && r.rating <= a)) continue;
    const c = collega(r, famiglie);
    candidati.push({ id: r.id, fen: r.fen, moves: r.moves, rating: r.rating, rd: r.rd, popularity: r.popularity, plays: r.plays,
      themes: r.themes, openingTags: c.tags, families: c.famiglie, rowHash: r.rowHash, src: ID_FONTE_GIORNO });
  }
  // Mosse legali (chess.js) e una spiegazione che supera gli stessi controlli dei puzzle delle raccolte (V13).
  const accetta = (p: Puzzle): boolean => {
    try {
      let fen = p.fen;
      for (const m of p.moves) fen = applicaUci(fen, m);
    } catch {
      return false;
    }
    return esaminaPuzzle(p, lessico, registro).motivi.length === 0;
  };
  const presi = new Set<string>();
  const puzzle = SFIDA_GIORNO.puzzleRating.map((f) => scegliPuzzle(candidati, f, SFIDA_GIORNO.giorniEdizione, accetta, presi));
  const errori = validatePuzzlesFile({ formatVersion: FORMAT_VERSION, puzzles: puzzle.flat() }, { sources: registro });
  if (errori.length > 0) throw new Error(`puzzle del giorno non validi: ${JSON.stringify(errori.slice(0, 3))}`);

  const inGioco = new Set(voci.map((v) => v.key));
  const posizioni = scegliValutaGiorno(candidate, inGioco, (k) => record.get(k)!.eval!.pvs[0]!.moves.slice(0, SFIDA_GIORNO.profonditaLineaMax));
  const giorno: FileGiorno = { formatVersion: FORMAT_VERSION, edizione: SFIDA_GIORNO.edizione, dal: SFIDA_GIORNO.dal, giorni: componiGiorni(puzzle, posizioni) };
  const testoGiorno = jsonStabile(giorno);
  const sha = impronta(testoGiorno);
  if (congelata && sha !== congelata.sha256) {
    throw new Error(`L'edizione ${congelata.edizione} è congelata e non si ricompone uguale (dati cambiati): ripristina ${nome} dal repository.`);
  }
  const zip = gzipSync(Buffer.from(testoGiorno), { level: 9 });
  if (zip.length > BUDGET_HUB.giornoBytes) throw new Error(`${nome} è di ${zip.length} byte, il massimo è ${BUDGET_HUB.giornoBytes}`);
  scriviSicuro(destinazione, zip, { controllo: testoGiorno });
  if (!altrove) registraFonte(fonte);
  const riferimento = `${JSON.stringify({ formatVersion: 1, edizione: giorno.edizione, domande: impronteDomande(giorno, jsonStabile) }, null, 1)}\n`;
  scriviSicuro(altrove ? join(uscita, 'domande.json') : join(RADICE, fileDomande(giorno.edizione)), riferimento);
  if (!congelata) {
    const nuove = { formatVersion: 1, edizioni: [...edizioni.edizioni, { edizione: SFIDA_GIORNO.edizione, dal: SFIDA_GIORNO.dal, file: nome, sha256: sha }] };
    scriviSicuro(altrove ? join(uscita, 'edizioni.json') : join(RADICE, FILE_EDIZIONI), `${JSON.stringify(nuove, null, 2)}\n`);
  }
  const domande = giorno.giorni.flat();
  const dei = <T extends DomandaGiorno['tipo']>(t: T) => domande.filter((d): d is Extract<DomandaGiorno, { tipo: T }> => d.tipo === t);
  const valute = dei('valuta').map((d) => d.posizione);
  scriviRiepilogo({
    passo: 'giorno', fonti: [ID_FONTE_GIORNO, ...new Set(valute.map((v) => v.src))].sort(),
    dati: {
      edizione: giorno.edizione, dal: giorno.dal, giorni: giorno.giorni.length, puzzle: dei('puzzle').length, valuta: valute.length,
      candidatiPuzzle: candidati.length, esclusiPerchePubblicati: esclusi.size, valutaPerClasse: perClasse(valute),
      valutaAncheNelGioco: valute.filter((v) => inGioco.has(v.key)).length,
      profonditaMinima: Math.min(...valute.map((v) => v.depth)), byte: zip.length, sha256: sha,
    },
  }, altrove ? uscita : undefined);
  console.log(`Sfida del giorno: edizione ${giorno.edizione} dal ${giorno.dal}, ${giorno.giorni.length} giorni, ${zip.length} byte.`);
}
