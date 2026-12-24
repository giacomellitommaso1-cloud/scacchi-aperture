import { describe, expect, it } from 'vitest';
import {
  annuncioMossa,
  applicaMossaUci,
  caseDaUci,
  coloreChessground,
  destinazioni,
  giocaMossa,
  inScacco,
  latoAlTratto,
  latoScacchiera,
  richiedePromozione,
} from './logica';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('destinazioni legali', () => {
  it('posizione iniziale: 20 mosse, pedoni e cavalli soltanto', () => {
    const d = destinazioni(INIZIALE);
    const totale = [...d.values()].reduce((n, l) => n + l.length, 0);
    expect(totale).toBe(20);
    expect([...d.keys()].sort()).toEqual(['a2', 'b1', 'b2', 'c2', 'd2', 'e2', 'f2', 'g1', 'g2', 'h2']);
    expect(d.get('e2')!.sort()).toEqual(['e3', 'e4']);
    expect(d.get('g1')!.sort()).toEqual(['f3', 'h3']);
    expect(d.has('e1')).toBe(false);
  });

  it('un pezzo inchiodato non può lasciare la linea', () => {
    // Alfiere nero su b4 inchioda il cavallo bianco su d2 al re su e1.
    const fen = '4k3/8/8/8/1b6/8/3N4/4K3 w - - 0 1';
    expect(destinazioni(fen).has('d2')).toBe(false);
  });

  it('sotto scacco sono legali solo le mosse che lo parano', () => {
    const fen = '4k3/8/8/8/8/8/4r3/4K3 w - - 0 1';
    expect(inScacco(fen)).toBe(true);
    expect(destinazioni(fen).get('e1')!.sort()).toEqual(['d1', 'e2', 'f1']);
  });

  it('arrocco: il re ha e1g1 e e1c1 quando sono legali', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    const re = destinazioni(fen).get('e1')!;
    expect(re).toContain('g1');
    expect(re).toContain('c1');
  });

  it('en passant: il pedone può prendere in diagonale sulla casa vuota', () => {
    const fen = 'rnbqkbnr/ppp1pppp/8/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3';
    expect(destinazioni(fen).get('e5')).toContain('d6');
  });

  it('posizione non valida: lancia un errore', () => {
    expect(() => destinazioni('non è una fen')).toThrow();
  });
});

describe('promozione', () => {
  const FEN = '7k/4P3/8/8/8/8/8/K7 w - - 0 1';
  it('riconosce la promozione solo quando serve', () => {
    expect(richiedePromozione(FEN, 'e7', 'e8')).toBe(true);
    expect(richiedePromozione(INIZIALE, 'e2', 'e4')).toBe(false);
    expect(richiedePromozione(FEN, 'a1', 'a2')).toBe(false);
  });
  it('senza il pezzo la mossa non esiste; con il pezzo sì', () => {
    expect(giocaMossa(FEN, 'e7', 'e8')).toBeNull();
    const m = giocaMossa(FEN, 'e7', 'e8', 'n')!;
    expect(m.uci).toBe('e7e8n');
    expect(m.san).toBe('e8=N');
    expect(m.promozione).toBe('n');
    expect(m.fenDopo.startsWith('4N2k/')).toBe(true);
  });
  it('promozione con presa', () => {
    const fen = '3r3k/4P3/8/8/8/8/8/K7 w - - 0 1';
    expect(giocaMossa(fen, 'e7', 'd8', 'q')!.san).toBe('exd8=Q+');
  });
});

