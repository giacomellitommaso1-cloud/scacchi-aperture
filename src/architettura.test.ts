import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { importi, senzaCommenti } from './architettura';

const SRC = resolve(__dirname);
const ROOT = resolve(SRC, '..');
const TUTTI = ['core', 'data', 'board', 'engine', 'trainer', 'puzzles', 'course', 'partite', 'sfida', 'maestri', 'giochi', 'storage', 'ui', 'screens', 'app', 'pwa'];

// Moduli interni importabili da ciascun modulo (tabella di SPEC 2). `core/x` indica una sottocartella.
const AMMESSI: Record<string, string[]> = {
  core: ['core'],
  data: ['data', 'core/model'],
  board: ['board', 'core/chess'],
  engine: ['engine', 'core/model', 'core/chess', 'core/params'],
  storage: ['storage', 'core/model', 'core/srs'],
  trainer: ['core', 'data', 'storage', 'engine', 'trainer'],
  puzzles: ['core', 'data', 'storage', 'engine', 'puzzles'],
  course: ['core', 'data', 'storage', 'engine', 'course'],
  partite: ['core', 'data', 'storage', 'engine', 'partite'],
  sfida: ['core', 'data', 'storage', 'trainer', 'puzzles', 'sfida'],
  maestri: ['core', 'data', 'storage', 'maestri'],
  giochi: ['core', 'data', 'storage', 'puzzles', 'giochi'],
  screens: TUTTI,
  ui: TUTTI,
  app: TUTTI,
  pwa: TUTTI,
};
// Pacchetti esterni importabili (chi non è elencato qui non ha limiti: screens, ui, app, pwa).
const PACCHETTI: Record<string, string[]> = {
  core: ['chess.js'],
  data: [],
  board: ['chessground', 'chess.js'],
  engine: [],
  storage: ['idb'],
  trainer: [],
  puzzles: [],
  course: [],
  sfida: [],
  maestri: [],
  giochi: [],
  partite: ['chess.js'], // lettore del PGN e delle mosse (SPEC_ANALISI 1.1)
};
// Pacchetti consentiti in qualunque file di test.
const PACCHETTI_TEST = ['vitest', '@playwright/test', 'fake-indexeddb', 'happy-dom'];
// ECCEZIONE STRETTA (V1-064, DECISIONS): il confronto tra Stockfish leggero e completo deve leggere le righe UCI
// con lo stesso codice del browser, altrimenti non misura le stesse condizioni. Solo questo script, solo questi moduli.
const ECCEZIONI_SCRIPTS: Record<string, string[]> = {
  'scripts/data-confronto-motori.ts': ['engine/uci', 'engine/motore'],
};
// ECCEZIONE STRETTA (V2-032, DECISIONS): la lettura dei dati calcola la frase del maestro, caricandola solo quando serve
// (mai con un import statico: finirebbe nel primo caricamento).
const ECCEZIONE_FRASE = { da: 'src/data/dati.ts', verso: '../core/explain/frase' };
// Globali del browser vietati in src/core.
const VIETATI_CORE = /\b(document|window|navigator|localStorage|self|globalThis|indexedDB|fetch|location|sessionStorage)\b/;

function file(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? file(p) : /\.(ts|tsx)$/.test(n) ? [p] : [];
  });
}

/** Restituisce il modulo (es. `core/chess`, `board`) di un percorso dentro src, o null. */
function modulo(abs: string): string | null {
  const parti = relative(SRC, abs).split(/[\\/]/);
  const [primo, secondo] = parti;
  if (!primo || !TUTTI.includes(primo)) return null;
  return primo === 'core' && secondo && !/\.\w+$/.test(secondo) ? `core/${secondo}` : primo;
}

function permesso(da: string, a: string): boolean {
  const radice = da.split('/')[0]!;
  if (a === da || a.split('/')[0] === radice && radice !== 'core') return true;
  if (radice === 'core') return a.startsWith('core');
  return (AMMESSI[radice] ?? []).some((x) => a === x || a.startsWith(x + '/') || (x.includes('/') === false && a.split('/')[0] === x));
}

