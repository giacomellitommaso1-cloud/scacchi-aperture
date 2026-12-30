// SPEC_HUB 6.2, una prova per riga. Valutazioni FINTE (inventate per la prova, non contenuti).
import { describe, expect, it } from 'vitest';
import type { Color, Evaluation, PvLine } from '../model/types';
import { giudicaConDati, giudicaDaDati, mossaLegale } from './giudizio';
import type { DatiMossa, FontiGiudizio } from './giudizio';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const DOPO_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1';

/** `linee`: mossa e punteggio dal punto di vista di chi muove in `colore` (cp, o `{ mate }`). */
const val = (colore: Color, linee: [string, number | { mate: number }][], depth = 20): Evaluation => {
  const s = colore === 'w' ? 1 : -1;
  const pvs: PvLine[] = linee.map(([m, v]) => (typeof v === 'number' ? { moves: [m], cp: s * v } : { moves: [m], mate: s * v.mate }));
  return { src: 's', depth, multipv: pvs.length, pvs };
};

const CASI = [
  { colore: 'w' as const, fen: INIZIO, attesa: 'e2e4', seconda: 'd2d4', terza: 'c2c4', fuori: 'a2a3', risposta: 'e7e5' },
  { colore: 'b' as const, fen: DOPO_E4, attesa: 'e7e5', seconda: 'c7c5', terza: 'e7e6', fuori: 'a7a6', risposta: 'g1f3' },
];

