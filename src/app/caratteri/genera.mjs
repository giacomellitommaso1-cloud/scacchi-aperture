// Ricrea i tre caratteri ridotti dell'app (DESIGN_V3 2), dai pacchetti npm @fontsource (OFL-1.1).
// Uso: node src/app/caratteri/genera.mjs  (i file .woff2 prodotti si committano)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
const testo = `${ascii}ÀÈÉÌÒÙàèéìíòóùú’‘“”«»–—…·×°−′`;
const cifre = '0123456789 .,:;/+-−–×%°′()?!…·#abcdefgh';
const radice = fileURLToPath(new URL('../../../node_modules/@fontsource/', import.meta.url));

for (const [fuori, pacchetto, file, caratteri] of [
  ['titoli-700', 'tinos', 'tinos-latin-700', testo],
  ['numeri-700', 'jetbrains-mono', 'jetbrains-mono-latin-700', testo],
  ['numeri-400', 'jetbrains-mono', 'jetbrains-mono-latin-400', cifre],
]) {
  const da = readFileSync(`${radice}${pacchetto}/files/${file}-normal.woff2`);
  // Senza istruzioni di hinting e senza legature (JetBrains Mono ne porta molte, qui inutili): meno della metà del peso.
  const ridotto = await subsetFont(da, caratteri, { targetFormat: 'woff2', noHinting: true, noLayoutClosure: true, keepFeatures: ['kern', 'tnum'] });
  writeFileSync(new URL(`./${fuori}.woff2`, import.meta.url), ridotto);
  console.log(`${fuori}.woff2: ${(ridotto.length / 1024).toFixed(1)} KB`);
}
