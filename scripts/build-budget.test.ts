// Test del budget di dimensione (docs/SPEC.md sezione 5).
// La build viene fatta in una cartella temporanea (non in dist/): così non
// interferisce con `npm run preview`, `npm run lighthouse` e il webServer di Playwright,
// che usano dist/. Il test misura sempre il codice attuale, da un checkout pulito.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { KB, LIMITS, measureBuild } from './build-size.mjs';

const ROOT = resolve(__dirname, '..');
const VITE_BIN = resolve(ROOT, 'node_modules/vite/bin/vite.js');
const COPY_ENGINE = resolve(ROOT, 'scripts/copy-engine.mjs');
const KB_TXT = (bytes: number) => `${bytes / KB} KB`;

// Ambiente della build di produzione: senza VITE_DEV_PAGES e con NODE_ENV=production.
function senzaPagineDev(): NodeJS.ProcessEnv {
  const env = { ...process.env };
  delete env.VITE_DEV_PAGES;
  delete env.VITE_CORSO_BOZZE;
  // Vitest imposta NODE_ENV=test: con quel valore Vite crede di essere in sviluppo (`import.meta.env.DEV`) e include le pagine di prova.
  env.NODE_ENV = 'production';
  return env;
}

interface BuildTemp {
  dir: string;
  errore: string | null; // null se la build è riuscita
}

// Costruisce in una cartella temporanea. Se Vite fallisce, l'errore (anche stderr) è in `errore`.
function buildInTemp(): BuildTemp {
  const dir = mkdtempSync(join(tmpdir(), 'scacchi-build-'));
  try {
    // Come `npm run build` (script `prebuild`): prima si copia il motore in public/engine, poi si costruisce.
    execFileSync(process.execPath, [COPY_ENGINE], { cwd: ROOT, stdio: 'pipe', encoding: 'utf8', timeout: 120_000 });
    execFileSync(process.execPath, [VITE_BIN, 'build', '--outDir', dir, '--emptyOutDir'], {
      cwd: ROOT,
      // Build di PRODUZIONE: senza VITE_DEV_PAGES (i test e2e la impostano, questa build no).
      env: senzaPagineDev(),
      stdio: 'pipe',
      encoding: 'utf8',
      timeout: 170_000,
    });
    return { dir, errore: null };
  } catch (e) {
    const err = e as { message?: string; stdout?: string; stderr?: string };
    const dettagli = [err.stderr, err.stdout].filter((s) => s && s.trim()).join('\n');
    return { dir, errore: `vite build fallita: ${err.message ?? ''}\n${dettagli}`.trim() };
  }
}

// Una sola build per tutto il file. Avviene in fase di raccolta dei test,
// così `it.skipIf` sa già se la build è riuscita.
const build = buildInTemp();

afterAll(() => {
  rmSync(build.dir, { recursive: true, force: true });
});

