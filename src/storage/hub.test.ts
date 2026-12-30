// SPEC_HUB, H01: aggiunte allo schema 2 — giorno locale, archivio `runs`, preferenze aperte, `dailyGoal` tolto.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { openDB } from 'idb';
import { beforeEach, describe, expect, it } from 'vitest';
import { validateAnswer, validateCourseProgress, validateProfile, validateReview, validateRun } from '../core/model';
import type { Profile, Run } from '../core/model/types';
import { DB_NAME, STORE_KEYS, applyImport, exportBackup, hashOfBackup, importBackup, openStorage, parseBackup } from './index';
import type { OpenOptions, Storage } from './index';

const NOW = new Date('2026-12-29T10:00:00Z');
const APP = { version: '2.0.0', dataVersion: 'd2' };
const UUID = '00000000-0000-4000-8000-000000000001';
const KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
/** Le 23:30 UTC del 29: a Roma è il 30, a New York il 29. */
const NOTTE = '2026-12-29T23:30:00.000Z';

let factory: IDBFactory;
let n = 0;
const uuid = () => `00000000-0000-4000-9000-${String(++n).padStart(12, '0')}`;
const open = (o: OpenOptions = {}): Promise<Storage> => openStorage({ factory, now: () => NOW, newId: uuid, timeZone: 'Europe/Rome', ...o });
beforeEach(() => { factory = new IDBFactory(); globalThis.indexedDB = factory; n = 0; });

const card = () => ({ id: `w:${KEY}`, uci: 'e2e4', due: NOTTE, stability: 1, difficulty: 5, elapsed_days: 0, scheduled_days: 1, reps: 1, lapses: 0, state: 2 as const, suspended: false });
const review = (ts = NOTTE) => ({ cardId: `w:${KEY}`, ts, rating: 3 as const, answerUci: 'e2e4', correct: true, hintUsed: false, ms: 1 });
const answer = (ts = NOTTE) => ({ ts, kind: 'gara' as const, run: UUID, item: `r:w:${KEY}`, result: 'vicina' as const, ms: 1 });
const attempt = () => ({ id: uuid(), puzzleId: 'p', ts: NOTTE, solved: true, firstTry: true, ms: 1 });
const run = (extra: Partial<Run> = {}): Omit<Run, 'day' | 'deviceId'> => ({
  id: UUID, ts: NOTTE, game: 'errore', cat: 'errore:0k3-7ab', score: 12, total: 13, ms: 90_000, end: 'errore', seed: 'x8w2kq4m', seq: '9f3a1c', ...extra,
});

describe('giorno locale: lo scrive storage', () => {
  it.each([['Europe/Rome', '2026-12-30'], ['America/New_York', '2026-12-29'], ['Pacific/Kiritimati', '2026-12-30'], ['Pacific/Pago_Pago', '2026-12-29']])('fuso %s', async (timeZone, day) => {
    const s = await open({ timeZone });
    expect((await s.reviews.add({ ...review(), day: '2000-01-01' })).day).toBe(day);
    expect((await s.recordReview(card(), review())).review.day).toBe(day);
    expect((await s.answers.add(answer())).day).toBe(day);
    expect((await s.puzzleAttempts.put(attempt())).day).toBe(day);
    expect((await s.courseProgress.put({ lessonId: 'primi-1', state: 'completata', completedAt: NOTTE })).completedDay).toBe(day);
    expect((await s.runs.add(run())).day).toBe(day);
  });
  it('viaggio: il giorno già scritto non cambia; la lezione riletta tiene il suo', async () => {
    const roma = await open();
    const t = await roma.puzzleAttempts.put(attempt());
    await roma.courseProgress.put({ lessonId: 'primi-1', state: 'completata', completedAt: NOTTE });
    roma.close();
    const ny = await open({ timeZone: 'America/New_York' });
    const { day: _d, ...senza } = t;
    expect((await ny.puzzleAttempts.put(senza)).day).toBe('2026-12-30');
    expect((await ny.courseProgress.put({ lessonId: 'primi-1', state: 'completata', completedAt: NOTTE, step: 2 })).completedDay).toBe('2026-12-30');
    expect((await ny.courseProgress.put({ lessonId: 'primi-2', state: 'in-corso' }))).not.toHaveProperty('completedDay');
  });
  it('i record della versione 1 restano senza giorno anche se riscritti', async () => {
    const s = await open();
    await s.backupIO.replaceAll({
      profile: [], repertoires: [], cards: [], reviews: [], answers: [], games: [], mistakes: [], runs: [],
      puzzleAttempts: [{ ...attempt(), createdAt: NOTTE, updatedAt: NOTTE, deleted: false }],
      courseProgress: [{ lessonId: 'basi-1', state: 'completata', completedAt: NOTTE, createdAt: NOTTE, updatedAt: NOTTE, deleted: false }],
    });
    const [t] = await s.puzzleAttempts.list();
    expect(await s.puzzleAttempts.put(t!)).not.toHaveProperty('day');
    const [c] = await s.courseProgress.list();
    expect(await s.courseProgress.put(c!)).not.toHaveProperty('completedDay');
  });
  it('un istante illeggibile è un dato non valido, non un errore qualunque', async () => {
    const s = await open();
    await expect(s.reviews.add(review('ieri'))).rejects.toMatchObject({ code: 'dati-non-validi' });
    await expect(s.answers.add(answer('2026-13-40T00:00:00Z'))).rejects.toMatchObject({ code: 'dati-non-validi' });
  });
  it('validazione: al massimo un giorno dalla data UTC, anche a cavallo d’anno', () => {
    const r = { id: UUID, deviceId: UUID, ...review('2026-12-31T23:00:00Z') };
    for (const day of ['2026-12-30', '2026-12-31', '2027-01-01']) expect(validateReview({ ...r, day })).toEqual([]);
    for (const day of ['2026-12-29', '2027-01-02', '2026-02-30', 'oggi']) expect(validateReview({ ...r, day })).not.toEqual([]);
    const c = { lessonId: 'a', state: 'in-corso', createdAt: NOTTE, updatedAt: NOTTE, deleted: false };
    expect(validateCourseProgress({ ...c, completedDay: '2026-12-29' })).not.toEqual([]);
  });
});

