// Motore completo nel browser (V1-063, SPEC 3.10.5, DECISIONS 2026-12-18 «Stockfish completo anche sul telefono»).
//
// Qui c'è tutto ciò che serve alle schermate (primo avvio V1-037, impostazioni V1-038):
//   stato · avvia il download · annulla · rimuovi · osserva i cambiamenti · scelta della variante da usare.
//
// Come funziona:
// - `engine/full/manifest.json` descrive 5 pezzi `wasm-N.gz` (gzip) con lo SHA-256 dei byte originali.
// - Ogni pezzo: fetch -> (gunzip) -> SHA-256 -> Cache Storage `motore-completo-<versione>`.
//   "Annulla" interrompe il pezzo in corso; "Riprendi" (di nuovo `avvia`) scarica solo i pezzi mancanti.
// - Con tutti i pezzi: il wasm intero si salva all'URL di `engine/full/stockfish-19-single.wasm` (Content-Type
//   application/wasm), poi i pezzi si cancellano. Il service worker risponde a quei due file dalla cache: offline.
// - Lo stato (`assente` / `in-corso` / `pronto` / `non-disponibile`) sta in `meta` (dati del dispositivo, fuori dal
//   backup); `engine` non importa `storage`: l'app passa un `ArchivioMotore` (vedi `src/app/motore-completo.ts`).
//
// Regola n.1: niente viene dato per buono senza la verifica SHA-256; un pezzo che non torna si scarta.
import { ENGINE_FULL, LIVE_ENGINE } from '../core/params';
import { creaMotore } from './motore';
import type { EsitoAnalisi, Motore, OpzioniAnalisi, OpzioniMotore, VarianteMotore } from './motore';

export type StatoPersistito = 'assente' | 'in-corso' | 'pronto' | 'non-disponibile';

/** Perché il motore completo non si può scaricare o usare. */
export type MotivoNonDisponibileCompleto =
  | 'memoria-insufficiente' // `navigator.deviceMemory` sotto la soglia
  | 'spazio-insufficiente' // meno di `minFreeBytes` liberi
  | 'senza-cache' // il browser non ha Cache Storage
  | 'non-supportato' // il browser non ha DecompressionStream o SHA-256 (`crypto.subtle`)
  | 'avvio-fallito'; // 2 avvii falliti di seguito

export type ErroreDownload =
  | 'rete' | 'verifica' | 'spazio-insufficiente' | 'memoria-insufficiente' | 'senza-cache' | 'non-supportato' | 'non-disponibile' | 'salvataggio';

/**
 * Frasi in italiano semplice per ogni errore del download, pronte per le schermate (primo avvio V1-037, impostazioni V1-038).
 * Il codice resta nei dati; all'utente si mostra solo la frase.
 */
export const MESSAGGI_ERRORE: Record<ErroreDownload, string> = {
  rete: 'Non riesco a scaricare il motore. Controlla la connessione a internet e riprova.',
  verifica: 'Il file scaricato non è risultato integro. Riprova: se succede ancora, usa l\'analisi di base.',
  'spazio-insufficiente': 'Non c\'è abbastanza spazio sul telefono. Libera un po\' di memoria e riprova.',
  'memoria-insufficiente': 'Questo dispositivo ha poca memoria per il motore potente. Uso l\'analisi di base.',
  'senza-cache': 'Questo browser non permette di salvare il motore sul dispositivo. Uso l\'analisi di base.',
  'non-supportato': 'Questo browser è troppo vecchio per il motore potente. Uso l\'analisi di base.',
  'non-disponibile': 'Il motore potente non è partito le ultime volte. Uso l\'analisi di base; puoi rimuoverlo e riprovare.',
  salvataggio: 'Non sono riuscito a salvare il motore sul dispositivo. Riprova.',
};

/** Frasi per i motivi per cui il motore completo non si propone (stesso uso di `MESSAGGI_ERRORE`). */
export const MESSAGGI_NON_DISPONIBILE: Record<MotivoNonDisponibileCompleto, string> = {
  'memoria-insufficiente': MESSAGGI_ERRORE['memoria-insufficiente'],
  'spazio-insufficiente': MESSAGGI_ERRORE['spazio-insufficiente'],
  'senza-cache': MESSAGGI_ERRORE['senza-cache'],
  'non-supportato': MESSAGGI_ERRORE['non-supportato'],
  'avvio-fallito': MESSAGGI_ERRORE['non-disponibile'],
};

