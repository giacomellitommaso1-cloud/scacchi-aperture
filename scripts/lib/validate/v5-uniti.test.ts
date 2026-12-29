import { describe, expect, it } from 'vitest';
import type { AlberoUnito, NodoUnito } from '../../../src/core/model';
import { coerenzaAlbero, conflittiTraColori } from './v5-uniti';

// Dati finti: provano solo i controlli.
const nodo = (key: string, giro: number, mia?: string, parent?: number): NodoUnito => ({
  key, ply: 0, reach: 1, giro, fasce: [giro], ...(parent === undefined ? {} : { parent }), ...(mia ? { my: { uci: mia, rule: 'motore' } } : {}),
}) as NodoUnito;
const albero = (id: string, firstMove: string, nodes: NodoUnito[]): AlberoUnito => ({ id, color: 'b', firstMove, bands: [1], nodes }) as AlberoUnito;

describe('V5, alberi uniti', () => {
  it('segnala il giro che cala e due mie mosse nella stessa posizione', () => {
    const t = albero('b-x', 'e2e4', [nodo('a', 2, 'e7e5'), nodo('a', 1, 'c7c5', 0)]);
    expect(coerenzaAlbero(t)).toHaveLength(2);
  });
  it('il conflitto conta solo tra un albero contro 1.e4 e uno contro 1.d4', () => {
    const a = albero('b-a', 'e2e4', [nodo('k', 1, 'e7e6')]);
    const b = albero('b-b', 'e2e4', [nodo('k', 1, 'c7c6')]);
    const c = albero('b-c', 'd2d4', [nodo('k', 1, 'd7d5')]);
    expect(conflittiTraColori([a, b])).toEqual([]);
    expect(conflittiTraColori([a, c])).toHaveLength(1);
  });
});
