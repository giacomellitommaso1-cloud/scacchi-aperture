// Avversario fuori repertorio (V1-033, VISION 2.2, DESIGN 3.7). Stato puro con `iscrivi`, senza DOM e senza `storage`: qui non
// si salva nulla, quindi non c'è penalità nella ripetizione.
// Regola n.1: le mosse dell'avversario vengono dai dati (mosse giocate alla fascia) o dal motore; dei principi si danno solo i
// controlli calcolati e il testo di `data/manual/principi.json`, mai un giudizio; il suggerimento è solo quello del motore.
import elencoPrincipi from '../../data/manual/principi.json';
import {
  analizzaStoria, applicaUci, arroccoUciStandard, attacchiDifese, caricaPosizione, centro, donnaPresto, pezziIndifesi, positionKey,
  sicurezzaRe, stessoPezzo, sviluppo, torriCollegate,
} from '../core/chess';
import { ANALISI_NON_DISPONIBILE, wordScaleOf } from '../core/explain';
import type { Color, Evaluation, Level, Principle, PositionRecord, WordScaleLabel } from '../core/model/types';
import { LIVE_ENGINE, MIN_EVAL_DEPTH, OUT_OF_BOOK_MAX_MY_MOVES } from '../core/params';
import { lineScore, pesiRisposte, povScore, usableEval } from '../core/repertoire';
import type { Dati } from '../data';
import type { Motore } from '../engine';
import { entro, fenDopo, scegliPesato } from './indice';
import type { AlberoLinee } from '../core/srs/linee';

const ATTESA_DATI_MS = 1500;

type Valori =
  | { check: 'sviluppo'; sviluppati: number; case: string[] }
  | { check: 'centro'; pedoni: string[]; attacchi: number }
  | { check: 'sicurezzaRe'; suCasaIniziale: boolean; postoArrocco: 'corto' | 'lungo' | null; dirittoCorto: boolean; dirittoLungo: boolean; haArroccato: boolean }
  | { check: 'stessoPezzo'; occorrenze: { da: string; a: string }[] }
  | { check: 'donnaPresto'; presto: boolean }
  /** `null` = non si può stabilire (il mio lato è al tratto sotto scacco). */
  | { check: 'pezziIndifesi'; case: string[] | null }
  | { check: 'torriCollegate'; collegate: boolean };

/** Un principio con il controllo calcolato sulla posizione, per il mio lato. */
export type PrincipioCalcolato = Valori & { id: string; testo: string; stato: Principle['status'] };

/** `mosse` = tutta la partita dalla posizione iniziale. */
export function principiDellaPosizione(mosse: readonly string[], colore: Color): PrincipioCalcolato[] {
  const fen = fenDopo(mosse);
  const lato = colore === 'w' ? 'bianco' : 'nero';
  const calcola = (check: Principle['check']): Valori => {
    switch (check) {
      case 'sviluppo': return { check, ...sviluppo(fen)[lato] };
      case 'centro': {
        const c = centro(fen)[lato];
        return { check, pedoni: c.pedoni, attacchi: c.attacchi };
      }
      case 'sicurezzaRe': {
        const s = sicurezzaRe(fen)[lato];
        return {
          check, suCasaIniziale: s.suCasaIniziale, postoArrocco: s.postoArrocco, dirittoCorto: s.diritti.corto, dirittoLungo: s.diritti.lungo,
          haArroccato: analizzaStoria(mosse).some((m) => m.arrocco && m.lato === lato),
        };
      }
      case 'stessoPezzo': return { check, occorrenze: stessoPezzo(mosse).filter((x) => x.lato === lato).map(({ da, a }) => ({ da, a })) };
      case 'donnaPresto': return { check, presto: donnaPresto(mosse).some((x) => x.lato === lato) };
      case 'pezziIndifesi': {
        const incerto = attacchiDifese(fen).some((a) => a.lato === lato && !a.determinabile);
        return { check, case: incerto ? null : pezziIndifesi(fen)[lato].map((p) => p.casa) };
      }
      case 'torriCollegate': return { check, collegate: torriCollegate(fen)[lato].collegate };
    }
  };
  return (elencoPrincipi.principles as unknown as Principle[]).map((p) => ({ id: p.id, testo: p.text, stato: p.status, ...calcola(p.check) }));
}

