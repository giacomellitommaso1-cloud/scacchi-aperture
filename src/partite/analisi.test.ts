import { describe, expect, it } from 'vitest';
import { rigioca, valutaPartita } from '../core/analisi';
import { positionKey } from '../core/chess';
import type { Evaluation } from '../core/model';
import { SRC_MOTORE } from '../engine';
import type { EsitoAnalisi, OpzioniAnalisi, VarianteMotore } from '../engine';
import { analizzaPartita } from './analisi';
import type { ArchivioAnalisi, GameAnalysis } from './tipi';

const MOVES = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'c2c3', 'g8f6', 'd2d3', 'd7d6', 'b2b4', 'c5b6'];
const FENS = rigioca(MOVES).fens;
const partita = { id: 'pgn:x', moves: MOVES, result: '*' as const, myColor: 'w' as const };

const ev = (cp: number, depth: number, src = SRC_MOTORE.lite): Evaluation => ({ src, depth, multipv: 1, pvs: [{ moves: [], cp }] });

/** Motore finto: `valori[ply]` in centipedoni; profondità 14 nella passata veloce, 18 nell'altra. */
function finto(valori: number[], variante: VarianteMotore = 'lite') {
  const chiamate: { ply: number; o: OpzioniAnalisi }[] = [];
  let annullati = 0;
  const m = {
    variante,
    prima: undefined as undefined | ((n: number) => EsitoAnalisi | void),
    async analizza(fen: string, o: OpzioniAnalisi = {}): Promise<EsitoAnalisi> {
      const ply = FENS.indexOf(fen);
      chiamate.push({ ply, o });
      const forzato = m.prima?.(chiamate.length);
      return forzato ?? { tipo: 'ok', evaluation: ev(valori[ply]!, o.movetimeMs === 500 ? 14 : 18, SRC_MOTORE[variante]) };
    },
    annulla() {
      annullati++;
    },
  };
  const veloci = () => chiamate.filter((c) => c.o.movetimeMs === 500).map((c) => c.ply);
  const profonde = () => chiamate.filter((c) => c.o.movetimeMs === 8000).map((c) => c.ply);
  return { m, chiamate, veloci, profonde, annullati: () => annullati };
}

function archivio() {
  const salvate: GameAnalysis[] = [];
  const a: ArchivioAnalisi = {
    leggi: async () => structuredClone(salvate.at(-1)),
    salva: async (x) => void salvate.push(structuredClone(x)),
  };
  return { a, salvate };
}

// Errore piccolo del Nero alla mossa 2 (calo ~0,18), errore grande del Bianco alla mossa 7 (~0,54).
const VALORI = [0, 0, 100, 100, 100, 100, 100, -200, -200, -200, -200, -200, -200];
const TUTTE = MOVES.map((_, i) => i).concat(MOVES.length);

