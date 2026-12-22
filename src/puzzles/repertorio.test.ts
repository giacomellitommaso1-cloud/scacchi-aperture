import { describe, expect, it } from 'vitest';
import type { RepertoireRecord } from '../core/model';
import { famiglieDelRepertorio, idFamiglia } from './repertorio';

const E4 = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const dopoE4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';
const rec = (choices: { key: string; uci: string }[], deleted = false): RepertoireRecord => ({
  id: '11111111-1111-4111-8111-111111111111', color: 'w', level: 2, choices, dataVersion: 'x', createdAt: '2026-12-18T00:00:00Z', updatedAt: '2026-12-18T00:00:00Z', deleted,
});

describe('«Le mie aperture»', () => {
  it('identificativo come nella pipeline', () => {
    expect(idFamiglia("King's Gambit Declined")).toBe('kings_gambit_declined');
    expect(idFamiglia('Sicilian Defense')).toBe('sicilian_defense');
  });
  it('nessun repertorio: nessun gruppo', () => {
    expect(famiglieDelRepertorio([], [{ key: dopoE4, family: "King's Pawn Game" }])).toEqual([]);
  });
  it('le famiglie delle aperture che finiscono in una posizione raggiunta da una mia mossa', () => {
    const aperture = [{ key: dopoE4, family: "King's Pawn Game" }, { key: 'altra', family: 'Altra' }];
    expect(famiglieDelRepertorio([rec([{ key: E4, uci: 'e2e4' }])], aperture)).toEqual(['kings_pawn_game']);
  });
  it('repertori cancellati e scelte non legali non contano', () => {
    const aperture = [{ key: dopoE4, family: "King's Pawn Game" }];
    expect(famiglieDelRepertorio([rec([{ key: E4, uci: 'e2e4' }], true)], aperture)).toEqual([]);
    expect(famiglieDelRepertorio([rec([{ key: E4, uci: 'e2e5' }])], aperture)).toEqual([]);
  });
});
