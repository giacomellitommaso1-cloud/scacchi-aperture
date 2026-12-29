// Schema 2 (SPEC_UNICA 4): migrazione del database, backup di formato 1 e 2, archivi nuovi.
// I file `fixtures/backup-v1-livello-N.json` sono backup VERI, scritti dal codice della versione 1 (commit 6200718)
// sui dati pubblicati allora: un repertorio per casella, 15 posizioni imparate, record cancellati. Non vanno rigenerati.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { openDB } from 'idb';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { migraBackup1, migraProfilo, migraRepertorio, treeIdDaProposta, validateBackup } from '../core/model';
import type { Backup, ExtraAnswer, GameAnalysis, ImportedGame, Mistake } from '../core/model/types';
import {
  BackupError, DB_NAME, MIGRATIONS, STORE_KEYS, STORE_KEYS_V1, applyImport, exportBackup, hashOfBackup, importBackup,
  openStorage, parseBackup, previewImport,
} from './index';
import type { Migration, OpenOptions, Storage } from './index';

const KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const NOW = new Date('2026-12-29T10:00:00Z');
const APP = { version: '2.0.0', dataVersion: 'd2' };
const LIVELLI = [1, 2, 3, 4, 5] as const;
const testo = (l: number) => readFileSync(resolve(__dirname, `fixtures/backup-v1-livello-${l}.json`), 'utf8');
type Grezzo = Record<string, unknown>;
const vecchio = (l: number) => JSON.parse(testo(l)) as { stores: Record<string, Grezzo[]> } & Grezzo;
const V1_STORES = ['profile', 'repertoires', 'cards', 'reviews', 'puzzleAttempts', 'courseProgress'] as const;
const perChiave = (a: Grezzo[]) => [...a].sort((x, y) => String(x['id'] ?? x['lessonId']).localeCompare(String(y['id'] ?? y['lessonId'])));

let factory: IDBFactory;
let n = 0;
const uuid = () => `00000000-0000-4000-9000-${String(++n).padStart(12, '0')}`;
const open = (o: OpenOptions = {}): Promise<Storage> => openStorage({ factory, now: () => NOW, newId: uuid, ...o });
beforeEach(() => { factory = new IDBFactory(); (globalThis as { indexedDB: IDBFactory }).indexedDB = factory; n = 0; });

/** Un database della versione 1 con i record di un backup vero, scritti senza il codice nuovo. */
async function databaseV1(l: number): Promise<Record<string, Grezzo[]>> {
  const dati: Record<string, Grezzo[]> = {
    ...vecchio(l).stores,
    meta: [{ id: 'device', deviceId: '00000000-0000-4000-8000-000000000001', schemaVersion: 1, sessions: 4 }],
    treeCache: [{ repertoireId: 'r1', firma: 'vecchia', nodes: [] }],
  };
  const db = await openDB(DB_NAME, 1, { upgrade: (d, _a, _b, tx) => { void MIGRATIONS[0]!(d as never, tx as never); } });
  for (const [name, righe] of Object.entries(dati)) for (const r of righe) await db.put(name, r);
  db.close();
  return dati;
}
async function grezzo(): Promise<{ version: number; names: string[]; dati: Record<string, unknown[]> }> {
  const db = await openDB(DB_NAME);
  const out = { version: db.version, names: [...db.objectStoreNames].sort(), dati: {} as Record<string, unknown[]> };
  for (const name of out.names) out.dati[name] = await db.getAll(name);
  db.close();
  return out;
}

