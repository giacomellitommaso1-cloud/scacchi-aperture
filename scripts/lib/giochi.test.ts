import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { FileValuta, PositionRecord } from '../../src/core/model';
import { controllaGradiValuta } from '../../src/core/valuta';
import { leggiPosizioni } from './dati-pubblicati';
import { esaminaValuta, figlie, scegliValuta } from './giochi';
import type { CandidataValuta } from './giochi';
import { tipoDi } from './validate/file-tipi';
import { registryFrom } from '../../src/core/model';
import { FONTI_PROVA } from './validate/contesto-prova';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const record = (cp: number, mossa = 'e2e4', depth = 30, key = INIZIO): PositionRecord => ({ key, eval: { src: 'S', depth, multipv: 1, pvs: [{ cp, moves: [mossa] }] } });

describe('filtri di Valuta', () => {
  it('classe, numeri identici a quelli della valutazione', () => {
    expect(esaminaValuta(record(30))).toMatchObject({ classe: 'pari', cp: 30, depth: 30, src: 'S' });
    expect(esaminaValuta(record(100))).toMatchObject({ classe: 'bianco' });
    expect(esaminaValuta(record(-100))).toMatchObject({ classe: 'nero' });
  });
  it.each([
    ['ambigua', record(31)], ['ambigua', record(-99)], ['troppo-ovvia', record(601)], ['profondita', record(0, 'e2e4', 21)],
    ['matto', { key: INIZIO, eval: { src: 'S', depth: 30, multipv: 1, pvs: [{ mate: 3, moves: ['e2e4'] }] } } as PositionRecord],
    ['scacco', record(0, 'c2c3', 30, 'rnbqk1nr/pppp1ppp/8/4p3/1b1PP3/8/PPP2PPP/RNBQKBNR w KQkq -')],
    ['non-ferma', record(0, 'e4d5', 30, 'rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -')],
  ])('%s', (motivo, r) => expect(esaminaValuta(r)).toBe(motivo));
  it('senza valutazione non è una candidata', () => expect(esaminaValuta({ key: INIZIO })).toBeUndefined());
});

describe('scelta di Valuta', () => {
  const voce = (key: string, partite: number): CandidataValuta => ({ key, partite, cp: 0, depth: 30, src: 'S', classe: 'pari', difficolta: 'facile' });
  it('prima le più giocate, mai due a una mossa di distanza', () => {
    const dopo = figlie(INIZIO)[0]!;
    const lontana = '4k3/8/8/8/8/8/8/4K3 w - -';
    const s = scegliValuta([voce(dopo, 5), voce(INIZIO, 10), voce(lontana, 1)], 3, 0);
    expect(s.voci.map((v) => v.key).sort()).toEqual([INIZIO, lontana].sort());
    expect(s.troppoVicine).toBe(1);
    expect(s.voci[0]).not.toHaveProperty('partite');
  });
});

describe('file pubblicato', () => {
  const FILE = 'public/data/giochi/valuta.json.gz';
  it.runIf(existsSync(FILE))('400 per classe, gradi giusti, numeri identici a pos/, nessuna coppia a una mossa', { timeout: 60_000 }, () => {
    const { posizioni } = JSON.parse(gunzipSync(readFileSync(FILE)).toString()) as FileValuta;
    const pos = leggiPosizioni('public/data');
    expect(controllaGradiValuta(posizioni)).toEqual([]);
    const chiavi = new Set(posizioni.map((v) => v.key));
    expect(chiavi.size).toBe(1200);
    for (const c of ['bianco', 'pari', 'nero']) expect(posizioni.filter((v) => v.classe === c)).toHaveLength(400);
    for (const v of posizioni) {
      const e = pos.get(v.key)!.eval!;
      expect([v.cp, v.depth, v.src]).toEqual([e.pvs[0]!.cp, e.depth, e.src]);
      expect(figlie(v.key).filter((k) => chiavi.has(k))).toEqual([]);
    }
  });
});

describe('V1: valuta.json.gz', () => {
  const tipo = tipoDi('public/data/giochi/valuta.json.gz')!;
  const ctx = { sources: registryFrom(FONTI_PROVA) };
  it('fonte ignota e gradi mancanti: scarto', () => {
    const file = { formatVersion: 1, posizioni: [{ key: INIZIO, cp: 0, depth: 30, src: 'X', classe: 'pari', difficolta: 'facile' }] };
    const motivi = tipo.valida(file, ctx, 'file').map((e) => e.reason).join(' | ');
    expect(motivi).toMatch(/fonte assente/);
    expect(motivi).toMatch(/ne servono almeno/);
  });
});
