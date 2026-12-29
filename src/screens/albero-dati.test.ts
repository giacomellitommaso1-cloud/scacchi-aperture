// Albero delle linee (V1-042) sui dati pubblicati. Niente nomi, mosse o numeri fissi: tutto si ricava dai file che l'app legge.
import 'fake-indexeddb/auto';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { beforeAll, describe, expect, it } from 'vitest';
import type { AlberoUnito, Card, FileAlberoUnito, IndiceRepertori, Review } from '../core/model/types';
import { positionKey, applicaUci } from '../core/chess';
import { INITIAL_FEN } from '../core/repertoire';
import type { Dati } from '../data';
import { openStorage } from '../storage';
import { alberoEffettivo, alternativeAlla, chiaviApertura, conScelta, consigliata, diverse, rami, ricalcola, scelteRaggiungibili, statiSchede, type Opzione, type Voce } from './albero-dati';
import { allinea, cambiaMossa, notaConsigliate, ripristinaConsigliate, scegli, scelteChiave, leggiScelti } from './repertorio-dati';

const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;
const indice = leggi<IndiceRepertori>('rep/index.json.gz');
const alberi = indice.trees.map((t) => leggi<FileAlberoUnito>(`rep/${t.id}.json.gz`).tree);
const perId = new Map(alberi.map((a) => [a.id, a]));
const aperture = leggi<{ openings: never[] }>('openings.json.gz').openings;
const posizioni = new Map(readdirSync('public/data/pos').flatMap((f) => leggi<{ records: { key: string }[] }>(`pos/${f}`).records.map((r) => [r.key, r] as const)));
const dati = {
  aperture: async () => aperture,
  posizione: async (k: string) => posizioni.get(k) ?? null,
  indiceRepertori: async () => indice,
  albero: async (id: string) => perId.get(id) ?? null,
} as unknown as Dati;
// Alberi nuovi a ogni lettura: la memoria del ricalcolo non conta.
const nuoviAlberi = async (id: string) => { const a = perId.get(id); return a ? { ...a } : null; };
const limiti = { tolleranzaCp: 30, maxMosse: 20 };

function fenDelNodo(a: AlberoUnito, i: number): string {
  const n = a.nodes[i]!;
  return n.parent === undefined ? INITIAL_FEN : applicaUci(fenDelNodo(a, n.parent), n.via!);
}

/** La prima posizione di un albero con una mossa da offrire. */
let caso: { albero: AlberoUnito; nodo: number; opzione: Opzione };

beforeAll(async () => {
  // Dai più piccoli: ogni alternativa provata è un ricalcolo.
  for (const albero of [...alberi].sort((a, b) => a.nodes.length - b.nodes.length)) {
    for (const [nodo, n] of albero.nodes.entries()) {
      if (!n.my) continue;
      const a = await alternativeAlla(albero, albero, nodo, fenDelNodo(albero, nodo), [], limiti, dati);
      if (a.offerte.length) { caso = { albero, nodo, opzione: a.offerte[0]! }; return; }
    }
  }
  throw new Error('nessuna alternativa nei dati pubblicati');
}, 60_000);

describe('rami', () => {
  it('ogni mossa compare una volta sola, con il suo cammino', () => {
    for (const a of alberi) {
      const visti: number[] = [];
      const giro = (v: Voce[]) => v.forEach((x) => {
        visti.push(x.i);
        expect(x.id.split(' ')).toHaveLength(a.nodes[x.i]!.ply);
        giro(x.figli);
      });
      giro(rami(a.nodes));
      expect(visti.sort((p, q) => p - q)).toEqual(a.nodes.map((_, i) => i).slice(1));
    }
  });
});

