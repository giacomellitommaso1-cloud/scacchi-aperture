import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { openDB } from 'idb';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createFsrsScheduler } from '../core/srs';
import type { Card } from '../core/model/types';
import { MIGRATIONS, StorageError, askPersist, openStorage, readPersistState, shouldAskPersist, toStorageError } from './index';
import type { Migration, OpenOptions, Storage, StorageManagerLike } from './index';

const KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const sched = createFsrsScheduler();
let factory: IDBFactory;
let clock = new Date('2026-12-18T10:00:00Z');
let n = 0;
const uuid = () => `00000000-0000-4000-8000-${String(++n).padStart(12, '0')}`;
const open = (o: OpenOptions = {}): Promise<Storage> => openStorage({ factory, now: () => clock, newId: uuid, ...o });
const newCard = (id = `w:${KEY}`): Card => sched.newCard(id, 'e2e4', clock);
const reviewOf = (cardId: string, extra: object = {}) => ({ cardId, ts: '2026-12-18T10:00:00Z', rating: 3 as const, answerUci: 'e2e4', correct: true, hintUsed: false, ms: 1500, ...extra });
const code = async (p: Promise<unknown>) => p.then(() => 'ok', (e: unknown) => (e instanceof StorageError ? e.code : `altro:${String(e)}`));

beforeEach(() => { factory = new IDBFactory(); (globalThis as { indexedDB: IDBFactory }).indexedDB = factory; clock = new Date('2026-12-18T10:00:00Z'); n = 0; });

describe('apertura e schema v2', () => {
  it('crea tutti gli archivi e i dati del dispositivo', async () => {
    const s = await open();
    expect(s.schemaVersion).toBe(2);
    const m = await s.meta.get();
    expect(m).toMatchObject({ id: 'device', schemaVersion: 2, sessions: 0 });
    s.close();
    const raw = await openDB('scacchi-aperture', undefined, { });
    expect([...raw.objectStoreNames].sort()).toEqual(['analyses', 'answers', 'cards', 'courseProgress', 'games', 'meta', 'mistakes', 'profile', 'puzzleAttempts', 'repertoires', 'reviews', 'runs', 'treeCache']);
    raw.close();
  });
  it('il deviceId resta lo stesso alla riapertura', async () => {
    const a = await open(); const id = a.deviceId; a.close();
    const b = await open();
    expect(b.deviceId).toBe(id);
  });
  it('contatore sessioni', async () => {
    const s = await open();
    await s.meta.incrementSessions(); const m = await s.meta.incrementSessions();
    expect(m.sessions).toBe(2);
  });
  it('incrementSessions in parallelo da due connessioni non perde incrementi', async () => {
    const a = await open(); const b = await open();
    await Promise.all([a.meta.incrementSessions(), b.meta.incrementSessions(), a.meta.incrementSessions(), b.meta.incrementSessions()]);
    expect((await a.meta.get()).sessions).toBe(4);
  });
  it('un altro database con versione vecchia aperta: bloccata, senza attese infinite', async () => {
    const v1 = await openDB('scacchi-aperture', 1, { upgrade(d) { d.createObjectStore('x'); } }); // nessun gestore di versionchange
    const m2: Migration = (d) => { d.createObjectStore('extra'); };
    const err = await openStorage({ factory, now: () => clock, newId: uuid, migrations: [...MIGRATIONS, m2] }).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(StorageError);
    expect((err as StorageError).code).toBe('bloccata');
    expect((err as StorageError).message).toContain('Chiudi le altre schede');
    v1.close();
  });
  it('dopo versionchange la connessione è chiusa: errore chiaro, non "navigazione privata"', async () => {
    const a = await open();
    const m2: Migration = (d) => { d.createObjectStore('extra'); };
    const b = await open({ migrations: [...MIGRATIONS, m2] }); // `a` riceve versionchange e si chiude
    const e = await a.meta.get().catch((x: unknown) => x);
    expect(e).toBeInstanceOf(StorageError);
    expect((e as StorageError).code).not.toBe('non-disponibile');
    expect((e as StorageError).message).toContain('Riapri l\'app');
    expect(toStorageError(new DOMException('x', 'InvalidStateError')).code).toBe('errore');
    expect((e as StorageError).code).toBe('chiusa');
    b.close();
  });
});

