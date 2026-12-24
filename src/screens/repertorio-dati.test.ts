import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import type { Opening, RepertoireTree } from '../core/model/types';
import type { Dati } from '../data';
import { applicaUci, positionKey } from '../core/chess';
import { FEN_INIZIALE } from './esplora-ricerca';
import { openStorage, type Storage } from '../storage';
import { alberiPerPosizione, alberoPerApertura, allinea, leggiScelti, nomeAlbero, scegli, togli } from './repertorio-dati';

// Alberi finti: contano solo colore, prima mossa del Bianco e nome.
const albero = (id: string, color: 'w' | 'b', key: string, firstMove?: string): RepertoireTree =>
  ({ id, color, level: 2, key, ...(firstMove ? { firstMove } : {}), params: {}, nodes: [], metrics: {} as RepertoireTree['metrics'] });
const [A, B, C, D, E] = [albero('a', 'w', 'Uno'), albero('b', 'w', 'Due'), albero('c', 'b', 'Tre', 'e2e4'), albero('d', 'b', 'Quattro', 'd2d4'), albero('e', 'b', 'Cinque', 'e2e4')];
const dati = {
  repertorio: async (livello: number) => (livello === 2 ? { formatVersion: 1, level: 2, trees: [A, B, C, D, E], proposals: [{ id: 'prop:a', treeId: 'a' }] } : null),
} as unknown as Dati;

describe('scelta del repertorio', () => {
  it('uno con il Bianco, uno con il Nero per prima mossa; togliere non cancella altro', async () => {
    const storage = await openStorage({ factory: new IDBFactory() });
    const fai = (a: RepertoireTree, proposalId?: string) => scegli(storage, dati, { albero: a, proposalId, dataVersion: 'x', aperture: [] });
    const ids = (s: Awaited<ReturnType<typeof leggiScelti>>) => s.map((x) => x.albero?.id).sort();
    expect(ids(await fai(A, 'prop:a'))).toEqual(['a']);
    expect(ids(await fai(B))).toEqual(['b']);
    await fai(C);
    expect(ids(await fai(D))).toEqual(['b', 'c', 'd']);
    const s = await fai(E);
    expect(ids(s)).toEqual(['b', 'd', 'e']);
    expect(ids(await togli(storage, dati, s.find((x) => x.albero?.id === 'b')!.record.id))).toEqual(['d', 'e']);
  });
});

describe('albero di un’apertura', () => {
  const apertura = (name: string, key = 'k') => ({ name, key }) as Opening;
  it('nome uguale, oppure linea della famiglia che l’albero contiene; altrimenti nessuno', () => {
    const con = { ...A, nodes: [{ key: 'k', ply: 0, reach: 1 }] } as RepertoireTree;
    expect(alberoPerApertura([con], apertura('Uno', 'altro'))?.id).toBe('a');
    expect(alberoPerApertura([con], apertura('Uno: variante'))?.id).toBe('a');
    expect(alberoPerApertura([con], apertura('Uno: variante', 'fuori'))).toBeUndefined();
    expect(alberoPerApertura([con], apertura('Unomas'))).toBeUndefined();
  });
});

describe('«Aggiungi al repertorio» in Posizione, sui dati pubblicati', () => {
  const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;
  const aperture = leggi<{ openings: Opening[] }>('openings.json.gz').openings;
  const italiana = aperture.find((a) => a.name === 'Italian Game')!;
  const vista = (...mosse: string[]) => ({
    key: positionKey(mosse.reduce((f, u) => applicaUci(f, u), FEN_INIZIALE)), turno: mosse.length % 2 === 0 ? 'w' as const : 'b' as const, iniziale: mosse.length === 0,
  });
  const italiane = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4'];

  it.each([1, 2, 3, 4, 5])('livello %i: solo repertori che contengono la posizione', (livello) => {
    const { trees } = leggi<{ trees: RepertoireTree[] }>(`rep/${livello}.json.gz`);
    for (const fuori of ['a7a5', 'h7h5', 'h7h6', 'g7g5']) {
      expect(alberiPerPosizione(trees, vista('e2e4', fuori), [italiana])).toEqual([]);
    }
    expect(alberiPerPosizione(trees, vista(), [italiana])).toEqual([]);
    const trovati = alberiPerPosizione(trees, vista(...italiane), [italiana]);
    // Muove il Nero: prima la sua risposta, poi il repertorio con il Bianco.
    expect(trovati.map((t) => t.color)).toEqual(['b', 'w'].filter((c) => trees.some((t) => t.color === c && t.nodes.some((n) => n.key === vista(...italiane).key))));
    for (const t of trovati) expect(t.nodes.some((n) => n.key === vista(...italiane).key)).toBe(true);
  });

  it('più repertori dello stesso colore e nessuno dell’apertura: non se ne sceglie uno a caso', () => {
    const { trees } = leggi<{ trees: RepertoireTree[] }>('rep/2.json.gz');
    const dopoE4 = alberiPerPosizione(trees, vista('e2e4'), [italiana]);
    expect(dopoE4.map((t) => t.key)).toEqual(['Italian Game']);
  });
});

