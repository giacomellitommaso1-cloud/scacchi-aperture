// Test della scelta della raccolta generale (V2-003): deterministica, bilanciata, senza doppioni.
import { describe, expect, it } from 'vitest';
import type { Puzzle } from '../../src/core/model';
import { cella, contaTemi, fasciaGenerale, gruppoDelTema, Migliori, scegliFascia, temiGuida } from './puzzle-generale';

const BIANCO = '8/8/8/8/8/8/8/K6k b - - 0 30'; // muove il nero: risolve il bianco
const NERO = '8/8/8/8/8/8/8/K6k w - - 0 30';
const p = (id: string, themes: string[], popularity = 90, fen = BIANCO): Puzzle => ({
  id, fen, moves: ['h1h2', 'a1a2'], rating: 1000, rd: 75, popularity, plays: 500, themes, openingTags: [], families: [], rowHash: 'a'.repeat(40), src: 'x',
});

describe('raccolta generale: categorie', () => {
  it('gruppi dei temi', () => {
    expect(['mateIn2', 'mate', 'backRankMate', 'fork', 'rookEndgame', 'defensiveMove', 'quietMove', '-'].map(gruppoDelTema))
      .toEqual(['matti', 'matti', 'matti', 'tattica', 'finali', 'difesa', 'posizionali', 'altro']);
  });
  it('i temi descrittivi non guidano il bilanciamento', () => {
    expect(temiGuida(['endgame', 'short', 'fork'])).toEqual(['fork']);
    expect(temiGuida(['endgame', 'crushing'])).toEqual(['-']);
  });
  it('cella: fase e colore di chi risolve', () => {
    expect(cella({ fen: BIANCO, themes: ['endgame'] })).toBe('finale:bianco');
    expect(cella({ fen: NERO, themes: ['opening'] })).toBe('apertura:nero');
    expect(cella({ fen: NERO, themes: ['fork'] })).toBe('mediogioco:nero');
  });
  it('fasce 400-2900 di 100 punti', () => {
    expect([399, 400, 499, 2999, 3000].map(fasciaGenerale)).toEqual([null, 400, 400, 2900, null]);
  });
});

describe('raccolta generale: scelta', () => {
  const tanti = [
    ...Array.from({ length: 30 }, (_, i) => p(`fork${i}`, ['fork'], 99, i % 2 ? BIANCO : NERO)),
    ...Array.from({ length: 30 }, (_, i) => p(`matto${i}`, ['mateIn2', 'mate'], 85)),
    p('raro1', ['zugzwang'], 80),
  ];
  it('alterna i gruppi: il tema raro entra anche se meno popolare, il colore si alterna', () => {
    const s = scegliFascia(tanti, () => true, 9);
    expect(s.map((x) => x.id)).toContain('raro1');
    expect(s.filter((x) => x.themes.includes('fork'))).toHaveLength(4);
    expect(s.filter((x) => x.themes.includes('mate'))).toHaveLength(4);
    expect(new Set(s.filter((x) => x.themes.includes('fork')).map((x) => x.fen)).size).toBe(2);
  });
  it('nessun doppione anche con più temi; dove l\'archivio non basta si prende ciò che c\'è', () => {
    const s = scegliFascia(tanti, () => true, 2000);
    expect(s).toHaveLength(61);
    expect(new Set(s.map((x) => x.id)).size).toBe(61);
  });
  it('non dipende dall\'ordine dei candidati', () => {
    expect(scegliFascia([...tanti].reverse(), () => true, 9).map((x) => x.id)).toEqual(scegliFascia(tanti, () => true, 9).map((x) => x.id));
  });
  it('un puzzle rifiutato lascia il posto al successivo ed è chiesto una volta sola', () => {
    const chiesti: string[] = [];
    const s = scegliFascia(tanti, (x) => { chiesti.push(x.id); return x.id !== 'raro1'; }, 9);
    expect(s).toHaveLength(9);
    expect(s.map((x) => x.id)).not.toContain('raro1');
    expect(chiesti.filter((id) => id === 'raro1')).toHaveLength(1);
  });
  it('Migliori tiene i primi per popolarità, poi giocate, poi id', () => {
    const m = new Migliori<Puzzle>(2);
    for (const x of [p('c', [], 80), p('b', [], 95), p('a', [], 90)]) m.inserisci('k', x);
    expect(m.distinti().map((x) => x.id)).toEqual(['a', 'b']);
  });
  it('conteggio dei temi', () => {
    expect(contaTemi([p('a', ['pin', 'fork']), p('b', ['fork'])])).toEqual({ fork: 2, pin: 1 });
  });
});
