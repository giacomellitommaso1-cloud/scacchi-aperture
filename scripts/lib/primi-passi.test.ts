// I testi di Primi passi: stesse chiavi e segnaposto nelle due lingue, lunghezze, esempi legali.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { CHIAVI_CONSEGNA } from '../../src/course/generatore';

interface PrimiPassi {
  status: string;
  it: Record<string, string>;
  en: Record<string, string>;
  esempi: { tappa: number; fen: string; expect: string[] }[];
}

const dati = JSON.parse(readFileSync('data/manual/primi-passi.json', 'utf8')) as PrimiPassi;
const segnaposto = (t: string): string[] => (t.match(/\{[^}]*\}/g) ?? []).sort();

describe('Primi passi', () => {
  it('ha le stesse chiavi nelle due lingue e tutte le consegne', () => {
    expect(Object.keys(dati.en)).toEqual(Object.keys(dati.it));
    for (const k of CHIAVI_CONSEGNA) expect(dati.it).toHaveProperty([`consegna.${k}`]);
  });

  it('usa gli stessi segnaposto nelle due lingue', () => {
    for (const [k, v] of Object.entries(dati.it)) expect(segnaposto(dati.en[k]!), k).toEqual(segnaposto(v));
  });

  it('sta nei 160 caratteri, anche con i segnaposto riempiti', () => {
    for (const lingua of [dati.it, dati.en]) {
      // Il nome di pezzo più lungo è il caso peggiore.
      const pezzo = Object.keys(lingua).filter((k) => k.startsWith('pezzo.')).map((k) => lingua[k]!).sort((a, b) => b.length - a.length)[0]!;
      for (const [k, v] of Object.entries(lingua)) {
        const testo = v.replace('{pezzo}', pezzo).replace('{casa}', 'e4');
        expect(testo.trim(), k).not.toBe('');
        expect(testo.length, k).toBeLessThanOrEqual(160);
      }
    }
  });

  it('ha un esempio per tappa, con posizione valida e mosse legali', () => {
    expect(dati.esempi.map((e) => e.tappa)).toEqual([1, 2, 3, 4, 5, 6]);
    for (const e of dati.esempi) {
      const legali = new Chess(e.fen).moves({ verbose: true }).map((m) => m.lan);
      expect(e.expect.length).toBeGreaterThan(0);
      for (const mossa of e.expect) expect(legali, `tappa ${e.tappa}`).toContain(mossa);
    }
  });
});
