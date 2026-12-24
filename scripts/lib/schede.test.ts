// Test della scheda dei fatti (V1-023). Dati DI PROVA inventati: controllano solo come si compone il testo.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../src/core/chess';
import type { Explanation, PositionRecord, Proposal, RepertoireTree, SourceRef } from '../../src/core/model';
import { lineaPrincipale, nomeFileScheda, scheda } from './schede';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const E4 = positionKey(applicaUci(`${INIZIO} 0 1`, 'e2e4'));
const testo = (type: 'pro' | 'contro' | 'mossa', base: string, src: string): Explanation =>
  ({ pos: INIZIO, type, author: 'auto', base, deep: `${base} (deep)`, facts: [{ type: 'valutazione', pos: INIZIO, side: 'w', scale: base }], src: [src] }) as unknown as Explanation;
const albero = {
  id: 'w2-prova', color: 'w', level: 2, key: 'Prova',
  metrics: { solidityCp: 20, popularity: 0.5, theoryLoad: 3, coverage5: 0.25, S: 0.4, T: 0.1 },
  nodes: [
    { key: INIZIO, ply: 0, reach: 1, my: { uci: 'e2e4', rule: 'linea-chiave' } },
    { key: E4, ply: 1, reach: 1, parent: 0, via: 'e2e4', leaf: 'fine-prova' },
  ],
} as unknown as RepertoireTree;
const proposta = { id: 'prop-w2 di prova', treeId: 'w2-prova', category: 'classica-tattica', pros: [testo('pro', 'PRO-PROVA', 'repertori-l2')], cons: [testo('contro', 'CONTRO-PROVA', 'repertori-l2')] } as Proposal;
const fonte = (id: string): [string, SourceRef] => [id, { id, kind: 'derived', url: 'scripts/x.ts', retrievedAt: '2026-01-01T00:00:00Z', version: 'v', license: 'x', params: {} }];
const posizioni = new Map<string, PositionRecord>([[INIZIO, {
  key: INIZIO,
  eval: { src: 'motore', depth: 30, multipv: 1, pvs: [{ cp: 25, moves: ['e2e4'] }] },
  stats: { 2: { src: 'explorer-l2', games: 200, white: 100, draws: 20, black: 80, otherGames: 0, moves: [{ uci: 'e2e4', games: 200, white: 100, draws: 20, black: 80 }] } },
}]]);

describe('scheda', () => {
  const s = scheda({ proposta, albero, posizioni, fonti: new Map(['chess-openings', 'explorer-l2', 'motore', 'repertori-l2'].map(fonte)) });
  it('pro e contro portano i fatti citati', () => {
    expect(s).toMatch(/- Pro: PRO-PROVA\n {2}- Fatti: \[1\] \{.*PRO-PROVA/);
    expect(s).toMatch(/- Contro: CONTRO-PROVA\n {2}- Fatti: \[1\] \{.*CONTRO-PROVA/);
  });
  it('elenca tutte le fonti usate, chess-openings compresa', () => {
    const fonti = s.slice(s.indexOf('## Fonti'), s.indexOf('## Posizione'));
    for (const id of ['chess-openings', 'explorer-l2', 'motore', 'repertori-l2']) expect(fonti).toContain(`\`${id}\`: scripts/x.ts`);
  });
  it('posizioni con valutazione, frequenze e mosse in SAN; dove il dato manca lo dice', () => {
    expect(s).toContain('profondità 30');
    expect(s).toContain('+0.25: e4');
    expect(s).toContain('200 partite; vince il Bianco 50.0%');
    expect(s).toContain('**e4**');
    expect(s).toContain('## Posizione 1: 1. e4');
    expect(s).toContain('Testo automatico: analisi non disponibile');
    expect(s).toContain('Valutazione: analisi non disponibile');
    expect(s).toContain('Scheda non ancora disponibile');
    expect(s).toBe(scheda({ proposta, albero, posizioni, fonti: new Map(['repertori-l2', 'motore', 'explorer-l2', 'chess-openings'].map(fonte)) }));
  });
  it('nome del file senza caratteri strani', () => {
    expect(nomeFileScheda(proposta)).toBe('prop-w2-di-prova.md');
  });
});

describe('linea principale (V1-046)', () => {
  it('segue la mossa con reach più alto e tiene gli errori utili lungo la linea', () => {
    const t = {
      nodes: [
        { key: 'a', opp: [{ uci: 'x1', cls: 'solida' }, { uci: 'x2', cls: 'errore-utile' }, { uci: 'x3', cls: 'solida' }] },
        { key: 'b', parent: 0, via: 'x1', reach: 0.8, my: { uci: 'm1' } },
        { key: 'c', parent: 0, via: 'x2', reach: 0.1, my: { uci: 'm2' } },
        { key: 'd', parent: 0, via: 'x3', reach: 0.1, my: { uci: 'm3' } },
      ],
    } as unknown as RepertoireTree;
    const l = lineaPrincipale(t);
    expect([...l.mosse].sort()).toEqual(['a|x1', 'a|x2', 'b|m1']);
    expect([...l.nodi].sort()).toEqual([0, 1, 2]);
  });
});