describe('due passate', () => {
  it('prima tutte le posizioni, poi le critiche: le mie per prime, dal calo più grande', async () => {
    const f = finto(VALORI);
    const d = archivio();
    const viste: string[] = [];
    const r = await analizzaPartita(partita, { motore: f.m, archivio: d.a, avanzamento: (a) => viste.push(`${a.passata}:${a.fatte}/${a.totale}`) });
    expect(r.stato).toBe('completa');
    expect(f.veloci()).toEqual(TUTTE);
    expect(f.profonde()).toEqual([6, 7, 1, 2]);
    expect(f.chiamate[0]!.o).toMatchObject({ maxDepth: 18, minDepth: 8 });
    expect(viste.at(-1)).toBe('2:4/4');
    expect(r.analisi).toMatchObject({ complete: true, engine: 'stockfish 19.0.2 lite single', gameId: 'pgn:x' });
    // Si salva ogni 5 posizioni e alla fine.
    expect(d.salvate.map((s) => s.positions.length)).toEqual([5, 10, 15, 17]);
    // Già completa: non rifà nulla.
    const diNuovo = await analizzaPartita(partita, { motore: f.m, archivio: d.a });
    expect(diNuovo.stato).toBe('completa');
    expect(f.chiamate).toHaveLength(17);
  });

  it('i dati dell’app coprono l’apertura; sul confine si rianalizza anche la posizione prima', async () => {
    const f = finto(VALORI);
    const chiavi = new Map([0, 1, 2, 3].map((i) => [positionKey(FENS[i]!), ev(0, 30, 'archivio')]));
    chiavi.set(positionKey(FENS[5]!), ev(0, 17, 'archivio')); // troppo poco profonda
    const r = await analizzaPartita(partita, { motore: f.m, archivio: archivio().a, datiApp: async (k) => chiavi.get(k) });
    expect(f.veloci()).toEqual(TUTTE.slice(3));
    expect(r.analisi.positions.filter((p) => p.pass === 0).map((p) => p.ply)).toEqual([0, 1, 2, 3]);
  });

  it('dati dell’app di motori diversi: non sono «pronta», decide il motore e l’errore diventa certo', async () => {
    const f = finto(VALORI);
    // Tutta la partita è coperta dai dati, ma la posizione 7 viene da un altro motore: intorno serve il motore.
    const chiavi = new Map(TUTTE.map((i) => [positionKey(FENS[i]!), ev(VALORI[i]!, 30, i === 7 ? 'altro' : 'archivio')]));
    const r = await analizzaPartita(partita, { motore: f.m, archivio: archivio().a, datiApp: async (k) => chiavi.get(k) });
    expect([...new Set(f.veloci())].sort((a, b) => a - b)).toEqual([6, 7, 8]);
    const { mosse } = valutaPartita({ moves: MOVES, result: '*', positions: r.analisi.positions });
    expect(mosse[6]).toMatchObject({ fonte: 'motore', sicurezza: 'certo' });
    expect(mosse[6]!.prima!.src).toBe(mosse[6]!.dopo!.src);
  });

  it('le posizioni di matto sulla scacchiera non vanno al motore; partite troppo corte nemmeno', async () => {
    const matto = ['f2f3', 'e7e5', 'g2g4', 'd8h4'];
    const lunga = ['g1f3', 'g8f6', 'f3g1', 'f6g8', 'g1f3', 'g8f6', 'f3g1', 'f6g8', ...matto];
    const viste: string[] = [];
    const motore = {
      variante: 'lite' as const,
      annulla() {},
      async analizza(fen: string): Promise<EsitoAnalisi> {
        viste.push(fen);
        return { tipo: 'ok', evaluation: ev(0, 18) };
      },
    };
    const corta = await analizzaPartita({ ...partita, moves: matto }, { motore, archivio: archivio().a });
    expect(corta.stato).toBe('troppo-corta');
    expect(viste).toEqual([]);
    await analizzaPartita({ ...partita, moves: lunga }, { motore, archivio: archivio().a });
    expect(viste.length).toBeGreaterThan(0);
    expect(viste).not.toContain(rigioca(lunga).fens.at(-1));
  });
});

describe('da dove nascono i testi del maestro', () => {
  it('ogni errore certo confronta le due analisi approfondite (8 s, profondità 18), non quelle veloci', async () => {
    const f = finto(VALORI);
    const r = await analizzaPartita(partita, { motore: f.m, archivio: archivio().a });
    const errori = valutaPartita({ ...partita, positions: r.analisi.positions }).mosse
      .filter((m) => m.giudizio === 'errore' || m.giudizio === 'errore-grave');
    expect(errori.length).toBeGreaterThan(0);
    for (const m of errori) {
      expect(m.sicurezza).toBe('certo');
      // Le approfondite del motore finto hanno profondità 18, le veloci 14.
      expect([m.prima!.depth, m.dopo!.depth]).toEqual([18, 18]);
    }
    for (const c of f.chiamate.filter((c) => c.o.movetimeMs !== 500)) expect(c.o).toMatchObject({ movetimeMs: 8000, maxDepth: 18 });
  });
});

