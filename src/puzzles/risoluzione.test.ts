// Test della risoluzione mossa per mossa. I puzzle sono righe vere dell'archivio (public/data/puzzles); `PROVA` = posizione costruita.
import { describe, expect, it } from 'vitest';
import { caricaPosizione } from '../core/chess';
import type { Puzzle } from '../core/model';
import { ERRORI_MASSIMI, giocaPuzzle, iniziaPuzzle, soluzioneDaMostrare, tentatoSenzaFinire } from './risoluzione';
import type { Risposta, StatoPuzzle } from './risoluzione';

const base = { rating: 800, rd: 80, popularity: 100, plays: 1000, openingTags: [], families: [], rowHash: 'x', src: 'lichess-puzzles' };
const pz = (id: string, fen: string, moves: string[], themes: string[]): Puzzle => ({ id, fen, moves, themes, ...base });

const MATTO1 = pz('V91TC', '1r2R1k1/p4ppp/8/3p1P2/QP3q2/2B5/P1P3Pn/6K1 b - - 1 29', ['b8e8', 'a4e8'], ['mateIn1']);
const DUE_MATTI = pz('4ORdB', '5rk1/6p1/1B5p/3PQ3/2p4q/2P3n1/6R1/R4rK1 w - - 2 37', ['a1f1', 'f8f1'], ['mate', 'mateIn1']);
const PROMOZIONE = pz('l3oYI', '3r4/1Bb5/2P3k1/p4p2/P1RB4/3p4/3P2p1/3K1rR1 w - - 2 40', ['g1f1', 'g2f1q'], ['mate', 'mateIn1', 'promotion']);
const SOTTOPROMOZIONE = pz('JJFoq', '2r5/1b3pkp/p3pNp1/6P1/P4P2/4b2P/1P1R1p1K/2R5 w - - 1 33', ['c1c8', 'f2f1n'], ['mate', 'mateIn1']);
const MATTO2 = pz('rDYc1', '5r1k/p4rpp/2p5/8/4P3/2NQ4/PPPB2PP/4q2K w - - 0 25', ['d2e1', 'f7f1', 'd3f1', 'f8f1'], ['mateIn2']);
const LUNGO = pz('g0r7q', '2r3k1/pp3ppp/4p3/3pP3/1P1Pq3/P5Q1/2r1NP2/R3R1K1 w - - 8 23', ['a1c1', 'c2c1', 'e1c1', 'c8c1', 'e2c1', 'e4e1', 'g1g2', 'e1c1'], ['fork']);

const inizia = (p: Puzzle): StatoPuzzle => {
  const s = iniziaPuzzle(p);
  if (!s) throw new Error('puzzle non valido');
  return s;
};
const tipo = (r: Risposta): string => r.tipo;
/** Una mossa legale che non è tra quelle date e non dà matto. */
function altraMossa(fen: string, escludi: readonly string[]): string {
  for (const m of caricaPosizione(fen).moves({ verbose: true })) {
    const uci = `${m.from}${m.to}${m.promotion ?? ''}`;
    if (escludi.includes(uci)) continue;
    const g = caricaPosizione(fen);
    g.move(m);
    if (!g.isCheckmate()) return uci;
  }
  throw new Error('nessuna mossa');
}
const stato = (r: Risposta): StatoPuzzle => {
  if (r.tipo === 'illegale') throw new Error('mossa illegale');
  return r.stato;
};

describe('inizio: la posizione mostrata è quella dopo la prima mossa', () => {
  it('tratto, lato e soluzione', () => {
    const s = inizia(MATTO1);
    expect(s.fenIniziale.split(' ')[0]).toBe('4r1k1/p4ppp/8/3p1P2/QP3q2/2B5/P1P3Pn/6K1'); // dopo Txe8 del Nero
    expect(s.lato).toBe('w');
    expect(s.soluzione).toEqual(['a4e8']);
    expect(inizia(MATTO2).lato).toBe('b');
    expect(inizia(MATTO2).soluzione).toEqual(['f7f1', 'd3f1', 'f8f1']);
  });
  it('un puzzle senza soluzione o con una mossa illegale non si propone', () => {
    expect(iniziaPuzzle(pz('x', MATTO1.fen, ['b8e8'], []))).toBeNull();
    expect(iniziaPuzzle(pz('x', MATTO1.fen, ['b8e8', 'a4a9'], []))).toBeNull();
    expect(iniziaPuzzle(pz('x', MATTO1.fen, ['b8b9', 'a4e8'], []))).toBeNull();
  });
});