// Alberi con posizioni: servono alle schede. Conta solo quali chiavi stanno nell'albero.
const [K1, K2, K3] = ['e2e4', 'd2d4', 'c2c4'].map((u) => positionKey(applicaUci(FEN_INIZIALE, u))) as [string, string, string];
const conNodi = (id: string, level: 2 | 3, key: string, posizioni: string[]): RepertoireTree => ({
  ...albero(id, 'w', key), level, nodes: posizioni.map((k) => ({ key: k, ply: 0, reach: 1, my: { uci: 'e2e4', rule: 'migliore' } })),
});
const [X, Y, X3] = [conNodi('x', 2, 'Uno', [K1, K2]), conNodi('y', 2, 'Due', [K1, K3]), conNodi('x3', 3, 'Uno', [K2])];
const perLivello = {
  repertorio: async (livello: number) => ({ formatVersion: 1, level: livello, trees: livello === 3 ? [X3] : [X, Y], proposals: [] }),
} as unknown as Dati;

async function conSchede(): Promise<Storage> {
  const storage = await openStorage({ factory: new IDBFactory() });
  for (const k of [K1, K2]) {
    await storage.cards.put({
      id: `w:${k}`, uci: 'e2e4', due: '2026-01-02T00:00:00.000Z', stability: 2, difficulty: 5, elapsed_days: 1,
      scheduled_days: 3, reps: 4, lapses: 1, state: 2, suspended: false,
    } as Parameters<Storage['cards']['put']>[0]);
    await storage.reviews.add({ cardId: `w:${k}`, ts: '2026-01-01T00:00:00.000Z', rating: 3, answerUci: 'e2e4', correct: true, hintUsed: false, ms: 1000 });
  }
  return storage;
}
/** I progressi: tutto della scheda tranne la sospensione e l'ora di modifica. */
const storia = async (s: Storage) => ({
  schede: (await s.cards.list()).map(({ suspended: _s, updatedAt: _u, ...c }) => c).sort((a, b) => a.id.localeCompare(b.id)),
  ripassi: await s.reviews.list(),
});
const sospese = async (s: Storage) => (await s.cards.list()).filter((c) => c.suspended).map((c) => c.id).sort();
const scelta = (s: Storage, a: RepertoireTree) => scegli(s, perLivello, { albero: a, dataVersion: 'x', aperture: [] });
const rotto = async () => { throw new Error('disco pieno'); };

describe('progressi e schede', () => {
  it('nuova scelta, cambio di livello e rimozione sospendono o riattivano, senza perdere schede e ripassi', async () => {
    const storage = await conSchede();
    const prima = await storia(storage);
    await scelta(storage, X);
    expect(await sospese(storage)).toEqual([]);
    await scelta(storage, Y);
    expect(await sospese(storage)).toEqual([`w:${K2}`]);
    expect(await storia(storage)).toEqual(prima);
    // «Usa le linee» di un altro livello: stessa casella, stesso record.
    const s = await scelta(storage, X3);
    expect(s.map((x) => [x.record.level, x.albero?.id])).toEqual([[3, 'x3']]);
    expect(await sospese(storage)).toEqual([`w:${K1}`]);
    expect(await storia(storage)).toEqual(prima);
    expect(await togli(storage, perLivello, s[0]!.record.id)).toEqual([]);
    expect(await storia(storage)).toEqual(prima);
  });

  it('allinea: un colore con un albero non più nei dati non si tocca', async () => {
    const storage = await conSchede();
    const [s] = await scelta(storage, Y);
    expect(await sospese(storage)).toEqual([`w:${K2}`]);
    await allinea(storage, [s!, { record: s!.record, albero: null }]);
    expect(await sospese(storage)).toEqual([`w:${K2}`]);
    await allinea(storage, [{ record: s!.record, albero: X }]);
    expect(await sospese(storage)).toEqual([]);
  });

  it('errore di lettura dei dati e dell’archivio: l’errore arriva alla schermata', async () => {
    const storage = await conSchede();
    await scelta(storage, X);
    const senzaDati = { repertorio: rotto } as unknown as Dati;
    await expect(leggiScelti(storage, senzaDati)).rejects.toThrow('disco pieno');
    await expect(leggiScelti({ ...storage, repertoires: { ...storage.repertoires, list: rotto } }, perLivello)).rejects.toThrow('disco pieno');
  });

  it('salvataggio fallito: rileggendo si trova ciò che è davvero salvato', async () => {
    const storage = await conSchede();
    await scelta(storage, X);
    const ids = async () => (await leggiScelti(storage, perLivello)).map((x) => x.albero?.id);
    await expect(scelta({ ...storage, repertoires: { ...storage.repertoires, put: rotto } }, Y)).rejects.toThrow();
    expect(await ids()).toEqual(['x']);
    // La scelta è salvata, l'allineamento delle schede no.
    await expect(scelta({ ...storage, cards: { ...storage.cards, list: rotto } }, Y)).rejects.toThrow();
    expect(await ids()).toEqual(['y']);
    await expect(togli({ ...storage, repertoires: { ...storage.repertoires, softDelete: rotto } }, perLivello, (await leggiScelti(storage, perLivello))[0]!.record.id)).rejects.toThrow();
    expect(await ids()).toEqual(['y']);
  });
});

describe('nome del repertorio', () => {
  it('l’etichetta dei dati vale per il riquadro come per pro e contro, con l’originale accanto', () => {
    expect(nomeAlbero({ ...albero('x', 'b', 'Chiave', 'e2e4'), label: 'Etichetta dei dati' }, [])).toEqual({ nome: 'Etichetta dei dati', originale: 'Chiave' });
  });
});