describe('pausa, ripresa, motore', () => {
  it('annullata: salva, e la ripresa fa solo ciò che manca', async () => {
    const f = finto(VALORI);
    const d = archivio();
    const stop = new AbortController();
    f.m.prima = (n) => {
      if (n !== 8) return;
      stop.abort();
      return { tipo: 'non-disponibile', motivo: 'annullata' };
    };
    const r = await analizzaPartita(partita, { motore: f.m, archivio: d.a }, stop.signal);
    expect(r.stato).toBe('fermata');
    expect(f.annullati()).toBe(1);
    expect(d.salvate.at(-1)!.positions).toHaveLength(7);
    const g = finto(VALORI);
    const s = await analizzaPartita(partita, { motore: g.m, archivio: d.a });
    expect(s.stato).toBe('completa');
    expect(g.veloci()).toEqual(TUTTE.slice(7));
    expect(g.profonde()).toEqual([6, 7, 1, 2]);
  });

  it('fermata durante la seconda passata: non rifà la prima', async () => {
    const f = finto(VALORI);
    const d = archivio();
    const stop = new AbortController();
    f.m.prima = (n) => void (n === 14 && stop.abort());
    expect((await analizzaPartita(partita, { motore: f.m, archivio: d.a }, stop.signal)).stato).toBe('fermata');
    const g = finto(VALORI);
    await analizzaPartita(partita, { motore: g.m, archivio: d.a });
    expect(g.veloci()).toEqual([]);
    expect(g.profonde()).toEqual([7, 1, 2]);
  });

  it('segnale già annullato: nessuna richiesta', async () => {
    const f = finto(VALORI);
    const stop = new AbortController();
    stop.abort();
    expect((await analizzaPartita(partita, { motore: f.m, archivio: archivio().a }, stop.signal)).stato).toBe('fermata');
    expect(f.chiamate).toEqual([]);
  });

  /** Come il motore automatico: `variante` resta 'lite' e le valutazioni passano al completo dalla chiamata `da`. */
  function cheCambia(da: number) {
    const f = finto(VALORI);
    const g = finto(VALORI, 'completo');
    let k = 0;
    f.m.analizza = (fen, o) => (++k < da ? finto(VALORI).m.analizza(fen, o) : g.m.analizza(fen, o));
    return f;
  }
  const stessoMotore = (a: GameAnalysis) => {
    for (const m of valutaPartita({ ...partita, positions: a.positions }).mosse) {
      expect(m.giudizio).not.toBeNull();
      expect(m.prima!.src).toBe(m.dopo!.src);
    }
  };

  it('il motore cambia a metà: si confronta lo stesso `src` e si rifà solo l’altra', async () => {
    const d = archivio();
    const r = await analizzaPartita(partita, { motore: cheCambia(5).m, archivio: d.a });
    expect(r.stato).toBe('completa');
    expect(r.analisi.engine).toBe(SRC_MOTORE.completo);
    // La posizione 3 (l'ultima del leggero) si rifà con il completo; le altre no.
    const veloci = r.analisi.positions.filter((p) => p.pass === 1);
    expect(veloci.map((p) => p.ply).filter((p) => p === 3)).toHaveLength(2);
    expect(veloci).toHaveLength(TUTTE.length + 1);
    stessoMotore(r.analisi);
  });

  it('cambio di motore nella seconda passata: la coppia approfondita ha un solo `src`', async () => {
    const r = await analizzaPartita(partita, { motore: cheCambia(15).m, archivio: archivio().a });
    expect(r.stato).toBe('completa');
    stessoMotore(r.analisi);
  });

  it('ripresa con un altro motore: non si butta nulla', async () => {
    const d = archivio();
    const f = finto(VALORI);
    const stop = new AbortController();
    f.m.prima = (n) => void (n === 7 && stop.abort());
    await analizzaPartita(partita, { motore: f.m, archivio: d.a }, stop.signal);
    const prima = d.salvate.at(-1)!.positions.length;
    const giaSalvate = d.salvate.length;
    const r = await analizzaPartita(partita, { motore: finto(VALORI, 'completo').m, archivio: d.a });
    expect(r.stato).toBe('completa');
    expect(d.salvate.slice(giaSalvate).every((s) => s.positions.length >= prima)).toBe(true);
    stessoMotore(r.analisi);
  });

  it('un’analisi completa non si rifà e non si sovrascrive', async () => {
    const d = archivio();
    await analizzaPartita(partita, { motore: finto(VALORI).m, archivio: d.a });
    const quante = d.salvate.length;
    const g = finto(VALORI, 'completo');
    const r = await analizzaPartita(partita, { motore: g.m, archivio: d.a });
    expect(r.analisi.engine).toBe(SRC_MOTORE.lite);
    expect(g.chiamate).toEqual([]);
    expect(d.salvate).toHaveLength(quante);
  });

  it('lettura fallita all’avvio: l’analisi buona non diventa più povera', async () => {
    const d = archivio();
    await analizzaPartita(partita, { motore: finto(VALORI).m, archivio: d.a });
    const buona = d.salvate.at(-1)!;
    let letture = 0;
    const zoppo: ArchivioAnalisi = {
      leggi: async (id) => (++letture === 1 ? Promise.reject(new Error('occupato')) : d.a.leggi(id)),
      salva: d.a.salva,
    };
    await analizzaPartita(partita, { motore: finto(VALORI).m, archivio: zoppo });
    for (const s of d.salvate.slice(d.salvate.indexOf(buona))) {
      expect(s.complete).toBe(true);
      expect(s.positions.length).toBeGreaterThanOrEqual(buona.positions.length);
    }
  });

  it('formato più nuovo, o nessun risultato: non si salva', async () => {
    const d = archivio();
    await d.a.salva({ gameId: 'pgn:x', formatVersion: 99, engine: 'x', analyzedAt: '', complete: true, positions: [] });
    await analizzaPartita(partita, { motore: finto(VALORI).m, archivio: d.a });
    expect(d.salvate).toHaveLength(1);
    const e = archivio();
    const f = finto(VALORI);
    f.m.prima = () => ({ tipo: 'non-disponibile', motivo: 'errore' });
    await analizzaPartita(partita, { motore: f.m, archivio: e.a });
    expect(e.salvate).toEqual([]);
  });

  it('una posizione che non riesce resta da rifare; tre di fila fermano', async () => {
    const d = archivio();
    const f = finto(VALORI);
    f.m.prima = (n) => (n === 3 ? { tipo: 'non-disponibile', motivo: 'tempo-scaduto' } : undefined);
    const r = await analizzaPartita(partita, { motore: f.m, archivio: d.a });
    expect(r.stato).toBe('parziale');
    expect(r.analisi.complete).toBe(false);
    const g = finto(VALORI);
    expect((await analizzaPartita(partita, { motore: g.m, archivio: d.a })).stato).toBe('completa');
    expect(g.veloci()).toEqual([2]);

    const h = finto(VALORI);
    h.m.prima = () => ({ tipo: 'non-disponibile', motivo: 'errore' });
    expect((await analizzaPartita(partita, { motore: h.m, archivio: archivio().a })).stato).toBe('errore');
    expect(h.chiamate).toHaveLength(3);
  });

  it('un archivio che rifiuta non ferma l’analisi', async () => {
    const rotto: ArchivioAnalisi = { leggi: async () => undefined, salva: async () => Promise.reject(new Error('pieno')) };
    const r = await analizzaPartita(partita, { motore: finto(VALORI).m, archivio: rotto });
    expect(r).toMatchObject({ stato: 'completa', salvataggioFallito: true });
  });
});
