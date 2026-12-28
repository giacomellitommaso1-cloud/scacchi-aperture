// Dalle valutazioni salvate ai giudizi (SPEC_ANALISI 3). Niente di tutto questo si salva: si ricalcola.
import { Chess } from 'chess.js';
import type { Color, Evaluation } from '../model';
import { caloDi, cambioMatto, giudica, precisioneMossa, precisionePartita, valoreDa } from './formule';
import type { CambioMatto, Giudizio, Valore } from './formule';
import { GAME_ANALYSIS } from './parametri';

/** `ply` = indice della posizione (0 = iniziale). La mossa i va dalla posizione i alla i+1. */
export interface PosizioneAnalizzata {
  ply: number;
  /** 0 = dati dell'app, 1 = passata veloce, 2 = passata approfondita. */
  pass: 0 | 1 | 2;
  eval: Evaluation;
}

export interface PartitaRigiocata {
  /** Una FEN per posizione (mosse + 1). */
  fens: string[];
  /** Posizioni decise sulla scacchiera, che non vanno al motore. */
  terminali: (Valore | null)[];
  /** La mossa i era l'unica legale. */
  uniche: boolean[];
  /** La posizione finale è ripetuta tre volte. */
  ripetizione: boolean;
}

/** Rigioca le mosse UCI dalla posizione iniziale; una mossa illegale lancia. */
export function rigioca(moves: readonly string[]): PartitaRigiocata {
  const g = new Chess();
  const fens = [g.fen()];
  const terminali: (Valore | null)[] = [null];
  const uniche: boolean[] = [];
  for (const m of moves) {
    uniche.push(g.moves().length === 1);
    g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
    fens.push(g.fen());
    terminali.push(
      g.isCheckmate() ? { matto: 0, vince: g.turn() === 'w' ? 'b' : 'w' } : g.isStalemate() ? { cp: 0 } : null,
    );
  }
  return { fens, terminali, uniche, ripetizione: g.isThreefoldRepetition() };
}

/**
 * - `certo`: entrambe le posizioni a profondità >= 18 (o decise sulla scacchiera), stesso motore;
 * - `possibile`: ogni imprecisione;
 * - `da-controllare`: errore non ancora passato dalla seconda passata;
 * - `provvisorio`: tutto il resto.
 */
export type Sicurezza = 'certo' | 'possibile' | 'da-controllare' | 'provvisorio';

export interface MossaValutata {
  /** Indice della mossa (= posizione prima). */
  ply: number;
  chi: Color;
  uci: string;
  /** `null`: manca un'analisi, o la mossa chiude la partita per ripetizione. */
  giudizio: Giudizio | null;
  sicurezza: Sicurezza | null;
  /** Calo sulla scala da −1 a +1. */
  calo: number | null;
  matto: CambioMatto | null;
  /** Compare o sparisce un matto, oppure calo di almeno `criticalDrop`. */
  critica: boolean;
  precisione: number | null;
  /** Confronto tra dati pronti dell'app o tra due analisi del motore. */
  fonte: 'dati' | 'motore' | null;
  /** Le due valutazioni confrontate (assenti per le posizioni decise sulla scacchiera). */
  prima?: Evaluation;
  dopo?: Evaluation;
}

export interface PartitaValutata {
  mosse: MossaValutata[];
  /** `null` se manca anche una sola posizione. Si mostra «circa N». */
  precisione: { w: number | null; b: number | null };
}

export interface DaValutare {
  moves: readonly string[];
  result: string;
  positions: readonly PosizioneAnalizzata[];
  /** Vero se la mossa di indice `ply` è la mia mossa nel repertorio. */
  repertorio?: (ply: number) => boolean;
  rigiocata?: PartitaRigiocata;
}

type PerPass = [Evaluation?, Evaluation?, Evaluation?];

export function perPosizione(positions: readonly PosizioneAnalizzata[]): Map<number, PerPass> {
  const m = new Map<number, PerPass>();
  for (const p of positions) {
    const x = m.get(p.ply) ?? [];
    x[p.pass] = p.eval;
    m.set(p.ply, x);
  }
  return m;
}

