// Backup esportabile e importabile (SPEC 3.14). Nessun DOM: si lavora con testo e Blob; download e scelta del file sono dell'interfaccia.
// SHA-256 con `crypto.subtle` (Node 22 e browser). Il tempo entra come parametro.
import { BACKUP_FORMAT, BACKUP_FORMAT_VERSION, BACKUP_STORES, validateBackup } from '../core/model';
import type { Backup } from '../core/model/types';
import { localDay } from '../core/srs/day';
import type { BackupStores, Storage } from './db';

export const BACKUP_ERROR_CODES = ['non-json', 'formato', 'versione-futura', 'hash', 'dati-non-validi', 'troppo-grande'] as const;
export type BackupErrorCode = (typeof BACKUP_ERROR_CODES)[number];
const MESSAGES: Record<BackupErrorCode, string> = {
  'non-json': 'Il file non è un backup: non si riesce a leggerlo. Non è stato cambiato nulla.',
  'formato': 'Il file non è un backup di questa app. Non è stato cambiato nulla.',
  'versione-futura': 'Il backup è stato creato da una versione più nuova dell\'app. Aggiorna l\'app e riprova: non è stato cambiato nulla.',
  'hash': 'Il file è rovinato o è stato modificato (il controllo di integrità non torna). Non è stato cambiato nulla.',
  'dati-non-validi': 'Il backup contiene dati non validi. Non è stato cambiato nulla.',
  'troppo-grande': 'Il file è troppo grande per essere un backup di questa app (oltre 50 MB). Non è stato cambiato nulla.',
};
export class BackupError extends Error {
  readonly code: BackupErrorCode;
  readonly details: readonly string[];
  constructor(code: BackupErrorCode, details: readonly string[] = []) {
    super(MESSAGES[code]);
    this.name = 'BackupError';
    this.code = code;
    this.details = details;
  }
}

/** JSON canonico: chiavi in ordine alfabetico a ogni livello, nessuno spazio, proprietà `undefined` omesse. */
export function canonicalJson(v: unknown): string {
  if (v === null || typeof v !== 'object') return JSON.stringify(v) ?? 'null';
  if (Array.isArray(v)) return `[${v.map((x) => canonicalJson(x === undefined ? null : x)).join(',')}]`;
  const o = v as Record<string, unknown>;
  const parts: string[] = [];
  for (const k of Object.keys(o).sort()) if (o[k] !== undefined) parts.push(`${JSON.stringify(k)}:${canonicalJson(o[k])}`);
  return `{${parts.join(',')}}`;
}

