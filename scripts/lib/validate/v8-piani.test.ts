// Test di V8 (piani). Dati di prova inventati: la verifica delle valutazioni e il rifiuto dei fatti non ricalcolabili.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import { ctxProva } from './contesto-prova';
import { CHIAVE_INIZIALE } from './ricostruzione';
import { v8Piani } from './v8-piani';

const E4 = positionKey(applicaUci(`${CHIAVE_INIZIALE} 0 1`, 'e2e4'));
const E4E5 = positionKey(applicaUci(`${E4} 0 1`, 'e7e5'));
const FINE = positionKey(applicaUci(`${E4E5} 0 1`, 'g1f3'));
const ev = (cp: number) => ({ src: 'S3', depth: 20, multipv: 1, pvs: [{ moves: ['g1f3'], cp }] });

function piano(mod: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    id: 'PL1', key: E4, src: ['lichess-masters'], mainLine: ['e7e5', 'g1f3'], pawnPushes: [], castling: { w: 0, b: 0 },
    structure: { centralPawns: 2, openFiles: [], halfOpenFiles: [], isolated: [], doubled: [], passed: [] }, pieceSquares: [],
    evalKey: ev(20), evalEnd: ev(30), explanation: {}, ...mod,
  };
}
const dati = (): Record<string, unknown> => ({
  'public/data/pos/00.json.gz': { records: [{ key: E4, eval: ev(20) }, { key: FINE, eval: ev(30) }] },
});
const esegui = (piani: unknown[], extra: Record<string, unknown> = {}) =>
  v8Piani.esegui(ctxProva({ ...dati(), ...extra, 'public/data/piani.json.gz': { formatVersion: 1, plans: piani } }));

describe('V8: piani', () => {
  it('le valutazioni coincidono con i dati, ma i fatti dei Maestri non sono ricalcolabili: scarto del piano', () => {
    const r = esegui([piano()]);
    expect(r.controllati).toBe(1);
    expect(r.scarti).toHaveLength(1);
    expect(r.scarti[0]!.motivo).toMatch(/non ricalcolabili/);
    expect(r.scarti[0]!.motivo).not.toMatch(/diversa/);
  });

  it('valutazione della posizione della chiave diversa dai dati: scarto con il nome del controllo', () => {
    const r = esegui([piano({ evalKey: ev(99) })]);
    expect(r.scarti[0]!.motivo).toMatch(/valutazione della posizione della chiave diversa/);
  });

  it('valutazione della fine della linea senza dati: scarto, non confermata', () => {
    const r = esegui([piano({ mainLine: ['e7e5', 'g1f3', 'b8c6'] })]);
    expect(r.scarti[0]!.motivo).toMatch(/fine della linea: posizione assente dai dati/);
  });

  it('linea principale illegale: scarto', () => {
    const r = esegui([piano({ mainLine: ['e7e5', 'e7e6'] })]);
    expect(r.scarti[0]!.motivo).toMatch(/linea principale/);
  });
});
