// Client HTTP della pipeline (SPEC 4.1): una richiesta alla volta per host, pausa tra le richieste a Lichess,
// attese su 429, cache su disco delle risposte 200 e 404, opzione --solo-cache, token solo per l'explorer.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import {
  EXPLORER_PAUSE_MS, HTTP_MAX_ATTEMPTS, HTTP_TIMEOUT_MS, RATE_LIMIT_WAIT_MAX_MS, RATE_LIMIT_WAIT_MS,
} from '../../src/core/params';
import { hasSecret } from '../../src/core/model';
import { contieneToken, oscura, scriviSicuro } from './segreti';
import { ErroreTokenMancante, MESSAGGIO_TOKEN_RIFIUTATO, leggiToken, RADICE } from './token';

/** Domini consentiti (CLAUDE.md). */
export const HOST_CONSENTITI: readonly string[] = [
  'lichess.org', 'explorer.lichess.ovh', 'database.lichess.org',
  'github.com', 'api.github.com', 'raw.githubusercontent.com', 'codeload.github.com', 'objects.githubusercontent.com',
  'registry.npmjs.org',
];
/** Unico host a cui si manda il token. */
export const HOST_TOKEN = 'explorer.lichess.ovh';
/** Salti di redirect consentiti. */
const MAX_REDIRECT = 3;
const USER_AGENT = 'dati-aperture/1.0';
const INTESTAZIONI_UTILI = ['content-type', 'etag', 'last-modified', 'content-length'] as const;

export class ErroreHttp extends Error {
  constructor(messaggio: string, readonly stato?: number) {
    super(messaggio);
    this.name = 'ErroreHttp';
  }
}
/** Il flusso non dà byte da troppo tempo. */
export class ErroreFlussoFermo extends ErroreHttp {}
/** Tutti i tentativi di una richiesta sono falliti. */
export class ErroreTentativi extends ErroreHttp {}
export class ErroreCacheAssente extends Error {
  constructor(readonly url: string) {
    super(`--solo-cache: risposta non presente in cache per ${url}`);
    this.name = 'ErroreCacheAssente';
  }
}
/** Errore lanciato dal consumatore di `flusso` (per esempio di parsing): non si ritenta mai. */
export class ErroreConsumatore extends Error {
  constructor(readonly causa: unknown) {
    super(`Errore del consumatore del flusso: ${causa instanceof Error ? causa.message : String(causa)}`);
    this.name = 'ErroreConsumatore';
  }
}
export class ErroreTokenRifiutato extends ErroreTokenMancante {
  constructor() {
    super(MESSAGGIO_TOKEN_RIFIUTATO);
    this.name = 'ErroreTokenRifiutato';
  }
}

export interface RispostaHttp {
  url: string;
  stato: 200 | 404;
  corpo: string;
  intestazioni: Record<string, string>;
  /** Quando è stata scaricata (ISO). */
  scaricataIl: string;
  daCache: boolean;
}

export interface OpzioniClient {
  cartellaCache?: string; // predefinita: <radice>/.cache/http
  soloCache?: boolean;
  /** Pausa minima tra due richieste allo stesso host "di Lichess" (predefinita EXPLORER_PAUSE_MS). */
  pausaMs?: number;
  /** Quali host rispettano la pausa (predefinito: lichess.org e lichess.ovh e sottodomini). */
  hostConPausa?: (host: string) => boolean;
  attesaRateLimitMs?: number;
  attesaMassimaMs?: number;
  tentativi?: number;
  /** Tempo massimo per la risposta (per `get`: totale; per `flusso`: solo fino alle intestazioni). */
  timeoutMs?: number;
  /** Per `flusso`: secondi senza nessun byte oltre i quali il flusso è considerato fermo (predefinito: timeoutMs). */
  inattivitaMs?: number;
  /** Host consentiti (con eventuale porta); predefiniti HOST_CONSENTITI. */
  hostConsentiti?: readonly string[];
  /** Host che ricevono il token (predefinito: solo explorer.lichess.ovh). */
  hostToken?: readonly string[];
  /** Fornitore del token; predefinito: ambiente e .env. */
  token?: () => string | undefined;
  attendi?: (ms: number) => Promise<void>;
  adesso?: () => number;
  fetchFn?: typeof fetch;
  log?: (msg: string) => void;
}

export interface OpzioniFlusso {
  /** Offset in byte da cui riprendere (`Range: bytes=N-`). */
  range?: number;
  /** Ultimo byte chiesto, compreso (`Range: bytes=N-M`); vale solo con `range`. */
  rangeFine?: number;
  /** Etag della versione che si sta leggendo (`If-Range`): se il file è cambiato il server manda il file intero (200). */
  ifRange?: string;
}

