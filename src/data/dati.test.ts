// Sui file veri di `public/data` si controllano solo proprietà sempre vere (i file si rigenerano: niente testi o numeri esatti).
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { bucketOf } from '../core/model/bucket';
import type { PositionBucketFile } from '../core/model/types';
import { creaDati } from './dati';
import type { Dati } from './dati';
import { cartellaDati, creaLettoreFile, DATI_DA_AGGIORNARE, DATI_NON_SCARICATI, DatiError } from './lettore';

const CARTELLA = resolve(__dirname, '../../public/data');
const risposta = (corpo: Uint8Array | string, status = 200): Response => new Response(corpo as BodyInit, { status });

/** `fetch` che legge da `public/data`; con `apri` restituisce i file già decompressi (come un server con Content-Encoding). */
function dalDisco(apri = false) {
  const chiamate: string[] = [];
  const prendi = (async (u: string) => {
    chiamate.push(u);
    try {
      const b = readFileSync(resolve(CARTELLA, u.replace('/d/', '')));
      return risposta(new Uint8Array(apri && u.endsWith('.gz') ? gunzipSync(b) : b));
    } catch {
      return risposta('', 404);
    }
  }) as typeof fetch;
  return { chiamate, o: { base: '/d/', fetch: prendi } };
}

/** `fetch` su file finti: un valore è il contenuto (oggetto → JSON compresso), un numero lo stato HTTP, un errore la rete giù. */
function finto(file: Record<string, unknown>) {
  const chiamate: string[] = [];
  const prendi = (async (u: string) => {
    const nome = u.replace('/d/', '');
    chiamate.push(nome);
    const v = file[nome];
    if (v instanceof Error) throw v;
    if (v === undefined) return risposta('', 404);
    if (typeof v === 'number') return risposta('', v);
    if (typeof v === 'string' || v instanceof Uint8Array) return risposta(v);
    return risposta(new Uint8Array(gzipSync(JSON.stringify(v))));
  }) as typeof fetch;
  return { chiamate, o: { base: '/d/', fetch: prendi } };
}

const KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const HH = bucketOf(KEY);
const POS = `pos/${HH}.json.gz`;
const manifest = (...paths: string[]) => ({ formatVersion: 1, dataVersion: 'x', params: {}, files: paths.map((path) => ({ path })) });
const secchio = { formatVersion: 1, bucket: HH, records: [{ key: KEY }] };

const errore = async (p: Promise<unknown>): Promise<DatiError> => {
  const e = await p.then(() => null, (x: unknown) => x);
  expect(e).toBeInstanceOf(DatiError);
  return e as DatiError;
};

describe('file veri di public/data', () => {
  it('aperture e manifest', async () => {
    const d = creaDati(dalDisco().o);
    expect((await d.manifest()).files.length).toBeGreaterThan(0);
    const aperture = await d.aperture();
    expect(aperture.length).toBeGreaterThan(0);
    expect(aperture.every((a) => a.name && a.key && a.uci.length > 0)).toBe(true);
  });

  it('ogni secchio pubblicato si legge e ogni sua posizione si ritrova per chiave', async () => {
    const { o } = dalDisco();
    const d = creaDati(o);
    const l = creaLettoreFile(o);
    const file = (await d.manifest()).files.map((f) => f.path).filter((p) => p.startsWith('pos/'));
    expect(file.length).toBeGreaterThan(0);
    for (const percorso of file) {
      for (const r of (await l.leggi<PositionBucketFile>(percorso, () => true)).records) {
        expect(`pos/${bucketOf(r.key)}.json.gz`).toBe(percorso);
        expect((await d.posizione(r.key))?.key).toBe(r.key);
      }
    }
  }, 60_000);

  it('repertori: indice, alberi, proposte e piani collegati', async () => {
    const d = creaDati(dalDisco().o);
    const indice = (await d.indiceRepertori())!;
    expect(indice.trees.length).toBeGreaterThan(0);
    for (const t of indice.trees) expect((await d.albero(t.id))?.id).toBe(t.id);
    for (const p of indice.proposals) expect(indice.trees.map((t) => t.id)).toContain(p.treeId);
    const primo = (await d.albero(indice.trees[0]!.id))!;
    expect((await d.posizione(primo.nodes[0]!.key))).not.toBeNull();
    for (const piano of await d.piani()) expect((await d.pianoDellaPosizione(piano.key))?.key).toBe(piano.key);
    expect(await d.albero('inesistente')).toBeNull();
    expect(await d.albero('index')).toBeNull();
    expect(await d.piano('inesistente')).toBeNull();
  });

  it('file già decompressi dal server: stesso risultato', async () => {
    const a = creaDati(dalDisco().o), b = creaDati(dalDisco(true).o);
    expect(await b.aperture()).toEqual(await a.aperture());
    expect(await b.indiceRepertori()).toEqual(await a.indiceRepertori());
  });
});

describe('analisi non disponibile (null), non errore', () => {
  it('secchio non pubblicato: null senza chiedere il file', async () => {
    const f = finto({ 'manifest.json': manifest() });
    const d = creaDati(f.o);
    expect(await d.posizione(KEY)).toBeNull();
    expect(await d.indiceRepertori()).toBeNull();
    expect(await d.piani()).toEqual([]);
    expect(f.chiamate).toEqual(['manifest.json']);
  });
  it('secchio presente ma senza quella posizione: null', async () => {
    const d = creaDati(finto({ 'manifest.json': manifest(POS), [POS]: { ...secchio, records: [] } }).o);
    expect(await d.posizione(KEY)).toBeNull();
  });
});

