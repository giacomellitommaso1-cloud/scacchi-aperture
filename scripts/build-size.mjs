// Misura la dimensione della build di produzione (byte gzip) e scrive
// reports/build-size.json. Usato da `postbuild` e dal test di budget
// (scripts/build-budget.test.ts). Nessuna dipendenza esterna.
//
// Budget: docs/SPEC.md sezione 5.
// - primo caricamento <= 90 KB gzip, caratteri compresi (SPEC_HUB);
// - ogni pezzo JS caricato in una schermata <= 50 KB gzip;
// - pezzo con la scacchiera (file assets/board-*.js, vedi vite.config.ts) <= 60 KB gzip.
//
// Cosa conta nel "primo caricamento": HTML, CSS e JS raggiunti dalla pagina iniziale,
// cioè i src/href dell'HTML e gli import statici tra moduli (seguiti in catena), più i
// caratteri `.woff2` nominati da quei CSS (il browser li scarica all'apertura).
// Non conta: icone, manifest e immagini,
// e non contano i import() dinamici, che sono i pezzi caricati dalle schermate.
// Non sono pezzi di schermata: sw.js e i worker (vengono misurati ma senza budget).

import { existsSync, readFileSync, readdirSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, posix, dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { BASE, BOARD_CHUNK } from './build-config.mjs';

export const KB = 1024;
export const LIMITS = {
  firstLoadGzip: 90 * KB,
  screenJsGzip: 50 * KB,
  boardJsGzip: 60 * KB,
};

// File JS che non sono pezzi di schermata: nessun budget di schermata.
const NON_SCHERMATA = /(^|\/)sw\.js$|worker[^/]*\.js$/i;

export function gzipSize(buf) {
  return gzipSync(buf, { level: 9 }).length;
}

function listFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...listFiles(full));
    else out.push(full);
  }
  return out;
}

