// data:corso-valutazioni (V1-055): valutazioni di Stockfish 19 per gli esempi del corso con `check: 'principio'`
// (la posizione e quella dopo ogni mossa che migliora il principio), in `data/riferimento/corso-valutazioni.json`.
// Stessi parametri della pipeline (`PIPELINE_ENGINE`), mai sotto `MIN_EVAL_DEPTH`. Ripartibile e ripetibile: il file si
// salva dopo ogni analisi e ciò che c'è già non si ricalcola. Nessuna rete.
// V1-074: per gli esempi di finali e piani (`finali-*`, `piani-*`) valuta anche la posizione e quella dopo ogni mossa di
// `expect` (più alcune posizioni citate nei testi, `EXTRA`): servono a `corso-finali.test.ts`.
// Uso: npm run data:corso-valutazioni -- [--pool=N]   (predefinito 2)
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { eMigliorabile, positionKey } from '../src/core/chess';
import type { CheckMigliorabile } from '../src/core/chess';
import { registryFrom } from '../src/core/model';
import { FORMAT_VERSION_CORSO_VALUTAZIONI, MIN_EVAL_DEPTH, PIPELINE_ENGINE } from '../src/core/params';
import { classificaMosse, fenDopo, FILE_VALUTAZIONI_CORSO, posizioniDaValutare, valutazioneDi, valutazioniDaFile } from './lib/corso-valutazioni';
import type { FileValutazioniCorso } from './lib/corso-valutazioni';
import { leggiFonti } from './lib/fonti';
import { fenDaChiave } from './lib/frequenze';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { analizzaConRaddoppio, PoolStockfish } from './lib/stockfish';
import { RADICE } from './lib/token';

const argv = process.argv.slice(2);
let dimensione = 2;
for (const a of argv) {
  const m = /^--pool=([1-4])$/.exec(a);
  if (!m) throw new Error(`Opzione sconosciuta: ${a} (ammessa --pool=1..4)`);
  dimensione = Number(m[1]);
}

const leggi = (rel: string): unknown => JSON.parse(readFileSync(join(RADICE, rel), 'utf8'));
const SRC = 'stockfish-pipeline';
// Il registro pubblicato è quello che legge V9; se la fonte del motore manca lì le valutazioni non sarebbero accettate.
const fonti = registryFrom(leggiFonti(join(RADICE, 'public', 'data', 'sources.json')).sources);
if (fonti[SRC]?.kind !== 'stockfish-pipeline') throw new Error(`Fonte "${SRC}" assente da public/data/sources.json`);

const principi = new Map((leggi('data/manual/principi.json') as { principles: { id: string; check: string }[] }).principles.map((p) => [p.id, p.check]));
interface Passo { type: string; fen?: string; expect?: string[]; check?: string; principle?: string }
const esempi: { nome: string; fen: string; check: CheckMigliorabile }[] = [];
const finali: { fen: string; expect: string[] }[] = [];
/** Posizioni citate nei testi dei finali: `risposte` chiede anche la posizione dopo ogni mossa legale. */
const EXTRA = [
  { fen: '8/8/8/5k2/P7/8/8/7K b - - 0 1', risposte: true }, // regola del quadrato, con il Nero al tratto
  { fen: '8/8/4k3/8/4K3/4P3/8/8 w - - 0 1', risposte: false }, // opposizione, con il Bianco al tratto
];
for (const n of readdirSync(join(RADICE, 'data/manual/corso')).filter((x) => x.endsWith('.json')).sort()) {
  for (const l of (leggi(`data/manual/corso/${n}`) as { lessons: { id: string; steps: Passo[] }[] }).lessons) {
    l.steps.forEach((s, i) => {
      // Gli esempi di matto li decide chess.js (e il motore dà profondità oltre lo schema): non si valutano.
      if (s.type === 'esempio' && s.check !== 'matto' && /^(finali|piani)-/.test(n) && s.fen !== undefined) finali.push({ fen: s.fen, expect: s.expect ?? [] });
      if (s.type !== 'esempio' || s.check !== 'principio') return;
      const check = principi.get(s.principle ?? '');
      if (check === undefined || !eMigliorabile(check) || s.fen === undefined) throw new Error(`${l.id}, passo ${i + 1}: principio o FEN non validi`);
      esempi.push({ nome: `${l.id} passo ${i + 1}`, fen: s.fen, check });
    });
  }
}

