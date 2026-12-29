import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey, sanToUci } from '../core/chess';
import type { AlberoUnito, Color, NodoUnito } from '../core/model/types';
import { INITIAL_FEN } from '../core/repertoire';
import { uscitaDalRepertorio } from './uscita';

/** Mosse UCI da una sequenza in notazione. */
const uci = (san: string): string[] => {
  let fen = INITIAL_FEN;
  return san.split(' ').filter(Boolean).map((s) => {
    const m = sanToUci(fen, s);
    fen = applicaUci(fen, m);
    return m;
  });
};
const fenDi = (mosse: readonly string[]) => mosse.reduce((f, m) => applicaUci(f, m), INITIAL_FEN);
const chiave = (san: string) => positionKey(fenDi(uci(san)));

/** Albero finto dalle linee scritte in notazione: le mie mosse sono quelle del colore dell'albero. */
function albero(color: Color, linee: string[], id = `${color}-finto`): AlberoUnito {
  const nodes: NodoUnito[] = [{ key: positionKey(INITIAL_FEN), ply: 0, reach: 1, giro: 1, fasce: [1] }];
  const indice = new Map([['', 0]]);
  for (const linea of linee) {
    const mosse = uci(linea);
    mosse.forEach((m, i) => {
      const padre = indice.get(mosse.slice(0, i).join(' '))!;
      if ((i % 2 === 0) === (color === 'w')) nodes[padre]!.my = { uci: m } as NonNullable<NodoUnito['my']>;
      const k = mosse.slice(0, i + 1).join(' ');
      if (indice.has(k)) return;
      indice.set(k, nodes.length);
      nodes.push({ key: positionKey(fenDi(mosse.slice(0, i + 1))), ply: i + 1, reach: 1, giro: 1, fasce: [1], parent: padre, via: m });
    });
  }
  return { id, color, bands: [1], params: {}, nodes, metrics: { solidityCp: 0, popularity: 0, positions: [] } };
}

const ITALIANA = albero('w', ['e4 e5 Nf3 Nc6 Bc4 Bc5 c3', 'e4 c5 Nf3 d6']);
const rep = (...alberi: AlberoUnito[]) => alberi.map((a) => ({ albero: a }));
const esce = (san: string, myColor: Color = 'w', r = rep(ITALIANA)) => uscitaDalRepertorio({ moves: uci(san), myColor }, r);

