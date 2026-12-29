// Lettura dei file già scritti in public/data (per data:spiegazioni e data:schede).
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { leggiAlberiExtra } from './fasce-extra';
import type { Level, RepertoireTree, Opening, OpeningsFile, PlanRecord, PlansFile, PositionBucketFile, PositionRecord, Principle, RepertoireFile } from '../../src/core/model';

const leggi = <T>(p: string): T => JSON.parse(gunzipSync(readFileSync(p)).toString('utf8')) as T;
const nomiJson = (cartella: string, re: RegExp): string[] => (existsSync(cartella) ? readdirSync(cartella).filter((n) => re.test(n)).sort() : []);

export const leggiAperture = (cartella: string): Opening[] => leggi<OpeningsFile>(join(cartella, 'openings.json.gz')).openings;
export function leggiRepertori(cartella: string): { level: Level; file: RepertoireFile }[] {
  return nomiJson(join(cartella, 'rep'), /^[1-5]\.json\.gz$/).map((n) => {
    const file = leggi<RepertoireFile>(join(cartella, 'rep', n));
    return { level: file.level, file };
  });
}
/**
 * Gli alberi per fascia di tutta la pipeline (spiegazioni, confutazioni): quelli dei file `rep/1…5` più quelli delle fasce
 * completate (SPEC_UNICA 1.3), che stanno solo negli alberi uniti e in `data/riferimento/`. Gli extra vanno in coda al loro file.
 */
export function leggiAlberiPerFascia(cartella: string, extra = leggiAlberiExtra()): { level: Level; trees: RepertoireTree[]; extra: boolean }[] {
  return [
    ...leggiRepertori(cartella).map((r) => ({ level: r.level, trees: r.file.trees, extra: false })),
    ...extra.map((x) => ({ level: x.level, trees: x.trees, extra: true })),
  ];
}
export function leggiPiani(cartella: string): PlanRecord[] {
  const p = join(cartella, 'piani.json.gz');
  return existsSync(p) ? leggi<PlansFile>(p).plans : [];
}
/** I principi citabili (file manuale, se c'è). */
export function leggiPrincipi(percorso: string): Principle[] {
  return existsSync(percorso) ? (JSON.parse(readFileSync(percorso, 'utf8')) as { principles: Principle[] }).principles : [];
}
export function leggiPosizioni(cartella: string): Map<string, PositionRecord> {
  const out = new Map<string, PositionRecord>();
  for (const n of nomiJson(join(cartella, 'pos'), /^[0-9a-f]{2}\.json\.gz$/)) {
    for (const r of leggi<PositionBucketFile>(join(cartella, 'pos', n)).records) out.set(r.key, r);
  }
  return out;
}