describe('regole di migrazione dei record', () => {
  it('proposalId «prop:» o «tree:» diventa l\'albero senza livello; il resto non si indovina', () => {
    expect(treeIdDaProposta('prop:w2-italian-game')).toBe('w-italian-game');
    expect(treeIdDaProposta('tree:b5-sicilian-defense-e2e4')).toBe('b-sicilian-defense-e2e4');
    for (const x of [undefined, 3, 'w2-italian-game', 'prop:italian', 'prop:w9-x', 'altro:w1-x']) expect(treeIdDaProposta(x)).toBeUndefined();
    expect(migraRepertorio({ id: 'a', level: 2, proposalId: 'boh' })).toEqual({ id: 'a' });
  });
  it('profilo: level tolto; 4 e 5 senza scelta ritrovano la spiegazione approfondita', () => {
    for (const level of [1, 2, 3]) expect(migraProfilo({ level })).toEqual({});
    for (const level of [4, 5]) {
      expect(migraProfilo({ level })).toEqual({ explanation: 'approfondita' });
      expect(migraProfilo({ level, explanation: 'base' })).toEqual({ explanation: 'base' });
    }
    expect(migraProfilo(null)).toBeNull();
    expect(migraBackup1({ stores: 3 })).toEqual({ stores: 3 });
  });
});

describe.each(LIVELLI)('backup vero della versione 1, livello %i', (l) => {
  it('si importa senza perdere una scheda né un altro record', async () => {
    const v1 = vecchio(l);
    expect(v1['formatVersion']).toBe(1);
    expect(v1.stores['cards']!.length).toBeGreaterThanOrEqual(10);
    const s = await open();
    const backup = await importBackup(s, testo(l), { now: NOW });
    expect(backup.formatVersion).toBe(2);
    const dopo = (await s.backupIO.snapshot()) as unknown as Record<string, Grezzo[]>;
    for (const name of ['cards', 'reviews', 'puzzleAttempts', 'courseProgress'] as const) expect(perChiave(dopo[name]!)).toEqual(perChiave(v1.stores[name]!));
    expect(dopo['repertoires']).toHaveLength(v1.stores['repertoires']!.length);
    for (const r of v1.stores['repertoires']!) {
      const treeId = treeIdDaProposta(r['proposalId']);
      expect(treeId).toMatch(/^[wb]-/);
      const { level: _l, proposalId: _p, ...resto } = r;
      expect(dopo['repertoires']!.find((x) => x['id'] === r['id'])).toEqual({ ...resto, treeId });
    }
    expect(dopo['profile']![0]!['explanation']).toBe(l >= 4 ? 'approfondita' : l === 2 ? 'base' : undefined);
    for (const name of ['answers', 'games', 'mistakes', 'runs']) expect(dopo[name]).toEqual([]);
    // Il giro completo col formato nuovo restituisce gli stessi dati.
    const x = await exportBackup(s, { now: NOW, app: APP });
    expect(x.backup.formatVersion).toBe(2);
    factory = new IDBFactory();
    const t = await open();
    await importBackup(t, x.text, { now: NOW });
    expect(await t.backupIO.snapshot()).toEqual(dopo);
  });
  it('formato finale (specifica): niente level né proposalId, e validazione superata', () => {
    const finale = { ...migraBackup1(vecchio(l)), formatVersion: 2 } as unknown as Backup;
    expect(validateBackup(finale, 'backup')).toEqual([]);
    for (const r of [...finale.stores.profile, ...finale.stores.repertoires]) {
      expect(r).not.toHaveProperty('level');
      expect(r).not.toHaveProperty('proposalId');
    }
    expect(finale.stores.repertoires.every((r) => r.treeId !== undefined)).toBe(true);
    expect(finale.stores.cards).toEqual(vecchio(l).stores['cards']);
    const conLivello = structuredClone(finale);
    (conLivello.stores.profile[0] as unknown as Grezzo)['level'] = 2;
    expect(validateBackup(conLivello, 'backup').map((e) => e.path)).toContain('backup.stores.profile[0].level');
  });
  it('database vero della versione 1 aperto col codice nuovo: dati conservati', async () => {
    const prima = await databaseV1(l);
    const s = await open();
    expect(s.schemaVersion).toBe(2);
    expect((await s.meta.get())).toMatchObject({ schemaVersion: 2, sessions: 4, deviceId: s.deviceId });
    for (const name of V1_STORES) if (name !== 'profile' && name !== 'repertoires') expect(await s.backupIO.snapshot().then((x) => perChiave(x[name] as unknown as Grezzo[]))).toEqual(perChiave(prima[name]!));
    for (const r of await s.repertoires.list({ includeDeleted: true })) {
      expect(r.treeId).toBe(treeIdDaProposta(prima['repertoires']!.find((x) => x['id'] === r.id)!['proposalId']));
    }
    expect(await s.treeCache.get('r1')).toBeUndefined();
    s.close();
    const raw = await openDB(DB_NAME);
    expect([...raw.objectStoreNames].sort()).toEqual(Object.keys(STORE_KEYS).sort());
    const tx = raw.transaction(['answers', 'games', 'analyses', 'mistakes']);
    expect([...tx.objectStore('answers').indexNames].sort()).toEqual(['ref', 'ts']);
    expect([...tx.objectStore('games').indexNames]).toEqual(['playedAt']);
    expect([...tx.objectStore('analyses').indexNames]).toEqual(['analyzedAt']);
    expect([...tx.objectStore('mistakes').indexNames]).toEqual(['due']);
    raw.close();
  });
});