const dormi = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
const èLichess = (h: string): boolean => /(^|\.)lichess\.(org|ovh)$/.test(h.split(':')[0]!);

export class ClientHttp {
  readonly soloCache: boolean;
  private readonly cartella: string;
  private readonly pausaMs: number;
  private readonly conPausa: (h: string) => boolean;
  private readonly attesa429: number;
  private readonly attesaMax: number;
  private readonly tentativi: number;
  private readonly timeoutMs: number;
  private readonly inattivitaMs: number;
  private readonly consentiti: readonly string[];
  private readonly hostToken: readonly string[];
  private readonly getToken: () => string | undefined;
  private readonly attendi: (ms: number) => Promise<void>;
  private readonly adesso: () => number;
  private readonly fetchFn: typeof fetch;
  private readonly log: (msg: string) => void;
  /** Coda per host: l'ultima promessa della catena. */
  private readonly code = new Map<string, Promise<unknown>>();
  private readonly ultimaFine = new Map<string, number>();
  /** Indirizzo da cui è arrivata ogni risposta (dopo gli eventuali redirect). */
  private readonly urlFinale = new WeakMap<Response, URL>();
  readonly statistiche = { rete: 0, daCache: 0, attese429: 0 };

  constructor(o: OpzioniClient = {}) {
    this.soloCache = o.soloCache ?? false;
    this.cartella = resolve(o.cartellaCache ?? join(RADICE, '.cache', 'http'));
    this.pausaMs = o.pausaMs ?? EXPLORER_PAUSE_MS;
    this.conPausa = o.hostConPausa ?? èLichess;
    this.attesa429 = o.attesaRateLimitMs ?? RATE_LIMIT_WAIT_MS;
    this.attesaMax = o.attesaMassimaMs ?? RATE_LIMIT_WAIT_MAX_MS;
    this.tentativi = o.tentativi ?? HTTP_MAX_ATTEMPTS;
    this.timeoutMs = o.timeoutMs ?? HTTP_TIMEOUT_MS;
    this.inattivitaMs = o.inattivitaMs ?? this.timeoutMs;
    this.consentiti = o.hostConsentiti ?? HOST_CONSENTITI;
    this.hostToken = o.hostToken ?? [HOST_TOKEN];
    this.getToken = o.token ?? (() => leggiToken());
    this.attendi = o.attendi ?? dormi;
    this.adesso = o.adesso ?? Date.now;
    this.fetchFn = o.fetchFn ?? fetch;
    this.log = o.log ?? (() => undefined);
  }

  /** Percorso del file di cache: dipende solo dall'indirizzo, mai dal token. */
  percorsoCache(url: string): string {
    const u = new URL(url);
    const host = u.host.replace(/[^A-Za-z0-9.-]/g, '_');
    return join(this.cartella, host, createHash('sha1').update(url).digest('hex') + '.json');
  }

  private controlla(url: string): URL {
    const u = new URL(url);
    if (u.username !== '' || u.password !== '') throw new ErroreHttp('L\'indirizzo contiene credenziali (utente o password): rifiutato.');
    if (hasSecret(url) || /[?&](token|access_token|auth|key|apikey|api_key|password)=/i.test(url)) throw new ErroreHttp('L\'indirizzo contiene un token o un dato riservato: rifiutato.');
    const locale = u.hostname === '127.0.0.1' || u.hostname === 'localhost';
    if (u.protocol !== 'https:' && !(locale && u.protocol === 'http:')) throw new ErroreHttp(`Protocollo non consentito: ${u.protocol}`);
    if (!this.consentiti.includes(u.host) && !this.consentiti.includes(u.hostname)) throw new ErroreHttp(`Host non consentito: ${u.host}`);
    return u;
  }

  private leggiCache(url: string): RispostaHttp | undefined {
    const p = this.percorsoCache(url);
    if (!existsSync(p)) return undefined;
    try {
      const c = JSON.parse(readFileSync(p, 'utf8')) as Omit<RispostaHttp, 'daCache'>;
      if ((c.stato === 200 || c.stato === 404) && typeof c.corpo === 'string' && c.url === url) return { ...c, daCache: true };
    } catch {
      /* file rovinato: si riscarica */
    }
    return undefined;
  }

