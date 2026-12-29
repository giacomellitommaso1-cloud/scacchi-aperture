// La sfida a tempo (SPEC_V2 4): stato puro con `iscrivi`, senza DOM. Scrive SOLO in `answers`: mai `cards`, `reviews`
// o `puzzleAttempts`, quindi né i ripassi né il punteggio dei puzzle cambiano.
import type { Color, ExtraAnswer } from '../core/model/types';
import { CHALLENGE } from '../core/params';
import { clampToleranceCp } from '../core/repertoire';
import { giudicaDaDati, mossaLegale } from '../core/srs/giudizio';
import type { Giudizio } from '../core/srs/giudizio';
import type { Dati } from '../data';
import { giocaPuzzle, iniziaPuzzle } from '../puzzles';
import type { StatoPuzzle } from '../puzzles';
import type { Storage } from '../storage';
import { creaCronometro, leggi, passa, pausa, riprendi, scaduto } from './cronometro';
import type { Carta } from './mazzo';

export interface Domanda {
  carta: Carta;
  /** Posizione in cui muovere ora (nei puzzle cambia dopo ogni mossa giusta). */
  fen: string;
  lato: Color;
}
export interface EsitoSfida {
  domanda: Domanda;
  risultato: Giudizio;
  giocata: string;
  /** La mossa del repertorio, o quella della soluzione. */
  giusta: string;
}
export interface RiepilogoSfida {
  /** Senza le `senza-analisi`. */
  risposte: number;
  /** `giusta` ed `equivalente`. */
  giuste: number;
  errori: EsitoSfida[];
  motivo: 'tempo' | 'contenuti' | 'chiusa';
}
export type StatoSfida = { restanteMs: number | null } & (
  | { fase: 'domanda'; domanda: Domanda; numero: number }
  /** `attesa`: la schermata chiama `avanti()` dopo `attesaMs` (o a un tocco). `avviso`: risposta non salvata. */
  | { fase: 'esito'; esito: EsitoSfida; attesaMs: number; avviso?: string }
  | { fase: 'pausa' }
  | { fase: 'finita'; riepilogo: RiepilogoSfida }
);

export interface OpzioniSfida {
  /** Da `preparaMazzo`, con almeno una carta. */
  carte: readonly Carta[];
  /** 1, 3, 5 o 0 (senza limite). */
  minuti: number;
  run: string;
  storage: { answers: Pick<Storage['answers'], 'add'> };
  dati: Pick<Dati, 'posizione' | 'confutazioni'>;
  toleranceCp?: number;
  /** `performance.now()`. */
  orologio?: () => number;
  now?: () => Date;
  attesaDatiMs?: number;
}

export interface Sfida {
  stato(): StatoSfida;
  iscrivi(ascolta: (s: StatoSfida) => void): () => void;
  /** Da chiamare spesso (ogni 100-500 ms): conta il tempo. */
  scatto(): void;
  /**
   * La mossa dell'utente. Illegale o fuori tempo = ignorata (`null`). Nei puzzle di due mosse, dopo la prima giusta si resta in
   * `domanda` e si restituisce la risposta dell'avversario.
   */
  rispondi(uci: string): Promise<{ avversario?: string } | null>;
  avanti(): void;
  /** `visibilitychange` verso nascosto e `pagehide`. */
  pausa(): void;
  riprendi(): void;
  /** «Esci»: le risposte date restano. */
  chiudi(): void;
}

