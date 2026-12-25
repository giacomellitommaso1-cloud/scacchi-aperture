// V1-070: lettura dell'archivio delle valutazioni (pzstd, ~22 GB) ripartibile.
// Si legge con una sola connessione; a ogni fine di frame pzstd si conosce l'offset da cui si può ripartire. Se il flusso cade
// ("terminated", reset, fermo) si salva ciò che si è trovato e si riprende da sé con `Range: bytes=N-` dopo un'attesa crescente.
// Le righe non coincidono con i confini dei frame: insieme all'offset si salva l'inizio di riga già letto (`resto`).
import { createHash } from 'node:crypto';
import { ErroreConsumatore, ErroreFlussoFermo, ErroreHttp, ErroreTentativi } from './http';
import type { ClientHttp } from './http';
import { statFiltroVuote } from './valutazioni';
import type { FiltroArchivio, IdentitaArchivio, LetturaParziale, StatFiltro } from './valutazioni';
import { nuovoStato, righeZstd } from './zstd';

/** Il flusso di rete è caduto o si è chiuso prima della fine: si può riprendere dall'ultimo frame completo. */
export class ErroreRete extends Error {
  constructor(messaggio: string) {
    super(messaggio);
    this.name = 'ErroreRete';
  }
}
/** La risposta non è quella attesa (versione nuova dell'archivio, Content-Range diverso): si riparte da 0. */
class RiavvioDaCapo extends Error {}

/** Impronta dell'insieme delle chiavi cercate (e dei parametri che cambiano ciò che si salva): stessa impronta = stesso lavoro. */
export function improntaChiavi(chiavi: Iterable<string>, parametri: string): string {
  const h = createHash('sha256');
  h.update(`${parametri}\n`);
  for (const k of [...chiavi].sort()) h.update(`${k}\n`);
  return h.digest('hex');
}

export type FineLettura = 'fine-file' | 'limite-righe' | 'limite-byte' | 'interrotta' | 'errore';
export interface TempiLettura { reteMs: number; filtroMs: number; decompressioneMs: number; totaleMs: number }
export interface EsitoLettura {
  completo: boolean;
  fine: FineLettura;
  identita: IdentitaArchivio | null;
  /** Primo byte non ancora elaborato (inizio dell'ultimo frame non finito). */
  offset: number;
  /** Byte compressi ricevuti in questa esecuzione (somma dei tentativi). */
  byteLetti: number;
  byteDecompressi: number;
  /** Righe lette in questa esecuzione (anche rilette dopo una caduta). */
  righeLette: number;
  /** Connessioni aperte con `Range` per riprendere (dopo una caduta o da un checkpoint). */
  riprese: number;
  /** Quante volte si è ripartiti da 0 (server senza Range, versione nuova, chiavi cambiate). */
  ripartenzeDaCapo: number;
  errore?: string;
  tempi: TempiLettura;
}

export interface OpzioniLettura {
  client: ClientHttp;
  url: string;
  filtro: FiltroArchivio;
  /** Stato salvato da riprendere (già controllato dal chiamante: stessa impronta delle chiavi). */
  partenza: LetturaParziale | null;
  impronta: string;
  /** Solo prove: limiti sull'intera esecuzione. */
  maxRighe?: number;
  maxByteLetti?: number;
  fermo?: () => boolean;
  /**
   * Salvataggio dello stato sicuro (offset, resto, stat): ogni `ogniMs` a un fine frame, a ogni caduta e a fine lettura incompleta.
   * Il chiamante mette nei dati le valutazioni (`filtro.preleva()`) e scrive i file: prima i figli, poi il checkpoint.
   */
  salva: (p: LetturaParziale, motivo: 'periodico' | 'caduta' | 'fine') => void;
  ogniMs?: number;
  /** Tentativi di fila senza nessun avanzamento prima di arrendersi. */
  tentativiMax?: number;
  attesaMs?: number;
  attesaMaxMs?: number;
  logOgniMs?: number;
  attendi?: (ms: number) => Promise<void>;
  adesso?: () => number;
  log?: (messaggio: string) => void;
}

