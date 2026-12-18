// Test di V4 (aperture): legalità spostata da V3, nomi e nome italiano del glossario. Dati di prova inventati.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import { CHIAVE_INIZIALE } from './ricostruzione';
import { ctxProva } from './contesto-prova';
import { controllaNomi, v4Aperture } from './v4-aperture';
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

  it('apertura con uci mancante: V1 la rifiuta', () => {
    const { uci: _omesso, ...senzaUci } = apertura({ key: CHIAVE_INIZIALE });
    void _omesso;
    const r = v1Schema.esegui(ctxProva({ 'public/data/openings.json.gz': { formatVersion: 1, openings: [senzaUci] } }));
    expect(r.scarti.length).toBeGreaterThan(0);
  });
});
