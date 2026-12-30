import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createFsrsScheduler } from '../core/srs';
import { BACKUP_MAX_BYTES, BackupError, hashOfBackup, applyImport, backupReminderDue, canonicalJson, exportBackup, importBackup, isBackupReminderDue, markBackupDone, openStorage, parseBackup, previewImport, sha256Hex } from './index';
import type { Storage } from './index';

const KEY = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const sched = createFsrsScheduler();
const BACKUP_REMINDER_DAYS = 7; // il valore di core/params: i test di storage non importano core/params
const NOW = new Date('2026-12-18T10:00:00Z');
const APP = { version: '1.0.0', dataVersion: 'd1' };
let n = 0;
const uuid = () => `00000000-0000-4000-8000-${String(++n).padStart(12, '0')}`;
const fresh = () => openStorage({ factory: new IDBFactory(), now: () => NOW, newId: uuid });
const rev = (cardId: string, ts: string) => ({ cardId, ts, rating: 3 as const, answerUci: 'e2e4', correct: true, hintUsed: false, ms: 1500 });
async function fill(s: Storage, cardId = `w:${KEY}`, ts = '2026-12-18T09:00:00Z') {
  await s.profile.put({ color: 'w' });
  await s.recordReview(sched.newCard(cardId, 'e2e4', NOW), rev(cardId, ts));
}
const snap = (s: Storage) => s.backupIO.snapshot();
const code = (p: Promise<unknown>) => p.then(() => 'ok', (e: unknown) => (e instanceof BackupError ? e.code : `altro:${String(e)}`));
const reseal = async (b: { sha256: string }) => { b.sha256 = await hashOfBackup(b); };

beforeEach(() => { n = 0; });

describe('esportazione', () => {
  it('formato SPEC 3.14, nome del file con la data locale e hash del JSON canonico', async () => {
    const s = await fresh(); await fill(s);
    const x = await exportBackup(s, { now: NOW, app: APP, timeZone: 'Europe/Rome' });
    expect(x.filename).toBe('scacchi-aperture-backup-2026-12-18.json');
    const b = JSON.parse(x.text);
    expect(b).toMatchObject({ format: 'scacchi-aperture-backup', formatVersion: 2, exportedAt: '2026-12-18T10:00:00.000Z', app: APP, deviceId: s.deviceId });
    expect(Object.keys(b.stores)).toEqual(['profile', 'repertoires', 'cards', 'reviews', 'puzzleAttempts', 'courseProgress', 'answers', 'games', 'mistakes', 'runs']);
    expect(b.stores.cards).toHaveLength(1);
    expect(b.sha256).toBe(await hashOfBackup(b));
    expect(await x.blob.text()).toBe(x.text);
  });
  it('il nome del file usa il giorno locale (23:30 UTC è già il giorno dopo a Roma, ancora oggi a New York)', async () => {
    const s = await fresh();
    const t = new Date('2026-12-18T23:30:00Z');
    expect((await exportBackup(s, { now: t, app: APP, timeZone: 'Europe/Rome' })).filename).toContain('2026-12-19');
    expect((await exportBackup(s, { now: t, app: APP, timeZone: 'America/New_York' })).filename).toContain('2026-12-18');
  });
  it('canonicalJson: chiavi ordinate, undefined omesso', () => {
    expect(canonicalJson({ b: 1, a: { d: undefined, c: [2, { z: 1, y: 2 }] } })).toBe('{"a":{"c":[2,{"y":2,"z":1}]},"b":1}');
  });
  it('non esporta i cancellati? Li esporta (cancellazione logica) e non esporta meta', async () => {
    const s = await fresh(); await fill(s);
    await s.cards.softDelete(`w:${KEY}`);
    const b = JSON.parse((await exportBackup(s, { now: NOW, app: APP })).text);
    expect(b.stores.cards[0].deleted).toBe(true);
    expect(b.stores.meta).toBeUndefined();
  });
});

