// Archiviazione locale su IndexedDB (SPEC 3.13, schema v2: SPEC_UNICA 4.2). Nessuna dipendenza dal DOM oltre a `indexedDB`,
// che si può passare dall'esterno (nei test: fake-indexeddb). Ogni scrittura è validata prima di toccare il database.
import { wrap } from 'idb';
import type { IDBPDatabase } from 'idb';
import { BACKUP_STORES, STORE_VALIDATORS, validateAnswer, validateCard, validateCourseProgress, validateGame, validateGameAnalysis, validateMeta, validateMistake, validateProfile, validatePuzzleAttempt, validateRepertoireRecord, validateReview, validateRun, isIso } from '../core/model';
import type { Errors } from '../core/model';
import type { Backup, Card, CourseProgress, ExtraAnswer, GameAnalysis, ImportedGame, Meta, Mistake, Profile, PuzzleAttempt, RepertoireRecord, Review, Run, UserBase } from '../core/model/types';
import { localDay } from '../core/srs/day';
import { perStoria, prossimoOrdine } from '../core/srs/ordine';
import { StorageError, invalidData, isStorageError, toStorageError } from './errors';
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
  /** Fuso IANA del giorno scritto nelle risposte. Predefinito: quello del dispositivo al momento della scrittura. */
  timeZone?: string;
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

export type BackupStores = Backup['stores'];
/** Lettura e sostituzione dei dati dell'utente per il backup (SPEC 3.14). Usate da `backup.ts`. */
export interface BackupIO {
  /** Copia coerente (una sola transazione) di tutti i record, cancellati logici compresi. */
  snapshot(): Promise<BackupStores>;
  /** Sostituisce gli archivi del backup in UNA transazione (svuota `treeCache` e toglie le analisi di partite non più presenti); se qualcosa fallisce non cambia nulla. */
  replaceAll(stores: BackupStores, opts?: { lastBackupAt?: string }): Promise<void>;
}

export interface ReviewFilter { cardId?: string; since?: string }
export interface TreeCacheRecord { repertoireId: string; [k: string]: unknown }

export interface AnswerFilter { since?: string; kind?: ExtraAnswer['kind']; ref?: string }

/** Esercizio da creare: `record` riceve quello cancellato con lo stesso id (per tenerne i progressi). Deve essere sincrona. */
export interface NuovoErrore {
  id: string;
  gameId: string;
  record(vecchio: Mistake | undefined): Omit<Mistake, 'createdAt' | 'updatedAt' | 'deleted'>;
}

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
  /** Una scheda con un'altra mossa attesa si sostituisce solo con `sostituisci`: altrimenti errore e non si scrive nulla. */
  recordReview(card: Omit<Card, 'createdAt' | 'updatedAt' | 'deleted'> & Partial<UserBase>, review: Omit<Review, 'id' | 'deviceId'> & Partial<Pick<Review, 'id'>>, opzioni?: { sostituisci?: boolean }): Promise<{ card: Card; review: Review }>;
  backupIO: BackupIO;
  /**
   * Crea gli esercizi in UNA transazione: salta quelli di partite che non ci sono più, quelli già presenti e quelli oltre
   * `maxPerGame` per partita. Restituisce i soli creati.
   */
  createMistakes(nuovi: readonly NuovoErrore[], o: { maxPerGame: number }): Promise<Mistake[]>;
  /**
   * Esercizio aggiornato e risposta nella stessa transazione: o entrambi o nessuno. `undefined` se l'esercizio o la sua
   * partita non ci sono più; l'esercizio com'è se `(run, id)` ha già una risposta, se ne ha già una dello stesso giorno o
   * se quel giorno si sono già fatti `maxPerDay` esercizi. `calcola` deve essere sincrona.
   */
  recordAnswer(
    id: string, run: string,
    calcola: (m: Mistake) => { mistake: Mistake; answer: Omit<ExtraAnswer, 'id' | 'deviceId' | 'run' | 'item'> },
    o?: { maxPerDay?: number },
  ): Promise<Mistake | undefined>;
  /** Risposte di linea del giorno, sfida, maestri ed errori in partita: si aggiungono soltanto. */
  answers: {
    add(a: Omit<ExtraAnswer, 'id' | 'deviceId'> & Partial<Pick<ExtraAnswer, 'id'>>): Promise<ExtraAnswer>;
    /** In ordine di tempo; dei doppioni di `(run, item)` resta il primo. */
    list(f?: AnswerFilter): Promise<ExtraAnswer[]>;
    count(): Promise<number>;
  };
  /** Partite di Palestra (gare, sfida del giorno, minigiochi): si aggiungono soltanto. `day` lo scrive `storage`. */
  runs: {
    add(r: Omit<Run, 'day' | 'deviceId'>): Promise<Run>;
    /** In ordine di tempo. */
    list(): Promise<Run[]>;
    count(): Promise<number>;
  };
  /** Partite importate, senza nomi dei giocatori. La cancellazione è VERA (SPEC_ANALISI 6.3). */
  games: Pick<UserStore<ImportedGame>, 'get' | 'list' | 'put'> & {
    /** Toglie la partita, la sua analisi e i suoi esercizi; le risposte restano ma senza il riferimento. */
    delete(id: string): Promise<boolean>;
    /** «Elimina tutte le partite e i nomi»: partite, analisi, esercizi e nomi utente. */
    deleteAll(): Promise<void>;
  };
  analyses: {
    get(gameId: string): Promise<GameAnalysis | undefined>;
    list(): Promise<GameAnalysis[]>;
    /** Sostituisce l'analisi e tiene solo le `keep` più recenti. Rifiuta (`non-trovato`) se la partita non c'è. */
    put(a: GameAnalysis, o: { keep: number }): Promise<void>;
    delete(gameId: string): Promise<void>;
  };
  mistakes: UserStore<Mistake> & { delete(id: string): Promise<void> };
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
/** `updatedAt` non precede mai `createdAt`: con l'orologio del dispositivo tornato indietro il record si salva lo stesso. */
const nonPrima = (t: string, createdAt: string): string => (Date.parse(createdAt) > Date.parse(t) ? createdAt : t);

