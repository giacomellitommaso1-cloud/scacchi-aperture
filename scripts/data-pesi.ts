// data:pesi (V2-019): scrive `freqTutti` negli alberi unici `public/data/rep/<id>.json.gz` dalle statistiche di `pos/`.
// Va dopo i passi che scrivono `pos/` e prima di `data:bundle`. Nessuna richiesta di rete; ripetibile (stessi dati, stessi byte).
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { validateUnitedTreeFile } from '../src/core/model';
import type { FileAlberoUnito } from '../src/core/model';
import { leggiPosizioni } from './lib/dati-pubblicati';
import { conFrequenzeTutti } from './lib/pesi';
import { RE_ALBERO_UNITO } from './lib/repertori-uniti';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';

const DATI = join(RADICE, 'public', 'data');
const posizioni = leggiPosizioni(DATI);
let alberi = 0, con = 0, senza = 0;
for (const nome of readdirSync(join(DATI, 'rep')).filter((n) => RE_ALBERO_UNITO.test(n) && n !== 'index.json.gz').sort()) {
  const percorso = join(DATI, 'rep', nome);
  const file = JSON.parse(gunzipSync(readFileSync(percorso)).toString('utf8')) as FileAlberoUnito;
  const nuovo: FileAlberoUnito = { ...file, tree: conFrequenzeTutti(file.tree, posizioni) };
  const errori = validateUnitedTreeFile(nuovo);
  if (errori.length > 0) throw new Error(`rep/${nome} non valido: ${errori.slice(0, 3).map((e) => `${e.path}: ${e.reason}`).join('; ')}`);
  for (const m of nuovo.tree.nodes.flatMap((n) => [...(n.opp ?? []), ...(n.excluded ?? [])])) m.freqTutti === undefined ? senza++ : con++;
  const testo = jsonStabile(nuovo);
  scriviSicuro(percorso, gzipSync(Buffer.from(testo), { level: 9 }), { controllo: testo });
  alberi++;
}
console.log(`pesi: ${alberi} alberi, ${con} mosse dell'avversario con la frequenza su tutte le partite, ${senza} senza dati`);