const dormi = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
const ritentabile = (e: unknown): boolean =>
  e instanceof ErroreRete || e instanceof ErroreFlussoFermo || e instanceof ErroreTentativi || (e instanceof ErroreHttp && e.stato !== undefined && (e.stato >= 500 || e.stato === 429));
const fmtDurata = (s: number): string => (s >= 3600 ? `${(s / 3600).toFixed(1)} h` : s >= 90 ? `${Math.round(s / 60)} min` : `${Math.round(s)} s`);

export async function leggiArchivio(o: OpzioniLettura): Promise<EsitoLettura> {
  const adesso = o.adesso ?? Date.now;
  const attendi = o.attendi ?? dormi;
  const log = o.log ?? (() => undefined);
  const ogniMs = o.ogniMs ?? 300_000;
  const tentativiMax = o.tentativiMax ?? 6;
  const attesaBase = o.attesaMs ?? 30_000, attesaMax = o.attesaMaxMs ?? 600_000;
  const logOgniMs = o.logOgniMs ?? 60_000;
  const t0 = adesso();
  const zero = (): LetturaParziale => ({ identita: identita ?? { contentLength: 0, etag: '', lastModified: '' }, impronta: o.impronta, offset: 0, resto: '', stat: statFiltroVuote() });
  let identita: IdentitaArchivio | null = o.partenza?.identita ?? null;
  let sicuro: LetturaParziale = o.partenza ? { ...o.partenza, stat: { ...o.partenza.stat } } : zero();
  Object.assign(o.filtro.stat, sicuro.stat);

  const esito: EsitoLettura = {
    completo: false, fine: 'interrotta', identita, offset: sicuro.offset, byteLetti: 0, byteDecompressi: 0, righeLette: 0, riprese: 0, ripartenzeDaCapo: 0,
    tempi: { reteMs: 0, filtroMs: 0, decompressioneMs: 0, totaleMs: 0 },
  };
  let ultimoSalvataggio = adesso();
  let attesaTotale = 0;
  let senzaAvanzamento = 0;

  const riparti = (perche: string): void => {
    log(`AVVISO: ${perche}: riparto dall'inizio dell'archivio (le valutazioni già trovate restano; il passaggio si rifà per intero)`);
    esito.ripartenzeDaCapo++;
    sicuro = zero();
    o.filtro.azzera();
  };
  if (sicuro.offset > 0) log(`Ripresa dal checkpoint: offset ${sicuro.offset} byte (${(sicuro.offset / 1e9).toFixed(2)} GB), ${sicuro.stat.righe} righe già filtrate`);

  const finalizza = (): EsitoLettura => {
    const t = adesso() - t0;
    esito.identita = identita;
    esito.offset = sicuro.offset;
    esito.tempi.totaleMs = t - attesaTotale;
    esito.tempi.filtroMs = o.filtro.msCorrispondenze;
    esito.tempi.decompressioneMs = Math.max(0, esito.tempi.totaleMs - esito.tempi.reteMs - esito.tempi.filtroMs);
    return esito;
  };

  for (;;) {
    const offsetInizio = sicuro.offset;
    o.filtro.ripristina(sicuro.stat); // dopo una caduta le statistiche tornano a quelle dell'ultimo punto sicuro
    try {
      let base = sicuro.offset;
      if (base > 0) esito.riprese++;
      const r = await o.client.flusso(o.url, async (corpo, intest, statoHttp) => {
        const etag = intest.get('etag') ?? '', modificato = intest.get('last-modified') ?? '';
        const lunghezza = Number(intest.get('content-length') ?? 0);
        if (base > 0 && statoHttp === 206) {
          const cr = /^bytes (\d+)-(\d+)\/(\d+|\*)$/.exec(intest.get('content-range') ?? '');
          if (!cr || Number(cr[1]) !== base) throw new RiavvioDaCapo(`Content-Range inatteso ("${intest.get('content-range') ?? 'assente'}") chiedendo l'offset ${base}`);
          const totale = cr[3] === '*' ? NaN : Number(cr[3]);
          if (identita && ((Number.isFinite(totale) && totale !== identita.contentLength) || (identita.etag !== '' && etag !== '' && etag !== identita.etag) || (identita.lastModified !== '' && modificato !== '' && modificato !== identita.lastModified))) {
            throw new RiavvioDaCapo('l\'archivio è cambiato (dimensione, etag o data diversi da quelli del checkpoint)');
          }
        } else {
          // Dall'inizio: richiesta senza Range, oppure il server ha risposto 200 a una richiesta con Range (non lo accetta, o il file è cambiato).
          if (base > 0) {
            const cambiato = identita !== null && ((identita.etag !== '' && etag !== '' && etag !== identita.etag) || (lunghezza > 0 && lunghezza !== identita.contentLength));
            log(`AVVISO: il server ha risposto ${statoHttp} e non 206 alla richiesta con Range da ${base}: ${cambiato ? 'l\'archivio è una versione nuova (etag o dimensione diversi)' : 'il server non accetta Range'}`);
            riparti(cambiato ? 'versione nuova dell\'archivio' : 'il server non accetta Range');
            base = 0;
          }
          const nuova: IdentitaArchivio = { contentLength: lunghezza, etag, lastModified: modificato };
          identita = nuova;
          sicuro = { ...sicuro, identita: nuova };
        }
        const totaleFile = identita!.contentLength;
        const attesi = lunghezza > 0 ? lunghezza : totaleFile - base;
        const stato = nuovoStato();
        let ricevuti = 0;
        const lettore = corpo.getReader();
        let chiuso = false;
        const sorgente = (async function* (): AsyncGenerator<Uint8Array> {
          try {
            for (;;) {
              const t = performance.now();
              let lettura: ReadableStreamReadResult<Uint8Array>;
              try {
                lettura = await lettore.read();
              } catch (e) {
                throw new ErroreRete(e instanceof Error ? e.message : String(e));
              }
              esito.tempi.reteMs += performance.now() - t;
              if (lettura.done) break;
              ricevuti += lettura.value.length;
              yield lettura.value;
            }
            chiuso = true;
            if (attesi > 0 && ricevuti < attesi) throw new ErroreRete(`flusso chiuso dopo ${ricevuti} byte su ${attesi}`);
          } finally {
            if (!chiuso) await lettore.cancel().catch(() => undefined);
          }
        })();

        const inizioRighe = adesso();
        let ultimoLog = adesso();
        let interrotta = false;
        const puntoSicuro = (p: { offset: number; resto: string }): void => {
          sicuro = { identita: identita!, impronta: o.impronta, offset: base + p.offset, resto: p.resto, stat: { ...o.filtro.stat } };
          o.filtro.segnaSicuro();
          if (adesso() - ultimoSalvataggio >= ogniMs) {
            o.salva(sicuro, 'periodico');
            ultimoSalvataggio = adesso();
          }
        };
        const righe = righeZstd(sorgente, stato, {
          restoIniziale: sicuro.resto,
          puntoSicuro,
          ...(o.maxRighe !== undefined ? { maxRighe: Math.max(1, o.maxRighe - esito.righeLette) } : {}),
          ...(o.maxByteLetti !== undefined ? { maxByteLetti: Math.max(1, o.maxByteLetti - esito.byteLetti) } : {}),
        });
        let n = 0;
        try {
          for await (const riga of righe) {
            if (o.fermo?.()) { interrotta = true; break; }
            o.filtro.riga(riga);
            if ((++n & 0x3fff) === 0 && adesso() - ultimoLog >= logOgniMs) {
              ultimoLog = adesso();
              const fatti = base + stato.byteLetti;
              const secondiAttivi = Math.max(1, (adesso() - inizioRighe) / 1000);
              const mbs = stato.byteLetti / 1e6 / secondiAttivi;
              const t = adesso() - t0 - attesaTotale;
              // Stima per eccesso: le righe che corrispondono sono al massimo quante le chiavi (costano `msPerMatch` l'una) e il resto del file
              // passa alla velocità misurata senza di esse. Le corrispondenze sono più fitte all'inizio, quindi la stima cala col tempo.
              const filtroMs0 = o.filtro.msCorrispondenze, corr = o.filtro.stat.corrispondenze;
              const msPerCorr = corr > 0 ? filtroMs0 / corr : 0;
              const mbsSenzaFiltro = stato.byteLetti / 1e6 / Math.max(1, (adesso() - inizioRighe - filtroMs0) / 1000);
              const mancano = mbsSenzaFiltro > 0 ? (totaleFile - fatti) / 1e6 / mbsSenzaFiltro + (Math.max(0, o.filtro.numeroChiavi - corr) * msPerCorr) / 1000 : NaN;
              const quota = (x: number): string => `${Math.round((x / Math.max(1, t)) * 100)}%`;
              const filtroMs = o.filtro.msCorrispondenze;
              log(`  ${(fatti / 1e9).toFixed(2)} / ${(totaleFile / 1e9).toFixed(2)} GB (${((fatti / totaleFile) * 100).toFixed(1)}%), ${mbs.toFixed(1)} MB/s, ${(o.filtro.stat.righe / 1e6).toFixed(1)} M righe, trovate ${o.filtro.stat.scelte}; trascorsi ${fmtDurata(t / 1000)}, mancano al massimo circa ${Number.isFinite(mancano) ? fmtDurata(mancano) : '?'} (tempo: rete ${quota(esito.tempi.reteMs)}, filtro ${quota(filtroMs)}, decompressione e righe ${quota(Math.max(0, t - esito.tempi.reteMs - filtroMs))})`);
            }
          }
        } finally {
          esito.byteLetti += stato.byteLetti;
          esito.byteDecompressi += stato.byteDecompressi;
          esito.righeLette += stato.righe;
          await righe.return(stato).catch(() => undefined);
        }
        return { fine: interrotta ? 'interrotta' as const : stato.fine, ricevutiTotali: base + stato.byteLetti };
      }, sicuro.offset > 0 ? { range: sicuro.offset, ...(identita?.etag && !identita.etag.startsWith('W/') ? { ifRange: identita.etag } : {}) } : {});

      esito.fine = r.fine === 'in-corso' ? 'interrotta' : r.fine;
      if (esito.fine === 'fine-file') {
        if (identita && r.ricevutiTotali === identita.contentLength) {
          esito.completo = true;
          return finalizza();
        }
        esito.fine = 'errore';
        esito.errore = `lettura arrivata a fine file con ${r.ricevutiTotali} byte su ${identita?.contentLength ?? '?'} dichiarati`;
        o.salva(sicuro, 'caduta');
        return finalizza();
      }
      o.salva(sicuro, 'fine');
      return finalizza();
    } catch (e) {
      const causa = e instanceof ErroreConsumatore ? e.causa : e;
      if (causa instanceof RiavvioDaCapo) {
        riparti(causa.message);
        continue;
      }
      if (causa instanceof ErroreHttp && causa.stato === 416 && sicuro.offset > 0) {
        riparti('il server rifiuta l\'offset (416): il file è probabilmente cambiato');
        continue;
      }
      // Qualunque altra cosa: si salva ciò che si è trovato, poi si ritenta (rete) o si rilancia (errore vero).
      o.salva(sicuro, 'caduta');
      ultimoSalvataggio = adesso();
      if (!ritentabile(causa)) throw e;
      if (sicuro.offset > offsetInizio) senzaAvanzamento = 0;
      senzaAvanzamento++;
      const msg = causa instanceof Error ? causa.message : String(causa);
      if (senzaAvanzamento > tentativiMax) {
        esito.fine = 'errore';
        esito.errore = `${tentativiMax} tentativi di fila senza avanzare: ${msg}`;
        log(`ERRORE: ${esito.errore}. Salvato fino all'offset ${sicuro.offset}: rilancia lo stesso comando per riprendere.`);
        return finalizza();
      }
      const attesa = Math.min(attesaBase * 2 ** (senzaAvanzamento - 1), attesaMax);
      log(`Flusso caduto (${msg}); salvato fino all'offset ${sicuro.offset}. Attendo ${Math.round(attesa / 1000)} s e riprendo (tentativo ${senzaAvanzamento}/${tentativiMax})`);
      attesaTotale += attesa;
      await attendi(attesa);
      if (o.fermo?.()) {
        esito.fine = 'interrotta';
        return finalizza();
      }
    }
  }
}

export type { StatFiltro };