export function creaSfida(o: OpzioniSfida): Sfida {
  const orologio = o.orologio ?? (() => performance.now());
  const now = o.now ?? (() => new Date());
  let crono = creaCronometro(o.minuti, orologio());
  let indice = 0;
  let puzzle: StatoPuzzle | null = null;
  let domanda!: Domanda;
  let esito: EsitoSfida | null = null;
  let avviso: string | undefined;
  let motivo: RiepilogoSfida['motivo'] | null = null;
  let occupata = false;
  /** Tempo speso quando è uscita la domanda. */
  let inizio = 0;
  const esiti: EsitoSfida[] = [];
  let ascoltatori: ((s: StatoSfida) => void)[] = [];

  const riepilogo = (): RiepilogoSfida => {
    const contate = esiti.filter((e) => e.risultato !== 'senza-analisi');
    return {
      risposte: contate.length, giuste: contate.filter((e) => e.risultato !== 'sbagliata').length,
      errori: contate.filter((e) => e.risultato === 'sbagliata'), motivo: motivo ?? 'chiusa',
    };
  };
  const vista = (): StatoSfida => {
    const restanteMs = crono.restanteMs;
    if (crono.fase === 'finita') return { fase: 'finita', restanteMs, riepilogo: riepilogo() };
    if (crono.fase === 'pausa') return { fase: 'pausa', restanteMs };
    if (crono.fase === 'esito' && esito) {
      const attesaMs = esito.risultato === 'sbagliata' ? CHALLENGE.wrongMs : CHALLENGE.rightMs;
      return { fase: 'esito', restanteMs, esito, attesaMs, ...(avviso ? { avviso } : {}) };
    }
    return { fase: 'domanda', restanteMs, domanda, numero: indice };
  };
  const emetti = (): void => {
    const s = vista();
    for (const a of ascoltatori) a(s);
  };
  const finisci = (m: RiepilogoSfida['motivo']): void => {
    crono = passa(crono, 'finita', orologio());
    motivo = m;
    emetti();
  };

  /** La prossima carta mostrabile; `false` se il mazzo è finito. */
  function pesca(): boolean {
    for (;;) {
      const carta = o.carte[indice++];
      if (!carta) return false;
      puzzle = carta.tipo === 'puzzle' ? iniziaPuzzle(carta.puzzle) : null;
      if (carta.tipo === 'repertorio') domanda = { carta, fen: carta.fen, lato: carta.color };
      else if (puzzle) domanda = { carta, fen: puzzle.fen, lato: puzzle.lato };
      else continue;
      esito = null;
      avviso = undefined;
      inizio = crono.spesoMs;
      return true;
    }
  }

  async function giudica(carta: Carta & { tipo: 'repertorio' }, uci: string): Promise<Giudizio> {
    let t: ReturnType<typeof setTimeout> | undefined;
    const limite = new Promise<Giudizio>((ok) => { t = setTimeout(() => ok('senza-analisi'), o.attesaDatiMs ?? CHALLENGE.waitDataMs); });
    const risultato = await Promise.race([
      giudicaDaDati({
        fen: carta.fen, uci, attesa: carta.uci, colore: carta.color, sogliaCp: clampToleranceCp(o.toleranceCp), dati: o.dati,
      }),
      limite,
    ]);
    clearTimeout(t);
    return risultato;
  }

  /** La domanda è chiusa: si ferma il tempo, si giudica e si salva subito. */
  async function chiudiDomanda(giocata: string, giusta: string, giudizio: Promise<Giudizio> | Giudizio): Promise<void> {
    occupata = true;
    const questa = domanda;
    const ms = Math.round(crono.spesoMs - inizio);
    crono = passa(crono, 'esito', orologio());
    try {
      const risultato = await giudizio;
      const e: EsitoSfida = { domanda: questa, risultato, giocata, giusta };
      esiti.push(e);
      const record: Omit<ExtraAnswer, 'id' | 'deviceId'> = {
        ts: now().toISOString(), kind: 'sfida', run: o.run, item: questa.carta.item, answerUci: giocata, result: risultato, ms,
      };
      try {
        await o.storage.answers.add(record);
      } catch (x) {
        avviso = x instanceof Error && x.name === 'StorageError' ? x.message : 'Risposta non salvata.';
      }
      esito = e;
    } finally {
      occupata = false;
      emetti();
    }
  }

  if (!pesca()) {
    crono = passa(crono, 'finita', orologio());
    motivo = 'contenuti';
  }

  return {
    stato: vista,
    iscrivi(a) {
      ascoltatori.push(a);
      return () => { ascoltatori = ascoltatori.filter((x) => x !== a); };
    },
    scatto() {
      if (crono.fase !== 'domanda') return;
      crono = leggi(crono, orologio());
      emetti();
    },
    async rispondi(mossa) {
      if (crono.fase !== 'domanda' || occupata) return null;
      // Anche a tempo scaduto la domanda a video si può chiudere, e conta.
      crono = leggi(crono, orologio());
      const carta = domanda.carta;
      const uci = mossaLegale(domanda.fen, mossa);
      if (uci === null) return null;
      if (carta.tipo === 'repertorio') {
        await chiudiDomanda(uci, carta.uci, giudica(carta, uci));
        return {};
      }
      const attesa = puzzle!.soluzione[puzzle!.passo]!;
      const r = giocaPuzzle(puzzle!, uci);
      if (r.tipo === 'illegale') return null;
      if (r.tipo === 'giusta') {
        puzzle = r.stato;
        domanda = { ...domanda, fen: r.stato.fen };
        emetti();
        return { avversario: r.risposta };
      }
      // Un tentativo solo: il primo errore chiude.
      await chiudiDomanda(uci, attesa, r.tipo === 'risolto' ? 'giusta' : 'sbagliata');
      return {};
    },
    avanti() {
      if (crono.fase !== 'esito' || occupata) return;
      if (scaduto(crono)) return finisci('tempo');
      crono = passa(crono, 'domanda', orologio());
      if (!pesca()) return finisci('contenuti');
      emetti();
    },
    pausa() {
      if (crono.fase !== 'domanda' && crono.fase !== 'esito') return;
      crono = pausa(crono, orologio());
      emetti();
    },
    riprendi() {
      if (crono.fase !== 'pausa') return;
      crono = riprendi(crono, orologio());
      emetti();
    },
    chiudi() {
      if (crono.fase !== 'finita') finisci('chiusa');
    },
  };
}
