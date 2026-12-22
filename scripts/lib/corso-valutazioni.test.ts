// Test delle funzioni pure di corso-valutazioni: soglia, lato di chi muove, matti. Valutazioni inventate solo per la prova.
import { describe, expect, it } from 'vitest';
import { positionKey } from '../../src/core/chess';
import { registryFrom } from '../../src/core/model';
import { CORSO_MAX_LOSS_CP, MATE_SCORE } from '../../src/core/params';
import { FONTI_PROVA } from './validate/contesto-prova';
import { classificaMosse, fenDopo, perditaCp, posizioniDaValutare } from './corso-valutazioni';
import type { ValutazioniCorso } from './corso-valutazioni';

// Arrocco possibile da tutte e due le parti: le due mosse che migliorano `sicurezzaRe`.
const BIANCO = '4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1';
const NERO = 'r3k2r/8/8/8/8/8/8/4K3 b kq - 0 1';

type Punti = { cp?: number; mate?: number };
function valutazioni(fen: string, prima: Punti, dopo: Record<string, Punti>): ValutazioniCorso {
  const voce = (p: Punti): unknown => ({ data: '2026-12-18T01:00:00Z', eval: { src: 'S3', depth: 20, nodes: 1, multipv: 1, pvs: [{ moves: [], ...p }] } });
  const voci: Record<string, unknown> = {};
  // Lo schema vuole almeno una mossa nella linea: si usa la prima legale della posizione.
  const metti = (f: string, p: Punti, mossa: string): void => {
    const v = voce(p) as { eval: { pvs: { moves: string[] }[] } };
    v.eval.pvs[0]!.moves = [mossa];
    voci[positionKey(f)] = v;
  };
  const nero = fen.split(' ')[1] === 'b';
  metti(fen, prima, nero ? 'e8e7' : 'e1e2');
  for (const [m, p] of Object.entries(dopo)) metti(fenDopo(fen, m), p, nero ? 'e1e2' : 'e8e7');
  return { voci, fonti: registryFrom(FONTI_PROVA) };
}
const uci = (l: { uci: string }[]): string[] => l.map((m) => m.uci);

describe('classificaMosse', () => {
  it('perdita esattamente alla soglia: expect; un centipedone in più: avoid', () => {
    const c = classificaMosse(BIANCO, 'sicurezzaRe', valutazioni(BIANCO, { cp: 100 }, { e1g1: { cp: 100 - CORSO_MAX_LOSS_CP }, e1c1: { cp: 99 - CORSO_MAX_LOSS_CP } }));
    expect(c.problemi).toEqual([]);
    expect(uci(c.expect)).toEqual(['e1g1']);
    expect(c.avoid).toEqual([{ uci: 'e1c1', perditaCp: CORSO_MAX_LOSS_CP + 1 }]);
  });
  it('con il Nero i punteggi (dal lato del Bianco) si girano', () => {
    const c = classificaMosse(NERO, 'sicurezzaRe', valutazioni(NERO, { cp: -300 }, { e8g8: { cp: -320 }, e8c8: { cp: 0 } }));
    expect(uci(c.expect)).toEqual(['e8g8']);
    expect(c.avoid).toEqual([{ uci: 'e8c8', perditaCp: 300 }]);
  });
  it('matti: un matto più lungo resta giusto, perdere il matto o prenderlo no', () => {
    const vinto = classificaMosse(BIANCO, 'sicurezzaRe', valutazioni(BIANCO, { mate: 3 }, { e1g1: { mate: 7 }, e1c1: { cp: 900 } }));
    expect(uci(vinto.expect)).toEqual(['e1g1']);
    expect(uci(vinto.avoid)).toEqual(['e1c1']);
    const subito = classificaMosse(BIANCO, 'sicurezzaRe', valutazioni(BIANCO, { cp: 0 }, { e1g1: { mate: -2 }, e1c1: { cp: 0 } }));
    expect(uci(subito.avoid)).toEqual(['e1g1']);
    expect(perditaCp(-(MATE_SCORE - 300), -(MATE_SCORE - 300))).toBe(0);
  });
  it('una valutazione mancante è un problema, e non si classifica quella mossa', () => {
    const c = classificaMosse(BIANCO, 'sicurezzaRe', valutazioni(BIANCO, { cp: 0 }, { e1g1: { cp: 0 } }));
    expect(c.problemi).toEqual(['dopo e1c1: valutazione mancante']);
    expect(uci(c.expect)).toEqual(['e1g1']);
  });
  /** Solo la valutazione di partenza: dopo il matto o lo stallo il motore non si interroga. */
  const soloPartenza = (fen: string, cp: number, mossa: string): ValutazioniCorso => ({
    voci: { [positionKey(fen)]: { data: '2026-12-18T01:00:00Z', eval: { src: 'S3', depth: 20, nodes: 1, multipv: 1, pvs: [{ moves: [mossa], cp }] } } },
    fonti: registryFrom(FONTI_PROVA),
  });
  it('una mossa che dà matto è giusta senza valutazione della posizione finale', () => {
    const fen = '4rkr1/4p1p1/8/8/8/8/8/4K2R w K - 0 1';
    const c = classificaMosse(fen, 'sicurezzaRe', soloPartenza(fen, 900, 'e1e2'));
    expect(c.problemi).toEqual([]);
    expect(c.expect).toEqual([{ uci: 'e1g1', perditaCp: 0 }]);
    expect(posizioniDaValutare(fen, 'sicurezzaRe').map((p) => p.fen)).toEqual([fen]);
  });
  it('una mossa che dà stallo vale zero: se si stava vincendo è da evitare', () => {
    const fen = 'k7/2K5/8/8/8/8/8/2B5 w - - 0 1';
    const c = classificaMosse(fen, 'sviluppo', soloPartenza(fen, 500, 'c1e3'));
    expect(c.avoid).toEqual([{ uci: 'c1e3', perditaCp: 500 }]);
    expect(c.problemi.some((p) => p.startsWith('dopo c1e3'))).toBe(false);
    expect(posizioniDaValutare(fen, 'sviluppo').map((p) => p.fen)).not.toContain(fenDopo(fen, 'c1e3'));
  });
  it('posizioniDaValutare: la posizione con più linee e una per ogni mossa che migliora', () => {
    expect(posizioniDaValutare(BIANCO, 'sicurezzaRe').map((p) => p.multipv)).toEqual([3, 1, 1]);
  });
});
