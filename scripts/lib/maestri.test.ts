// Logica di data:maestri. Partite, nomi e punteggi qui sono finti: servono solo a provare i criteri.
import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { positionKey } from '../../src/core/chess';
import type { Evaluation } from '../../src/core/model/types';
import {
  accorciaEval, conteggiVuoti, filtra, intestazioni, mossaSolida, mosseSan, ordinaCandidate, partitePgn, punteggioPartita, scegli, semimosseDaChiedere,
  semimosseNegliAlberi, senzaDoppioni, servonoPiuLinee, fensDi,
} from './maestri';
import type { Ammessa } from './maestri';
import { scegliLinee } from './stockfish';

const CICLO = ['Nf3', 'Nc6', 'Ng1', 'Nb8'];
const SAN = ['e4', 'c5', ...Array.from({ length: 40 }, (_, i) => CICLO[i % 4]!)];
const testata = (extra: Record<string, string> = {}): string =>
  Object.entries({
    Event: 'Prova', Result: '1-0', Date: '2026.01.02', White: 'Uno, A', Black: 'Due, B', WhiteElo: '2600', BlackElo: '2550',
    WhiteTitle: 'GM', BlackTitle: 'GM', BroadcastName: 'Torneo di prova', GameURL: 'https://example.invalid/round/AbCdEf12', ...extra,
  }).map(([k, v]) => `[${k} "${v}"]`).join('\n');
const pgn = (extra: Record<string, string> = {}, orologio = '1:30:00', mosse = SAN): string =>
  `${testata(extra)}\n\n${mosse.map((s, i) => `${i % 2 === 0 ? `${i / 2 + 1}. ` : ''}${s}${i === 2 ? '?! (2. d4 $1 (2. c3))' : ''} { [%eval 0.1] [%clk ${orologio}] }`).join(' ')} 1-0`;

describe('lettura del PGN', () => {
  it('divide le partite', async () => {
    const out: string[] = [];
    for await (const g of partitePgn(`${pgn()}\n\n${pgn()}`.split('\n'))) out.push(g);
    expect(out).toHaveLength(2);
    expect(intestazioni(out[1]!)['White']).toBe('Uno, A');
  });
  it('toglie commenti, varianti, giudizi e numeri', () => {
    expect(mosseSan(pgn())).toEqual(SAN);
  });
});

describe('filtri', () => {
  it('una partita che passa tutto', () => {
    const n = conteggiVuoti();
    const c = filtra(pgn(), n)!;
    expect(c).toMatchObject({ id: 'AbCdEf12', winner: 'w', whiteElo: 2600, event: 'Torneo di prova' });
    expect(c.moves.slice(0, 3)).toEqual(['e2e4', 'c7c5', 'g1f3']);
    expect(n).toMatchObject({ tutte: 1, standard: 1, vincitore: 1, elo: 1, gm: 1, cadenza: 1, mosse: 1, illeggibili: 0 });
  });
  it.each([
    ['patta', { Result: '1/2-1/2' }, '1:30:00', 'standard'],
    ['Elo', { BlackElo: '2499' }, '1:30:00', 'vincitore'],
    ['titolo', { BlackTitle: 'IM' }, '1:30:00', 'elo'],
    ['orologio', {}, '0:15:00', 'gm'],
  ])('si ferma al passo giusto: %s', (_nome, extra, orologio, ultimo) => {
    const n = conteggiVuoti();
    expect(filtra(pgn(extra as Record<string, string>, orologio), n)).toBeNull();
    const passi = ['tutte', 'standard', 'vincitore', 'elo', 'gm', 'cadenza', 'mosse'] as const;
    expect(passi.filter((p) => n[p] === 1).at(-1)).toBe(ultimo);
  });
  it('partita troppo corta, mossa illegale, nome mancante', () => {
    expect(filtra(pgn({}, '1:30:00', SAN.slice(0, 30)), conteggiVuoti())).toBeNull();
    const n = conteggiVuoti();
    expect(filtra(pgn({}, '1:30:00', ['e4', 'e4']), n)).toBeNull();
    expect(n.illeggibili).toBe(1);
    expect(filtra(pgn({ White: '?' }), conteggiVuoti())!.white).toBeUndefined();
  });
});

const ammessa = (id: string, o: Partial<Ammessa> = {}): Ammessa => ({
  id, url: `https://example.invalid/${id}`, whiteElo: 2600, blackElo: 2600, event: 'x', date: '2026.01.01', winner: 'w', moves: [id],
  family: 'F', opening: 'o', semimosseNome: 2, albero: 0, ...o,
});