/** Mossa (UCI) con cui l'avversario esce dal repertorio dalla posizione `fen`, pesata sulle frequenze; `null` = nessuna uscita. */
export function scegliUscita(albero: AlberoLinee, fen: string, rnd: () => number, sempre = false): string | null {
  const key = positionKey(fen);
  // Le frequenze di un campione troppo piccolo non dicono quanto spesso si giochi una mossa: non si usano.
  const escluse = albero.nodes.find((n) => n.key === key)?.excluded?.filter((m) => m.reason !== 'campione-piccolo') ?? [];
  const peso = pesiRisposte(escluse);
  const fuori = escluse.filter((m) => peso(m.uci)! > 0);
  if (fuori.length === 0) return null;
  if (!sempre && rnd() >= fuori.reduce((a, m) => a + peso(m.uci)!, 0)) return null;
  return scegliPesato(fuori, (m) => peso(m.uci)!, rnd).uci;
}

export type Suggerimento =
  | { stato: 'in-arrivo' }
  | {
    stato: 'pronto'; uci: string;
    /** Valutazione a parole (scala di SPEC 3.1), con la profondità dell'analisi. */
    valutazione: { lato: Color; scala: WordScaleLabel }; depth: number; src: string;
  }
  | { stato: 'non-disponibile'; testo: string };

interface Posizione {
  fen: string;
  /** Tutte le mosse dalla posizione iniziale. */
  mosse: string[];
}
export type StatoFuori =
  | (Posizione & {
    fase: 'tocca-a-te';
    /** La mia mossa numero `numero` (da 1) su al massimo `massimo`. */
    numero: number; massimo: number;
    principi: PrincipioCalcolato[]; suggerimento: Suggerimento;
  })
  /** La mia mossa è giocata: si aspetta quella dell'avversario. */
  | (Posizione & { fase: 'attesa' })
  | (Posizione & { fase: 'fine'; motivo: 'limite' | 'partita-finita' | 'senza-mossa' | 'fermata' });

export interface OpzioniFuori {
  /** Dalla posizione iniziale; l'ultima è la mossa con cui l'avversario è uscito dal repertorio. */
  mosse: readonly string[];
  colore: Color;
  level: Level;
  dati: Pick<Dati, 'posizione'>;
  /** `null` = motore non disponibile. */
  motore: Pick<Motore, 'analizza' | 'annulla'> | null;
  rnd: () => number;
  /** Predefinito: `OUT_OF_BOOK_MAX_MY_MOVES`. */
  massimo?: number;
  attesaDatiMs?: number;
}

export interface FuoriRepertorio {
  stato(): StatoFuori;
  iscrivi(ascolta: (s: StatoFuori) => void): () => void;
  /** Qualsiasi mossa legale va bene: nessun voto. Si risolve quando l'avversario ha risposto (o la deviazione è finita). */
  muovi(uci: string): Promise<void>;
  fermati(): void;
  /** Si risolve quando il suggerimento in corso è pronto (o abbandonato). */
  attendiSuggerimento(): Promise<void>;
  chiudi(): void;
}

