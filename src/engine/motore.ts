// Motore Stockfish nel browser (SPEC 3.10.4): un Web Worker con Stockfish 19.0.2 single-thread, senza
// COOP/COEP. Il file di Stockfish è già un Worker (parla UCI con postMessage): il lavoro pesante sta
// fuori dal thread dell'interfaccia. Qui ci sono la coda, i limiti di tempo e la conversione in `Evaluation`.
//
// Regola n.1: con tempo scaduto, profondità < `minDepth`, analisi annullata o errore il risultato è
// sempre `non-disponibile`; non si restituisce mai un risultato parziale.
import type { Evaluation } from '../core/model';
import { ENGINE_FULL, LIVE_ENGINE } from '../core/params';
import { caricaPosizione } from '../core/chess';
import { daInfo, leggiInfo, ultimaLinea } from './uci';
import type { InfoMotore } from './uci';

export type VarianteMotore = 'lite' | 'completo';

/** Identificatore della fonte scritto in `Evaluation.src`. */
export const SRC_MOTORE: Record<VarianteMotore, string> = {
  lite: 'stockfish 19.0.2 lite single',
  completo: 'stockfish 19.0.2 full single',
};

/**
 * File del Worker, relativi alla base dell'app. Il `.wasm` sta accanto al `.js` con lo stesso nome.
 * La variante completa si scarica a richiesta (V1-063): quel compito mette il suo `.wasm` in cache e
 * passa qui `urlScript`; senza `urlScript` si usa questo percorso.
 */
export const FILE_MOTORE: Record<VarianteMotore, string> = {
  lite: 'engine/stockfish-19-lite-single.js',
  completo: 'engine/full/stockfish-19-single.js',
};

export type MotivoNonDisponibile =
  | 'tempo-scaduto'
  | 'profondita-insufficiente'
  | 'annullata'
  | 'posizione-non-valida'
  | 'senza-risultato'
  | 'errore';

export type EsitoAnalisi =
  | { tipo: 'ok'; evaluation: Evaluation }
  | { tipo: 'non-disponibile'; motivo: MotivoNonDisponibile };

export interface OpzioniAnalisi {
  /** Millisecondi di `go movetime` (predefinito 2000). */
  movetimeMs?: number;
  /** Profondità massima (predefinito 18). */
  maxDepth?: number;
  /** Tempo totale dalla richiesta, avvio compreso (predefinito 5000). */
  totaleMs?: number;
  /** Profondità minima per accettare il risultato (predefinito 10). */
  minDepth?: number;
}

/** La parte di `Worker` che serve: permette di provare il motore con un finto Worker. */
export interface LavoratoreUci {
  postMessage(riga: string): void;
  terminate(): void;
  onmessage: ((e: { data: unknown }) => void) | null;
  onerror: ((e: unknown) => void) | null;
}

export interface OpzioniMotore {
  /** `lite` (predefinita) o `completo`. */
  variante?: VarianteMotore;
  /** URL completo del file `.js` del motore; di norma si lascia vuoto. */
  urlScript?: string;
  /** Hash in MB (predefinito 16). */
  hashMb?: number;
  /**
   * Avviso sull'avvio del Worker: `riuscito` quando risponde `readyok`, `fallito` se il Worker dà errore,
   * non parte o non risponde entro `avvioMaxMs`. Serve a tornare alla lite se il completo non regge (V1-063).
   */
  alAvvio?: (esito: 'riuscito' | 'fallito') => void;
  /** Tempo massimo per l'avvio, solo se c'è `alAvvio` (predefinito `ENGINE_FULL.startTimeoutMs`). */
  avvioMaxMs?: number;
  /** Per i test: crea il Worker al posto di `new Worker(url)`. */
  creaLavoratore?: (url: string) => LavoratoreUci;
}

export interface Motore {
  readonly variante: VarianteMotore;
  /** Avvia il Worker in anticipo (facoltativo: `analizza` lo fa da sola). */
  avvia(): void;
  /**
   * Analizza una posizione. Le richieste si mettono in coda e vanno una alla volta.
   * Non lancia mai: ogni fallimento è `non-disponibile` con il suo motivo.
   */
  analizza(fen: string, opzioni?: OpzioniAnalisi): Promise<EsitoAnalisi>;
  /** Annulla l'analisi in corso e quelle in coda (esito `annullata`). */
  annulla(): void;
  /** Chiude il Worker e annulla tutto. Dopo `termina` il motore non si usa più. */
  termina(): void;
}

