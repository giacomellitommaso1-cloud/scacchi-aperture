// SPEC_UNICA 4.1 sui backup veri della versione 1 (i cinque livelli) e sugli alberi pubblicati: dopo l'importazione ogni
// scheda è ancora una posizione studiata, con la stessa mossa, nel repertorio che l'app apre davvero.
import 'fake-indexeddb/auto';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import type { Card, FileAlberoUnito, PositionBucketFile } from '../core/model/types';
import type { Dati } from '../data';
import { importBackup, openStorage } from '../storage';
import { indicizza, preparaPiano } from '../trainer';
import { allinea, leggiScelti } from './repertorio-dati';

const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;
const posizioni = new Map(readdirSync('public/data/pos').flatMap((f) => leggi<PositionBucketFile>(`pos/${f}`).records.map((r) => [r.key, r] as const)));
const presenti = new Set(readdirSync('public/data/rep'));
const dati = {
  aperture: async () => leggi<{ openings: never[] }>('openings.json.gz').openings,
  posizione: async (k: string) => posizioni.get(k) ?? null,
  albero: async (id: string) => (presenti.has(`${id}.json.gz`) ? leggi<FileAlberoUnito>(`rep/${id}.json.gz`).tree : null),
} as unknown as Dati;

const NOW = new Date('2026-12-29T10:00:00Z');

describe.each([1, 2, 3, 4, 5])('backup vero del livello %i sugli alberi pubblicati', (l) => {
  it('tutte le schede restano studiate, attive e con la stessa mossa; nessuna riparte da nuova', async () => {
    const testo = readFileSync(resolve(__dirname, `../storage/fixtures/backup-v1-livello-${l}.json`), 'utf8');
    const prima = (JSON.parse(testo) as { stores: { cards: Card[] } }).stores.cards.filter((c) => !c.deleted);
    const storage = await openStorage({ factory: new IDBFactory(), now: () => NOW });
    await importBackup(storage, testo, { now: NOW });

    const scelti = await leggiScelti(storage, dati);
    expect(scelti.length).toBeGreaterThan(0);
    expect(scelti.filter((s) => !s.albero || s.motivo)).toEqual([]);
    const alberi = scelti.map((s) => s.albero!);
    const indice = indicizza(alberi);
    expect(prima.filter((c) => indice.get(c.id)?.uci !== c.uci).map((c) => c.id)).toEqual([]);

    await allinea(storage, scelti);
    const dopo = await storage.cards.list();
    expect(dopo.filter((c) => c.suspended)).toEqual([]);
    expect(dopo).toHaveLength(prima.length);
    const oggi = await preparaPiano({ storage, alberi, now: NOW, timeZone: 'Europe/Rome' });
    expect(new Set(oggi.studiate)).toEqual(new Set(prima.map((c) => c.id)));
    expect(oggi.piano.news.filter((id) => prima.some((c) => c.id === id))).toEqual([]);
    storage.close();
  });
});