describe('budget della build (SPEC 5)', () => {
  it.skipIf(build.errore !== null)('la build di produzione non contiene le lezioni in bozza (SPEC 3.12)', () => {
    const cartella = resolve(ROOT, 'data/manual/corso');
    const bozze = readdirSync(cartella)
      .flatMap((f) => (JSON.parse(readFileSync(join(cartella, f), 'utf8')) as { lessons: { id: string; status: string }[] }).lessons)
      .filter((l) => l.status === 'bozza');
    const js = (dir: string): string[] => readdirSync(dir).flatMap((n) => {
      const p = join(dir, n);
      return statSync(p).isDirectory() ? js(p) : p.endsWith('.js') ? [p] : [];
    });
    const testo = js(build.dir).map((f) => readFileSync(f, 'utf8')).join('\n');
    expect(bozze.filter((l) => testo.includes(l.id)).map((l) => l.id)).toEqual([]);
  });

  it('vite build produce una build con index.html', () => {
    if (build.errore) throw new Error(build.errore);
    expect(() => measureBuild(build.dir)).not.toThrow();
  }, 180_000);

  it.skipIf(build.errore !== null)(
    `primo caricamento <= ${KB_TXT(LIMITS.firstLoadGzip)} gzip (HTML + CSS + JS raggiunti dalla pagina)`,
    () => {
      const r = measureBuild(build.dir);
      expect(r.firstLoad.files.length).toBeGreaterThan(0);
      expect(r.firstLoad.totalGzipBytes).toBeLessThanOrEqual(LIMITS.firstLoadGzip);
    },
  );

  it.skipIf(build.errore !== null)(
    `ogni pezzo JS di una schermata <= ${KB_TXT(LIMITS.screenJsGzip)} gzip (scacchiera <= ${KB_TXT(LIMITS.boardJsGzip)})`,
    () => {
      const r = measureBuild(build.dir);
      const sforati = r.lazyJs.filter((c) => c.gzipBytes > c.limitBytes);
      expect(sforati.map((c) => `${c.file}: ${c.gzipBytes} > ${c.limitBytes}`)).toEqual([]);
    },
  );

  it.skipIf(build.errore !== null)('nessuno sforamento dei budget (primo caricamento e pezzi JS)', () => {
    const r = measureBuild(build.dir);
    expect(r.violations).toEqual([]);
    expect(r.ok).toBe(true);
  });
});

function elencaFile(dir: string): string[] {
  return readdirSync(dir).flatMap((nome) => {
    const p = join(dir, nome);
    return statSync(p).isDirectory() ? elencaFile(p) : [p];
  });
}

describe('contenuto della build di produzione', () => {
  it.skipIf(build.errore !== null)('la galleria dei componenti non è in nessun file di dist (DESIGN 9)', () => {
    const testo = /\.(js|css|html|json|webmanifest|map|txt)$/;
    const vietate = ['dev=componenti', 'PaginaComponenti', 'Galleria dei componenti'];
    const files = elencaFile(build.dir);
    expect(files.length).toBeGreaterThan(0);
    const trovate: string[] = [];
    for (const f of files) {
      // I nomi dei file contano: sw.js li elenca nel precache.
      const contenuto = testo.test(f) ? readFileSync(f, 'utf8') : '';
      for (const v of vietate) if (f.includes(v) || contenuto.includes(v)) trovate.push(`${f.slice(build.dir.length)}: ${v}`);
    }
    expect(trovate).toEqual([]);
  });

  it.skipIf(build.errore !== null)('le 10 icone dei pezzi dei chip sono file a parte, non incorporate nel CSS principale', () => {
    const files = elencaFile(build.dir).map((f) => f.slice(build.dir.length + 1));
    const svg = files.filter((f) => /^assets\/[bw][KQRBN]-[^/]+\.svg$/.test(f));
    expect(svg).toHaveLength(10);
    const css = files.filter((f) => f.endsWith('.css'));
    expect(css.length).toBeGreaterThan(0);
    for (const f of css) {
      const t = readFileSync(join(build.dir, f), 'utf8');
      // Le regole `.pezzo-icona` (chip) puntano ai file; i `data:` della scacchiera (altro file CSS) non c'entrano.
      const regole = t.match(/[^{}]*pezzo-icona[^{}]*\{[^{}]*\}/g) ?? [];
      if (f.includes('scacchiera')) expect(regole, f).toEqual([]);
      for (const r of regole) expect(r, f).not.toMatch(/data:/);
      for (const m of t.matchAll(/--p-(?:chiaro|scuro):url\(([^)]+)\)/g)) expect(m[1], f).toMatch(/\/assets\/[bw][KQRBN]-[^/]+\.svg$/);
    }
  });

  it.skipIf(build.errore !== null)('sw.js elenca i 10 file SVG dei pezzi: l\'app funziona offline anche con i simboli', () => {
    const sw = readFileSync(join(build.dir, 'sw.js'), 'utf8');
    const trovati = new Set([...sw.matchAll(/assets\/([bw][KQRBN]-[^"'\s/]+\.svg)/g)].map((m) => m[1]));
    expect(trovati.size).toBe(10);
  });
});