export interface DatiMotoreCompleto {
  stato: StatoPersistito;
  pezziPresenti: number[];
  versione?: string;
  avviiFalliti: number;
  /** Sessioni di fila in cui il completo è stato lasciato perché troppo lento a partire (opzionale: assente = 0). */
  avviiAbbandonati?: number;
}

/** Dove si salva lo stato: in `meta` (campo `engineFull`). Lo implementa `src/app/motore-completo.ts`. */
export interface ArchivioMotore {
  leggi(): Promise<DatiMotoreCompleto>;
  scrivi(dati: DatiMotoreCompleto): Promise<void>;
}

export interface StatoMotoreCompleto {
  stato: StatoPersistito;
  /** Vero mentre un download è attivo in questa sessione. */
  inCorso: boolean;
  /** Pezzi già in cache (indici). */
  pezziPresenti: number[];
  /** Pezzi totali (dal manifest; 0 finché non è noto). */
  pezziTotali: number;
  /** Byte compressi già scaricati / da scaricare in tutto (per «x di y MB»). */
  byteScaricati: number;
  byteTotali: number;
  /** Il dispositivo può usare il motore completo (memoria, cache, service worker). */
  disponibile: boolean;
  motivoNonDisponibile?: MotivoNonDisponibileCompleto;
  /** Ultimo errore del download (si azzera alla partenza di un nuovo download). */
  errore?: ErroreDownload;
}

export type EsitoDownload = { tipo: 'completato' } | { tipo: 'annullato' } | { tipo: 'errore'; errore: ErroreDownload };

export interface PezzoManifest { file: string; bytes: number; rawBytes: number; sha256: string }
export interface Manifest {
  version: string;
  script: { file: string; bytes: number; sha256: string };
  wasm: { file: string; bytes: number; sha256: string };
  pieces: PezzoManifest[];
  totalDownloadBytes: number;
}

/** Le parti del browser che servono: si possono sostituire nei test. */
export interface AmbienteMotore {
  fetch: (url: string, init?: { signal?: AbortSignal }) => Promise<Response>;
  caches: Pick<CacheStorage, 'open' | 'delete' | 'has' | 'keys'> | undefined;
  /** Percorso base dell'app, con `/` finale (es. `/scacchi-aperture/`). */
  base: string;
  deviceMemoryGb: number | undefined;
  /** Byte liberi stimati, `undefined` se il browser non lo dice. */
  spazioLibero: () => Promise<number | undefined>;
  /** Vero se una pagina è controllata da un service worker (serve per usare il wasm dalla cache). */
  serviceWorkerAttivo: () => boolean;
  /** Per i test: sostituiscono SHA-256 e gunzip del browser. */
  sha256?: (dati: ArrayBuffer) => Promise<string>;
}

export interface GestoreMotoreCompleto {
  stato(): Promise<StatoMotoreCompleto>;
  /** Ultimo stato noto, senza leggere nulla (per i render). */
  statoCorrente(): StatoMotoreCompleto;
  /** Chiama `cb` a ogni cambiamento (anche l'avanzamento). Restituisce la funzione per smettere. */
  osserva(cb: (s: StatoMotoreCompleto) => void): () => void;
  /** Scarica i pezzi mancanti. Se un download è già attivo restituisce la stessa promessa. Non lancia mai. */
  avvia(): Promise<EsitoDownload>;
  /** Interrompe il download in corso: i pezzi già verificati restano (stato `in-corso`), "Riprendi" riparte da lì. */
  annulla(): void;
  /** Cancella tutto dal dispositivo e azzera lo stato (anche `non-disponibile` per avvii falliti). */
  rimuovi(): Promise<void>;
  /** Quale variante usare ora: `completo` solo se pronto, disponibile e servito dalla cache. */
  varianteDaUsare(): Promise<VarianteMotore>;
  /** Registra l'esito di un avvio del Worker completo: al secondo fallimento di seguito lo stato è `non-disponibile`. */
  segnaAvvio(riuscito: boolean): Promise<void>;
  /** Registra una sessione in cui il completo è stato lasciato per lentezza: alla terza di fila lo stato è `non-disponibile`. */
  segnaAbbandono(): Promise<void>;
}

