// Verifica (V1-018) del segno di `cp` e `mate` nell'archivio delle valutazioni di Lichess: dal punto di vista del Bianco o del lato al tratto?
// La pagina https://database.lichess.org/ non lo dice. Qui si prendono dall'archivio (prime righe, lettura breve) posizioni sbilanciate
// con il NERO al tratto e si confrontano con Stockfish locale (che dà sempre il punto di vista del Bianco, test in stockfish.test.ts).
// Se il segno dell'archivio è uguale a quello di Stockfish con il Nero al tratto, l'archivio è dal punto di vista del Bianco.
// Stampa «uguale» o «diverso» per ogni posizione ed esce con errore se almeno una è diversa.
// Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/verifica-segno-archivio.ts   (solo database.lichess.org; non scrive file)
import { ClientHttp } from './lib/http';
import { PoolStockfish } from './lib/stockfish';
import { nuovoStato, righeZstd } from './lib/zstd';

const VALORE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9 };
/** Materiale (Bianco meno Nero) dalla parte dei pezzi della FEN. */
const materiale = (fen: string): number => {
  let s = 0;
  for (const c of fen.split(' ')[0]!) {
    const v = VALORE[c.toLowerCase()];
    if (v) s += c === c.toLowerCase() ? -v : v;
  }
  return s;
};
interface Pv { cp?: number; mate?: number }
interface Scelta { fen: string; archivio: Pv; depth: number; materiale: number }

async function main(): Promise<void> {
  const client = new ClientHttp({});
  const scelte: Scelta[] = [];
  const quante = (f: (s: Scelta) => boolean): number => scelte.filter(f).length;
  await client.flusso('https://database.lichess.org/lichess_db_eval.jsonl.zst', async (corpo) => {
    for await (const r of righeZstd(corpo as unknown as AsyncIterable<Uint8Array>, nuovoStato(), { maxRighe: 400_000 })) {
      const o = JSON.parse(r) as { fen: string; evals: { depth: number; pvs: Pv[] }[] };
      if (o.fen.split(' ')[1] !== 'b') continue;
      const e = o.evals.filter((x) => x.depth >= 30).sort((a, b) => b.depth - a.depth)[0];
      if (!e) continue;
      const pv = e.pvs[0]!;
      const m = materiale(o.fen);
      const s: Scelta = { fen: o.fen, archivio: pv.cp !== undefined ? { cp: pv.cp } : { mate: pv.mate! }, depth: e.depth, materiale: m };
      // cp: sbilanciata di almeno 5 punti e con |cp| >= 500; fino a 3 con il Bianco in vantaggio e 3 con il Nero in vantaggio.
      if (pv.cp !== undefined && Math.abs(pv.cp) >= 500 && Math.abs(m) >= 5 && quante((x) => x.archivio.cp !== undefined && Math.sign(x.materiale) === Math.sign(m)) < 3) scelte.push(s);
      else if (pv.mate !== undefined && quante((x) => x.archivio.mate !== undefined) < 3) scelte.push(s);
      if (scelte.length >= 8) break;
    }
    return null;
  });
  const pool = new PoolStockfish({ dimensione: 1 });
  try {
    for (const s of scelte) {
      const r = await pool.analizza(`${s.fen} 0 1`, { nodi: 1_000_000, multipv: 1, src: 'verifica' });
      const p = r.evaluation.pvs[0]!;
      // Stesso punto di vista se i due segni coincidono (cp, o matto).
      const uguale = Math.sign((s.archivio.cp ?? s.archivio.mate)!) === Math.sign((p.cp ?? p.mate)!);
      if (!uguale) process.exitCode = 1;
      console.log(JSON.stringify({ segno: uguale ? 'uguale' : 'diverso', fen: s.fen, tratto: 'b', archivio: s.archivio, profondita: s.depth, materialeBiancoMenoNero: s.materiale, stockfishPuntoDiVistaBianco: { ...(p.cp !== undefined ? { cp: p.cp } : { mate: p.mate }), profondita: r.evaluation.depth } }));
    }
  } finally {
    await pool.chiudi();
  }
}
main().catch((e: unknown) => { console.error(`ERRORE: ${e instanceof Error ? e.message : String(e)}`); process.exit(1); });
