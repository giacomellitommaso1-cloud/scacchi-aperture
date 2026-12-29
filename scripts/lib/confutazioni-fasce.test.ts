import { describe, expect, it } from 'vitest';
import type { PositionRecord } from '../../src/core/model';
import { altreFasce } from './confutazioni';

describe('le altre fasce pubblicate per le confutazioni (SPEC_UNICA 1.3)', () => {
  it('aggiunge le fasce che la posizione ha e l\'albero no, senza ripetere', () => {
    const record = new Map([['p', { key: 'p', stats: { 1: {}, 3: {}, 5: {} } } as unknown as PositionRecord]]);
    const scelte = [{ p: 'p', level: 3 as const, mia: 'e2e4', colore: 'w' as const }, { p: 'q', level: 2 as const, mia: 'd2d4', colore: 'w' as const }];
    expect(altreFasce(scelte, record).map((s) => `${s.p} ${s.level} ${s.mia}`)).toEqual(['p 1 e2e4', 'p 5 e2e4']);
  });
});