describe('esportazione e importazione: giro completo', () => {
  it('i dati tornano identici su un dispositivo vuoto, con anteprima', async () => {
    const a = await fresh(); await fill(a);
    const x = await exportBackup(a, { now: NOW, app: APP });
    const b = await fresh();
    const parsed = await parseBackup(x.blob);
    const pv = await previewImport(b, parsed);
    expect(pv.incoming).toMatchObject({ cards: 1, reviews: 1, profile: 1 });
    expect(pv.current).toMatchObject({ cards: 0, reviews: 0 });
    expect(pv.sameDevice).toBe(false);
    expect(pv.losesNewerReviews).toBe(false);
    await applyImport(b, parsed, { now: NOW });
    expect(await snap(b)).toEqual(await snap(a));
    expect((await b.meta.get()).lastBackupAt).toBe(NOW.toISOString());
  });
  it('l\'importazione sostituisce i dati (non li fonde) e avvisa se si perdono ripassi più recenti', async () => {
    const a = await fresh(); await fill(a, `w:${KEY}`, '2026-12-01T09:00:00Z');
    const x = await exportBackup(a, { now: NOW, app: APP });
    const b = await fresh(); await fill(b, `b:${KEY}`, '2026-12-17T09:00:00Z');
    const parsed = await parseBackup(x.text);
    expect((await previewImport(b, parsed)).losesNewerReviews).toBe(true);
    await importBackup(b, x.text, { now: NOW });
    expect((await b.cards.list()).map((c) => c.id)).toEqual([`w:${KEY}`]);
    expect(await b.reviews.count()).toBe(1);
  });
});

describe('importazione rifiutata: i dati esistenti restano intatti', () => {
  let s: Storage; let good: ReturnType<typeof JSON.parse>; let before: unknown;
  beforeEach(async () => {
    const a = await fresh(); await fill(a, `b:${KEY}`);
    good = JSON.parse((await exportBackup(a, { now: NOW, app: APP })).text);
    s = await fresh(); await fill(s); before = await snap(s);
  });
  const tryImport = async (text: string) => { const c = await code(importBackup(s, text, { now: NOW })); expect(await snap(s)).toEqual(before); return c; };

  it('file non JSON', async () => { expect(await tryImport('questo non è json {')).toBe('non-json'); });
  it('JSON ma non un backup', async () => {
    expect(await tryImport('[1,2]')).toBe('formato');
    expect(await tryImport(JSON.stringify({ ...good, format: 'altro' }))).toBe('formato');
  });
  it('hash sbagliato (contenuto modificato)', async () => {
    good.stores.cards[0].due = '2030-01-01T00:00:00.000Z';
    expect(await tryImport(JSON.stringify(good))).toBe('hash');
  });
  it('cambiare deviceId, exportedAt o app dà hash', async () => {
    expect(await tryImport(JSON.stringify({ ...good, deviceId: '11111111-1111-4111-8111-111111111111' }))).toBe('hash');
    expect(await tryImport(JSON.stringify({ ...good, exportedAt: '2020-01-01T00:00:00.000Z' }))).toBe('hash');
    expect(await tryImport(JSON.stringify({ ...good, app: { ...good.app, version: 'x' } }))).toBe('hash');
  });
  it('file troppo grande: rifiutato prima di leggerlo', async () => {
    expect(await tryImport('x'.repeat(BACKUP_MAX_BYTES + 1))).toBe('troppo-grande');
    const big = { size: BACKUP_MAX_BYTES + 1, text: () => { throw new Error('letto'); } } as unknown as Blob;
    expect(await code(importBackup(s, big, { now: NOW }))).toBe('troppo-grande');
    expect(await snap(s)).toEqual(before);
  });
  it('migrazione iniettata: applicata dopo il controllo dell\'hash', async () => {
    const vecchio = { ...good, campoVecchio: 1 }; await reseal(vecchio);
    expect(await code(parseBackup(JSON.stringify(vecchio)))).toBe('dati-non-validi');
    const m = vi.fn((r: Record<string, unknown>) => { const { campoVecchio: _c, ...resto } = r; return resto; });
    const parsed = await parseBackup(JSON.stringify(vecchio), { migrations: { 2: m }, currentVersion: 3 });
    expect(m).toHaveBeenCalledTimes(1);
    expect(parsed.stores).toEqual(good.stores);
  });
  it('migrazione mancante: formato', async () => {
    expect(await code(parseBackup(JSON.stringify(good), { migrations: {}, currentVersion: 3 }))).toBe('formato');
  });
  it('hash di un altro file', async () => { expect(await tryImport(JSON.stringify({ ...good, sha256: 'a'.repeat(64) }))).toBe('hash'); });
  it('versione futura', async () => {
    const e = await importBackup(s, JSON.stringify({ ...good, formatVersion: 3 }), { now: NOW }).catch((x: unknown) => x);
    expect((e as BackupError).code).toBe('versione-futura');
    expect((e as BackupError).message).toContain('versione più nuova');
    expect(await snap(s)).toEqual(before);
  });
  it('record non validi (hash coerente): voto 9', async () => {
    good.stores.reviews[0].rating = 9; await reseal(good);
    expect(await tryImport(JSON.stringify(good))).toBe('dati-non-validi');
  });
  it('record non validi: chiave EPD, data e UUID', async () => {
    const g1 = structuredClone(good); g1.stores.cards[0].id = 'w:non-una-posizione'; await reseal(g1);
    const g2 = structuredClone(good); g2.stores.cards[0].due = 'ieri'; await reseal(g2);
    const g3 = structuredClone(good); g3.stores.reviews[0].id = 'x'; await reseal(g3);
    for (const g of [g1, g2, g3]) expect(await tryImport(JSON.stringify(g))).toBe('dati-non-validi');
  });
  it('campo mancante e store mancante', async () => {
    const g1 = structuredClone(good); delete g1.stores.cards; await reseal(g1);
    expect(await tryImport(JSON.stringify(g1))).toBe('dati-non-validi');
    expect(await tryImport(JSON.stringify({ ...good, stores: undefined }))).toBe('dati-non-validi');
  });
  it('identificativi doppi', async () => {
    good.stores.cards.push(good.stores.cards[0]); await reseal(good);
    expect(await tryImport(JSON.stringify(good))).toBe('dati-non-validi');
  });
  it('un record rifiutato a metà scrittura annulla tutto (una sola transazione)', async () => {
    const parsed = await parseBackup(JSON.stringify(good));
    const orig = IDBObjectStore.prototype.put; let calls = 0;
    const spy = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (this: IDBObjectStore, ...a: Parameters<IDBObjectStore['put']>) {
      if (++calls === 2) throw new DOMException('boom', 'DataError');
      return orig.apply(this, a);
    });
    const c = await applyImport(s, parsed, { now: NOW }).then(() => 'ok', (e: unknown) => (e as { code?: string }).code);
    spy.mockRestore();
    expect(c).toBe('errore');
    expect(await snap(s)).toEqual(before);
    expect((await s.meta.get()).lastBackupAt).toBeUndefined();
  });
  it('applyImport rivalida: un oggetto manomesso dopo l\'analisi non viene scritto', async () => {
    const parsed = await parseBackup(JSON.stringify(good));
    (parsed.stores.reviews[0] as { rating: number }).rating = 7;
    expect(await code(applyImport(s, parsed, { now: NOW }))).toBe('dati-non-validi');
    expect(await snap(s)).toEqual(before);
  });
});