/** Megabyte decimali, come li mostra Android e come dice la SPEC («circa 79 MB»). */
const MB = 1_000_000;
export const formattaMb = (byte: number): string => (byte / MB).toFixed(byte >= 10 * MB ? 0 : 1).replace('.', ',');

const urlDi = (base: string, file: string) => `${base}${ENGINE_FULL.dir}${file}`;
const urlPezzo = (base: string, i: number) => `${base}${ENGINE_FULL.dir}wasm-${i}.part`;

const esadecimale = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
async function sha256Browser(dati: ArrayBuffer): Promise<string> {
  // `crypto.subtle` esiste solo in contesti sicuri (https): senza, non è un errore di rete.
  if (typeof crypto === 'undefined' || !crypto.subtle) throw new ErroreScaricamento('non-supportato');
  return esadecimale(await crypto.subtle.digest('SHA-256', dati));
}

class Annullato extends Error {}
class ErroreScaricamento extends Error {
  constructor(readonly tipo: ErroreDownload) {
    super(tipo);
  }
}

/** Quota piena: il browser lo dice con il nome dell'errore (o, nei vecchi Firefox, con il suo codice). */
function erroreDiSalvataggio(e: unknown): ErroreScaricamento {
  if (e instanceof ErroreScaricamento) return e;
  const x = e as { name?: string; code?: number } | null;
  return new ErroreScaricamento(x?.name === 'QuotaExceededError' || x?.name === 'NS_ERROR_DOM_QUOTA_REACHED' || x?.code === 22 ? 'spazio-insufficiente' : 'salvataggio');
}

