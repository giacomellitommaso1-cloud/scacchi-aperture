import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { AlberoUnito, Card, Opening, Review } from '../core/model/types';
import { lineeDi } from '../core/srs';
import { elencoLinee } from './linee-dati';
import { famiglieItaliane, nomeMostrato, testoNome } from './nomi-aperture';
import { cercaAperture, preparaIndice } from './esplora-ricerca';

// Dati veri: nulla di scacchistico scritto qui.
const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;
const APERTURE = leggi<{ openings: Opening[] }>('openings.json.gz').openings;
const ALBERO = leggi<{ trees: { id: string; color: string }[] }>('rep/index.json.gz').trees;
const albero = (): AlberoUnito => leggi<{ tree: AlberoUnito }>(`rep/${ALBERO.find((t) => t.color === 'w')!.id}.json.gz`).tree;

describe('linee con avanzamento', () => {
  it('senza schede sono tutte da iniziare; con le schede di una linea quella è imparata, con uno sbaglio è in corso', () => {
    const a = albero();
    const prima = elencoLinee(a, [], [], APERTURE);
    expect(prima.length).toBeGreaterThan(1);
    expect(prima.every((l) => l.stato === 'daIniziare' && l.fatte === 0 && l.totale > 0)).toBe(true);
    const linea = lineeDi([a])[0]!;
    const schede = linea.posizioni.map((p) => ({ id: p.cardId, uci: p.uci, state: 2 }) as Card);
    const imparata = elencoLinee(a, schede, [], APERTURE).find((l) => l.id === linea.id)!;
    expect([imparata.fatte, imparata.stato]).toEqual([imparata.totale, 'imparata']);
    const sbaglio = [{ cardId: schede[0]!.id, rating: 1 } as Review];
    const dopo = elencoLinee(a, schede, sbaglio, APERTURE).find((l) => l.id === linea.id)!;
    expect([dopo.fatte, dopo.stato]).toEqual([dopo.totale - 1, 'inCorso']);
    // Come nell'albero: una scheda non ancora in ripasso è «in studio», non imparata.
    const acerbe = schede.map((c, i) => (i === 0 ? { ...c, state: 1 as const } : c));
    const qui = elencoLinee(a, acerbe, [], APERTURE).find((l) => l.id === linea.id)!;
    expect([qui.fatte, qui.stato]).toEqual([qui.totale - 1, 'inCorso']);
  });
});

describe('nome di un’apertura (V2-034)', () => {
  const famiglie = famiglieItaliane(APERTURE);
  const senza = APERTURE.find((a) => !a.nameIt && a.name.startsWith(`${a.family}: `) && famiglie.has(a.family))!;
  it('famiglia italiana e variante originale, con l’inglese per intero sotto', () => {
    const n = nomeMostrato(senza, famiglie);
    expect(testoNome(n)).toBe(`${famiglie.get(senza.family)}: ${senza.name.slice(senza.family.length + 2)}`);
    expect(n.originale).toBe(senza.name);
  });
  it('senza nome italiano della famiglia resta l’originale', () => {
    const a = APERTURE.find((x) => !x.nameIt && !famiglie.has(x.family))!;
    expect(nomeMostrato(a, famiglie)).toEqual({ nome: a.name, inglese: true });
  });
  it('la ricerca trova sia il nome mostrato sia quello inglese', () => {
    const indice = preparaIndice(APERTURE);
    for (const q of [testoNome(nomeMostrato(senza, famiglie)), senza.name]) {
      expect(cercaAperture(indice, q, null).map((a) => a.name)).toContain(senza.name);
    }
  });
});
