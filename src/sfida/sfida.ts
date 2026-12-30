// Il motore della sfida a tempo (SPEC_V2 4) e delle gare (SPEC_HUB 6.3): stato puro con `iscrivi`, senza DOM. Scrive SOLO in
// `answers` e, alla fine, un `Run` in `runs`: mai `cards`, `reviews` o `puzzleAttempts`, quindi né i ripassi né il punteggio
// dei puzzle cambiano.
import type { Color, ExtraAnswer, Run } from '../core/model/types';
import { CHALLENGE, GARE } from '../core/params';
import { clampToleranceCp } from '../core/repertoire';
import { giudicaDaDati, mossaLegale } from '../core/srs/giudizio';
import type { Giudizio } from '../core/srs/giudizio';
import type { Dati } from '../data';
import { giocaPuzzle, iniziaPuzzle } from '../puzzles';
import type { StatoPuzzle } from '../puzzles';
import type { Storage } from '../storage';
import { creaCronometro, leggi, passa, pausa, riprendi, scaduto } from './cronometro';
import type { Carta, CartaRepertorio } from './mazzo';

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
  /** `errore`: regola «fino all'errore». `senza-analisi`: la terza in una gara, che si chiude senza chiamarla errore. */
  motivo: 'tempo' | 'errore' | 'senza-analisi' | 'contenuti' | 'chiusa';
}

/** I dati del `Run` di una gara che la sfida non sa da sola. */
export interface PartitaGara {
  /** `categoria()`: con che cosa si confronta il record. */
  cat: string;
  seed?: string;
  seq?: string | undefined;
  /** Predefinito: la regola (`errore` o `tempo`). */
  game?: Run['game'];
  /** Duello: punti di chi ha invitato. */
  rival?: number;
}
export type RunNuovo = Omit<Run, 'day' | 'deviceId'>;
/**
 * Dove tenere i punteggi non ancora salvati (app chiusa a metà, scrittura fallita): `bozzaIn`, `recuperaGara`. Una bozza per
 * gara: quella di una gara non tocca le altre.
 */
export interface BozzaGara {
  /** La più vecchia. */
  leggi(): RunNuovo | null;
  tutte(): RunNuovo[];
  salva(run: RunNuovo): void;
  /** Toglie la bozza solo se è quella di `id`. */
  togli(id: string): void;
  /** La gara `id` è in corso: finché non si chiama il risultato, `seLibera` la salta. */
  occupa(id: string): () => void;
  /** Esegue `f` solo se nessuna scheda tiene `id`. */
  seLibera(id: string, f: () => Promise<void>): Promise<void>;
}
export type StatoSfida = { restanteMs: number | null } & (
  | { fase: 'domanda'; domanda: Domanda; numero: number }
  /**
   * `attesa`: la schermata chiama `avanti()` dopo `attesaMs` (o a un tocco). `avviso`: risposta non salvata. `ultima`: dopo
   * `avanti()` la gara è finita.
   */
  | { fase: 'esito'; esito: EsitoSfida; attesaMs: number; ultima?: true; avviso?: string }
  | { fase: 'pausa' }
  /** `avviso`: il risultato della gara (o l'ultima risposta) non è stato salvato; può arrivare con uno stato successivo. */
  | { fase: 'finita'; riepilogo: RiepilogoSfida; avviso?: string }
);

export interface OpzioniSfida {
  /** Da `preparaMazzo` o da `sequenza`. Si consumano una alla volta. */
  carte: Iterable<Carta>;
  /** `errore` = finisce al primo errore. Predefinita `tempo`. */
  regola?: 'tempo' | 'errore';
  /**
   * `gara` = sulle aperture con seme: soglia uguale per tutti (`GARE.sogliaCp`) e chiusura alla terza `senza-analisi`.
   * Predefinita `sfida` (mie posizioni e puzzle): vale la tolleranza dell'utente.
   */
  kind?: 'sfida' | 'gara';
  /** Se c'è, alla fine si salva un `Run` (serve `storage.runs`); senza risposte non si salva. */
  partita?: PartitaGara;
  bozza?: BozzaGara;
  /** 1, 3, 5 o 0 (senza limite). */
  minuti: number;
  run: string;
  storage: { answers: Pick<Storage['answers'], 'add'>; runs?: Pick<Storage['runs'], 'add'> };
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
  /** «Esci»: le risposte date e i punti restano. */
  chiudi(): void;
  /** Si risolve quando il `Run` è scritto (subito, se non c'è niente da scrivere). */
  salvata(): Promise<void>;
}