describe('ricalcolo con le scelte', () => {
  it('senza scelte diverse resta l’albero pubblicato', async () => {
    const { albero } = caso;
    expect(await alberoEffettivo(albero, [], limiti, dati)).toEqual({ albero });
  });

  it('la mossa offerta si applica: ramo nuovo, completo e non vuoto', async () => {
    const { albero, nodo, opzione } = caso;
    const key = albero.nodes[nodo]!.key;
    const e = await alberoEffettivo(albero, conScelta([], key, opzione.uci), limiti, dati);
    expect(e.motivo).toBeUndefined();
    const qui = e.albero.nodes.findIndex((n) => n.key === key && n.my);
    expect(e.albero.nodes[qui]!.my!.uci).toBe(opzione.uci);
    expect(e.albero.nodes.some((n) => n.parent === qui && n.via === opzione.uci)).toBe(true);
    expect(e.albero.nodes.some((n) => n.leaf === 'analisi-non-disponibile')).toBe(false);
  });

  it('una mossa fuori dai dati non si applica: si vede l’albero pubblicato', async () => {
    const { albero, nodo } = caso;
    const e = await alberoEffettivo(albero, [{ key: albero.nodes[nodo]!.key, uci: 'a1a1' }], limiti, dati);
    expect(e.motivo).toBe('mosse');
    expect(e.albero).toBe(albero);
  });

  it('una scelta la cui posizione non c’è più viene segnalata; una buona insieme si applica lo stesso', async () => {
    const { albero, nodo, opzione } = caso;
    const stantia = { key: 'posizione che non c’è più', uci: 'e2e4' };
    const sola = await alberoEffettivo(albero, [stantia], limiti, dati);
    expect(sola.motivo).toBe('mosse');
    expect(sola.albero).toBe(albero);
    const key = albero.nodes[nodo]!.key;
    const insieme = await alberoEffettivo(albero, [stantia, { key, uci: opzione.uci }], limiti, dati);
    expect(insieme.motivo).toBe('mosse');
    expect(insieme.albero.nodes.find((n) => n.key === key && n.my)!.my!.uci).toBe(opzione.uci);
  });

  it('dati mancanti: la scelta non si applica; la profondità ridotta sì, perché non ricalcola', async () => {
    const { albero, nodo, opzione } = caso;
    const senzaDati = { ...dati, posizione: async (k: string) => (k === albero.nodes[0]!.key ? dati.posizione(k) : null) } as Dati;
    const e = await alberoEffettivo({ ...albero }, conScelta([], albero.nodes[nodo]!.key, opzione.uci), limiti, senzaDati);
    expect(e.motivo).toBe('mosse');
    const corto = await alberoEffettivo({ ...albero }, [], { ...limiti, maxMosse: 6 }, senzaDati);
    expect(corto.motivo).toBeUndefined();
  });

  it('cambia mossa salva la scelta, conserva le schede comuni e si torna indietro', async () => {
    const { albero, nodo, opzione } = caso;
    const storage = await openStorage({ name: 'albero-dati' });
    const [scelto] = await scegli(storage, dati, { albero, dataVersion: 'prova', aperture });
    const key = albero.nodes[nodo]!.key;
    // Schede: la prima posizione (comune) e quella che cambia.
    const carta = (k: string, uci: string): Card => ({
      id: `${albero.color}:${k}`, uci, due: '2026-01-01T00:00:00Z', stability: 1, difficulty: 1, elapsed_days: 0, scheduled_days: 1,
      reps: 3, lapses: 0, state: 2, suspended: false, createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z', deleted: false,
    });
    const radice = albero.nodes.find((n) => n.my)!;
    await storage.cards.put(carta(radice.key, radice.my!.uci));
    await storage.cards.put(carta(key, albero.nodes[nodo]!.my!.uci));

    const [cambiato] = await cambiaMossa(storage, dati, scelto!.record, key, opzione.uci);
    expect(cambiato!.consigliato).toBe(albero);
    expect(cambiato!.record.choices).toContainEqual({ key, uci: opzione.uci });
    expect(diverse(albero, cambiato!.record.choices)).toEqual([{ key, uci: opzione.uci }]);
    const partenza = scelteChiave(albero, aperture);
    for (const c of partenza) expect(cambiato!.record.choices).toContainEqual(c);
    expect(notaConsigliate(cambiato!)).toContain('Hai cambiato delle mosse');
    const stato = statiSchede(await storage.cards.list(), []);
    if (radice.key !== key) expect(stato(albero.color, radice.key, radice.my!.uci)).toBe('imparata');
    expect(stato(albero.color, key, opzione.uci)).toBe('nuova');
    expect((await leggiScelti(storage, dati))[0]!.albero!.nodes).toEqual(cambiato!.albero!.nodes);

    const [prima] = await ripristinaConsigliate(storage, dati, cambiato!);
    expect(prima!.consigliato).toBeUndefined();
    expect(prima!.albero).toBe(albero);
    expect(prima!.record.choices).toEqual(partenza);
    // «Torna alla consigliata» sulla singola mossa: le mosse di partenza restano.
    const [ancora] = await cambiaMossa(storage, dati, prima!.record, key, opzione.uci);
    const [indietro] = await cambiaMossa(storage, dati, ancora!.record, key, null);
    expect(indietro!.record.choices).toEqual(partenza);
    await allinea(storage, [indietro!]);
    expect(statiSchede(await storage.cards.list(), [])(albero.color, key, albero.nodes[nodo]!.my!.uci)).toBe('imparata');
    storage.close();
  });
});