describe('archivio runs e parole nuove', () => {
  it('solo aggiunte, in ordine di tempo, con i limiti', async () => {
    const s = await open();
    await s.runs.add(run({ id: uuid(), ts: '2026-12-29T12:00:00Z', game: 'giorno', ref: 'A:2026-12-29', marks: 'ggvxn', rival: 0 }));
    await s.runs.add(run({ ts: '2026-12-28T12:00:00Z' }));
    expect((await s.runs.list()).map((r) => r.game)).toEqual(['errore', 'giorno']);
    expect(await s.runs.count()).toBe(2);
    await expect(s.runs.add(run({ score: 99 }))).rejects.toBeDefined();
    expect((await s.runs.list())[0]!.score).toBe(12);
    for (const male of [{ marks: 'gz' }, { score: -1 }, { cat: '' }, { cat: 'x'.repeat(101) }, { end: 'boh' as never }, { game: 'A B' as never }, { nome: 'x' } as never]) {
      await expect(s.runs.add(run({ id: uuid(), ...male }))).rejects.toMatchObject({ code: 'dati-non-validi' });
    }
    const { day: _d, ...senza } = { ...(await s.runs.list())[0]! };
    expect(validateRun(senza)).not.toEqual([]); // il giorno è obbligatorio
  });
  it('tipi di risposta e giochi futuri accettati; risultati inventati no', () => {
    const a = { id: UUID, deviceId: UUID, ...answer() };
    expect(validateAnswer({ ...a, kind: 'duello-nuovo' })).toEqual([]);
    for (const kind of ['', 'Gara', 'x'.repeat(21), '-a', 3]) expect(validateAnswer({ ...a, kind })).not.toEqual([]);
    expect(validateAnswer({ ...a, result: 'quasi' })).not.toEqual([]);
    expect(validateRun({ ...run(), day: '2026-12-30', deviceId: UUID, game: 'gioco-futuro' })).toEqual([]);
  });
});

describe('profilo: preferenze aperte', () => {
  const p = (extra: object): unknown => ({ id: 'profile', createdAt: NOTTE, updatedAt: NOTTE, deleted: false, ...extra });
  it('chiavi e valori sconosciuti, id ignoti e doppioni: conservati dopo esporta e importa', async () => {
    const s = await open();
    const prefs = { lingua: 'en', voce: 'accesa', allenamento: 'maestro-sotto', maestro: 'gufo', 'novita-2030': 'qualcosa di nuovo', constructor: 'x' };
    const oggi = [{ id: 'riquadro-futuro', on: true }, { id: 'programma', on: true }, { id: 'programma', on: false }];
    await s.profile.put({ prefs, oggi });
    await s.answers.add({ ...answer(), kind: 'futuro' as never });
    await s.runs.add(run({ game: 'futuro' as never }));
    const x = await exportBackup(s, { now: NOW, app: APP });
    factory = new IDBFactory();
    const t = await open();
    await importBackup(t, x.text, { now: NOW });
    expect(await t.profile.get()).toMatchObject({ prefs, oggi });
    expect((await t.answers.list())[0]!.kind).toBe('futuro');
    expect(await t.runs.list()).toEqual(await s.runs.list());
    expect(await t.backupIO.snapshot()).toEqual(await s.backupIO.snapshot());
  });
  it('limiti', () => {
    const tante = (k: number) => Object.fromEntries(Array.from({ length: k }, (_, i) => [`k${i}`, 'v']));
    expect(validateProfile(p({ prefs: tante(40), oggi: [] }))).toEqual([]);
    expect(validateProfile(p({ prefs: { a: 'x'.repeat(60) } }))).toEqual([]);
    for (const male of [
      { prefs: tante(41) }, { prefs: { a: '' } }, { prefs: { a: 'x'.repeat(61) } }, { prefs: { a: 1 } }, { prefs: { A: 'x' } }, { prefs: { ['a'.repeat(31)]: 'x' } },
      { prefs: JSON.parse('{"__proto__":"x"}') as unknown }, { prefs: [] }, { oggi: {} }, { oggi: [{ id: 'a' }] }, { oggi: [{ id: 'A b', on: true }] },
      { oggi: [{ id: 'a', on: true, x: 1 }] }, { oggi: Array.from({ length: 41 }, () => ({ id: 'a', on: true })) }, { altro: 1 },
    ]) expect(validateProfile(p(male)), JSON.stringify(male)).not.toEqual([]);
  });
  it('`dailyGoal` rifiutato, dal profilo e da un backup', async () => {
    const s = await open();
    await expect(s.profile.put({ plan: { dailyGoal: 5 } as never })).rejects.toMatchObject({ code: 'dati-non-validi' });
    await s.profile.put({ plan: { minutes: 10 } });
    const b = structuredClone((await exportBackup(s, { now: NOW, app: APP })).backup);
    (b.stores.profile[0]!.plan as Record<string, unknown>)['dailyGoal'] = 5;
    b.sha256 = await hashOfBackup(b);
    await expect(parseBackup(JSON.stringify(b))).rejects.toMatchObject({ code: 'dati-non-validi' });
  });
});