export async function sha256Hex(text: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
/** Dimensione massima accettata in importazione (DA RIVEDERE, V1-031). Costante qui perché `storage` non importa `core/params`. */
export const BACKUP_MAX_BYTES = 50 * 1024 * 1024;
/** Hash del backup intero in forma canonica, escluso solo il campo `sha256`. */
export const hashOfBackup = (b: object) => {
  const { sha256: _omit, ...rest } = b as Record<string, unknown>;
  return sha256Hex(canonicalJson(rest));
};

const STORE_ID: Record<(typeof BACKUP_STORES)[number], string> = { profile: 'id', repertoires: 'id', cards: 'id', reviews: 'id', puzzleAttempts: 'id', courseProgress: 'lessonId' };
const sortStores = (s: BackupStores): BackupStores => {
  const out: Record<string, unknown[]> = {};
  for (const n of BACKUP_STORES) {
    const k = STORE_ID[n];
    out[n] = [...(s[n] as unknown as Record<string, string>[])].sort((a, b) => (a[k]! < b[k]! ? -1 : a[k]! > b[k]! ? 1 : 0));
  }
  return out as unknown as BackupStores;
};

export interface ExportOptions {
  now: Date;
  app: { version: string; dataVersion: string };
  /** Fuso IANA per la data nel nome del file. Predefinito: quello del dispositivo. */
  timeZone?: string;
}
export interface ExportedBackup { filename: string; text: string; blob: Blob; backup: Backup }

/** Crea il backup dei dati dell'utente (non esporta `meta` né `treeCache`). Non segna il backup come fatto: lo fa `markBackupDone` quando il file è stato salvato. */
export async function exportBackup(storage: Storage, o: ExportOptions): Promise<ExportedBackup> {
  const stores = sortStores(await storage.backupIO.snapshot());
  const body: Omit<Backup, 'sha256'> = {
    format: BACKUP_FORMAT, formatVersion: BACKUP_FORMAT_VERSION, exportedAt: o.now.toISOString(),
    app: { version: o.app.version, dataVersion: o.app.dataVersion }, deviceId: storage.deviceId, stores,
  };
  const backup: Backup = { ...body, sha256: await hashOfBackup(body) };
  const tz = o.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  const text = JSON.stringify(backup);
  return { filename: `scacchi-aperture-backup-${localDay(o.now, tz)}.json`, text, blob: new Blob([text], { type: 'application/json' }), backup };
}

/** Da chiamare quando l'utente ha salvato il file: azzera il promemoria. */
export async function markBackupDone(storage: Storage, now: Date): Promise<void> {
  await storage.meta.update({ lastBackupAt: now.toISOString() });
}

/** Migrazioni del formato: `BACKUP_MIGRATIONS[v]` porta un backup dalla versione v alla v+1 (ora esiste solo la 1). */
export const BACKUP_MIGRATIONS: Readonly<Record<number, (raw: Record<string, unknown>) => Record<string, unknown>>> = {};

/** Passi 1-4 dell'importazione. Non scrive nulla. */
export interface ParseOptions {
  /** Migrazioni da usare al posto di `BACKUP_MIGRATIONS` (per i test). */
  migrations?: typeof BACKUP_MIGRATIONS;
  /** Versione attuale del formato al posto di `BACKUP_FORMAT_VERSION` (per i test). */
  currentVersion?: number;
}
export async function parseBackup(input: string | Blob, opts: ParseOptions = {}): Promise<Backup> {
  const migrations = opts.migrations ?? BACKUP_MIGRATIONS;
  const current = opts.currentVersion ?? BACKUP_FORMAT_VERSION;
  if ((typeof input === 'string' ? input.length : input.size) > BACKUP_MAX_BYTES) throw new BackupError('troppo-grande');
  let raw: unknown;
  try {
    raw = JSON.parse(typeof input === 'string' ? input : await input.text());
  } catch { throw new BackupError('non-json'); }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) throw new BackupError('formato');
  let o = raw as Record<string, unknown>;
  if (o['format'] !== BACKUP_FORMAT) throw new BackupError('formato');
  const v = o['formatVersion'];
  if (typeof v !== 'number' || !Number.isInteger(v) || v < 1) throw new BackupError('formato');
  if (v > current) throw new BackupError('versione-futura');
  // Il controllo di integrità riguarda il contenuto com'è nel file, quindi prima delle migrazioni.
  if (typeof o['sha256'] === 'string' && typeof o['stores'] === 'object' && o['stores'] !== null) {
    if ((await hashOfBackup(o)) !== o['sha256']) throw new BackupError('hash');
  }
  for (let from = v; from < current; from++) {
    const m = migrations[from];
    if (!m) throw new BackupError('formato');
    o = { ...m(o), formatVersion: from + 1 };
  }
  if (current !== BACKUP_FORMAT_VERSION) o = { ...o, formatVersion: BACKUP_FORMAT_VERSION }; // solo test: dopo le migrazioni il file è nel formato attuale
  const errs = validateBackup(o);
  if (errs.length) throw new BackupError('dati-non-validi', errs.slice(0, 5).map((e) => `${e.path}: ${e.reason}`));
  return o as unknown as Backup;
}

