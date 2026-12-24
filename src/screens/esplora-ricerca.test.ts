// Aperture finte per le regole della ricerca (non sono contenuti dell'app); in fondo, prove sui dati veri.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { Opening } from '../core/model/types';
import { cercaAperture, giocaMosse, normalizza, preparaIndice, raggruppa } from './esplora-ricerca';

const ap = (id: string, eco: string, name: string, uci: string[], nameIt?: string): Opening => ({
  id, eco, name, ...(nameIt ? { nameIt } : {}), family: name.split(':')[0]!, uci, key: id, firstMove: uci[0]!, src: 'x',
});
const INDICE = preparaIndice([
  ap('s2', 'B90', 'Sicilian Defense: Prova Variation', ['e2e4', 'c7c5', 'g1f3']),
  ap('s', 'B20', 'Sicilian Defense', ['e2e4', 'c7c5'], 'Difesa Siciliana'),
  ap('c', 'B10', 'Caro-Kann Defense', ['e2e4', 'c7c6'], 'Caro-Kann'),
  ap('r', 'C20', "King's Gambit", ['e2e4', 'e7e5'], 'Gambetto di Re'),
  ap('g', 'D70', 'Grünfeld Defense', ['d2d4', 'g8f6'], 'Difesa Grünfeld'),
  ap('o', 'A10', 'Opening d’Esempio', ['c2c4'], "Apertura dell'Esempio"),
  ap('n', 'A04', 'Zeta Opening', ['g1f3']),
  ap('h', 'A00', 'Other Opening', ['g2g3']),
]);
const ids = (q: string, prima: Parameters<typeof cercaAperture>[2] = null) => cercaAperture(INDICE, q, prima, 2).map((a) => a.id);

describe('normalizza', () => {
  it('toglie accenti, maiuscole, apostrofi e segni', () => {
    expect(normalizza("  Grünfeld: King’s d'Oro, Caro-Kann ")).toBe('grunfeld kings doro caro kann');
  });
});

describe('cercaAperture', () => {
  it('senza filtri: tutte, nell’ordine dei dati', () => {
    expect(ids('')).toEqual(['s2', 's', 'c', 'r', 'g', 'o', 'n', 'h']);
  });
  it('nome italiano e inglese, accenti, maiuscole, apostrofi, trattino', () => {
    expect(ids('GAMBETTO DI RE')).toEqual(['r']);
    expect(ids('kings gambit')).toEqual(['r']);
    expect(ids('king’s')).toEqual(['r']);
    expect(ids('grunfeld')).toEqual(['g']);
    expect(ids('GRÜN')).toEqual(['g']);
    expect(ids('caro kann')).toEqual(['c']);
    expect(ids('carokann')).toEqual(['c']);
    expect(ids('dell esempio')).toEqual(['o']);
    expect(ids('dellesempio')).toEqual(['o']);
  });
  it('il nome italiano della famiglia trova anche le varianti; prima la linea principale', () => {
    expect(ids('siciliana')).toEqual(['s', 's2']);
    expect(ids('siciliana prova')).toEqual(['s2']);
    expect(ids('sicilian defense')).toEqual(['s', 's2']);
  });
  it('codice ECO intero o iniziale', () => {
    expect(ids('b90')).toEqual(['s2']);
    expect(ids('B1')).toEqual(['c']);
  });
  it('chip della prima mossa, da soli o con la ricerca', () => {
    expect(ids('', 'd2d4')).toEqual(['g']);
    expect(ids('', 'g1f3')).toEqual(['n']);
    expect(ids('', 'altre')).toEqual(['h']);
    expect(ids('siciliana', 'd2d4')).toEqual([]);
  });
  it('nessun risultato', () => {
    expect(ids('qqqq')).toEqual([]);
  });
});

describe('giocaMosse', () => {
  it('SAN e posizioni; si ferma alla mossa illegale', () => {
    const m = giocaMosse(['e2e4', 'e7e5', 'g1f3', 'a1a8', 'b8c6']);
    expect(m.map((x) => x.san)).toEqual(['e4', 'e5', 'Nf3']);
    expect(m[2]!.fen.startsWith('rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/')).toBe(true);
  });
});

const APERTURE = (JSON.parse(gunzipSync(readFileSync('public/data/openings.json.gz')).toString()) as { openings: Opening[] }).openings;
const VERO = preparaIndice(APERTURE);

