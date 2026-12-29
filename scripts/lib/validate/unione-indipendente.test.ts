// Ricalcolo indipendente dell'albero unito (V5): regole su dati finti, e sincronia con le fasce extra del codice che le produce.
import { describe, expect, it } from 'vitest';
import { positionKey } from '../../../src/core/chess';
import type { Level, PositionRecord, RepertoireTree, TreeNode } from '../../../src/core/model';
import { FASCE_EXTRA } from '../fasce-extra';
import {
  FASCE_ATTESE, fasceAttese, frequenzaTuttiIndip, indiceAtteso, popolaritaIndip, unioneAttesa,
} from './unione-indipendente';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const K0 = positionKey(INIZIALE);

const nodo = (over: Partial<TreeNode>): TreeNode => ({ key: 'k', ply: 0, reach: 1, ...over }) as TreeNode;
const albero = (level: number, nodes: TreeNode[]): RepertoireTree => ({
  id: `w${level}-prova`, color: 'w', level: level as RepertoireTree['level'], key: 'Prova', params: { p: level }, nodes,
  metrics: { solidityCp: 0, popularity: 0, theoryLoad: 0, coverage5: 0, S: 0, T: 0 },
}) as RepertoireTree;

describe('fasce attese (SPEC_UNICA 1.3)', () => {
  it('la copia nel validatore è uguale a FASCE_EXTRA del codice che costruisce i dati', () => {
    const copia = FASCE_ATTESE.map((a) => `${a.nome}|${a.colore}|${a.fasce.join(',')}`);
    const originale = FASCE_EXTRA.map((a) => `${a.nome}|${a.colore}|${a.fasce.join(',')}`);
    expect(copia).toEqual(originale);
  });

  it('un\'apertura con fasce extra pretende quelle fasce, anche se i file per fascia non le danno', () => {
    expect(fasceAttese("Bishop's Opening", 'w', [1, 2, 3, 4])).toEqual([1, 2, 3, 4, 5]);
    expect(fasceAttese('Italian Game', 'w', [1, 2])).toEqual([1, 2]);
  });
});

describe('unione indipendente: giro, fasce, da, fine', () => {
  // Fascia 1: radice, e sotto la mossa e7e5 una foglia (la linea finisce qui). Fascia 2: la stessa mossa continua.
  const f1 = albero(1, [
    nodo({ key: 'R', my: { uci: 'e2e4', rule: 'identita' }, main: true }),
    nodo({ key: 'C', ply: 1, parent: 0, via: 'e7e5', reach: 0.6, opp: [{ uci: 'g1f3', freq: 0.5, games: 10, cls: 'solida' }], leaf: 'profondita' }),
  ]);
  const f2 = albero(2, [
    nodo({ key: 'R', my: { uci: 'e2e4', rule: 'identita' }, main: true }),
    nodo({ key: 'C', ply: 1, parent: 0, via: 'e7e5', reach: 0.6, opp: [{ uci: 'g1f3', freq: 0.4, games: 8, cls: 'solida' }, { uci: 'b1c3', freq: 0.1, games: 2, cls: 'solida' }] }),
    nodo({ key: 'G', ply: 2, parent: 1, via: 'g1f3', reach: 0.4, my: { uci: 'b8c6', rule: 'punizione' } }),
  ]);

  it('il nodo esiste in due fasce: giro 1, fasce [1,2], fine in 1 con la sua reach; la mossa dell\'avversario viene dalla fascia più bassa', () => {
    const u = unioneAttesa([f2, f1]);
    expect(u.errori).toEqual([]);
    expect(u.bands).toEqual([1, 2]);
    const c = u.nodes[1]!;
    expect(c['giro']).toBe(1);
    expect(c['fasce']).toEqual([1, 2]);
    expect(c['fine']).toEqual([1]);
    expect(c['reachFine']).toBe(0.6);
    expect(c['opp']).toEqual([
      expect.objectContaining({ uci: 'g1f3', da: 1 }),
      expect.objectContaining({ uci: 'b1c3', da: 2 }),
    ]);
  });

  it('un nodo che esiste solo nella fascia 2 ha giro 2 e il padre giusto', () => {
    const u = unioneAttesa([f1, f2]);
    const g = u.nodes[2]!;
    expect(g['giro']).toBe(2);
    expect(g['fasce']).toEqual([2]);
    expect(g['parent']).toBe(1);
    expect(g['via']).toBe('g1f3');
  });

  it('due mie mosse diverse nella stessa posizione in fasce diverse sono un errore, non una scelta in silenzio', () => {
    const altra = albero(2, [nodo({ key: 'R', my: { uci: 'd2d4', rule: 'scelta' } })]);
    const u = unioneAttesa([f1, altra]);
    expect(u.errori.join(' ')).toMatch(/conflitto sulla mia mossa/);
  });

  it('una fascia ripetuta è un errore', () => {
    expect(unioneAttesa([f1, f1]).errori.join(' ')).toMatch(/ripetuta/);
  });
});

