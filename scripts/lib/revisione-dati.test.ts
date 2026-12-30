// Correzioni dalla revisione della pipeline (V2-020 b). DATI DI PROVA SINTETICI: valutazioni inventate solo per le regole.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fattiConfutazione } from '../../src/core/explain/confutazione';
import type { Evaluation, SourceRef } from '../../src/core/model';
import { analisiDopo, perditaDi } from './confutazioni';
import { RADICE } from './token';
import { aggiungiFonte, filtraArchivio } from './valutazioni';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const ev = (...pvs: Evaluation['pvs']): Evaluation => ({ src: 'prova', depth: 20, multipv: pvs.length, pvs });

describe('doppioni tolti prima di scegliere la valutazione', () => {
  it('una d30 [a,a,b] non batte una d24 con tre linee distinte', async () => {
    const pv = (m: string) => ({ cp: 10, line: m });
    const riga = JSON.stringify({ fen: INIZIO, evals: [
      { depth: 30, knodes: 2, pvs: [pv('e2e4'), pv('e2e4'), pv('d2d4')] },
      { depth: 24, knodes: 1, pvs: [pv('e2e4'), pv('d2d4'), pv('c2c4')] },
    ] });
    async function* righe(): AsyncGenerator<string> { yield riga; }
    const e = (await filtraArchivio(righe(), new Set([INIZIO]))).trovate.get(INIZIO)!;
    expect([e.depth, e.pvs.length]).toEqual([24, 3]);
  });
});

describe('metadati di fonte', () => {
  it('lo stesso id con altri metadati è un errore', () => {
    const f = (retrievedAt: string): SourceRef => ({ id: 'x', kind: 'lichess-eval-archive', url: 'u', retrievedAt, version: 'v', license: 'l', params: {} });
    const fonti: Record<string, SourceRef> = {};
    aggiungiFonte(fonti, f('2026-01-01T00:00:00Z'));
    aggiungiFonte(fonti, f('2026-01-01T00:00:00Z'));
    expect(() => aggiungiFonte(fonti, f('2026-02-01T00:00:00Z'))).toThrow(/due passaggi/);
  });
});

describe('confutazione: una sola analisi per linea, numero e giudizio', () => {
  const p = INIZIO;
  const q = ev({ moves: ['e7e5'], cp: -70 }); // dopo 1.f3: un'altra analisi, che direbbe «errore»
  const inP = ev({ moves: ['e2e4', 'e7e5'], cp: 30 }, { moves: ['f2f3', 'd7d5'], cp: -5 });
  const fatti = (evalP: Evaluation, dalVivo = false) => fattiConfutazione({ p, uci: 'f2f3', level: 2, valutazioneQ: q, recordP: { key: p, eval: evalP }, dalVivo }).fatti;

  it('se P ha la linea della mossa, vale quella', () => {
    expect(analisiDopo(p, 'f2f3', inP, q)).toEqual({ src: 'prova', depth: 20, multipv: 1, pvs: [{ cp: -5, moves: ['d7d5'] }] });
    expect(perditaDi(p, 'f2f3', inP, analisiDopo(p, 'f2f3', inP, q)!)).toBe(35);
    for (const vivo of [false, true]) {
      expect(fatti(inP, vivo).perdita?.minCp).toBe(35);
      expect(fatti(inP, vivo).migliore?.uci).toBe('d7d5');
    }
  });
  it('se P non ha la mossa, numero e linea vengono dall\'analisi dopo', () => {
    const senza = ev({ moves: ['e2e4', 'e7e5'], cp: 30 });
    expect(analisiDopo(p, 'f2f3', senza, q)).toBe(q);
    expect(fatti(senza).perdita?.minCp).toBe(100);
  });
  it('se la linea di P finisce con la mia mossa la voce si scarta e non si dà nessun numero', () => {
    const corta = ev({ moves: ['e2e4', 'e7e5'], cp: 30 }, { moves: ['f2f3'], cp: -5 });
    expect(analisiDopo(p, 'f2f3', corta, q)).toBeNull();
    expect(fatti(corta).perdita).toBeUndefined();
    expect(fatti(corta).confronto).toBeUndefined();
  });
});

describe('data:repertori', () => {
  it('--pubblica con --livelli parziale è un errore, prima di scrivere', () => {
    const r = spawnSync('npx', ['tsx', join('scripts', 'data-repertori.ts'), '--livelli=2', '--pubblica'], { cwd: RADICE, encoding: 'utf8' });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('vuole tutti i livelli');
  }, 60_000);
});