describe('database: migrazione', () => {
  it('STORE_KEYS_V1 è congelato', () => {
    expect(Object.isFrozen(STORE_KEYS_V1)).toBe(true);
    expect(Object.keys(STORE_KEYS_V1).sort()).toEqual(['cards', 'courseProgress', 'meta', 'profile', 'puzzleAttempts', 'repertoires', 'reviews', 'treeCache']);
  });
  it('con il formato finale i record non hanno più level', async () => {
    await databaseV1(5);
    const s = await open();
    const p = (await s.profile.get()) as unknown as Grezzo;
    expect(p['level']).toBeUndefined();
    expect(p['explanation']).toBe('approfondita');
    for (const r of await s.repertoires.list({ includeDeleted: true })) expect(r).not.toHaveProperty('proposalId');
  });
  it.each([1, 2, 4])('interrotta alla scrittura numero %i: i dati della versione 1 restano intatti', async (quando) => {
    await databaseV1(3);
    const prima = await grezzo();
    const orig = IDBObjectStore.prototype.put;
    let chiamate = 0;
    const spy = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (this: IDBObjectStore, ...a: Parameters<IDBObjectStore['put']>) {
      if (++chiamate === quando) throw new DOMException('interrotta', 'DataError');
      return orig.apply(this, a);
    });
    await expect(open()).rejects.toMatchObject({ name: 'StorageError' });
    spy.mockRestore();
    expect(chiamate).toBe(quando);
    expect(await grezzo()).toEqual(prima);
    expect(prima.version).toBe(1);
    // Al tentativo successivo riesce.
    const s = await open();
    expect(s.schemaVersion).toBe(2);
    expect(await s.cards.list({ includeDeleted: true })).toHaveLength(prima.dati['cards']!.length);
  });
  it('un errore dopo la migrazione 2, anche asincrono, annulla tutto', async () => {
    await databaseV1(1);
    const prima = await grezzo();
    const rotta: Migration = async (_db, tx) => { await tx.objectStore('cards').clear(); throw new Error('rotta'); };
    await expect(open({ migrations: [...MIGRATIONS, rotta] })).rejects.toMatchObject({ code: 'errore' });
    expect(await grezzo()).toEqual(prima);
  });
  it('installazione nuova: tutti gli archivi, nessun dato', async () => {
    const s = await open();
    expect(s.schemaVersion).toBe(2);
    expect(await s.games.list()).toEqual([]);
    expect(await s.analyses.list()).toEqual([]);
    expect(await s.mistakes.list()).toEqual([]);
    expect(await s.answers.list()).toEqual([]);
    expect(await s.profile.get()).toBeUndefined();
  });
});

