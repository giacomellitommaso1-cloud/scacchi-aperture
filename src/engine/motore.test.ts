import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { creaMotore } from './motore';
import type { LavoratoreUci } from './motore';
import { daInfo, leggiInfo, normalizzaPv, ultimaLinea } from './uci';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const NERO = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';

describe('leggiInfo', () => {
  it('legge una riga completa', () => {
    expect(leggiInfo('info depth 12 seldepth 18 multipv 1 score cp 31 nodes 5000 nps 100 time 50 pv e2e4 e7e5')).toEqual({
      depth: 12, multipv: 1, cp: 31, nodes: 5000, pv: ['e2e4', 'e7e5'],
    });
    expect(leggiInfo('info depth 5 score mate -2 nodes 10 pv e2e4')).toMatchObject({ mate: -2 });
  });
  it('scarta righe parziali, con limiti, di testo o rovinate', () => {
    for (const r of [
      'info depth 3 score cp 10 lowerbound nodes 5 pv e2e4',
      'info string NNUE evaluation',
      'info depth 3 score cp 10 nodes 5',
      'info depth 3 nodes 5 pv e2e4',
      'info depth x score cp 10 nodes 5 pv e2e4',
      'info depth 3 score cp 10 nodes 5 pv pippo',
      'bestmove e2e4',
    ]) expect(leggiInfo(r)).toBeNull();
  });
});

describe('conversione in Evaluation', () => {
  it('punteggio dal lato del Bianco: con il Nero al tratto si cambia segno', () => {
    const i = { depth: 14, multipv: 1, cp: 40, nodes: 99, pv: ['e7e5', 'g1f3'] };
    const e = daInfo(NERO, i, 'x');
    expect(e.pvs[0]!.cp).toBe(-40);
    expect(e).toMatchObject({ src: 'x', depth: 14, nodes: 99, multipv: 1 });
    expect(daInfo(INIZIALE, { ...i, pv: ['e2e4'] }, 'x').pvs[0]!.cp).toBe(40);
    expect(daInfo(NERO, { depth: 12, multipv: 1, mate: 3, nodes: 1, pv: ['e7e5'] }, 'x').pvs[0]).toEqual({ moves: ['e7e5'], mate: -3 });
  });
  it('arrocco in UCI standard e PV tagliata a 12 semimosse', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    expect(normalizzaPv(fen, ['e1h1'])).toEqual(['e1g1']);
    const lunga = ['a1a2', 'a8a7', 'a2a1', 'a7a8', 'a1a2', 'a8a7', 'a2a1', 'a7a8', 'a1a2', 'a8a7', 'a2a1', 'a7a8', 'a1a2'];
    expect(normalizzaPv(fen, lunga)).toHaveLength(12);
  });
  it('una PV con una mossa illegale non diventa un risultato', () => {
    expect(() => normalizzaPv(INIZIALE, ['e2e5'])).toThrow();
  });
  it('ultimaLinea: la più profonda della prima linea', () => {
    const a = { depth: 8, multipv: 1, cp: 1, nodes: 1, pv: ['e2e4'] };
    const b = { ...a, depth: 11 };
    const c = { ...a, depth: 20, multipv: 2 };
    expect(ultimaLinea([a, b, c])).toBe(b);
    expect(ultimaLinea([])).toBeNull();
  });
});

/** Finto Worker di Stockfish: risponde alla UCI con le righe date. */
class Finto implements LavoratoreUci {
  onmessage: ((e: { data: unknown }) => void) | null = null;
  onerror: ((e: unknown) => void) | null = null;
  inviati: string[] = [];
  chiuso = false;
  rispondiAvvio = true;
  rispondiStop = true;
  posizione = '';
  /** Righe da dire quando arriva `go`; `null` = non dire bestmove finché non arriva `stop`. */
  daDire: string[] | null | ((f: Finto) => string[]) = ['info depth 12 score cp 25 nodes 4000 pv e2e4 e7e5', 'bestmove e2e4'];
  postMessage(riga: string) {
    this.inviati.push(riga);
    const di = (r: string) => queueMicrotask(() => this.onmessage?.({ data: r }));
    if (riga === 'uci' && this.rispondiAvvio) di('uciok');
    else if (riga === 'isready') di('readyok');
    else if (riga.startsWith('go')) {
      const d = typeof this.daDire === 'function' ? this.daDire(this) : this.daDire;
      if (d) for (const r of d) di(r);
    } else if (riga.startsWith('position fen ')) this.posizione = riga.slice(13);
    else if (riga === 'stop' && this.rispondiStop) di('bestmove e2e4');
  }
  terminate() {
    this.chiuso = true;
  }
  /** Dice una riga adesso, anche da Worker chiuso (messaggi in ritardo). */
  dici(r: string) {
    this.onmessage?.({ data: r });
  }
}

