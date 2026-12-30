// Nessuna scheda dell'utente si sovrascrive, si tratta come nuova o si perde senza una sua scelta esplicita. Dati pubblicati,
// con dei «buchi» artificiali nelle frequenze dove serve; schede dal backup v1 con una mossa cambiata.
import 'fake-indexeddb/auto';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { IDBFactory } from 'fake-indexeddb';
import { beforeAll, describe, expect, it } from 'vitest';
import { applicaUci } from '../core/chess';
import type { AlberoUnito, Card, FileAlberoUnito, PositionBucketFile, PositionRecord, RepertoireRecord } from '../core/model/types';
import { INITIAL_FEN } from '../core/repertoire';
import { lineeDi } from '../core/srs';
import type { Dati } from '../data';
import { importBackup, openStorage } from '../storage';
import { creaLaSoGia, creaProvaIniziale, indicizza } from '../trainer';
import { alberoEffettivo, alternativeAlla, ricalcola, scelteRaggiungibili, type Scelte } from './albero-dati';
import { carica } from './allenamento-dati';
import { leggiFonti } from './oggi/fonti';
import { caricaStatistiche } from './progressi-dati';
import { daStudiare, leggiScelti } from './repertorio-dati';

const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;
const posizioni = new Map(readdirSync('public/data/pos').flatMap((f) => leggi<PositionBucketFile>(`pos/${f}`).records.map((r) => [r.key, r] as const)));
const aperture = leggi<{ openings: never[] }>('openings.json.gz').openings;
const testo = readFileSync(resolve(__dirname, '../storage/fixtures/backup-v1-mossa-cambiata.json'), 'utf8');
const v1 = (JSON.parse(testo) as { stores: { cards: Card[]; repertoires: (RepertoireRecord & { proposalId: string })[] } }).stores;
const unito = (id: string): AlberoUnito => leggi<FileAlberoUnito>(`rep/${id}.json.gz`).tree;
const albero = unito(v1.repertoires[0]!.proposalId.replace(/^tree:[wb]\d-/, 'w-'));
const pubblicate = new Map(albero.nodes.flatMap((n) => (n.my ? [[n.key, n.my.uci] as const] : [])));
const cambiata = v1.repertoires[0]!.choices.find((c) => pubblicate.get(c.key) !== c.uci)!;
const note = new Set(albero.nodes.map((n) => n.key));
const limiti = { tolleranzaCp: 30, maxMosse: 20 };
const NOW = new Date('2026-12-29T10:00:00Z');
const SECONDO = 'ffffffff-ffff-4fff-8fff-ffffffffffff';

/** `senza`: per quali posizioni e fasce mancano le partite. Alberi nuovi ogni volta: la memoria del ricalcolo non conta. */
function dati(senza: (key: string, fascia: number) => boolean = () => false, altri: readonly AlberoUnito[] = []): Dati {
  const tutti = new Map([{ ...albero }, ...altri].map((a) => [a.id, a]));
  return {
    aperture: async () => aperture,
    posizione: async (k: string): Promise<PositionRecord | null> => {
      const r = posizioni.get(k);
      if (!r?.stats) return r ?? null;
      return { ...r, stats: Object.fromEntries(Object.entries(r.stats).filter(([f]) => !senza(k, Number(f)))) };
    },
    albero: async (id: string) => tutti.get(id) ?? null,
  } as unknown as Dati;
}
async function importato() {
  const storage = await openStorage({ factory: new IDBFactory(), now: () => NOW });
  await importBackup(storage, testo, { now: NOW });
  return storage;
}
const stato = (schede: readonly Card[]) => schede.map((c) => [c.id, c.uci, c.reps, c.due]).sort();
const mossaIn = (a: AlberoUnito, key: string) => a.nodes.find((n) => n.key === key && n.my)?.my!.uci;

function fenDelNodo(a: AlberoUnito, i: number): string {
  const n = a.nodes[i]!;
  return n.parent === undefined ? INITIAL_FEN : applicaUci(fenDelNodo(a, n.parent), n.via!);
}
const sotto = (a: AlberoUnito, i: number, sopra: number): boolean => {
  for (let k = a.nodes[i]!.parent; k !== undefined; k = a.nodes[k]!.parent) if (k === sopra) return true;
  return false;
};
/** Le posizioni che nascono dalle scelte e che l'albero pubblicato non ha. */
async function nuoveCon(scelte: Scelte): Promise<Set<string>> {
  const r = (await ricalcola({ ...albero }, scelte, limiti, dati()))!;
  return new Set(r.nodes.map((n) => n.key).filter((k) => !note.has(k)));
}