describe('frequenza su tutte le fasce (freqTutti)', () => {
  const rec = (c: Record<number, { games: number; moves: [string, number][] }>): PositionRecord => ({
    key: 'k',
    stats: Object.fromEntries(Object.entries(c).map(([l, s]) => [l, {
      src: 'S', games: s.games, white: 0, draws: 0, black: 0, otherGames: 0,
      moves: s.moves.map(([uci, games]) => ({ uci, games, white: 0, draws: 0, black: 0 })),
    }])),
  }) as PositionRecord;

  it('somma le fasce presenti: (40 + 60) / (100 + 300)', () => {
    const r = rec({ 1: { games: 100, moves: [['g1f3', 40]] }, 3: { games: 300, moves: [['g1f3', 60], ['b1c3', 10]] } });
    expect(frequenzaTuttiIndip(r, 'g1f3')).toBe(0.25);
    expect(frequenzaTuttiIndip(r, 'b1c3')).toBe(10 / 400);
  });

  it('una mossa che nessuna fascia ha non ha frequenza, e una posizione senza dati nemmeno', () => {
    const r = rec({ 1: { games: 100, moves: [['g1f3', 40]] } });
    expect(frequenzaTuttiIndip(r, 'd2d4')).toBeUndefined();
    expect(frequenzaTuttiIndip(undefined, 'g1f3')).toBeUndefined();
  });
});

describe('popolarità e indice', () => {
  it('popolarità: quota della mia mossa sulle partite di tutte le fasce (40 su 100)', () => {
    const pos = new Map([[K0, { stats: { 1: { src: 'S', games: 100, white: 0, draws: 0, black: 0, otherGames: 0, moves: [{ uci: 'e2e4', games: 40, white: 0, draws: 0, black: 0 }] } } }]]) as unknown as Map<string, { stats: never }>;
    expect(popolaritaIndip('w', ['e2e4'], pos as never)).toBeCloseTo(0.4, 12);
  });

  it('una linea generica del bianco (passa dalla posizione di un\'altra apertura) non è offerta', () => {
    const base = { id: 'w-a', src: 's', color: 'w' as const, key: 'A', bands: [1, 2, 3, 4] as Level[], metrics: { solidityCp: 0, popularity: 0.5, positions: [1, 2, 3, 4, 5] }, mie: [] };
    const a = { ...base, id: 'w-a', keyLine: ['e2e4'] };
    const b = { ...base, id: 'w-b', key: 'B', keyLine: ['e2e4', 'e7e5'], metrics: { ...base.metrics, popularity: 0.2 } };
    const ix = indiceAtteso([a, b]);
    expect(ix.trees.find((t) => t['id'] === 'w-a')!['listed']).toBe(false);
    expect(ix.trees.find((t) => t['id'] === 'w-b')!['listed']).toBe(true);
  });
});
