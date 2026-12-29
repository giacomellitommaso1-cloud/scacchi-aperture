import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { IndiceRepertori, PropostaUnita } from '../core/model/types';
import { MAX_PER_LATO, testiProposta, testoDaStudiare, testoPopolarita, testoSolidita } from './repertorio-testi';

const indice = JSON.parse(gunzipSync(readFileSync('public/data/rep/index.json.gz')).toString()) as IndiceRepertori;

describe('testi delle schede', () => {
  it('valori: solidità a parole, popolarità in volte su 100, mosse per cominciare e in tutto', () => {
    expect(testoSolidita(-28)).toBe('quasi invariata');
    expect(testoSolidita(37)).toBe('migliora un po’ per te');
    expect(testoSolidita(-120)).toBe('cala per te');
    expect(testoSolidita(-15 - 30)).toBe('cala un po’ per te');
    expect(testoPopolarita(0.004)).toBe('meno di 1 volta su 100');
    expect(testoDaStudiare([13, 28, 72, 166, 341])).toBe('28 mosse per cominciare, 341 in tutto');
    expect(testoDaStudiare([0, 0, 5, 9, 9])).toBe('Linee lunghe fin dall’inizio, 9 mosse in tutto');
  });

  it('pro e contro dai confronti dell’indice, al massimo due per lato', () => {
    const p = {
      id: 'prop:a', treeId: 'a', group: 'bianco', order: 2,
      pros: [{ metric: 'popularity', value: 0.18, other: { treeId: 'b', value: 0.07 } }, { metric: 'popularity', value: 0.18, other: { treeId: 'c', value: 0.05 } }],
      cons: [{ metric: 'positions', value: 341, other: { treeId: 'b', value: 287 } }],
    } as PropostaUnita;
    const t = testiProposta(p, (id) => id.toUpperCase());
    expect(t.pro).toEqual(['La scelgono di più: 18 volte su 100 (B: 7; C: 5)']);
    expect(t.contro).toEqual(['Più da studiare: 341 mosse in tutto (B: 287)']);
    expect(t.sceglila).toBe('Sceglila se vuoi le mosse che scelgono più giocatori.');
    expect(testiProposta({ ...p, order: 1 }, String).sceglila).toBe('Per cominciare.');
  });

  it('su tutte le proposte pubblicate', () => {
    expect(indice.proposals).toHaveLength(8);
    const nome = (id: string) => indice.trees.find((t) => t.id === id)!.key;
    for (const p of indice.proposals) {
      const testi = testiProposta(p, nome);
      expect(testi.sceglila.length).toBeGreaterThan(10);
      expect(testi.pro.length).toBeLessThanOrEqual(MAX_PER_LATO);
      expect(testi.contro.length).toBeLessThanOrEqual(MAX_PER_LATO);
      for (const x of [testi.sceglila, ...testi.pro, ...testi.contro]) expect(x).not.toMatch(/[%«»]|\[\[|undefined|NaN/);
    }
  });
});