describe('scelta', () => {
  it('ordine: alberi, Elo più basso dei due, id', () => {
    const l = [ammessa('c'), ammessa('b'), ammessa('a', { blackElo: 2500 }), ammessa('z', { albero: 4 })];
    expect(ordinaCandidate(l).map((c) => c.id)).toEqual(['z', 'b', 'c', 'a']);
  });
  it('tetto per famiglia e colore, scarti e massimo', () => {
    const l = Array.from({ length: 30 }, (_, i) => ammessa(`p${i}`, { family: i < 20 ? 'F' : 'G' }));
    expect(scegli(l, () => 'da-fare')).toHaveLength(12 + 10);
    expect(scegli(l, (c) => (c.id === 'p0' ? 'no' : 'si')).map((c) => c.id)).toContain('p12');
    expect(scegli(l, () => 'si', 3)).toHaveLength(3);
  });
  it('doppioni per id o mosse', () => {
    expect(senzaDoppioni([ammessa('a'), ammessa('a'), ammessa('b', { moves: ['a'] })])).toHaveLength(1);
  });
  it('semimosse negli alberi: si contano finché restano nei nodi, al massimo 10', () => {
    const fens = fensDi(filtra(pgn(), conteggiVuoti())!.moves);
    const nodi = (n: number): Set<string> => new Set(fens.slice(1, n + 1).map(positionKey));
    expect(semimosseNegliAlberi(fens, nodi(2))).toBe(2);
    expect(semimosseNegliAlberi(fens, nodi(20))).toBe(10);
    expect(semimosseNegliAlberi(fens, new Set())).toBe(0);
  });
});

describe('finestra delle domande', () => {
  it('dalla sesta mossa, al massimo 20', () => {
    const p = semimosseDaChiedere(80, 'w', 4);
    expect([p[0], p.at(-1), p.length]).toEqual([10, 48, 20]);
    expect(semimosseDaChiedere(80, 'b', 4)[0]).toBe(11);
  });
  it('dopo l\'ultima posizione con nome, mai oltre la dodicesima', () => {
    expect(semimosseDaChiedere(80, 'w', 15)[0]).toBe(16);
    expect(semimosseDaChiedere(80, 'b', 15)[0]).toBe(15);
    expect(semimosseDaChiedere(80, 'w', 60)[0]).toBe(22);
  });
});

describe('punteggi', () => {
  const fen = new Chess().fen();
  const ev = (...v: [string, number][]): Evaluation => ({ src: 's', depth: 20, multipv: v.length, pvs: v.map(([m, cp]) => ({ moves: [m], cp })) });
  it('mossa solida entro 50 cp, anche da `played`', () => {
    expect(mossaSolida(fen, 'd2d4', { eval: ev(['e2e4', 40], ['d2d4', -10]) })).toBe(true);
    expect(mossaSolida(fen, 'd2d4', { eval: ev(['e2e4', 40], ['d2d4', -11]) })).toBe(false);
    expect(mossaSolida(fen, 'a2a3', { eval: ev(['e2e4', 40]), played: ev(['e7e5', 0]) })).toBe(true);
    expect(mossaSolida(fen, 'a2a3', { eval: ev(['e2e4', 40]) })).toBe(false);
  });
  it('secondo passaggio solo se l\'ultima linea è ancora buona', () => {
    expect(servonoPiuLinee(fen, 'e2e4', { eval: ev(['e2e4', 40], ['d2d4', 35]) })).toBe(true);
    expect(servonoPiuLinee(fen, 'e2e4', { eval: ev(['e2e4', 40], ['d2d4', 0]) })).toBe(false);
  });
  it('fuori dalle linee la mossa della partita non vale più dell\'ultima', () => {
    const q = { eval: ev(['e2e4', 40], ['d2d4', -15]), played: ev(['e7e5', 10]) };
    expect(punteggioPartita(q, 'a2a3', 'w')).toBe(-15);
    expect(mossaSolida(fen, 'a2a3', q)).toBe(false);
    expect(punteggioPartita({ eval: q.eval, played: ev(['e7e5', -30]) }, 'a2a3', 'w')).toBe(-30);
    // Ultima linea ancora entro la soglia di equivalenza: servono più linee anche se `played` è più alta.
    expect(servonoPiuLinee(fen, 'a2a3', { eval: ev(['e2e4', 40], ['d2d4', -5]), played: ev(['e7e5', 20]) })).toBe(true);
  });
  it('linee ordinate per chi muove e accorciate', () => {
    const lunga = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'b5a4', 'g8f6', 'e1g1', 'f8e7'];
    const e = accorciaEval({ src: 'x', depth: 20, multipv: 2, pvs: [{ moves: lunga, cp: 10 }, { moves: lunga, cp: 50 }] }, fen, 5, 's');
    expect(e.pvs.map((p) => [p.cp, p.moves.length])).toEqual([[50, 8], [10, 4]]);
    expect(e).toMatchObject({ src: 's', multipv: 5 });
  });
});

describe('linee del motore', () => {
  it('non accetta due linee con la stessa prima mossa: usa la profondità precedente', () => {
    const riga = (depth: number, multipv: number, mossa: string) => ({ depth, multipv, cp: 0, nodes: depth, pv: [mossa] });
    const scelte = scegliLinee([riga(18, 1, 'e2e4'), riga(18, 2, 'd2d4'), riga(19, 1, 'd2d4'), riga(19, 2, 'd2d4')], 2, true)!;
    expect(scelte.depth).toBe(18);
  });
});
