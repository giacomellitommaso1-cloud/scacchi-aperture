// Test di V4 (aperture): legalità spostata da V3, nomi e nome italiano del glossario. Dati di prova inventati.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import { CHIAVE_INIZIALE } from './ricostruzione';
import { ctxProva } from './contesto-prova';
import { controllaNomi, v4Aperture, controllaPopolarita, controllaPopolaritaUnica } from './v4-aperture';
import { v1Schema } from './v1-schema';

const E4 = positionKey(applicaUci(`${CHIAVE_INIZIALE} 0 1`, 'e2e4'));
const GLOSSARIO = "King's Pawn\tAperture di Re\tfamiglia\n";
const apertura = (mod: Record<string, unknown> = {}): Record<string, unknown> => ({
  id: 'OP1', eco: 'B00', name: "King's Pawn", family: "King's Pawn", uci: ['e2e4'], key: E4, firstMove: 'e2e4', src: 'S1', ...mod,
});
const esegui = (aperture: unknown[], glossario: string | undefined = GLOSSARIO) => {
  const file: Record<string, unknown> = { 'public/data/openings.json.gz': { formatVersion: 1, openings: aperture } };
  if (glossario !== undefined) file['data/manual/nomi-it.tsv'] = glossario;
  return v4Aperture.esegui(ctxProva(file));
};

describe('V4: aperture', () => {
  it('apertura valida con nome italiano del glossario: nessuno scarto', () => {
    const r = esegui([apertura({ nameIt: 'Aperture di Re' })]);
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(1);
  });

  it('mossa illegale nella linea: scarto di legalità con l\'identificativo', () => {
    const r = esegui([apertura({ uci: ['e2e5'] })]);
    expect(r.scarti).toHaveLength(1);
    expect(r.scarti[0]).toMatchObject({ id: 'OP1', tipo: 'legalita' });
    expect(r.scarti[0]!.motivo).toMatch(/illegale/);
  });

  it('chiave che non coincide con le mosse: scarto di legalità', () => {
    const r = esegui([apertura({ key: `${CHIAVE_INIZIALE}` })]);
    expect(r.scarti.some((s) => s.tipo === 'legalita' && /chiave salvata/.test(s.motivo))).toBe(true);
  });
});

describe('V4: nomi', () => {
  it('nome non iniziato dalla famiglia: scarto di nome', () => {
    const r = esegui([apertura({ name: 'Altra apertura: variante' })]);
    expect(r.scarti.some((s) => s.tipo === 'nome' && /non inizia con la famiglia/.test(s.motivo))).toBe(true);
  });

  it('nome con variante dopo i due punti è valido (famiglia: variante)', () => {
    const r = esegui([apertura({ name: "King's Pawn: Vienna variation", family: "King's Pawn" })]);
    expect(r.scarti).toEqual([]);
  });

  it('nome italiano diverso dal glossario: scarto', () => {
    const r = esegui([apertura({ nameIt: 'Pedone di Re' })]);
    expect(r.scarti.some((s) => s.tipo === 'nome' && /diverso da quello del glossario/.test(s.motivo))).toBe(true);
  });

  it('nome italiano senza voce nel glossario: scarto', () => {
    const r = esegui([apertura({ name: 'Scotch Game', family: 'Scotch Game', uci: ['e2e4'], nameIt: 'Partita Scozzese' })]);
    expect(r.scarti.some((s) => /non è nel glossario/.test(s.motivo))).toBe(true);
  });

  it('controllaNomi: nome o famiglia mancanti', () => {
    expect(controllaNomi({ name: '', family: 'X' }, new Map())).toContain('nome mancante');
    expect(controllaNomi({ name: 'X' }, new Map())).toContain('famiglia mancante');
  });
});