// ---- archivi nuovi --------------------------------------------------------------------------------
const partita = (id: string, extra: Partial<ImportedGame> = {}): ImportedGame => ({
  id: `pgn:${id}`, source: 'pgn', myColor: 'w', result: '1-0', moves: ['e2e4', 'e7e5'], playedAt: '2026-12-20T10:00:00.000Z',
  createdAt: NOW.toISOString(), updatedAt: NOW.toISOString(), deleted: false, ...extra,
});
const ev = (depth = 20, src = 's') => ({ src, depth, multipv: 1, pvs: [{ moves: ['e2e4'], cp: 10 }] });
const analisi = (id: string, giorno = 1): GameAnalysis => ({
  gameId: `pgn:${id}`, formatVersion: 1, engine: 's', analyzedAt: new Date(Date.UTC(2026, 0, giorno)).toISOString(), complete: true, positions: [{ ply: 0, pass: 1, eval: ev(12) }],
});
const errore = (colore: 'w' | 'b', game: string): Mistake => ({
  id: `${colore}:${KEY}`, gameId: `pgn:${game}`, ply: 0, playedUci: 'a2a3', before: ev(), after: ev(), due: NOW.toISOString(), stability: 0, difficulty: 0,
  elapsed_days: 0, scheduled_days: 0, reps: 0, lapses: 0, state: 0, suspended: false, createdAt: NOW.toISOString(), updatedAt: NOW.toISOString(), deleted: false,
});
const risposta = (item: string, extra: Partial<ExtraAnswer> = {}): Omit<ExtraAnswer, 'id' | 'deviceId'> => ({
  ts: '2026-12-29T09:00:00Z', kind: 'errori', run: '00000000-0000-4000-8000-000000000009', ref: 'pgn:a', item, answerUci: 'e2e4', result: 'giusta', ms: 100, ...extra,
});

