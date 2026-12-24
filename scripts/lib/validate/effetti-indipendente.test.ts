// Controllo indipendente degli effetti (V1-075): accetta ciò che il generatore scrive e rifiuta le spiegazioni alterate.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import { effettiDellaMossa } from '../../../src/core/explain/effetti';
import { frasiEffetti } from '../../../src/core/explain/effetti-testi';
import { controllaEffetti, controllaEffetto } from './effetti-indipendente';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const dopo = (mosse: string): string => positionKey(mosse.split(' ').filter(Boolean).reduce((f, u) => applicaUci(f, u), `${INIZIO} 0 1`));

const MOSSE: [string, string][] = [
  ['', 'e2e4'], ['', 'g1f3'], ['e2e4 e7e5', 'g1f3'], ['e2e4 e7e5 g1f3', 'b8c6'], ['e2e4 e7e5', 'd2d4'], ['e2e4 d7d5', 'e4d5'],
  ['e2e4 d7d5 e4d5 d8d5 b1c3', 'd5a5'], ['e2e4 e7e5 g1f3 d7d6 d2d4 b8c6', 'f1b5'], ['e2e4 e7e5 g1f3 b8c6', 'f1c4'],
  ['e2e4 e7e5 g1f3 b8c6 f1c4 f8c5', 'e1g1'], ['e2e4 e7e5', 'e1e2'], ['d2d4 e7e6 c2c4', 'f8b4'], ['d2d4 e7e6 c2c4 f8b4', 'c1d2'],
  ['e2e4 e7e5 g1f3 b8c6', 'a2a3'], ['e2e4 d7d5 e4d5 d8d5 g1f3 d5e4 f1e2 e4d5 e1g1 b8c6', 'f1e1'],
  ['d2d4 d7d5 b1c3 b8c6 c1f4 c8f5 d1d2 d8d7 e1c1 e7e6 e2e3 g8f6 f1d3 h7h6', 'g1f3'],
];

/** Spiegazione di prova con tutte le frasi degli effetti, una variante per volta. */
function spiegazione(mosse: string, uci: string, variante: number) {
  const pos = dopo(mosse);
  const facts: unknown[] = [];
  const testo = frasiEffetti(effettiDellaMossa(pos, uci)).map((f) => f.varianti[variante % f.varianti.length]!
    .replace(/\{F(\d)\}/g, (_m, i: string) => `[[f:${facts.push(f.fatti[Number(i)])}]]`)).join(' ');
  return { pos, move: uci, template: 'mossa@8', base: testo, deep: testo, facts: facts as { type: string; [k: string]: unknown }[] };
}

describe('controllo indipendente degli effetti', () => {
  it('ciò che il calcolo trova è vero anche qui, in ogni variante di frase', () => {
    for (const [mosse, uci] of MOSSE) {
      for (let v = 0; v < 3; v++) {
        const x = spiegazione(mosse, uci, v);
        expect(controllaEffetti(x), `${uci}: ${x.base}`).toEqual([]);
      }
    }
  }, 60_000);
  it('rifiuta ogni parametro alterato', () => {
    for (const [mosse, uci] of MOSSE) {
      for (const f of effettiDellaMossa(dopo(mosse), uci)) {
        for (const k of Object.keys(f.params)) {
          expect(controllaEffetto({ ...f, params: { ...f.params, [k]: 'h8' } }), `${uci} ${f.kind} ${k}`).toBeDefined();
        }
      }
    }
  }, 60_000);
  it('rifiuta un fatto di un tipo che la mossa non ha', () => {
    for (const kind of ['scacco', 'inchioda', 'arrocco', 'cattura', 'collega-torri', 'inventato']) {
      expect(controllaEffetto({ type: 'effetto', pos: dopo(''), uci: 'a2a3', kind, params: {} }), kind).toBeDefined();
    }
  });
  const x = spiegazione('e2e4 e7e5', 'g1f3', 0);
  const alterata = (base: string) => controllaEffetti({ ...x, base, deep: base });
  it('rifiuta testo alterato: casa, pezzo, colore, parole senza fatto', () => {
    expect(x.base).toContain('e5');
    expect(alterata(x.base.replaceAll('e5', 'a6')).join()).toMatch(/casa a6/);
    expect(alterata(x.base.replaceAll('cavallo', 'alfiere')).join()).toMatch(/alfiere/);
    expect(alterata('Il Nero porta in gioco il cavallo [[f:1]].').join()).toMatch(/colore/);
    for (const frase of ['Il cavallo inchioda il pedone [[f:1]].', 'Il cavallo dà scacco al re [[f:1]].', 'Il cavallo prende il pedone [[f:1]].', 'Il Bianco arrocca [[f:1]].', 'Il cavallo difende il pedone [[f:1]].']) {
      expect(alterata(frase), frase).not.toEqual([]);
    }
  });
  it('«nessun pezzo protegge» solo con un attacco a un pezzo senza difesa', () => {
    const d = spiegazione('e2e4 e7e5', 'b1c3', 0);
    expect(controllaEffetti({ ...d, base: 'Il cavallo attacca il pedone, che nessun pezzo protegge [[f:1]].' })).not.toEqual([]);
  });
  it('rifiuta la preposizione sbagliata', () => {
    for (const s of ['nel 11,4%', 'nel 8%', 'nel 0,4%', "nell'24%", 'nello 7%']) {
      expect(alterata(`La mossa compare ${s} delle partite.`), s).not.toEqual([]);
    }
    for (const s of ["nell'11,4%", "nell'8%", 'nel 24%', 'nello 0,4%']) expect(alterata(`La mossa compare ${s} delle partite.`), s).toEqual([]);
  });
});

describe('«apre»: il controllo conta da sé le case raggiunte', () => {
  const apre = (pos: string, uci: string, pezzi: string) => controllaEffetto({ type: 'effetto', pos, uci, kind: 'apre', params: { pezzi } });

  it('rifiuta la donna di c1-d2, che passa da 5 case a 5', () => {
    expect(apre('rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -', 'c1d2', 'qd1')).toBeDefined();
  });
  it('accetta alfiere e donna di e2-e4', () => {
    expect(apre(INIZIO, 'e2e4', 'bf1 qd1')).toBeUndefined();
  });
  it('c2-c4: accetta la donna, rifiuta l\'alfiere e la coppia', () => {
    const pos = 'r1bqk2r/pppn1ppp/3bpn2/3p4/3P4/3BPN2/PPPN1PPP/R1BQK2R w KQkq -';
    expect(apre(pos, 'c2c4', 'qd1')).toBeUndefined();
    expect(apre(pos, 'c2c4', 'bd3')).toBeDefined();
    expect(apre(pos, 'c2c4', 'bd3 qd1')).toBeDefined();
  });
});