/** La connessione è stata chiusa da `versionchange`: l'interfaccia può proporre di ricaricare. */
const closedError = () => new StorageError('chiusa');

/**
 * Aperture ferme perché un'altra scheda tiene il database. IndexedDB avvisa (`blocked`) solo la prima richiesta: le altre
 * resterebbero in attesa senza dire nulla, quindi l'avviso si condivide finché il database non si libera.
 */
interface Blocco { bloccata: boolean; avviso: Promise<never>; segnala(): void }
const blocchi = new WeakMap<IDBFactory, Map<string, Blocco>>();
function bloccoDi(factory: IDBFactory, nome: string): Blocco {
  const suoi = blocchi.get(factory) ?? new Map<string, Blocco>();
  blocchi.set(factory, suoi);
  let b = suoi.get(nome);
  if (!b) {
    let rifiuta!: (e: unknown) => void;
    const avviso = new Promise<never>((_, reject) => { rifiuta = reject; });
    avviso.catch(() => undefined);
    const nuovo: Blocco = { bloccata: false, avviso, segnala: () => { nuovo.bloccata = true; rifiuta(new StorageError('bloccata')); } };
    suoi.set(nome, (b = nuovo));
  }
  return b;
}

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
    try { return await fn(); } catch (e) {
      if (isStorageError(e) && e.code === 'dati-non-validi') throw e; // un dato sbagliato resta tale anche a connessione chiusa
      throw closed ? closedError() : toStorageError(e);
    }
  }
  try {
    // Come `openDB` di idb, ma con la fabbrica indicata (nei test non è quella globale).
    const nome = o.name ?? DB_NAME;
    const blocco = bloccoDi(factory, nome);
    if (blocco.bloccata) throw new StorageError('bloccata');
    const req = factory.open(nome, migrations.length);
    let failure: unknown;
    req.addEventListener('upgradeneeded', (ev) => {
      const raw = req.transaction!;
      const tx = wrap(raw) as unknown as UpgradeTx;
      tx.done.catch(() => undefined); // l'errore arriva da `wrap(req)` sotto
      // Con lo spazio finito le richieste dicono solo «annullata»: il motivo vero è sulla transazione.
      raw.addEventListener('abort', () => { if (raw.error?.name === 'QuotaExceededError') failure = raw.error; });
      // IndexedDB annulla tutto: il database resta alla versione precedente.
      const annulla = (e: unknown) => {
        failure = e;
        try { raw.abort(); } catch { /* già annullata */ }
      };
      // Le migrazioni vanno in fila: se una è asincrona, la successiva aspetta che finisca.
      let v = ev.oldVersion;
      const avanti = (): void => {
        while (v < migrations.length) {
          const r = migrations[v++]!(wrap(req.result) as IDBPDatabase<unknown>, tx);
          if (r) { r.then(avanti).catch(annulla); return; }
        }
      };
      try { avanti(); } catch (e) { annulla(e); }
    });
    const opened = wrap(req).catch((e: unknown) => { throw failure ?? e; }) as unknown as Promise<IDBPDatabase<unknown>>;
    // Un'altra scheda con una versione vecchia tiene aperto il database: `open` non finirebbe mai.
    req.addEventListener('blocked', blocco.segnala);
    const finita = () => { blocchi.get(factory)?.delete(nome); };
    opened.then(finita, finita);
    try {
      db = await Promise.race([opened, blocco.avviso]);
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

  /** Giorno locale di un istante, col fuso di adesso. Un istante illeggibile non ha giorno: lo rifiuta la validazione. */
  const giorno = (ts: string | undefined): string | undefined =>
    ts !== undefined && isIso(ts) ? localDay(Date.parse(ts), o.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone) : undefined;
  /** `day` di un record nuovo: sempre quello calcolato qui, mai quello passato da chi chiama. */
  const conGiorno = <T extends { ts: string; day?: string }>(r: T): T => {
    const { day: _passato, ...resto } = r;
    const day = giorno(r.ts);
    return (day === undefined ? resto : { ...resto, day }) as T;
  };
  /** Solo nei database di sviluppo dello schema 2 creati prima di `runs`: l'archivio manca e il resto deve funzionare. */
  const archivi = BACKUP_STORES.filter((n) => db.objectStoreNames.contains(n));
  /** Un database di sviluppo può avere ancora `plan.dailyGoal`, ora rifiutato: si toglie in lettura. */
  const senzaObiettivo = <T>(p: T): T => {
    const plan = (p as Profile | undefined)?.plan as Record<string, unknown> | undefined;
    if (!plan || !('dailyGoal' in plan)) return p;
    const { dailyGoal: _via, ...resto } = plan;
    return { ...p, plan: resto };
  };

  function userStore<T extends UserBase>(
    name: string, validate: (v: unknown) => Errors, idOf: (r: T) => string,
    /** Aggiunge i campi che scrive `storage` (il giorno locale), guardando il record precedente. */
    completa: (nuovo: T, vecchio: T | undefined, altri: () => Promise<T[]>) => T | Promise<T> = (nuovo) => nuovo,
  ): UserStore<T> {
    return {
      get: (id) => guard(async () => (await db.get(name, id)) as T | undefined),
      list: (opts) => guard(async () => ((await db.getAll(name)) as T[]).filter((r) => opts?.includeDeleted || !r.deleted)),
      put: (rec) => guard(async () => {
        const t = iso(now());
        const tx = db.transaction(name, 'readwrite');
        const probe = rec as unknown as T;
        const old = (await tx.store.get(idOf(probe))) as T | undefined;
        const createdAt = old?.createdAt ?? rec.createdAt ?? t;
        const full = await completa(
          { ...rec, createdAt, updatedAt: nonPrima(t, createdAt), deleted: rec.deleted ?? false } as T, old,
          () => tx.store.getAll() as Promise<T[]>,
        );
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
        await tx.store.put({ ...old, deleted: true, updatedAt: nonPrima(iso(now()), old.createdAt) });
        await tx.done;
        return true;
      }),
    };
  }

  const conOrdine = <T extends { ts: string; ordine?: number }>(r: T, precedenti: readonly T[]): T => {
    const ordine = prossimoOrdine(precedenti, r.ts);
    return ordine === undefined ? r : { ...r, ordine };
  };
  const finishReview = (r: Omit<Review, 'id' | 'deviceId'> & Partial<Pick<Review, 'id'>>, deviceId: string): Review => {
    const { ordine: _passato, ...resto } = r;
    const full: Review = conGiorno({ ...resto, id: r.id ?? newId(), deviceId });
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
    // Un campo passato come `undefined` si toglie davvero (es. `accounts`).
    for (const k of Object.keys(next) as (keyof Meta)[]) if (next[k] === undefined) delete next[k];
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

  const backupIO: BackupIO = {
    snapshot: () => guard(async () => {
      const tx = db.transaction(archivi, 'readonly');
      const out = {} as Record<string, unknown[]>;
      for (const name of BACKUP_STORES) out[name] = archivi.includes(name) ? await tx.objectStore(name).getAll() : [];
      await tx.done;
      out['profile'] = out['profile']!.map(senzaObiettivo);
      return out as unknown as BackupStores;
    }),
    replaceAll: (stores, opts) => guard(async () => {
      for (const name of BACKUP_STORES) {
        const arr = (stores as Record<string, unknown>)[name];
        if (!Array.isArray(arr)) throw invalidData(name, [{ path: name, reason: 'deve essere un elenco' }]);
        arr.forEach((r, i) => check(name, STORE_VALIDATORS[name](r).map((x) => ({ path: `[${i}].${x.path}`, reason: x.reason }))));
      }
      for (const name of BACKUP_STORES) {
        if (!archivi.includes(name) && (stores as unknown as Record<string, unknown[]>)[name]!.length > 0) {
          throw new StorageError('errore', { message: 'Questo archivio di prova è di una versione precedente: va cancellato prima di importare. Non è stato cambiato nulla.' });
        }
      }
      const tx = db.transaction([...archivi, 'analyses', 'treeCache', 'meta'], 'readwrite');
      tx.done.catch(() => undefined);
      try {
        for (const name of archivi) {
          const st = tx.objectStore(name);
          await st.clear();
          for (const r of (stores as Record<string, unknown[]>)[name]!) await st.put(r);
        }
        await tx.objectStore('treeCache').clear();
        // Le analisi non sono nel backup: restano quelle delle partite che ci sono ancora.
        const partite = new Set(stores.games.map((g) => g.id));
        for (const k of await tx.objectStore('analyses').getAllKeys()) if (!partite.has(k as string)) await tx.objectStore('analyses').delete(k);
        if (opts?.lastBackupAt) {
          const cur = (await tx.objectStore('meta').get(META_ID)) as Meta | undefined;
          if (cur) await tx.objectStore('meta').put({ ...cur, lastBackupAt: opts.lastBackupAt });
        }
      } catch (e) {
        try { tx.abort(); } catch { /* già chiusa */ }
        await tx.done.catch(() => undefined);
        throw e;
      }
      await tx.done;
    }),
  };

  /** Cancellazione vera di una partita (o di tutte, senza `id`) con ciò che ne deriva, in una transazione. */
  async function deleteGames(id: string | undefined): Promise<boolean> {
    const tx = db.transaction(['games', 'analyses', 'mistakes', 'answers', 'meta'], 'readwrite');
    tx.done.catch(() => undefined);
    const games = tx.objectStore('games'), mistakes = tx.objectStore('mistakes'), answers = tx.objectStore('answers');
    let found = true;
    if (id === undefined) {
      await games.clear();
      await tx.objectStore('analyses').clear();
      await mistakes.clear();
      const cur = (await tx.objectStore('meta').get(META_ID)) as Meta | undefined;
      if (cur) { const { accounts: _a, ...resto } = cur; await tx.objectStore('meta').put(resto); }
    } else {
      found = (await games.getKey(id)) !== undefined;
      await games.delete(id);
      await tx.objectStore('analyses').delete(id);
      for (const m of (await mistakes.getAll()) as Mistake[]) if (m.gameId === id) await mistakes.delete(m.id);
    }
    // Le risposte contano per la serie dei giorni: restano, ma non indicano più la partita.
    for (const a of (await answers.getAll()) as ExtraAnswer[]) {
      if (a.kind !== 'errori' || a.ref === undefined || (id !== undefined && a.ref !== id)) continue;
      const { ref: _r, ...resto } = a;
      await answers.put(resto);
    }
    await tx.done;
    return found;
  }

  const gameStore = userStore<ImportedGame>('games', validateGame, (r) => r.id);

  return {
    deviceId,
    backupIO,
    answers: {
      add: (a) => guard(async () => {
        const full: ExtraAnswer = conGiorno({ ...a, id: a.id ?? newId(), deviceId });
        check('answers', validateAnswer(full));
        await db.add('answers', full);
        return full;
      }),
      list: (f) => guard(async () => {
        const all = (await db.getAll('answers')) as ExtraAnswer[];
        all.sort((a, b) => Date.parse(a.ts) - Date.parse(b.ts));
        const visti = new Set<string>();
        const primi = all.filter((a) => { const k = `${a.run} ${a.item}`; if (visti.has(k)) return false; visti.add(k); return true; });
        return primi.filter((a) => (!f?.since || Date.parse(a.ts) >= Date.parse(f.since)) && (!f?.kind || a.kind === f.kind) && (!f?.ref || a.ref === f.ref));
      }),
      count: () => guard(() => db.count('answers')),
    },
    runs: {
      add: (r) => guard(async () => {
        const full = conGiorno({ ...r, deviceId } as Run);
        check('runs', validateRun(full));
        await db.add('runs', full); // add: mai una sovrascrittura
        return full;
      }),
      list: () => guard(async () => (archivi.includes('runs') ? ((await db.getAll('runs')) as Run[]).sort((a, b) => Date.parse(a.ts) - Date.parse(b.ts)) : [])),
      count: () => guard(async () => (archivi.includes('runs') ? db.count('runs') : 0)),
    },
    games: {
      get: gameStore.get,
      list: gameStore.list,
      put: gameStore.put,
      delete: (id) => guard(() => deleteGames(id)),
      deleteAll: () => guard(async () => { await deleteGames(undefined); }),
    },
    analyses: {
      get: (id) => guard(async () => (await db.get('analyses', id)) as GameAnalysis | undefined),
      list: () => guard(async () => (await db.getAll('analyses')) as GameAnalysis[]),
      put: (a, o) => guard(async () => {
        check('analyses', validateGameAnalysis(a));
        const tx = db.transaction(['games', 'analyses'], 'readwrite');
        tx.done.catch(() => undefined);
        // Una partita eliminata durante l'analisi non deve lasciare nulla.
        if ((await tx.objectStore('games').getKey(a.gameId)) === undefined) {
          await tx.done;
          throw new StorageError('non-trovato');
        }
        const st = tx.objectStore('analyses');
        await st.put(a);
        const dalPiuVecchio = await st.index('analyzedAt').getAllKeys();
        let troppe = dalPiuVecchio.length - Math.max(1, o.keep);
        for (const k of dalPiuVecchio) {
          if (troppe <= 0) break;
          if (k === a.gameId) continue;
          await st.delete(k);
          troppe--;
        }
        await tx.done;
      }),
      delete: (id) => guard(() => db.delete('analyses', id)),
    },
    mistakes: {
      ...userStore<Mistake>('mistakes', validateMistake, (r) => r.id),
      delete: (id) => guard(() => db.delete('mistakes', id)),
    },
    schemaVersion: migrations.length,
    profile: {
      get: () => guard(async () => senzaObiettivo((await db.get('profile', 'profile')) as Profile | undefined)),
      put: (p) => guard(async () => {
        const t = iso(now());
        const tx = db.transaction('profile', 'readwrite');
        const old = (await tx.store.get('profile')) as Profile | undefined;
        const createdAt = old?.createdAt ?? p.createdAt ?? t;
        const full = { ...p, id: 'profile', createdAt, updatedAt: nonPrima(t, createdAt), deleted: p.deleted ?? false } as Profile;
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
    // Un tentativo già salvato senza giorno (versione 1) resta senza.
    puzzleAttempts: userStore<PuzzleAttempt>('puzzleAttempts', validatePuzzleAttempt, (r) => r.id, async (n, v, altri) => {
      // `day` e `ordine` li scrive solo `storage`, alla nascita del record.
      const { day: _passato, ordine: _ordine, ...resto } = n;
      if (v) return { ...resto, ...(v.day === undefined ? {} : { day: v.day }), ...(v.ordine === undefined ? {} : { ordine: v.ordine }) };
      return conOrdine(conGiorno(resto as PuzzleAttempt), await altri());
    }),
    courseProgress: userStore<CourseProgress>('courseProgress', validateCourseProgress, (r) => r.lessonId, (n, v) => {
      const { completedDay: _passato, ...resto } = n;
      // Rileggere una lezione finita non ne cambia il giorno.
      const day = v && v.completedAt === n.completedAt ? v.completedDay : giorno(n.completedAt);
      return day === undefined ? resto : { ...resto, completedDay: day };
    }),
    reviews: {
      add: (r) => guard(async () => {
        const full = finishReview(r, deviceId);
        await db.add('reviews', full); // add: un id già presente dà ConstraintError, mai una sovrascrittura
        return full;
      }),
      list: (f) => guard(async () => {
        const all = (f?.cardId ? await db.getAllFromIndex('reviews', 'cardId', f.cardId) : await db.getAllFromIndex('reviews', 'ts')) as Review[];
        const out = f?.since ? all.filter((r) => r.ts >= f.since!) : all;
        return out.sort(perStoria);
      }),
      count: () => guard(() => db.count('reviews')),
    },
    createMistakes: (nuovi, o) => guard(async () => {
      const t = iso(now());
      const tx = db.transaction(['games', 'mistakes'], 'readwrite');
      tx.done.catch(() => undefined);
      const creati: Mistake[] = [];
      try {
        const st = tx.objectStore('mistakes');
        for (const n of nuovi) {
          const partita = (await tx.objectStore('games').get(n.gameId)) as ImportedGame | undefined;
          if (!partita || partita.deleted) continue;
          const tutti = (await st.getAll()) as Mistake[];
          const vecchio = tutti.find((m) => m.id === n.id);
          if (vecchio && !vecchio.deleted) continue;
          if (tutti.filter((m) => !m.deleted && m.gameId === n.gameId).length >= o.maxPerGame) continue;
          const createdAt = vecchio?.createdAt ?? t;
          const full: Mistake = { ...n.record(vecchio), createdAt, updatedAt: nonPrima(t, createdAt), deleted: false };
          check('mistakes', validateMistake(full));
          await st.put(full);
          creati.push(full);
        }
      } catch (e) { try { tx.abort(); } catch { /* già chiusa */ } await tx.done.catch(() => undefined); throw e; }
      await tx.done;
      return creati;
    }),
    recordAnswer: (id, run, calcola, o) => guard(async () => {
      const t = iso(now());
      const tx = db.transaction(['games', 'mistakes', 'answers'], 'readwrite');
      tx.done.catch(() => undefined);
      let out: Mistake | undefined;
      try {
        const old = (await tx.objectStore('mistakes').get(id)) as Mistake | undefined;
        const partita = old && ((await tx.objectStore('games').get(old.gameId)) as ImportedGame | undefined);
        if (old && !old.deleted && partita && !partita.deleted) {
          out = old;
          const risposte = (await tx.objectStore('answers').getAll()) as ExtraAnswer[];
          if (!risposte.some((a) => a.run === run && a.item === id)) {
            const x = calcola(old);
            const answer: ExtraAnswer = conGiorno({ ...x.answer, run, item: id, id: newId(), deviceId });
            // Il conto del giorno si fa qui, nella transazione: due schede del browser non lo superano.
            const fatti = new Set(risposte.filter((a) => a.kind === answer.kind && a.day === answer.day).map((a) => a.item));
            if (!fatti.has(id) && fatti.size < (o?.maxPerDay ?? Infinity)) {
              out = { ...x.mistake, id, createdAt: old.createdAt, updatedAt: nonPrima(t, old.createdAt) };
              check('mistakes', validateMistake(out));
              check('answers', validateAnswer(answer));
              await tx.objectStore('mistakes').put(out);
              await tx.objectStore('answers').add(answer);
            }
          }
        }
      } catch (e) { try { tx.abort(); } catch { /* già chiusa */ } await tx.done.catch(() => undefined); throw e; }
      await tx.done;
      return out;
    }),
    recordReview: (card, review, opzioni) => guard(async () => {
      const t = iso(now());
      const rev = finishReview(review, deviceId);
      const tx = db.transaction(['cards', 'reviews'], 'readwrite');
      const old = (await tx.objectStore('cards').get(card.id)) as Card | undefined;
      if (old && !old.deleted && old.uci !== card.uci && !opzioni?.sostituisci) {
        tx.done.catch(() => undefined);
        tx.abort();
        throw new StorageError('esistente', { message: 'La mossa di questa posizione è cambiata: la risposta non è stata salvata.' });
      }
      const createdAt = old?.createdAt ?? card.createdAt ?? t;
      const full = { ...card, createdAt, updatedAt: nonPrima(t, createdAt), deleted: card.deleted ?? false } as Card;
      const errs = validateCard(full);
      if (errs.length) { tx.abort(); await tx.done.catch(() => undefined); throw invalidData('cards', errs); }
      let salvato = rev;
      try {
        salvato = conOrdine(rev, (await tx.objectStore('reviews').index('cardId').getAll(rev.cardId)) as Review[]);
        await tx.objectStore('cards').put(full);
        await tx.objectStore('reviews').add(salvato);
      } catch (e) { try { tx.abort(); } catch { /* già chiusa */ } await tx.done.catch(() => undefined); throw e; }
      await tx.done;
      return { card: full, review: salvato };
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