describe('scacco matto', () => {
  it('la mossa della soluzione che dà matto risolve il puzzle', () => {
    const r = giocaPuzzle(inizia(MATTO1), 'a4e8');
    expect(tipo(r)).toBe('risolto');
    if (r.tipo === 'risolto') {
      expect(caricaPosizione(r.fenDopoMossa).isCheckmate()).toBe(true);
      expect(r.stato.esito).toBe('risolto');
      expect(r.stato.errori).toBe(0);
    }
  });
  it('nei matti in 1 vale ogni matto, non solo quello dell\'archivio', () => {
    expect(tipo(giocaPuzzle(inizia(DUE_MATTI), 'f8f1'))).toBe('risolto'); // quello dell'archivio
    const altro = giocaPuzzle(inizia(DUE_MATTI), 'h4h1'); // un altro matto
    expect(tipo(altro)).toBe('risolto');
    if (altro.tipo === 'risolto') expect(caricaPosizione(altro.fenDopoMossa).isCheckmate()).toBe(true);
  });
  it('in un puzzle che non è di matto un altro matto non vale: serve la mossa dell\'archivio', () => {
    const noMatto = pz('nomat', DUE_MATTI.fen, DUE_MATTI.moves, ['advantage']);
    expect(tipo(giocaPuzzle(inizia(noMatto), 'h4h1'))).toBe('sbagliata');
    expect(tipo(giocaPuzzle(inizia(noMatto), 'f8f1'))).toBe('risolto');
  });
  it('una mossa che non dà matto, in un matto in 1, è sbagliata', () => {
    const p = inizia(DUE_MATTI);
    expect(tipo(giocaPuzzle(p, altraMossa(p.fen, ['f8f1', 'h4h1'])))).toBe('sbagliata');
  });
  it('matto in 2: la prima mossa giusta fa rispondere l\'avversario, poi vale la mossa finale', () => {
    const r1 = giocaPuzzle(inizia(MATTO2), 'f7f1');
    expect(tipo(r1)).toBe('giusta');
    if (r1.tipo !== 'giusta') return;
    expect(r1.risposta).toBe('d3f1');
    expect(r1.stato.passo).toBe(2);
    expect(r1.stato.esito).toBe('in-corso');
    expect(caricaPosizione(r1.stato.fen).turn()).toBe('b'); // di nuovo a chi risolve
    const r2 = giocaPuzzle(r1.stato, 'f8f1');
    expect(tipo(r2)).toBe('risolto');
  });
  it('matto in 2: alla prima mossa conta solo quella della soluzione', () => {
    const p = inizia(MATTO2);
    expect(tipo(giocaPuzzle(p, altraMossa(p.fen, ['f7f1'])))).toBe('sbagliata');
  });
});

describe('promozione', () => {
  it('la promozione giusta (con la lettera del pezzo) risolve', () => {
    const r = giocaPuzzle(inizia(PROMOZIONE), 'g2f1q');
    expect(tipo(r)).toBe('risolto');
    if (r.tipo === 'risolto') expect(r.fenDopoMossa.split(' ')[0]).toContain('q');
  });
  it('promuovere in un altro pezzo che dà comunque matto vale nei matti in 1', () => {
    expect(tipo(giocaPuzzle(inizia(PROMOZIONE), 'g2f1r'))).toBe('risolto');
    expect(tipo(giocaPuzzle(inizia(SOTTOPROMOZIONE), 'f2f1n'))).toBe('risolto');
    expect(tipo(giocaPuzzle(inizia(SOTTOPROMOZIONE), 'e3f4'))).toBe('risolto'); // altro matto, senza promozione
  });
  it('promuovere in un pezzo che non dà matto è sbagliato', () => {
    expect(tipo(giocaPuzzle(inizia(PROMOZIONE), 'g2f1b'))).toBe('sbagliata');
    expect(tipo(giocaPuzzle(inizia(PROMOZIONE), 'g2f1n'))).toBe('sbagliata');
  });
  it('senza la lettera della promozione la mossa è illegale (la scacchiera la chiede prima)', () => {
    expect(tipo(giocaPuzzle(inizia(PROMOZIONE), 'g2f1'))).toBe('illegale');
  });
  it('promozione in un puzzle che non è un matto: conta solo la mossa della soluzione', () => {
    // PROVA: a7a8 promuove; la soluzione è la donna. Il Nero muove prima (re h7-h6), poi il Bianco promuove.
    const p = pz('prova-promozione', '8/P6k/8/8/8/8/8/K7 b - - 0 1', ['h7h6', 'a7a8q'], ['promotion', 'advantage']);
    expect(tipo(giocaPuzzle(inizia(p), 'a7a8n'))).toBe('sbagliata');
    expect(tipo(giocaPuzzle(inizia(p), 'a7a8q'))).toBe('risolto');
  });
});