  /** GET con cache. Su 200 e 404 salva e non richiede più; altri stati sono errori e non si salvano. */
  async get(url: string): Promise<RispostaHttp> {
    const u = this.controlla(url);
    const cache = this.leggiCache(url);
    if (cache) {
      this.statistiche.daCache++;
      return cache;
    }
    if (this.soloCache) throw new ErroreCacheAssente(url);
    return this.inCoda(u.host, async () => {
      // Un'altra richiesta in coda può aver già riempito la cache mentre aspettavamo.
      const dopo = this.leggiCache(url);
      if (dopo) {
        this.statistiche.daCache++;
        return dopo;
      }
      const r = await this.conTentativi(u, url, false, async (res) => ({ stato: res.status as 200 | 404, corpo: await res.text(), res }));
      // Dopo un redirect la risposta può arrivare dall'host del token: il controllo `lip_` vale anche per quello.
      const finale = this.urlFinale.get(r.res);
      const intestazioni: Record<string, string> = {};
      for (const k of INTESTAZIONI_UTILI) {
        const v = r.res.headers.get(k);
        if (v !== null) intestazioni[k] = v;
      }
      const out: RispostaHttp = { url, stato: r.stato, corpo: r.corpo, intestazioni, scaricataIl: new Date(this.adesso()).toISOString(), daCache: false };
      const { daCache: _d, ...daSalvare } = out;
      // Il controllo sul pattern `lip_...` vale solo per le risposte dell'host del token; il valore esatto vale ovunque.
      scriviSicuro(this.percorsoCache(url), JSON.stringify(daSalvare), { token: this.getToken(), pattern: this.haToken(u) || (finale !== undefined && this.haToken(finale)) });
      return out;
    });
  }

  /** JSON; su 404 restituisce null. */
  async getJson<T = unknown>(url: string): Promise<T | null> {
    const r = await this.get(url);
    return r.stato === 404 ? null : (JSON.parse(r.corpo) as T);
  }

  /**
   * Risposta in streaming (archivi grandi): non va in cache, ma occupa il posto in coda dell'host finché
   * `uso` non termina. In --solo-cache non fa richieste.
   * Con `opzioni.range` la richiesta è `Range: bytes=N-` (con `If-Range` se c'è `ifRange`): si accetta anche 206, e `uso` riceve lo stato
   * (206 = il server ha dato solo la parte chiesta, 200 = ha mandato il file intero dall'inizio).
   */
  async flusso<T>(url: string, uso: (corpo: ReadableStream<Uint8Array>, intestazioni: Headers, stato: number) => Promise<T>, opzioni: OpzioniFlusso = {}): Promise<T> {
    const u = this.controlla(url);
    if (this.soloCache) throw new ErroreCacheAssente(url);
    return this.inCoda(u.host, async () => {
      let risultato: { v: T } | undefined;
      await this.conTentativi(u, url, true, async (res, ctl, stato) => {
        if (res.status === 404 || !res.body) {
          await res.body?.cancel().catch(() => undefined);
          throw new ErroreHttp(`Risposta ${res.status} senza corpo per ${url}`, res.status);
        }
        const corpo = conInattivita(res.body, ctl, this.inattivitaMs, stato);
        try {
          risultato = { v: await uso(corpo, res.headers, res.status) };
        } catch (e) {
          // Flusso fermo: errore di rete non ritentabile (gli effetti di `uso` sono già avvenuti).
          if (stato.fermo) throw new ErroreFlussoFermo(`Flusso fermo: nessun byte per ${Math.round(this.inattivitaMs / 1000)} s da ${url}`);
          throw new ErroreConsumatore(e);
        } finally {
          // Se `uso` non ha letto tutto il corpo, si chiude la richiesta (se il corpo è ancora bloccato da un lettore, si interrompe).
          await corpo.cancel().catch(() => ctl.abort());
        }
        return null;
      }, opzioni);
      return risultato!.v;
    });
  }

  private inCoda<T>(host: string, f: () => Promise<T>): Promise<T> {
    const prec = this.code.get(host) ?? Promise.resolve();
    const prossima = prec.then(f, f);
    this.code.set(host, prossima.catch(() => undefined));
    return prossima;
  }

  private async pausa(host: string): Promise<void> {
    if (!this.conPausa(host)) return;
    const fine = this.ultimaFine.get(host);
    if (fine === undefined) return;
    const resta = this.pausaMs - (this.adesso() - fine);
    if (resta > 0) await this.attendi(resta);
  }

  private haToken(u: URL): boolean {
    return this.hostToken.includes(u.host) || this.hostToken.includes(u.hostname);
  }

