import { describe, expect, it, afterAll } from 'vitest';
import { Chess } from 'chess.js';
import { PoolStockfish, Processo, scegliLinee, leggiInfo, normalizzaPv, percorsoMotore, parametriFonteMotore, ErroreMotore, analizzaConRaddoppio } from './stockfish';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const NERO = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
const NODI = 200_000;

describe('leggiInfo', () => {
  const buona = 'info depth 12 seldepth 15 multipv 2 score cp 34 nodes 5000 nps 250000 hashfull 1 tbhits 0 time 20 pv e2e4 e7e5';
  it('legge una riga completa', () => {
    expect(leggiInfo(buona)).toEqual({ depth: 12, multipv: 2, cp: 34, nodes: 5000, pv: ['e2e4', 'e7e5'] });
    expect(leggiInfo('info depth 30 score mate -3 nodes 10 pv a1a2')).toMatchObject({ mate: -3, multipv: 1 });
  });
  it('scarta le righe incomplete o parziali', () => {
    expect(leggiInfo('info string NNUE evaluation')).toBeNull();
    expect(leggiInfo('info depth 5 currmove e2e4 currmovenumber 1')).toBeNull();
    expect(leggiInfo('info depth 12 score cp 34 lowerbound nodes 5000 pv e2e4')).toBeNull();
    expect(leggiInfo('info depth 12 score cp 34 nodes 5000')).toBeNull(); // senza pv
    expect(leggiInfo('info depth 12 nodes 5000 pv e2e4')).toBeNull(); // senza punteggio
    expect(leggiInfo('info depth 12 score cp 34 pv e2e4')).toBeNull(); // senza nodi
    expect(leggiInfo('info depth x score cp 34 nodes 5 pv e2e4')).toBeNull();
    expect(leggiInfo('bestmove e2e4')).toBeNull();
  });
});

describe('scegliLinee', () => {
  const i = (depth: number, multipv: number, nodes = depth * 10) => ({ depth, multipv, cp: multipv, nodes, pv: ['e2e4'] });
  it('sceglie la profondità massima in cui ci sono tutte le linee, senza mescolare', () => {
    const r = scegliLinee([i(10, 1), i(10, 2), i(10, 3), i(11, 1), i(11, 2), i(12, 1)], 3);
    expect(r?.depth).toBe(10);
    expect(r?.righe.map((x) => [x.depth, x.multipv])).toEqual([[10, 1], [10, 2], [10, 3]]);
    expect(scegliLinee([i(10, 1), i(10, 2), i(11, 1), i(11, 2), i(12, 1)], 2)?.depth).toBe(11);
  });
  it('senza una profondità completa dà null; con attese minori usa quelle', () => {
    expect(scegliLinee([i(10, 1), i(11, 2)], 2)).toBeNull();
    expect(scegliLinee([i(10, 2), i(10, 3)], 2)).toBeNull(); // manca la linea 1
    expect(scegliLinee([i(10, 1), i(12, 1)], 1)?.depth).toBe(12);
    expect(scegliLinee([], 1)).toBeNull();
  });
});

describe('normalizzaPv', () => {
  it('converte l\'arrocco Chess960 in UCI standard e verifica la legalità', () => {
    const fen = 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1';
    expect(normalizzaPv(fen, ['e1h1', 'e8a8'])).toEqual(['e1g1', 'e8c8']);
  });
  it('rifiuta una mossa illegale', () => {
    expect(() => normalizzaPv(INIZIALE, ['e2e5'])).toThrow(ErroreMotore);
  });
});

describe('PoolStockfish', () => {
  const pool = new PoolStockfish({ dimensione: 2 });
  afterAll(() => pool.chiudi());
  const o = { nodi: NODI, multipv: 2, src: 'S1' };

  it('usa il file della full single-thread', () => {
    expect(percorsoMotore()).toMatch(/stockfish-19-single\.js$/);
  });

  it('due analisi con gli stessi parametri danno risultati identici', async () => {
    const [a, b] = await Promise.all([pool.analizza(INIZIALE, o), pool.analizza(INIZIALE, o)]);
    const c = await pool.analizza(INIZIALE, o);
    expect(b).toEqual(a);
    expect(c).toEqual(a);
    expect(a.evaluation.pvs).toHaveLength(2);
    expect(a.evaluation.multipv).toBe(2);
    expect(a.evaluation.depth).toBeGreaterThan(5);
    expect(a.evaluation.nodes).toBeGreaterThan(0);
    expect(a.evaluation.pvs[0]!.moves.length).toBeGreaterThan(0);
  }, 120_000);

  it('riporta il punteggio dal lato del Bianco', async () => {
    // Dopo 1.e4 tocca al Nero ma il Bianco sta (leggermente) meglio o alla pari: il segno non deve essere invertito dal lato che muove.
    const r = await pool.analizza(NERO, { nodi: NODI, multipv: 1, src: 'S1' });
    const matto = await pool.analizza('6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1', { nodi: NODI, multipv: 1, src: 'S1' });
    expect(matto.evaluation.pvs[0]!.mate).toBe(1);
    const nero = await pool.analizza('r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1', { nodi: NODI, multipv: 1, src: 'S1' });
    expect(nero.evaluation.pvs[0]!.mate).toBe(-1); // matta il Nero: negativo dal lato del Bianco
    expect(r.evaluation.pvs[0]!.cp).toBeDefined();
  }, 120_000);

  it('dice se la profondità minima non è raggiunta (nessun valore inventato)', async () => {
    const r = await pool.analizza(INIZIALE, { nodi: 50, multipv: 1, src: 'S1' });
    expect(r.sufficiente).toBe(false);
    expect(r.evaluation.depth).toBeLessThan(18);
    const r2 = await analizzaConRaddoppio(pool, INIZIALE, { nodi: 50, multipv: 1, src: 'S1' });
    expect(r2.nodiRichiesti).toBe(100);
  }, 60_000);

  it('rifiuta una posizione senza mosse e parametri non validi', async () => {
    await expect(pool.analizza('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', o)).rejects.toThrow(/senza mosse legali/);
    await expect(pool.analizza(INIZIALE, { ...o, nodi: 0 })).rejects.toThrow(ErroreMotore);
  });

  it('timeout esplicito e il pool si riprende', async () => {
    await expect(pool.analizza(INIZIALE, { nodi: 2_000_000_000, multipv: 1, src: 'S1', timeoutMs: 300 })).rejects.toThrow(/Timeout/);
    const r = await pool.analizza(INIZIALE, { nodi: 50_000, multipv: 1, src: 'S1' });
    expect(r.evaluation.pvs).toHaveLength(1);
  }, 120_000);

  it('metadati di fonte', () => {
    expect(parametriFonteMotore(2_000_000, 3)).toEqual({ engine: 'stockfish 19.0.2 full single', nodes: 2_000_000, multipv: 3, hash: 64 });
  });
});