describe('ricalcolo di tutti gli alberi pubblicati', () => {
  it('senza scelte ridà gli stessi nodi, anche con la tolleranza dell’utente diversa', async () => {
    for (const a of alberi) {
      for (const tolleranzaCp of [10, 30, 50]) {
        const r = await ricalcola(a, [], { tolleranzaCp, maxMosse: 20 }, dati);
        expect(r!.nodes, `${a.id} ${tolleranzaCp}`).toEqual(a.nodes);
        expect(r!.bands).toEqual(a.bands);
        expect(r).toMatchObject({ completo: true, rispettate: true });
      }
    }
  }, 120_000);

  it('lo stesso cambio si calcola una volta: elenco delle mosse, controllo e albero riusano il risultato', async () => {
    const { albero, nodo, opzione } = caso;
    const copia = { ...albero };
    const buona = { key: albero.nodes[nodo]!.key, uci: opzione.uci };
    const uno = await ricalcola(copia, [buona], limiti, dati);
    // Una scelta uguale alla consigliata, accanto, non cambia nulla.
    const uguale = albero.nodes.find((n) => n.key !== buona.key && consigliata(albero, n.key) !== undefined)!;
    expect(await ricalcola(copia, [{ key: uguale.key, uci: consigliata(albero, uguale.key)! }, buona], limiti, dati)).toBe(uno);
    expect(await ricalcola(copia, [buona], limiti, dati)).toBe(uno);
    expect(await ricalcola(copia, [buona], { ...limiti, tolleranzaCp: 50 }, dati)).not.toBe(uno);
  });

  it('con una tolleranza più larga una scelta cambia solo il suo ramo', async () => {
    const { albero, nodo, opzione } = caso;
    const scelte = conScelta([], albero.nodes[nodo]!.key, opzione.uci);
    const stretta = await alberoEffettivo(albero, scelte, limiti, dati);
    const larga = await alberoEffettivo(albero, scelte, { ...limiti, tolleranzaCp: 50 }, dati);
    expect(larga.albero.nodes).toEqual(stretta.albero.nodes);
  });

  it('le mosse di partenza dell’apertura non si offrono e non si applicano', async () => {
    for (const a of alberi) {
      const chiavi = chiaviApertura(a, aperture);
      expect(chiavi.size).toBeGreaterThan(0);
      const i = a.nodes.findIndex((n) => n.my && chiavi.has(n.key));
      const alt = await alternativeAlla(a, a, i, fenDelNodo(a, i), [], { tolleranzaCp: 50, maxMosse: 20 }, dati);
      expect(alt).toMatchObject({ apertura: true, offerte: [] });
    }
  }, 120_000);

  it('profondità ridotta: linee più corte, senza avviso sulle mosse', async () => {
    const albero = [...alberi].sort((a, b) => b.nodes.length - a.nodes.length)[0]!;
    const e = await alberoEffettivo(albero, [], { ...limiti, maxMosse: 6 }, dati);
    expect(e.motivo).toBeUndefined();
    expect(Math.max(...e.albero.nodes.map((n) => n.ply))).toBeLessThanOrEqual(13);
    // Le foglie tagliate si dicono tali; i genitori restano coerenti.
    for (const [i, n] of e.albero.nodes.entries()) {
      if (i > 0) expect(applicaUci(fenDelNodo(e.albero, n.parent!), n.via!)).toBe(fenDelNodo(e.albero, i));
      if (!e.albero.nodes.some((x) => x.parent === i)) expect(n.leaf).toBeDefined();
    }
    if (Math.max(...albero.nodes.map((n) => n.ply)) > 13) expect(e.ridotta).toBe(true);
  });

  it('dopo un errore dell’avversario la mossa è fissa: non conta come consigliata né come ignorata', async () => {
    const con = alberi.find((t) => t.nodes.some((n) => n.my?.rule === 'punizione'));
    if (!con) return;
    const n = con.nodes.find((x) => x.my?.rule === 'punizione')!;
    if (!con.nodes.some((x) => x.key === n.key && x.my && x.my.rule !== 'punizione')) {
      expect(consigliata(con, n.key)).toBeUndefined();
    }
    const i = con.nodes.indexOf(n);
    const alt = await alternativeAlla(con, con, i, fenDelNodo(con, i), [], limiti, dati);
    expect(alt).toMatchObject({ punizione: true, offerte: [] });
    // Trasposizione: la stessa posizione anche come punizione non rende «ignorata» la scelta.
    const { albero, nodo, opzione } = caso;
    const key = albero.nodes[nodo]!.key;
    const doppio: AlberoUnito = { ...albero, nodes: [...albero.nodes, { key, ply: 99, reach: 0, giro: 1, fasce: [1], my: { uci: albero.nodes[nodo]!.my!.uci, rule: 'punizione' } }] };
    expect(consigliata(doppio, key)).toBe(albero.nodes[nodo]!.my!.uci);
    expect((await alberoEffettivo(doppio, conScelta([], key, opzione.uci), limiti, dati)).motivo).toBeUndefined();
  });
});