describe('errori', () => {
  it.each([
    ['404', 404],
    ['rete giù', new TypeError('Failed to fetch')],
  ])('%s: «Dati non ancora scaricati», e il nuovo tentativo riesce', async (_, guasto) => {
    const file: Record<string, unknown> = { 'manifest.json': guasto, [POS]: guasto };
    const d = creaDati(finto(file).o);
    expect((await errore(d.posizione(KEY))).testoUtente).toBe(DATI_NON_SCARICATI);
    file['manifest.json'] = manifest(POS);
    expect((await errore(d.posizione(KEY))).tipo).toBe('non-scaricato'); // il file elencato manca ancora: non è «senza analisi»
    file[POS] = secchio;
    expect((await d.posizione(KEY))?.key).toBe(KEY);
  });

  it.each([
    ['pagina HTML al posto del file', '<!doctype html>'],
    ['gzip troncato', new Uint8Array(gzipSync(JSON.stringify(secchio)).subarray(0, 20))],
    ['JSON non oggetto', '[1]'],
    ['senza formatVersion', { records: [] }],
    ['secchio sbagliato', { ...secchio, bucket: 'zz' }],
    ['records non è un elenco', { ...secchio, records: {} }],
    ['record nullo', { ...secchio, records: [null] }],
  ])('file rovinato (%s), poi nuovo tentativo', async (_, guasto) => {
    const file: Record<string, unknown> = { 'manifest.json': manifest(POS), [POS]: guasto };
    const d = creaDati(finto(file).o);
    expect((await errore(d.posizione(KEY))).tipo).toBe('rovinato');
    file[POS] = secchio;
    expect((await d.posizione(KEY))?.key).toBe(KEY);
  });

  const sano: Record<string, unknown> = {
    'manifest.json': manifest('rep/index.json.gz', 'rep/w-x.json.gz', 'piani.json.gz'),
    'openings.json.gz': { formatVersion: 1, openings: [{ id: 'a', key: KEY, family: 'f' }] },
    'rep/index.json.gz': { formatVersion: 1, trees: [], proposals: [] },
    'rep/w-x.json.gz': { formatVersion: 1, src: [], tree: { id: 'w-x', color: 'w', bands: [1], params: {}, nodes: [], metrics: {} } },
    'piani.json.gz': { formatVersion: 1, plans: [{ id: 'p', key: KEY }] },
  };
  it.each<[string, string, unknown, (d: Dati) => Promise<unknown>]>([
    ['manifest senza files', 'manifest.json', { formatVersion: 1, dataVersion: 'x' }, (d) => d.manifest()],
    ['aperture senza elenco', 'openings.json.gz', { formatVersion: 1 }, (d) => d.aperture()],
    ['indice senza proposte', 'rep/index.json.gz', { formatVersion: 1, trees: [] }, (d) => d.indiceRepertori()],
    ['albero di un altro repertorio', 'rep/w-x.json.gz', { formatVersion: 1, src: [], tree: { id: 'w-y', nodes: [] } }, (d) => d.albero('w-x')],
    ['piani senza id', 'piani.json.gz', { formatVersion: 1, plans: [{}] }, (d) => d.piani()],
  ])('forma rotta (%s), poi nuovo tentativo', async (_, nome, rotto, leggi) => {
    const file = { ...sano, [nome]: rotto };
    const d = creaDati(finto(file).o);
    expect((await errore(leggi(d))).tipo).toBe('rovinato');
    file[nome] = sano[nome];
    await expect(leggi(d)).resolves.toBeTruthy();
  });

  it('file elencato che dà 404: il manifest si rilegge e «Riprova» usa l’elenco nuovo', async () => {
    const file: Record<string, unknown> = { 'manifest.json': manifest(POS) };
    const f = finto(file);
    const d = creaDati(f.o);
    expect((await errore(d.posizione(KEY))).tipo).toBe('non-scaricato');
    file['manifest.json'] = manifest(); // nuova pubblicazione: il secchio non c'è più
    expect(await d.posizione(KEY)).toBeNull();
    expect(f.chiamate).toEqual(['manifest.json', POS, 'manifest.json']);
  });

  it('errore diverso da 404 su un file elencato: il manifest resta in cache', async () => {
    const f = finto({ 'manifest.json': manifest(POS), [POS]: 503 });
    const d = creaDati(f.o);
    await errore(d.posizione(KEY));
    await errore(d.posizione(KEY));
    expect(f.chiamate).toEqual(['manifest.json', POS, POS]);
  });

  it('versione del formato sconosciuta', async () => {
    const e = await errore(creaDati(finto({ 'openings.json.gz': { formatVersion: 99, openings: [] } }).o).aperture());
    expect([e.tipo, e.testoUtente]).toEqual(['versione', DATI_DA_AGGIORNARE]);
  });
});

describe('cache', () => {
  it('richieste contemporanee unite e risposte tenute in memoria', async () => {
    const f = finto({ 'manifest.json': manifest(POS), [POS]: secchio });
    const d = creaDati(f.o);
    const [a, b] = await Promise.all([d.posizione(KEY), d.posizione(KEY)]);
    expect(a).toBe(b);
    await d.posizione(KEY);
    expect(f.chiamate).toEqual(['manifest.json', POS]);
  });
  it('il percorso parte da BASE_URL', () => {
    expect(cartellaDati()).toBe(`${import.meta.env.BASE_URL}data/`);
  });
});
