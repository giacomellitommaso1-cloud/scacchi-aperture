// Test di data:spiegazioni (V1-023). Le valutazioni e le frequenze sono DATI DI PROVA inventati, solo per le regole del codice.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadLexicon } from '../../src/core/explain';
import { registryFrom } from '../../src/core/model';
import type { Opening, RepertoireTree } from '../../src/core/model';
import { buildTree } from '../../src/core/repertoire';
import type { TreeDataProvider } from '../../src/core/repertoire';
import { fonteTeamText } from './bundle';
import { applicaUci, positionKey } from '../../src/core/chess';
import type { Evaluation, LevelStats, PositionRecord } from '../../src/core/model';
import { applicaNomiItaliani } from './aperture';
import { costruisciSupplemento, leggiSupplemento } from './repertori';
import { linea } from './schede';
import { chiaviDellAlbero, fattiDellaMossa, materialeDellaLinea, spiegaMossa, staticiDellaMossa } from './spiegazioni';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const dopo = (mosse: string[]): string => positionKey(mosse.reduce((f, u) => applicaUci(f, u), `${INIZIO} 0 1`));
const ev = (pvs: [number, string[]][]): Evaluation => ({ src: 'prova', depth: 30, multipv: pvs.length, pvs: pvs.map(([cp, moves]) => ({ cp, moves })) });
const dati = (m: Map<string, PositionRecord>) => ({ position: (k: string) => m.get(k) });

describe('materiale di una linea', () => {
  // Dopo 1.e4 d5: exd5 prende un pedone; la donna lo riprende (saldo di nuovo pari).
  const P = dopo(['e2e4', 'd7d5']);
  it('una presa ricatturata più avanti nella linea non è materiale vinto', () => {
    expect(materialeDellaLinea(P, ev([[120, ['e4d5', 'g8f6', 'b1c3', 'f6d5', 'g1f3']]]))).toBeUndefined();
  });
  it('un guadagno che resta, con valutazione a favore, si riporta con linea e punti', () => {
    // 1.e4 e5 2.Nf3 a6 3.Nxe5: il pedone preso non ha ricatture.
    const Q = dopo(['e2e4', 'e7e5', 'g1f3', 'a7a6']);
    expect(materialeDellaLinea(Q, ev([[120, ['f3e5', 'g8f6', 'b1c3', 'f8e7']]]))).toEqual({ line: ['f3e5'], side: 'w', points: 1 });
  });
  it('se la presa si può ancora riprendere (anche se la linea non lo fa) la quantità non si dice', () => {
    expect(materialeDellaLinea(P, ev([[120, ['e4d5', 'g8f6', 'b1c3', 'c7c6']]]))).toBeUndefined();
  });
  it('lo stesso guadagno con posizione pari (compenso) non si riporta', () => {
    expect(materialeDellaLinea(P, ev([[10, ['e4d5', 'g8f6', 'b1c3', 'c7c6']]]))).toBeUndefined();
  });
});