describe('archivi nuovi', () => {
  it('risposte: solo aggiunte; dei doppioni di (run, item) vale il primo per tempo', async () => {
    const s = await open();
    await s.answers.add(risposta('1', { ts: '2026-12-29T09:00:05Z', result: 'sbagliata' }));
    await s.answers.add(risposta('1', { ts: '2026-12-29T09:00:00Z' }));
    await s.answers.add(risposta('2', { kind: 'sfida', ref: undefined as never }));
    expect((await s.answers.list()).map((a) => [a.item, a.result])).toEqual([['1', 'giusta'], ['2', 'giusta']]);
    expect(await s.answers.list({ kind: 'sfida' })).toHaveLength(1);
    expect(await s.answers.list({ ref: 'pgn:a' })).toHaveLength(1);
    expect(await s.answers.list({ since: '2026-12-29T09:00:01Z' })).toEqual([]);
    await expect(s.answers.add(risposta('3', { result: 'boh' as never }))).rejects.toMatchObject({ code: 'dati-non-validi' });
    expect(Object.keys(s.answers).sort()).toEqual(['add', 'count', 'list']);
  });
  it('partite: niente nomi dei giocatori', async () => {
    const s = await open();
    await expect(s.games.put({ ...partita('a'), white: 'Tizio' } as never)).rejects.toMatchObject({ code: 'dati-non-validi' });
    expect(await s.games.list()).toEqual([]);
  });
  it('analisi: tetto, vecchie cancellate, partite ed esercizi restano; partita assente rifiutata', async () => {
    const s = await open();
    for (const [i, id] of ['a', 'b', 'c', 'd'].entries()) {
      await s.games.put(partita(id));
      await s.analyses.put(analisi(id, i + 1), { keep: 3 });
    }
    await s.mistakes.put(errore('w', 'a'));
    expect((await s.analyses.list()).map((a) => a.gameId).sort()).toEqual(['pgn:b', 'pgn:c', 'pgn:d']);
    expect(await s.games.list()).toHaveLength(4);
    expect(await s.mistakes.list()).toHaveLength(1);
    // Quella appena salvata resta anche se ha la data più vecchia.
    await s.analyses.put(analisi('a', 1), { keep: 3 });
    expect((await s.analyses.list()).map((a) => a.gameId).sort()).toEqual(['pgn:a', 'pgn:c', 'pgn:d']);
    await expect(s.analyses.put(analisi('zz'), { keep: 3 })).rejects.toMatchObject({ code: 'non-trovato' });
    expect(await s.analyses.get('pgn:zz')).toBeUndefined();
  });
  it('«Elimina partita» cancella davvero partita, analisi ed esercizi; la risposta resta senza riferimento', async () => {
    const s = await open();
    for (const id of ['a', 'b']) { await s.games.put(partita(id)); await s.analyses.put(analisi(id), { keep: 100 }); }
    await s.mistakes.put(errore('w', 'a'));
    await s.mistakes.put(errore('b', 'b'));
    await s.answers.add(risposta('1'));
    await s.answers.add(risposta('2', { kind: 'maestri', ref: 'pgn:a' }));
    expect(await s.games.delete('pgn:a')).toBe(true);
    expect(await s.games.delete('pgn:a')).toBe(false);
    s.close();
    const raw = await grezzo();
    expect((raw.dati['games'] as ImportedGame[]).map((g) => g.id)).toEqual(['pgn:b']);
    expect((raw.dati['analyses'] as GameAnalysis[]).map((a) => a.gameId)).toEqual(['pgn:b']);
    expect((raw.dati['mistakes'] as Mistake[]).map((m) => m.gameId)).toEqual(['pgn:b']);
    expect((raw.dati['answers'] as ExtraAnswer[]).map((a) => [a.item, a.ref]).sort()).toEqual([['1', undefined], ['2', 'pgn:a']]);
  });
  it('«Elimina tutte le partite e i nomi»: anche i nomi utente', async () => {
    const s = await open();
    await s.meta.update({ accounts: { chesscom: 'utente_prova' } });
    await s.games.put(partita('a'));
    await s.analyses.put(analisi('a'), { keep: 100 });
    await s.mistakes.put(errore('w', 'a'));
    await s.answers.add(risposta('1'));
    await s.games.deleteAll();
    expect(await s.games.list({ includeDeleted: true })).toEqual([]);
    expect(await s.analyses.list()).toEqual([]);
    expect(await s.mistakes.list({ includeDeleted: true })).toEqual([]);
    expect(await s.meta.get()).not.toHaveProperty('accounts');
    expect((await s.answers.list())[0]).not.toHaveProperty('ref');
  });
  it('nomi utente in meta; `undefined` li toglie; mai password', async () => {
    const s = await open();
    await s.meta.update({ accounts: { lichess: 'x' } });
    await expect(s.meta.update({ accounts: { lichess: 'x', token: 'y' } as never })).rejects.toMatchObject({ code: 'dati-non-validi' });
    await s.meta.update({ accounts: undefined as never });
    expect(await s.meta.get()).not.toHaveProperty('accounts');
  });
  it('campi nuovi di profilo e tentativi, con i limiti', async () => {
    const s = await open();
    await s.profile.put({ puzzleStart: 400, plan: { minutes: 10 } });
    for (const bad of [{ puzzleStart: 399 }, { puzzleStart: 2901 }, { plan: { dailyGoal: 5 } as never }]) await expect(s.profile.put(bad)).rejects.toMatchObject({ code: 'dati-non-validi' });
    const t = { id: uuid(), puzzleId: 'p', ts: '2026-12-29T09:00:00Z', solved: true, firstTry: true, ms: 1 };
    await s.puzzleAttempts.put({ ...t, themes: ['fork'], score: { r: 1008, rd: 300, vol: 0.06 } });
    await expect(s.puzzleAttempts.put({ ...t, score: { r: 1 } as never })).rejects.toMatchObject({ code: 'dati-non-validi' });
    await expect(s.puzzleAttempts.put({ ...t, themes: [1] as never })).rejects.toMatchObject({ code: 'dati-non-validi' });
  });
});