const percorso = join(RADICE, FILE_VALUTAZIONI_CORSO);
const parametri = {
  engine: PIPELINE_ENGINE.name, nodes: PIPELINE_ENGINE.nodes, multipvPosizione: PIPELINE_ENGINE.multipvMine, multipvDopoMossa: PIPELINE_ENGINE.multipvOther,
  hash: PIPELINE_ENGINE.hashMb, threads: PIPELINE_ENGINE.threads, maxDoublings: PIPELINE_ENGINE.maxDoublings, minDepth: MIN_EVAL_DEPTH,
};
let file: FileValutazioniCorso = { formatVersion: FORMAT_VERSION_CORSO_VALUTAZIONI, parametri, valutazioni: {} };
if (existsSync(percorso)) {
  file = leggi(FILE_VALUTAZIONI_CORSO) as FileValutazioniCorso;
  const { problema } = valutazioniDaFile(file, fonti);
  if (problema !== undefined || jsonStabile(file.parametri) !== jsonStabile(parametri)) {
    throw new Error(`${FILE_VALUTAZIONI_CORSO} ${problema ?? 'ha parametri diversi da quelli attuali'}: toglilo per ricalcolare tutto`);
  }
}
const salva = (): void => scriviSicuro(percorso, jsonStabile(file), { rigido: true });

// Una posizione una volta sola; se serve sia come partenza sia dopo una mossa, con più linee.
const lavoro = new Map<string, number>();
for (const e of esempi) {
  for (const p of posizioniDaValutare(e.fen, e.check)) {
    const k = positionKey(p.fen);
    lavoro.set(k, Math.max(p.multipv, lavoro.get(k) ?? 0));
  }
}
const aggiungi = (fen: string, multipv: number): void => {
  if (new Chess(fen).moves().length === 0) return; // matto e stallo li dice chess.js
  const k = positionKey(fen);
  lavoro.set(k, Math.max(multipv, lavoro.get(k) ?? 0));
};
for (const f of finali) {
  aggiungi(f.fen, PIPELINE_ENGINE.multipvMine);
  for (const m of f.expect) aggiungi(fenDopo(f.fen, m), PIPELINE_ENGINE.multipvOther);
}
for (const x of EXTRA) {
  aggiungi(x.fen, PIPELINE_ENGINE.multipvMine);
  if (x.risposte) for (const m of new Chess(x.fen).moves({ verbose: true })) aggiungi(fenDopo(x.fen, m.lan), PIPELINE_ENGINE.multipvOther);
}
const giaFatta = (k: string, multipv: number): boolean => {
  const r = valutazioneDi(fenDaChiave(k), valutazioniDaFile(file, fonti));
  return 'eval' in r && r.eval.pvs.length >= multipv;
};
const mancanti = [...lavoro].filter(([k, m]) => !giaFatta(k, m));
console.log(`Esempi: ${esempi.length}; posizioni: ${lavoro.size}; da calcolare: ${mancanti.length} (pool ${dimensione})`);

const pool = new PoolStockfish({ dimensione });
let fatte = 0;
const insufficienti: string[] = [];
try {
  await Promise.all(mancanti.map(async ([chiave, multipv]) => {
    const r = await analizzaConRaddoppio(pool, fenDaChiave(chiave), { nodi: PIPELINE_ENGINE.nodes, multipv, src: SRC });
    if (!r.sufficiente) {
      insufficienti.push(`${chiave} (profondità ${r.evaluation.depth})`);
      return;
    }
    file.valutazioni[chiave] = { data: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'), eval: r.evaluation };
    salva();
    if (++fatte % 10 === 0) console.log(`  ${fatte}/${mancanti.length}`);
  }));
} finally {
  await pool.chiudi();
}
if (mancanti.length > 0) salva();
if (insufficienti.length > 0) console.log(`Sotto la profondità minima (non salvate): ${insufficienti.join('; ')}`);

// Riepilogo a console: serve a chi scrive i testi.
const valutazioni = valutazioniDaFile(file, fonti);
for (const e of esempi) {
  const c = classificaMosse(e.fen, e.check, valutazioni);
  const riga = (l: { uci: string; perditaCp: number }[]): string => l.map((m) => `${m.uci}(${m.perditaCp})`).join(' ') || '-';
  console.log(`${e.nome} [${e.check}]\n  expect: ${riga(c.expect)}\n  avoid:  ${riga(c.avoid)}${c.problemi.length > 0 ? `\n  PROBLEMI: ${c.problemi.join('; ')}` : ''}`);
}
