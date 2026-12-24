// Quali file si leggono e quanti: con l'indice si scelgono solo i file con puzzle della difficoltà richiesta, e si leggono il minimo.
import { describe, expect, it } from 'vitest';
import type { Puzzle } from '../core/model';
import { fileDaLeggere, leggiAncoraVariata, leggiFinoAUnaSerie } from './caricamento';
import { centroDelLivello } from './filtri';
import type { IndicePuzzle, VocePuzzle } from './tipi';

const voce = (file: string, medio: number, extra: Partial<Record<'easy' | 'hard', number>> = {}, livello = '3'): VocePuzzle => ({
  file, count: medio, difficulty: { [livello]: { easy: extra.easy ?? 0, medium: medio, hard: extra.hard ?? 0 } },
});
const indice = (temi: VocePuzzle[], famiglie: VocePuzzle[]): IndicePuzzle => ({
  formatVersion: 1, src: 'x',
  themes: temi.map((t) => ({ ...t, theme: t.file.slice(2) })),
  families: famiglie.map((f) => ({ ...f, family: f.file.slice(2), id: f.file.slice(2) })),
});

/** Puzzle del livello 3 in fascia Media; la FEN è valida e la soluzione legale (matto in 1 della posizione di prova). */
const centro = centroDelLivello(3);
const pz = (id: string): Puzzle => ({
  id, fen: '1r2R1k1/p4ppp/8/3p1P2/QP3q2/2B5/P1P3Pn/6K1 b - - 1 29', moves: ['b8e8', 'a4e8'], rating: centro, rd: 80,
  popularity: 90, plays: 500, themes: [], openingTags: [], families: [], rowHash: 'x', src: 'lichess-puzzles',
});
const lettoreFinto = (per: Record<string, number>) => {
  const lette: string[] = [];
  return {
    lette,
    file: async (nome: string) => { lette.push(nome); return { formatVersion: 1, puzzles: Array.from({ length: per[nome] ?? 0 }, (_, i) => pz(`${nome}-${i}`)) }; },
  };
};

describe('fileDaLeggere', () => {
  it('«Qualsiasi apertura»: solo i temi con puzzle della difficoltà, i più ricchi per primi; le famiglie vengono dopo', () => {
    const i = indice([voce('t-fork', 2), voce('t-pin', 0), voce('t-skewer', 9)], [voce('f-sicilian', 50)]);
    expect(fileDaLeggere(i, { apertura: null }, 3, 'medio')).toEqual(['t-skewer', 't-fork', 'f-sicilian']);
  });
  it('i temi non coprono la fascia (livelli alti): si passa alle famiglie, senza quelle vuote', () => {
    const i = indice([voce('t-fork', 1)], [voce('f-a', 4), voce('f-b', 0), voce('f-c', 7)]);
    expect(fileDaLeggere(i, { apertura: null }, 3, 'medio')).toEqual(['f-c', 'f-a']);
  });
  it('Facile e Difficile guardano i loro conteggi', () => {
    const i = indice([voce('t-fork', 0, { hard: 8 }), voce('t-pin', 0, { easy: 6 })], []);
    expect(fileDaLeggere(i, { apertura: null }, 3, 'difficile')).toEqual(['t-fork']);
    expect(fileDaLeggere(i, { apertura: null }, 3, 'facile')).toEqual(['t-pin']);
  });
  it('una famiglia o le mie aperture: solo quelle famiglie', () => {
    const i = indice([voce('t-fork', 9)], [voce('f-a', 4), voce('f-b', 3), voce('f-c', 7)]);
    expect(fileDaLeggere(i, { apertura: 'b' }, 3, 'medio')).toEqual(['f-b']);
    expect(fileDaLeggere(i, { apertura: null, mie: ['a', 'c'] }, 3, 'medio')).toEqual(['f-c', 'f-a']);
  });
});

