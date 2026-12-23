import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LATO_MASSIMO, LATO_MINIMO, latoEntro, TELEFONO_ORIZZONTALE } from './orizzontale';

describe('telefono in orizzontale', () => {
  it('il CSS usa la stessa soglia e gli stessi limiti del codice', () => {
    const css = readFileSync('src/app/stili.css', 'utf8');
    expect(css).toContain(`@media ${TELEFONO_ORIZZONTALE}`);
    expect(css).toMatch(new RegExp(`--lato-orizzontale: clamp\\(${LATO_MINIMO}px, .*, ${LATO_MASSIMO}px\\)`));
  });
  it('il lato resta tra il minimo e il massimo', () => {
    expect([latoEntro(100), latoEntro(300), latoEntro(2000)]).toEqual([LATO_MINIMO, 300, LATO_MASSIMO]);
  });
});
