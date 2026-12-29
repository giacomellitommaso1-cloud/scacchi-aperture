// V15 su una partita finta (mosse legali, punteggi inventati solo per il test).
import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { positionKey } from '../../../src/core/chess';
import type { Evaluation, GuessGame, Opening } from '../../../src/core/model';
import { ctxProva } from './contesto-prova';
import { v15Maestri } from './v15-maestri';
import { controllaCreditiCondivisione } from './v12-crediti';

const CICLO = ['Nf3', 'Nc6', 'Ng1', 'Nb8'];
const chess = new Chess();
const moves = ['e4', 'c5', ...Array.from({ length: 40 }, (_, i) => CICLO[i % 4]!)].map((s) => chess.move(s).lan);
const fenA = (ply: number): string => {
  const c = new Chess();
  for (const m of moves.slice(0, ply)) c.move(m);
  return c.fen();
};
const apertura: Opening = { id: 'o1', eco: 'B20', name: 'Prova', family: 'Prova', uci: ['e2e4'], key: positionKey(fenA(1)), firstMove: 'e2e4', src: 'S1' };
const valutazione = (fen: string, multipv: number, prima?: string): Evaluation => {
  const legali = new Chess(fen).moves({ verbose: true }).map((m) => m.lan);
  const ordine = prima ? [prima, ...legali.filter((m) => m !== prima)] : legali;
  const segno = fen.split(' ')[1] === 'w' ? 1 : -1;
  return { src: 'S3', depth: 20, multipv, pvs: ordine.slice(0, multipv).map((m, i) => ({ moves: [m], cp: segno * (50 - 40 * i) })) };
};
const partita = (): GuessGame => ({
  id: 'AbCdEf12', src: 'B1', url: 'https://example.invalid/r/AbCdEf12', whiteElo: 2600, blackElo: 2550, event: 'Prova', date: '2026.01.01',
  opening: 'o1', winner: 'w', moves, finalEval: { src: 'S3', depth: 20, multipv: 1, pvs: [{ moves: [new Chess(fenA(moves.length)).moves({ verbose: true })[0]!.lan], cp: 400 }] },
  questions: [{ ply: 10, eval: valutazione(fenA(10), 5, moves[10]) }],
});

const esegui = (g: GuessGame, indice: Record<string, unknown> = {}) => {
  const { id, url, whiteElo, blackElo, event, date, opening, winner } = g;
  return v15Maestri.esegui(ctxProva({
    'public/data/openings.json.gz': { openings: [apertura] },
    'public/data/rep/w-prova.json.gz': { tree: { key: 'Prova', color: 'w', nodes: [] } },
    'public/data/maestri/g-0.json.gz': { formatVersion: 1, games: [g] },
    'public/data/maestri/index.json.gz': {
      formatVersion: 1, license: 'CC-BY-SA-4.0',
      games: [{ id, url, whiteElo, blackElo, event, date, opening, winner, file: 'g-0', family: 'Prova', questions: g.questions.length, ...indice }],
    },
  }));
};
const motivi = (g: GuessGame, indice?: Record<string, unknown>): string => esegui(g, indice).scarti.map((s) => s.motivo).join(' | ');

describe('V15', () => {
  it('accetta una partita corretta', () => {
    expect(motivi(partita())).toBe('');
    expect(esegui(partita()).controllati).toBe(1);
  });
  it.each([
    ['profondità', (g: GuessGame) => { g.questions[0]!.eval.depth = 17; }, /profondità/],
    ['vantaggio finale', (g: GuessGame) => { g.finalEval!.pvs[0]!.cp = 100; }, /vantaggio finale/],
    ['finestra', (g: GuessGame) => { g.questions[0]!.ply = 2; }, /finestra/],
    ['numero di linee', (g: GuessGame) => { g.questions[0]!.eval.pvs.pop(); }, /numero di linee/],
    ['played superfluo', (g: GuessGame) => { g.questions[0]!.played = valutazione(fenA(11), 1); }, /non serve/],
    ['mossa debole', (g: GuessGame) => { g.questions[0]!.eval = valutazione(fenA(10), 5, 'd2d4'); }, /perde troppo/],
    ['Elo', (g: GuessGame) => { g.blackElo = 2400; }, /Elo/],
    ['apertura', (g: GuessGame) => { g.opening = 'altra'; }, /apertura/],
  ])('scarta: %s', (_nome, rompi, atteso) => {
    const g = partita();
    rompi(g);
    expect(motivi(g)).toMatch(atteso);
  });
  it('scarta un indice che non coincide', () => {
    expect(motivi(partita(), { questions: 3 })).toMatch(/non coincide/);
  });
  it('senza file non controlla nulla', () => {
    expect(v15Maestri.esegui(ctxProva({})).scarti).toEqual([]);
  });
});

describe('V12: fonti CC BY-SA', () => {
  const fonti = [{ kind: 'lichess-broadcast', license: 'CC-BY-SA-4.0' }];
  it('chiede voce, linkLicenza e «Modifiche»', () => {
    expect(controllaCreditiCondivisione({ fonti: [] }, fonti)).toHaveLength(1);
    expect(controllaCreditiCondivisione({ fonti: [{ id: 'lichess-broadcast', uso: 'x' }] }, fonti)).toHaveLength(2);
    expect(controllaCreditiCondivisione({ fonti: [{ id: 'lichess-broadcast', uso: 'Modifiche: x', linkLicenza: 'https://creativecommons.org/licenses/by-sa/4.0/' }] }, fonti)).toEqual([]);
  });
});