describe('errori: un secondo tentativo, poi la soluzione', () => {
  it('primo errore: la mossa si annulla (stato invariato) e c\'è un secondo tentativo', () => {
    const s = inizia(MATTO2);
    const r = giocaPuzzle(s, 'a7a6');
    expect(tipo(r)).toBe('sbagliata');
    const nuovo = stato(r);
    expect(nuovo.errori).toBe(1);
    expect(nuovo.fen).toBe(s.fen);
    expect(nuovo.passo).toBe(0);
    expect(nuovo.esito).toBe('in-corso');
  });
  it('secondo tentativo giusto: risolto, ma non al primo tentativo', () => {
    const r1 = giocaPuzzle(inizia(MATTO1), 'a4a5');
    const r2 = giocaPuzzle(stato(r1), 'a4e8');
    expect(tipo(r2)).toBe('risolto');
    expect(stato(r2).errori).toBe(1);
  });
  it('secondo errore: fallito, si può vedere la soluzione', () => {
    const r1 = giocaPuzzle(inizia(MATTO1), 'a4a5');
    const r2 = giocaPuzzle(stato(r1), 'a4a3');
    expect(tipo(r2)).toBe('fallito');
    expect(stato(r2).errori).toBe(ERRORI_MASSIMI);
    expect(stato(r2).esito).toBe('fallito');
    // Dopo il fallimento nessuna mossa è più accettata.
    expect(tipo(giocaPuzzle(stato(r2), 'a4e8'))).toBe('illegale');
  });
  it('gli errori contano su tutto il puzzle, non su ogni mossa', () => {
    const s0 = inizia(MATTO2);
    const e1 = stato(giocaPuzzle(s0, 'a7a6'));
    const g = giocaPuzzle(e1, 'f7f1');
    expect(tipo(g)).toBe('giusta');
    expect(tipo(giocaPuzzle(stato(g), 'a7a6'))).toBe('fallito');
  });
  it('una mossa illegale non conta come errore', () => {
    const s = inizia(MATTO1);
    expect(tipo(giocaPuzzle(s, 'a4a9'))).toBe('illegale');
    expect(tipo(giocaPuzzle(s, 'e8e8'))).toBe('illegale');
  });
  it('la soluzione da mostrare riparte dalla posizione iniziale con tutte le mosse', () => {
    const e1 = stato(giocaPuzzle(inizia(MATTO2), 'f7f1'));
    expect(soluzioneDaMostrare(e1)).toEqual({ fen: e1.fenIniziale, mosse: ['f7f1', 'd3f1', 'f8f1'] });
  });
});

describe('puzzle lungo', () => {
  it('si risolve mossa per mossa', () => {
    let s = inizia(LUNGO);
    expect(s.soluzione.length).toBe(7);
    const mie = s.soluzione.filter((_, i) => i % 2 === 0);
    for (let i = 0; i < mie.length; i++) {
      const r = giocaPuzzle(s, mie[i]!);
      expect(tipo(r)).toBe(i === mie.length - 1 ? 'risolto' : 'giusta');
      s = stato(r);
    }
    expect(s.esito).toBe('risolto');
  });
});

describe('tentatoSenzaFinire', () => {
  it('vero solo dopo almeno una mossa a puzzle non concluso', () => {
    const s = inizia(MATTO2);
    expect(tentatoSenzaFinire(s)).toBe(false);
    expect(tentatoSenzaFinire({ ...s, errori: 1 })).toBe(true);
    expect(tentatoSenzaFinire({ ...s, passo: 1 })).toBe(true);
    expect(tentatoSenzaFinire({ ...s, passo: 1, esito: 'risolto' })).toBe(false);
    expect(tentatoSenzaFinire({ ...s, errori: 2, esito: 'fallito' })).toBe(false);
  });
});