// Converte un URL della pagina (es. /scacchi-aperture/assets/a.js) in un
// percorso relativo a dist/ (es. assets/a.js). Ritorna null se è esterno.
function urlToDistPath(url) {
  if (!url || /^(https?:)?\/\//.test(url) || url.startsWith('data:')) return null;
  const clean = url.split(/[?#]/)[0];
  if (clean.startsWith(BASE)) return clean.slice(BASE.length);
  if (clean.startsWith('/')) return clean.slice(1);
  return clean.replace(/^\.\//, '');
}

// Import statici tra moduli ES (non import() dinamici): sono i chunk che il
// browser scarica insieme alla pagina. Vite minifica in `from"./x.js"`.
function staticImports(jsText) {
  const found = [];
  const re = /\bfrom\s*"([^"]+)"|\bimport\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(jsText)) !== null) found.push(m[1] ?? m[2]);
  return found;
}

export function measureBuild(distDir) {
  if (!existsSync(join(distDir, 'index.html'))) {
    throw new Error(`Build assente: manca ${join(distDir, 'index.html')}. Esegui npm run build.`);
  }
  const html = readFileSync(join(distDir, 'index.html'), 'utf8');

  // 1) Risorse referenziate dall'HTML (script, modulepreload, css).
  const firstLoad = new Set();
  const queue = [];
  const attrRe = /(?:src|href)="([^"]+\.(?:js|css))"/g;
  let m;
  while ((m = attrRe.exec(html)) !== null) {
    const p = urlToDistPath(m[1]);
    if (p) queue.push({ path: p, from: 'index.html' });
  }

  // 2) Segue gli import statici dei JS (chunk condivisi).
  while (queue.length) {
    const { path } = queue.shift();
    if (firstLoad.has(path)) continue;
    firstLoad.add(path);
    if (path.endsWith('.css') && existsSync(join(distDir, path))) {
      for (const [, url] of readFileSync(join(distDir, path), 'utf8').matchAll(/url\(\s*["']?([^"')]+\.woff2)["']?\s*\)/g)) {
        const p = urlToDistPath(url);
        if (p) queue.push({ path: url.startsWith('/') ? p : posix.normalize(posix.join(posix.dirname(path), p)), from: path });
      }
    }
    if (path.endsWith('.js')) {
      const full = join(distDir, path);
      if (!existsSync(full)) throw new Error(`File referenziato mancante: ${path}`);
      const text = readFileSync(full, 'utf8');
      for (const spec of staticImports(text)) {
        if (!spec.startsWith('.')) continue;
        const target = posix.normalize(posix.join(posix.dirname(path), spec));
        queue.push({ path: target, from: path });
      }
    }
  }

  const allFiles = listFiles(distDir).map((f) => relative(distDir, f).split('\\').join('/'));
  const files = allFiles.map((rel) => {
    const buf = readFileSync(join(distDir, rel));
    return { file: rel, bytes: buf.length, gzipBytes: gzipSize(buf) };
  });
  files.sort((a, b) => b.gzipBytes - a.gzipBytes);

  const bytesOf = (rel) => files.find((f) => f.file === rel)?.gzipBytes ?? 0;
  const firstLoadFiles = [...firstLoad].filter((p) => existsSync(join(distDir, p)));
  const firstLoadGzip = firstLoadFiles.reduce((sum, p) => sum + bytesOf(p), 0);
  // Il file HTML conta sempre nel primo caricamento.
  const htmlGzip = gzipSize(readFileSync(join(distDir, 'index.html')));
  const firstLoadTotal = firstLoadGzip + htmlGzip;

  // 3) Pezzi JS lazy (non nel primo caricamento, non sw/worker): ogni schermata.
  const lazy = allFiles
    .filter((rel) => rel.endsWith('.js') && !firstLoad.has(rel) && !NON_SCHERMATA.test(rel))
    .map((rel) => {
      const isBoard = posix.basename(rel).startsWith(`${BOARD_CHUNK}-`);
      const limit = isBoard ? LIMITS.boardJsGzip : LIMITS.screenJsGzip;
      return { file: rel, gzipBytes: bytesOf(rel), board: isBoard, limitBytes: limit };
    });

  const violations = [];
  if (firstLoadTotal > LIMITS.firstLoadGzip) {
    violations.push(`primo caricamento ${firstLoadTotal} B > ${LIMITS.firstLoadGzip} B`);
  }
  for (const c of lazy) {
    if (c.gzipBytes > c.limitBytes) {
      violations.push(`${c.file} ${c.gzipBytes} B > ${c.limitBytes} B`);
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    gzipLevel: 9,
    limits: {
      firstLoadBytes: LIMITS.firstLoadGzip,
      screenJsBytes: LIMITS.screenJsGzip,
      boardJsBytes: LIMITS.boardJsGzip,
    },
    firstLoad: {
      totalGzipBytes: firstLoadTotal,
      htmlGzipBytes: htmlGzip,
      files: firstLoadFiles.sort(),
    },
    lazyJs: lazy,
    files,
    violations,
    ok: violations.length === 0,
  };
}

function runCli() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const distDir = join(root, 'dist');
  const report = measureBuild(distDir);
  const outDir = join(root, 'reports');
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'build-size.json'), JSON.stringify(report, null, 2) + '\n');

  const kb = (b) => (b / KB).toFixed(1) + ' KB';
  console.log(`Primo caricamento: ${kb(report.firstLoad.totalGzipBytes)} gzip (limite ${kb(LIMITS.firstLoadGzip)})`);
  for (const c of report.lazyJs) {
    console.log(`  ${c.file}: ${kb(c.gzipBytes)} gzip (limite ${kb(c.limitBytes)}${c.board ? ', scacchiera' : ''})`);
  }
  console.log('Report: reports/build-size.json');
  if (!report.ok) {
    console.error('Budget superato:\n  - ' + report.violations.join('\n  - '));
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runCli();
}
