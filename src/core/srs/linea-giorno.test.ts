import { describe, expect, it } from 'vitest';
import { alberoFinto } from './alberi-finti';
import type { Evaluation, ExtraAnswer } from '../model/types';
import { giornoPrima } from './day';
import { giudicaMossa, mossaLegale } from './giudizio';
import { domandeLinea, lineaDelGiorno, lineaFatta, lineeCandidate, sceltaPerData } from './linea-giorno';

const A = 'e2e4 e7e5 g1f3 b8c6 f1c4';
const B = 'e2e4 c7c5 g1f3';
const C = 'e2e4 e7e6 d2d4';
const TRE = alberoFinto('t', [A, B, C]);
const giorno = (n: number): string => new Date(Date.UTC(2026, 9, 1) + n * 86_400_000).toISOString().slice(0, 10);

describe('scelta per data', () => {
  it('N = 0, 1, 2', () => {
    expect(sceltaPerData([], giorno(0))).toBeUndefined();
    expect(sceltaPerData(['a'], giorno(0))).toBe('a');
    const due = Array.from({ length: 6 }, (_, i) => sceltaPerData(['a', 'b'], giorno(i)));
    due.slice(1).forEach((x, i) => expect(x).not.toBe(due[i]));
  });
  it.each([3, 4, 7])('N = %i: un giro intero senza ripetizioni e mai due giorni uguali di fila', (n) => {
    const ids = Array.from({ length: n }, (_, i) => `l${i}`);
    const d0 = Date.parse('2026-01-01T00:00:00Z') / 86_400_000;
    const inizio = (n - (d0 % n)) % n;
    let prima: string | undefined;
    const g = (i: number) => new Date((d0 + i) * 86_400_000).toISOString().slice(0, 10);
    for (let giro = 0; giro < 40; giro++) {
      const uscite = Array.from({ length: n }, (_, i) => sceltaPerData(ids, g(inizio + giro * n + i))!);
      expect(new Set(uscite).size).toBe(n);
      for (const x of uscite) { expect(x).not.toBe(prima); prima = x; }
    }
  });
});

describe('linea del giorno', () => {
  it('nessun albero o linee troppo corte: niente', () => {
    expect(lineaDelGiorno({ alberi: [], giorno: giorno(0) })).toBeUndefined();
    expect(lineaDelGiorno({ alberi: [alberoFinto('c', ['e2e4 e7e5'])], giorno: giorno(0) })).toBeUndefined();
    expect(lineeCandidate([alberoFinto('c', ['e2e4 e7e5 g1f3'])])).toHaveLength(1);
  });
  it('stessa data stessa linea; la salvata di oggi resta anche se gli alberi cambiano', () => {
    const a = lineaDelGiorno({ alberi: [TRE], giorno: giorno(0) })!;
    expect(lineaDelGiorno({ alberi: [TRE], giorno: giorno(0) })!.linea.id).toBe(a.linea.id);
    const salvata = { ...a.memo, mossa: 2 };
    const piu = alberoFinto('t', [A, B, C, 'e2e4 c7c6 d2d4', 'e2e4 d7d6 d2d4']);
    const dopo = lineaDelGiorno({ alberi: [piu], giorno: giorno(0), salvata })!;
    expect(dopo.linea.id).toBe(a.linea.id);
    expect(dopo.memo.mossa).toBe(2);
    // Salvata di una linea che non c'è più: si ricalcola.
    expect(lineaDelGiorno({ alberi: [TRE], giorno: giorno(0), salvata: { ...salvata, lineaId: 'no' } })!.memo.mossa).toBe(0);
  });
  it('mai la stessa della salvata di ieri', () => {
    for (let i = 1; i < 10; i++) {
      const oggi = lineaDelGiorno({ alberi: [TRE], giorno: giorno(i) })!;
      const salvata = { giorno: giornoPrima(giorno(i)), lineaId: oggi.linea.id, mossa: 3 };
      expect(lineaDelGiorno({ alberi: [TRE], giorno: giorno(i), salvata })!.linea.id).not.toBe(oggi.linea.id);
    }
  });
  it('domande e «fatta» a cavallo di mezzanotte', () => {
    const linea = lineeCandidate([TRE]).find((l) => l.mosse.join(' ') === A)!;
    const d = domandeLinea(linea);
    expect(d.map((x) => [x.item, x.uci])).toEqual([['0', 'e2e4'], ['2', 'g1f3'], ['4', 'f1c4']]);
    expect(d[2]!.mosse).toEqual(A.split(' ').slice(0, 4));
    const risposta: ExtraAnswer = { id: 'i', ts: '2026-10-01T21:59:00Z', kind: 'linea', run: 'r', ref: linea.id, item: '4', result: 'sbagliata', ms: 1, deviceId: 'd' };
    const base = { linea, timeZone: 'Europe/Rome' };
    expect(lineaFatta({ ...base, answers: [risposta], giorno: '2026-10-01' })).toBe(true);
    expect(lineaFatta({ ...base, answers: [risposta], giorno: '2026-10-02' })).toBe(false);
    expect(lineaFatta({ ...base, answers: [{ ...risposta, item: '2' }], giorno: '2026-10-01' })).toBe(false);
    expect(lineaFatta({ ...base, answers: [{ ...risposta, kind: 'sfida' }], giorno: '2026-10-01' })).toBe(false);
  });
});

describe('giudizio della mossa di repertorio', () => {
  const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const valutazione: Evaluation = { src: 's', depth: 20, multipv: 3, pvs: [{ moves: ['e2e4'], cp: 40 }, { moves: ['d2d4'], cp: 10 }, { moves: ['c2c4'], cp: 9 }] };
  const g = (uci: string, e?: Evaluation) => giudicaMossa({ fen, uci, attesa: 'e2e4', colore: 'w', eval: e });
  it('giusta, equivalente al limite di 30, sbagliata appena oltre, senza analisi', () => {
    expect(g('e2e4')).toBe('giusta');
    expect(g('d2d4', valutazione)).toBe('equivalente');
    expect(g('c2c4', valutazione)).toBe('sbagliata');
    expect(g('a2a3')).toBe('senza-analisi');
    expect(mossaLegale(fen, 'e2e5')).toBeNull();
  });
});
