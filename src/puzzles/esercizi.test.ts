// @vitest-environment node
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { caricaPosizione } from '../core/chess';
import type { Puzzle } from '../core/model';
import { giocaPuzzle, iniziaPuzzle, scegliEsercizi } from '.';

describe('corso: esercizi dai puzzle', () => {
  const tema = (t: string): Puzzle[] =>
    (JSON.parse(gunzipSync(readFileSync(resolve(__dirname, `../../public/data/puzzles/t-${t}.json.gz`))).toString('utf8')) as { puzzles: Puzzle[] }).puzzles;
  it('a ogni livello ce ne sono quanti chiesti, del tema, senza ripetere i risolti', () => {
    const file = tema('mateIn2');
    for (const livello of [1, 2, 3, 4, 5] as const) {
      const scelti = scegliEsercizi(file, livello, new Map(), 5);
      expect(scelti).toHaveLength(5);
      const dopo = scegliEsercizi(file, livello, new Map(scelti.map((p) => [p.id, 'risolto' as const])), 5);
      expect(dopo.some((p) => scelti.includes(p))).toBe(false);
    }
  });
  it('un esercizio di matto si risolve dando matto, promozione compresa', () => {
    const p = tema('mateIn1').find((x) => x.moves[1]!.length === 5 && x.moves[1]!.endsWith('q'))
      ?? tema('mateIn1')[0]!;
    const s = iniziaPuzzle(p)!;
    const r = giocaPuzzle(s, s.soluzione[0]!);
    expect(r.tipo).toBe('risolto');
    expect(r.tipo === 'risolto' && caricaPosizione(r.fenDopoMossa).isCheckmate()).toBe(true);
  });
});
