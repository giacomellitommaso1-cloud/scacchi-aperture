// Test del controllo indipendente delle spiegazioni dei puzzle (V1-072). Le spiegazioni vere sono generate dal codice dell'app;
// quelle false sono alterate a mano, con un solo difetto per volta: ogni difetto deve dare il suo motivo.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadLexicon, spiegaPuzzle } from '../../../src/core/explain';
import type { Explanation, Puzzle, SourceRef } from '../../../src/core/model';
import { registryFrom } from '../../../src/core/model';
import { composizione, controllaPuzzleIndipendente, giocaSequenza, guadagnoPrudente, nomeProvato, quantitaCitata } from './puzzle-indipendente';

const TEAM: SourceRef = { id: 'team-text', kind: 'team-text', url: 'https://example.org/team', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0', params: { author: 'team' } };
const PUZ_SRC: SourceRef = { id: 'lichess-puzzles', kind: 'lichess-puzzles', url: 'https://database.lichess.org/lichess_db_puzzle.csv.zst', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0-1.0', params: {} };
const LESSICO = loadLexicon(JSON.parse(readFileSync(join(__dirname, '../../../data/manual/lessico-giudizi.json'), 'utf8')), { sources: registryFrom([TEAM, PUZ_SRC]) });

const base = { rating: 800, rd: 80, popularity: 100, plays: 1000, openingTags: [], families: [], rowHash: 'x', src: 'lichess-puzzles' };
const pz = (id: string, fen: string, moves: string[], themes: string[]): Puzzle => ({ id, fen, moves, themes, ...base });
// Righe vere dell'archivio (come in src/core/explain/puzzle.test.ts): matto in 1, forchetta, e un puzzle con un pezzo catturato.
const MATTO1 = pz('V91TC', '1r2R1k1/p4ppp/8/3p1P2/QP3q2/2B5/P1P3Pn/6K1 b - - 1 29', ['b8e8', 'a4e8'], ['endgame', 'mate', 'mateIn1', 'oneMove']);
const FORCHETTA = pz('lCNWs', 'r7/r6k/2p2ppp/np1p4/3P4/1qN1P2P/2Q2PP1/R1R3K1 w - - 0 31', ['c2b3', 'a5b3', 'a1a7', 'a8a7'], ['advantage', 'fork', 'middlegame', 'short']);
// Posizione costruita per il materiale: la donna prende il cavallo in d5 (3 punti), nessuna risposta che recuperi.
const SICURO = pz('t2', '6k1/p4r2/8/3n4/8/8/8/3Q2K1 b - - 0 1', ['a7a6', 'd1d5', 'g8g7', 'd5b3'], ['advantage']);

/** La spiegazione che l'app genera per il puzzle (fallisce se non c'è: il test non deve partire da un caso vuoto). */
function spiegazioneDi(p: Puzzle): Explanation {
  const x = spiegaPuzzle(p, LESSICO);
  if (!x) throw new Error(`nessuna spiegazione per il puzzle ${p.id}`);
  return x;
}

/** Copia della spiegazione con un campo cambiato (nessuna modifica all'originale). */
const con = (x: Explanation, mod: Partial<Explanation>): Explanation => ({ ...x, ...mod });

describe('controllo indipendente delle spiegazioni dei puzzle (V1-072)', () => {
  it('le spiegazioni generate dal codice dell\'app passano il controllo indipendente', () => {
    for (const p of [MATTO1, FORCHETTA, SICURO]) {
      expect(controllaPuzzleIndipendente(p, spiegazioneDi(p)), p.id).toEqual([]);
    }
  });

  it('una mossa illegale nel testo è scartata', () => {
    const x = spiegazioneDi(SICURO);
    const bugiarda = con(x, { deep: x.deep.replace('d5b3', 'd5b2') });
    expect(controllaPuzzleIndipendente(SICURO, bugiarda).some((m) => /linea non legale/.test(m))).toBe(true);
  });

  it('un matto falso (la soluzione non finisce in matto) è scartato', () => {
    const x = spiegazioneDi(FORCHETTA);
    const n = x.facts.length + 1;
    const falsa = con(x, {
      facts: [...x.facts, { type: 'matto', base: x.pos, side: 'w', inN: 1, puzzleId: FORCHETTA.id }],
      deep: `${x.deep} Il Bianco può dare matto in una mossa [[f:${n}]].`,
    });
    expect(controllaPuzzleIndipendente(FORCHETTA, falsa).some((m) => /non finisce con scacco matto/.test(m))).toBe(true);
  });

  it('un matto con il numero di mosse sbagliato è scartato', () => {
    const x = spiegazioneDi(MATTO1);
    const bugiarda = con(x, { base: x.base.replace('in una mossa', 'in due mosse'), deep: x.deep.replace('in una mossa', 'in due mosse') });
    expect(bugiarda.deep).toMatch(/in due mosse/);
    expect(controllaPuzzleIndipendente(MATTO1, bugiarda).some((m) => /il matto è in due/.test(m))).toBe(true);
  });

  it('materiale gonfiato (più punti del saldo prudente) è scartato', () => {
    const x = spiegazioneDi(SICURO);
    const gonfiata = con(x, {
      facts: x.facts.map((f) => (f.type === 'materiale' ? { ...f, points: f.points + 2 } : f)),
    });
    const motivi = controllaPuzzleIndipendente(SICURO, gonfiata);
    expect(motivi.some((m) => /saldo prudente/.test(m))).toBe(true);
  });

  it('una soluzione diversa da quella dell\'archivio è scartata', () => {
    const cambiato = pz('t2', SICURO.fen, ['a7a6', 'd1d5', 'g8g7', 'd5c4'], []);
    const x = spiegazioneDi(SICURO);
    const motivi = controllaPuzzleIndipendente(cambiato, x);
    expect(motivi.some((m) => /non è la soluzione dell'archivio/.test(m))).toBe(true);
  });

  it('il lato sbagliato in una frase sul materiale è scartato', () => {
    const x = spiegazioneDi(SICURO);
    const bugiarda = con(x, { base: x.base.replace('il Bianco', 'il Nero'), deep: x.deep.replace(/il Bianco/g, 'il Nero') });
    expect(controllaPuzzleIndipendente(SICURO, bugiarda).some((m) => /lato sbagliato|chi risolve/.test(m))).toBe(true);
  });

  it('un tema che non è del puzzle è scartato', () => {
    const x = spiegazioneDi(FORCHETTA);
    const falsa = con(x, { facts: x.facts.map((f) => (f.type === 'tema' ? { ...f, theme: 'mate' } : f)) });
    expect(controllaPuzzleIndipendente(FORCHETTA, falsa).some((m) => /non è tra i temi/.test(m))).toBe(true);
  });

  it('una frase sul materiale senza il fatto è scartata', () => {
    const x = spiegazioneDi(SICURO);
    const senza = con(x, { facts: x.facts.filter((f) => f.type !== 'materiale') });
    expect(controllaPuzzleIndipendente(SICURO, senza).some((m) => /frase sul materiale senza/.test(m))).toBe(true);
  });

  it('una posizione spiegata diversa da quella mostrata è scartata', () => {
    const x = spiegazioneDi(SICURO);
    expect(controllaPuzzleIndipendente(SICURO, con(x, { pos: FORCHETTA.fen.split(' ').slice(0, 4).join(' ') }))).toContain('la posizione spiegata non è quella mostrata del puzzle');
  });

  it('la fonte della spiegazione diversa da quella del puzzle è scartata', () => {
    const x = spiegazioneDi(SICURO);
    expect(controllaPuzzleIndipendente(SICURO, con(x, { src: ['altra-fonte'] })).some((m) => /fonte della spiegazione/.test(m))).toBe(true);
  });

  it('il puzzle senza soluzione valida non ha spiegazioni da controllare', () => {
    expect(controllaPuzzleIndipendente(pz('x', SICURO.fen, ['a7a6'], []), spiegazioneDi(SICURO))[0]).toMatch(/meno di due mosse/);
  });
});

describe('quantità di materiale nel testo', () => {
  it('riconosce i nomi dei pezzi e l\'equivalente in pedoni', () => {
    expect(quantitaCitata('il Bianco vince un pedone')).toEqual({ punti: 1, nome: { classi: ['p'], n: 1 } });
    expect(quantitaCitata('il Nero vince una torre')).toEqual({ punti: 5, nome: { classi: ['r'], n: 1 } });
    expect(quantitaCitata('il Bianco vince la donna')).toEqual({ punti: 9, nome: { classi: ['q'], n: 1 } });
    expect(quantitaCitata('il Bianco vince due pezzi')).toEqual({ punti: 6, nome: { classi: ['n', 'b'], n: 2 } });
    expect(quantitaCitata('il Bianco guadagna materiale, l\'equivalente di tre pedoni')).toEqual({ punti: 3 });
    expect(quantitaCitata('il Bianco vince qualcosa')).toBeUndefined();
  });
});

describe('nomi dei pezzi e saldo prudente', () => {
  it('un nome vale solo se la soluzione cattura esattamente quei pezzi', () => {
    const mostrata = giocaSequenza(SICURO.fen, [SICURO.moves[0]!]);
    if (!mostrata.ok) throw new Error(mostrata.motivo);
    const c = composizione(mostrata.fen, SICURO.moves.slice(1), 'w');
    expect(c).toEqual({ catture: { n: 1 }, perdite: 0, promozioni: 0 });
    expect(nomeProvato({ classi: ['n', 'b'], n: 1 }, c)).toBe(true);
    expect(nomeProvato({ classi: ['r'], n: 1 }, c)).toBe(false);
    expect(nomeProvato({ classi: ['n', 'b'], n: 1 }, { ...c, perdite: 1 })).toBe(false);
    expect(nomeProvato({ classi: ['n', 'b'], n: 1 }, { ...c, promozioni: 1 })).toBe(false);
  });

  it('il saldo prudente è quello della soluzione dopo la risposta peggiore', () => {
    const mostrata = giocaSequenza(SICURO.fen, [SICURO.moves[0]!]);
    if (!mostrata.ok) throw new Error(mostrata.motivo);
    const fin = giocaSequenza(mostrata.fen, SICURO.moves.slice(1));
    if (!fin.ok) throw new Error(fin.motivo);
    expect(guadagnoPrudente(mostrata.fen, fin.fen, 'w')).toBe(3);
  });
});