/** Il giudizio di una mossa (già legale) su una posizione del repertorio; dati troppo lenti = `senza-analisi`. */
export async function giudicaCarta(
  carta: CartaRepertorio, uci: string, o: { dati: OpzioniSfida['dati']; sogliaCp: number; attesaDatiMs?: number | undefined },
): Promise<Giudizio> {
  let t: ReturnType<typeof setTimeout> | undefined;
  const limite = new Promise<Giudizio>((ok) => { t = setTimeout(() => ok('senza-analisi'), o.attesaDatiMs ?? CHALLENGE.waitDataMs); });
  const risultato = await Promise.race([
    giudicaDaDati({
      // Anche la mossa di un'altra apertura scelta, nella stessa posizione, è di repertorio.
      fen: carta.fen, uci, attesa: carta.accettate?.includes(uci) ? uci : carta.uci, colore: carta.color, sogliaCp: o.sogliaCp, dati: o.dati,
    }),
    limite,
  ]);
  clearTimeout(t);
  return risultato;
}

export function creaSfida(o: OpzioniSfida): Sfida {
  const orologio = o.orologio ?? (() => performance.now());
  const now = o.now ?? (() => new Date());
  let crono = creaCronometro(o.minuti, orologio());
  const carte = o.carte[Symbol.iterator]();
  const regola = o.regola ?? 'tempo';
  const gara = o.kind === 'gara';
  const sogliaCp = gara ? GARE.sogliaCp : clampToleranceCp(o.toleranceCp);
  let numero = 0;
  /** La linea chiusa da una `senza-analisi`. */
  let lineaChiusa: number | undefined;
  let senzaAnalisi = 0;
  let salvataggio: Promise<void> | null = null;
  /** La bozza è «in corso» dalla prima domanda al salvataggio. */
  let libera: (() => void) | null = null;
  const rilascia = (): void => {
    libera?.();
    libera = null;
  };
  let puzzle: StatoPuzzle | null = null;
  let domanda!: Domanda;
  let esito: EsitoSfida | null = null;
  let avviso: string | undefined;
  /** Il `Run` non si è salvato: resta fino alla fine. */
  let avvisoGara: string | undefined;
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
    if (crono.fase === 'finita') {
      const a = avvisoGara ?? avviso;
      return { fase: 'finita', restanteMs, riepilogo: riepilogo(), ...(a ? { avviso: a } : {}) };
    }
    if (crono.fase === 'pausa') return { fase: 'pausa', restanteMs };
    if (crono.fase === 'esito' && esito) {
      const attesaMs = esito.risultato === 'sbagliata' ? CHALLENGE.wrongMs : CHALLENGE.rightMs;
      return { fase: 'esito', restanteMs, esito, attesaMs, ...(motivo ? { ultima: true as const } : {}), ...(avviso ? { avviso } : {}) };
    }
    return { fase: 'domanda', restanteMs, domanda, numero };
  };
  const emetti = (): void => {
    const s = vista();
    for (const a of ascoltatori) a(s);
  };
  const record = (): RunNuovo => {
    const r = riepilogo();
    const p = o.partita!;
    const fine = r.motivo === 'senza-analisi' ? 'chiusa' : r.motivo;
    return {
      id: o.run, ts: now().toISOString(), game: p.game ?? regola, cat: p.cat, score: r.giuste, total: r.risposte,
      ms: Math.round(crono.spesoMs), end: fine,
      ...(p.seed !== undefined ? { seed: p.seed } : {}), ...(p.seq !== undefined ? { seq: p.seq } : {}),
      ...(p.rival !== undefined ? { rival: p.rival } : {}),
    };
  };
  /** Una volta sola per gara. Se la scrittura non riesce la bozza resta e ci riprova `recuperaGara`. */
  const salvaRun = (): void => {
    if (salvataggio) return;
    if (!o.partita || !o.storage.runs || esiti.length === 0) return rilascia();
    const run = record();
    o.bozza?.salva(run);
    salvataggio = o.storage.runs.add(run).then(
      () => o.bozza?.togli(run.id),
      (x: unknown) => {
        avvisoGara = x instanceof Error && x.name === 'StorageError' ? x.message : 'Risultato non salvato.';
        // La schermata può essere già sullo stato finale.
        emetti();
      },
    // Scrittura fallita compresa: la bozza si può recuperare.
    ).finally(rilascia);
  };
  /** La gara è finita; il motivo già deciso (errore, terza senza analisi) non cambia. */
  const finisci = (m: RiepilogoSfida['motivo']): void => {
    crono = passa(crono, 'finita', orologio());
    motivo ??= m;
    // Con un giudizio in corso salva `chiudiDomanda`, quando ha anche quella risposta.
    if (!occupata) salvaRun();
    emetti();
  };

  /** La prossima carta mostrabile; `false` se il mazzo è finito. */
  function pesca(): boolean {
    for (;;) {
      const prossima = carte.next();
      if (prossima.done) return false;
      const carta = prossima.value;
      if (carta.tipo === 'repertorio' && carta.linea !== undefined && carta.linea === lineaChiusa) continue;
      puzzle = carta.tipo === 'puzzle' ? iniziaPuzzle(carta.puzzle) : null;
      if (carta.tipo === 'repertorio') domanda = { carta, fen: carta.fen, lato: carta.color };
      else if (puzzle) domanda = { carta, fen: puzzle.fen, lato: puzzle.lato };
      else continue;
      numero++;
      esito = null;
      avviso = undefined;
      inizio = crono.spesoMs;
      return true;
    }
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
      if (risultato === 'senza-analisi') {
        senzaAnalisi++;
        if (questa.carta.tipo === 'repertorio') lineaChiusa = questa.carta.linea;
      }
      if (crono.fase !== 'finita') {
        if (regola === 'errore' && risultato === 'sbagliata') motivo = 'errore';
        else if (gara && senzaAnalisi >= GARE.maxSenzaAnalisi) motivo = 'senza-analisi';
      }
      // Prima di ogni attesa: se l'app si chiude qui, i punti non si perdono.
      if (o.partita) o.bozza?.salva(record());
      const risposta: Omit<ExtraAnswer, 'id' | 'deviceId'> = {
        ts: now().toISOString(), kind: o.kind ?? 'sfida', run: o.run, item: questa.carta.item, answerUci: giocata, result: risultato, ms,
      };
      try {
        await o.storage.answers.add(risposta);
      } catch (x) {
        avviso = x instanceof Error && x.name === 'StorageError' ? x.message : 'Risposta non salvata.';
      }
      esito = e;
    } finally {
      occupata = false;
      if (motivo) {
        salvaRun();
        await salvataggio;
      }
      emetti();
    }
  }

  if (!pesca()) {
    crono = passa(crono, 'finita', orologio());
    motivo = 'contenuti';
  } else if (o.partita && o.storage.runs) libera = o.bozza?.occupa(o.run) ?? null;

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
        await chiudiDomanda(uci, carta.uci, giudicaCarta(carta, uci, { dati: o.dati, sogliaCp, attesaDatiMs: o.attesaDatiMs }));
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
      if (motivo) return finisci(motivo);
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
    salvata: () => salvataggio ?? Promise.resolve(),
  };
}