/** Una seconda mossa cambiabile, in un ramo diverso da quello di `cambiata`, con posizioni nuove tutte sue. */
let seconda: { key: string; uci: string };
let dellaPrima: Set<string>;
let dellaSeconda: Set<string>;
/** Le fasce dispari non hanno i dati dei rami della prima mossa, le pari quelli della seconda. */
const incrociati = () => dati((k, f) => (f % 2 === 1 ? dellaPrima : dellaSeconda).has(k));

beforeAll(async () => {
  dellaPrima = await nuoveCon([cambiata]);
  const a = albero.nodes.findIndex((n) => n.key === cambiata.key && n.my);
  for (const [i, n] of albero.nodes.entries()) {
    if (!n.my || i === a || sotto(albero, i, a) || sotto(albero, a, i)) continue;
    const { offerte } = await alternativeAlla(albero, albero, i, fenDelNodo(albero, i), [], limiti, dati());
    for (const o of offerte) {
      const c = { key: n.key, uci: o.uci };
      const nuove = await nuoveCon([c]);
      const sue = new Set([...nuove].filter((k) => !dellaPrima.has(k)));
      if (sue.size === 0) continue;
      const tutte = dellaPrima;
      seconda = c;
      dellaSeconda = sue;
      dellaPrima = new Set([...tutte].filter((k) => !nuove.has(k)));
      // Con i buchi incrociati ognuna da sola deve reggere in qualche fascia.
      const d = incrociati();
      const sole = await Promise.all([cambiata, c].map((x) => ricalcola({ ...albero }, [x], limiti, d)));
      if (sole.every((r) => r?.rispettate)) return;
      dellaPrima = tutte;
    }
  }
  throw new Error('nessuna seconda mossa nei dati pubblicati');
}, 120_000);

describe('mossa scelta in un repertorio, un’altra consigliata in un altro dello stesso colore', () => {
  const altro = (): AlberoUnito => ({ ...albero, id: 'w-altro' });
  async function due() {
    const storage = await importato();
    await storage.repertoires.put({ id: SECONDO, color: 'w', treeId: 'w-altro', choices: [], dataVersion: 'x' });
    return { storage, d: dati(undefined, [altro()]) };
  }
  const id = `w:${cambiata.key}`;

  it('allenando il secondo la posizione non si insegna, e lo si dice', async () => {
    const { storage, d } = await due();
    const c = await carica({ repertorio: SECONDO }, storage, d, { nuoveAlGiorno: 20, ripassiAlGiorno: 100, minuti: 30 });
    if (c.stato !== 'pronto') throw new Error(c.stato);
    expect(c.indice.has(id)).toBe(false);
    expect(c.indice.size).toBeGreaterThan(0);
    expect(c.avviso).toContain('I tuoi progressi restano');
    storage.close();
  }, 60_000);

  it('in tutto il repertorio vale la mossa scelta; Oggi e Statistiche danno lo stesso avviso', async () => {
    const { storage, d } = await due();
    const scelti = await leggiScelti(storage, d);
    expect(indicizza(daStudiare(scelti)).get(id)!.uci).toBe(cambiata.uci);
    const { piano } = await leggiFonti(['piano'], {
      storage, dati: d, limiti: { nuoveAlGiorno: 20, ripassiAlGiorno: 100, minuti: 30 }, adesso: NOW, fuso: 'Europe/Rome',
      memoria: { getItem: () => null, setItem: () => {} },
    });
    if (!piano?.ok) throw new Error('piano non letto');
    const oggi = piano.valore;
    const numeri = await caricaStatistiche(storage, d, undefined, NOW, 'Europe/Rome');
    expect(oggi.avviso).toBeDefined();
    expect(numeri.avviso).toBe(oggi.avviso);
    storage.close();
  }, 60_000);
});

