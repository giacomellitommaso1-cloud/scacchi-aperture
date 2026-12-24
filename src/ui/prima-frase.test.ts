import { describe, expect, it } from 'vitest';
import { primaFrase, type Paragrafo } from './spiegazioni';

const testo = (t: string) => ({ tipo: 'testo', testo: t }) as const;
const linea: Paragrafo['segmenti'][number] = { tipo: 'linea', fen: '', mosse: [] };
const p = (...segmenti: Paragrafo['segmenti']): Paragrafo[] => [{ segmenti }];

describe('primaFrase', () => {
  it('si ferma al primo punto, anche dopo una linea di mosse', () => {
    expect(primaFrase(p(testo('Uno '), linea, testo(' due. Tre.')))).toEqual([testo('Uno '), linea, testo(' due.')]);
  });
  it('un punto dentro un numero non chiude la frase; senza punto si tiene tutto', () => {
    expect(primaFrase(p(testo('Dopo 1.e4 vale 0.3 pedoni'))) ).toEqual([testo('Dopo 1.e4 vale 0.3 pedoni')]);
    expect(primaFrase([])).toEqual([]);
  });
});