interface Lato {
  valore: Valore;
  eval?: Evaluation;
}

const lato = (e: Evaluation | undefined): Lato | null => {
  const v = e && valoreDa(e);
  return v ? { valore: v, eval: e } : null;
};

export function valutaPartita(x: DaValutare): PartitaValutata {
  const r = x.rigiocata ?? rigioca(x.moves);
  const per = perPosizione(x.positions);
  const terminale = (i: number): Lato | null => {
    const v = r.terminali[i];
    return v ? { valore: v } : null;
  };
  const dati = (i: number) => terminale(i) ?? lato(per.get(i)?.[0]);
  const motore = (i: number) => terminale(i) ?? lato(per.get(i)?.[2] ?? per.get(i)?.[1]);
  const approfondita = (i: number) => terminale(i) ?? lato(per.get(i)?.[2]);
  const migliore = (i: number) => approfondita(i) ?? dati(i) ?? lato(per.get(i)?.[1]);

  const mosse: MossaValutata[] = x.moves.map((uci, i) => {
    const chi: Color = i % 2 === 0 ? 'w' : 'b';
    const vuota: MossaValutata = {
      ply: i, chi, uci, giudizio: null, sicurezza: null, calo: null, matto: null, critica: false, precisione: null, fonte: null,
    };
    if (r.ripetizione && x.result === '1/2-1/2' && i === x.moves.length - 1) return vuota;
    // Mai dati dell'app contro motore: due analisi approfondite, poi due dati pronti, poi due del motore.
    let coppia: [Lato | null, Lato | null] = [approfondita(i), approfondita(i + 1)];
    let fonte: 'dati' | 'motore' = 'motore';
    if (!coppia[0] || !coppia[1]) {
      coppia = [dati(i), dati(i + 1)];
      fonte = 'dati';
    }
    if (!coppia[0] || !coppia[1]) {
      coppia = [motore(i), motore(i + 1)];
      fonte = 'motore';
    }
    const [a, b] = coppia;
    if (!a || !b) return vuota;
    const giudizio = giudica({
      prima: a.valore, dopo: b.valore, chi, unica: r.uniche[i], repertorio: x.repertorio?.(i),
    });
    const calo = caloDi(a.valore, b.valore, chi);
    const profonda = (l: Lato) => !l.eval || l.eval.depth >= GAME_ANALYSIS.deepDepth;
    let sicurezza: Sicurezza | null = null;
    if (giudizio === 'errore' || giudizio === 'errore-grave') {
      const passata2 = fonte === 'dati' || (approfondita(i) && approfondita(i + 1));
      sicurezza = profonda(a) && profonda(b) ? 'certo' : passata2 ? 'provvisorio' : 'da-controllare';
    } else if (giudizio === 'imprecisione') sicurezza = 'possibile';
    else if (giudizio === 'ottima' || giudizio === 'buona') sicurezza = 'provvisorio';
    return {
      ply: i, chi, uci, giudizio, sicurezza, calo, fonte,
      matto: cambioMatto(a.valore, b.valore, chi),
      critica: calo >= GAME_ANALYSIS.criticalDrop || 'matto' in a.valore !== 'matto' in b.valore,
      precisione: precisioneMossa(calo),
      ...(a.eval ? { prima: a.eval } : {}),
      ...(b.eval ? { dopo: b.eval } : {}),
    };
  });

  const valori = r.fens.map((_, i) => migliore(i)?.valore);
  const esclusa = (i: number) => r.ripetizione && x.result === '1/2-1/2' && i === x.moves.length - 1;
  const completa = valori.every((v) => v !== undefined) && mosse.every((m, i) => m.precisione !== null || esclusa(i));
  return {
    mosse,
    precisione: completa ? precisionePartita(valori as Valore[], mosse.map((m) => m.precisione)) : { w: null, b: null },
  };
}