describe('promemoria del backup', () => {
  const base = { now: new Date('2026-12-18T10:00:00Z'), reviewCount: 3, timeZone: 'Europe/Rome', reminderDays: BACKUP_REMINDER_DAYS };
  it('non scatta senza ripassi', () => {
    expect(isBackupReminderDue({ ...base, reviewCount: 0 })).toBe(false);
    expect(isBackupReminderDue({ ...base, reviewCount: 0, lastBackupAt: '2020-01-01T00:00:00Z' })).toBe(false);
  });
  it('scatta se non c\'è mai stato un backup e c\'è almeno un ripasso', () => {
    expect(isBackupReminderDue({ ...base, reviewCount: 1 })).toBe(true);
    expect(isBackupReminderDue({ ...base, lastBackupAt: 'non è una data' })).toBe(true);
  });
  it('scatta dopo 7 giorni, non dopo 6', () => {
    expect(isBackupReminderDue({ ...base, lastBackupAt: '2026-12-12T10:00:00Z' })).toBe(false);
    expect(isBackupReminderDue({ ...base, lastBackupAt: '2026-12-11T10:00:00Z' })).toBe(true);
    expect(isBackupReminderDue({ ...base, lastBackupAt: '2026-12-01T10:00:00Z' })).toBe(true);
  });
  it('conta giorni di calendario locale: 6 giorni e 23 ore non bastano, 6 giorni e 2 minuti a cavallo di mezzanotte sì', () => {
    // Roma = UTC+1 in dicembre. Backup il 11 alle 22:59 locale; adesso il 18 alle 00:01 locale: 6 giorni e 1 ora, ma 7 giorni di calendario.
    expect(isBackupReminderDue({ ...base, now: new Date('2026-12-17T23:01:00Z'), lastBackupAt: '2026-12-11T21:59:00Z' })).toBe(true);
    // Stesso istante, ma a Lisbona (UTC+0) il giorno locale è il 17 e il 11: 6 giorni.
    expect(isBackupReminderDue({ ...base, timeZone: 'Europe/Lisbon', now: new Date('2026-12-17T23:01:00Z'), lastBackupAt: '2026-12-11T21:59:00Z' })).toBe(false);
  });
  it('regge il cambio dell\'ora legale', () => {
    // Roma: 2026-03-29 è il passaggio a ora legale. Backup il 25 marzo, adesso il 1 aprile: 7 giorni.
    expect(isBackupReminderDue({ ...base, now: new Date('2026-04-01T08:00:00Z'), lastBackupAt: '2026-03-25T08:00:00Z' })).toBe(true);
    expect(isBackupReminderDue({ ...base, now: new Date('2026-03-31T08:00:00Z'), lastBackupAt: '2026-03-25T08:00:00Z' })).toBe(false);
  });
  it('un backup nel futuro (orologio spostato) non fa scattare nulla', () => {
    expect(isBackupReminderDue({ ...base, lastBackupAt: '2027-01-01T00:00:00Z' })).toBe(false);
  });
  it('dall\'archivio: dopo markBackupDone il promemoria si spegne e dopo 7 giorni riscatta', async () => {
    const s = await fresh(); await fill(s);
    expect(await backupReminderDue(s, NOW, 'Europe/Rome', BACKUP_REMINDER_DAYS)).toBe(true);
    await markBackupDone(s, NOW);
    expect(await backupReminderDue(s, NOW, 'Europe/Rome', BACKUP_REMINDER_DAYS)).toBe(false);
    expect(await backupReminderDue(s, new Date('2026-12-25T10:00:00Z'), 'Europe/Rome', BACKUP_REMINDER_DAYS)).toBe(true);
  });
});

