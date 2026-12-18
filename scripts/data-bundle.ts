// data:bundle (SPEC 4.2): manifest e registro delle fonti di public/data/.
// Uso: npx tsx scripts/data-bundle.ts
// Legge: i file in public/data/ e il registro di lavoro .cache/fonti/sources.json.
// Produce: public/data/sources.json (solo fonti citate) e public/data/manifest.json (byte e SHA-256). Ripetibile.
import { join } from 'node:path';
import { FILE_FONTI, leggiFonti, registraFonte } from './lib/fonti';
import { ID_TEAM_TEXT, citazioni, citazioniCartella, fonteTeamText, controllaTestoPubblico, costruisciManifest, descriviFile, elencaFile, fontiPubblicate, leggiContenuto, sha256 } from './lib/bundle';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';

const CARTELLA = join(RADICE, 'public', 'data');
const percorsi = elencaFile(CARTELLA);
if (percorsi.length === 0) throw new Error('public/data è vuota: esegui prima i passi che producono i dati');

const citate = new Set<string>();
for (const p of percorsi) citazioni(leggiContenuto(CARTELLA, p), citate);

// I file di data/manual/ citano le loro fonti: team-text si registra qui, con valori fissi.
for (const id of citazioniCartella(join(RADICE, 'data', 'manual'))) citate.add(id);
if (citate.has(ID_TEAM_TEXT)) registraFonte(fonteTeamText(), FILE_FONTI);

const fonti = fontiPubblicate(leggiFonti(FILE_FONTI), citate);
const testoFonti = jsonStabile(fonti);
controllaTestoPubblico('sources.json', testoFonti);
scriviSicuro(join(CARTELLA, 'sources.json'), testoFonti, { rigido: true });

const manifest = costruisciManifest([...descriviFile(CARTELLA, [...percorsi, 'sources.json'])]);
const testoManifest = jsonStabile(manifest);
controllaTestoPubblico('manifest.json', testoManifest);
scriviSicuro(join(CARTELLA, 'manifest.json'), testoManifest, { rigido: true });

console.log(`bundle: ${manifest.files.length} file, ${fonti.sources.length} fonti (${fonti.sources.map((s) => s.id).join(', ')}); dataVersion ${manifest.dataVersion}`);
console.log(`sha256 sources.json ${sha256(testoFonti)}; manifest.json ${sha256(testoManifest)}`);