describe('migrazioni', () => {
  const v3: Migration = (db, tx) => {
    db.createObjectStore('extra', { keyPath: 'id' });
    void tx.objectStore('cards'); // le migrazioni vedono gli archivi esistenti
  };
  it('da v2 a v3 senza perdere dati e con schemaVersion aggiornato', async () => {
    const a = await open();
    await a.cards.put(newCard());
    await a.reviews.add(reviewOf(`w:${KEY}`));
    a.close();
    const b = await open({ migrations: [...MIGRATIONS, v3] });
    expect(b.schemaVersion).toBe(3);
    expect((await b.cards.list()).length).toBe(1);
    expect(await b.reviews.count()).toBe(1);
    expect((await b.meta.get()).schemaVersion).toBe(3);
    b.close();
    const raw = await openDB('scacchi-aperture');
    expect(raw.objectStoreNames.contains('extra')).toBe(true);
    raw.close();
  });
  it('una migrazione che fallisce lascia il database alla versione precedente', async () => {
    const a = await open(); await a.cards.put(newCard()); a.close();
    const bad: Migration = () => { throw new Error('rotta'); };
    expect(await code(open({ migrations: [...MIGRATIONS, bad] }))).toBe('errore');
    const again = await open();
    expect(again.schemaVersion).toBe(2);
    expect((await again.cards.list()).length).toBe(1);
  });
  it('database più nuovo dell\'app: versione-futura, dati intatti', async () => {
    const a = await open({ migrations: [...MIGRATIONS, v3] }); await a.cards.put(newCard()); a.close();
    expect(await code(open())).toBe('versione-futura');
    const b = await open({ migrations: [...MIGRATIONS, v3] });
    expect((await b.cards.list()).length).toBe(1);
  });
});

describe('campi di ogni record e cancellazione logica', () => {
  it('createdAt fisso, updatedAt aggiornato, deleted falso', async () => {
    const s = await open();
    const c1 = await s.cards.put(newCard());
    expect(c1).toMatchObject({ createdAt: '2026-12-18T10:00:00.000Z', updatedAt: '2026-12-18T10:00:00.000Z', deleted: false });
    clock = new Date('2026-12-19T09:30:00.123Z');
    const c2 = await s.cards.put({ ...c1, uci: 'd2d4' });
    expect(c2.createdAt).toBe('2026-12-18T10:00:00.000Z');
    expect(c2.updatedAt).toBe('2026-12-19T09:30:00.123Z');
    expect((await s.cards.get(c1.id))?.uci).toBe('d2d4');
  });
  it('softDelete: il record resta, sparisce dall\'elenco e updatedAt cambia', async () => {
    const s = await open();
    const c = await s.cards.put(newCard());
    clock = new Date('2026-12-20T00:00:00Z');
    expect(await s.cards.softDelete(c.id)).toBe(true);
    expect(await s.cards.list()).toEqual([]);
    const all = await s.cards.list({ includeDeleted: true });
    expect(all).toHaveLength(1);
    expect(all[0]).toMatchObject({ deleted: true, updatedAt: '2026-12-20T00:00:00.000Z', createdAt: '2026-12-18T10:00:00.000Z' });
    expect(await s.cards.softDelete('w:inesistente')).toBe(false);
  });
  it('un record cancellato si può ripristinare con put', async () => {
    const s = await open();
    const c = await s.cards.put(newCard());
    await s.cards.softDelete(c.id);
    const back = await s.cards.put({ ...c, deleted: false });
    expect(back.deleted).toBe(false);
    expect(await s.cards.list()).toHaveLength(1);
  });
  it('profilo, repertori, tentativi e corso hanno gli stessi campi', async () => {
    const s = await open();
    expect(await s.profile.get()).toBeUndefined();
    const p = await s.profile.put({ color: 'b', notation: 'simboli' });
    expect(p).toMatchObject({ id: 'profile', color: 'b', deleted: false });
    const r = await s.repertoires.put({ id: uuid(), color: 'w', choices: [{ key: KEY, uci: 'e2e4' }], dataVersion: 'v1' });
    const a = await s.puzzleAttempts.put({ id: uuid(), puzzleId: 'p1', ts: '2026-12-18T10:00:00Z', solved: true, firstTry: true, ms: 900 });
    const l = await s.courseProgress.put({ lessonId: 'basi-1', state: 'in-corso' });
    for (const x of [r, a, l]) expect(x).toMatchObject({ createdAt: '2026-12-18T10:00:00.000Z', deleted: false });
    expect(await s.courseProgress.softDelete('basi-1')).toBe(true);
    expect(await s.courseProgress.list()).toEqual([]);
  });
  it('treeCache è ricalcolabile e si può cancellare davvero', async () => {
    const s = await open();
    await s.treeCache.put({ repertoireId: 'r1', nodes: 3 });
    expect(await s.treeCache.get('r1')).toEqual({ repertoireId: 'r1', nodes: 3 });
    await s.treeCache.delete('r1');
    expect(await s.treeCache.get('r1')).toBeUndefined();
  });
});

