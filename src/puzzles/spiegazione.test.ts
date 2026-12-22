// La spiegazione di un puzzle viene solo dai fatti verificati sulla soluzione dell'archivio.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadLexicon, verifyExplanation } from '../core/explain';
import type { Puzzle } from '../core/model';
import { registryFrom } from '../core/model';
import { datiPuzzle, fattiDelPuzzle, spiegaPuzzle } from './spiegazione';

const TEAM = { id: 'team-text', kind: 'team-text', url: 'https://example.org/team', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0', params: { author: 'team' } } as const;
const LESSICO = loadLexicon(JSON.parse(readFileSync(join(__dirname, '../../data/manual/lessico-giudizi.json'), 'utf8')), { sources: registryFrom([TEAM]) });

const base = { rating: 800, rd: 80, popularity: 100, plays: 1000, openingTags: [], families: [], rowHash: 'x', src: 'lichess-puzzles' };
const pz = (id: string, fen: string, moves: string[], themes: string[]): Puzzle => ({ id, fen, moves, themes, ...base });
const MATTO1 = pz('V91TC', '1r2R1k1/p4ppp/8/3p1P2/QP3q2/2B5/P1P3Pn/6K1 b - - 1 29', ['b8e8', 'a4e8'], ['endgame', 'mate', 'mateIn1', 'oneMove']);
const FORCHETTA = pz('lCNWs', 'r7/r6k/2p2ppp/np1p4/3P4/1qN1P2P/2Q2PP1/R1R3K1 w - - 0 31', ['c2b3', 'a5b3', 'a1a7', 'a8a7'], ['advantage', 'fork', 'middlegame', 'short']);
const PROMO = pz('l3oYI', '3r4/1Bb5/2P3k1/p4p2/P1RB4/3p4/3P2p1/3K1rR1 w - - 2 40', ['g1f1', 'g2f1q'], ['mate', 'mateIn1', 'promotion']);

describe('fatti del puzzle', () => {
  it('soluzione, matto, materiale e tema dalla linea dell\'archivio', () => {
    const f = fattiDelPuzzle(MATTO1)!;
    expect(f.soluzione).toMatchObject({ type: 'soluzione', puzzleId: 'V91TC', line: ['a4e8'], src: 'lichess-puzzles' });
    expect(f.matto).toMatchObject({ side: 'w', inN: 1, puzzleId: 'V91TC' });
    expect(f.materiale).toBeUndefined(); // la soluzione finisce con il matto: niente frase sul materiale
    const g = fattiDelPuzzle(FORCHETTA)!;
    expect(g.tema).toMatchObject({ theme: 'fork' });
    expect(g.matto).toBeUndefined();
  });
  it('senza matto il materiale c\'è, con soluzione che non finisce in matto', () => {
    const f = fattiDelPuzzle(pz('t0', '6k1/p4r2/8/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6', 'd1d5', 'g8g7', 'd5b3'], []))!;
    expect(f.materiale).toMatchObject({ side: 'w', points: 3 });
  });
  it('ultima mossa tranquilla che lascia un pezzo in presa: nessun fatto sul materiale', () => {
    const t = pz('t1', '6k1/p4r2/8/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6', 'd1d5', 'g8g7', 'd5d7'], []);
    expect(fattiDelPuzzle(t)!.materiale).toBeUndefined();
    const spiegazione = spiegaPuzzle(t, LESSICO);
    expect(spiegazione?.deep ?? '').not.toMatch(/vince/);
    const sicuro = pz('t2', '6k1/p4r2/8/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6', 'd1d5', 'g8g7', 'd5b3'], []);
    expect(fattiDelPuzzle(sicuro)!.materiale).toMatchObject({ points: 3 });
  });
  it('una soluzione illegale non dà nessun fatto', () => {
    expect(fattiDelPuzzle(pz('x', MATTO1.fen, ['b8e8', 'a4a9'], []))).toBeNull();
  });
});

describe('spiegazione della soluzione', () => {
  it('con matto: la verifica del testo passa e dice «La soluzione è»', () => {
    const x = spiegaPuzzle(MATTO1, LESSICO)!;
    expect(x).not.toBeNull();
    expect(verifyExplanation(x, datiPuzzle(MATTO1), LESSICO).issues).toEqual([]);
    expect(x.deep).toMatch(/La soluzione (del puzzle )?è \[\[l:P:a4e8\]\]/);
    expect(x.deep).toMatch(/matto in una mossa/);
    expect(x.src).toEqual(['lichess-puzzles']);
  });
  it('con tema e senza giudizi: solo frasi verificate', () => {
    const x = spiegaPuzzle(FORCHETTA, LESSICO)!;
    expect(x.deep).toMatch(/forchetta/);
    expect(x.deep).not.toMatch(/matto|vince|perde/i);
  });
  it('promozione: nessun nome di pezzo non provato', () => {
    const x = spiegaPuzzle(PROMO, LESSICO)!;
    expect(x.deep).toMatch(/\[\[l:P:g2f1q\]\]/);
    expect(x.deep).not.toMatch(/vince (un|una|la) /);
  });
  it('senza una soluzione legale: analisi non disponibile (null)', () => {
    expect(spiegaPuzzle(pz('x', MATTO1.fen, ['b8e8'], ['fork']), LESSICO)).toBeNull();
  });
});
