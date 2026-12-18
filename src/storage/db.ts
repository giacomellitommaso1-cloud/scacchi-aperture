// Archiviazione locale su IndexedDB (SPEC 3.13, schema v1). Nessuna dipendenza dal DOM oltre a `indexedDB`,
// che si può passare dall'esterno (nei test: fake-indexeddb). Ogni scrittura è validata prima di toccare il database.
import { wrap } from 'idb';
import type { IDBPDatabase } from 'idb';
import { validateCard, validateCourseProgress, validateMeta, validateProfile, validatePuzzleAttempt, validateRepertoireRecord, validateReview } from '../core/model';
import type { Errors } from '../core/model';
import type { Card, CourseProgress, Meta, Profile, PuzzleAttempt, RepertoireRecord, Review, UserBase } from '../core/model/types';
import { StorageError, invalidData, toStorageError } from './errors';
import { DB_NAME, MIGRATIONS } from './migrations';
import type { Migration, UpgradeTx } from './migrations';
import { askPersist, defaultStorageManager, readPersistState } from './persist';
import type { PersistState, StorageManagerLike } from './persist';

export interface OpenOptions {
  /** Predefinito: `indexedDB` globale. */
  factory?: IDBFactory;
  name?: string;
  /** Predefinito: le migrazioni dell'app. La versione del database è il loro numero. */
  migrations?: readonly Migration[];
  now?: () => Date;
  newId?: () => string;
  storageManager?: StorageManagerLike;
}

/** Archivio di record con `createdAt`/`updatedAt`/`deleted`: la cancellazione è sempre logica. */
export interface UserStore<T extends UserBase> {
  get(id: string): Promise<T | undefined>;
  /** Senza i cancellati, salvo `includeDeleted`. */
  list(opts?: { includeDeleted?: boolean }): Promise<T[]>;
  /** Crea o aggiorna: `createdAt` resta quello originale, `updatedAt` è l'ora attuale, `deleted` torna falso se non indicato. */
  put(record: Omit<T, 'createdAt' | 'updatedAt' | 'deleted'> & Partial<UserBase>): Promise<T>;
  /** Cancellazione logica (`deleted: true`, `updatedAt` aggiornato). Ritorna falso se il record non esiste. */
  softDelete(id: string): Promise<boolean>;
}

export interface ReviewFilter { cardId?: string; since?: string }
export interface TreeCacheRecord { repertoireId: string; [k: string]: unknown }

export interface Storage {
  readonly deviceId: string;
  readonly schemaVersion: number;
  profile: { get(): Promise<Profile | undefined>; put(p: Omit<Profile, 'id' | keyof UserBase> & Partial<UserBase>): Promise<Profile> };
  repertoires: UserStore<RepertoireRecord>;
  cards: UserStore<Card>;
  puzzleAttempts: UserStore<PuzzleAttempt>;
  courseProgress: UserStore<CourseProgress>;
  /** Registro dei ripassi: solo aggiunte. Nessun modo di modificare o cancellare. */
  reviews: {
    add(r: Omit<Review, 'id' | 'deviceId'> & Partial<Pick<Review, 'id'>>): Promise<Review>;
    list(f?: ReviewFilter): Promise<Review[]>;
    count(): Promise<number>;
  };
  /** Scheda aggiornata e ripasso registrato nella stessa transazione: o entrambi o nessuno. */
  recordReview(card: Omit<Card, 'createdAt' | 'updatedAt' | 'deleted'> & Partial<UserBase>, review: Omit<Review, 'id' | 'deviceId'> & Partial<Pick<Review, 'id'>>): Promise<{ card: Card; review: Review }>;
  /** Dati del dispositivo (non vanno nel backup). */
  meta: { get(): Promise<Meta>; update(patch: Partial<Omit<Meta, 'id' | 'deviceId' | 'schemaVersion'>>): Promise<Meta>; incrementSessions(): Promise<Meta> };
  /** Albero calcolato: ricalcolabile, senza campi di cancellazione logica. */
  treeCache: { get(repertoireId: string): Promise<TreeCacheRecord | undefined>; put(r: TreeCacheRecord): Promise<void>; delete(repertoireId: string): Promise<void> };
  /** Chiede `navigator.storage.persist()` e salva l'esito in `meta.persist`. */
  requestPersist(): Promise<PersistState>;
  /** Stato reale chiesto al browser, salvato in `meta.persist`. */
  refreshPersist(): Promise<PersistState>;
  close(): void;
}

const META_ID = 'device';
const iso = (d: Date) => d.toISOString();

/** Esegue `fn` traducendo ogni errore di IndexedDB in StorageError. */
const closedError = () => new StorageError('errore', { message: 'Riapri l\'app: è stata aggiornata in un\'altra scheda.' });