describe('scelte non più raggiungibili e file illeggibili', () => {
  it('cambiando una mossa si tolgono le scelte che non si raggiungono più', async () => {
    const { albero, nodo, opzione } = caso;
    const buona = { key: albero.nodes[nodo]!.key, uci: opzione.uci };
    const stantia = { key: 'posizione che non c’è più', uci: 'e2e4' };
    expect(await scelteRaggiungibili(albero, [stantia, buona], limiti, dati)).toEqual([buona]);
    const storage = await openStorage({ name: 'albero-dati-stantia' });
    const [s] = await scegli(storage, dati, { albero, dataVersion: 'prova', aperture });
    const [dopo] = await cambiaMossa(storage, dati, { ...s!.record, choices: [...s!.record.choices, stantia] }, buona.key, buona.uci);
    expect(dopo!.motivo).toBeUndefined();
    expect(dopo!.record.choices).not.toContainEqual(stantia);
    expect(dopo!.record.choices).toContainEqual(buona);
    storage.close();
  });

  it('posizioni illeggibili: motivo «dati», albero pubblicato', async () => {
    const { albero, nodo, opzione } = caso;
    const storage = await openStorage({ name: 'albero-dati-illeggibili' });
    const [s] = await scegli(storage, dati, { albero, dataVersion: 'prova', aperture });
    const rotto = { ...dati, posizione: async () => { throw new Error('rete'); } } as Dati;
    const record = { ...s!.record, choices: conScelta(s!.record.choices, albero.nodes[nodo]!.key, opzione.uci) };
    await storage.repertoires.put({ id: record.id, color: record.color, dataVersion: record.dataVersion, treeId: record.treeId!, choices: record.choices });
    // Un oggetto nuovo dell'albero, per non trovare il ricalcolo già in memoria.
    const nuovo = { ...rotto, albero: nuoviAlberi } as Dati;
    const [letto] = await leggiScelti(storage, nuovo);
    expect(letto!.motivo).toBe('dati');
    expect(letto!.albero).toBe(letto!.consigliato);
    storage.close();
  });
});

describe('linee ricalcolate salvate sul dispositivo', () => {
  it('si rileggono senza ricalcolare e si buttano se cambiano i dati', async () => {
    const { albero, nodo, opzione } = caso;
    let versione = 'uno';
    let lette = 0;
    const conVersione = {
      ...dati,
      manifest: async () => ({ dataVersion: versione }),
      posizione: async (k: string) => { lette++; return dati.posizione(k); },
      albero: nuoviAlberi,
    } as unknown as Dati;
    const storage = await openStorage({ name: 'albero-dati-salvate' });
    const [s] = await scegli(storage, conVersione, { albero, dataVersion: 'prova', aperture });
    const [cambiato] = await cambiaMossa(storage, conVersione, s!.record, albero.nodes[nodo]!.key, opzione.uci);
    lette = 0;
    const [riletto] = await leggiScelti(storage, conVersione);
    expect(lette).toBe(0);
    expect(riletto!.albero!.nodes).toEqual(cambiato!.albero!.nodes);
    versione = 'due';
    await leggiScelti(storage, conVersione);
    expect(lette).toBeGreaterThan(0);
    storage.close();
  });
});

describe('stato delle schede', () => {
  const key = positionKey(INITIAL_FEN);
  const base = { id: `w:${key}`, uci: 'e2e4', reps: 1, state: 2, deleted: false } as Card;
  const ripasso = (ts: string, rating: number) => ({ cardId: base.id, ts, rating }) as Review;
  it('nuova, in studio, imparata', () => {
    expect(statiSchede([], [])('w', key, 'e2e4')).toBe('nuova');
    expect(statiSchede([{ ...base, state: 1 }], [])('w', key, 'e2e4')).toBe('studio');
    expect(statiSchede([base], [ripasso('2', 3), ripasso('1', 1)])('w', key, 'e2e4')).toBe('imparata');
    expect(statiSchede([base], [ripasso('1', 3), ripasso('2', 1)])('w', key, 'e2e4')).toBe('studio');
    expect(statiSchede([base], [])('w', key, 'd2d4')).toBe('nuova');
    expect(statiSchede([{ ...base, deleted: true }], [])('w', key, 'e2e4')).toBe('nuova');
  });
});
