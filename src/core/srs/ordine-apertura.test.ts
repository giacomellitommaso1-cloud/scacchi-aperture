// L'ordine di studio mette prima l'apertura scelta (V2-043). Alberi FINTI, e in fondo i file veri di `public/data`.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { AlberoUnito, Opening } from '../model/types';
import { fascia } from '../repertoire/unisci.fixture';
import { unisciAlberi } from '../repertoire/unisci';
import { fenFinta } from './alberi-finti';
import { positionKey } from '../chess';
import { componiTappe, lineeDi, ordineLinee, posizioneChiave, prossimaDomandaProva } from './linee';

const chiaveDi = (mosse: string): string => positionKey(fenFinta(mosse.split(' ')));
// L'«apertura scelta» è quella dopo 2.Cf3; le altre risposte a 1.e4 sono le più giocate.
const base = unisciAlberi([
  fascia(1, [['e2e4 c7c5 b1c3', 0.6], ['e2e4 e7e6 d2d4', 0.3], ['e2e4 e7e5 g1f3 b8c6 f1c4', 0.2], ['e2e4 e7e5 g1f3 d7d6 d2d4', 0.1]]),
  fascia(2, [['e2e4 e7e5 g1f3 g8f6 b1c3', 0.15], ['e2e4 e7e5 g1f3 f7f6 d2d4', 0.05]]),
]);
const albero: AlberoUnito = { ...base, posizioneChiave: chiaveDi('e2e4 e7e5 g1f3') };
const corte = (ids: readonly string[]) => ids.map((id) => id.split(':')[1]);

const ATTESE = [
  'e2e4 e7e5 g1f3 b8c6 f1c4', 'e2e4 e7e5 g1f3 d7d6 d2d4', // l'apertura, primo giro, per frequenza
  'e2e4 c7c5 b1c3', 'e2e4 e7e5 g1f3 g8f6 b1c3', // poi si alterna: altra risposta, apertura
  'e2e4 e7e6 d2d4', 'e2e4 e7e5 g1f3 f7f6 d2d4',
];

describe('ordine di studio con l’apertura scelta', () => {
  const linee = lineeDi([albero]);

  it('prima le linee dell’apertura del primo giro, poi una di un’altra risposta e una dell’apertura', () => {
    expect(corte([...linee].sort(ordineLinee).map((l) => l.id))).toEqual(ATTESE);
    expect(corte(componiTappe(linee, new Set()).map((t) => t.linea.id))).toEqual(ATTESE);
    expect(corte(linee.filter((l) => l.altra).map((l) => l.id)).sort()).toEqual(['e2e4 c7c5 b1c3', 'e2e4 e7e6 d2d4']);
  });

  it('«Da dove parti» comincia dall’apertura scelta', () => {
    expect(prossimaDomandaProva(linee, new Map(), 12)!.linea.id).toContain(ATTESE[0]);
  });

  it('senza posizione chiave resta l’ordine per frequenza', () => {
    expect(corte(componiTappe(lineeDi([base]), new Set()).map((t) => t.linea.id)).slice(0, 2))
      .toEqual(['e2e4 c7c5 b1c3', 'e2e4 e7e6 d2d4']);
  });

  it('due alberi: prima il giro più basso, e in ognuno vale il suo ordine', () => {
    const altro = unisciAlberi([fascia(2, [['d2d4 d7d5 c2c4', 1]], 'altro')]);
    const t = componiTappe(lineeDi([altro, albero]), new Set());
    expect(corte([t[0]!.linea.id])).toEqual([ATTESE[0]]);
    expect(t.map((x) => x.linea.albero.id).indexOf(altro.id)).toBeGreaterThan(0);
  });

  it('la posizione chiave è la riga più corta col nome dell’albero che finisce con una mossa mia', () => {
    const riga = (name: string, mosse: string) => ({ name, uci: mosse.split(' '), key: chiaveDi(mosse) });
    const aperture = [riga('finta', 'e2e4'), riga('finta', 'e2e4 e7e5 g1f3 b8c6 f1c4'), riga('finta', 'e2e4 e7e5 g1f3'), riga('altra', 'e2e4')];
    const a = { ...base, key: 'finta' };
    expect(posizioneChiave(a, aperture)).toBe(chiaveDi('e2e4'));
    expect(posizioneChiave(a, aperture.slice(1))).toBe(chiaveDi('e2e4 e7e5 g1f3'));
    expect(posizioneChiave(a, [])).toBeUndefined();
  });
});

describe('ordine di studio sui file veri', () => {
  const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(resolve(__dirname, '../../../public/data', f))).toString()) as T;
  const aperture = leggi<{ openings: Opening[] }>('openings.json.gz').openings;
  const voci = leggi<{ trees: { id: string }[] }>('rep/index.json.gz').trees;

  it('per ogni apertura la prima linea nuova è dell’apertura', () => {
    expect(voci.length).toBeGreaterThan(0);
    for (const v of voci) {
      const t = leggi<{ tree: AlberoUnito }>(`rep/${v.id}.json.gz`).tree;
      const chiave = posizioneChiave(t, aperture);
      expect(chiave, v.id).toBeDefined();
      const linee = lineeDi([{ ...t, posizioneChiave: chiave! }]);
      const prima = componiTappe(linee, new Set())[0]!.linea;
      expect(prima.altra, v.id).toBeUndefined();
      let i: number | undefined = prima.foglia;
      while (i !== undefined && t.nodes[i]!.key !== chiave) i = t.nodes[i]!.parent;
      expect(i, v.id).toBeDefined();
    }
  });
});
