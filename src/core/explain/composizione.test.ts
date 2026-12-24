// Test diretti della composizione del materiale (V1-020). Posizioni FEN reali; ogni mossa è controllata con chess.js nel test stesso.
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { composizioneMateriale, nomeQuantita, parolaProvata, pezziProvati, provaDelFatto } from './composizione';

/** Rigioca la linea con chess.js: lancia se una mossa è illegale. */
function legale(fen: string, line: string[]): void {
  const g = new Chess(`${fen} 0 1`);
  for (const m of line) g.move({ from: m.slice(0, 2), to: m.slice(2, 4), ...(m[4] ? { promotion: m[4] } : {}) });
}
const comp = (base: string, line: string[]) => {
  legale(base, line);
  return composizioneMateriale(base, line);
};

describe('composizioneMateriale', () => {
  it('promozione: un lato guadagna un pezzo, nessun nome è provato', () => {
    const c = comp('4k3/P7/8/8/8/8/8/4K3 w - -', ['a7a8q']);
    expect(c).toBeUndefined();
    expect(pezziProvati(c, 'w')).toBeUndefined();
  });
  it('en passant: il pedone preso non è sulla casa di arrivo, ma è contato', () => {
    const c = comp('4k3/8/8/3pP3/8/8/8/4K3 w - d6', ['e5d6']);
    expect(c?.persi.b.p).toBe(1);
    expect(c?.persi.w.p).toBe(0);
    expect(nomeQuantita(pezziProvati(c, 'w'))).toBe('un pedone');
  });
  it('scambio con riacquisto: perdite da entrambe le parti, nessun nome provato', () => {
    const c = comp('3qk3/8/8/3n4/4P3/8/8/4K3 w - -', ['e4d5', 'd8d5']);
    expect(c?.persi.b.n).toBe(1);
    expect(c?.persi.w.p).toBe(1);
    expect(pezziProvati(c, 'w')).toBeUndefined();
    expect(pezziProvati(c, 'b')).toBeUndefined();
  });
  it('linea illegale: undefined (nessuna eccezione)', () => {
    expect(() => legale('4k3/8/8/3n4/8/8/8/3QK3 w - -', ['d1d4'])).not.toThrow(); // legale, ma non cattura
    expect(() => legale('4k3/8/8/3n4/8/8/8/3QK3 w - -', ['d1h8'])).toThrow(); // illegale per chess.js
    expect(composizioneMateriale('4k3/8/8/3n4/8/8/8/3QK3 w - -', ['d1h8'])).toBeUndefined();
    expect(composizioneMateriale('4k3/8/8/3n4/8/8/8/3QK3 w - -', ['zz'])).toBeUndefined();
  });
  it('cavalli e alfieri misti: classe «m», si dicono «pezzi»', () => {
    const c = comp('4k3/8/8/2nb4/8/8/8/R2QK3 w - -', ['d1d5', 'e8e7', 'd5c5']);
    expect(c?.persi.b).toMatchObject({ n: 1, b: 1 });
    const p = pezziProvati(c, 'w');
    expect(p).toEqual({ classe: 'm', n: 2 });
    expect(nomeQuantita(p)).toBe('due pezzi');
    expect(parolaProvata('pezzi', 2, p)).toBe(true);
    expect(parolaProvata('cavalli', 2, p)).toBe(false);
    expect(parolaProvata('alfieri', 2, p)).toBe(false);
  });
  it('torre: «una torre», non «un pezzo»', () => {
    const c = comp('4k3/8/8/3r4/8/8/8/3QK3 w - -', ['d1d5']);
    const p = pezziProvati(c, 'w');
    expect(p).toEqual({ classe: 'r', n: 1 });
    expect(nomeQuantita(p)).toBe('una torre');
    expect(parolaProvata('torre', 1, p)).toBe(true);
    expect(parolaProvata('pezzo', 1, p)).toBe(false);
    expect(parolaProvata('qualita', 1, p)).toBe(false);
  });
  it('donna: «la donna»; il nome dipende dal lato che guadagna', () => {
    const c = comp('4k3/8/8/3q4/8/8/8/3QK3 w - -', ['d1d5']);
    const p = pezziProvati(c, 'w');
    expect(nomeQuantita(p)).toBe('la donna');
    expect(parolaProvata('donna', 1, p)).toBe(true);
    expect(parolaProvata('regina', 1, p)).toBe(true);
    expect(parolaProvata('donna', 2, p)).toBe(false);
    expect(pezziProvati(c, 'b')).toBeUndefined(); // il Nero ha perso la donna: non è lui a guadagnare
    expect(pezziProvati(c, undefined)).toBeUndefined();
  });
  it('cavallo singolo: «un pezzo» e «un cavallo» provati, «un alfiere» no', () => {
    const p = pezziProvati(comp('4k3/8/8/3n4/8/8/8/3QK3 w - -', ['d1d5']), 'w');
    expect(nomeQuantita(p)).toBe('un pezzo');
    expect(parolaProvata('cavallo', 1, p)).toBe(true);
    expect(parolaProvata('alfiere', 1, p)).toBe(false);
    expect(parolaProvata('pedone', 1, p)).toBe(false);
  });
  it('più di 10 punti: undici pedoni non hanno un nome (oltre dieci), la composizione resta vera', () => {
    // Sintetico ma reale: si provano le soglie di nomeQuantita direttamente sulla quantità.
    expect(nomeQuantita({ classe: 'p', n: 10 })).toBe('dieci pedoni');
    expect(nomeQuantita({ classe: 'p', n: 11 })).toBeUndefined();
    expect(nomeQuantita({ classe: 'q', n: 2 })).toBe('due donne');
    expect(nomeQuantita({ classe: 'p', n: 0 })).toBeUndefined();
    expect(nomeQuantita(undefined)).toBeUndefined();
    // Due donne e una torre (23 punti) catturate dalla stessa parte: più classi, nessun nome.
    const c = comp('4k3/8/8/qq1r4/8/8/8/R3K3 w - -', ['a1a5', 'e8e7', 'a5b5']);
    expect(c?.persi.b).toMatchObject({ q: 2, r: 0 });
    expect(nomeQuantita(pezziProvati(c, 'w'))).toBe('due donne');
    const d = comp('4k3/8/8/qq1r4/8/8/8/R3K3 w - -', ['a1a5', 'e8e7', 'a5b5', 'e7e6', 'b5d5']);
    expect(d?.persi.b).toMatchObject({ q: 2, r: 1 });
    expect(pezziProvati(d, 'w')).toBeUndefined();
  });
  it('quantità sbagliata: parolaProvata è falsa', () => {
    const p = pezziProvati(comp('4k3/8/8/3p4/4P3/8/8/4K3 w - -', ['e4d5']), 'w');
    expect(parolaProvata('pedone', 1, p)).toBe(true);
    expect(parolaProvata('pedoni', 2, p)).toBe(false);
    expect(parolaProvata('pedone', 1, undefined)).toBe(false);
  });
});

