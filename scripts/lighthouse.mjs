// Esegue `npm run build`, poi Lighthouse CI (`lighthouserc.cjs`) e stampa un riepilogo leggibile.
// Le soglie stanno solo in lighthouserc.cjs (docs/SPEC.md sezione 5 e 6): qui si leggono da lì.
// Esce con errore se prestazioni o accessibilità (mediana) sono sotto soglia (errore in lighthouserc).
// Le best practice sotto soglia sono solo un avviso (warn in lighthouserc).
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'reports', 'lighthouse');
const require = createRequire(import.meta.url);
const ASSERZIONI = require(join(ROOT, 'lighthouserc.cjs')).ci.assert.assertions;

// Soglia (0-100) e gravità di una categoria, lette da lighthouserc.cjs.
function regola(id) {
  const [livello, opzioni] = ASSERZIONI[`categories:${id}`];
  return { soglia: Math.round(opzioni.minScore * 100), bloccante: livello === 'error' };
}

const CATEGORIE = [
  ['Prestazioni', 'performance'],
  ['Accessibilità', 'accessibility'],
  ['Best practice', 'best-practices'],
];

function run(cmd) {
  return spawnSync(cmd, { cwd: ROOT, stdio: 'inherit', shell: true }).status ?? 1;
}

function mediana(valori) {
  const s = [...valori].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function leggiRun() {
  if (!existsSync(OUT)) return [];
  return readdirSync(OUT)
    .filter((f) => f.endsWith('.report.json'))
    .sort()
    .map((f) => JSON.parse(readFileSync(join(OUT, f), 'utf8')));
}

// Nome breve di una pagina: la parte dopo il `#` (es. `#/esplora` -> `esplora`).
const nomePagina = (url) => (url.includes('?primo-avvio') ? 'benvenuto' : (url.split('#')[1] || 'oggi').replace(/^\//, ''));

// Per ogni categoria: la mediana di ogni pagina (su tutte le sue esecuzioni). Vale l'esito peggiore tra le pagine.
function riepilogo(runs) {
  const cat = (lhr, id) => Math.round((lhr.categories[id]?.score ?? NaN) * 100);
  const pagine = [...new Set(runs.map((r) => r.requestedUrl))];
  console.log('\n=== Lighthouse mobile: riepilogo ===');
  console.log(`Pagine: ${pagine.length}, esecuzioni: ${runs.length}  (punteggi 0-100 = mediana delle esecuzioni di ogni pagina; soglie da lighthouserc.cjs)`);
  const esiti = [];
  for (const [nome, id] of CATEGORIE) {
    const { soglia, bloccante } = regola(id);
    console.log(`\n${nome} (soglia ${soglia}):`);
    const sotto = [];
    let peggiore = 100;
    for (const url of pagine) {
      const valori = runs.filter((r) => r.requestedUrl === url).map((r) => cat(r, id));
      const med = Math.round(mediana(valori));
      peggiore = Math.min(peggiore, med);
      if (med < soglia) sotto.push(nomePagina(url));
      console.log(`  - ${nomePagina(url).padEnd(12)} mediana ${String(med).padStart(3)}   esecuzioni [${valori.join(', ')}]`);
    }
    const ok = sotto.length === 0;
    const stato = ok ? 'OK' : `SOTTO ${soglia} in ${sotto.join(', ')} (${bloccante ? 'errore' : 'avviso'})`;
    console.log(`  esito: ${stato}`);
    esiti.push({ nome, med: peggiore, soglia, bloccante, ok });
  }
  console.log('\nMetriche (prima esecuzione di ogni pagina):');
  for (const url of pagine) {
    const rappr = runs.find((r) => r.requestedUrl === url);
    const audit = (id) => rappr.audits[id]?.displayValue ?? rappr.audits[id]?.numericValue;
    console.log(`  - ${nomePagina(url).padEnd(12)} LCP ${audit('largest-contentful-paint')}  TBT ${audit('total-blocking-time')}  CLS ${audit('cumulative-layout-shift')}`);
  }
  console.log('\nPWA: la categoria PWA non esiste più in Lighthouse 13 (rimossa dalla v12); non viene misurata.');
  console.log('Rapporti: reports/lighthouse/ (HTML e JSON)');
  return esiti;
}

const buildStatus = run('npm run build');
if (buildStatus !== 0) {
  console.error('\nBuild fallita: Lighthouse non è stato eseguito.');
  process.exit(buildStatus);
}

rmSync(OUT, { recursive: true, force: true }); // niente rapporti di esecuzioni vecchie
const lhciStatus = run('npx lhci autorun --config=lighthouserc.cjs');
const runs = leggiRun();
if (runs.length === 0) {
  console.error('\nNessun rapporto Lighthouse trovato in reports/lighthouse/: la misura non è partita (vedi il log sopra).');
  console.error('Causa frequente: la pagina non viene dipinta (errore NO_FCP), o un altro «vite preview» del progetto blocca il server.');
  process.exit(lhciStatus || 1);
}
const misureRotte = runs.filter((r) => r.runtimeError);
if (misureRotte.length) {
  console.error(`\nLighthouse NON superato: ${misureRotte.length} misura/e non completate (${misureRotte[0].runtimeError.code}): ${misureRotte[0].runtimeError.message}`);
  process.exit(1);
}
const esiti = riepilogo(runs);
const bloccanti = esiti.filter((e) => e.bloccante && !e.ok);
if (bloccanti.length || lhciStatus !== 0) {
  const dettagli = bloccanti.map((b) => `${b.nome} sotto ${b.soglia}`).join(', ');
  console.error(`\nLighthouse NON superato${dettagli ? ': ' + dettagli : ''}.`);
  process.exit(1);
}
console.log('\nLighthouse superato.');
