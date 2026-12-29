// V2-019 sui dati veri: `freqTutti` c'è negli alberi pubblicati, resta dopo un ricalcolo e le sorelle non superano 1.
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { AlberoUnito, FileAlberoUnito, NodoUnito, PositionBucketFile, PositionRecord, RepertoireRecord } from '../core/model/types';
import { statisticheDi } from '../core/statistiche-fasce';
import type { Dati } from '../data';
import { ricalcola } from './albero-dati';

const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;
const posizioni = new Map(readdirSync('public/data/pos').flatMap((f) => leggi<PositionBucketFile>(`pos/${f}`).records.map((r) => [r.key, r] as const)));
const aperture = leggi<{ openings: never[] }>('openings.json.gz').openings;
const alberi = readdirSync('public/data/rep').filter((f) => /^[wb]-/.test(f)).map((f) => leggi<FileAlberoUnito>(`rep/${f}`).tree);
const dati = { aperture: async () => aperture, posizione: async (k: string): Promise<PositionRecord | null> => posizioni.get(k) ?? null } as unknown as Dati;

const somma = (mosse: readonly { freqTutti?: number }[]) => mosse.reduce((a, m) => a + m.freqTutti!, 0);
function controlla(nodes: readonly NodoUnito[]): void {
  for (const n of nodes) {
    const tutte = [...(n.opp ?? []), ...(n.excluded ?? [])];
    if (!tutte.length) continue;
    const s = statisticheDi(posizioni.get(n.key), 'tutti')!;
    for (const m of tutte) expect(m.freqTutti).toBe(s.moves.find((x) => x.uci === m.uci)!.games / s.games);
    expect(somma(tutte)).toBeLessThanOrEqual(1 + 1e-9);
  }
}

describe('freqTutti sui dati veri', () => {
  it('in tutti gli alberi pubblicati', () => {
    for (const a of alberi) controlla(a.nodes);
  }, 60_000);

  it('dopo una mossa cambiata', async () => {
    // Il backup della v1 ha una mossa che si può davvero cambiare.
    const v1 = (JSON.parse(readFileSync('src/storage/fixtures/backup-v1-mossa-cambiata.json', 'utf8')) as {
      stores: { repertoires: (RepertoireRecord & { proposalId: string })[] };
    }).stores.repertoires[0]!;
    const albero: AlberoUnito = alberi.find((a) => a.id === v1.proposalId.replace(/^tree:[wb]\d-/, 'w-'))!;
    const esito = await ricalcola(albero, v1.choices, { tolleranzaCp: 30, maxMosse: 12 }, dati);
    expect(esito!.rispettate).toBe(true);
    expect(esito!.nodes).not.toEqual(albero.nodes);
    controlla(esito!.nodes);
  }, 60_000);
});