describe('applicazione delle mosse', () => {
  it('mossa legale: SAN, UCI e FEN dopo', () => {
    const m = giocaMossa(INIZIALE, 'e2', 'e4')!;
    expect(m.san).toBe('e4');
    expect(m.uci).toBe('e2e4');
    expect(m.fenPrima).toBe(INIZIALE);
    expect(latoAlTratto(m.fenDopo)).toBe('nero');
  });
  it('mossa illegale: null', () => {
    expect(giocaMossa(INIZIALE, 'e2', 'e5')).toBeNull();
    expect(giocaMossa(INIZIALE, 'e7', 'e5')).toBeNull();
    expect(giocaMossa(INIZIALE, 'e1', 'e2')).toBeNull();
  });
  it('arrocco corto: il re va in g1 e la torre in f1', () => {
    const m = giocaMossa('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1', 'g1')!;
    expect(m.san).toBe('O-O');
    expect(m.fenDopo.split(' ')[0]).toBe('r3k2r/8/8/8/8/8/8/R4RK1');
  });
  it('en passant: il pedone preso sparisce', () => {
    const m = giocaMossa('rnbqkbnr/ppp1pppp/8/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3', 'e5', 'd6')!;
    expect(m.san).toBe('exd6');
    expect(m.fenDopo.split(' ')[0]).toBe('rnbqkbnr/ppp1pppp/3P4/8/8/8/PPPP1PPP/RNBQKBNR');
  });
  it('mossa da mostrare (UCI): anche arrocco in formato Chess960', () => {
    const r = applicaMossaUci('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1h1');
    expect(r.da).toBe('e1');
    expect(r.a).toBe('g1');
    expect(r.fen.split(' ')[0]).toBe('r3k2r/8/8/8/8/8/8/R4RK1');
    expect(() => applicaMossaUci(INIZIALE, 'e2e5')).toThrow();
  });
  it('caseDaUci', () => {
    expect(caseDaUci('e7e8q')).toEqual(['e7', 'e8']);
    expect(caseDaUci(undefined)).toBeUndefined();
    expect(caseDaUci('xx')).toBeUndefined();
  });
});

describe('orientamento, lato e annunci', () => {
  it('orientamento italiano verso Chessground', () => {
    expect(coloreChessground('bianco')).toBe('white');
    expect(coloreChessground('nero')).toBe('black');
  });
  it('il lato è un multiplo di 8 e rispetta il massimo', () => {
    for (const w of [360, 361, 375, 390, 412, 600, 767, 1000]) {
      const l = latoScacchiera(w);
      expect(l % 8).toBe(0);
      expect(l).toBeLessThanOrEqual(w);
      expect(w - l).toBeLessThan(8 + (w > 640 ? w - 640 : 0));
    }
    expect(latoScacchiera(2000)).toBe(640);
    expect(latoScacchiera(360)).toBe(360);
    expect(latoScacchiera(-5)).toBe(0);
  });
  it('annunci in italiano', () => {
    expect(annuncioMossa('Nf3')).toBe('Cavallo in f3');
    expect(annuncioMossa('e4')).toBe('Pedone in e4');
    expect(annuncioMossa('Bxe5+')).toBe('Alfiere prende in e5. Scacco');
    expect(annuncioMossa('O-O')).toBe('Arrocco corto');
    expect(annuncioMossa('O-O-O+')).toBe('Arrocco lungo');
    expect(annuncioMossa('exd8=Q#')).toBe('Pedone prende in d8, promosso a donna. Scacco matto');
  });
});

describe('arrocco toccando re e torre', () => {
  const FEN = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
  it('la casa della torre è una destinazione e vale come arrocco', () => {
    expect(destinazioni(FEN).get('e1')).toEqual(expect.arrayContaining(['g1', 'h1', 'c1', 'a1']));
    expect(giocaMossa(FEN, 'e1', 'h1')!.uci).toBe('e1g1');
    expect(giocaMossa(FEN, 'e1', 'a1')!.san).toBe('O-O-O');
  });
  it('senza diritto di arrocco la torre non è una destinazione', () => {
    const senza = 'r3k2r/8/8/8/8/8/8/R3K2R w - - 0 1';
    expect(destinazioni(senza).get('e1')).not.toContain('h1');
    expect(giocaMossa(senza, 'e1', 'h1')).toBeNull();
  });
});