describe('backup di formato 2', () => {
  async function riempi(s: Storage) {
    await s.games.put(partita('a', { myElo: 1000, clocksMs: [1000, 900] }));
    await s.analyses.put(analisi('a'), { keep: 100 });
    await s.mistakes.put(errore('w', 'a'));
    await s.answers.add(risposta('1'));
    await s.meta.update({ accounts: { chesscom: 'utente_prova' } });
  }
  it('partite, esercizi e risposte sì; analisi e nomi utente no', async () => {
    const s = await open();
    await riempi(s);
    const x = await exportBackup(s, { now: NOW, app: APP });
    expect(Object.keys(x.backup.stores)).not.toContain('analyses');
    expect(x.text).not.toContain('utente_prova');
    factory = new IDBFactory();
    const t = await open();
    await t.games.put(partita('vecchia'));
    await t.analyses.put(analisi('vecchia'), { keep: 100 });
    const pv = await previewImport(t, await parseBackup(x.text));
    expect(pv.incoming).toMatchObject({ games: 1, mistakes: 1, answers: 1 });
    expect(pv.current).toMatchObject({ games: 1 });
    await importBackup(t, x.text, { now: NOW });
    expect((await t.games.list()).map((g) => g.id)).toEqual(['pgn:a']);
    expect(await t.mistakes.list()).toHaveLength(1);
    expect(await t.answers.list()).toHaveLength(1);
    // L'analisi di una partita sparita con l'importazione non resta orfana.
    expect(await t.analyses.list()).toEqual([]);
    // Importando sul dispositivo di partenza l'analisi della partita ancora presente resta.
    factory = new IDBFactory();
    const u = await open();
    await riempi(u);
    await importBackup(u, x.text, { now: NOW });
    expect(await u.analyses.list()).toHaveLength(1);
  });

  const rovinati: [string, (b: Backup) => void][] = [
    ['nome di un giocatore nella partita', (b) => { (b.stores.games[0] as unknown as Grezzo)['white'] = 'Tizio'; }],
    ['mossa illeggibile', (b) => { b.stores.games[0]!.moves[0] = 'boh'; }],
    ['id di partita di un altro sito', (b) => { b.stores.games[0]!.id = 'lichess:x'; }],
    ['esercizio con profondità 17', (b) => { b.stores.mistakes[0]!.before.depth = 17; }],
    ['esercizio con due motori', (b) => { b.stores.mistakes[0]!.after.src = 'altro'; }],
    ['risposta con tipo inventato', (b) => { b.stores.answers[0]!.kind = 'Tipo Inventato' as never; }],
    ['archivio analyses nel file', (b) => { (b.stores as unknown as Grezzo)['analyses'] = []; }],
    ['archivio mancante', (b) => { delete (b.stores as unknown as Grezzo)['games']; }],
    ['partita doppia', (b) => { b.stores.games.push(b.stores.games[0]!); }],
    ['punteggio del puzzle incompleto', (b) => { b.stores.puzzleAttempts.push({ id: uuid(), createdAt: NOW.toISOString(), updatedAt: NOW.toISOString(), deleted: false, puzzleId: 'p', ts: NOW.toISOString(), solved: true, firstTry: true, ms: 1, score: { r: 1 } as never }); }],
  ];
  it.each(rovinati)('rovinato (%s), con hash coerente: rifiutato e nulla cambia', async (_nome, rompi) => {
    const s = await open();
    await riempi(s);
    const b = structuredClone((await exportBackup(s, { now: NOW, app: APP })).backup);
    const prima = await s.backupIO.snapshot();
    rompi(b);
    b.sha256 = await hashOfBackup(b);
    const err = await importBackup(s, JSON.stringify(b), { now: NOW }).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(BackupError);
    expect((err as BackupError).code).toBe('dati-non-validi');
    await expect(applyImport(s, b, { now: NOW })).rejects.toMatchObject({ code: 'dati-non-validi' });
    expect(await s.backupIO.snapshot()).toEqual(prima);
  });
  it('troncato o modificato senza rifare l\'hash: rifiutato', async () => {
    const s = await open();
    await riempi(s);
    const x = await exportBackup(s, { now: NOW, app: APP });
    await expect(parseBackup(x.text.slice(0, -20))).rejects.toMatchObject({ code: 'non-json' });
    await expect(parseBackup(x.text.replace('"ply":0', '"ply":1'))).rejects.toMatchObject({ code: 'hash' });
  });
  it('un file v1 modificato a mano è rifiutato prima della migrazione', async () => {
    const s = await open();
    const b = vecchio(2);
    (b.stores['cards']![0] as Grezzo)['reps'] = 99;
    await expect(importBackup(s, JSON.stringify(b), { now: NOW })).rejects.toMatchObject({ code: 'hash' });
  });
});
