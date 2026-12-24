// Caricamento del contesto di `npm run validate`: elenco dei file, lettura dei JSON, registro delle fonti.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { registryFrom, validateSourcesFile } from '../../../src/core/model';
import type { SourceRef } from '../../../src/core/model';
import type { Contesto, LetturaJson, OrigineRegistro } from './tipi';

/** Dove sta il registro delle fonti pubblicato (lo scrive `data:bundle`). */
export const REGISTRO_PUBBLICO = 'public/data/sources.json';
/** Registro di lavoro della pipeline: solo in locale, mai in CI. */
export const REGISTRO_CACHE = '.cache/fonti/sources.json';
const CARTELLE = ['public/data', 'data/manual'];

const MAGIC_GZIP = [0x1f, 0x8b];
const eGzip = (b: Buffer): boolean => b.length >= 2 && b[0] === MAGIC_GZIP[0] && b[1] === MAGIC_GZIP[1];

function elenca(radice: string, rel: string, out: string[]): void {
  const dir = join(radice, rel);
  if (!existsSync(dir)) return;
  for (const nome of readdirSync(dir).sort()) {
    const r = `${rel}/${nome}`;
    if (statSync(join(radice, r)).isDirectory()) elenca(radice, r, out);
    else out.push(r);
  }
}

/** Registro da una lista di fonti: prende solo le voci con un id testuale (le altre le segnala lo schema). */
function registroDa(sources: unknown): Record<string, SourceRef> {
  if (!Array.isArray(sources)) return {};
  const ok = sources.filter((s): s is SourceRef => typeof s === 'object' && s !== null && typeof (s as { id?: unknown }).id === 'string');
  return registryFrom(ok);
}

/** Legge un file JSON (gzip se `.gz`). Ogni errore diventa un motivo, mai un'eccezione. */
function decodificaJson(leggiGrezzo: (rel: string) => Buffer, rel: string): LetturaJson {
  let buf: Buffer;
  try {
    buf = leggiGrezzo(rel);
  } catch (e) {
    return { ok: false, motivo: `file illeggibile: ${(e as Error).message.slice(0, 120)}` };
  }
  if (rel.endsWith('.gz')) {
    if (!eGzip(buf)) return { ok: false, motivo: 'il file ha estensione .gz ma non è compresso gzip' };
    try {
      buf = gunzipSync(buf);
    } catch (e) {
      return { ok: false, motivo: `gzip non valido: ${(e as Error).message.slice(0, 120)}` };
    }
  }
  try {
    return { ok: true, valore: JSON.parse(buf.toString('utf8')) as unknown };
  } catch (e) {
    return { ok: false, motivo: `JSON non valido: ${(e as Error).message.slice(0, 120)}` };
  }
}

/**
 * Carica il contesto. Senza `locale` la validazione è severa: il registro in `.cache/` non si usa mai.
 * Con `locale` (solo sviluppo, `npm run validate -- --locale`) il registro di lavoro si legge da `.cache/`, fuori dalla CI.
 */
export function caricaContesto(opz: { radice: string; env?: NodeJS.ProcessEnv; locale?: boolean; profondo?: boolean }): Contesto {
  const locale = opz.locale === true;
  const profondo = opz.profondo === true;
  const env = opz.env ?? process.env;
  const radice = opz.radice;
  const ci = Boolean(env['CI']) && env['CI'] !== 'false' && env['CI'] !== '0';
  const tokenRaw = env['LICHESS_TOKEN']?.trim();
  const tokenLichess = tokenRaw ? tokenRaw : undefined;

  const file: string[] = [];
  for (const c of CARTELLE) elenca(radice, c, file);

  const byteMap = new Map<string, number>();
  const cacheJson = new Map<string, LetturaJson>();
  const leggiGrezzo = (rel: string): Buffer => readFileSync(join(radice, rel));
  const byte = (rel: string): number => {
    let n = byteMap.get(rel);
    if (n === undefined) {
      n = statSync(join(radice, rel)).size;
      byteMap.set(rel, n);
    }
    return n;
  };
  const leggiJson = (rel: string): LetturaJson => {
    const memo = cacheJson.get(rel);
    if (memo) return memo;
    const r = decodificaJson(leggiGrezzo, rel);
    cacheJson.set(rel, r);
    return r;
  };

  // Registro delle fonti: pubblicato, altrimenti (solo in locale) quello di lavoro, altrimenti assente.
  let registro: Record<string, SourceRef> = {};
  let registroOrigine: OrigineRegistro = 'assente';
  let registroPercorso = REGISTRO_PUBBLICO;
  const registroErrori: string[] = [];
  const registroInCache = existsSync(join(radice, REGISTRO_CACHE));
  if (existsSync(join(radice, REGISTRO_PUBBLICO))) {
    registroOrigine = 'public';
    const l = leggiJson(REGISTRO_PUBBLICO);
    if (l.ok && typeof l.valore === 'object' && l.valore !== null) registro = registroDa((l.valore as { sources?: unknown }).sources);
  } else if (locale && !ci && registroInCache) {
    registroOrigine = 'cache';
    registroPercorso = REGISTRO_CACHE;
    const l = leggiJson(REGISTRO_CACHE);
    if (!l.ok) registroErrori.push(l.motivo);
    else {
      for (const e of validateSourcesFile(l.valore)) registroErrori.push(`${e.path}: ${e.reason}`);
      registro = registroDa((l.valore as { sources?: unknown }).sources);
    }
  }

  // Id delle aperture: serve al controllo dei riferimenti nelle posizioni (V3).
  let idAperture: Set<string> | undefined;
  const rigaAperture = 'public/data/openings.json.gz';
  if (existsSync(join(radice, rigaAperture))) {
    const l = leggiJson(rigaAperture);
    if (l.ok && typeof l.valore === 'object' && l.valore !== null && Array.isArray((l.valore as { openings?: unknown }).openings)) {
      idAperture = new Set(
        ((l.valore as { openings: unknown[] }).openings).flatMap((o) => (typeof o === 'object' && o !== null && typeof (o as { id?: unknown }).id === 'string' ? [(o as { id: string }).id] : [])),
      );
    }
  }

  return {
    radice,
    ci,
    tokenLichess,
    file,
    byte,
    leggiGrezzo,
    leggiJson,
    esiste: (rel) => existsSync(join(radice, rel)),
    registro,
    registroOrigine,
    registroPercorso,
    registroErrori,
    registroInCache,
    locale,
    profondo,
    idAperture,
  };
}

/** SHA-256 esadecimale di un buffer. */
export const sha256 = (b: Buffer): string => createHash('sha256').update(b).digest('hex');
