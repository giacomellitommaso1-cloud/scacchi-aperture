// @vitest-environment node
// Contrasto (WCAG 2.1) calcolato sui valori del CSS, per ogni raccolta e tema (DESIGN_V3 1.1 e 1.2), più le regole che
// tengono insieme `colori.css`, `tema.ts` e `params.ts`.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PREFERENZE } from '../core/params';
import { COLORE_BARRA } from './tema';

const css = readFileSync(new URL('./colori.css', import.meta.url), 'utf8');

/** Variabili del blocco che segue il commento `/* <nome> *\/`. */
function blocco(nome: string): Record<string, string> {
  const da = css.indexOf(`/* ${nome} */`);
  const apre = css.indexOf('{', da);
  const corpo = css.slice(apre + 1, css.indexOf('}', apre));
  if (da < 0) throw new Error(`blocco mancante: ${nome}`);
  return Object.fromEntries([...corpo.matchAll(/(?:--)?([\w-]+):\s*((?:url\("[^"]*"\))|[^;]+);/g)].map((m) => [m[1]!, m[2]!.trim()]));
}

function luminanza(hex: string): number {
  const n = /^#([0-9a-f]{6})$/i.exec(hex)?.[1];
  if (!n) throw new Error(`colore non leggibile: ${hex}`);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
export function contrasto(a: string, b: string): number {
  const [x, y] = [luminanza(a), luminanza(b)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
}

const combinazioni = PREFERENZE.colori.valori.flatMap((r) => (['chiaro', 'scuro'] as const).map((t) => [r, t] as const));

/** [primo piano, fondi, minimo] */
const COPPIE: [string, string[], number][] = [
  ['testo', ['sfondo', 'superficie', 'primario-tenue'], 4.5],
  ['testo-secondario', ['sfondo', 'superficie', 'primario-tenue'], 4.5],
  ['su-primario', ['primario'], 4.5],
  ['primario', ['sfondo', 'superficie'], 4.5],
  ['errore', ['sfondo', 'superficie'], 4.5],
  ['giusto', ['sfondo', 'superficie'], 4.5],
  ['avviso', ['sfondo', 'superficie'], 4.5],
  ['bordo-forte', ['sfondo', 'superficie'], 3],
  ['bordo-controlli', ['sfondo', 'superficie'], 3],
];

describe.each(combinazioni)('contrasto: %s %s', (raccolta, tema) => {
  const v = blocco(tema === 'chiaro' ? `${raccolta} chiaro` : `${raccolta} scuro, scelto`);

  it('interfaccia', () => {
    for (const [davanti, fondi, minimo] of COPPIE) {
      for (const fondo of fondi) {
        expect(contrasto(v[`colore-${davanti}`]!, v[`colore-${fondo}`]!), `${davanti} su ${fondo}`).toBeGreaterThanOrEqual(minimo);
      }
    }
  });

  it('coordinate, pezzi e freccia del maestro sulla scacchiera', () => {
    expect(contrasto(v['coord-su-chiara']!, v['casella-chiara']!)).toBeGreaterThanOrEqual(4.5);
    expect(contrasto(v['coord-su-scura']!, v['casella-scura']!)).toBeGreaterThanOrEqual(4.5);
    // Pezzo nero su casella scura (in Contrasto basta il contorno dei pezzi: DESIGN_V3 1.2 riporta 2,3).
    expect(contrasto('#000000', v['casella-scura']!)).toBeGreaterThanOrEqual(raccolta === 'contrasto' ? 2.3 : 3);
    // La freccia del maestro ha il bordo bianco, che la stacca dal rosso anche sulle caselle scure.
    expect(contrasto('#c0291d', '#ffffff')).toBeGreaterThanOrEqual(3);
  });

  it('colore della barra del browser uguale allo sfondo', () => {
    expect(COLORE_BARRA[raccolta][tema]).toBe(v['colore-sfondo']);
  });

  it('il tema scuro di sistema è identico a quello scelto a mano', () => {
    if (tema === 'scuro') expect(blocco(`${raccolta} scuro, di sistema`)).toEqual(v);
  });
});
