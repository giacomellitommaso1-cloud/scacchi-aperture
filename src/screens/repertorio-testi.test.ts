import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { RepertoireFile, TreeMetrics } from '../core/model/types';
import { PROS_CONS_MIN_DIFF } from '../core/params';
import { LINEE_CORTE, MAX_PER_LATO, lineeCorte, testiProposta, testiScheda, testoCopertura, testoPopolarita, testoRipiego, testoSolidita } from './repertorio-testi';

const leggi = (l: string): RepertoireFile => JSON.parse(gunzipSync(readFileSync(`public/data/rep/${l}`)).toString()) as RepertoireFile;
const FILE = readdirSync('public/data/rep').map(leggi);
const metriche = (m: Partial<TreeMetrics>): TreeMetrics => ({ solidityCp: 0, popularity: 0.1, theoryLoad: 20, coverage5: 0.1, S: 0.3, T: 0, ...m });
const c = (m: Partial<TreeMetrics> = {}, corte = false) => ({ metrics: metriche(m), corte });

describe('testi delle schede', () => {
  it('pro e contro brevi, con le unità della schermata', () => {
    const t = testiScheda(c({ coverage5: 0.26, popularity: 0.07 }), [c({ coverage5: 0.08, popularity: 0.37 })]);
    expect(t.pro).toEqual(['Più prevedibile: 26 partite su 100 (l’altra: 8)']);
    expect(t.contro).toEqual(['La scelgono di meno: 7 volte su 100 (l’altra: 37)']);
    expect(t.sceglila).toBe('Sceglila se vuoi più partite dentro le tue linee.');
  });

  it('al massimo due per lato; senza vantaggi lo dice', () => {
    const migliore = c({ theoryLoad: 5, coverage5: 0.5, popularity: 0.6, solidityCp: 40, S: 1 });
    expect(testiScheda(migliore, [c()]).pro).toHaveLength(MAX_PER_LATO);
    const t = testiScheda(c(), [migliore]);
    expect(t.contro).toHaveLength(MAX_PER_LATO);
    expect(t.pro).toEqual([]);
    expect(t.sceglila).toMatch(/non è avanti all’altra/);
    expect(testiScheda(c(), [c()])).toMatchObject({ pro: [], contro: [] });
    expect(testiScheda(c(), []).sceglila).toMatch(/unica proposta/);
  });

  it('sotto soglia non è né pro né contro', () => {
    const t = testiScheda(c({ solidityCp: -7, theoryLoad: 12 }), [c({ solidityCp: -19, theoryLoad: 11 })]);
    expect([...t.pro, ...t.contro]).toEqual([]);
  });

  it('con linee che si fermano presto la copertura non si confronta', () => {
    const t = testiScheda(c({ coverage5: 0 }, true), [c({ coverage5: 0.5, S: 1 })]);
    expect([...t.pro, ...t.contro].join()).not.toMatch(/prevedibile|ripetitive/);
    expect(testoCopertura(0, true)).toBe(LINEE_CORTE);
  });

  it('valori: solidità a parole, popolarità in volte su 100', () => {
    expect(testoSolidita(-28)).toBe('in equilibrio');
    expect(testoSolidita(37)).toBe('un po’ meglio per te');
    expect(testoSolidita(-45)).toBe('un po’ peggio per te');
    expect(testoPopolarita(0.004)).toBe('meno di 1 volta su 100');
  });

  it('su tutti i repertori pubblicati di tutti i livelli', () => {
    let proposte = 0;
    for (const f of FILE) {
      for (const p of f.proposals) {
        const albero = f.trees.find((t) => t.id === p.treeId)!;
        const testi = testiProposta(albero, f.trees, f.proposals);
        proposte++;
        expect(testi.sceglila.length).toBeGreaterThan(20);
        expect(testi.sceglila.length).toBeLessThanOrEqual(130);
        expect(testi.pro.length).toBeLessThanOrEqual(MAX_PER_LATO);
        expect(testi.contro.length).toBeLessThanOrEqual(MAX_PER_LATO);
        for (const x of [testi.sceglila, ...testi.pro, ...testi.contro, testoRipiego(p) ?? '']) {
          expect(x).not.toMatch(/[%«»]|\[\[|undefined|NaN|solo meno|Scelta (più|meno) comune|Non è un/);
        }
        for (const x of [...testi.pro, ...testi.contro]) expect(x.length).toBeLessThanOrEqual(90);
        const altre = f.trees.filter((t) => t.id !== albero.id && t.color === albero.color && t.firstMove === albero.firstMove && f.proposals.some((q) => q.treeId === t.id));
        // Ogni confronto detto è vero sui numeri, con la soglia del progetto.
        for (const a of altre) {
          if (testi.pro.some((x) => x.startsWith('Più prevedibile'))) expect(albero.metrics.coverage5 - a.metrics.coverage5).toBeGreaterThanOrEqual(PROS_CONS_MIN_DIFF.coverage5);
          if (testi.pro.some((x) => x.startsWith('Meno da studiare'))) expect(a.metrics.theoryLoad - albero.metrics.theoryLoad).toBeGreaterThanOrEqual(PROS_CONS_MIN_DIFF.theoryLoad);
          if (testi.pro.some((x) => x.startsWith('Il computer'))) expect(albero.metrics.solidityCp - a.metrics.solidityCp).toBeGreaterThanOrEqual(PROS_CONS_MIN_DIFF.solidity);
        }
        if (lineeCorte(albero) || altre.some(lineeCorte)) expect([...testi.pro, ...testi.contro].join()).not.toMatch(/prevedibile|ripetitive/);
        if (lineeCorte(albero)) expect(albero.metrics.coverage5).toBe(0);
      }
    }
    expect(proposte).toBeGreaterThan(20);
  });
});