describe('uscita dal repertorio', () => {
  it('uscita mia: la mossa attesa, la scheda e la posizione', () => {
    expect(esce('e4 e5 Nf3 Nc6 Bb5 a6')).toMatchObject({
      tipo: 'mia', ply: 4, mossa: 3, giocata: 'f1b5', attesa: 'f1c4', trasposizione: false, alberoId: 'w-finto',
      cardId: `w:${chiave('e4 e5 Nf3 Nc6')}`, key: chiave('e4 e5 Nf3 Nc6'), dopo: { key: chiave('e4 e5 Nf3 Nc6 Bb5') },
    });
    expect(esce('d4 d5')).toMatchObject({ tipo: 'mia', ply: 0, mossa: 1, giocata: 'd2d4', attesa: 'e2e4' });
  });

  it('uscita dell’avversario', () => {
    expect(esce('e4 e5 Nf3 d6 d4')).toMatchObject({
      tipo: 'avversario', ply: 3, mossa: 2, giocata: 'd7d6', dopo: { key: chiave('e4 e5 Nf3 d6') },
    });
  });

  it('linea finita, anche se la partita va avanti o finisce lì', () => {
    expect(esce('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4')).toMatchObject({ tipo: 'linea-finita', ply: 7 });
    expect(esce('e4 e5 Nf3 Nc6 Bc4 Bc5 c3')).toMatchObject({ tipo: 'linea-finita', ply: 7 });
  });

  it('partita troppo corta: finita dentro il repertorio, o senza mosse', () => {
    expect(esce('e4 e5')).toMatchObject({ tipo: 'partita-finita', ply: 2 });
    expect(esce('')).toBeNull();
  });

  it('trasposizione: un altro ordine di mosse rientra da solo', () => {
    // Nf3 prima di e4 non è nelle linee; dopo 2. e4 Nc6 la posizione è di nuovo quella dell'albero.
    expect(esce('Nf3 e5 e4 Nc6 Bc4 Nf6')).toMatchObject({ tipo: 'avversario', ply: 5, giocata: 'g8f6', trasposizione: true });
  });

  it('dopo un’uscita mia la partita rientra per trasposizione: vale l’ultima posizione', () => {
    expect(esce('e4 e5 Bc4 Nc6 Nf3 Bc5 d3')).toMatchObject({
      tipo: 'mia', ply: 6, giocata: 'd2d3', attesa: 'c2c3', trasposizione: true,
    });
  });

  it('con il Nero, anche con due repertori (contro 1.e4 e contro 1.d4)', () => {
    const e4 = albero('b', ['e4 c5 Nf3 d6 d4'], 'b-e4');
    const d4 = albero('b', ['d4 Nf6 c4 e6'], 'b-d4');
    const r = rep(e4, d4, ITALIANA);
    expect(esce('e4 e5 Nf3', 'b', r)).toMatchObject({ tipo: 'mia', ply: 1, mossa: 1, giocata: 'e7e5', attesa: 'c7c5', alberoId: 'b-e4' });
    expect(esce('d4 Nf6 Bf4', 'b', r)).toMatchObject({ tipo: 'avversario', ply: 2, giocata: 'c1f4', alberoId: 'b-d4' });
    expect(esce('c4 e5', 'b', r)).toMatchObject({ tipo: 'avversario', ply: 0, giocata: 'c2c4' });
  });

  it('mossa cambiata: vale quella dell’utente anche se l’albero mostrato è quello consigliato', () => {
    const r = [{ albero: ITALIANA, scelte: [{ key: chiave('e4 e5 Nf3 Nc6'), uci: 'f1b5' }] }];
    expect(esce('e4 e5 Nf3 Nc6 Bc4', 'w', r)).toMatchObject({ tipo: 'mia', giocata: 'f1c4', attesa: 'f1b5' });
    expect(esce('e4 e5 Nf3 Nc6 Bb5 a6', 'w', r)).toMatchObject({ tipo: 'linea-finita', ply: 4 });
  });

  it('arrocco scritto e1h1 nella partita: è la stessa mossa di e1g1', () => {
    const r = rep(albero('w', ['e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3']));
    const moves = uci('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4');
    expect(moves[6]).toBe('e1g1');
    moves[6] = 'e1h1';
    expect(uscitaDalRepertorio({ moves, myColor: 'w' }, r)).toMatchObject({ tipo: 'mia', ply: 8, giocata: 'd2d4', attesa: 'd2d3' });
    expect(uscitaDalRepertorio({ moves: moves.slice(0, 7), myColor: 'w' }, r)).toMatchObject({ tipo: 'partita-finita', ply: 7 });
  });

  it('promozione: conta anche il pezzo scelto', () => {
    const r = rep(albero('w', ['e4 d5 exd5 c6 dxc6 Nf6 cxb7 Nbd7 bxa8=Q']));
    expect(esce('e4 d5 exd5 c6 dxc6 Nf6 cxb7 Nbd7 bxa8=N', 'w', r)).toMatchObject({
      tipo: 'mia', ply: 8, giocata: 'b7a8n', attesa: 'b7a8q',
    });
    expect(esce('e4 d5 exd5 c6 dxc6 Nf6 cxb7 Nbd7 bxa8=Q', 'w', r)).toMatchObject({ tipo: 'linea-finita', ply: 9 });
  });

  it('due repertori dello stesso colore con mosse diverse: valgono entrambe, attesa e albero del primo', () => {
    const r = rep(albero('w', ['e4 e5 Nf3 Nc6'], 'primo'), albero('w', ['e4 e5 Bc4 Nc6'], 'secondo'));
    expect(esce('e4 e5 Nf3 Nc6', 'w', r)).toMatchObject({ tipo: 'linea-finita' });
    expect(esce('e4 e5 Bc4 Nc6', 'w', r)).toMatchObject({ tipo: 'linea-finita' });
    expect(esce('e4 e5 d4', 'w', r)).toMatchObject({ tipo: 'mia', giocata: 'd2d4', attesa: 'g1f3', alberoId: 'primo' });
  });

  it('l’albero indicato è quello che dà la mossa attesa, non il primo che ha la posizione', () => {
    const r = rep(albero('w', ['e4 e5'], 'corto'), albero('w', ['e4 e5 Nf3 Nc6'], 'lungo'));
    expect(esce('e4 e5 Bc4', 'w', r)).toMatchObject({ tipo: 'mia', attesa: 'g1f3', alberoId: 'lungo' });
  });

  it('niente riquadro: repertorio vuoto, altro colore, posizione iniziale diversa, mosse illegali', () => {
    const moves = uci('e4 e5');
    expect(uscitaDalRepertorio({ moves, myColor: 'w' }, [])).toBeNull();
    expect(uscitaDalRepertorio({ moves, myColor: 'b' }, rep(ITALIANA))).toBeNull();
    const startFen = '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1';
    expect(uscitaDalRepertorio({ moves: ['e2e4'], myColor: 'w', startFen }, rep(ITALIANA))).toBeNull();
    expect(uscitaDalRepertorio({ moves: ['e2e5'], myColor: 'w' }, rep(ITALIANA))).toBeNull();
    expect(uscitaDalRepertorio({ moves, myColor: 'w', startFen: INITIAL_FEN }, rep(ITALIANA))).not.toBeNull();
  });
});