describe('fatti statici e tipo di spiegazione', () => {
  it('pezzo mosso senza difesa: fatto statico; altrimenti niente', () => {
    // 1.e4 e5 2.Nf3 Nc6 3.Nxe5?? no: il cavallo in e5 è difeso dal nulla e il cavallo in c6 lo attacca.
    const P = dopo(['e2e4', 'e7e5', 'g1f3', 'b8c6']);
    expect(staticiDellaMossa(dopo(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f3e5']), 'f3e5')).toEqual([
      { type: 'statico', pos: dopo(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f3e5']), kind: 'indifeso', params: { casa: 'e5' } },
    ]);
    expect(staticiDellaMossa(P, 'b8c6')).toEqual([]);
  });
  it('gli effetti della mossa entrano nei fatti', () => {
    const f = fattiDellaMossa(dopo(['e2e4', 'e7e5']), 'g1f3', { data: dati(new Map()), nomi: new Map(), level: 2 });
    expect(f.fatti.effetti?.map((e) => e.kind)).toContain('attacca');
    expect(f.fatti.effetti?.map((e) => e.kind)).toContain('sviluppa');
  });
  it('perdita sopra soglia = errore dell\'avversario; sotto = mossa; frequenza solo dai dati', () => {
    const stats: LevelStats = { src: 'f', games: 200, white: 100, draws: 0, black: 100, moves: [{ uci: 'f2f3', games: 50, white: 25, draws: 0, black: 25 }], otherGames: 150 };
    const Q = dopo(['f2f3']);
    const m = new Map<string, PositionRecord>([
      [INIZIO, { key: INIZIO, eval: ev([[20, ['e2e4']]]), stats: { 2: stats } }],
      [Q, { key: Q, eval: ev([[-100, ['e7e5']]]) }],
    ]);
    const c = { data: dati(m), nomi: new Map(), level: 2 as const };
    const male = fattiDellaMossa(INIZIO, 'f2f3', c);
    expect(male.tipo).toBe('errore-avversario');
    expect(male.fatti.perdita).toEqual({ type: 'perdita', pos: INIZIO, uci: 'f2f3', minCp: 120 });
    expect(male.fatti.frequenza?.percent).toBe(25);
    expect(male.fatti.migliore).toEqual({ type: 'migliore', pos: Q, uci: 'e7e5' });
    const bene = fattiDellaMossa(INIZIO, 'e2e4', c);
    expect(bene.tipo).toBe('mossa');
    expect(bene.fatti.frequenza).toBeUndefined();
  });
  it('senza valutazioni non nasce nessun giudizio', () => {
    const f = fattiDellaMossa(INIZIO, 'e2e4', { data: dati(new Map()), nomi: new Map(), level: 2 });
    expect(f.fatti.valutazione).toBeUndefined();
    expect(f.fatti.perdita).toBeUndefined();
    expect(f.fatti.migliore).toBeUndefined();
  });
});

describe('supplemento delle frequenze', () => {
  const s = (games: number): LevelStats => ({ src: 'explorer-l2', games, white: games, draws: 0, black: 0, moves: [], otherGames: games });
  it('contiene solo ciò che differisce dal checkpoint, con byte stabili, e si rilegge uguale', () => {
    const usate = new Map([['b', s(0)], ['a', s(10)]]);
    const uno = costruisciSupplemento(2, usate, new Map([['a', s(10)]]));
    expect(uno.posizioni).toBe(1);
    expect(costruisciSupplemento(2, new Map([...usate].reverse()), new Map([['a', s(10)]])).buf).toEqual(uno.buf);
    const dir = mkdtempSync(join(tmpdir(), 'suppl-'));
    writeFileSync(join(dir, 'f.gz'), uno.buf);
    expect(leggiSupplemento(2, join(dir, 'f.gz')).get('b')).toEqual(s(0));
    expect(() => leggiSupplemento(3, join(dir, 'f.gz'))).toThrow(/supplemento/);
    expect(leggiSupplemento(2, join(dir, 'assente')).size).toBe(0);
    rmSync(dir, { recursive: true, force: true });
  });
});

describe('nomi italiani e schede', () => {
  it('nameIt solo sul nome identico; una voce senza apertura è un errore', () => {
    const r = applicaNomiItaliani([{ name: 'French Defense' }, { name: 'French Defense: Exchange Variation' }], [{ en: 'French Defense', it: 'Difesa Francese' }]);
    expect(r.aperture.map((o) => (o as { nameIt?: string }).nameIt)).toEqual(['Difesa Francese', undefined]);
    expect(() => applicaNomiItaliani([{ name: 'x' }], [{ en: 'y', it: 'z' }])).toThrow(/senza/);
  });
  it('linea in SAN con i numeri di mossa', () => {
    expect(linea(`${INIZIO} 0 1`, ['e2e4', 'e7e5'], 0)).toBe('1. e4 e5');
    expect(linea(`${dopo(['e2e4'])} 0 1`, ['e7e5'], 1)).toBe('1... e5');
  });
});

describe('spiegaMossa', () => {
  const lessico = loadLexicon(JSON.parse(readFileSync(join(__dirname, '..', '..', 'data', 'manual', 'lessico-giudizi.json'), 'utf8')), { sources: registryFrom([fonteTeamText()]) });
  it('con i dati compila la spiegazione della mossa chiesta, con fatti e fonti', () => {
    const m = new Map<string, PositionRecord>([[INIZIO, { key: INIZIO, eval: ev([[20, ['e2e4']]]) }]]);
    const r = spiegaMossa(INIZIO, 'e2e4', { data: dati(m), nomi: new Map(), level: 2 }, lessico);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.spiegazione).toMatchObject({ pos: INIZIO, move: 'e2e4', type: 'mossa', author: 'auto', src: ['prova'] });
    expect(r.spiegazione.facts.length).toBeGreaterThan(0);
  });
  it('senza fatti sufficienti non scrive niente e dice il motivo', () => {
    const r = spiegaMossa(INIZIO, 'a2a3', { data: dati(new Map()), nomi: new Map(), level: 2 }, lessico);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.motivo).not.toBe('');
  });
});

describe('chiaviDellAlbero: l\'albero nel file deve essere quello dei dati di oggi', () => {
  const E4 = dopo(['e2e4']), E4E5 = dopo(['e2e4', 'e7e5']);
  const st = (games: number, mosse: [string, number][]): LevelStats => ({
    src: 'f', games, white: games, draws: 0, black: 0, otherGames: 0,
    moves: mosse.map(([uci, g]) => ({ uci, games: g, white: g, draws: 0, black: 0 })),
  });
  const stats = new Map([
    [INIZIO, st(1000, [['e2e4', 600], ['d2d4', 400]])], [E4, st(1000, [['e7e5', 1000]])], [E4E5, st(1000, [])],
    [dopo(['e2e4', 'e7e5', 'g1f3']), st(1000, [])], [dopo(['e2e4', 'e7e5', 'f1c4']), st(1000, [])],
  ]);
  const evals = new Map([
    [INIZIO, ev([[20, ['e2e4']], [15, ['d2d4']], [10, ['g1f3']]])], [E4, ev([[-20, ['e7e5']]])], [E4E5, ev([[20, ['g1f3']], [10, ['f1c4']], [5, ['b1c3']]])],
    [dopo(['e2e4', 'e7e5', 'g1f3']), ev([[-10, ['b8c6']]])], [dopo(['e2e4', 'e7e5', 'f1c4']), ev([[-5, ['g8f6']]])],
  ]);
  const fornitore = (e: ReadonlyMap<string, Evaluation>): TreeDataProvider => ({ stats: (k) => stats.get(k) ?? null, valutazione: (k) => e.get(k), nomi: () => [] });
  const aperture: Opening[] = [{ id: 'o', eco: 'B00', name: "King's Pawn", family: "King's Pawn", uci: ['e2e4'], key: E4, firstMove: 'e2e4', src: 's' }];
  const albero = async (): Promise<RepertoireTree> => {
    const r = await buildTree({ color: 'w', level: 2, key: "King's Pawn", keyLine: ['e2e4'] }, fornitore(evals));
    expect(r.stato, JSON.stringify([...r.pendenti.frequenze, ...r.pendenti.valutazioni, r.nonCalcolabile, r.nonIdonea])).toBe('completo');
    return r.tree!;
  };
  it('albero uguale: dà le posizioni chieste', async () => {
    const c = await chiaviDellAlbero(await albero(), aperture, fornitore(evals));
    expect(c.stats.has(INIZIO)).toBe(true);
    expect(c.valutazioni.has(E4)).toBe(true);
  });
  it('albero diverso dal file: errore', async () => {
    const t = await albero();
    const cambiato = { ...t, nodes: t.nodes.slice(0, -1) };
    await expect(chiaviDellAlbero(cambiato, aperture, fornitore(evals))).rejects.toThrow(/diverso da quello nel file/);
  });
  it('albero incompleto con i dati di oggi: errore', async () => {
    await expect(chiaviDellAlbero(await albero(), aperture, fornitore(new Map()))).rejects.toThrow(/è incompleto/);
  });
  it('chiave assente dalle aperture: errore', async () => {
    await expect(chiaviDellAlbero(await albero(), [], fornitore(evals))).rejects.toThrow(/assente dalle aperture/);
  });
});