export type StoreCounts = Record<(typeof BACKUP_STORES)[number], number>;
export interface ImportPreview {
  exportedAt: string;
  appVersion: string;
  sameDevice: boolean;
  /** Record (cancellati logici esclusi) che verranno scritti / che ci sono ora e verranno sostituiti. */
  incoming: StoreCounts;
  current: StoreCounts;
  /** Ultimo ripasso nel file e sul dispositivo (ISO), se ce ne sono. */
  incomingLastReview?: string;
  currentLastReview?: string;
  /** Vero se sul dispositivo ci sono ripassi più recenti di tutti quelli del file: l'import li perderebbe. */
  losesNewerReviews: boolean;
}
const countOf = (s: BackupStores): StoreCounts => Object.fromEntries(BACKUP_STORES.map((n) => [n, (s[n] as { deleted?: boolean }[]).filter((r) => !r.deleted).length])) as StoreCounts;
const lastTs = (s: BackupStores) => s.reviews.reduce<string | undefined>((m, r) => (m === undefined || r.ts > m ? r.ts : m), undefined);

/** Passo 5: cosa verrà sostituito. Non scrive nulla. */
export async function previewImport(storage: Storage, backup: Backup): Promise<ImportPreview> {
  const cur = await storage.backupIO.snapshot();
  const inL = lastTs(backup.stores), curL = lastTs(cur);
  return {
    exportedAt: backup.exportedAt, appVersion: backup.app.version, sameDevice: backup.deviceId === storage.deviceId,
    incoming: countOf(backup.stores), current: countOf(cur),
    ...(inL ? { incomingLastReview: inL } : {}), ...(curL ? { currentLastReview: curL } : {}),
    losesNewerReviews: curL !== undefined && (inL === undefined || curL > inL),
  };
}

/** Passo 6: sostituisce i dati in una sola transazione. Rivalida prima di scrivere; se qualcosa fallisce, i dati esistenti restano intatti. */
export async function applyImport(storage: Storage, backup: Backup, o: { now: Date }): Promise<void> {
  const errs = validateBackup(backup);
  if (errs.length) throw new BackupError('dati-non-validi', errs.slice(0, 5).map((e) => `${e.path}: ${e.reason}`));
  await storage.backupIO.replaceAll(backup.stores, { lastBackupAt: o.now.toISOString() });
}

/** Comodo per chi non mostra l'anteprima: passi 1-4 e 6. */
export async function importBackup(storage: Storage, input: string | Blob, o: { now: Date } & ParseOptions): Promise<Backup> {
  const backup = await parseBackup(input, { ...(o.migrations ? { migrations: o.migrations } : {}), ...(o.currentVersion ? { currentVersion: o.currentVersion } : {}) });
  await applyImport(storage, backup, o);
  return backup;
}

export interface ReminderInput {
  now: Date;
  /** `meta.lastBackupAt` (ISO), se c'è. */
  lastBackupAt?: string;
  /** Numero di ripassi registrati. */
  reviewCount: number;
  timeZone: string;
  /** Giorni di attesa: chi chiama passa `BACKUP_REMINDER_DAYS` di `core/params` (`storage` non importa `core/params`). */
  reminderDays: number;
}
const dayNumber = (d: string) => { const [y, m, dd] = d.split('-').map(Number); return Date.UTC(y!, m! - 1, dd!) / 86_400_000; };

/**
 * Promemoria (SPEC 3.13): dovuto se c'è almeno un ripasso e sono passati almeno `reminderDays` (7) giorni di calendario locale
 * dall'ultimo backup (o non c'è mai stato un backup). Un `lastBackupAt` illeggibile conta come "mai".
 */
export function isBackupReminderDue(i: ReminderInput): boolean {
  if (i.reviewCount < 1) return false;
  if (!i.lastBackupAt) return true;
  const t = new Date(i.lastBackupAt);
  if (Number.isNaN(t.getTime())) return true;
  return dayNumber(localDay(i.now, i.timeZone)) - dayNumber(localDay(t, i.timeZone)) >= i.reminderDays;
}
/** Come `isBackupReminderDue`, leggendo i dati dall'archivio. */
export async function backupReminderDue(storage: Storage, now: Date, timeZone: string, reminderDays: number): Promise<boolean> {
  const [m, n] = await Promise.all([storage.meta.get(), storage.reviews.count()]);
  return isBackupReminderDue({ now, ...(m.lastBackupAt ? { lastBackupAt: m.lastBackupAt } : {}), reviewCount: n, timeZone, reminderDays });
}
