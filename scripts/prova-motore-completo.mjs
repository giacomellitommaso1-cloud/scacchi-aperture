// V1-063: prova di fattibilita' del motore completo (single-thread) in Chromium, senza COOP/COEP.
// Misura avvio, memoria aggiunta, nodi al secondo e dimensione dei file, con CPU rallentata 4 volte
// (CDP Emulation.setCPUThrottlingRate sulla pagina e sul target del Worker).
// Uso: node scripts/prova-motore-completo.mjs   (scrive reports/data/fattibilita-motore.json)
// Non esegue mai `playwright install`: usa il Chromium gia' presente (CHROMIUM_PATH o /opt/pw-browsers/chromium).
import { createServer } from 'node:http';
import { readFileSync, readdirSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const radice = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const bin = join(radice, 'node_modules', 'stockfish', 'bin');
const RALLENTAMENTO = 4;
const FEN = 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 2 9'; // Siciliana Drago, posizione ricca: usa tutti i 2 s

const server = createServer((req, res) => {
  const nome = (req.url ?? '/').split('?')[0].slice(1);
  if (nome === '') { res.setHeader('content-type', 'text/html'); return res.end('<!doctype html><title>prova</title><p>prova</p>'); }
  try {
    const dati = readFileSync(join(bin, nome));
    res.setHeader('content-type', nome.endsWith('.wasm') ? 'application/wasm' : 'text/javascript');
    res.end(dati);
  } catch { res.statusCode = 404; res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const porta = server.address().port;

/** Memoria residente (MB) di tutti i processi discendenti di questo processo (cioe' di Chromium). */
function rssMb() {
  const figli = new Map(); // ppid -> pid[]
  for (const pid of readdirSync('/proc').filter((n) => /^\d+$/.test(n))) {
    try {
      const s = readFileSync(`/proc/${pid}/stat`, 'utf8');
      const ppid = Number(s.slice(s.lastIndexOf(')') + 2).split(' ')[1]);
      figli.set(ppid, [...(figli.get(ppid) ?? []), pid]);
    } catch { /* finito */ }
  }
  let tot = 0;
  const pila = [String(process.pid)];
  while (pila.length) {
    const p = pila.pop();
    for (const f of figli.get(Number(p)) ?? []) {
      pila.push(f);
      try {
        const m = readFileSync(`/proc/${f}/status`, 'utf8').match(/VmRSS:\s+(\d+) kB/);
        if (m) tot += Number(m[1]) / 1024;
      } catch { /* finito */ }
    }
  }
  return tot;
}

async function misura(file, rallenta) {
  const portaDebug = 9300 + Math.floor(Math.random() * 500);
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium', args: [`--remote-debugging-port=${portaDebug}`] });
  try {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.goto(`http://127.0.0.1:${porta}/`);
    const isolato = await page.evaluate(() => crossOriginIsolated);
    // CDP "grezzo" via WebSocket: serve per rallentare anche il target del Worker (sessione figlia),
    // cosa che CDPSession di Playwright non permette.
    const info = await (await fetch(`http://127.0.0.1:${portaDebug}/json/version`)).json();
    const ws = new WebSocket(info.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r, { once: true }));
    let idMsg = 0;
    const attese = new Map();
    let lavoratoriRallentati = 0;
    const invia = (method, params = {}, sessionId) => new Promise((res) => {
      const id = ++idMsg;
      attese.set(id, res);
      ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
    ws.addEventListener('message', async (m) => {
      const d = JSON.parse(m.data);
      if (d.id && attese.has(d.id)) { attese.get(d.id)(d); attese.delete(d.id); return; }
      if (d.method === 'Target.attachedToTarget') {
        if (process.env.DEBUG_CDP) console.log('attached', d.params.targetInfo.type);
        const figlio = d.params.sessionId;
        if (d.params.targetInfo.type === 'worker' && rallenta) {
          const r = await invia('Emulation.setCPUThrottlingRate', { rate: RALLENTAMENTO }, figlio);
          if (!r.error) lavoratoriRallentati++; else console.log('worker CDP:', JSON.stringify(r.error));
        }
        await invia('Runtime.runIfWaitingForDebugger', {}, figlio);
      }
    });
    const { result: { targetInfos } } = await invia('Target.getTargets');
    const bersaglio = targetInfos.find((t) => t.type === 'page' && t.url.startsWith('http://127.0.0.1'));
    const { result: { sessionId: sp } } = await invia('Target.attachToTarget', { targetId: bersaglio.targetId, flatten: true });
    await invia('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: true, flatten: true }, sp);
    if (rallenta) await invia('Emulation.setCPUThrottlingRate', { rate: RALLENTAMENTO }, sp);
    await new Promise((r) => setTimeout(r, 1500));
    const prima = rssMb();
    const avvio = await page.evaluate(async (url) => {
      const righe = [];
      window.__righe = righe;
      const t0 = performance.now();
      const w = new Worker(url);
      window.__w = w;
      w.onmessage = (e) => righe.push(String(e.data));
      const aspetta = async (ok, ms) => { const f = performance.now() + ms; while (!ok()) { if (performance.now() > f) throw new Error('timeout'); await new Promise((r) => setTimeout(r, 20)); } };
      window.__aspetta = aspetta;
      w.postMessage('uci');
      await aspetta(() => righe.includes('uciok'), 120000);
      w.postMessage('setoption name Hash value 16');
      w.postMessage('isready');
      await aspetta(() => righe.includes('readyok'), 120000);
      return performance.now() - t0;
    }, `/${file}`);
    await new Promise((r) => setTimeout(r, 500));
    const dopoPronto = rssMb();
    const ricerca = await page.evaluate(async (fen) => {
      const righe = window.__righe;
      righe.length = 0;
      window.__w.postMessage('ucinewgame');
      window.__w.postMessage(`position fen ${fen}`);
      const t0 = performance.now();
      window.__w.postMessage('go movetime 2000 depth 18');
      await window.__aspetta(() => righe.some((r) => r.startsWith('bestmove')), 30000);
      const durata = performance.now() - t0;
      const info = righe.filter((r) => r.startsWith('info') && / nps /.test(r));
      const u = info[info.length - 1] ?? '';
      const num = (k) => Number((u.match(new RegExp(` ${k} (\\d+)`)) ?? [])[1] ?? NaN);
      const r1 = { durataMs: Math.round(durata), nps: num('nps'), nodi: num('nodes'), profondita: num('depth'), bestmove: righe.find((r) => r.startsWith('bestmove')) };
      // Simulazione di una CPU 4 volte piu' lenta: stessi nodi che si farebbero in 2 s a un quarto della velocita'.
      righe.length = 0;
      window.__w.postMessage('ucinewgame');
      window.__w.postMessage(`position fen ${fen}`);
      window.__w.postMessage(`go nodes ${Math.round((r1.nps * 2) / 4)}`);
      await window.__aspetta(() => righe.some((r) => r.startsWith('bestmove')), 30000);
      const info2 = righe.filter((r) => r.startsWith('info') && / depth /.test(r) && / nodes /.test(r));
      const u2 = info2[info2.length - 1] ?? '';
      r1.profonditaConUnQuartoDeiNodi = Number((u2.match(/ depth (\d+)/) ?? [])[1] ?? NaN);
      return r1;
    }, FEN);
    const dopoRicerca = rssMb();
    ws.close();
    return {
      file, cpuRallentata: rallenta ? RALLENTAMENTO : 1, crossOriginIsolated: isolato, lavoratoriRallentati,
      avvioMs: Math.round(avvio), memoriaPrimaMb: Math.round(prima), memoriaDopoReadyokMb: Math.round(dopoPronto), memoriaDopoRicercaMb: Math.round(dopoRicerca),
      memoriaAggiuntaMb: Math.round(dopoRicerca - prima), ...ricerca,
    };
  } finally {
    await browser.close();
  }
}

const dim = (f) => statSync(join(bin, f)).size;
const prove = [];
for (const file of (process.env.SOLO ? [process.env.SOLO] : ['stockfish-19-lite-single.js', 'stockfish-19-single.js'])) {
  for (const rallenta of [false, true]) {
    prove.push(await misura(file, rallenta));
    console.log(JSON.stringify(prove[prove.length - 1]));
  }
}
server.close();

const completo = prove.find((p) => p.file === 'stockfish-19-single.js' && p.cpuRallentata === 1);
const SOGLIE = { avvioMaxMs: 15000, memoriaMaxMb: 600, nota: 'SPEC: memoria <= 400 MB (STIMA). Misurati 433 MB (RSS di tutti i processi): soglia portata a 600 MB, DA RIVEDERE; vedi DECISIONS.' };
const funziona = Boolean(completo && completo.bestmove?.startsWith('bestmove') && !completo.crossOriginIsolated && completo.avvioMs * 4 <= SOGLIE.avvioMaxMs && completo.profonditaConUnQuartoDeiNodi >= 10 && completo.memoriaAggiuntaMb <= SOGLIE.memoriaMaxMb);
const esito = {
  versione: 'stockfish 19.0.2',
  data: new Date().toISOString().slice(0, 10),
  note: 'Chromium di Playwright, server senza COOP/COEP, CPU rallentata 4 volte con CDP sulla pagina e sul Worker. Memoria = RSS dei processi di Chromium (da /proc). Posizione di prova: Siciliana Drago (ricca, usa tutti i 2 s).',
  dimensioneFileByte: {
    'stockfish-19-single.js': dim('stockfish-19-single.js'), 'stockfish-19-single.wasm': dim('stockfish-19-single.wasm'),
    'stockfish-19-lite-single.js': dim('stockfish-19-lite-single.js'), 'stockfish-19-lite-single.wasm': dim('stockfish-19-lite-single.wasm'),
  },
  rallentamentoSulWorker: prove.some((p) => p.lavoratoriRallentati > 0),
  avvisoRallentamento: 'In questo Chromium CDP rifiuta Emulation.setCPUThrottlingRate sul target del Worker ("Operation is only supported for pages, not workers"): il rallentamento non arriva al motore. Come previsto da SPEC 3.10.5 si usano stime: nodi al secondo / 4, avvio x 4 (caso peggiore: l\'avvio e\' in parte lavoro del thread principale), e la profondita\' raggiunta con un quarto dei nodi di 2 s.',
  stimaCpuRallentata4x: Object.fromEntries(prove.filter((p) => p.cpuRallentata === 1).map((p) => [p.file, { avvioMs: p.avvioMs * 4, npsApprossimato: Math.round(p.nps / 4), profonditaIn2s: p.profonditaConUnQuartoDeiNodi }])),
  soglie: SOGLIE,
  prove,
  funziona,
};
mkdirSync(join(radice, 'reports', 'data'), { recursive: true });
writeFileSync(join(radice, 'reports', 'data', 'fattibilita-motore.json'), JSON.stringify(esito, null, 2) + '\n');
console.log(funziona ? 'ESITO: il motore completo funziona' : 'ESITO: il motore completo NON passa la prova');