export async function openStorage(o: OpenOptions = {}): Promise<Storage> {
  const factory = o.factory ?? (typeof indexedDB !== 'undefined' ? indexedDB : undefined);
  if (!factory) throw new StorageError('non-disponibile');
  const migrations = o.migrations ?? MIGRATIONS;
  const now = o.now ?? (() => new Date());
  const newId = o.newId ?? (() => crypto.randomUUID());
  const sm = o.storageManager ?? defaultStorageManager();

  let db: IDBPDatabase<unknown>;
  let closed = false; // vero dopo `versionchange`: la connessione è stata chiusa per lasciare passare un aggiornamento
  /** Esegue `fn` traducendo ogni errore di IndexedDB in StorageError. */
  async function guard<T>(fn: () => Promise<T>): Promise<T> {
    if (closed) throw closedError();
    try { return await fn(); } catch (e) { throw closed ? closedError() : toStorageError(e); }
  }
  try {
    // Come `openDB` di idb, ma con la fabbrica indicata (nei test non è quella globale).
    const req = factory.open(o.name ?? DB_NAME, migrations.length);
    req.addEventListener('upgradeneeded', (ev) => {
      const tx = wrap(req.transaction!) as unknown as UpgradeTx;
      tx.done.catch(() => undefined); // l'errore arriva da `wrap(req)` sotto
      try {
        for (let v = ev.oldVersion; v < migrations.length; v++) migrations[v]!(wrap(req.result) as IDBPDatabase<unknown>, tx);
      } catch (e) {
        req.transaction!.abort(); // IndexedDB annulla tutto: il database resta alla versione precedente
        failure = e;
      }
    });
    let failure: unknown;
    const opened = wrap(req).catch((e: unknown) => { throw failure ?? e; }) as unknown as Promise<IDBPDatabase<unknown>>;
    // Un'altra scheda con una versione vecchia tiene aperto il database: `open` non finirebbe mai.
    const blocked = new Promise<never>((_, reject) => {
      req.addEventListener('blocked', () => reject(new StorageError('bloccata')));
    });
    try {
      db = await Promise.race([opened, blocked]);
    } catch (e) {
      // Se in seguito la richiesta riesce, non lasciare una connessione aperta che nessuno usa.
      opened.then((d) => d.close(), () => undefined);
      throw e;
    }
    db.addEventListener('versionchange', () => { closed = true; db.close(); });
  } catch (e) {
    // Navigazione privata e simili: open() fallisce con InvalidStateError/SecurityError.
    throw toStorageError(e, { opening: true });
  }
  const check = (what: string, errs: Errors) => { if (errs.length) throw invalidData(what, errs); };

  function userStore<T extends UserBase>(name: string, validate: (v: unknown) => Errors, idOf: (r: T) => string): UserStore<T> {
    return {
      get: (id) => guard(async () => (await db.get(name, id)) as T | undefined),
      list: (opts) => guard(async () => ((await db.getAll(name)) as T[]).filter((r) => opts?.includeDeleted || !r.deleted)),
      put: (rec) => guard(async () => {
        const t = iso(now());
        const tx = db.transaction(name, 'readwrite');
        const probe = rec as unknown as T;
        const old = (await tx.store.get(idOf(probe))) as T | undefined;
        const full = { ...rec, createdAt: old?.createdAt ?? rec.createdAt ?? t, updatedAt: t, deleted: rec.deleted ?? false } as T;
        const errs = validate(full);
        if (errs.length) { tx.abort(); await tx.done.catch(() => undefined); throw invalidData(name, errs); }
        tx.done.catch(() => undefined); // se `put` rifiuta, anche `done` rifiuta: l'errore arriva da `put`
        await tx.store.put(full);
        await tx.done;
        return full;
      }),
      softDelete: (id) => guard(async () => {
        const tx = db.transaction(name, 'readwrite');
        tx.done.catch(() => undefined);
        const old = (await tx.store.get(id)) as T | undefined;
        if (!old) { await tx.done; return false; }
        await tx.store.put({ ...old, deleted: true, updatedAt: iso(now()) });
        await tx.done;
        return true;
      }),
    };
  }

  const finishReview = (r: Omit<Review, 'id' | 'deviceId'> & Partial<Pick<Review, 'id'>>, deviceId: string): Review => {
    const full: Review = { ...r, id: r.id ?? newId(), deviceId };
    check('reviews', validateReview(full));
    return full;
  };

  async function readMeta(): Promise<Meta> {
    const m = (await db.get('meta', META_ID)) as Meta | undefined;
    if (m) return m;
    const fresh: Meta = { id: META_ID, deviceId: newId(), schemaVersion: migrations.length, sessions: 0 };
    check('meta', validateMeta(fresh));
    // `add` e non `put`: se un'altra scheda l'ha creato nel frattempo, si rilegge invece di sovrascrivere.
    try { await db.add('meta', fresh); } catch (e) { const again = (await db.get('meta', META_ID)) as Meta | undefined; if (again) return again; throw e; }
    return fresh;
  }
  /** Legge, calcola e scrive nella stessa transazione: due schede non si perdono gli aggiornamenti. */
  async function writeMeta(patch: Partial<Meta> | ((cur: Meta) => Partial<Meta>)): Promise<Meta> {
    const tx = db.transaction('meta', 'readwrite');
    tx.done.catch(() => undefined);
    const cur = (await tx.store.get(META_ID)) as Meta | undefined;
    if (!cur) { tx.abort(); await tx.done.catch(() => undefined); throw new StorageError('errore', { message: 'Dati del dispositivo mancanti.' }); }
    const next: Meta = { ...cur, ...(typeof patch === 'function' ? patch(cur) : patch), id: META_ID, deviceId: cur.deviceId, schemaVersion: Math.max(cur.schemaVersion, migrations.length) };
    const errs = validateMeta(next);
    if (errs.length) { tx.abort(); await tx.done.catch(() => undefined); throw invalidData('meta', errs); }
    await tx.store.put(next);
    await tx.done;
    return next;
  }

  const meta0 = await guard(readMeta);
  const deviceId = meta0.deviceId;
  if (meta0.schemaVersion < migrations.length) await guard(() => writeMeta({}));

  const saveMetaPersist = async (s: PersistState) => { if (s.supported) await writeMeta({ persist: s.granted }); return s; };

  return {
    deviceId,
    schemaVersion: migrations.length,
    profile: {
      get: () => guard(async () => (await db.get('profile', 'profile')) as Profile | undefined),
      put: (p) => guard(async () => {
        const t = iso(now());
        const tx = db.transaction('profile', 'readwrite');
        const old = (await tx.store.get('profile')) as Profile | undefined;
        const full = { ...p, id: 'profile', createdAt: old?.createdAt ?? p.createdAt ?? t, updatedAt: t, deleted: p.deleted ?? false } as Profile;
        const errs = validateProfile(full);
        if (errs.length) { tx.abort(); await tx.done.catch(() => undefined); throw invalidData('profile', errs); }
        tx.done.catch(() => undefined);
        await tx.store.put(full);
        await tx.done;
        return full;
      }),
    },
    repertoires: userStore<RepertoireRecord>('repertoires', validateRepertoireRecord, (r) => r.id),
    cards: userStore<Card>('cards', validateCard, (r) => r.id),
    puzzleAttempts: userStore<PuzzleAttempt>('puzzleAttempts', validatePuzzleAttempt, (r) => r.id),
    courseProgress: userStore<CourseProgress>('courseProgress', validateCourseProgress, (r) => r.lessonId),
    reviews: {
      add: (r) => guard(async () => {
        const full = finishReview(r, deviceId);
        await db.add('reviews', full); // add: un id già presente dà ConstraintError, mai una sovrascrittura
        return full;
      }),
      list: (f) => guard(async () => {
        const all = (f?.cardId ? await db.getAllFromIndex('reviews', 'cardId', f.cardId) : await db.getAllFromIndex('reviews', 'ts')) as Review[];
        const out = f?.since ? all.filter((r) => r.ts >= f.since!) : all;
        return out.sort((a, b) => (a.ts < b.ts ? -1 : a.ts > b.ts ? 1 : 0));
      }),
      count: () => guard(() => db.count('reviews')),
    },
    recordReview: (card, review) => guard(async () => {
      const t = iso(now());
      const rev = finishReview(review, deviceId);
      const tx = db.transaction(['cards', 'reviews'], 'readwrite');
      const old = (await tx.objectStore('cards').get(card.id)) as Card | undefined;
      const full = { ...card, createdAt: old?.createdAt ?? card.createdAt ?? t, updatedAt: t, deleted: card.deleted ?? false } as Card;
      const errs = validateCard(full);
      if (errs.length) { tx.abort(); await tx.done.catch(() => undefined); throw invalidData('cards', errs); }
      try {
        await tx.objectStore('cards').put(full);
        await tx.objectStore('reviews').add(rev);
      } catch (e) { try { tx.abort(); } catch { /* già chiusa */ } await tx.done.catch(() => undefined); throw e; }
      await tx.done;
      return { card: full, review: rev };
    }),
    meta: {
      get: () => guard(readMeta),
      update: (patch) => guard(() => writeMeta(patch)),
      incrementSessions: () => guard(() => writeMeta((cur) => ({ sessions: cur.sessions + 1 }))),
    },
    treeCache: {
      get: (id) => guard(async () => (await db.get('treeCache', id)) as TreeCacheRecord | undefined),
      put: (r) => guard(async () => { await db.put('treeCache', r); }),
      delete: (id) => guard(() => db.delete('treeCache', id)),
    },
    requestPersist: () => guard(async () => saveMetaPersist(await askPersist(sm))),
    refreshPersist: () => guard(async () => saveMetaPersist(await readPersistState(sm))),
    close: () => db.close(),
  };
}
