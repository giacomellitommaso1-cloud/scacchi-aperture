import { describe, expect, it } from 'vitest';
import type { LevelStats } from '../model/types';
import { validateRepIndex } from '../model/repertoire';
import { FORMAT_VERSION } from '../model/types';
import { costruisciIndice, popolaritaSommata, scegliGruppo } from './proposte-unite';
import type { VoceUnita } from './proposte-unite';

// Dati finti: servono solo a provare la regola, non sono statistiche vere.
const voce = (id: string, keyLine: string[], popularity: number, giro3: number, mosse: string[], altro: Partial<VoceUnita> = {}): VoceUnita => ({
  id, src: `repertorio-${id}`, color: 'w', key: id, bands: [1, 2, 3, 4, 5], keyLine,
  metrics: { solidityCp: 0, popularity, positions: [1, 2, giro3, 80, 100] },
  myMoves: mosse.map((m, i) => ({ pos: `p${i}`, uci: m, reach: 1 })), ...altro,
});

describe('scegliGruppo', () => {
  const italiana = voce('w-italiana', ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4'], 0.18, 75, ['a', 'b']);
  const spagnola = voce('w-spagnola', ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5'], 0.17, 20, ['a', 'b']);
  const gambetto = voce('w-gambetto', ['d2d4', 'd7d5', 'c2c4'], 0.07, 63, ['c', 'd']);
  const londra = voce('w-londra', ['d2d4', 'd7d5', 'c1f4'], 0.05, 56, ['e', 'f']);
  const poche = voce('w-poche', ['c2c4'], 0.5, 1, ['g'], { bands: [1, 2, 3] });
  const generica = voce('w-e4', ['e2e4'], 0.6, 1, ['h']);

  it('la più giocata, la non simile con altra prima mossa, la più corta; niente simili, generiche o con poche fasce', () => {
    const tutte = [italiana, spagnola, gambetto, londra, poche, generica];
    expect(scegliGruppo('bianco', tutte).map((v) => v.id)).toEqual(['w-italiana', 'w-gambetto', 'w-londra']);
  });
  it('l\'indice segna le generiche del Bianco e passa il controllo di schema', () => {
    const indice = costruisciIndice([italiana, gambetto, londra, generica], FORMAT_VERSION);
    expect(indice.trees.filter((t) => !t.listed).map((t) => t.id)).toEqual(['w-e4']);
    expect(indice.proposals.map((p) => p.order)).toEqual([1, 2, 3]);
    expect(validateRepIndex(indice)).toEqual([]);
  });
});

describe('popolaritaSommata', () => {
  it('somma le partite delle fasce che hanno la posizione', () => {
    const s = (games: number, mosse: number): LevelStats => ({ src: 'x', games, moves: [{ uci: 'e2e4', games: mosse }] }) as LevelStats;
    expect(popolaritaSommata('w', ['e2e4'], (_k, l) => (l === 1 ? s(100, 80) : l === 2 ? s(300, 120) : undefined))).toBe(0.5);
    expect(popolaritaSommata('w', ['e2e4'], () => undefined)).toBeUndefined();
  });
});