describe('V4: mosse vuote', () => {
  // V4 da solo considera valida un'apertura con `uci` vuoto se la chiave è quella iniziale: lo rifiuta V1 (schema
  // di `validateOpening`, uci non vuoto). Il test dimostra che la pipeline lo scarta.
  it('apertura con uci vuoto e chiave iniziale: V1 la rifiuta', () => {
    const r = v1Schema.esegui(ctxProva({ 'public/data/openings.json.gz': { formatVersion: 1, openings: [apertura({ uci: [], key: CHIAVE_INIZIALE })] } }));
    expect(r.scarti.some((s) => s.file === 'public/data/openings.json.gz' && /uci/.test(s.motivo))).toBe(true);
  });

  it('apertura con uci mancante: V1 la rifiuta per campo mancante', () => {
    const { uci: _omesso, ...senzaUci } = apertura({ key: CHIAVE_INIZIALE });
    void _omesso;
    const r = v1Schema.esegui(ctxProva({ 'public/data/openings.json.gz': { formatVersion: 1, openings: [senzaUci] } }));
    expect(r.scarti.some((s) => s.file === 'public/data/openings.json.gz' && /uci/.test(s.motivo) && /campo mancante/.test(s.motivo))).toBe(true);
  });
});

describe('V4: chiave degli alberi (famiglia o variante di primo livello)', () => {
  const albero = (key: unknown): Record<string, unknown> => ({ id: 'w2-prova', color: 'w', level: 2, key, params: {}, nodes: [], metrics: {} });
  /** `aperture` = null: il file delle aperture manca. */
  const eseguiAlberi = (trees: unknown[], aperture: unknown[] | null = [apertura()]) => {
    const file: Record<string, unknown> = { 'public/data/rep/2.json.gz': { formatVersion: 1, level: 2, trees, proposals: [] } };
    if (aperture !== null) file['public/data/openings.json.gz'] = { formatVersion: 1, openings: aperture };
    return v4Aperture.esegui(ctxProva(file));
  };

  it('chiave uguale a una famiglia: nessuno scarto', () => {
    const r = eseguiAlberi([albero("King's Pawn")]);
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(2); // 1 apertura + 1 albero
  });

  it('chiave uguale alla variante di primo livello (prima della virgola del nome): nessuno scarto', () => {
    const e4e5 = positionKey(applicaUci(`${E4} 0 1`, 'e7e5'));
    const r = eseguiAlberi(
      [albero("King's Pawn Game: Variante di prova")],
      [apertura({ name: "King's Pawn Game: Variante di prova, linea di prova", family: "King's Pawn Game", uci: ['e2e4', 'e7e5'], key: e4e5 })],
    );
    expect(r.scarti).toEqual([]);
  });

  it('chiave che non è né famiglia né variante di primo livello: scarto di tipo chiave-apertura', () => {
    const r = eseguiAlberi([albero('Chiave inventata')]);
    expect(r.scarti).toHaveLength(1);
    expect(r.scarti[0]).toMatchObject({ file: 'public/data/rep/2.json.gz', tipo: 'chiave-apertura' });
    expect(r.scarti[0]!.motivo).toMatch(/non è una famiglia/);
  });

  it('chiave mancante: scarto', () => {
    const r = eseguiAlberi([albero(undefined)]);
    expect(r.scarti.some((s) => s.tipo === 'chiave-apertura' && /mancante/.test(s.motivo))).toBe(true);
  });

  it('archivio delle aperture non leggibile: la chiave non si verifica, quindi scarto', () => {
    const r = eseguiAlberi([albero("King's Pawn")], null);
    expect(r.scarti.some((s) => s.tipo === 'chiave-apertura' && /non leggibile/.test(s.motivo))).toBe(true);
  });
});

describe('V4: popolarità per fascia (V1-025)', () => {
  const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
  const posizioni = new Map([[INIZIO, { stats: { 1: { games: 1000 } } }], ['k', { stats: { 1: { games: 250 } } }]]);
  it('il numero deve venire dalle statistiche pubblicate', () => {
    expect(controllaPopolarita({ key: 'k', pop: [2500, 0, 0, 0, 0] }, 10_000, posizioni)).toEqual([]);
    expect(controllaPopolarita({ key: 'k', pop: [9000, 0, 0, 0, 0] }, 10_000, posizioni)[0]).toContain('risulta 2500');
  });
});

