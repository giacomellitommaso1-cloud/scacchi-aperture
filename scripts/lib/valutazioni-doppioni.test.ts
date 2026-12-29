import { describe, expect, it } from 'vitest';
import { daArchivio, daCloud, espandiEval, senzaDoppioni } from './valutazioni';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';

describe('linee doppie nelle valutazioni (V2-017)', () => {
  it('di due linee con la stessa prima mossa resta la prima', () => {
    expect(senzaDoppioni([{ moves: ['e2e4'], cp: 30 }, { moves: ['d2d4'], cp: 20 }, { moves: ['e2e4', 'e7e5'], cp: 10 }]))
      .toEqual([{ moves: ['e2e4'], cp: 30 }, { moves: ['d2d4'], cp: 20 }]);
  });
  it('archivio, cloud e file compatto contano solo le linee distinte', () => {
    const archivio = daArchivio(INIZIO, { depth: 30, knodes: 1, pvs: [{ cp: 30, line: 'e2e4' }, { cp: 20, line: 'd2d4' }, { cp: 20, line: 'd2d4' }] }).evaluation;
    const cloud = daCloud(INIZIO, { depth: 30, knodes: 1, pvs: [{ cp: 30, moves: 'e2e4' }, { cp: 30, moves: 'e2e4' }] });
    const file = espandiEval([0, 30, 1, null, [[30, null, 'e2e4'], [20, null, 'd2d4'], [20, null, 'd2d4']]]);
    expect([archivio.multipv, cloud.multipv, file.multipv]).toEqual([2, 1, 2]);
    expect(file.pvs.map((p) => p.moves[0])).toEqual(['e2e4', 'd2d4']);
  });
});