describe('database di sviluppo dello schema 2 senza `runs` e con `dailyGoal`', () => {
  async function vecchio() {
    const db = await openDB(DB_NAME, 2, {
      upgrade(d) {
        for (const [name, keyPath] of Object.entries(STORE_KEYS)) {
          if (name === 'runs') continue;
          const st = d.createObjectStore(name, { keyPath });
          if (name === 'reviews') { st.createIndex('cardId', 'cardId'); st.createIndex('ts', 'ts'); }
        }
      },
    });
    await db.put('profile', { id: 'profile', createdAt: NOTTE, updatedAt: NOTTE, deleted: false, plan: { dailyGoal: 10, minutes: 20 } });
    db.close();
  }
  it('si apre, legge, salva, esporta e importa', async () => {
    await vecchio();
    const s = await open();
    const p = (await s.profile.get()) as Profile;
    expect(p.plan).toEqual({ minutes: 20 });
    await s.profile.put({ ...p, notation: 'lettere' });
    await s.recordReview(card(), review());
    expect(await s.runs.list()).toEqual([]);
    expect(await s.runs.count()).toBe(0);
    const x = await exportBackup(s, { now: NOW, app: APP });
    await importBackup(s, x.text, { now: NOW });
    expect(await s.reviews.count()).toBe(1);
  });
  it('un backup con gare non ci entra a metà: rifiutato, nulla cambia', async () => {
    const nuovo = await open();
    await nuovo.runs.add(run());
    const x = await exportBackup(nuovo, { now: NOW, app: APP });
    factory = new IDBFactory();
    globalThis.indexedDB = factory;
    await vecchio();
    const s = await open();
    const prima = await s.backupIO.snapshot();
    await expect(applyImport(s, x.backup, { now: NOW })).rejects.toMatchObject({ code: 'errore' });
    expect(await s.backupIO.snapshot()).toEqual(prima);
  });
});

describe('backup della versione 1 con una mossa cambiata', () => {
  it('entra senza perdere nulla, senza giorni inventati e senza gare', async () => {
    const testo = readFileSync(resolve(__dirname, 'fixtures/backup-v1-mossa-cambiata.json'), 'utf8');
    const v1 = (JSON.parse(testo) as { stores: Record<string, Record<string, unknown>[]> }).stores;
    const s = await open();
    await importBackup(s, testo, { now: NOW });
    const dopo = (await s.backupIO.snapshot()) as unknown as Record<string, Record<string, unknown>[]>;
    const per = (a: Record<string, unknown>[]) => [...a].sort((x, y) => String(x['id'] ?? x['lessonId']).localeCompare(String(y['id'] ?? y['lessonId'])));
    for (const name of ['cards', 'reviews', 'puzzleAttempts', 'courseProgress']) expect(per(dopo[name]!)).toEqual(per(v1[name]!));
    // Profilo e repertori cambiano forma: si confronta campo per campo (via `level` e `proposalId`, entra `treeId`).
    const senza = (o: Record<string, unknown>, ...campi: string[]) => Object.fromEntries(Object.entries(o).filter(([k]) => !campi.includes(k)));
    const profilo = v1['profile']!.map((p) => senza(p, 'level'));
    expect(profilo).toEqual([expect.objectContaining({ color: 'w', notation: 'simboli', plan: { dailyNew: 15, dailyReviews: 100 }, explanation: 'base' })]);
    expect(dopo['profile']).toEqual(profilo);
    expect(v1['repertoires']![0]!['choices']).toHaveLength(2);
    expect(per(dopo['repertoires']!)).toEqual(per(v1['repertoires']!.map((r) => ({ ...senza(r, 'level', 'proposalId'), treeId: 'w-king-s-knight-opening' }))));
    expect(dopo['runs']).toEqual([]);
  });
});
