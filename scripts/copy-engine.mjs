// V1-028: copia il motore Stockfish "lite single-thread" dal pacchetto npm `stockfish` in public/engine/.
// Gira da solo prima di `build` e `dev` (script `prebuild` e `predev`). La cartella è generata e non è nel
// repository (.gitignore). Rifà la copia solo se il file manca o ha dimensione diversa.
// Il motore completo (V1-063, SPEC 3.10.5) si prepara in public/engine/full/: lo script JS, il wasm diviso
// in pezzi compressi con gzip (wasm-0.gz, wasm-1.gz, ...) e manifest.json con gli SHA-256. L'app scarica i pezzi
// a richiesta; il wasm intero NON sta nella cartella pubblica. La preparazione è ripetibile (stessi byte ogni volta)
// e si salta se i file sono già aggiornati.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';
import { ENGINE_FULL_PIECE_BYTES } from './build-config.mjs';

export const FILE_LITE = ['stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm'];
// Licenza GPL del pacchetto: sta accanto al binario (primo nome trovato nella radice del pacchetto).
const FILE_LICENZA = ['Copying.txt', 'COPYING', 'COPYING.txt', 'LICENSE', 'LICENSE.txt', 'LICENSE.md'];

const radice = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export function copiaMotore(origine = join(radice, 'node_modules', 'stockfish', 'bin'), destinazione = join(radice, 'public', 'engine')) {
  mkdirSync(destinazione, { recursive: true });
  const copiati = [];
  for (const nome of FILE_LITE) {
    const da = join(origine, nome);
    const a = join(destinazione, nome);
    if (!existsSync(da)) throw new Error(`Motore non trovato: ${da} (esegui npm install)`);
    if (existsSync(a) && readFileSync(a).equals(readFileSync(da))) continue;
    copyFileSync(da, a);
    copiati.push(nome);
  }
  const radicePacchetto = dirname(origine);
  const licenza = FILE_LICENZA.find((n) => existsSync(join(radicePacchetto, n)));
  if (!licenza) throw new Error(`Licenza di stockfish non trovata in ${radicePacchetto}`);
  const da = join(radicePacchetto, licenza);
  const a = join(destinazione, licenza);
  if (!(existsSync(a) && readFileSync(a).equals(readFileSync(da)))) {
    copyFileSync(da, a);
    copiati.push(licenza);
  }
  return copiati;
}

export const FILE_COMPLETO = { script: 'stockfish-19-single.js', wasm: 'stockfish-19-single.wasm' };
const sha256 = (b) => createHash('sha256').update(b).digest('hex');

/** gzip livello 9, senza data e con il byte del sistema fisso: gli stessi byte su ogni computer. */
export function gzipRipetibile(dati) {
  const g = gzipSync(dati, { level: 9 });
  g.writeUInt32LE(0, 4); // MTIME
  g[9] = 3; // OS = Unix
  return g;
}

/**
 * Prepara il motore completo in `destinazione/full/`. Restituisce `{ rifatto, manifest }`.
 * `byPezzo` è la dimensione (in byte) dei pezzi non compressi.
 */
export function preparaMotoreCompleto(origine = join(radice, 'node_modules', 'stockfish', 'bin'), destinazione = join(radice, 'public', 'engine'), byPezzo = ENGINE_FULL_PIECE_BYTES) {
  const cartella = join(destinazione, 'full');
  const daScript = join(origine, FILE_COMPLETO.script);
  const daWasm = join(origine, FILE_COMPLETO.wasm);
  for (const f of [daScript, daWasm]) if (!existsSync(f)) throw new Error(`Motore completo non trovato: ${f} (esegui npm install)`);
  mkdirSync(cartella, { recursive: true });
  const pacchetto = JSON.parse(readFileSync(join(dirname(origine), 'package.json'), 'utf8'));
  const script = readFileSync(daScript);
  const aScript = join(cartella, FILE_COMPLETO.script);
  const manifestPath = join(cartella, 'manifest.json');
  const dimWasm = statSync(daWasm).size;

  // Aggiornato? stessa versione, stessa dimensione dei pezzi, stesso script e tutti i pezzi presenti, giusti per dimensione e contenuto.
  if (existsSync(manifestPath) && existsSync(aScript)) {
    try {
      const m = JSON.parse(readFileSync(manifestPath, 'utf8'));
      const ok =
        m.version === pacchetto.version && m.pieceBytes === byPezzo && m.wasm.bytes === dimWasm && m.script.sha256 === sha256(script) &&
        readFileSync(aScript).equals(script) &&
        // Ogni pezzo: dimensione e contenuto (il gzip si apre e lo SHA-256 dei byte originali deve tornare quello del manifest).
        m.pieces.every((p) => existsSync(join(cartella, p.file)) && statSync(join(cartella, p.file)).size === p.bytes && sha256(gunzipSync(readFileSync(join(cartella, p.file)))) === p.sha256);
      // Il controllo di contenuto del wasm costa una lettura da 99 MB: si fa solo se tutto il resto torna.
      if (ok && m.wasm.sha256 === sha256(readFileSync(daWasm)) && readdirSync(cartella).filter((n) => /^wasm-\d+\.gz$/.test(n)).length === m.pieces.length) {
        return { rifatto: false, manifest: m };
      }
    } catch {
      /* manifest rovinato: si rifà */
    }
  }

  for (const n of readdirSync(cartella)) if (/^wasm-\d+\.gz$/.test(n) || n === 'manifest.json') rmSync(join(cartella, n));
  writeFileSync(aScript, script);
  const wasm = readFileSync(daWasm);
  const pieces = [];
  for (let i = 0, da = 0; da < wasm.length; i++, da += byPezzo) {
    const parte = wasm.subarray(da, Math.min(da + byPezzo, wasm.length));
    const gz = gzipRipetibile(parte);
    const file = `wasm-${i}.gz`;
    writeFileSync(join(cartella, file), gz);
    pieces.push({ file, bytes: gz.length, rawBytes: parte.length, sha256: sha256(parte) });
  }
  const manifest = {
    engine: 'stockfish',
    version: pacchetto.version,
    pieceBytes: byPezzo,
    script: { file: FILE_COMPLETO.script, bytes: script.length, sha256: sha256(script) },
    wasm: { file: FILE_COMPLETO.wasm, bytes: wasm.length, sha256: sha256(wasm) },
    pieces,
    totalDownloadBytes: pieces.reduce((t, p) => t + p.bytes, 0) + script.length,
  };
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  return { rifatto: true, manifest };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const c = copiaMotore();
  console.log(c.length ? `Motore copiato in public/engine/: ${c.join(', ')}` : 'Motore già aggiornato in public/engine/');
  const { rifatto, manifest } = preparaMotoreCompleto();
  console.log(rifatto ? `Motore completo preparato in public/engine/full/: ${manifest.pieces.length} pezzi, ${manifest.totalDownloadBytes} byte da scaricare` : 'Motore completo già aggiornato in public/engine/full/');
}