describe.each(CASI)('giudicaConDati, $colore', ({ colore, fen, attesa, seconda, terza, fuori, risposta }) => {
  const g = (uci: string, d: DatiMossa = {}, sogliaCp = 30) => giudicaConDati({ fen, uci, attesa, colore, sogliaCp, ...d });
  /** B = 40, Z = 9 (entro la soglia di 31). */
  const stretta = val(colore, [[attesa, 40], [seconda, 10], [terza, 9]]);
  /** Valutazione dopo la mia mossa: muove l'avversario, il punteggio resta dal mio punto di vista. */
  const dopo = (cp: number, depth = 20) => val(colore, [[risposta, cp]], depth);

  it('mossa del repertorio, anche senza alcun dato', () => {
    expect(g(attesa)).toBe('giusta');
  });
  it('tra le linee: entro la soglia (inclusa) equivalente, oltre sbagliata', () => {
    expect(g(seconda, { eval: stretta })).toBe('equivalente');
    expect(g(terza, { eval: stretta })).toBe('sbagliata');
    // Gare: soglia 50.
    expect(g(terza, { eval: stretta }, 50)).toBe('equivalente');
    // La linea vale più dei dati sulla posizione dopo.
    expect(g(terza, { eval: stretta, dopo: [dopo(40)] })).toBe('sbagliata');
  });
  it('non calcolata e B − Z oltre la soglia: sbagliata; entro la soglia e senza altro: senza analisi', () => {
    expect(g(fuori, { eval: stretta })).toBe('sbagliata');
    expect(g(fuori, { eval: stretta }, 31)).toBe('senza-analisi');
    expect(g(fuori, { eval: stretta }, 50)).toBe('senza-analisi');
    // Una linea sola: B = Z, non prova niente.
    expect(g(fuori, { eval: val(colore, [[attesa, 500]]) })).toBe('senza-analisi');
  });
  it('posizione dopo la mossa: buona entro la soglia, errore da 100 in su, in mezzo o senza dati nulla', () => {
    const d = (cp: number) => g(fuori, { eval: stretta, dopo: [dopo(cp)] }, 50);
    expect(d(40)).toBe('equivalente');
    expect(d(90)).toBe('equivalente');
    expect(d(-10)).toBe('equivalente');
    expect(d(-11)).toBe('senza-analisi');
    expect(d(-59)).toBe('senza-analisi');
    expect(d(-60)).toBe('sbagliata');
    expect(g(fuori, { eval: stretta, dopo: [undefined, undefined] }, 50)).toBe('senza-analisi');
  });
  it('due analisi dopo la mossa: si conclude solo se concordano', () => {
    const d = (a: number, b: number) => g(fuori, { eval: stretta, dopo: [dopo(a), dopo(b)] }, 50);
    expect(d(40, 0)).toBe('equivalente');
    expect(d(-60, -200)).toBe('sbagliata');
    expect(d(40, -200)).toBe('senza-analisi');
  });
  it('profondità minima 18, per la posizione e per quella dopo', () => {
    const bassa = { ...stretta, depth: 17 };
    expect(g(seconda, { eval: bassa })).toBe('senza-analisi');
    expect(g(fuori, { eval: bassa, dopo: [dopo(-500)] })).toBe('senza-analisi');
    expect(g(fuori, { eval: stretta, dopo: [dopo(-500, 17)] }, 50)).toBe('senza-analisi');
    expect(g(seconda, { eval: { ...stretta, depth: 18 } })).toBe('equivalente');
  });
  it('tra due matti a mio favore non c’è errore, per quanto più lungo', () => {
    const lungo = val(colore, [[attesa, { mate: 3 }], [seconda, { mate: 5 }], [terza, { mate: 9 }]]);
    expect(g(seconda, { eval: lungo })).toBe('equivalente');
    expect(g(terza, { eval: lungo })).toBe('equivalente');
    // Non calcolata con l'ultima linea ancora matto: le linee non provano nulla.
    expect(g(fuori, { eval: lungo })).toBe('senza-analisi');
    expect(g(fuori, { eval: lungo, dopo: [val(colore, [[risposta, { mate: 20 }]])] })).toBe('equivalente');
    // Il matto perso resta provato dall'analisi dopo la mossa.
    expect(g(fuori, { eval: lungo, dopo: [dopo(900)] })).toBe('sbagliata');
  });
  it('le linee dicono errore ma l’analisi dopo la mossa dice buona: non provato', () => {
    expect(g(fuori, { eval: stretta, dopo: [dopo(40)] })).toBe('senza-analisi');
    expect(g(fuori, { eval: stretta, dopo: [dopo(40), dopo(-200)] })).toBe('senza-analisi');
    expect(g(fuori, { eval: stretta, dopo: [dopo(-10)] })).toBe('sbagliata');
    expect(g(fuori, { eval: stretta, dopo: [dopo(40, 17)] })).toBe('sbagliata');
  });
  it('matti nelle linee e dopo la mossa', () => {
    const matto = val(colore, [[attesa, { mate: 3 }], [seconda, { mate: 3 }], [terza, 800]]);
    expect(g(seconda, { eval: matto })).toBe('equivalente');
    expect(g(terza, { eval: matto })).toBe('sbagliata');
    expect(g(fuori, { eval: matto })).toBe('sbagliata');
    // Mi danno matto dopo la mossa.
    expect(g(fuori, { eval: stretta, dopo: [val(colore, [[risposta, { mate: -2 }]])] })).toBe('sbagliata');
    // Resto in matto forzato a mio favore, un turno dopo.
    const tuttiMatti = val(colore, [[attesa, { mate: 3 }], [seconda, { mate: 3 }]]);
    expect(g(fuori, { eval: tuttiMatti, dopo: [val(colore, [[risposta, { mate: 2 }]])] })).toBe('equivalente');
  });
});

describe('matto e stallo sulla scacchiera', () => {
  it('chi dà matto non sbaglia mai, anche senza analisi: Bianco e Nero', () => {
    const bianco = '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1';
    const nero = 'r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1';
    expect(giudicaConDati({ fen: bianco, uci: 'a1a8', attesa: 'g1f1', colore: 'w' })).toBe('equivalente');
    expect(giudicaConDati({ fen: nero, uci: 'a8a1', attesa: 'g8f8', colore: 'b', eval: val('b', [['g8f8', 900], ['g8h8', 0]]) })).toBe('equivalente');
  });
  it('stallo = 0: sbagliata se si vinceva, equivalente se era pari', () => {
    const fen = '7k/8/6K1/8/8/8/8/5Q2 w - - 0 1';
    const o = { fen, uci: 'f1f7', attesa: 'f1f6', colore: 'w' as const };
    expect(giudicaConDati({ ...o, eval: val('w', [['f1f6', 900], ['f1f5', 900]]) })).toBe('sbagliata');
    expect(giudicaConDati({ ...o, eval: val('w', [['f1f6', 0], ['f1f5', 0]]) })).toBe('equivalente');
  });
});

