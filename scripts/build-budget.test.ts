// Test del budget di dimensione (docs/SPEC.md sezione 5).
// La build viene fatta in una cartella temporanea (non in dist/): così non
// interferisce con `npm run preview`, `npm run lighthouse` e il webServer di Playwright,
// che usano dist/. Il test misura sempre il codice attuale, da un checkout pulito.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { KB, LIMITS, measureBuild } from './build-size.mjs';

const ROOT = resolve(__dirname, '..');
const VITE_BIN = resolve(ROOT, 'node_modules/vite/bin/vite.js');
const KB_TXT = (bytes: number) => `${bytes / KB} KB`;

interface BuildTemp {
  dir: string;
  errore: string | null; // null se la build è riuscita
}

// Costruisce in una cartella temporanea. Se Vite fallisce, l'errore (anche stderr) è in `errore`.
function buildInTemp(): BuildTemp {
  const dir = mkdtempSync(join(tmpdir(), 'scacchi-build-'));
  try {
    execFileSync(process.execPath, [VITE_BIN, 'build', '--outDir', dir, '--emptyOutDir'], {
      cwd: ROOT,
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