function vivo(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}
const attesa = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
// Accesso ai dettagli interni solo nei test.
const interni = (x: unknown) => x as { avvio: Promise<void> | null; tutti: { figlio: { pid: number; stdin: { emit: (e: string, a: Error) => void } } | null }[] };

describe('segno con valutazione in centipedoni', () => {
  it('Nero al tratto (posizione ottenuta con mosse legali): il punteggio è dal lato del Bianco', async () => {
    const g = new Chess();
    // Il Bianco regala la donna per un pedone: il Nero sta molto meglio.
    for (const m of ['e4', 'e5', 'Qh5', 'Nc6', 'Qxe5+', 'Nxe5', 'Nf3']) g.move(m);
    expect(g.turn()).toBe('b');
    const pool = new PoolStockfish({ dimensione: 1 });
    try {
      const r = await pool.analizza(g.fen(), { nodi: 100_000, multipv: 1, src: 'S1' });
      const cp = r.evaluation.pvs[0]!.cp;
      expect(cp).toBeDefined();
      expect(cp!).toBeLessThan(-500); // vantaggio del Nero = negativo dal lato del Bianco
    } finally {
      await pool.chiudi();
    }
  }, 120_000);
});

describe('chiusura e robustezza', () => {
  it('chiudi() durante un\'analisi lunga: rifiuta subito, nessun processo vivo, nessun processo nuovo', async () => {
    const pool = new PoolStockfish({ dimensione: 1 });
    const lunga = pool.analizza(INIZIALE, { nodi: 2_000_000_000, multipv: 1, src: 'S1' });
    const esito = lunga.then(() => 'ok', (e: Error) => e.message);
    await interni(pool).avvio;
    await attesa(300);
    const pid = interni(pool).tutti[0]!.figlio!.pid;
    const t0 = Date.now();
    await pool.chiudi();
    expect(await esito).toBe('Pool chiuso');
    expect(Date.now() - t0).toBeLessThan(10_000);
    await attesa(300);
    expect(vivo(pid)).toBe(false);
    expect(interni(pool).tutti.every((p) => p.figlio === null)).toBe(true);
    expect(interni(pool).tutti).toHaveLength(1);
    await expect(pool.analizza(INIZIALE, { nodi: 1000, multipv: 1, src: 'S1' })).rejects.toThrow(/Pool chiuso/);
  }, 60_000);

  it('chiudi() durante l\'avvio non lascia nulla appeso', async () => {
    const pool = new PoolStockfish({ dimensione: 2 });
    const a = pool.analizza(INIZIALE, { nodi: 1000, multipv: 1, src: 'S1' }).then(() => 'ok', (e: Error) => e.message);
    await pool.chiudi();
    expect(await a).toBe('Pool chiuso');
    expect(interni(pool).tutti.every((p) => p.figlio === null)).toBe(true);
  }, 30_000);

  it('EPIPE simulato sullo stdin: errore esplicito, niente crash', async () => {
    const p = new Processo();
    await p.avvia();
    const figlio = (p as unknown as { figlio: { pid: number; stdin: { emit: (e: string, a: Error) => void } } }).figlio;
    const pid = figlio.pid;
    const lunga = p.analizza(INIZIALE, { nodi: 2_000_000_000, multipv: 1, src: 'S1' }).then(() => 'ok', (e: Error) => e);
    await attesa(300);
    figlio.stdin.emit('error', Object.assign(new Error('write EPIPE'), { code: 'EPIPE' }));
    const e = await lunga;
    expect(e).toBeInstanceOf(ErroreMotore);
    expect((e as Error).message).toMatch(/EPIPE/);
    p.abbatti();
    await attesa(300);
    expect(vivo(pid)).toBe(false);
  }, 60_000);
});