interface Richiesta {
  fen: string;
  opzioni: Required<OpzioniAnalisi>;
  inizio: number;
  /** Scade dopo `totaleMs` dalla richiesta (avvio del motore compreso). */
  timer?: ReturnType<typeof setTimeout>;
  ok: (e: EsitoAnalisi) => void;
}

const ATTESA_STOP_MS = 1500;
const nonDisp = (motivo: MotivoNonDisponibile): EsitoAnalisi => ({ tipo: 'non-disponibile', motivo });

function urlDi(variante: VarianteMotore, urlScript?: string): string {
  if (urlScript) return urlScript;
  const base = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';
  return `${base}${FILE_MOTORE[variante]}`;
}

export function creaMotore(o: OpzioniMotore = {}): Motore {
  const variante = o.variante ?? 'lite';
  const hash = o.hashMb ?? LIVE_ENGINE.hashMb;
  const src = SRC_MOTORE[variante];
  const crea = o.creaLavoratore ?? ((url: string) => new Worker(url) as unknown as LavoratoreUci);

  let lav: LavoratoreUci | null = null;
  let terminato = false;
  let pronto = false; // uciok + readyok ricevuti
  const coda: Richiesta[] = [];
  let corrente: Richiesta | null = null;
  let fase: 'avvio' | 'pronto' | 'analisi' | 'arresto' = 'avvio';
  let infos: InfoMotore[] = [];
  let annullata = false;
  let scaduta = false;
  let timerStop: ReturnType<typeof setTimeout> | undefined;
  let timerAvvio: ReturnType<typeof setTimeout> | undefined;

  const invia = (riga: string) => lav?.postMessage(riga);

  function chiudiCorrente(esito: EsitoAnalisi) {
    const r = corrente;
    corrente = null;
    infos = [];
    annullata = false;
    scaduta = false;
    if (r) risolvi(r, esito);
  }

  function risolvi(r: Richiesta, esito: EsitoAnalisi) {
    clearTimeout(r.timer);
    r.ok(esito);
  }

  function avviaLavoratore() {
    if (lav || terminato) return;
    try {
      lav = crea(urlDi(variante, o.urlScript));
    } catch {
      lav = null;
      o.alAvvio?.('fallito');
      guasto();
      return;
    }
    const questo = lav;
    // Messaggi ed errori di un Worker già sostituito o chiuso si ignorano.
    questo.onmessage = (e) => {
      if (lav === questo && typeof e.data === 'string') riga(e.data);
    };
    questo.onerror = () => {
      if (lav === questo) guasto();
    };
    fase = 'avvio';
    if (o.alAvvio) {
      timerAvvio = setTimeout(() => {
        if (lav === questo && !pronto) guasto();
      }, o.avvioMaxMs ?? ENGINE_FULL.startTimeoutMs);
    }
    invia('uci');
  }

  /** Il Worker non parte o si rompe: tutto ciò che è in attesa è "non disponibile" e si riparte alla prossima richiesta. */
  function guasto() {
    clearTimeout(timerStop);
    clearTimeout(timerAvvio);
    if (lav && !pronto && !terminato) o.alAvvio?.('fallito');
    try {
      lav?.terminate();
    } catch {
      /* già chiuso */
    }
    lav = null;
    pronto = false;
    fase = 'avvio';
    if (corrente) chiudiCorrente(nonDisp('errore'));
    for (const r of coda.splice(0)) risolvi(r, nonDisp('errore'));
  }

  /** `stop` senza `bestmove`: si chiude il Worker, si chiude la corrente e la coda riparte con un Worker nuovo. */
  function riavvia() {
    clearTimeout(timerStop);
    const esito = nonDisp(annullata ? 'annullata' : scaduta ? 'tempo-scaduto' : 'errore');
    try {
      lav?.terminate();
    } catch {
      /* già chiuso */
    }
    lav = null;
    pronto = false;
    fase = 'avvio';
    chiudiCorrente(esito);
    if (!terminato && coda.length) avviaLavoratore();
  }

  function riga(testo: string) {
    const r = testo.trim();
    if (fase === 'avvio') {
      if (r === 'uciok') {
        invia(`setoption name Hash value ${hash}`);
        invia('isready');
      } else if (r === 'readyok') {
        pronto = true;
        fase = 'pronto';
        clearTimeout(timerAvvio);
        o.alAvvio?.('riuscito');
        prossima();
      }
      return;
    }
    if (fase === 'analisi' || fase === 'arresto') {
      const i = leggiInfo(r);
      if (i) infos.push(i);
      else if (r.startsWith('bestmove')) fineAnalisi();
    }
  }

  function fineAnalisi() {
    clearTimeout(timerStop);
    const r = corrente;
    if (!r) return;
    let esito: EsitoAnalisi;
    if (annullata) esito = nonDisp('annullata');
    else if (scaduta || Date.now() - r.inizio > r.opzioni.totaleMs) esito = nonDisp('tempo-scaduto');
    else {
      const u = ultimaLinea(infos);
      if (!u) esito = nonDisp('senza-risultato');
      else if (u.depth < r.opzioni.minDepth) esito = nonDisp('profondita-insufficiente');
      else {
        try {
          esito = { tipo: 'ok', evaluation: daInfo(r.fen, u, src) };
        } catch {
          esito = nonDisp('errore'); // PV con una mossa illegale: mai usarla
        }
      }
    }
    fase = 'pronto';
    chiudiCorrente(esito);
    prossima();
  }

  /** Ferma l'analisi in corso: `stop` e si aspetta `bestmove` (UCI non vuole altri comandi prima). */
  function ferma() {
    if (fase !== 'analisi') return;
    fase = 'arresto';
    invia('stop');
    // Se `bestmove` non arriva, il Worker è bloccato: lo si chiude (riparte alla prossima richiesta).
    const bloccata = corrente;
    clearTimeout(timerStop);
    timerStop = setTimeout(() => {
      if (corrente && corrente === bloccata && fase === 'arresto') riavvia();
    }, ATTESA_STOP_MS);
  }

  function prossima() {
    if (terminato || corrente || !pronto || fase !== 'pronto') return;
    const r = coda.shift();
    if (!r) return;
    const resto = r.opzioni.totaleMs - (Date.now() - r.inizio);
    if (resto <= 0) {
      risolvi(r, nonDisp('tempo-scaduto'));
      prossima();
      return;
    }
    corrente = r;
    fase = 'analisi';
    infos = [];
    annullata = false;
    scaduta = false;
    invia('ucinewgame');
    invia(`position fen ${r.fen}`);
    invia(`go movetime ${Math.min(r.opzioni.movetimeMs, resto)} depth ${r.opzioni.maxDepth}`);
  }

  return {
    variante,
    avvia: avviaLavoratore,
    analizza(fen, opzioni = {}) {
      if (terminato) return Promise.resolve(nonDisp('annullata'));
      try {
        caricaPosizione(fen);
      } catch {
        return Promise.resolve(nonDisp('posizione-non-valida'));
      }
      // Una profondità massima sotto la minima non può mai dare un risultato accettabile (0 non vuol dire "predefinita").
      const massima = opzioni.maxDepth ?? LIVE_ENGINE.maxDepth;
      if (!(massima >= (opzioni.minDepth ?? LIVE_ENGINE.minDepth))) return Promise.resolve(nonDisp('profondita-insufficiente'));
      return new Promise<EsitoAnalisi>((ok) => {
        const richiesta: Richiesta = {
          fen,
          inizio: Date.now(),
          ok,
          opzioni: {
            movetimeMs: opzioni.movetimeMs ?? LIVE_ENGINE.movetimeMs,
            maxDepth: opzioni.maxDepth ?? LIVE_ENGINE.maxDepth,
            totaleMs: opzioni.totaleMs ?? LIVE_ENGINE.totalLimitMs,
            minDepth: opzioni.minDepth ?? LIVE_ENGINE.minDepth,
          },
        };
        // Il limite totale conta dalla richiesta (avvio compreso): allo scadere, se è ancora in coda
        // si toglie; se è in corso, `stop` e "tempo scaduto".
        richiesta.timer = setTimeout(() => {
          if (corrente === richiesta) {
            scaduta = true;
            ferma();
            return;
          }
          const i = coda.indexOf(richiesta);
          if (i >= 0) coda.splice(i, 1);
          richiesta.ok(nonDisp('tempo-scaduto'));
        }, richiesta.opzioni.totaleMs);
        coda.push(richiesta);
        if (!lav) avviaLavoratore();
        else prossima();
      });
    },
    annulla() {
      for (const r of coda.splice(0)) risolvi(r, nonDisp('annullata'));
      if (corrente) {
        annullata = true;
        ferma();
      }
    },
    termina() {
      if (terminato) return;
      terminato = true;
      clearTimeout(timerStop);
      clearTimeout(timerAvvio);
      for (const r of coda.splice(0)) risolvi(r, nonDisp('annullata'));
      if (corrente) chiudiCorrente(nonDisp('annullata'));
      try {
        lav?.terminate();
      } catch {
        /* già chiuso */
      }
      lav = null;
    },
  };
}