describe('registro dei ripassi: solo aggiunte', () => {
  it('add assegna id e deviceId, e l\'elenco è in ordine di tempo', async () => {
    const s = await open();
    const b = await s.reviews.add(reviewOf(`w:${KEY}`, { ts: '2026-12-18T11:00:00Z' }));
    const a = await s.reviews.add(reviewOf(`w:${KEY}`, { ts: '2026-12-18T10:00:00Z' }));
    expect(a.deviceId).toBe(s.deviceId);
    expect((await s.reviews.list()).map((r) => r.id)).toEqual([a.id, b.id]);
    expect(await s.reviews.list({ since: '2026-12-18T10:30:00Z' })).toHaveLength(1);
    expect(await s.reviews.list({ cardId: 'b:' + KEY })).toEqual([]);
  });
  it('lo stesso id non sovrascrive: errore "esistente" e il primo resta', async () => {
    const s = await open();
    const id = uuid();
    await s.reviews.add({ ...reviewOf(`w:${KEY}`), id });
    expect(await code(s.reviews.add({ ...reviewOf(`w:${KEY}`, { ms: 1 }), id }))).toBe('esistente');
    const all = await s.reviews.list();
    expect(all).toHaveLength(1);
    expect(all[0]!.ms).toBe(1500);
  });
  it('l\'API non offre modifica né cancellazione', async () => {
    const s = await open();
    expect(Object.keys(s.reviews).sort()).toEqual(['add', 'count', 'list']);
  });
  it('recordReview: scheda e ripasso insieme', async () => {
    const s = await open();
    const r = await s.recordReview(newCard(), reviewOf(`w:${KEY}`));
    expect(r.card.updatedAt).toBe('2026-12-18T10:00:00.000Z');
    expect(await s.reviews.count()).toBe(1);
  });
  it('recordReview: se il ripasso non si salva, anche la scheda resta com\'era', async () => {
    const s = await open();
    const c = await s.cards.put(newCard());
    const id = uuid();
    await s.reviews.add({ ...reviewOf(c.id), id });
    expect(await code(s.recordReview({ ...c, uci: 'd2d4' }, { ...reviewOf(c.id), id }))).toBe('esistente');
    expect((await s.cards.get(c.id))?.uci).toBe('e2e4');
  });
});

describe('validazione prima di scrivere', () => {
  it('dati non validi: errore tipizzato con i motivi e nessuna scrittura', async () => {
    const s = await open();
    const bad = { ...newCard(), due: 'ieri' };
    const e = await s.cards.put(bad).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(StorageError);
    expect((e as StorageError).code).toBe('dati-non-validi');
    expect((e as StorageError).details.join()).toMatch(/due/);
    expect(await s.cards.list({ includeDeleted: true })).toEqual([]);
    expect(await code(s.reviews.add(reviewOf('x', { rating: 9 })))).toBe('dati-non-validi');
    expect(await s.reviews.count()).toBe(0);
    expect(await code(s.profile.put({ color: 'x' as never }))).toBe('dati-non-validi');
    expect(await code(s.meta.update({ sessions: -1 }))).toBe('dati-non-validi');
    expect((await s.meta.get()).sessions).toBe(0);
  });
});

