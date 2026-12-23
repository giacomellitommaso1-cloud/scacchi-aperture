// Primo caricamento (V1-058): ciò che si vede per primo non dipende da un'animazione, il motore e il resto del codice pesante
// non stanno nel pezzo iniziale, e la misura di Lighthouse usa la chiave giusta del primo avvio.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CHIAVE_PRIMO_AVVIO } from './primo-avvio';

const SRC = resolve(dirname(new URL(import.meta.url).pathname), '..');
const tutti = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? tutti(join(dir, n)) : [join(dir, n)]));

/** Contenitori della prima vista di una pagina. */
const PRIMA_VISTA = /\.(contenuto|guscio|primo-avvio|pa-|intro|testa-attesa|testata)|(^|[\s,>])(body|main|h1|#app)\b/;

/** Animazioni che partono invisibili: con opacità 0 il primo disegno non conta (Lighthouse: NO_FCP). */
export function animazioniInvisibili(css: string): string[] {
  return [...css.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)\s*\}/g)]
    .filter(([, , corpo]) => /(?:\bfrom|(?<![\d.])0%)[^{]*\{[^}]*opacity:\s*0\s*[;}]/.test(corpo!.replace(/\}/g, ';}')))
    .map((m) => m[1]!);
}

describe('prima vista', () => {
  const css = tutti(SRC).filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')).join('\n');

  it('il controllo riconosce un’animazione che parte da opacità 0', () => {
    expect(animazioniInvisibili('@keyframes a { from { opacity: 0; } to { opacity: 1; } }')).toEqual(['a']);
    expect(animazioniInvisibili('@keyframes b { 0% { opacity: 0 } 100% { opacity: 1 } }')).toEqual(['b']);
    expect(animazioniInvisibili('@keyframes c { from { opacity: 0.4; } to { opacity: 1; } }')).toEqual([]);
  });

  it('nessun contenitore della prima vista usa un’animazione che parte invisibile', () => {
    const invisibili = animazioniInvisibili(css);
    const colpevoli = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
      .filter(([, selettore, corpo]) => PRIMA_VISTA.test(selettore!.trim())
        && invisibili.some((n) => new RegExp(`animation(-name)?:[^;]*(?<![\\w-])${n}(?![\\w-])`).test(corpo!)))
      .map((m) => m[1]!.trim());
    expect(colpevoli).toEqual([]);
  });
});

/** File di `src` raggiunti da `da` con soli import statici di valori (quelli che finiscono nel primo caricamento). */
function raggiunti(da: string): string[] {
  const visti = new Set<string>();
  const vai = (file: string) => {
    if (visti.has(file)) return;
    visti.add(file);
    const testo = readFileSync(file, 'utf8');
    for (const [, tipo, percorso] of testo.matchAll(/^(?:import|export)\s+(type\s+)?(?:[\w*\s{},$]*?\sfrom\s+)?'(\.[^']+)'/gm)) {
      if (tipo) continue;
      const base = resolve(dirname(file), percorso!);
      const trovato = [`${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find((f) => existsSync(f));
      if (trovato) vai(trovato);
    }
  };
  vai(da);
  return [...visti].map((f) => relative(SRC, f));
}

describe('primo caricamento', () => {
  it('non porta con sé il motore, le spiegazioni e le schermate', () => {
    const file = raggiunti(join(SRC, 'app/main.tsx'));
    expect(file).toContain('app/impostazioni.ts');
    expect(file.filter((f) => /^(engine|trainer|core\/explain)\/|screens\/(PrimoAvvio|Esplora|Repertorio|Allenamento|Puzzle)\./.test(f))).toEqual([]);
  });
});

describe('misura di Lighthouse', () => {
  it('lo script usa la stessa chiave del primo avvio', () => {
    expect(readFileSync(join(SRC, '../scripts/lighthouse-primo-avvio.cjs'), 'utf8')).toContain(`'${CHIAVE_PRIMO_AVVIO}'`);
  });
});