describe('popolarità unica (popTot)', () => {
  const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
  const fasce = (n: number[]) => ({ stats: Object.fromEntries(n.map((games, i) => [i + 1, { games }])) });
  it('si ricalcola dalla somma quando ci sono tutte le fasce, altrimenti sta tra i valori', () => {
    const pos = new Map([[INIZIO, fasce([100, 100, 100, 100, 600])], ['k', fasce([10, 10, 10, 10, 0])]]);
    expect(controllaPopolaritaUnica({ key: 'k', pop: [1000, 1000, 1000, 1000, 0], popTot: 400 }, 10_000, pos)).toEqual([]);
    expect(controllaPopolaritaUnica({ key: 'k', pop: [1000, 1000, 1000, 1000, 0], popTot: 800 }, 10_000, pos)).toHaveLength(1);
    expect(controllaPopolaritaUnica({ key: 'x', pop: [5, 9, 9, 9, 9], popTot: 20 }, 10_000, pos)).toHaveLength(1);
    expect(controllaPopolaritaUnica({ key: 'x', pop: [5, 9, 9, 9, 9] }, 10_000, pos)).toHaveLength(1);
  });
});

describe('V4: popolarità (V2-020 a.4)', () => {
  // `pos/` con la posizione iniziale e quella dell'apertura, per tutte e cinque le fasce: 400 partite su 1000 in ogni fascia.
  const stats = (games: number) => Object.fromEntries([1, 2, 3, 4, 5].map((l) => [l, { src: 'S2', games, white: 0, draws: 0, black: 0, otherGames: 0, moves: [] }]));
  const pos = { formatVersion: 1, bucket: '00', records: [{ key: CHIAVE_INIZIALE, stats: stats(1000) }, { key: E4, stats: stats(400) }] };
  const popolarita = { per: 10000 };
  const con = (aperture: Record<string, unknown>[]) => v4Aperture.esegui(ctxProva({
    'public/data/openings.json.gz': { formatVersion: 1, popularity: popolarita, openings: aperture },
    'public/data/pos/00.json.gz': pos,
  }));

  it('pos/ ha i dati e l\'apertura non ha pop: scarto (il vecchio controllo lo lasciava passare)', () => {
    const r = con([apertura()]);
    expect(r.scarti.some((s) => s.tipo === 'popolarita' && /popolarità mancante/.test(s.motivo))).toBe(true);
  });

  it('con pop e popTot giusti (4000 su 10000 in ogni fascia) nessuno scarto', () => {
    const r = con([apertura({ pop: [4000, 4000, 4000, 4000, 4000], popTot: 4000 })]);
    expect(r.scarti).toEqual([]);
    expect(r.avvisi).toEqual([]);
  });

  it('senza pop e popTot ma con ricalcolo 0 in ogni fascia (0,1 su 10.000): nessuno scarto', () => {
    // Falso, non mancante: 10 partite su 1.000.000 arrotondano a 0 e la pipeline le omette (popolarita.ts:37).
    const raro = { formatVersion: 1, bucket: '00', records: [{ key: CHIAVE_INIZIALE, stats: stats(1_000_000) }, { key: E4, stats: stats(10) }] };
    const r = v4Aperture.esegui(ctxProva({
      'public/data/openings.json.gz': { formatVersion: 1, popularity: popolarita, openings: [apertura()] },
      'public/data/pos/00.json.gz': raro,
    }));
    expect(r.scarti).toEqual([]);
  });

  it('senza pop e popTot ma con ricalcolo sopra 0 in una fascia: scarto che nomina le fasce', () => {
    const r = con([apertura()]);
    expect(r.scarti).toHaveLength(1);
    expect(r.scarti[0]!.motivo).toMatch(/popolarità mancante \(pop\): pos\/ dà più di 0 nelle fasce 1, 2, 3, 4, 5/);
  });

  it('senza i dati di pos/ l\'apertura non si ricontrolla: un avviso con il numero', () => {
    const r = v4Aperture.esegui(ctxProva({ 'public/data/openings.json.gz': { formatVersion: 1, popularity: popolarita, openings: [apertura(), apertura({ id: 'OP2' })] } }));
    expect(r.scarti.filter((s) => s.tipo === 'popolarita')).toEqual([]);
    expect(r.avvisi.join(' ')).toMatch(/popolarità non ricontrollata per 2 aperture/);
  });
});