describe('confini tra i moduli (SPEC sezione 2)', () => {
  it('importi non ammessi sono rilevati', () => {
    expect(permesso('board', 'data')).toBe(false);
    expect(permesso('core/chess', 'data')).toBe(false);
    expect(permesso('data', 'core/model')).toBe(true);
    expect(permesso('data', 'core/chess')).toBe(false);
    expect(permesso('trainer', 'screens')).toBe(false);
    expect(permesso('engine', 'core/chess')).toBe(true); // V1-028: serve a convertire le PV in UCI standard
    expect(permesso('engine', 'data')).toBe(false);
    expect(permesso('engine', 'core/srs')).toBe(false);
    expect(permesso('screens', 'trainer')).toBe(true);
  });

  it('importi non ammessi sono rilevati (casi aggiuntivi)', () => {
    expect(permesso('trainer', 'board')).toBe(false);
    expect(permesso('trainer', 'ui')).toBe(false);
    expect(permesso('puzzles', 'trainer')).toBe(false);
    expect(permesso('partite', 'engine')).toBe(true);
    expect(permesso('partite', 'screens')).toBe(false);
  });

  it('estrazione degli import', () => {
    expect(importi("const a = 1; import { x } from './a';")).toEqual(['./a']);
    expect(importi("import type { T } from '../b';\nimport './c';")).toEqual(['../b', './c']);
    expect(importi("import {\n  a,\n  b,\n} from '../d';")).toEqual(['../d']);
    expect(importi("export * from './e';\nexport { q } from './f';")).toEqual(['./e', './f']);
    expect(importi("const m = await import('./g'); const n = import(`./h`);")).toEqual(['./g', './h']);
    expect(importi("// import x from './no'\n/* import y from './no2' */")).toEqual([]);
    expect(importi("const u = 'http://a//b'; import x from './ok'; // import z from './no'")).toEqual(['./ok']);
    expect(senzaCommenti("const s = '/* non commento */'; /* sì */ const t = 1; // fine")).toBe("const s = '/* non commento */';   const t = 1; ");
  });

  it('l\'eccezione degli script verso engine è unica e stretta', () => {
    const chi: string[] = [];
    for (const f of file(join(ROOT, 'scripts'))) {
      const rel = relative(ROOT, f).split(sep).join('/');
      for (const imp of importi(readFileSync(f, 'utf8'))) {
        if (!imp.startsWith('.')) continue;
        const dest = relative(ROOT, resolve(dirname(f), imp)).split(sep).join('/');
        if (/^src\/engine(\/|$)/.test(dest)) chi.push(`${rel} -> ${dest.replace(/^src\//, '')}`);
      }
    }
    const attesi = Object.entries(ECCEZIONI_SCRIPTS).flatMap(([s, m]) => m.map((x) => `${s} -> ${x}`));
    // Ogni import da scripts a engine deve essere nell'elenco (nessun altro script, nessun altro modulo).
    for (const c of chi) expect(attesi, c).toContain(c);
    expect(Object.keys(ECCEZIONI_SCRIPTS)).toEqual(['scripts/data-confronto-motori.ts']);
    expect(Object.values(ECCEZIONI_SCRIPTS).flat().sort()).toEqual(['engine/motore', 'engine/uci']);
  });

  it("l'eccezione dei dati verso la frase è un caricamento su richiesta", () => {
    const testo = senzaCommenti(readFileSync(join(ROOT, ECCEZIONE_FRASE.da), 'utf8'));
    expect(testo).toContain(`import('${ECCEZIONE_FRASE.verso}')`);
    expect(testo).not.toMatch(/from '\.\.\/core\/explain/);
  });

  it('nessuna freccia vietata in src/ e scripts/', () => {
    const errori: string[] = [];
    const tutti = [...file(SRC), ...file(join(ROOT, 'scripts'))];
    for (const f of tutti) {
      const test = /\.test\.tsx?$/.test(f);
      const rel = relative(ROOT, f);
      const inScripts = rel.startsWith('scripts' + sep);
      const da = inScripts ? 'scripts' : modulo(f);
      if (!da) continue;
      const radice = da.split('/')[0]!;
      const testo = readFileSync(f, 'utf8');
      if (radice === 'core' && VIETATI_CORE.test(senzaCommenti(testo))) {
        errori.push(`${rel}: core non può usare i globali del browser (document, window, self, fetch, ...)`);
      }
      for (const imp of importi(testo)) {
        if (imp.startsWith('.')) {
          const abs = resolve(dirname(f), imp);
          const relDest = relative(ROOT, abs);
          if (relDest.startsWith('scripts' + sep) || relDest === 'scripts') {
            if (!inScripts) errori.push(`${rel}: ${da} -> scripts`);
            else if (!/^scripts[\\/](lib([\\/]|$)|[^\\/]+$)/.test(relDest)) errori.push(`${rel}: scripts -> ${relDest}`);
            continue;
          }
          const a = modulo(abs);
          if (!a) continue;
          if (inScripts) {
            const eccezioni = ECCEZIONI_SCRIPTS[rel.split(sep).join('/')] ?? [];
            const dest = relDest.split(sep).join('/').replace(/^src\//, '').replace(/\.tsx?$/, '');
            if (a === 'engine' && eccezioni.includes(dest)) continue;
            if (!a.startsWith('core')) errori.push(`${rel}: scripts -> ${a} (${dest})`);
          } else if (!permesso(da, a) && !(rel.split(sep).join('/') === ECCEZIONE_FRASE.da && imp === ECCEZIONE_FRASE.verso)) errori.push(`${rel}: ${da} -> ${a}`);
        } else if (imp.startsWith('node:')) {
          if (!inScripts && !test) errori.push(`${rel}: import ${imp} vietato in src/ fuori dai test`);
        } else {
          const pk = imp.startsWith('@') ? imp.split('/').slice(0, 2).join('/') : imp.split('/')[0]!;
          if (test && PACCHETTI_TEST.includes(pk)) continue;
          const lista = inScripts ? undefined : PACCHETTI[radice];
          if (!lista) continue;
          const ok = lista.includes(pk) || (pk === 'ts-fsrs' && da === 'core/srs');
          if (!ok) errori.push(`${rel}: ${da} non può importare il pacchetto ${pk}`);
        }
      }
    }
    expect(errori).toEqual([]);
  });
});
