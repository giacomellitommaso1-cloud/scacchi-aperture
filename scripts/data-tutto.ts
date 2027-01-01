// data:tutto (V1-025, SPEC 4 e 6): tutta la pipeline, un passo alla volta. Ogni passo è uno script già ripartibile; qui c'è solo
// l'ordine. Una richiesta alla volta: non lanciarlo mentre gira un altro scaricamento.
// Uso: npx tsx scripts/data-tutto.ts [--livelli=1,2,3,4,5] [--solo-cache] [--con-puzzle] [--accetta-calo] [--elenco]
// Un passo che esce con un errore ferma la corsa. --accetta-calo passa ai passi che rifiutano di pubblicare meno di prima.
//   --solo-cache   nessuna richiesta di rete: ricostruisce i dati pubblicati da checkpoint e cache (i livelli indicati devono
//                  avere già tutti i dati: npm run data:tutto -- --solo-cache --livelli=2)
//   --con-puzzle   rifà anche la selezione dei puzzle (legge l'archivio di Lichess)
//   --elenco       stampa i comandi senza eseguirli
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { livelliPerPiani } from './lib/livelli-piani';
import { RADICE } from './lib/token';

const argv = process.argv.slice(2);
for (const a of argv) if (!/^--livelli=[1-5](,[1-5])*$/.test(a) && !['--solo-cache', '--con-puzzle', '--accetta-calo', '--elenco'].includes(a)) throw new Error(`Opzione sconosciuta: ${a}`);
const livelli = (argv.find((a) => a.startsWith('--livelli='))?.slice(10) ?? '1,2,3,4,5').split(',').map(Number);
const soloCache = argv.includes('--solo-cache');
const elenco = argv.includes('--elenco');
const ONDATE = join('.cache', 'grafo-ondate');
const MAX_GIRI = 25;

function passo(script: string, ...opzioni: string[]): void { esegui(script, opzioni); }
/** `rifiuto`: codice con cui un passo dice «non pubblico, tengo il file di prima» e che qui non ferma la corsa. */
function esegui(script: string, opzioni: readonly string[], rifiuto?: number): void {
  console.log(`\n=== npx tsx scripts/${script}.ts ${opzioni.join(' ')}`);
  if (elenco) return;
  const r = spawnSync('npx', ['tsx', join('scripts', `${script}.ts`), ...opzioni], { cwd: RADICE, stdio: 'inherit', env: { ...process.env, NODE_USE_ENV_PROXY: '1' } });
  if (rifiuto !== undefined && r.status === rifiuto) { console.log(`ATTENZIONE: ${script} non ha pubblicato (uscita ${rifiuto}): restano i file di prima. Si completa con una corsa senza --solo-cache.`); return; }
  if (r.status !== 0) throw new Error(`${script} si è fermato (uscita ${r.status}): correggi la causa e rilancia, ogni passo riprende da dove era`);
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
// `popTot` (in openings.json.gz) viene dalle frequenze: dopo uno scaricamento va rifatto con quelle nuove.
if (!soloCache) passo('data-aperture', '--solo-cache');
const calo = argv.includes('--accetta-calo') ? ['--accetta-calo'] : [];
// Gli alberi uniti, l'indice e le fasce extra si riscrivono solo con tutti i livelli: `--livelli` vale per gli scaricamenti.
passo('data-repertori', '--pubblica', ...calo);
// I piani si riscrivono per intero: anche i livelli già pubblicati, o le loro schede sparirebbero (in --elenco: quelli di ora).
// Con --solo-cache i conteggi dei Maestri mancanti non si possono scaricare: il rifiuto (uscita 3) lascia le schede di prima.
// Con la rete un rifiuto è un errore e ferma la corsa.
esegui('data-piani', [`--livelli=${livelliPerPiani(livelli, join(RADICE, 'public', 'data', 'rep')).join(',')}`, ...rete, '--calcola', '--pubblica', ...calo], soloCache ? 3 : undefined);
// Stockfish è locale: calcola anche con --solo-cache.
passo('data-spiegazioni', '--calcola=1000', ...calo);
passo('data-confutazioni', '--calcola', ...calo);
// Una seconda volta: le posizioni dopo gli errori prendono anche le analisi appena calcolate per le confutazioni.
passo('data-spiegazioni', ...calo);
passo('data-confutazioni', ...calo);
passo('data-schede');
// Dopo tutti i passi che scrivono pos/: le frequenze su tutte le partite negli alberi unici.
passo('data-pesi');
// Le domande di «Valuta la posizione», da pos/, e la sfida del giorno.
if (argv.includes('--con-puzzle')) { passo('data-puzzle', ...rete); passo('data-puzzle-generale', ...rete); }
passo('data-giochi'); // dopo i puzzle: la sfida del giorno non usa quelli pubblicati
passo('data-bundle');
console.log('\nFinito. Controllo: npm run validate');