/** Ambiente reale del browser. */
export function ambienteBrowser(): AmbienteMotore {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return {
    fetch: (url, init) => fetch(url, init),
    caches: typeof caches === 'undefined' ? undefined : caches,
    base: (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/',
    deviceMemoryGb: nav.deviceMemory,
    spazioLibero: async () => {
      try {
        const e = await navigator.storage?.estimate?.();
        return e && e.quota !== undefined && e.usage !== undefined ? e.quota - e.usage : undefined;
      } catch {
        return undefined;
      }
    },
    serviceWorkerAttivo: () => typeof navigator !== 'undefined' && !!navigator.serviceWorker?.controller,
  };
}

export function creaGestoreMotoreCompleto(archivio: ArchivioMotore, amb: AmbienteMotore = ambienteBrowser()): GestoreMotoreCompleto {
  const sha = amb.sha256 ?? sha256Browser;
  const ascoltatori = new Set<(s: StatoMotoreCompleto) => void>();
  let manifest: Manifest | null = null;
  let corrente: StatoMotoreCompleto = {
    stato: 'assente', inCorso: false, pezziPresenti: [], pezziTotali: 0, byteScaricati: 0, byteTotali: 0, disponibile: true,
  };
  let download: Promise<EsitoDownload> | null = null;
  let interruttore: AbortController | null = null;
  let rimozione = false;

  const senzaSha = () => !amb.sha256 && (typeof crypto === 'undefined' || !crypto.subtle);
  // Scritture dello stato una dopo l'altra: `ricalcola()` (legge e poi scrive) non può sovrascrivere un `pronto`
  // scritto nello stesso momento dalla fine di un download, né l'avanzamento dal conteggio degli avvii.
  let codaStato: Promise<unknown> = Promise.resolve();
  const inCoda = <T>(f: () => Promise<T>): Promise<T> => {
    const p = codaStato.then(f, f);
    codaStato = p.catch(() => undefined);
    return p;
  };
  const modifica = (f: (d: DatiMotoreCompleto) => DatiMotoreCompleto) =>
    inCoda(async () => {
      await archivio.scrivi(f(await archivio.leggi()));
    });

  async function eliminaCache() {
    try {
      await amb.caches?.delete(ENGINE_FULL.cacheName);
    } catch {
      /* niente cache: niente da togliere */
    }
  }

  function notifica(patch: Partial<StatoMotoreCompleto>) {
    corrente = { ...corrente, ...patch };
    for (const cb of [...ascoltatori]) cb(corrente);
  }

  /** Il dispositivo regge il motore completo? (non guarda gli avvii falliti: quelli stanno in `stato`) */
  function idoneita(): MotivoNonDisponibileCompleto | undefined {
    if (amb.deviceMemoryGb !== undefined && amb.deviceMemoryGb < ENGINE_FULL.minDeviceMemoryGb) return 'memoria-insufficiente';
    if (!amb.caches) return 'senza-cache';
    if (typeof DecompressionStream === 'undefined' || senzaSha()) return 'non-supportato';
    return undefined;
  }

  async function leggiManifest(segnale?: AbortSignal): Promise<Manifest> {
    if (manifest) return manifest;
    let r: Response;
    try {
      r = await amb.fetch(urlDi(amb.base, ENGINE_FULL.manifestFile), { signal: segnale });
    } catch (e) {
      if (segnale?.aborted) throw new Annullato();
      throw new ErroreScaricamento('rete');
    }
    if (!r.ok) throw new ErroreScaricamento('rete');
    let m: Manifest;
    try {
      m = (await r.json()) as Manifest;
    } catch {
      throw new ErroreScaricamento('verifica');
    }
    if (!m || !Array.isArray(m.pieces) || m.pieces.length === 0 || !m.wasm || !m.script) throw new ErroreScaricamento('verifica');
    // Un manifest di un'altra versione descrive file che l'app non sa usare: meglio fermarsi prima di scaricare 79 MB.
    if (m.version !== ENGINE_FULL.version) throw new ErroreScaricamento('verifica');
    manifest = m;
    return m;
  }

  /** Pezzi presenti davvero nella cache (la cache è la verità: il browser può averla svuotata). */
  async function leggiCache(): Promise<{ pezzi: number[]; wasm: boolean; script: boolean }> {
    if (!amb.caches) return { pezzi: [], wasm: false, script: false };
    try {
      if (!(await amb.caches.has(ENGINE_FULL.cacheName))) return { pezzi: [], wasm: false, script: false }; // `open` la creerebbe vuota
      const c = await amb.caches.open(ENGINE_FULL.cacheName);
      const chiavi = (await c.keys()).map((r) => new URL(r.url, 'http://x').pathname);
      const pezzi: number[] = [];
      for (const k of chiavi) {
        const m = /wasm-(\d+)\.part$/.exec(k);
        if (m) pezzi.push(Number(m[1]));
      }
      return {
        pezzi: pezzi.sort((a, b) => a - b),
        wasm: chiavi.some((k) => k.endsWith(`/${ENGINE_FULL.wasmFile}`)),
        script: chiavi.some((k) => k.endsWith(`/${ENGINE_FULL.scriptFile}`)),
      };
    } catch {
      return { pezzi: [], wasm: false, script: false };
    }
  }

  /** Cache di versioni vecchie del motore (da 99 MB l'una): non servono più, si cancellano. */
  async function eliminaCacheVecchie() {
    try {
      for (const nome of (await amb.caches?.keys()) ?? []) {
        if (nome.startsWith('motore-completo-') && nome !== ENGINE_FULL.cacheName) await amb.caches!.delete(nome);
      }
    } catch {
      /* se non si può leggere l'elenco, non si tocca nulla */
    }
  }

  const ricalcola = (): Promise<StatoMotoreCompleto> => inCoda(ricalcolaInCoda);

  async function ricalcolaInCoda(): Promise<StatoMotoreCompleto> {
    let dati = await archivio.leggi();
    // Versione nuova di Stockfish (nell'app o nel manifest): quanto scaricato prima non si riusa. Si cancella e si riparte da `assente`.
    if (dati.versione !== undefined && (dati.versione !== ENGINE_FULL.version || (manifest && dati.versione !== manifest.version))) {
      await eliminaCache();
      dati = { stato: 'assente', pezziPresenti: [], avviiFalliti: 0 };
      await archivio.scrivi(dati);
    }
    await eliminaCacheVecchie();
    const motivoIdoneita = idoneita();
    const c = await leggiCache();
    let stato = dati.stato;
    let pezzi = dati.pezziPresenti;
    let motivo: MotivoNonDisponibileCompleto | undefined = motivoIdoneita;

    if (stato === 'non-disponibile') {
      motivo ??= 'avvio-fallito';
    } else if (c.wasm && c.script) {
      stato = 'pronto';
      pezzi = [];
    } else if (stato === 'pronto') {
      // Il browser ha liberato la cache: non si finge niente.
      stato = c.pezzi.length ? 'in-corso' : 'assente';
      pezzi = c.pezzi;
    } else {
      pezzi = c.pezzi;
      stato = c.pezzi.length ? 'in-corso' : 'assente';
    }
    if (stato !== dati.stato || pezzi.join() !== dati.pezziPresenti.join()) {
      await archivio.scrivi({ ...dati, stato, pezziPresenti: pezzi });
    }
    // Le dimensioni servono alle schermate ("x di y MB") anche prima di scaricare e dopo un riavvio dell'app:
    // il manifest è piccolo; senza rete se ne fa a meno.
    if (!manifest && !motivo && globalThis.navigator?.onLine !== false && (stato === 'assente' || stato === 'in-corso')) {
      try {
        await leggiManifest();
      } catch {
        /* offline: le dimensioni restano ignote */
      }
    }
    const m = manifest;
    const totali = m?.pieces.length ?? corrente.pezziTotali;
    const byteTotali = m?.totalDownloadBytes ?? corrente.byteTotali;
    const scaricatiDaPezzi = m ? m.pieces.filter((_, i) => pezzi.includes(i)).reduce((t, p) => t + p.bytes, 0) + (stato === 'pronto' ? m.script.bytes : 0) : 0;
    notifica({
      stato,
      pezziPresenti: pezzi,
      pezziTotali: totali,
      byteTotali,
      byteScaricati: stato === 'pronto' ? byteTotali : corrente.inCorso ? corrente.byteScaricati : scaricatiDaPezzi,
      disponibile: !motivo,
      motivoNonDisponibile: motivo,
    });
    return corrente;
  }

  /** Scarica un pezzo, lo decomprime se serve e lo verifica. Dà i byte originali. `progresso` riceve i byte compressi arrivati. */
  async function scaricaPezzo(m: Manifest, i: number, segnale: AbortSignal, progresso: (byte: number) => void): Promise<ArrayBuffer> {
    const p = m.pieces[i]!;
    let r: Response;
    try {
      r = await amb.fetch(urlDi(amb.base, p.file), { signal: segnale });
    } catch {
      if (segnale.aborted) throw new Annullato();
      throw new ErroreScaricamento('rete');
    }
    if (!r.ok || !r.body) throw new ErroreScaricamento('rete');
    const parti: Uint8Array[] = [];
    let arrivati = 0;
    try {
      const lettore = r.body.getReader();
      for (;;) {
        const { done, value } = await lettore.read();
        if (done) break;
        parti.push(value);
        arrivati += value.byteLength;
        progresso(arrivati);
      }
    } catch {
      if (segnale.aborted) throw new Annullato();
      throw new ErroreScaricamento('rete');
    }
    if (segnale.aborted) throw new Annullato();
    // Se il server ha già decompresso (Content-Encoding) i primi byte non sono 1f 8b: si usano così come sono.
    let originale: ArrayBuffer;
    try {
      const blob = new Blob(parti as BlobPart[]);
      const testa = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
      const gzip = testa[0] === 0x1f && testa[1] === 0x8b;
      originale = gzip ? await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : await blob.arrayBuffer();
    } catch {
      throw new ErroreScaricamento('verifica');
    }
    if (originale.byteLength !== p.rawBytes || (await sha(originale)) !== p.sha256) throw new ErroreScaricamento('verifica');
    return originale;
  }

  async function scaricaScript(m: Manifest, segnale: AbortSignal): Promise<ArrayBuffer> {
    let r: Response;
    try {
      r = await amb.fetch(urlDi(amb.base, m.script.file), { signal: segnale });
    } catch {
      if (segnale.aborted) throw new Annullato();
      throw new ErroreScaricamento('rete');
    }
    if (!r.ok) throw new ErroreScaricamento('rete');
    const dati = await r.arrayBuffer();
    if (dati.byteLength !== m.script.bytes || (await sha(dati)) !== m.script.sha256) throw new ErroreScaricamento('verifica');
    return dati;
  }

  async function eseguiDownload(): Promise<EsitoDownload> {
    const ctrl = new AbortController();
    interruttore = ctrl;
    rimozione = false;
    try {
      const dati0 = await archivio.leggi();
      if (dati0.stato === 'non-disponibile') return { tipo: 'errore', errore: 'non-disponibile' };
      const motivo = idoneita();
      if (motivo) return { tipo: 'errore', errore: motivo === 'memoria-insufficiente' || motivo === 'non-supportato' ? motivo : 'senza-cache' };
      const m = await leggiManifest(ctrl.signal);
      // Pezzi di un'altra versione di Stockfish: non si mescolano con quelli nuovi.
      if (dati0.versione !== undefined && dati0.versione !== m.version) await eliminaCache();
      const cache = await amb.caches!.open(ENGINE_FULL.cacheName);

      const c0 = await leggiCache();
      if (c0.wasm && c0.script) return { tipo: 'completato' };
      const gia = c0.pezzi;
      const mancanti = m.pieces.map((_, i) => i).filter((i) => !gia.includes(i));

      // Spazio: pezzi e file finale esistono insieme per un momento. Se il browser non dice nulla si prova lo stesso.
      const libero = await amb.spazioLibero();
      if (libero !== undefined && libero < ENGINE_FULL.minFreeBytes) return { tipo: 'errore', errore: 'spazio-insufficiente' };

      const baseByte = m.pieces.filter((_, i) => gia.includes(i)).reduce((t, p) => t + p.bytes, 0);
      notifica({ inCorso: true, errore: undefined, pezziTotali: m.pieces.length, byteTotali: m.totalDownloadBytes, pezziPresenti: gia, byteScaricati: baseByte });
      await modifica((d) => ({ ...d, stato: 'in-corso', pezziPresenti: gia, versione: m.version }));

      let fatti = baseByte;
      const presenti = [...gia];
      for (const i of mancanti) {
        if (ctrl.signal.aborted) throw new Annullato();
        // Se il server decomprime da solo, `arrivati` supera i byte compressi: non si sfora il totale.
        const originale = await scaricaPezzo(m, i, ctrl.signal, (arrivati) => notifica({ byteScaricati: fatti + Math.min(arrivati, m.pieces[i]!.bytes) }));
        if (ctrl.signal.aborted || rimozione) throw new Annullato();
        try {
          await cache.put(urlPezzo(amb.base, i), new Response(originale, { headers: { 'Content-Type': 'application/octet-stream' } }));
        } catch (e) {
          throw erroreDiSalvataggio(e);
        }
        fatti += m.pieces[i]!.bytes;
        presenti.push(i);
        presenti.sort((a, b) => a - b);
        notifica({ byteScaricati: fatti, pezziPresenti: [...presenti] });
        await modifica((d) => ({ ...d, stato: 'in-corso', pezziPresenti: [...presenti], versione: m.version }));
      }

      // Script e wasm intero. Il wasm si compone dai Blob dei pezzi (senza tenerli tutti in memoria).
      const script = await scaricaScript(m, ctrl.signal);
      if (ctrl.signal.aborted || rimozione) throw new Annullato();
      try {
        const blobs: Blob[] = [];
        for (let i = 0; i < m.pieces.length; i++) {
          const r = await cache.match(urlPezzo(amb.base, i));
          if (!r) throw new ErroreScaricamento('salvataggio');
          blobs.push(await r.blob());
        }
        const wasm = new Blob(blobs, { type: 'application/wasm' });
        if (wasm.size !== m.wasm.bytes) throw new ErroreScaricamento('verifica');
        // Il wasm intero si verifica anche così com'è: lo SHA-256 dei pezzi non dice se l'insieme è quello giusto.
        if ((await sha(await wasm.arrayBuffer())) !== m.wasm.sha256) throw new ErroreScaricamento('verifica');
        await cache.put(urlDi(amb.base, m.wasm.file), new Response(wasm, { headers: { 'Content-Type': 'application/wasm' } }));
        await cache.put(urlDi(amb.base, m.script.file), new Response(script, { headers: { 'Content-Type': 'text/javascript' } }));
        for (let i = 0; i < m.pieces.length; i++) await cache.delete(urlPezzo(amb.base, i));
      } catch (e) {
        throw erroreDiSalvataggio(e);
      }
      await modifica(() => ({ stato: 'pronto', pezziPresenti: [], versione: m.version, avviiFalliti: 0, avviiAbbandonati: 0 }));
      return { tipo: 'completato' };
    } catch (e) {
      if (e instanceof Annullato || ctrl.signal.aborted) return { tipo: 'annullato' };
      return { tipo: 'errore', errore: e instanceof ErroreScaricamento ? e.tipo : 'rete' };
    } finally {
      interruttore = null;
    }
  }

  return {
    stato: ricalcola,
    statoCorrente: () => corrente,
    osserva(cb) {
      ascoltatori.add(cb);
      return () => ascoltatori.delete(cb);
    },
    avvia() {
      if (download) return download;
      download = eseguiDownload().then(async (esito) => {
        download = null;
        // Rilegge la verità (cache) e poi segnala l'errore, se c'è.
        notifica({ inCorso: false });
        try {
          await ricalcola();
        } catch {
          /* `avvia` non lancia mai: lo stato si rilegge alla prossima richiesta */
        }
        notifica({ errore: esito.tipo === 'errore' ? esito.errore : undefined });
        return esito;
      });
      return download;
    },
    annulla() {
      interruttore?.abort();
    },
    async rimuovi() {
      rimozione = true;
      interruttore?.abort();
      await download?.catch(() => undefined);
      await eliminaCache();
      await inCoda(() => archivio.scrivi({ stato: 'assente', pezziPresenti: [], avviiFalliti: 0 }));
      notifica({ errore: undefined, byteScaricati: 0 });
      await ricalcola();
    },
    async varianteDaUsare() {
      const s = await ricalcola();
      return s.stato === 'pronto' && s.disponibile && amb.serviceWorkerAttivo() ? 'completo' : 'lite';
    },
    async segnaAvvio(riuscito) {
      await modifica((d) => {
        if (riuscito) return d.avviiFalliti !== 0 || d.avviiAbbandonati ? { ...d, avviiFalliti: 0, avviiAbbandonati: 0 } : d;
        const n = d.avviiFalliti + 1;
        return { ...d, avviiFalliti: n, stato: n >= ENGINE_FULL.maxFailedStarts ? 'non-disponibile' : d.stato };
      });
      await ricalcola();
    },
    async segnaAbbandono() {
      await modifica((d) => {
        const n = (d.avviiAbbandonati ?? 0) + 1;
        return { ...d, avviiAbbandonati: n, stato: n >= ENGINE_FULL.maxAbandonedStarts ? 'non-disponibile' : d.stato };
      });
      await ricalcola();
    },
  };
}

// ---------------------------------------------------------------------------------------------------------
// Scelta automatica del motore
// ---------------------------------------------------------------------------------------------------------

export interface OpzioniMotoreAutomatico {
  /** Per i test: crea i motori al posto di `creaMotore`. */
  crea?: (o: OpzioniMotore) => Motore;
  hashMb?: number;
  /** Tempo massimo di avvio del Worker completo (predefinito `ENGINE_FULL.startTimeoutMs`). Serve alle prove. */
  avvioMaxMs?: number;
}

/**
 * Un `Motore` che usa il completo quando è pronto e la lite negli altri casi (download non finito, dispositivo che non
 * regge, service worker non ancora attivo). Se il Worker completo non parte, torna alla lite per il resto della sessione
 * e segna l'avvio fallito: al secondo di seguito lo stato diventa `non-disponibile`. Stessi limiti di tempo per entrambi.
 */
export function creaMotoreAutomatico(gestore: GestoreMotoreCompleto, opz: OpzioniMotoreAutomatico = {}): Motore {
  const crea = opz.crea ?? creaMotore;
  let scelto: Promise<Motore> | null = null;
  let interno: Motore | null = null;
  let terminato = false;
  let soloLite = false;
  let generazione = 0;
  const nonPartiti = new WeakSet<Motore>(); // il Worker ha dato errore o non ha risposto entro `avvioMaxMs`
  const avviati = new WeakSet<Motore>(); // il Worker ha risposto `readyok` almeno una volta
  const lasciati = new WeakSet<Motore>(); // completo chiuso da noi perché troppo lento a partire (ancora senza `readyok`)

  /**
   * Il completo è ancora in avvio (nessun `readyok`) e la richiesta è scaduta: tanto vale passare alla lite per il resto della
   * sessione. Un solo motore in memoria: il completo si chiude QUI, in modo sincrono, prima che `scegli()` crei la lite
   * (`scelto = null` fa nascere un motore nuovo solo alla chiamata seguente). Non conta come avvio fallito (il Worker
   * potrebbe stare solo partendo piano; se non parte davvero, ci pensa il tempo massimo di avvio), ma si conta a parte come
   * abbandono: dopo `ENGINE_FULL.maxAbandonedStarts` sessioni di fila lo stato diventa `non-disponibile`; un avvio riuscito lo azzera.
   */
  function lasciaIlCompleto(m: Motore) {
    if (interno !== m) return; // un'altra richiesta l'ha già fatto
    lasciati.add(m);
    soloLite = true;
    scelto = null;
    interno = null;
    m.termina();
    gestore.segnaAbbandono().catch(() => undefined); // un errore di salvataggio non deve fermare l'analisi
  }

  function scegli(): Promise<Motore> {
    scelto ??= (async () => {
      const variante: VarianteMotore = soloLite ? 'lite' : await gestore.varianteDaUsare();
      let m: Motore;
      if (variante === 'completo') {
        m = crea({
          variante,
          hashMb: opz.hashMb,
          avvioMaxMs: opz.avvioMaxMs,
          alAvvio: (esito) => {
            if (esito === 'riuscito') avviati.add(m);
            gestore.segnaAvvio(esito === 'riuscito').catch(() => undefined); // un errore di salvataggio non deve fermare l'analisi
            if (esito === 'fallito') {
              // Un motore completo che non parte non si ritenta in questa sessione: si passa alla lite.
              nonPartiti.add(m);
              soloLite = true;
              scelto = null;
              interno = null;
              // Dopo che il motore ha chiuso le richieste in attesa con "errore".
              queueMicrotask(() => m.termina());
            }
          },
        });
      } else {
        m = crea({ variante, hashMb: opz.hashMb });
      }
      if (terminato) m.termina();
      interno = m;
      return m;
    })();
    return scelto;
  }

  return {
    get variante() {
      return interno?.variante ?? 'lite';
    },
    avvia() {
      if (terminato) return;
      void scegli().then((m) => m.avvia());
    },
    async analizza(fen: string, opzioni?: OpzioniAnalisi): Promise<EsitoAnalisi> {
      if (terminato) return { tipo: 'non-disponibile', motivo: 'annullata' };
      const g = generazione;
      const inizio = Date.now();
      const m = await scegli();
      if (g !== generazione) return { tipo: 'non-disponibile', motivo: 'annullata' };
      const e = await m.analizza(fen, opzioni);
      if (e.tipo === 'ok' || g !== generazione || terminato) return e;
      if (nonPartiti.has(m)) {
        // Il completo non è partito: la stessa richiesta riprova con la lite, nel tempo che resta.
        const resto = (opzioni?.totaleMs ?? LIVE_ENGINE.totalLimitMs) - (Date.now() - inizio);
        if (resto <= 0) return e;
        return (await scegli()).analizza(fen, { ...opzioni, totaleMs: resto });
      }
      // Il completo è ancora in avvio e il tempo della richiesta è finito (o un'altra richiesta l'ha già chiuso): la rifà la lite,
      // con tutto il tempo a disposizione (il completo lo ha consumato aspettando).
      if (m.variante === 'completo' && !avviati.has(m) && (lasciati.has(m) || e.motivo === 'tempo-scaduto')) {
        lasciaIlCompleto(m);
        return (await scegli()).analizza(fen, opzioni);
      }
      return e;
    },
    annulla() {
      generazione++;
      interno?.annulla();
    },
    termina() {
      terminato = true;
      generazione++;
      interno?.termina();
    },
  };
}
