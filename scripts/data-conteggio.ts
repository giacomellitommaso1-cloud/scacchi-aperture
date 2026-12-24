// data:conteggio (V1-014, SPEC 4.2-4.3): frequenze per posizione e livello dalle risposte già salvate dell'explorer.
// Non fa richieste (client solo-cache). Uso: npx tsx scripts/data-conteggio.ts [--livelli=2,3] [--uscita=CARTELLA]
// Uscita predefinita: .cache/conteggio/l<N>.json.gz (V1-023 la porterà in public/data). Riepilogo: reports/data/conteggio.json.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import type { Level, Opening } from '../src/core/model';
import { applicaMadre, costruisciConteggio, leggiGrezze, scriviConteggio } from './lib/conteggio';
import type { PerLivello } from './lib/conteggio';
import { scriviRiepilogo } from './lib/fonti';
import { costruisciGrafoC1 } from './lib/frequenze';
import type { Grezze } from './lib/conteggio';
import { ClientHttp } from './lib/http';
import { RADICE } from './lib/token';
import type { LevelStats } from '../src/core/model';

const FEN_INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  for (const a of argv) if (!/^--(livelli|uscita)=/.test(a)) throw new Error(`Opzione sconosciuta: ${a}`);
  const val = (n: string): string | undefined => argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
  const richiesti = (val('livelli') ?? '1,2,3,4,5').split(',').map(Number);
  if (richiesti.some((x) => ![1, 2, 3, 4, 5].includes(x)) || new Set(richiesti).size !== richiesti.length) throw new Error('--livelli: servono livelli da 1 a 5 senza ripetizioni');
  const uscita = val('uscita') ?? join(RADICE, '.cache', 'conteggio');

  const aperture = (JSON.parse(gunzipSync(readFileSync(join(RADICE, 'public', 'data', 'openings.json.gz'))).toString('utf8')) as { openings: Opening[] }).openings;
  const grafo = costruisciGrafoC1(aperture.map((o) => o.uci), FEN_INIZIALE);
  const client = new ClientHttp({ soloCache: true });

  const grezze: PerLivello<Grezze> = {};
  for (const l of ([1, 2, 3, 4, 5] as Level[]).filter((x) => richiesti.includes(x))) {
    const g = await leggiGrezze(grafo, l, client);
    if (g.dati.size > 0 || g.senzaPartite.length > 0 || g.risposte404.length > 0) grezze[l] = g; // livello mai scaricato: niente file
  }
  const mappe: PerLivello<ReadonlyMap<string, LevelStats>> = {};
  for (const [l, g] of Object.entries(grezze)) mappe[Number(l) as Level] = g.dati;
  const madre = applicaMadre(grafo, mappe);

  const livelli: Record<string, unknown> = {};
  const idFonti: string[] = [];
  for (const [ls, g] of Object.entries(grezze)) {
    const l = Number(ls) as Level;
    const c = costruisciConteggio(grafo, g, madre.tenute[l]!, madre.scartate[l]!.length);
    const r = scriviConteggio(join(uscita, `l${l}.json.gz`), c.file);
    idFonti.push(c.fonte.id);
    livelli[ls] = { ...c.numeri, completo: c.file.completo, scaricatoIl: g.scaricatoIl, file: { byte: r.byte, sha256: r.sha256 } };
    console.log(`Livello ${l}: ${JSON.stringify(c.numeri)}`);
  }
  if (Object.keys(livelli).length === 0) throw new Error('Nessuna risposta salvata per i livelli richiesti');
  scriviRiepilogo({
    passo: 'conteggio', fonti: idFonti,
    dati: {
      gruppo: 'C1', posizioniC1: grafo.nodi.size,
      regole: 'solo risposte salvate (cache e checkpoint di data-frequenze); trasposizioni unite per chiave; madre per livello (SPEC 4.3, opzione A: la mossa del padre allo stesso livello passa figlioAmmesso); mosse salvate con >= 1% e >= 5 partite; mosse verso posizioni tenute sempre salvate; posizione senza risposta o con 404 = mancante (mai 0 partite); solo 200 con 0 partite = zero vero',
      uscita: 'prova in .cache/conteggio (non in public/data)',
      livelli,
    },
  });
}
main().catch((e: unknown) => { console.error(`ERRORE: ${e instanceof Error ? e.message : String(e)}`); process.exit(1); });