describe('fasce senza dati', () => {
  it('una scelta nascosta dietro il buco non si toglie', async () => {
    const intero = (await ricalcola({ ...albero }, [cambiata], limiti, dati()))!;
    const fasceDellaPrima = albero.nodes.find((n) => n.key === cambiata.key && n.my)!.fasce;
    // Una posizione che nasce dal cambio e non è in tutte le sue fasce: senza i dati di quelle, resta dietro il buco.
    for (const dietro of intero.nodes.filter((n) => n.my && !note.has(n.key) && fasceDellaPrima.some((f) => !n.fasce.includes(f)))) {
      const d = dati((k, f) => dietro.fasce.includes(f as 1) && !note.has(k));
      const sola = (await ricalcola({ ...albero }, [cambiata], limiti, d))!;
      // La mossa vale ancora grazie ad altre fasce, che quella posizione non la raggiungono.
      if (!sola.rispettate || sola.raggiunte.has(dietro.key)) continue;
      const scelte = [cambiata, { key: dietro.key, uci: dietro.my!.uci }];
      expect(await scelteRaggiungibili({ ...albero }, scelte, limiti, d)).toEqual(scelte);
      return;
    }
    throw new Error('nessuna posizione dietro un buco nei dati pubblicati');
  }, 60_000);

  it('due mosse cambiate che nessuna fascia regge insieme si applicano tutte e due', async () => {
    const e = await alberoEffettivo({ ...albero }, [cambiata, seconda], limiti, incrociati());
    expect(e.motivo).toBeUndefined();
    expect(mossaIn(e.albero, cambiata.key)).toBe(cambiata.uci);
    expect(mossaIn(e.albero, seconda.key)).toBe(seconda.uci);
  }, 60_000);

  it('se una non si applica in nessuna fascia, l’altra sì: si ferma solo quella e le schede restano', async () => {
    const storage = await importato();
    await storage.repertoires.put({
      id: v1.repertoires[0]!.id, color: 'w', treeId: albero.id, choices: [...v1.repertoires[0]!.choices, seconda], dataVersion: 'x',
    });
    const d = dati((k) => dellaSeconda.has(k));
    const scelti = await leggiScelti(storage, d);
    expect(scelti[0]!.motivo).toBe('mosse');
    const indice = indicizza(daStudiare(scelti));
    expect(indice.get(`w:${cambiata.key}`)!.uci).toBe(cambiata.uci);
    expect(indice.has(`w:${seconda.key}`)).toBe(false);
    // Anche riletto dalla memoria del dispositivo resta l'avviso.
    expect((await leggiScelti(storage, d))[0]!.motivo).toBe('mosse');
    storage.close();
  }, 60_000);
});

describe('nessun vicolo cieco', () => {
  // Coppie di mosse che la versione 1 permetteva e che lasciavano un nodo senza seguito né fine.
  const COPPIE: [string, [string, string][]][] = [
    ['b-french-defense-e2e4', [['rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -', 'd5e4'], ['rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -', 'c8d7']]],
    ['w-bishop-s-opening', [['r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -', 'd2d4'], ['r1bqkbnr/pp1ppp1p/2n3p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -', 'c1e3']]],
    ['b-french-defense-e2e4', [['rnb1kbnr/pp3ppp/4p3/2pq4/3P4/5N2/PPPN1PPP/R1BQKB1R b KQkq -', 'c5d4'], ['rnb1kbnr/pp3ppp/4p3/3q4/2Bp4/5N2/PPPN1PPP/R1BQK2R b KQkq -', 'd5d6']]],
  ];
  it.each(COPPIE)('%s: ogni nodo senza figli ha una fine e ogni posizione mia sta in una linea', async (id, coppia) => {
    const base = unito(id);
    const e = await alberoEffettivo(base, coppia.map(([key, uci]) => ({ key, uci })), limiti, dati(undefined, [base]));
    expect(e.motivo).toBeUndefined();
    const a = e.albero;
    const padri = new Set(a.nodes.map((n) => n.parent));
    expect(a.nodes.filter((n, i) => !padri.has(i) && !n.fine?.length).map((n) => n.key)).toEqual([]);
    const indice = indicizza([a]);
    const inLinea = new Set(lineeDi([a], (c) => indice.get(c)?.uci).flatMap((l) => l.posizioni.map((p) => p.cardId)));
    expect([...indice.keys()].filter((c) => !inLinea.has(c))).toEqual([]);
  }, 60_000);
});

describe('«La so già» e «Da dove parti» con alberi non filtrati', () => {
  it('«La so già» non chiede e non tocca la scheda con un’altra mossa', async () => {
    const storage = await importato();
    const prima = stato(await storage.cards.list());
    const s = await creaLaSoGia({ storage, alberi: [albero], timeZone: 'Europe/Rome', now: () => NOW });
    do {
      for (let d = s.domanda(); d; d = s.domanda()) {
        expect(d.cardId).not.toBe(`w:${cambiata.key}`);
        await s.rispondi(d.uci);
      }
    } while (s.prossima());
    const dopo = new Map((await storage.cards.list()).map((c) => [c.id, c]));
    expect(stato(prima.map(([k]) => dopo.get(k as string)!))).toEqual(prima);
    storage.close();
  }, 120_000);

  it('«Da dove parti» non tocca le schede che ci sono già', async () => {
    const storage = await importato();
    const prima = stato(await storage.cards.list());
    const p = creaProvaIniziale({ storage, alberi: [albero], timeZone: 'Europe/Rome', now: () => NOW, max: 100_000 });
    for (let d = p.domanda(); d; d = p.domanda()) await p.rispondi(d.uci);
    const dopo = new Map((await storage.cards.list()).map((c) => [c.id, c]));
    expect(dopo.size).toBeGreaterThan(prima.length);
    expect(stato(prima.map(([k]) => dopo.get(k as string)!))).toEqual(prima);
    storage.close();
  }, 120_000);
});
