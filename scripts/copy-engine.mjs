// V1-028: copia il motore Stockfish "lite single-thread" dal pacchetto npm `stockfish` in public/engine/.
// Gira da solo prima di `build` e `dev` (script `prebuild` e `predev`). La cartella è generata e non è nel
// repository (.gitignore). Rifà la copia solo se il file manca o ha dimensione diversa.
// Il motore completo (download facoltativo, V1-063) non si copia qui.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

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

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const c = copiaMotore();
  console.log(c.length ? `Motore copiato in public/engine/: ${c.join(', ')}` : 'Motore già aggiornato in public/engine/');
}