it('nessuna sbagliata con B − Z entro la soglia e nessun altro dato (B, Z e soglie a tappeto)', () => {
  for (let soglia = 10; soglia <= 50; soglia += 5) {
    for (let perdita = 0; perdita <= soglia; perdita++) {
      const e = val('w', [['e2e4', 20], ['d2d4', 20 - perdita]]);
      expect(giudicaConDati({ fen: INIZIO, uci: 'a2a3', attesa: 'e2e4', colore: 'w', sogliaCp: soglia, eval: e })).toBe('senza-analisi');
    }
  }
});

it('mossaLegale: illegale = null; l’arrocco scritto come re su torre diventa standard', () => {
  expect(mossaLegale(INIZIO, 'e2e5')).toBeNull();
  expect(mossaLegale('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1h1')).toBe('e1g1');
});

describe('giudicaDaDati', () => {
  const stretta = val('w', [['e2e4', 40], ['d2d4', 30]]);
  const male = val('w', [['e7e5', -200]]);
  const letture: string[] = [];
  const fonti = (o: { p?: Evaluation; conf?: Evaluation; dopo?: Evaluation; rotto?: boolean }): FontiGiudizio => ({
    posizione: async (key) => {
      letture.push('pos');
      const e = key.startsWith(INIZIO.split(' ')[0]!) ? o.p : o.dopo;
      return e ? { eval: e } : null;
    },
    confutazioni: async () => {
      letture.push('conf');
      if (o.rotto) throw new Error('file illeggibile');
      return o.conf ? { byMove: { a2a3: o.conf } } : null;
    },
  });
  const g = (uci: string, f: FontiGiudizio) => {
    letture.length = 0;
    return giudicaDaDati({ fen: INIZIO, uci, attesa: 'e2e4', colore: 'w', sogliaCp: 30, dati: f });
  };

  it('carica il meno possibile', async () => {
    expect(await g('e2e4', fonti({}))).toBe('giusta');
    expect(letture).toEqual([]);
    expect(await g('d2d4', fonti({ p: stretta }))).toBe('equivalente');
    expect(letture).toEqual(['pos']);
    expect(await g('a2a3', fonti({}))).toBe('senza-analisi');
    expect(letture).toEqual(['pos']);
  });
  it('conf/ e pos/ dopo la mossa; un file illeggibile è un dato che manca', async () => {
    expect(await g('a2a3', fonti({ p: stretta, conf: male }))).toBe('sbagliata');
    expect(await g('a2a3', fonti({ p: stretta, dopo: male }))).toBe('sbagliata');
    expect(await g('a2a3', fonti({ p: stretta, dopo: male, rotto: true }))).toBe('sbagliata');
    expect(await g('a2a3', fonti({ p: stretta, rotto: true }))).toBe('senza-analisi');
  });
  it('mossa non calcolata data per errore dalle linee: si guarda comunque dopo la mossa', async () => {
    const larga = val('w', [['e2e4', 40], ['d2d4', -200]]);
    expect(await g('a2a3', fonti({ p: larga, conf: val('w', [['e7e5', 30]]) }))).toBe('senza-analisi');
    expect(await g('a2a3', fonti({ p: larga, dopo: val('w', [['e7e5', 30]]) }))).toBe('senza-analisi');
    expect(await g('a2a3', fonti({ p: larga }))).toBe('sbagliata');
    expect(await g('d2d4', fonti({ p: larga }))).toBe('sbagliata');
    expect(letture).toEqual(['pos']);
  });
});