describe('sui dati veri (openings.json.gz)', () => {
  const cerca = (q: string) => raggruppa(cercaAperture(VERO, q, null, 2));
  const primo = (q: string) => cerca(q)[0]!.apertura;
  const dellaFamiglia = (famiglia: string) => APERTURE.filter((a) => a.name === famiglia);

  it.each([
    ['siciliana', 'Sicilian Defense'],
    ['francese', 'French Defense'],
    ['spagnola', 'Ruy Lopez'],
    ['olandese', 'Dutch Defense'],
    ['italiana', 'Italian Game'],
    ["l'italiana", 'Italian Game'],
    ["L’Italiana", 'Italian Game'],
    ['la siciliana', 'Sicilian Defense'],
    ['sistema di londra', 'London System'],
    ['gambetto di re', "King's Gambit"],
    ['gambetto di re ', "King's Gambit"],
  ])('«%s»: per prima l’apertura di famiglia %s, con la linea più corta', (testo, famiglia) => {
    const a = primo(testo);
    expect(a.name).toBe(famiglia);
    expect(a.uci.length).toBe(Math.min(...dellaFamiglia(famiglia).map((x) => x.uci.length)));
  });

  it('dopo la famiglia, le varianti dalla più giocata; a parità la linea più corta', () => {
    const varianti = cercaAperture(VERO, 'siciliana', null, 2).filter((a) => a.family === 'Sicilian Defense');
    const radici = dellaFamiglia('Sicilian Defense').length;
    expect(varianti.slice(0, radici).every((a) => a.name === a.family)).toBe(true);
    const resto = varianti.slice(radici);
    expect([...resto].sort((a, b) => (b.pop?.[1] ?? 0) - (a.pop?.[1] ?? 0) || a.uci.length - b.uci.length).map((a) => [a.pop?.[1] ?? 0, a.uci.length]))
      .toEqual(resto.map((a) => [a.pop?.[1] ?? 0, a.uci.length]));
  });

  it('solo articoli e preposizioni: la ricerca non si svuota', () => {
    for (const testo of ['di', 'la', 'della']) expect(cercaAperture(VERO, testo, null, 2).length).toBeLessThan(APERTURE.length);
  });

  it('parola corta: intera, o inizio solo mentre si scrive l’ultima', () => {
    const nomi = (a: Opening) => normalizza(`${a.nameIt ?? ''} ${a.name}`).split(' ');
    const finita = cercaAperture(VERO, 'gambetto re ', null, 2);
    expect(finita.length).toBeGreaterThan(0);
    expect(finita.every((a) => nomi(a).includes('re') || normalizza(a.family) === 'kings gambit')).toBe(true);
    // Con una parola intera trovata, l'inizio di parola non si usa (collaudo di V1-040).
    expect(cercaAperture(VERO, 'gambetto re', null, 2)).toEqual(finita);
    expect(primo('gambetto di r').nameIt).toContain('Gambetto');
  });

  it('una riga per nome, con la linea più corta; le altre restano raggiungibili', () => {
    for (const testo of ['', 'siciliana chiusa']) {
      const trovate = cercaAperture(VERO, testo, null, 2);
      const gruppi = raggruppa(trovate);
      const chiavi = gruppi.map((g) => `${g.apertura.nameIt ?? ''}|${g.apertura.name}`);
      expect(new Set(chiavi).size).toBe(chiavi.length);
      expect(gruppi.reduce((n, g) => n + 1 + g.altre.length, 0)).toBe(trovate.length);
      for (const g of gruppi) for (const b of g.altre) expect(b.uci.length).toBeGreaterThanOrEqual(g.apertura.uci.length);
    }
    const chiusa = cerca('siciliana chiusa').filter((g) => g.apertura.nameIt === 'Siciliana chiusa');
    expect(chiusa).toHaveLength(1);
    expect(chiusa[0]!.altre.length).toBeGreaterThan(0);
  });
});

describe('ordine per popolarità alla fascia dell’utente', () => {
  const giocate = (a: Opening, livello: 1 | 2 | 3 | 4 | 5) => a.pop?.[livello - 1] ?? 0;

  it('senza ricerca, per ogni livello le più giocate stanno in cima', () => {
    for (const livello of [1, 2, 3, 4, 5] as const) {
      for (const prima of [null, 'e2e4', 'altre'] as const) {
        const numeri = cercaAperture(VERO, '', prima, livello).map((a) => giocate(a, livello));
        expect(numeri).toEqual([...numeri].sort((a, b) => b - a));
      }
      const [cima] = cercaAperture(VERO, '', null, livello);
      expect(giocate(cima!, livello)).toBe(Math.max(...APERTURE.map((a) => giocate(a, livello))));
    }
  });

  it('nella ricerca, a parità di risultato la più giocata viene prima (anche se più lunga)', () => {
    const riga = (id: string, name: string, uci: string[], pop?: number[]): Opening =>
      ({ id, eco: 'A00', name, family: 'Prova', uci, key: id, firstMove: uci[0]!, src: 's', ...(pop ? { pop } : {}) });
    const indice = preparaIndice([
      riga('nessuna', 'Prova: alfa', ['e2e4']),
      riga('poca', 'Prova: beta', ['e2e4'], [9, 1, 0, 0, 0]),
      riga('molta', 'Prova: gamma', ['e2e4', 'e7e5'], [1, 9, 0, 0, 0]),
    ]);
    const ids = (livello: 1 | 2) => cercaAperture(indice, 'prova', null, livello).map((a) => a.id);
    expect(ids(2)).toEqual(['molta', 'poca', 'nessuna']);
    expect(ids(1)).toEqual(['poca', 'molta', 'nessuna']);
    expect(cercaAperture(indice, '', null, 2).map((a) => a.id)).toEqual(['molta', 'poca', 'nessuna']);
  });
});
