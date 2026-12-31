// Una mossa cambiata nella versione 1 non deve far perdere i progressi (SPEC_UNICA 4.1). Il backup
// `backup-v1-mossa-cambiata.json` è costruito con le regole della versione 1 (commit abe7499) sul file `rep/2`: una mossa che
// la v1 lasciava cambiare, la scheda di quella posizione e quelle della linea, con le mosse dell'albero ricalcolato dalla v1.
import 'fake-indexeddb/auto';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import type { AlberoUnito, Card, FileAlberoUnito, PositionBucketFile, PositionRecord, RepertoireRecord } from '../core/model/types';
import { lineeDi } from '../core/srs';
import type { Dati } from '../data';
import { importBackup, openStorage } from '../storage';
import { indicizza, preparaPiano } from '../trainer';
import { carica } from './allenamento-dati';
import { allinea, daStudiare, leggiScelti } from './repertorio-dati';

const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;
const posizioni = new Map(readdirSync('public/data/pos').flatMap((f) => leggi<PositionBucketFile>(`pos/${f}`).records.map((r) => [r.key, r] as const)));
const aperture = leggi<{ openings: never[] }>('openings.json.gz').openings;
const testo = readFileSync(resolve(__dirname, '../storage/fixtures/backup-v1-mossa-cambiata.json'), 'utf8');
const v1 = (JSON.parse(testo) as { stores: { cards: Card[]; repertoires: (RepertoireRecord & { proposalId: string })[] } }).stores;
const albero = leggi<FileAlberoUnito>(`rep/${v1.repertoires[0]!.proposalId.replace(/^tree:[wb]\d-/, 'w-')}.json.gz`).tree;
const pubblicate = new Map(albero.nodes.flatMap((n) => (n.my ? [[n.key, n.my.uci] as const] : [])));
const cambiata = v1.repertoires[0]!.choices.find((c) => pubblicate.get(c.key) !== c.uci)!;

/** `senza`: dice per quali posizioni e fasce mancano le partite. */
function dati(senza: (key: string, fascia: number) => boolean = () => false): Dati {
  const copia = { ...albero };
  return {
    aperture: async () => aperture,
    posizione: async (k: string): Promise<PositionRecord | null> => {
      const r = posizioni.get(k);
      if (!r?.stats) return r ?? null;
      return { ...r, stats: Object.fromEntries(Object.entries(r.stats).filter(([f]) => !senza(k, Number(f)))) };
    },
    albero: async (id: string) => (id === albero.id ? copia : null),
  } as unknown as Dati;
}
const NOW = new Date('2026-12-29T10:00:00Z');
async function importato() {
  const storage = await openStorage({ factory: new IDBFactory(), now: () => NOW });
  await importBackup(storage, testo, { now: NOW });
  return storage;
}
const mosse = (schede: readonly Card[]) => new Map(schede.map((c) => [c.id, c.uci]));

describe('mossa cambiata nella versione 1', () => {
  // La seconda variante non dipende da quali fasce sono complete oggi: la 5 non ha le posizioni fuori dall'albero pubblicato.
  const note = new Set(albero.nodes.map((n) => n.key));
  it.each([['sui dati pubblicati', dati], ['con una fascia senza dati nei rami nuovi', () => dati((k, f) => f === 5 && !note.has(k))]] as const)(
    'si applica %s: ogni scheda resta studiata con la stessa mossa',
    async (_nome, crea) => {
      const storage = await importato();
      const d = crea();
      const scelti = await leggiScelti(storage, d);
      expect(scelti[0]!.motivo).toBeUndefined();
      const alberi = daStudiare(scelti);
      const indice = indicizza(alberi);
      expect(indice.get(`w:${cambiata.key}`)!.uci).toBe(cambiata.uci);
      expect(v1.cards.filter((c) => indice.get(c.id)?.uci !== c.uci).map((c) => c.id)).toEqual([]);
      await allinea(storage, scelti);
      expect((await storage.cards.list()).filter((c) => c.suspended)).toEqual([]);
      const oggi = await preparaPiano({ storage, alberi, now: NOW, timeZone: 'Europe/Rome' });
      expect(new Set(oggi.studiate)).toEqual(new Set(v1.cards.map((c) => c.id)));
    }, 60_000,
  );

  it('la fascia senza dati non crea una linea corta nella posizione cambiata', async () => {
    const storage = await importato();
    const [s] = await leggiScelti(storage, dati((k, f) => f === 5 && !note.has(k)));
    const a = s!.albero!;
    const i = a.nodes.findIndex((n) => n.key === cambiata.key && n.my?.uci === cambiata.uci);
    expect(a.nodes.some((n) => n.parent === i)).toBe(true);
    expect(a.nodes[i]!.fine).toBeUndefined();
    expect(lineeDi([a]).some((l) => l.foglia === i)).toBe(false);
  }, 60_000);

  it('se non si può applicare, quella posizione non si insegna e la scheda non si tocca', async () => {
    const storage = await importato();
    // Nessuna fascia ha le partite delle posizioni che nascono dal cambio.
    const d = dati((k) => !note.has(k));
    const scelti = await leggiScelti(storage, d);
    expect(scelti[0]!.motivo).toBe('mosse');
    const id = `w:${cambiata.key}`;
    const c = await carica({}, storage, d, { nuoveAlGiorno: 20, ripassiAlGiorno: 100, minuti: 30 });
    if (c.stato !== 'pronto') throw new Error(c.stato);
    expect(c.indice.has(id)).toBe(false);
    const coda = [...c.oggi.piano.news, ...c.oggi.piano.reviews, ...c.oggi.tappe.flatMap((t) => t.cardIds)];
    expect(coda).not.toContain(id);
    // Il resto si continua ad allenare: la linea si ferma un passo prima.
    expect(c.indice.size).toBeGreaterThan(0);
    await allinea(storage, scelti);
    expect(mosse(await storage.cards.list())).toEqual(mosse(v1.cards));
  }, 60_000);

  it('il «non si applica» si ricorda: la volta dopo non si rifà il calcolo', async () => {
    const storage = await importato();
    const conVersione = (d: Dati): Dati => ({ ...d, manifest: async () => ({ dataVersion: 'prova' }) }) as unknown as Dati;
    const [prima] = await leggiScelti(storage, conVersione(dati((k) => !note.has(k))));
    // Dati nuovi di zecca (nessun risultato in memoria) che non leggono posizioni: se il calcolo ripartisse il motivo sarebbe `dati`.
    const rotti = conVersione({ ...dati(() => false), posizione: async () => { throw new Error('non si deve leggere'); } } as Dati);
    const [dopo] = await leggiScelti(storage, rotti);
    expect([prima!.motivo, dopo!.motivo]).toEqual(['mosse', 'mosse']);
    expect(dopo!.albero!.nodes).toEqual(prima!.albero!.nodes);
  }, 60_000);

  it('non si insegna nemmeno da un altro albero dello stesso colore', () => {
    const altro: AlberoUnito = { ...albero, id: 'w-altro' };
    const record = { id: 'r', color: 'w' as const, choices: [cambiata], dataVersion: 'x', treeId: albero.id, createdAt: '', updatedAt: '', deleted: false };
    const fermo = { record, albero, consigliato: albero, motivo: 'mosse' as const };
    const sano = { record: { ...record, id: 's', choices: [], treeId: altro.id }, albero: altro };
    expect(indicizza(daStudiare([fermo, sano])).has(`w:${cambiata.key}`)).toBe(false);
    expect(indicizza(daStudiare([fermo, sano], [sano])).has(`w:${cambiata.key}`)).toBe(false);
  });
});