export function creaFuoriRepertorio(o: OpzioniFuori): FuoriRepertorio {
  const massimo = o.massimo ?? OUT_OF_BOOK_MAX_MY_MOVES;
  let ascoltatori: ((s: StatoFuori) => void)[] = [];
  let stato: StatoFuori;
  let numero = 0;
  /** Cambia a ogni mossa e alla chiusura: i risultati in ritardo si scartano. */
  let turno = 0;
  let inAnalisi = 0;
  /** Cambia a ogni annullamento: un'analisi annullata che finisce in ritardo non tocca il conto delle nuove. */
  let generazione = 0;
  let suggerito: Promise<void> = Promise.resolve();

  const emetti = (s: StatoFuori): void => {
    stato = s;
    for (const a of ascoltatori) a(s);
  };
  const fermaAnalisi = (): void => {
    if (inAnalisi > 0) o.motore?.annulla();
    inAnalisi = 0;
    generazione++;
  };
  const record = async (fen: string): Promise<PositionRecord | null> => {
    const p = Promise.resolve().then(() => o.dati.posizione(positionKey(fen))).catch(() => null);
    return entro(p, o.attesaDatiMs ?? ATTESA_DATI_MS, null);
  };
  /** Analisi precalcolata, altrimenti quella del motore nel browser; `null` = nessuna. */
  async function analisi(fen: string, salvata: Evaluation | undefined): Promise<Evaluation | null> {
    if (usableEval(salvata, MIN_EVAL_DEPTH) && salvata.pvs[0]!.moves.length > 0) return salvata;
    if (!o.motore) return null;
    inAnalisi++;
    const mia = generazione;
    try {
      const e = await o.motore.analizza(fen);
      return e.tipo === 'ok' && usableEval(e.evaluation, LIVE_ENGINE.minDepth) && e.evaluation.pvs[0]!.moves.length > 0 ? e.evaluation : null;
    } catch {
      return null;
    } finally {
      if (mia === generazione) inAnalisi--;
    }
  }
  const legale = (fen: string, uci: string): string | null => {
    try {
      const std = arroccoUciStandard(fen, uci);
      applicaUci(fen, std);
      return std;
    } catch {
      return null;
    }
  };

  function toccaATe(mosse: string[]): void {
    const fen = fenDopo(mosse);
    if (caricaPosizione(fen).isGameOver()) return emetti({ fase: 'fine', motivo: 'partita-finita', fen, mosse });
    const mio = ++turno;
    numero++;
    const base = { fase: 'tocca-a-te' as const, fen, mosse, numero, massimo, principi: principiDellaPosizione(mosse, o.colore) };
    emetti({ ...base, suggerimento: { stato: 'in-arrivo' } });
    suggerito = (async () => {
      const r = await record(fen);
      if (mio !== turno) return;
      const e = await analisi(fen, r?.eval);
      if (mio !== turno) return;
      const bianco = e ? lineScore(e.pvs[0]) : undefined;
      const uci = e ? legale(fen, e.pvs[0]!.moves[0]!) : null;
      const lato: Color = bianco !== undefined && povScore(bianco, 'w') < 0 ? 'b' : 'w';
      const scala = bianco !== undefined ? wordScaleOf(povScore(bianco, lato)) : undefined;
      emetti({
        ...base,
        suggerimento: e && uci && scala
          ? { stato: 'pronto', uci, valutazione: { lato, scala }, depth: e.depth, src: e.src }
          : { stato: 'non-disponibile', testo: ANALISI_NON_DISPONIBILE },
      });
    })();
  }

  /** La mossa dell'avversario: tra quelle giocate alla fascia, altrimenti la migliore del motore. */
  async function risposta(fen: string): Promise<string | null> {
    const r = await record(fen);
    const giocate = (r?.stats?.[o.level]?.moves ?? []).filter((m) => m.games > 0 && legale(fen, m.uci) !== null);
    if (giocate.length > 0) return legale(fen, scegliPesato(giocate, (m) => m.games, o.rnd).uci);
    const e = await analisi(fen, r?.eval);
    return e ? legale(fen, e.pvs[0]!.moves[0]!) : null;
  }

  async function muovi(mossa: string): Promise<void> {
    if (stato.fase !== 'tocca-a-te') return;
    const uci = legale(stato.fen, mossa);
    if (!uci) return;
    const mosse = [...stato.mosse, uci];
    const fen = fenDopo(mosse);
    const mio = ++turno;
    fermaAnalisi();
    if (caricaPosizione(fen).isGameOver()) return emetti({ fase: 'fine', motivo: 'partita-finita', fen, mosse });
    if (numero >= massimo) return emetti({ fase: 'fine', motivo: 'limite', fen, mosse });
    emetti({ fase: 'attesa', fen, mosse });
    const sua = await risposta(fen);
    if (mio !== turno) return;
    if (!sua) return emetti({ fase: 'fine', motivo: 'senza-mossa', fen, mosse });
    toccaATe([...mosse, sua]);
  }

  toccaATe([...o.mosse]);

  return {
    stato: () => stato,
    iscrivi(a) {
      ascoltatori.push(a);
      return () => { ascoltatori = ascoltatori.filter((x) => x !== a); };
    },
    muovi,
    fermati() {
      if (stato.fase === 'fine') return;
      turno++;
      fermaAnalisi();
      emetti({ fase: 'fine', motivo: 'fermata', fen: stato.fen, mosse: stato.mosse });
    },
    attendiSuggerimento: () => suggerito,
    chiudi() {
      turno++;
      fermaAnalisi();
      ascoltatori = [];
    },
  };
}