describe('archiviazione piena o non disponibile', () => {
  it('IndexedDB assente', async () => {
    vi.stubGlobal('indexedDB', undefined);
    try { expect(await code(openStorage({ now: () => clock }))).toBe('non-disponibile'); } finally { vi.unstubAllGlobals(); }
  });
  it('open() che fallisce (navigazione privata): non-disponibile', async () => {
    const f = { open: () => { throw new DOMException('denied', 'SecurityError'); } } as unknown as IDBFactory;
    expect(await code(openStorage({ factory: f }))).toBe('non-disponibile');
    const g = { open: () => { throw new DOMException('no', 'InvalidStateError'); } } as unknown as IDBFactory;
    expect(await code(openStorage({ factory: g }))).toBe('non-disponibile');
  });
  it('QuotaExceededError durante la scrittura: piena, e nulla resta a metà', async () => {
    const s = await open();
    const c = await s.cards.put(newCard());
    const spy = vi.spyOn(IDBObjectStore.prototype, 'add').mockImplementation(() => { throw new DOMException('quota', 'QuotaExceededError'); });
    try {
      const e = await s.recordReview({ ...c, uci: 'd2d4' }, reviewOf(c.id), { sostituisci: true }).catch((x: unknown) => x);
      expect(e).toBeInstanceOf(StorageError);
      expect((e as StorageError).code).toBe('piena');
      expect((e as StorageError).message).toMatch(/spazio/);
    } finally { spy.mockRestore(); }
    expect((await s.cards.get(c.id))?.uci).toBe('e2e4');
    expect(await s.reviews.count()).toBe(0);
  });
  it('una scheda con un’altra mossa si sostituisce solo se lo si dice', async () => {
    const s = await open();
    const c = await s.cards.put(newCard());
    expect(await code(s.recordReview({ ...c, uci: 'd2d4' }, reviewOf(c.id)))).toBe('esistente');
    expect((await s.cards.get(c.id))?.uci).toBe('e2e4');
    expect(await s.reviews.count()).toBe(0);
    await s.recordReview({ ...c, uci: 'd2d4' }, reviewOf(c.id), { sostituisci: true });
    expect((await s.cards.get(c.id))?.uci).toBe('d2d4');
    // La stessa mossa e una scheda cancellata non chiedono nulla.
    await s.recordReview({ ...c, uci: 'd2d4' }, reviewOf(c.id));
    await s.cards.softDelete(c.id);
    await s.recordReview({ ...c, uci: 'g1f3' }, reviewOf(c.id));
    expect((await s.cards.get(c.id))?.uci).toBe('g1f3');
  });
  it('QuotaExceededError in put', async () => {
    const s = await open();
    const spy = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(() => { throw new DOMException('quota', 'QuotaExceededError'); });
    try { expect(await code(s.cards.put(newCard()))).toBe('piena'); } finally { spy.mockRestore(); }
  });
  it('traduzione degli errori', () => {
    expect(toStorageError(new DOMException('x', 'QuotaExceededError')).code).toBe('piena');
    expect(toStorageError(new DOMException('x', 'VersionError')).code).toBe('versione-futura');
    expect(toStorageError(new DOMException('x', 'ConstraintError')).code).toBe('esistente');
    expect(toStorageError(new Error('The quota has been exceeded')).code).toBe('piena');
    expect(toStorageError('boh').code).toBe('errore');
    const own = new StorageError('bloccata');
    expect(toStorageError(own)).toBe(own);
  });
});

describe('persist()', () => {
  const mgr = (o: Partial<{ persisted: boolean; grant: boolean }> = {}) => {
    const m: StorageManagerLike = { persisted: vi.fn(async () => o.persisted ?? false), persist: vi.fn(async () => o.grant ?? true) };
    return m;
  };
  it('concessa: salva lo stato in meta', async () => {
    const m = mgr({ grant: true });
    const s = await open({ storageManager: m });
    expect(await s.requestPersist()).toEqual({ supported: true, granted: true });
    expect((await s.meta.get()).persist).toBe(true);
  });
  it('rifiutata: stato falso salvato', async () => {
    const s = await open({ storageManager: mgr({ grant: false }) });
    expect((await s.requestPersist()).granted).toBe(false);
    expect((await s.meta.get()).persist).toBe(false);
  });
  it('già concessa: non richiama persist()', async () => {
    const m = mgr({ persisted: true });
    const s = await open({ storageManager: m });
    expect((await s.requestPersist()).granted).toBe(true);
    expect(m.persist).not.toHaveBeenCalled();
  });
  it('non supportata: nessun valore inventato in meta', async () => {
    const s = await open({ storageManager: {} });
    expect(await s.requestPersist()).toEqual({ supported: false, granted: false });
    expect((await s.meta.get()).persist).toBeUndefined();
    expect(await readPersistState(undefined)).toEqual({ supported: false, granted: false });
  });
  it('refreshPersist rilegge lo stato reale', async () => {
    const m = mgr({ persisted: true });
    const s = await open({ storageManager: m });
    await s.refreshPersist();
    expect((await s.meta.get()).persist).toBe(true);
  });
  it('eccezione del browser: nessun crash', async () => {
    const m: StorageManagerLike = { persist: async () => { throw new Error('no'); } };
    expect(await askPersist(m)).toEqual({ supported: true, granted: false });
  });
  it('quando chiedere: installazione o terza sessione', () => {
    expect(shouldAskPersist({ installed: false, sessions: 2 }, 3)).toBe(false);
    expect(shouldAskPersist({ installed: false, sessions: 3 }, 3)).toBe(true);
    expect(shouldAskPersist({ installed: true, sessions: 0 }, 3)).toBe(true);
    expect(shouldAskPersist({ installed: true, sessions: 5, granted: true }, 3)).toBe(false);
  });
});
