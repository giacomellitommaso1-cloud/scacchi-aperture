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

const esegui = (g: GuessGame, indice: Record<string, unknown> = {}, partite: GuessGame[] = [g]) => {
  const { id, url, whiteElo, blackElo, event, date, opening, winner } = g;
  return v15Maestri.esegui(ctxProva({
    'public/data/openings.json.gz': { openings: [apertura] },
    'public/data/rep/w-prova.json.gz': { tree: { key: 'Prova', color: 'w', nodes: [] } },
    'public/data/maestri/g-0.json.gz': { formatVersion: 1, games: partite },
    'public/data/maestri/index.json.gz': {
      formatVersion: 1, license: 'CC-BY-SA-4.0',
      games: [{ id, url, whiteElo, blackElo, event, date, opening, winner, file: 'g-0', family: 'Prova', questions: g.questions.length, plies: g.questions.map((q) => q.ply), ...indice }],
    },
  }));
};
const fenDi = (lista: readonly string[], ply: number): string => {
  const c = new Chess();
  for (const m of lista.slice(0, ply)) c.move(m);
  return c.fen();
};
const uci = (san: readonly string[]): string[] => {
  const c = new Chess();
  return san.map((s) => c.move(s).lan);
};
const giro = (n: number): string[] => Array.from({ length: n }, (_, i) => CICLO[i % 4]!);
// Matto del barbiere dopo 40 semimosse di andirivieni: il Nero è mattato.
const partitaMatto = (): GuessGame => {
  const lista = uci(['e4', 'e5', ...giro(40), 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#']);
  const g: GuessGame = { ...partita(), moves: lista, questions: [{ ply: 10, eval: valutazione(fenDi(lista, 10), 5, lista[10]) }] };
  delete g.finalEval;
  return g;
};
// Dopo 3.f3 d6 4.Kf2 Qh4+ il Bianco è sotto scacco con poche risposte.
const partitaPocheMosse = (): GuessGame => {
  const donna = Array.from({ length: 8 }, (_, i) => ['Nc3', 'Nc6', 'Nb1', 'Nb8'][i % 4]!);
  const lista = uci(['e4', 'e5', ...donna, 'f3', 'd6', 'Kf2', 'Qh4+', 'g3', 'Qe7', ...Array.from({ length: 28 }, (_, i) => ['Nc3', 'Nc6', 'Nb1', 'Nb8'][i % 4]!)]);
  const ply = 14;
  const legali = new Chess(fenDi(lista, ply)).moves().length;
  const fine = fenDi(lista, lista.length);
  return {
    ...partita(), moves: lista,
    finalEval: { src: 'S3', depth: 20, multipv: 1, pvs: [{ moves: [new Chess(fine).moves({ verbose: true })[0]!.lan], cp: 400 }] },
    questions: [{ ply, eval: valutazione(fenDi(lista, ply), Math.min(5, legali), lista[ply]) }],
  };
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
  it('accetta `played` per una mossa della partita fuori dalle linee', () => {
    const g = partita();
    // Cinque mosse diverse da quella giocata; la ricerca separata sta sotto l'ultima linea (50, 49, 48, 47, 46 per il Bianco).
    const altre = new Chess(fenA(10)).moves({ verbose: true }).map((m) => m.lan).filter((m) => m !== moves[10]).slice(0, 5);
    g.questions[0]!.eval = { src: 'S3', depth: 20, multipv: 5, pvs: altre.map((m, i) => ({ moves: [m], cp: 50 - i })) };
    g.questions[0]!.played = valutazione(fenA(11), 1);
    g.questions[0]!.played!.pvs[0]!.cp = 45;
    expect(motivi(g)).toBe('');
    g.questions[0]!.played!.pvs[0]!.cp = 90;
    expect(motivi(g)).toMatch(/si contraddicono/);
    delete g.questions[0]!.played;
    expect(motivi(g)).toMatch(/mancante/);
  });
  it('accetta il vincitore Nero', () => {
    const g = partita();
    g.winner = 'b';
    g.finalEval!.pvs[0]!.cp = -400;
    g.questions = [{ ply: 11, eval: valutazione(fenA(11), 5, moves[11]) }];
    expect(motivi(g)).toBe('');
  });
  it('partita finita con matto: senza finalEval, e il mattato non può essere il vincitore', () => {
    const g = partitaMatto();
    expect(motivi(g)).toBe('');
    expect(motivi({ ...g, finalEval: partita().finalEval! })).toMatch(/finalEval presente/);
    expect(motivi({ ...g, winner: 'b', questions: [{ ply: 11, eval: valutazione(fenDi(g.moves, 11), 5, g.moves[11]) }] })).toMatch(/subisce il matto/);
  });
  it('poche mosse legali: `multipv` è il loro numero, non 5', () => {
    // Posizione con il Bianco sotto scacco.
    const g = partitaPocheMosse();
    const q = g.questions[0]!;
    const legali = new Chess(fenDi(g.moves, q.ply)).moves().length;
    expect(legali).toBeLessThan(5);
    expect(q.eval).toMatchObject({ multipv: legali });
    expect(motivi(g)).toBe('');
    q.eval.multipv = 5;
    expect(motivi(g)).toMatch(/numero di linee/);
  });
  it('scarta una partita doppia', () => {
    const g = partita();
    expect(esegui(g, {}, [g, g]).scarti.map((s) => s.motivo).join(' | ')).toMatch(/partita doppia/);
  });
  it('il manifest prevede le partite: zero partite o file assenti non passano', () => {
    const manifest = { files: [{ path: 'maestri/index.json.gz' }, { path: 'maestri/g-0.json.gz' }] };
    const senza = v15Maestri.esegui(ctxProva({ 'public/data/manifest.json': manifest }));
    expect(senza.scarti).toHaveLength(2);
    const vuoto = v15Maestri.esegui(ctxProva({
      'public/data/manifest.json': manifest,
      'public/data/maestri/g-0.json.gz': { games: [] }, 'public/data/maestri/index.json.gz': { games: [] },
    }));
    expect((vuoto as { scarti: { motivo: string }[] }).scarti.map((s) => s.motivo).join()).toMatch(/nessuna/);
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
