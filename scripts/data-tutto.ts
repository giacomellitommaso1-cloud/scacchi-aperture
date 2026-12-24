// data:tutto (V1-025, SPEC 4 e 6): tutta la pipeline, un passo alla volta. Ogni passo è uno script già ripartibile; qui c'è solo
// l'ordine. Una richiesta alla volta: non lanciarlo mentre gira un altro scaricamento.
// Uso: npx tsx scripts/data-tutto.ts [--livelli=1,2,3,4,5] [--solo-cache] [--con-puzzle] [--elenco]
//   --solo-cache   nessuna richiesta di rete: ricostruisce i dati pubblicati da checkpoint e cache (i livelli indicati devono
//                  avere già tutti i dati: npm run data:tutto -- --solo-cache --livelli=2)
//   --con-puzzle   rifà anche la selezione dei puzzle (legge l'archivio di Lichess)
//   --elenco       stampa i comandi senza eseguirli
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RADICE } from './lib/token';

const argv = process.argv.slice(2);
for (const a of argv) if (!/^--livelli=[1-5](,[1-5])*$/.test(a) && !['--solo-cache', '--con-puzzle', '--elenco'].includes(a)) throw new Error(`Opzione sconosciuta: ${a}`);
const livelli = (argv.find((a) => a.startsWith('--livelli='))?.slice(10) ?? '1,2,3,4,5').split(',').map(Number);
const soloCache = argv.includes('--solo-cache');
const elenco = argv.includes('--elenco');
const ONDATE = join('.cache', 'grafo-ondate');
const MAX_GIRI = 25;

/** `ammesse`: uscite diverse da 0 che non fermano la pipeline (data:piani esce con 3 quando tiene il file di prima). */
function passo(script: string, ...opzioni: string[]): void { esegui(script, opzioni); }
function esegui(script: string, opzioni: readonly string[], ammesse: readonly number[] = []): void {
  console.log(`\n=== npx tsx scripts/${script}.ts ${opzioni.join(' ')}`);
  if (elenco) return;
  const r = spawnSync('npx', ['tsx', join('scripts', `${script}.ts`), ...opzioni], { cwd: RADICE, stdio: 'inherit', env: { ...process.env, NODE_USE_ENV_PROXY: '1' } });
  if (r.status !== 0 && !ammesse.includes(r.status ?? -1)) throw new Error(`${script} si è fermato (uscita ${r.status}): correggi la causa e rilancia, ogni passo riprende da dove era`);
}

/** Pendenti degli alberi di un livello dopo `data:grafo`. */
function pendenti(livello: number): number {
  const r = JSON.parse(readFileSync(join(RADICE, 'reports', 'data', 'grafo.json'), 'utf8')) as { dati: { pendenti: { frequenzeDaScaricare: Record<string, number>; valutazioniPerGliAlberi: number } } };
  return (r.dati.pendenti.frequenzeDaScaricare[livello] ?? 0) + r.dati.pendenti.valutazioniPerGliAlberi;
}

const rete = soloCache ? ['--solo-cache'] : [];
passo('data-aperture', ...rete);
if (!soloCache) {
  passo('data-frequenze');
  passo('data-conteggio');
  passo('data-grafo', `--livelli=${livelli.join(',')}`, `--uscita=${ONDATE}`);
  passo('data-valutazioni', `--insieme=${ONDATE}/posizioni.json.gz`, `--pendenti=${ONDATE}/pendenti.json.gz`);
  // A giri, un livello alla volta: gli alberi chiedono dati nuovi finché non sono completi.
  for (const l of livelli) {
    let prima = -1, fermi = 0;
    for (let giro = 1; giro <= MAX_GIRI; giro++) {
      passo('data-grafo', `--livelli=${l}`, `--uscita=${ONDATE}`);
      if (elenco) break;
      const n = pendenti(l);
      console.log(`Livello ${l}, giro ${giro}: ${n} dati mancanti`);
      if (n === 0) break;
      fermi = n === prima ? fermi + 1 : 0;
      if (fermi >= 2) break; // ciò che resta non si può ottenere: è nel riepilogo
      prima = n;
      passo('data-frequenze', '--pendenti', `--livelli=${l}`, `--elenco=${ONDATE}/pendenti.json.gz`);
      passo('data-valutazioni', `--insieme=${ONDATE}/posizioni.json.gz`, `--pendenti=${ONDATE}/pendenti.json.gz`, '--senza-archivio', '--solo-pendenti');
    }
  }
}
const L = `--livelli=${livelli.join(',')}`;
passo('data-repertori', L, '--pubblica');
esegui('data-piani', [L, ...rete, '--pubblica'], [3]);
// Stockfish è locale: calcola anche con --solo-cache.
passo('data-spiegazioni', '--calcola=1000');
passo('data-confutazioni', '--calcola');
// Una seconda volta: le posizioni dopo gli errori prendono anche le analisi appena calcolate per le confutazioni.
passo('data-spiegazioni');
passo('data-confutazioni');
passo('data-schede');
if (argv.includes('--con-puzzle')) passo('data-puzzle', ...rete);
passo('data-bundle');
console.log('\nFinito. Controllo: npm run validate');
