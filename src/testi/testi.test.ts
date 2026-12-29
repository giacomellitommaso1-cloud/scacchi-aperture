import { describe, expect, it as prova } from 'vitest';
import { en } from './en';
import { it, type ChiaveTesto } from './it';

const chiavi = Object.keys(it) as ChiaveTesto[];
const segnaposto = (t: string): string[] => (t.match(/\{\w+\}/g) ?? []).sort();

describe('testi nelle due lingue', () => {
  prova('hanno le stesse chiavi', () => {
    expect(Object.keys(en).sort()).toEqual([...chiavi].sort());
  });

  prova('nessun testo vuoto e stessi segnaposto', () => {
    for (const k of chiavi) {
      expect(it[k].trim(), k).not.toBe('');
      expect(en[k].trim(), k).not.toBe('');
      expect(segnaposto(en[k]), k).toEqual(segnaposto(it[k]));
    }
  });

  prova('senza «livello», «fascia» né «Bravissimo»', () => {
    expect(chiavi.filter((k) => /\b(livell[oi]|fascia|fasce|bravissim[oa])\b/i.test(it[k]))).toEqual([]);
  });

  prova('i saluti dei maestri non contengono numeri né mosse', () => {
    const saluti = chiavi.filter((k) => /^maestro\.(ada|bruno|tasso)\.(?!nome)/.test(k));
    expect(saluti).toHaveLength(18);
    for (const k of saluti) for (const t of [it[k], en[k]]) expect(t, k).not.toMatch(/\d|\b[KQRBNCATD]?[a-h][1-8]\b|O-O/);
  });
});
