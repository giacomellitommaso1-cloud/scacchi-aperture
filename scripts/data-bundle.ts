// data:bundle (SPEC 4.2): corso approvato, registro delle fonti e manifest di public/data/.
// Uso: npx tsx scripts/data-bundle.ts
// Legge: i file in public/data/ (prodotti dagli altri passi), data/manual/ e il registro di lavoro .cache/fonti/sources.json;
// per le fonti che lì mancano (clone senza .cache) vale il registro già pubblicato in public/data/sources.json.
// Produce: public/data/corso.json.gz (solo lezioni approvate), sources.json (solo fonti citate) e manifest.json. Ripetibile.
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { FORMAT_VERSION, registryFrom, validateCourseFile } from '../src/core/model';
import { FILE_FONTI, registraFonte } from './lib/fonti';
import { citazioni, citazioniCartella, citazioniImplicite, controllaTestoPubblico, costruisciManifest, descriviFile, elencaFile, fontiDelTeam, fontiPubblicate, leggiContenuto, leggiFontiNote, lezioniPubblicate, scriviSeq, sha256 } from './lib/bundle';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';

const CARTELLA = join(RADICE, 'public', 'data');
const MANUALI = join(RADICE, 'data', 'manual');
const versioneChessjs = (JSON.parse(readFileSync(join(RADICE, 'node_modules', 'chess.js', 'package.json'), 'utf8')) as { version: string }).version;

// I file di data/manual/ (corso compreso, anche le bozze) citano le loro fonti.
const citate = citazioniCartella(MANUALI, (f) => console.log(`  [avviso] data/manual/${f}: non è un file JSON, le sue fonti non si leggono`));

// Corso: nel bundle solo le lezioni approvate. Senza lezioni approvate non si pubblica nessun file.
const fileCorso = join(CARTELLA, 'corso.json.gz');
const lezioni = lezioniPubblicate(join(MANUALI, 'corso'));
if (lezioni.length === 0) rmSync(fileCorso, { force: true });
else {
  const corso = { formatVersion: FORMAT_VERSION, lessons: lezioni };
  const delTeam = fontiDelTeam(citate, versioneChessjs);
  const registro = [...leggiFontiNote().sources.filter((s) => !delTeam.some((t) => t.id === s.id)), ...delTeam];
  const errori = validateCourseFile(corso, { sources: registryFrom(registro) });
  if (errori.length > 0) throw new Error(`Corso non valido: ${errori.slice(0, 3).map((e) => `${e.path}: ${e.reason}`).join('; ')}`);
  const testo = jsonStabile(corso);
  scriviSicuro(fileCorso, gzipSync(Buffer.from(testo), { level: 9 }), { controllo: testo });
}

// `seq` delle gare entra in rep/index.json.gz: va scritto prima di descrivere i file nel manifest.
scriviSeq(CARTELLA);

const percorsi = elencaFile(CARTELLA);
if (percorsi.length === 0) throw new Error('public/data è vuota: esegui prima i passi che producono i dati');
for (const p of percorsi) {
  if (!p.endsWith('.json') && !p.endsWith('.json.gz')) throw new Error(`public/data/${p}: solo file JSON (le fonti di un altro formato non si leggono)`);
  const contenuto = leggiContenuto(CARTELLA, p);
  citazioni(contenuto, citate);
  for (const id of citazioniImplicite(p, contenuto)) citate.add(id);
}
for (const f of fontiDelTeam(citate, versioneChessjs)) registraFonte(f, FILE_FONTI);

const fonti = fontiPubblicate(leggiFontiNote(), citate);
const testoFonti = jsonStabile(fonti);
controllaTestoPubblico('sources.json', testoFonti);
scriviSicuro(join(CARTELLA, 'sources.json'), testoFonti, { rigido: true });

const manifest = costruisciManifest([...descriviFile(CARTELLA, [...percorsi, 'sources.json'])]);
const testoManifest = jsonStabile(manifest);
controllaTestoPubblico('manifest.json', testoManifest);
scriviSicuro(join(CARTELLA, 'manifest.json'), testoManifest, { rigido: true });

console.log(`bundle: ${manifest.files.length} file, ${fonti.sources.length} fonti (${fonti.sources.map((s) => s.id).join(', ')}); dataVersion ${manifest.dataVersion}`);
console.log(`sha256 sources.json ${sha256(testoFonti)}; manifest.json ${sha256(testoManifest)}`);