describe('provaDelFatto: il nome del pezzo solo con i punti del fatto (V1-072)', () => {
  // uvI0z: la linea Qf3 f5 Qxa8 vince una torre (5), ma la risposta migliore dell'avversario (Qxd6, prende un pedone) lascia 4:
  // il fatto è 4 punti. Verificato con chess.js: il saldo minimo dopo ogni risposta è 4.
  const BASE = 'rnb1k2r/p2pBp1p/3P2p1/2p5/2B5/1Pb1P3/3q1PPP/3Q1RK1 w kq -';
  const LINEA = ['d1f3', 'f7f5', 'f3a8'];
  it('la linea da sola dà 5 punti: con il fatto a 4 punti nessun nome (sarebbe «una torre»)', () => {
    expect(provaDelFatto({ base: BASE, line: LINEA, side: 'w', points: 4 }, 'w')).toBeUndefined();
    expect(nomeQuantita(provaDelFatto({ base: BASE, line: LINEA, side: 'w', points: 4 }, 'w'))).toBeUndefined();
  });
  it('con il fatto a 5 punti (uguale alla linea) il nome è provato: una torre', () => {
    expect(nomeQuantita(provaDelFatto({ base: BASE, line: LINEA, side: 'w', points: 5 }, 'w'))).toBe('una torre');
  });
});
