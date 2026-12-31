// Richieste ai siti (SPEC_ANALISI 1): una alla volta, senza cookie, con scadenza. Nessun aggiramento:
// se un sito blocca l'app si dice all'utente di incollare il PGN.
import { GAME_IMPORT } from '../core/analisi';

export type Sito = 'chesscom' | 'lichess';
export const NOME_SITO: Record<Sito, string> = { chesscom: 'Chess.com', lichess: 'Lichess' };

export type TipoErrore =
  | 'nome-non-valido'
  | 'non-trovato'
  | 'troppe-richieste'
  | 'senza-rete'
  | 'sito-non-risponde'
  | 'sito-non-disponibile'
  | 'annullata'
  | 'pgn-illeggibile'
  | 'pgn-troppo-grande';

export class ErroreImportazione extends Error {
  constructor(
    readonly tipo: TipoErrore,
    messaggio: string,
    /** Per `troppe-richieste`: quanto manca prima di poter riprovare. */
    readonly attesaMs?: number,
    /** Per `pgn-illeggibile`: il posto della partita nel testo. */
    readonly numero?: number,
  ) {
    super(messaggio);
    this.name = 'ErroreImportazione';
  }
}

export const nonRisponde = (sito: Sito) =>
  new ErroreImportazione('sito-non-risponde', `${NOME_SITO[sito]} non risponde all'app. Puoi incollare la partita (PGN).`);

export const nonDisponibile = (sito: Sito) =>
  new ErroreImportazione('sito-non-disponibile', `${NOME_SITO[sito]} non è disponibile in questo momento. Riprova più tardi.`);

export const partitaIlleggibile = (n?: number) =>
  new ErroreImportazione('pgn-illeggibile', n ? `Non riesco a leggere la partita ${n}.` : 'Non riesco a leggere questa partita.', undefined, n);

/** I campi dei siti si tengono solo se hanno il tipo atteso e sono corti. */
export const testoCorto = (v: unknown): string | undefined =>
  typeof v === 'string' && /^[A-Za-z0-9_+/:-]{1,32}$/.test(v) ? v : undefined;
export const intero = (v: unknown, max: number): number | undefined =>
  typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= max ? v : undefined;
export const punteggio = (v: unknown): number | undefined => intero(v, 9999) || undefined;
export const oggetto = (v: unknown): v is object => typeof v === 'object' && v !== null && !Array.isArray(v);

export function nomeUtente(nome: string): string {
  const n = nome.trim();
  if (!/^[A-Za-z0-9_-]{2,30}$/.test(n)) {
    throw new ErroreImportazione('nome-non-valido', 'Il nome utente può avere da 2 a 30 lettere, numeri, "_" o "-".');
  }
  return n;
}

export interface OpzioniRete {
  fetch?: typeof fetch;
  online?: () => boolean;
  adesso?: () => number;
}

export interface Rete {
  /** Testo della risposta; lancia solo `ErroreImportazione`. */
  leggi(sito: Sito, url: string, intestazioni?: Record<string, string>, annulla?: AbortSignal): Promise<string>;
}

export function creaRete(o: OpzioniRete = {}): Rete {
  const scarica = o.fetch ?? ((u: RequestInfo | URL, i?: RequestInit) => fetch(u, i));
  const online = o.online ?? (() => typeof navigator === 'undefined' || navigator.onLine);
  const adesso = o.adesso ?? Date.now;
  const bloccato: Record<Sito, number> = { chesscom: 0, lichess: 0 };
  let coda: Promise<unknown> = Promise.resolve();

  const troppe = (sito: Sito, ms: number) =>
    new ErroreImportazione('troppe-richieste', `${NOME_SITO[sito]} chiede di aspettare. Riprova tra ${Math.ceil(ms / 1000)} secondi.`, ms);
  const annullata = () => new ErroreImportazione('annullata', 'Ricerca annullata.');

  async function richiesta(sito: Sito, url: string, intestazioni?: Record<string, string>, annulla?: AbortSignal) {
    if (annulla?.aborted) throw annullata();
    const resto = bloccato[sito] - adesso();
    if (resto > 0) throw troppe(sito, resto);
    const c = new AbortController();
    const ferma = () => c.abort();
    annulla?.addEventListener('abort', ferma);
    const scadenza = setTimeout(ferma, GAME_IMPORT.timeoutMs);
    try {
      const r = await scarica(url, {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        cache: 'no-store',
        signal: c.signal,
        ...(intestazioni ? { headers: intestazioni } : {}),
      });
      if (r.status === 404) {
        throw new ErroreImportazione('non-trovato', `Non trovo questo nome su ${NOME_SITO[sito]}. Controlla come è scritto.`);
      }
      if (r.status === 429) {
        bloccato[sito] = adesso() + GAME_IMPORT.retryAfterMs;
        throw troppe(sito, GAME_IMPORT.retryAfterMs);
      }
      if (r.status >= 500) throw nonDisponibile(sito);
      if (!r.ok) throw nonRisponde(sito);
      return await r.text();
    } catch (e) {
      if (e instanceof ErroreImportazione) throw e;
      if (annulla?.aborted) throw annullata();
      if (!online()) {
        throw new ErroreImportazione('senza-rete', 'Serve internet per cercare le partite. Quelle già salvate si aprono lo stesso.');
      }
      throw nonRisponde(sito);
    } finally {
      clearTimeout(scadenza);
      annulla?.removeEventListener('abort', ferma);
    }
  }

  return {
    leggi(sito, url, intestazioni, annulla) {
      const p = coda.then(() => richiesta(sito, url, intestazioni, annulla));
      coda = p.catch(() => undefined);
      return p;
    },
  };
}