function motoreFinto(configura?: (f: Finto) => void) {
  const f = new Finto();
  configura?.(f);
  const m = creaMotore({ creaLavoratore: () => f });
  return { m, f };
}

describe('motore (Worker finto)', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('analisi riuscita: comandi UCI e Evaluation dal lato del Bianco', async () => {
    const { m, f } = motoreFinto();
    const e = await m.analizza(INIZIALE);
    expect(e).toEqual({
      tipo: 'ok',
      evaluation: { src: 'stockfish 19.0.2 lite single', depth: 12, nodes: 4000, multipv: 1, pvs: [{ moves: ['e2e4', 'e7e5'], cp: 25 }] },
    });
    expect(f.inviati).toContain('setoption name Hash value 16');
    expect(f.inviati).toContain(`position fen ${INIZIALE}`);
    expect(f.inviati).toContain('go movetime 2000 depth 18');
  });

  it('profondità sotto 10: analisi non disponibile', async () => {
    const { m } = motoreFinto((f) => (f.daDire = ['info depth 9 score cp 25 nodes 4000 pv e2e4', 'bestmove e2e4']));
    expect(await m.analizza(INIZIALE)).toEqual({ tipo: 'non-disponibile', motivo: 'profondita-insufficiente' });
  });

  it('profondità 10 esatta: accettata', async () => {
    const { m } = motoreFinto((f) => (f.daDire = ['info depth 10 score cp 25 nodes 4000 pv e2e4', 'bestmove e2e4']));
    expect((await m.analizza(INIZIALE)).tipo).toBe('ok');
  });

  it('tempo scaduto (5 s): stop e analisi non disponibile, anche se c\'era una riga profonda', async () => {
    const { m, f } = motoreFinto((x) => (x.daDire = ['info depth 15 score cp 25 nodes 4000 pv e2e4']));
    const p = m.analizza(INIZIALE);
    await vi.advanceTimersByTimeAsync(4999);
    expect(f.inviati).not.toContain('stop');
    await vi.advanceTimersByTimeAsync(2);
    expect(f.inviati).toContain('stop');
    expect(await p).toEqual({ tipo: 'non-disponibile', motivo: 'tempo-scaduto' });
  });

  it('il motore non parte entro 5 s: tempo scaduto, nessun valore', async () => {
    const { m } = motoreFinto((f) => (f.rispondiAvvio = false));
    const p = m.analizza(INIZIALE);
    await vi.advanceTimersByTimeAsync(5001);
    expect(await p).toEqual({ tipo: 'non-disponibile', motivo: 'tempo-scaduto' });
  });

  it('annulla: ferma la corrente e svuota la coda', async () => {
    const { m, f } = motoreFinto((x) => (x.daDire = null));
    const a = m.analizza(INIZIALE);
    const b = m.analizza(NERO);
    await vi.advanceTimersByTimeAsync(10);
    m.annulla();
    expect(await a).toEqual({ tipo: 'non-disponibile', motivo: 'annullata' });
    expect(await b).toEqual({ tipo: 'non-disponibile', motivo: 'annullata' });
    expect(f.inviati).toContain('stop');
  });

  it('coda: una richiesta alla volta, nell\'ordine', async () => {
    const { m, f } = motoreFinto();
    const SECONDA = INIZIALE.replace(' 0 1', ' 0 2');
    const a = m.analizza(INIZIALE);
    const b = m.analizza(SECONDA);
    expect((await a).tipo).toBe('ok');
    expect((await b).tipo).toBe('ok');
    const posizioni = f.inviati.filter((r) => r.startsWith('position'));
    expect(posizioni).toEqual([`position fen ${INIZIALE}`, `position fen ${SECONDA}`]);
  });

  it('FEN non valida o Worker che non si crea: non disponibile, senza lanciare', async () => {
    const { m } = motoreFinto();
    expect(await m.analizza('pippo')).toEqual({ tipo: 'non-disponibile', motivo: 'posizione-non-valida' });
    const rotto = creaMotore({ creaLavoratore: () => { throw new Error('no'); } });
    expect(await rotto.analizza(INIZIALE)).toEqual({ tipo: 'non-disponibile', motivo: 'errore' });
  });

  it('PV con mossa illegale: non disponibile', async () => {
    const { m } = motoreFinto((f) => (f.daDire = ['info depth 14 score cp 25 nodes 4000 pv e2e5', 'bestmove e2e5']));
    expect(await m.analizza(INIZIALE)).toEqual({ tipo: 'non-disponibile', motivo: 'errore' });
  });

  it('nessuna riga info (posizione senza mosse): non disponibile', async () => {
    const { m } = motoreFinto((f) => (f.daDire = ['bestmove (none)']));
    expect(await m.analizza(INIZIALE)).toEqual({ tipo: 'non-disponibile', motivo: 'senza-risultato' });
  });

  it('termina chiude il Worker', async () => {
    const { m, f } = motoreFinto();
    await m.analizza(INIZIALE);
    m.termina();
    expect(f.chiuso).toBe(true);
    expect(await m.analizza(INIZIALE)).toEqual({ tipo: 'non-disponibile', motivo: 'annullata' });
  });

  it('stop senza bestmove: Worker terminato e ricreato, la richiesta in coda va a buon fine', async () => {
    const w1 = new Finto();
    w1.daDire = null;
    w1.rispondiStop = false;
    const w2 = new Finto();
    w2.daDire = ['info depth 13 score cp -77 nodes 900 pv e7e5', 'bestmove e7e5'];
    const lista = [w1, w2];
    const m = creaMotore({ creaLavoratore: () => lista.shift()! });
    const a = m.analizza(INIZIALE);
    await vi.advanceTimersByTimeAsync(10);
    const vecchio = w1.onmessage;
    m.annulla();
    const b = m.analizza(NERO);
    await vi.advanceTimersByTimeAsync(1600);
    expect(await a).toEqual({ tipo: 'non-disponibile', motivo: 'annullata' });
    expect(w1.chiuso).toBe(true);
    // messaggi in ritardo del vecchio Worker: ignorati, non vanno alla nuova posizione
    vecchio?.({ data: 'info depth 30 score cp 999 nodes 1 pv e2e4' });
    vecchio?.({ data: 'bestmove e2e4' });
    w1.dici('bestmove e2e4');
    const r = await b;
    expect(r).toMatchObject({ tipo: 'ok', evaluation: { depth: 13, pvs: [{ moves: ['e7e5'], cp: 77 }] } });
    expect(w2.inviati).toContain(`position fen ${NERO}`);
  });

  it('annulla seguita da analizza, con bestmove in ritardo dello stop: la vecchia non contamina la nuova', async () => {
    const { m, f } = motoreFinto((x) => {
      x.daDire = (w) => (w.posizione === NERO ? ['info depth 12 score cp 50 nodes 1 pv e7e5', 'bestmove e7e5'] : []);
    });
    const a = m.analizza(INIZIALE);
    await vi.advanceTimersByTimeAsync(10);
    f.dici('info depth 20 score cp 300 nodes 1 pv e2e4');
    m.annulla();
    const b = m.analizza(NERO);
    expect(await a).toEqual({ tipo: 'non-disponibile', motivo: 'annullata' });
    const r = await b;
    expect(r).toMatchObject({ tipo: 'ok', evaluation: { depth: 12, pvs: [{ moves: ['e7e5'], cp: -50 }] } });
  });

  it('avvia seguita da termina: Worker chiuso, niente più analisi', async () => {
    const { m, f } = motoreFinto();
    m.avvia();
    m.termina();
    await vi.advanceTimersByTimeAsync(10);
    expect(f.chiuso).toBe(true);
    expect(f.inviati).not.toContain('go movetime 2000 depth 18');
    expect(await m.analizza(INIZIALE)).toEqual({ tipo: 'non-disponibile', motivo: 'annullata' });
  });

  it('due analizza consecutive con FEN e punteggi diversi', async () => {
    const { m } = motoreFinto((x) => {
      x.daDire = (w) =>
        w.posizione === INIZIALE
          ? ['info depth 12 score cp 25 nodes 10 pv e2e4', 'bestmove e2e4']
          : ['info depth 14 score cp 90 nodes 20 pv e7e5', 'bestmove e7e5'];
    });
    const a = m.analizza(INIZIALE);
    const b = m.analizza(NERO);
    expect(await a).toMatchObject({ tipo: 'ok', evaluation: { depth: 12, pvs: [{ moves: ['e2e4'], cp: 25 }] } });
    expect(await b).toMatchObject({ tipo: 'ok', evaluation: { depth: 14, pvs: [{ moves: ['e7e5'], cp: -90 }] } });
  });

  it('Nero al tratto attraverso il motore: segno dal lato del Bianco, anche per il matto', async () => {
    const { m } = motoreFinto((x) => (x.daDire = ['info depth 12 score cp 40 nodes 5 pv e7e5 g1f3', 'bestmove e7e5']));
    expect(await m.analizza(NERO)).toMatchObject({ tipo: 'ok', evaluation: { pvs: [{ moves: ['e7e5', 'g1f3'], cp: -40 }] } });
    const { m: m2 } = motoreFinto((x) => (x.daDire = ['info depth 12 score mate 3 nodes 5 pv e7e5', 'bestmove e7e5']));
    expect(await m2.analizza(NERO)).toMatchObject({ tipo: 'ok', evaluation: { pvs: [{ moves: ['e7e5'], mate: -3 }] } });
  });

  it('profondità massima sotto la minima (anche 0): analisi non disponibile, nessun comando al Worker', async () => {
    const { m, f } = motoreFinto();
    for (const maxDepth of [0, 5, 9]) expect(await m.analizza(INIZIALE, { maxDepth })).toEqual({ tipo: 'non-disponibile', motivo: 'profondita-insufficiente' });
    expect(f.inviati).toEqual([]);
    // con la minima abbassata la stessa profondità è accettata
    expect((await m.analizza(INIZIALE, { maxDepth: 5, minDepth: 1 })).tipo).toBe('ok');
  });

  it('alAvvio: riuscito con readyok', async () => {
    const f = new Finto();
    const avvisi: string[] = [];
    const m = creaMotore({ creaLavoratore: () => f, alAvvio: (e) => avvisi.push(e) });
    expect((await m.analizza(INIZIALE)).tipo).toBe('ok');
    expect(avvisi).toEqual(['riuscito']);
  });

  it('alAvvio: errore del Worker prima di readyok = fallito (una volta sola)', async () => {
    const f = new Finto();
    f.rispondiAvvio = false;
    const avvisi: string[] = [];
    const m = creaMotore({ creaLavoratore: () => f, alAvvio: (e) => avvisi.push(e) });
    const p = m.analizza(INIZIALE);
    await vi.advanceTimersByTimeAsync(5);
    f.onerror?.({});
    expect(await p).toEqual({ tipo: 'non-disponibile', motivo: 'errore' });
    expect(avvisi).toEqual(['fallito']);
  });

  it('alAvvio: Worker che non risponde entro il tempo di avvio = fallito', async () => {
    const f = new Finto();
    f.rispondiAvvio = false;
    const avvisi: string[] = [];
    const m = creaMotore({ creaLavoratore: () => f, alAvvio: (e) => avvisi.push(e), avvioMaxMs: 8000 });
    void m.analizza(INIZIALE, { totaleMs: 1000 });
    await vi.advanceTimersByTimeAsync(7999);
    expect(avvisi).toEqual([]);
    await vi.advanceTimersByTimeAsync(2);
    expect(avvisi).toEqual(['fallito']);
    expect(f.chiuso).toBe(true);
  });

  it('alAvvio: il Worker non si può creare = fallito; errore dopo readyok non conta come avvio', async () => {
    const avvisi: string[] = [];
    const m = creaMotore({ creaLavoratore: () => { throw new Error('no'); }, alAvvio: (e) => avvisi.push(e) });
    expect(await m.analizza(INIZIALE)).toEqual({ tipo: 'non-disponibile', motivo: 'errore' });
    expect(avvisi).toEqual(['fallito']);
    const f = new Finto();
    const a2: string[] = [];
    const m2 = creaMotore({ creaLavoratore: () => f, alAvvio: (e) => a2.push(e) });
    await m2.analizza(INIZIALE);
    f.onerror?.({});
    expect(a2).toEqual(['riuscito']);
  });
});