describe('avviso «perderesti dati più recenti»: tutti gli archivi con date', () => {
  const DOPO = '2026-12-19T09:00:00.000Z';
  const casi: [string, (s: Storage) => Promise<unknown>][] = [
    ['puzzle', (s) => s.puzzleAttempts.put({ id: uuid(), puzzleId: 'p', ts: DOPO, solved: true, firstTry: true, ms: 1 })],
    ['risposte', (s) => s.answers.add({ ts: DOPO, kind: 'gara', run: uuid(), item: `r:w:${KEY}`, answerUci: 'e2e4', result: 'giusta', ms: 1 })],
    ['gare', (s) => s.runs.add({ id: uuid(), ts: DOPO, game: 'errore', cat: 'errore:0k3', score: 1, total: 1, ms: 1, end: 'errore' })],
    ['lezioni', (s) => s.courseProgress.put({ lessonId: 'primi-1', state: 'completata', completedAt: DOPO })],
    ['partite', (s) => s.games.put({ id: 'lichess:abcd1234', source: 'lichess', moves: ['e2e4'], result: '*', myColor: 'w', createdAt: DOPO, updatedAt: DOPO, deleted: false })],
  ];
  it.each(casi)('%s più recenti sul dispositivo', async (_nome, aggiungi) => {
    const a = await fresh(); await fill(a);
    const { backup } = await exportBackup(a, { now: NOW, app: APP });
    expect((await previewImport(a, backup)).losesNewerReviews).toBe(false);
    await aggiungi(a);
    const pv = await previewImport(a, backup);
    expect(pv.losesNewerReviews).toBe(true);
    expect(pv.currentLastReview).toBe(DOPO);
  });
  it('un archivio più recente nel file non copre i ripassi più recenti sul dispositivo', async () => {
    const a = await fresh(); await fill(a, `w:${KEY}`, '2026-12-01T09:00:00Z');
    await a.puzzleAttempts.put({ id: uuid(), puzzleId: 'p', ts: DOPO, solved: true, firstTry: true, ms: 1 });
    const { backup } = await exportBackup(a, { now: NOW, app: APP });
    const b = await fresh(); await fill(b, `b:${KEY}`, '2026-12-10T09:00:00Z');
    expect((await previewImport(b, backup)).losesNewerReviews).toBe(true);
  });
});