describe('leggiFinoAUnaSerie', () => {
  it('si ferma al primo file che basta: gli altri non si leggono', async () => {
    const l = lettoreFinto({ 't-a': 8, 't-b': 8, 't-c': 8 });
    const r = await leggiFinoAUnaSerie(l, ['t-a', 't-b', 't-c'], 3, 'medio', new Map());
    expect(l.lette).toEqual(['t-a']);
    expect(r.grezzi).toHaveLength(8);
    expect(r.rimasti).toEqual(['t-b', 't-c']);
  });
  it('legge uno alla volta solo quanti file servono per arrivare a 5 puzzle', async () => {
    const l = lettoreFinto({ 't-a': 2, 't-b': 2, 't-c': 2, 't-d': 2, 't-e': 2, 't-f': 2, 't-g': 2, 't-h': 2 });
    const r = await leggiFinoAUnaSerie(l, ['t-a', 't-b', 't-c', 't-d', 't-e', 't-f', 't-g', 't-h'], 3, 'medio', new Map());
    expect(l.lette).toEqual(['t-a', 't-b', 't-c']);
    expect(r.grezzi).toHaveLength(6);
    expect(r.rimasti).toHaveLength(5);
  });
  it('«Ancora 5»: con puzzle già letti non rilegge nulla; quando non bastano legge solo il file successivo', async () => {
    const l = lettoreFinto({ 't-a': 7, 't-b': 7 });
    const primo = await leggiFinoAUnaSerie(l, ['t-a', 't-b'], 3, 'medio', new Map());
    const visti = new Set(primo.grezzi.slice(0, 5).map((p) => p.id));
    const secondo = await leggiFinoAUnaSerie(l, primo.rimasti, 3, 'medio', new Map(), visti, primo.grezzi);
    expect(l.lette).toEqual(['t-a', 't-b']); // restano 2 non visti: servono altri puzzle
    const visti2 = new Set(secondo.grezzi.slice(0, 5).map((p) => p.id));
    const terzo = await leggiFinoAUnaSerie(l, secondo.rimasti, 3, 'medio', new Map(), visti2, secondo.grezzi);
    expect(l.lette).toEqual(['t-a', 't-b']);
    expect(terzo.rimasti).toEqual([]);
  });
  it('nessun file: nessun puzzle e nessuna lettura', async () => {
    const l = lettoreFinto({});
    expect((await leggiFinoAUnaSerie(l, [], 3, 'medio', new Map())).grezzi).toEqual([]);
    expect(l.lette).toEqual([]);
  });
});

describe('leggiAncoraVariata', () => {
  it('a ogni «Ancora 5» la serie parte dal file successivo, anche se il primo ha ancora puzzle', async () => {
    const l = lettoreFinto({ 't-a': 12, 't-b': 12, 't-c': 12 });
    const primo = await leggiFinoAUnaSerie(l, ['t-a', 't-b', 't-c'], 3, 'medio', new Map());
    const visti = new Set(primo.grezzi.slice(0, 5).map((p) => p.id));
    const r = await leggiAncoraVariata(l, primo.rimasti, 3, 'medio', new Map(), visti, primo.grezzi);
    expect(l.lette).toEqual(['t-a', 't-b']);
    expect(r.serie).toHaveLength(5);
    expect(r.serie.every((p) => p.id.startsWith('t-b-'))).toBe(true);
    const r2 = await leggiAncoraVariata(l, r.rimasti, 3, 'medio', new Map(), new Set([...visti, ...r.serie.map((p) => p.id)]), r.grezzi);
    expect(r2.serie.every((p) => p.id.startsWith('t-c-'))).toBe(true);
  });
  it('se il file nuovo ha pochi puzzle si completa con quelli già letti; senza file restanti usa i già letti', async () => {
    const l = lettoreFinto({ 't-a': 10, 't-b': 2 });
    const primo = await leggiFinoAUnaSerie(l, ['t-a', 't-b'], 3, 'medio', new Map());
    const visti = new Set(primo.grezzi.slice(0, 5).map((p) => p.id));
    const r = await leggiAncoraVariata(l, primo.rimasti, 3, 'medio', new Map(), visti, primo.grezzi);
    expect(r.serie).toHaveLength(5);
    expect(r.serie.filter((p) => p.id.startsWith('t-b-'))).toHaveLength(2);
    expect(new Set(r.serie.map((p) => p.id)).size).toBe(5);
    const r2 = await leggiAncoraVariata(l, r.rimasti, 3, 'medio', new Map(), new Set([...visti, ...r.serie.map((p) => p.id)]), r.grezzi);
    expect(r2.serie).toHaveLength(2); // i due puzzle rimasti del primo file
  });
});
