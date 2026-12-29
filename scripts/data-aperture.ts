// data:aperture (SPEC 4.2): indice delle aperture da lichess-org/chess-openings a un commit fissato.
// Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/data-aperture.ts [--solo-cache]
// Produce: public/data/openings.json.gz, .cache/aperture/posizioni.json, reports/data/aperture.json, fonte "chess-openings".
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { FORMAT_VERSION } from '../src/core/model';
import type { Opening, OpeningsFile } from '../src/core/model';
import { validateOpeningsFile, registryFrom } from '../src/core/model';
import { ClientHttp } from './lib/http';
import { leggiOpzioni } from './lib/opzioni';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';
import { dataDellaVersione } from './lib/bundle';
import { POPOLARITA_SU, aggiungiPopolarita } from './lib/popolarita';
import type { AperturaPopolare } from './lib/popolarita';
import { applicaNomiItaliani, controllaIdUnici, leggiTsv, trasformaRiga } from './lib/aperture';
import { GLOSSARIO_FILE, analizzaGlossario } from './lib/validate/glossario';

/** Commit fissato di lichess-org/chess-openings (ramo master, ricavato con `git ls-remote` il 2026-12-18). Per cambiarlo serve una nuova versione dei dati. */
export const COMMIT = '48a8c0e733facfdc9a3723fe882e51ec28014074';
export const ID_FONTE = 'chess-openings';
const FILE_TSV = ['a', 'b', 'c', 'd', 'e'] as const;
const urlTsv = (l: string): string => `https://raw.githubusercontent.com/lichess-org/chess-openings/${COMMIT}/${l}.tsv`;
const USCITA = join(RADICE, 'public', 'data', 'openings.json.gz');
const FILE_POSIZIONI = join(RADICE, '.cache', 'aperture', 'posizioni.json');

const opz = leggiOpzioni();
const client = new ClientHttp({ soloCache: opz.soloCache, log: (m) => console.log(`  [avviso] ${m}`) });
const inizio = Date.now();

const aperture: Opening[] = [];
const POSIZIONE_INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const posizioni = new Set<string>([POSIZIONE_INIZIALE]);
const righeArchivio: Record<string, number> = {};
const sha256Tsv: Record<string, string> = {};
let scaricataIl = '';
for (const l of FILE_TSV) {
  const r = await client.get(urlTsv(l));
  if (r.stato !== 200) throw new Error(`${urlTsv(l)}: stato ${r.stato}`);
  if (scaricataIl === '' || r.scaricataIl < scaricataIl) scaricataIl = r.scaricataIl;
  sha256Tsv[`${l}.tsv`] = createHash('sha256').update(r.corpo).digest('hex');
  const righe = leggiTsv(`${l}.tsv`, r.corpo);
  righeArchivio[`${l}.tsv`] = righe.length;
  for (const riga of righe) {
    const g = trasformaRiga(riga); // errore = si ferma
    aperture.push({ ...g.opening, src: ID_FONTE });
    for (const k of g.chiavi) posizioni.add(k);
  }
}
const totaleArchivio = Object.values(righeArchivio).reduce((a, b) => a + b, 0);
if (aperture.length !== totaleArchivio) throw new Error(`Righe prodotte ${aperture.length} diverse da quelle dell'archivio ${totaleArchivio}`);
controllaIdUnici(aperture);
const glossario = analizzaGlossario(readFileSync(join(RADICE, GLOSSARIO_FILE), 'utf8'));
if (glossario.errori.length > 0) throw new Error(`Glossario non valido: ${JSON.stringify(glossario.errori.slice(0, 5))}`);
const tradotte = applicaNomiItaliani(aperture, glossario.voci);
aperture.splice(0, aperture.length, ...tradotte.aperture);

const fonte = registraFonte({
  id: ID_FONTE, kind: 'chess-openings', url: 'https://github.com/lichess-org/chess-openings', retrievedAt: dataDellaVersione(ID_FONTE, COMMIT, scaricataIl),
  version: COMMIT, license: 'CC0-1.0',
  params: { files: FILE_TSV.map((l) => `${l}.tsv`), righe: totaleArchivio, commit: COMMIT },
});
// Popolarità per fascia (V1-025): dai checkpoint delle frequenze, se ci sono tutti.
const popolare = aggiungiPopolarita(aperture);
let registro = fonte;
if (popolare) {
  aperture.splice(0, aperture.length, ...popolare.aperture);
  for (const f of popolare.fonti) registro = registraFonte(f);
}
const popularity = popolare ? { src: popolare.fonti.map((f) => f.id), per: POPOLARITA_SU } : undefined;
const file: OpeningsFile = { formatVersion: FORMAT_VERSION, ...(popularity ? { popularity } : {}), openings: aperture };
// `popTot` non è ancora nel modello di `core`: lo controllano V1 e V4 di `validate`.
const errori = validateOpeningsFile({ ...file, openings: aperture.map(({ popTot: _tot, ...a }: AperturaPopolare) => a) }, { sources: registryFrom(registro.sources) });
if (errori.length > 0) throw new Error(`Aperture non valide: ${JSON.stringify(errori.slice(0, 5))}`);

const testoJson = JSON.stringify(file);
const gz = gzipSync(Buffer.from(testoJson), { level: 9 });
scriviSicuro(USCITA, gz, { controllo: testoJson });
const elencoPosizioni = [...posizioni].sort();
scriviSicuro(FILE_POSIZIONI, jsonStabile({ formatVersion: FORMAT_VERSION, src: ID_FONTE, commit: COMMIT, keys: elencoPosizioni }));

const sha256 = createHash('sha256').update(gz).digest('hex');
const nomi = new Set(aperture.map((o) => o.name));
const famiglie = new Set(aperture.map((o) => o.family));
const semimosse = aperture.map((o) => o.uci.length);
scriviRiepilogo({
  passo: 'aperture',
  fonti: [ID_FONTE],
  dati: {
    commit: COMMIT, righeArchivio, sha256Tsv, versioneNode: process.version, righe: totaleArchivio, aperture: aperture.length, scarti: 0,
    nomiDistinti: nomi.size, conNomeItaliano: tradotte.conNome, vociGlossario: glossario.voci.length, famiglie: famiglie.size, posizioniDistinte: elencoPosizioni.length,
    semimosseMax: Math.max(...semimosse), semimosseMedia: Math.round((semimosse.reduce((a, b) => a + b, 0) / semimosse.length) * 100) / 100,
    file: 'public/data/openings.json.gz', byte: gz.length, sha256,
    posizioni: '.cache/aperture/posizioni.json (chiavi EPD della posizione iniziale e di quella dopo ogni mossa; gruppo C1 di data:grafo)',
  },
});
console.log(`aperture: ${aperture.length} righe, ${nomi.size} nomi, ${famiglie.size} famiglie, ${elencoPosizioni.length} posizioni; ${gz.length} byte; sha256 ${sha256}; ${((Date.now() - inizio) / 1000).toFixed(1)} s`);
