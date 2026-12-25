// Effetti di una mossa (V1-075): il calcolo (`effettiDellaMossa`), `verifyFact` e le frasi.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../chess';
import { effettiDellaMossa } from './effetti';
import type { EffettoKind } from './effetti';
import { conArticolo, frasiEffetti } from './effetti-testi';
import { verifyFact } from './facts';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const dopo = (mosse: string): string => positionKey(mosse.split(' ').filter(Boolean).reduce((f, u) => applicaUci(f, u), `${INIZIO} 0 1`));
const dati = { position: () => undefined };
const effetti = (mosse: string, uci: string) => effettiDellaMossa(dopo(mosse), uci);
const di = (mosse: string, uci: string, kind: EffettoKind) => effetti(mosse, uci).find((f) => f.kind === kind);

/** Un caso vero per ogni tipo: mosse giocate, mossa spiegata, tipo atteso, parametri da ritrovare. */
export const CASI: [EffettoKind, string, string, Record<string, string>][] = [
  ['doppio-attacco', 'd2d4 d7d5 c2c4 d5c4 g1f3 b8c6 d4d5 c6a5', 'd1a4', { scacco: 'si', da: 'a4', casa1: 'a5', pezzo1: 'n', perche1: 'senza-difesa' }],
  ['sviluppa', '', 'g1f3', { pezzo: 'n', da: 'g1', a: 'f3' }],
  ['occupa-centro', '', 'e2e4', { casa: 'e4', pezzo: 'p' }],
  ['apre', '', 'e2e4', { pezzi: 'bf1 qd1' }],
  ['attacca', 'e2e4 e7e5', 'g1f3', { casa: 'e5', perche: 'senza-difesa' }],
  ['difende', 'e2e4 e7e5 g1f3', 'b8c6', { casa: 'e5', stato: 'attaccato', attaccante: 'f3' }],
  ['controlla-centro', 'e2e4 e7e5', 'b1c3', { case: 'd5' }],
  ['sfida-centro', 'e2e4 e7e5', 'd2d4', { da: 'd4', casa: 'e5' }],
  ['cattura', 'e2e4 d7d5', 'e4d5', { preso: 'p', casa: 'd5', riprende: 'si' }],
  ['mette-in-salvo', 'e2e4 d7d5 e4d5 d8d5 b1c3', 'd5a5', { da: 'd5', a: 'a5', attaccante: 'c3' }],
  ['inchioda', 'e2e4 e7e5 g1f3 d7d6 d2d4 b8c6', 'f1b5', { su: 'c6', dietro: 'e8', contro: 'k' }],
  ['libera-arrocco', 'e2e4 e7e5 g1f3 b8c6', 'f1c4', { lato: 'corto' }],
  ['arrocco', 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5', 'e1g1', { lato: 'corto', re: 'g1', torre: 'f1' }],
  ['perde-arrocco', 'e2e4 e7e5', 'e1e2', { lato: 'entrambi', pezzo: 'k' }],
  ['scacco', 'd2d4 e7e6 c2c4', 'f8b4', { da: 'b4', pezzo: 'b' }],
  ['para-scacco', 'd2d4 e7e6 c2c4 f8b4', 'c1d2', { modo: 'in-mezzo', a: 'd2' }],
  ['controlla-casa', 'e2e4 e7e5 g1f3 b8c6', 'a2a3', { casa: 'b4', chi: 'c6' }],
  ['colonna', 'e2e4 d7d5 e4d5 d8d5 g1f3 d5e4 f1e2 e4d5 e1g1 b8c6', 'f1e1', { casa: 'e1', colonna: 'e' }],
  ['collega-torri', 'd2d4 d7d5 b1c3 b8c6 c1f4 c8f5 d1d2 d8d7 e1c1 e7e6 e2e3 g8f6 f1d3 h7h6', 'g1f3', {}],
];

describe('effetti di una mossa', () => {
  for (const [kind, mosse, uci, attesi] of CASI) {
    it(`${kind}: calcolato e confermato da verifyFact`, () => {
      const f = di(mosse, uci, kind);
      expect(f, JSON.stringify(effetti(mosse, uci))).toBeDefined();
      expect(f!.params).toMatchObject(attesi);
      expect(verifyFact(f!, dati)).toEqual({ ok: true });
    });
    it(`${kind}: parametri alterati rifiutati`, () => {
      const f = di(mosse, uci, kind)!;
      for (const k of Object.keys(f.params)) {
        expect(verifyFact({ ...f, params: { ...f.params, [k]: 'h8' } }, dati).ok, k).toBe(false);
      }
    });
  }
  it('un effetto che la mossa non ha è rifiutato', () => {
    expect(verifyFact({ type: 'effetto', pos: dopo(''), uci: 'a2a3', kind: 'scacco', params: { da: 'a3', pezzo: 'p' } }, dati).ok).toBe(false);
    expect(effettiDellaMossa(dopo(''), 'e2e5')).toEqual([]);
  });
  it('«al sicuro» non vale se si prende proprio il pezzo che attaccava', () => {
    expect(di('e2e4 d7d5 e4d5', 'd8d5', 'mette-in-salvo')).toBeUndefined();
    expect(di('e2e4 d7d5', 'e4d5', 'mette-in-salvo')).toBeUndefined();
  });
  it('difendere un pedone già difeso più di quanto è attaccato non è il perché', () => {
    expect(di('e2e4 c7c5 d2d4 c5d4 d1d4', 'g8f6', 'difende')).toBeUndefined();
  });
  it('solo ciò che cambia: un pezzo già sviluppato che si rimuove non «si sviluppa»', () => {
    expect(di('g1f3 g8f6', 'f3g1', 'sviluppa')).toBeUndefined();
    expect(di('e2e4 e7e5', 'e1e2', 'occupa-centro')).toBeUndefined();
  });
});

describe('frasi degli effetti', () => {
  it('nessuna intenzione e nessuna mossa scritta a mano', () => {
    for (const [, mosse, uci] of CASI) {
      for (const f of frasiEffetti(effetti(mosse, uci))) {
        for (const v of f.varianti) {
          expect(v).not.toMatch(/vuole|prepara|mira a|cerca di|intende/i);
          expect(v).not.toMatch(/ da [a-h][1-8] a [a-h][1-8]/);
        }
      }
    }
  });
  it('preposizione davanti alle percentuali', () => {
    expect(conArticolo('nel', '11,4')).toBe("nell'11,4%");
    expect(conArticolo('nel', '8')).toBe("nell'8%");
    expect(conArticolo('nel', '85')).toBe("nell'85%");
    expect(conArticolo('nel', '24')).toBe('nel 24%');
    expect(conArticolo('nel', '0,4')).toBe('nello 0,4%');
    expect(conArticolo('il', '1')).toBe("l'1%");
    expect(conArticolo('al', '7,5')).toBe('al 7,5%');
  });
});

describe('«apre»: solo se il pezzo raggiunge in tutto più case', () => {
  const apre = (pos: string, uci: string) => effettiDellaMossa(pos, uci).find((f) => f.kind === 'apre');

  it('c1-d2: la donna guadagna due case in riga e ne perde due in colonna, quindi nessun «apre»', () => {
    const pos = 'rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -';
    expect(apre(pos, 'c1d2')).toBeUndefined();
    expect(verifyFact({ type: 'effetto', pos, uci: 'c1d2', kind: 'apre', params: { pezzi: 'qd1' } }, dati).ok).toBe(false);
  });
  it('e2-e4: alfiere e donna raggiungono più case', () => {
    expect(apre(INIZIO, 'e2e4')!.params).toEqual({ pezzi: 'bf1 qd1' });
  });
  it('c2-c4: tra alfiere e donna vale solo la donna', () => {
    const pos = 'r1bqk2r/pppn1ppp/3bpn2/3p4/3P4/3BPN2/PPPN1PPP/R1BQK2R w KQkq -';
    expect(apre(pos, 'c2c4')!.params).toEqual({ pezzi: 'qd1' });
    expect(verifyFact({ type: 'effetto', pos, uci: 'c2c4', kind: 'apre', params: { pezzi: 'bd3 qd1' } }, dati).ok).toBe(false);
  });
});
