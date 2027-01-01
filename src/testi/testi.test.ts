import { describe, expect, it as prova } from 'vitest';
import { en } from './en';
import { enGiochi, itGiochi } from './giochi';
import { it as itBase } from './it';
import { enRimandati, itRimandati } from './rimandati';

const it: Record<string, string> = { ...itBase, ...itGiochi, ...itRimandati };
const inglese: Record<string, string> = { ...en, ...enGiochi, ...enRimandati };

const chiavi = Object.keys(it);
const segnaposto = (t: string): string[] => (t.match(/\{\w+\}/g) ?? []).sort();

describe('testi nelle due lingue', () => {
  prova('hanno le stesse chiavi', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(itBase).sort());
    expect(Object.keys(enGiochi).sort()).toEqual(Object.keys(itGiochi).sort());
    expect(Object.keys(enRimandati).sort()).toEqual(Object.keys(itRimandati).sort());
  });

  prova('nessuna chiave è sia nel primo caricamento sia nei testi dei giochi', () => {
    expect(Object.keys(itGiochi).filter((k) => k in itBase)).toEqual([]);
    expect(Object.keys(itRimandati).filter((k) => k in itBase || k in itGiochi)).toEqual([]);
  });

  prova('nessun testo vuoto e stessi segnaposto', () => {
    for (const k of chiavi) {
      expect(it[k]!.trim(), k).not.toBe('');
      expect(inglese[k]!.trim(), k).not.toBe('');
      expect(segnaposto(inglese[k]!), k).toEqual(segnaposto(it[k]!));
    }
  });

  prova('senza «livello», «fascia» né «Bravissimo»', () => {
    expect(chiavi.filter((k) => /\b(livell[oi]|fascia|fasce|bravissim[oa])\b/i.test(it[k]!))).toEqual([]);
  });

  prova('i saluti dei maestri non contengono numeri né mosse', () => {
    const saluti = chiavi.filter((k) => /^maestro\.(ada|bruno|tasso)\.(?!nome)/.test(k));
    expect(saluti).toHaveLength(18);
    for (const k of saluti) for (const t of [it[k]!, inglese[k]!]) expect(t, k).not.toMatch(/\d|\b[KQRBNCATD]?[a-h][1-8]\b|O-O/);
  });
});