  /** Una richiesta, con al massimo MAX_REDIRECT salti, solo verso host consentiti; il token solo agli host del token. */
  private async richiedi(u0: URL, token: string | undefined, signal: AbortSignal, extra?: Record<string, string>): Promise<Response> {
    let u = u0;
    for (let salto = 0; ; salto++) {
      const intest: Record<string, string> = { 'user-agent': USER_AGENT, accept: '*/*', ...extra };
      if (token && this.haToken(u)) intest['authorization'] = `Bearer ${token}`;
      this.statistiche.rete++;
      const res = await this.fetchFn(u.href, { headers: intest, signal, redirect: 'manual' });
      if (![301, 302, 303, 307, 308].includes(res.status)) {
        this.urlFinale.set(res, u);
        return res;
      }
      await res.body?.cancel().catch(() => undefined);
      const dove = res.headers.get('location');
      if (!dove) throw new ErroreHttp(`Redirect senza destinazione per ${u0.href}`, res.status);
      if (salto >= MAX_REDIRECT) throw new ErroreHttp(`Troppi redirect (più di ${MAX_REDIRECT}) per ${u0.href}`, res.status);
      let prossimo: URL;
      try {
        prossimo = this.controlla(new URL(dove, u).href);
      } catch (e) {
        throw new ErroreHttp(`Redirect rifiutato per ${u0.href}: ${oscura(e instanceof Error ? e.message : String(e), token)}`, res.status);
      }
      u = prossimo;
    }
  }

  private async conTentativi<T>(u: URL, url: string, flusso: boolean, elabora: (res: Response, ctl: AbortController, stato: { fermo: boolean }) => Promise<T>, opzioni: OpzioniFlusso = {}): Promise<T> {
    const extra: Record<string, string> | undefined = opzioni.range === undefined ? undefined : { range: `bytes=${opzioni.range}-${opzioni.rangeFine ?? ''}`, ...(opzioni.ifRange ? { 'if-range': opzioni.ifRange } : {}) };
    const conToken = this.haToken(u);
    let attesa = this.attesa429;
    let ultimoErrore = '';
    for (let n = 1; n <= this.tentativi; n++) {
      const token = conToken ? this.getToken() : undefined;
      if (conToken && !token) throw new ErroreTokenMancante();
      await this.pausa(u.host);
      let res: Response | undefined;
      let motivo: string | undefined;
      const ctl = new AbortController();
      const stato = { fermo: false };
      // `get`: un solo limite sul totale. `flusso`: limite fino alle intestazioni, poi solo sull'inattività.
      const signal = flusso ? ctl.signal : AbortSignal.timeout(this.timeoutMs);
      const timer = flusso ? setTimeout(() => ctl.abort(), this.timeoutMs) : undefined;
      try {
        try {
          res = await this.richiedi(u, token, signal, extra);
        } finally {
          clearTimeout(timer);
        }
        if (res.status === 200 || res.status === 404 || (res.status === 206 && extra !== undefined)) return await elabora(res, ctl, stato);
        if (res.status === 401 && conToken) throw new ErroreTokenRifiutato();
        if (res.status === 429 || res.status >= 500) {
          motivo = `risposta ${res.status}`;
          await res.body?.cancel().catch(() => undefined);
        } else {
          await res.body?.cancel().catch(() => undefined);
          throw new ErroreHttp(`Risposta ${res.status} per ${url}`, res.status);
        }
      } catch (e) {
        if (e instanceof ErroreHttp || e instanceof ErroreTokenMancante || e instanceof ErroreConsumatore) throw e;
        motivo = oscura(e instanceof Error ? e.message : String(e), token);
      } finally {
        this.ultimaFine.set(u.host, this.adesso());
      }
      ultimoErrore = motivo ?? '';
      if (n === this.tentativi) break;
      if (res?.status === 429) this.statistiche.attese429++;
      this.log(`${u.host}: ${motivo}; attendo ${Math.round(attesa / 1000)} s (tentativo ${n}/${this.tentativi})`);
      await this.attendi(attesa);
      attesa = Math.min(attesa * 2, this.attesaMax);
    }
    throw new ErroreTentativi(`Richiesta fallita dopo ${this.tentativi} tentativi per ${url}: ${ultimoErrore}`);
  }
}

/** Corpo che si interrompe (e interrompe la richiesta) se per `ms` non arriva nessun byte. Conta solo l'attesa della rete. */
function conInattivita(body: ReadableStream<Uint8Array>, ctl: AbortController, ms: number, stato: { fermo: boolean }): ReadableStream<Uint8Array> {
  const lettore = body.getReader();
  return new ReadableStream<Uint8Array>({
    async pull(c) {
      const t = setTimeout(() => {
        stato.fermo = true;
        ctl.abort();
      }, ms);
      try {
        const { done, value } = await lettore.read();
        if (done) c.close();
        else c.enqueue(value);
      } catch (e) {
        c.error(e);
      } finally {
        clearTimeout(t);
      }
    },
    cancel: (motivo) => lettore.cancel(motivo),
  });
}

export { contieneToken };
