// @vitest-environment node
// Motore completo (V1-063): download, verifica, cache e stato, con fetch e Cache finti. Dati sintetici: il
// "wasm" è una sequenza di byte inventata per la prova (non è Stockfish).
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { describe, expect, it, vi } from 'vitest';
import { ENGINE_FULL } from '../core/params';
import { creaGestoreMotoreCompleto, creaMotoreAutomatico, MESSAGGI_ERRORE, MESSAGGI_NON_DISPONIBILE } from './completo';
import type { AmbienteMotore, ArchivioMotore, DatiMotoreCompleto, GestoreMotoreCompleto, Manifest } from './completo';
import type { EsitoAnalisi, Motore, OpzioniMotore } from './motore';

const BASE = '/app/';
const sha = (b: Uint8Array) => createHash('sha256').update(b).digest('hex');

/** Wasm finto di 3 pezzi (300, 300, 150 byte) e il suo manifest. */
function creaDati() {
  const wasm = new Uint8Array(750).map((_, i) => (i * 7 + (i >> 3)) % 251);
  const script = new TextEncoder().encode('// motore finto');
  const grezzi = [wasm.subarray(0, 300), wasm.subarray(300, 600), wasm.subarray(600)];
  const gz = grezzi.map((g) => new Uint8Array(gzipSync(g)));
  const manifest: Manifest = {
    version: '19.0.2',
    script: { file: ENGINE_FULL.scriptFile, bytes: script.length, sha256: sha(script) },
    wasm: { file: ENGINE_FULL.wasmFile, bytes: wasm.length, sha256: sha(wasm) },
    pieces: grezzi.map((g, i) => ({ file: `wasm-${i}.gz`, bytes: gz[i]!.length, rawBytes: g.length, sha256: sha(g) })),
    totalDownloadBytes: gz.reduce((t, g) => t + g.length, 0) + script.length,
  };
  return { wasm, script, grezzi, gz, manifest };
}

class CacheFinta {
  voci = new Map<string, { corpo: Uint8Array; tipo: string }>();
  async put(url: string | Request, r: Response) {
    const k = typeof url === 'string' ? url : new URL(url.url).pathname;
    this.voci.set(k, { corpo: new Uint8Array(await r.arrayBuffer()), tipo: r.headers.get('Content-Type') ?? '' });
  }
  async match(url: string) {
    const v = this.voci.get(url);
    return v ? new Response(v.corpo as BodyInit, { headers: { 'Content-Type': v.tipo } }) : undefined;
  }
  async keys() {
    return [...this.voci.keys()].map((k) => new Request(`http://x${k}`));
  }
  async delete(url: string) {
    return this.voci.delete(url);
  }
}
class MagazzinoFinto {
  cache = new Map<string, CacheFinta>();
  async open(n: string) {
    if (!this.cache.has(n)) this.cache.set(n, new CacheFinta());
    return this.cache.get(n)! as unknown as Cache;
  }
  async delete(n: string) {
    return this.cache.delete(n);
  }
  async has(n: string) {
    return this.cache.has(n);
  }
  async keys() {
    return [...this.cache.keys()];
  }
  get motore() {
    return this.cache.get(ENGINE_FULL.cacheName);
  }
}

class ArchivioFinto implements ArchivioMotore {
  dati: DatiMotoreCompleto = { stato: 'assente', pezziPresenti: [], avviiFalliti: 0 };
  scritture = 0;
  async leggi() {
    return structuredClone(this.dati);
  }
  async scrivi(d: DatiMotoreCompleto) {
    this.scritture++;
    this.dati = structuredClone(d);
  }
}

interface Opz {
  /** Pezzo che si ferma finché non si chiama `sblocca` (la richiesta resta aperta; si interrompe con `signal`). */
  fermaSu?: string;
  corrompi?: string;
  rete?: boolean;
  senzaGzipHttp?: boolean;
  libero?: number | undefined;
  memoria?: number | undefined;
  sw?: boolean;
}
function ambiente(d: ReturnType<typeof creaDati>, o: Opz = {}) {
  const magazzino = new MagazzinoFinto();
  const richieste: string[] = [];
  const amb: AmbienteMotore = {
    base: BASE,
    caches: magazzino,
    deviceMemoryGb: o.memoria,
    spazioLibero: async () => ('libero' in o ? o.libero : 10 * 1024 ** 3),
    serviceWorkerAttivo: () => o.sw ?? true,
    fetch: async (url, init) => {
      richieste.push(url.replace(BASE + ENGINE_FULL.dir, ''));
      if (o.rete) throw new TypeError('offline');
      const nome = url.replace(BASE + ENGINE_FULL.dir, '');
      if (nome === 'manifest.json') return new Response(JSON.stringify(d.manifest));
      if (nome === ENGINE_FULL.scriptFile) return new Response(d.script as BodyInit);
      const i = d.manifest.pieces.findIndex((p) => p.file === nome);
      if (i < 0) return new Response('no', { status: 404 });
      let corpo: Uint8Array = o.senzaGzipHttp ? d.grezzi[i]! : d.gz[i]!;
      if (o.corrompi === nome) corpo = o.senzaGzipHttp ? d.grezzi[(i + 1) % 3]! : new Uint8Array(gzipSync(d.grezzi[(i + 1) % 3]!));
      if (o.fermaSu === nome) {
        // Manda metà dei byte, poi aspetta: finisce solo con l'interruzione della richiesta.
        const meta = corpo.subarray(0, Math.floor(corpo.length / 2));
        let letto = false;
        return new Response(
          new ReadableStream({
            pull(c) {
              if (!letto) {
                letto = true;
                c.enqueue(meta);
                return undefined;
              }
              return new Promise<void>((_, rifiuta) => {
                init?.signal?.addEventListener('abort', () => rifiuta(new DOMException('abort', 'AbortError')));
              });
            },
          }),
        );
      }
      return new Response(corpo as BodyInit);
    },
  };
  return { amb, magazzino, richieste };
}

const nuovo = (o: Opz = {}) => {
  const d = creaDati();
  const a = new ArchivioFinto();
  const e = ambiente(d, o);
  const g = creaGestoreMotoreCompleto(a, e.amb);
  return { d, a, g, ...e };
};

describe('download del motore completo', () => {
  it('scarica, verifica e salva: wasm intero e script in cache, pezzi cancellati, stato pronto', async () => {
    const { d, a, g, magazzino } = nuovo();
    const visti: number[] = [];
    g.osserva((s) => visti.push(s.byteScaricati));
    expect(await g.avvia()).toEqual({ tipo: 'completato' });
    const cache = magazzino.motore!;
    const wasm = cache.voci.get(`${BASE}${ENGINE_FULL.dir}${ENGINE_FULL.wasmFile}`)!;
    expect(wasm.tipo).toBe('application/wasm');
    expect(Buffer.from(wasm.corpo).equals(Buffer.from(d.wasm))).toBe(true);
    expect(cache.voci.has(`${BASE}${ENGINE_FULL.dir}${ENGINE_FULL.scriptFile}`)).toBe(true);
    expect([...cache.voci.keys()].filter((k) => k.endsWith('.part'))).toEqual([]);
    expect(a.dati).toMatchObject({ stato: 'pronto', pezziPresenti: [], versione: '19.0.2', avviiFalliti: 0 });
    const s = await g.stato();
    expect(s).toMatchObject({ stato: 'pronto', inCorso: false, disponibile: true, byteScaricati: d.manifest.totalDownloadBytes, byteTotali: d.manifest.totalDownloadBytes });
    // l'avanzamento non torna mai indietro e arriva in fondo
    expect(visti).toEqual([...visti].sort((x, y) => x - y));
    expect(Math.max(...visti)).toBe(d.manifest.totalDownloadBytes);
  });

  it('la cache usata è quella versionata (il service worker risponde da lì)', () => {
    expect(ENGINE_FULL.cacheName).toBe(`motore-completo-${ENGINE_FULL.version}`);
  });

  it('SHA-256 sbagliato: errore "verifica", il pezzo non si salva e lo stato non diventa pronto', async () => {
    const { a, g, magazzino } = nuovo({ corrompi: 'wasm-1.gz' });
    const e = await g.avvia();
    expect(e).toEqual({ tipo: 'errore', errore: 'verifica' });
    const cache = magazzino.motore!;
    expect([...cache.voci.keys()].filter((k) => k.endsWith('.part'))).toEqual([`${BASE}${ENGINE_FULL.dir}wasm-0.part`]);
    expect(a.dati.stato).toBe('in-corso');
    expect(a.dati.pezziPresenti).toEqual([0]);
    expect((await g.stato()).errore).toBe('verifica');
  });

  it('il server ha già decompresso i pezzi: si accettano comunque, se la verifica torna', async () => {
    const { g } = nuovo({ senzaGzipHttp: true });
    expect(await g.avvia()).toEqual({ tipo: 'completato' });
  });

  it('annulla a metà di un pezzo, poi riprende: scarica solo i pezzi mancanti', async () => {
    const d = creaDati();
    const a = new ArchivioFinto();
    let ferma: string | undefined = 'wasm-1.gz';
    const base = ambiente(d, { fermaSu: 'wasm-1.gz' });
    const richieste: string[] = [];
    const amb: AmbienteMotore = {
      ...base.amb,
      fetch: (url, init) => {
        richieste.push(url.replace(BASE + ENGINE_FULL.dir, ''));
        // dopo l'annullamento la rete torna normale
        const ambiente2 = ferma ? base.amb : ambiente(d, {}).amb;
        // le due versioni condividono il magazzino della cache solo tramite `amb.caches`, qui non serve
        return ambiente2.fetch(url, init);
      },
    };
    const g = creaGestoreMotoreCompleto(a, amb);
    const p = g.avvia();
    await vi.waitFor(() => expect(richieste).toContain('wasm-1.gz'));
    await vi.waitFor(() => expect(a.dati.pezziPresenti).toEqual([0]));
    g.annulla();
    expect(await p).toEqual({ tipo: 'annullato' });
    expect(a.dati).toMatchObject({ stato: 'in-corso', pezziPresenti: [0] });
    const s = await g.stato();
    expect(s).toMatchObject({ stato: 'in-corso', inCorso: false, pezziPresenti: [0] });
    expect(s.errore).toBeUndefined();

    ferma = undefined;
    richieste.length = 0;
    expect(await g.avvia()).toEqual({ tipo: 'completato' });
    expect(richieste.filter((r) => r.endsWith('.gz'))).toEqual(['wasm-1.gz', 'wasm-2.gz']);
    expect((await g.stato()).stato).toBe('pronto');
  });

  it('un secondo avvia() durante il download restituisce lo stesso download', async () => {
    const { g, richieste } = nuovo();
    const [x, y] = await Promise.all([g.avvia(), g.avvia()]);
    expect(x).toEqual(y);
    expect(richieste.filter((r) => r === 'manifest.json')).toHaveLength(1);
  });

  it('senza rete: errore "rete", niente di salvato, nessuna eccezione', async () => {
    const { g, a } = nuovo({ rete: true });
    expect(await g.avvia()).toEqual({ tipo: 'errore', errore: 'rete' });
    expect(a.dati.stato).toBe('assente');
  });

  it('manifest non valido: errore "verifica"', async () => {
    const d = creaDati();
    const { amb } = ambiente(d);
    const g = creaGestoreMotoreCompleto(new ArchivioFinto(), { ...amb, fetch: async () => new Response('{"pieces":[]}') });
    expect(await g.avvia()).toEqual({ tipo: 'errore', errore: 'verifica' });
  });

  it('spazio libero sotto 250 MB: errore e nessun pezzo scaricato', async () => {
    const { g, richieste } = nuovo({ libero: 100 * 1024 * 1024 });
    expect(await g.avvia()).toEqual({ tipo: 'errore', errore: 'spazio-insufficiente' });
    expect(richieste.filter((r) => r.endsWith('.gz'))).toEqual([]);
  });

  it('il browser non dice lo spazio: si prova lo stesso', async () => {
    const { g } = nuovo({ libero: undefined });
    expect((await g.avvia()).tipo).toBe('completato');
  });

  it('memoria del dispositivo sotto 4 GB: non disponibile, nessuna richiesta', async () => {
    const { g, richieste } = nuovo({ memoria: 2 });
    const s = await g.stato();
    expect(s).toMatchObject({ disponibile: false, motivoNonDisponibile: 'memoria-insufficiente' });
    expect(await g.avvia()).toEqual({ tipo: 'errore', errore: 'memoria-insufficiente' });
    expect(richieste).toEqual([]);
    expect(await g.varianteDaUsare()).toBe('lite');
  });

  it('memoria assente o di 4 GB: disponibile', async () => {
    expect((await nuovo({ memoria: undefined }).g.stato()).disponibile).toBe(true);
    expect((await nuovo({ memoria: 4 }).g.stato()).disponibile).toBe(true);
  });

  it('senza Cache Storage: non disponibile', async () => {
    const d = creaDati();
    const g = creaGestoreMotoreCompleto(new ArchivioFinto(), { ...ambiente(d).amb, caches: undefined });
    expect(await g.stato()).toMatchObject({ disponibile: false, motivoNonDisponibile: 'senza-cache' });
  });
});

describe('errori in italiano e casi particolari del download', () => {
  it('ogni codice di errore e ogni motivo ha una frase in italiano semplice, mai il codice', () => {
    const codici = ['rete', 'verifica', 'spazio-insufficiente', 'memoria-insufficiente', 'senza-cache', 'non-supportato', 'non-disponibile', 'salvataggio'];
    expect(Object.keys(MESSAGGI_ERRORE).sort()).toEqual([...codici].sort());
    expect(Object.keys(MESSAGGI_NON_DISPONIBILE).sort()).toEqual(['avvio-fallito', 'memoria-insufficiente', 'non-supportato', 'senza-cache', 'spazio-insufficiente']);
    for (const f of [...Object.values(MESSAGGI_ERRORE), ...Object.values(MESSAGGI_NON_DISPONIBILE)]) {
      expect(f.length).toBeGreaterThan(20);
      expect(f).toMatch(/\.$/);
      expect(f).not.toMatch(/[a-z]+-[a-z]+/); // niente codici come «spazio-insufficiente»
    }
  });

  it('quota piena del browser (QuotaExceededError) = "spazio-insufficiente", non "salvataggio"', async () => {
    const d = creaDati();
    const e = ambiente(d);
    const apri = e.magazzino.open.bind(e.magazzino);
    e.magazzino.open = async (n: string) => {
      const c = (await apri(n)) as unknown as CacheFinta;
      c.put = async () => { throw new DOMException('piena', 'QuotaExceededError'); };
      return c as unknown as Cache;
    };
    const g = creaGestoreMotoreCompleto(new ArchivioFinto(), e.amb);
    expect(await g.avvia()).toEqual({ tipo: 'errore', errore: 'spazio-insufficiente' });
    // un altro guasto di scrittura resta "salvataggio"
    const e2 = ambiente(d);
    const apri2 = e2.magazzino.open.bind(e2.magazzino);
    e2.magazzino.open = async (n: string) => {
      const c = (await apri2(n)) as unknown as CacheFinta;
      c.put = async () => { throw new Error('boh'); };
      return c as unknown as Cache;
    };
    expect(await creaGestoreMotoreCompleto(new ArchivioFinto(), e2.amb).avvia()).toEqual({ tipo: 'errore', errore: 'salvataggio' });
  });

  it('senza crypto.subtle (pagina non sicura): "non-supportato", non "rete"', async () => {
    vi.stubGlobal('crypto', {});
    try {
      const { g, richieste } = nuovo();
      expect(await g.stato()).toMatchObject({ disponibile: false, motivoNonDisponibile: 'non-supportato' });
      expect(await g.avvia()).toEqual({ tipo: 'errore', errore: 'non-supportato' });
      expect(richieste).toEqual([]);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('lo SHA-256 del wasm intero assemblato non torna: "verifica", niente "pronto"', async () => {
    const { d, g, a, magazzino } = nuovo();
    d.manifest.wasm.sha256 = '0'.repeat(64);
    expect(await g.avvia()).toEqual({ tipo: 'errore', errore: 'verifica' });
    expect(a.dati.stato).not.toBe('pronto');
    expect(magazzino.motore!.voci.has(`${BASE}${ENGINE_FULL.dir}${ENGINE_FULL.wasmFile}`)).toBe(false);
  });
});

describe('stato, rimozione e scelta della variante', () => {
  it('rimuovi: cache cancellata, stato assente, si può scaricare di nuovo', async () => {
    const { g, a, magazzino } = nuovo();
    await g.avvia();
    await g.rimuovi();
    expect(magazzino.motore).toBeUndefined();
    expect(a.dati).toMatchObject({ stato: 'assente', pezziPresenti: [], avviiFalliti: 0 });
    expect((await g.stato()).stato).toBe('assente');
    expect(await g.avvia()).toEqual({ tipo: 'completato' });
  });

  it('rimuovi durante il download: lo ferma e non lascia nulla', async () => {
    const { g, a, magazzino } = nuovo({ fermaSu: 'wasm-0.gz' });
    const p = g.avvia();
    await vi.waitFor(() => expect(a.scritture).toBeGreaterThan(0));
    await g.rimuovi();
    expect(await p).toEqual({ tipo: 'annullato' });
    expect(magazzino.motore).toBeUndefined();
    expect((await g.stato()).stato).toBe('assente');
  });

  it('la cache svuotata dal browser: "pronto" nei dati ma niente in cache = non si finge, torna assente', async () => {
    const { g, a, magazzino } = nuovo();
    await g.avvia();
    magazzino.cache.clear();
    expect((await g.stato()).stato).toBe('assente');
    expect(a.dati.stato).toBe('assente');
    expect(await g.varianteDaUsare()).toBe('lite');
  });

  it('stato letto da zero: pezzi già in cache = in-corso con quei pezzi (anche dopo un riavvio dell\'app)', async () => {
    const { g, magazzino, a } = nuovo({ fermaSu: 'wasm-1.gz' });
    const p = g.avvia();
    await vi.waitFor(() => expect(a.dati.pezziPresenti).toEqual([0]));
    g.annulla();
    await p;
    // nuova istanza, stessi archivio e cache
    const d2 = creaDati();
    const g2 = creaGestoreMotoreCompleto(a, { ...ambiente(d2).amb, caches: magazzino });
    const s = await g2.stato();
    expect(s).toMatchObject({ stato: 'in-corso', pezziPresenti: [0], pezziTotali: 3, byteTotali: d2.manifest.totalDownloadBytes });
    expect(s.byteScaricati).toBe(d2.manifest.pieces[0]!.bytes);
    // senza rete lo stato si legge lo stesso (le dimensioni restano ignote)
    const g3 = creaGestoreMotoreCompleto(a, { ...ambiente(d2, { rete: true }).amb, caches: magazzino });
    expect(await g3.stato()).toMatchObject({ stato: 'in-corso', pezziPresenti: [0], pezziTotali: 0 });
  });

  it('varianteDaUsare: completo solo se pronto e servito dal service worker', async () => {
    const pronto = nuovo();
    expect(await pronto.g.varianteDaUsare()).toBe('lite'); // non ancora scaricato
    await pronto.g.avvia();
    expect(await pronto.g.varianteDaUsare()).toBe('completo');
    const senzaSw = nuovo({ sw: false });
    await senzaSw.g.avvia();
    expect(await senzaSw.g.varianteDaUsare()).toBe('lite');
  });

  it('due avvii falliti di seguito: non-disponibile e lite; un avvio riuscito azzera il conto', async () => {
    const { g, a } = nuovo();
    await g.avvia();
    await g.segnaAvvio(false);
    expect(a.dati).toMatchObject({ stato: 'pronto', avviiFalliti: 1 });
    await g.segnaAvvio(true);
    expect(a.dati.avviiFalliti).toBe(0);
    await g.segnaAvvio(false);
    await g.segnaAvvio(false);
    expect(a.dati).toMatchObject({ stato: 'non-disponibile', avviiFalliti: 2 });
    expect(await g.varianteDaUsare()).toBe('lite');
    expect(await g.stato()).toMatchObject({ stato: 'non-disponibile', disponibile: false, motivoNonDisponibile: 'avvio-fallito' });
    expect(await g.avvia()).toEqual({ tipo: 'errore', errore: 'non-disponibile' });
    // "Rimuovi" azzera tutto: si può riprovare
    await g.rimuovi();
    expect((await g.stato()).disponibile).toBe(true);
  });
});

describe('avvia() non rifiuta mai', () => {
  it('se la rilettura dell\'archivio lancia dopo il download, avvia() completa lo stesso', async () => {
    const { a, g } = nuovo();
    const scrivi = a.scrivi.bind(a);
    let rotto = false;
    a.scrivi = async (d) => {
      await scrivi(d);
      if (d.stato === 'pronto') rotto = true; // dopo il salvataggio finale la lettura non funziona più
    };
    const leggi = a.leggi.bind(a);
    a.leggi = async () => {
      if (rotto) throw new Error('archivio rotto');
      return leggi();
    };
    await expect(g.avvia()).resolves.toEqual({ tipo: 'completato' });
    expect(rotto).toBe(true);
  });
});

describe('abbandoni per avvio lento', () => {
  it('3 sessioni di fila con abbandono: non-disponibile; un avvio riuscito azzera il conto', async () => {
    const { g, a } = nuovo();
    await g.avvia();
    await g.segnaAbbandono();
    await g.segnaAbbandono();
    expect(a.dati).toMatchObject({ stato: 'pronto', avviiAbbandonati: 2, avviiFalliti: 0 });
    await g.segnaAvvio(true);
    expect(a.dati.avviiAbbandonati).toBe(0);
    await g.segnaAbbandono();
    await g.segnaAbbandono();
    expect(a.dati.stato).toBe('pronto');
    await g.segnaAbbandono();
    expect(a.dati).toMatchObject({ stato: 'non-disponibile', avviiAbbandonati: 3 });
    expect(await g.varianteDaUsare()).toBe('lite');
    expect(await g.stato()).toMatchObject({ disponibile: false, motivoNonDisponibile: 'avvio-fallito' });
    await g.rimuovi();
    expect((await g.stato()).disponibile).toBe(true);
    expect(a.dati.avviiAbbandonati ?? 0).toBe(0);
  });
});

describe('versione di Stockfish e scritture dello stato', () => {
  it('versione nuova: la cache vecchia (anche con un altro nome) si cancella e lo stato torna assente', async () => {
    const d = creaDati();
    const e = ambiente(d);
    const vecchia = await e.magazzino.open('motore-completo-19.0.1');
    await vecchia.put('/x', new Response('wasm vecchio'));
    const attuale = await e.magazzino.open(ENGINE_FULL.cacheName);
    await attuale.put(`${BASE}${ENGINE_FULL.dir}${ENGINE_FULL.wasmFile}`, new Response('wasm'));
    await attuale.put(`${BASE}${ENGINE_FULL.dir}${ENGINE_FULL.scriptFile}`, new Response('js'));
    const a = new ArchivioFinto();
    a.dati = { stato: 'pronto', pezziPresenti: [], versione: '19.0.1', avviiFalliti: 1 };
    const g = creaGestoreMotoreCompleto(a, e.amb);
    expect(await g.stato()).toMatchObject({ stato: 'assente', pezziPresenti: [] });
    expect(a.dati).toMatchObject({ stato: 'assente', pezziPresenti: [], avviiFalliti: 0 });
    expect(a.dati.versione).toBeUndefined();
    expect([...e.magazzino.cache.keys()]).toEqual([]);
    expect(await g.varianteDaUsare()).toBe('lite');
  });

  it('un\'altra cache di versioni vecchie si toglie anche se la versione nei dati è quella giusta', async () => {
    const { g, a, magazzino } = nuovo();
    await g.avvia();
    await (await magazzino.open('motore-completo-19.0.0')).put('/y', new Response('vecchio'));
    await magazzino.open('altra-cache-dell-app');
    expect((await g.stato()).stato).toBe('pronto');
    expect(a.dati.stato).toBe('pronto');
    expect([...magazzino.cache.keys()].sort()).toEqual(['altra-cache-dell-app', ENGINE_FULL.cacheName]);
  });

  it('il manifest dice un\'altra versione: errore prima di scaricare i pezzi, la cache non si tocca', async () => {
    const d = creaDati();
    d.manifest.version = '19.0.9';
    const { amb, richieste, magazzino } = ambiente(d);
    const g = creaGestoreMotoreCompleto(new ArchivioFinto(), amb);
    expect(await g.avvia()).toEqual({ tipo: 'errore', errore: 'verifica' });
    expect(richieste.every((r) => r === 'manifest.json')).toBe(true); // nessun pezzo, nessuno script
    expect(magazzino.motore?.voci.size ?? 0).toBe(0);
    expect(MESSAGGI_ERRORE.verifica).toBeTruthy();
  });

  it('stato() in parallelo alla fine del download non sovrascrive "pronto"', async () => {
    const d = creaDati();
    const a = new ArchivioFinto();
    const leggi = a.leggi.bind(a);
    a.leggi = async () => { const x = await leggi(); await new Promise((r) => setTimeout(r, 2)); return x; }; // letture lente: il caso peggiore
    const g = creaGestoreMotoreCompleto(a, ambiente(d).amb);
    const p = g.avvia();
    const lettori: Promise<unknown>[] = [];
    for (let i = 0; i < 40; i++) {
      lettori.push(g.stato());
      await new Promise((r) => setTimeout(r, 1));
    }
    expect((await p).tipo).toBe('completato');
    await Promise.all(lettori);
    expect(a.dati.stato).toBe('pronto');
    expect((await g.stato()).stato).toBe('pronto');
  });
});

describe('motore automatico', () => {
  function motoreSpia(variante: 'lite' | 'completo', ok = true): Motore & { chiamate: string[]; terminato: boolean } {
    const x = {
      variante,
      chiamate: [] as string[],
      terminato: false,
      avvia: () => { x.chiamate.push('avvia'); },
      analizza: async (_fen: string, o?: { totaleMs?: number }): Promise<EsitoAnalisi> => {
        x.chiamate.push(`analizza:${o?.totaleMs ?? ''}`);
        return ok
          ? { tipo: 'ok', evaluation: { src: variante, depth: 12, nodes: 1, multipv: 1, pvs: [{ moves: ['e2e4'], cp: 1 }] } }
          : { tipo: 'non-disponibile', motivo: 'errore' };
      },
      annulla: () => undefined,
      termina: () => { x.terminato = true; },
    };
    return x;
  }
  const finto = (variante: 'lite' | 'completo'): GestoreMotoreCompleto & { segnati: boolean[]; abbandoni: number[] } => {
    const segnati: boolean[] = [];
    const abbandoni: number[] = [];
    return { segnati, abbandoni, varianteDaUsare: async () => variante, segnaAvvio: async (r: boolean) => { segnati.push(r); }, segnaAbbandono: async () => { abbandoni.push(1); } } as unknown as GestoreMotoreCompleto & { segnati: boolean[]; abbandoni: number[] };
  };
  const FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  it('usa il completo quando è pronto, la lite negli altri casi', async () => {
    for (const v of ['completo', 'lite'] as const) {
      const creati: OpzioniMotore[] = [];
      const m = creaMotoreAutomatico(finto(v), { crea: (o) => { creati.push(o); return motoreSpia(o.variante ?? 'lite'); } });
      const e = await m.analizza(FEN);
      expect(creati.map((c) => c.variante)).toEqual([v]);
      expect(e.tipo === 'ok' && e.evaluation.src).toBe(v);
      expect(m.variante).toBe(v);
    }
  });

  it('il completo non parte: avvio fallito segnato, la stessa richiesta riprova con la lite, poi resta la lite', async () => {
    const g = finto('completo');
    const creati: OpzioniMotore[] = [];
    const motori: ReturnType<typeof motoreSpia>[] = [];
    const m = creaMotoreAutomatico(g, {
      crea: (o) => {
        creati.push(o);
        const x = motoreSpia(o.variante ?? 'lite', o.variante !== 'completo');
        if (o.variante === 'completo') {
          const prima = x.analizza;
          x.analizza = async (f, op) => { const r = await prima(f, op); o.alAvvio?.('fallito'); return r; };
        }
        motori.push(x);
        return x;
      },
    });
    const e = await m.analizza(FEN, { totaleMs: 5000 });
    expect(e.tipo).toBe('ok');
    expect(creati.map((c) => c.variante)).toEqual(['completo', 'lite']);
    expect(g.segnati).toEqual([false]);
    await Promise.resolve();
    expect(motori[0]!.terminato).toBe(true);
    expect(motori[1]!.chiamate[0]).toMatch(/^analizza:\d+$/);
    // le richieste successive vanno direttamente alla lite
    await m.analizza(FEN);
    expect(creati.map((c) => c.variante)).toEqual(['completo', 'lite']);
  });

  it('il completo è ancora in avvio quando la richiesta scade: la rifà la lite, un solo motore alla volta, nessun avvio fallito', async () => {
    const g = finto('completo');
    const eventi: string[] = [];
    const m = creaMotoreAutomatico(g, {
      crea: (o) => {
        const v = o.variante ?? 'lite';
        eventi.push(`crea:${v}`);
        const x = motoreSpia(v, true);
        if (v === 'completo') {
          // mai `readyok`: alla scadenza della richiesta risponde "tempo scaduto"
          x.analizza = async () => ({ tipo: 'non-disponibile', motivo: 'tempo-scaduto' });
          x.termina = () => { x.terminato = true; eventi.push('termina:completo'); };
        }
        return x;
      },
    });
    const e = await m.analizza(FEN, { totaleMs: 5000 });
    expect(e.tipo === 'ok' && e.evaluation.src).toBe('lite');
    expect(eventi).toEqual(['crea:completo', 'termina:completo', 'crea:lite']); // il completo si chiude prima che nasca la lite
    expect(g.segnati).toEqual([]);
    expect(g.abbandoni).toEqual([1]); // contato a parte, una volta sola
    expect(m.variante).toBe('lite');
    await m.analizza(FEN);
    expect(eventi).toEqual(['crea:completo', 'termina:completo', 'crea:lite']);
  });

  it('due richieste in parallelo durante l\'avvio lento: un solo abbandono, una sola lite, il completo chiuso una volta', async () => {
    const g = finto('completo');
    const creati: string[] = [];
    let chiusure = 0;
    const m = creaMotoreAutomatico(g, {
      crea: (o) => {
        const v = o.variante ?? 'lite';
        creati.push(v);
        const x = motoreSpia(v, true);
        if (v === 'completo') {
          x.analizza = async () => ({ tipo: 'non-disponibile', motivo: 'tempo-scaduto' });
          x.termina = () => { chiusure++; };
        }
        return x;
      },
    });
    const [a, b] = await Promise.all([m.analizza(FEN, { totaleMs: 5000 }), m.analizza(FEN, { totaleMs: 5000 })]);
    expect(a.tipo === 'ok' && a.evaluation.src).toBe('lite');
    expect(b.tipo === 'ok' && b.evaluation.src).toBe('lite');
    expect(creati).toEqual(['completo', 'lite']);
    expect(chiusure).toBe(1);
    expect(g.abbandoni).toEqual([1]);
    expect(g.segnati).toEqual([]);
  });

  it('il completo è partito (readyok) ma l\'analisi scade: nessun cambio di motore', async () => {
    const g = finto('completo');
    const creati: string[] = [];
    const m = creaMotoreAutomatico(g, {
      crea: (o) => {
        creati.push(o.variante ?? 'lite');
        const x = motoreSpia('completo', false);
        x.analizza = async () => { o.alAvvio?.('riuscito'); return { tipo: 'non-disponibile', motivo: 'tempo-scaduto' }; };
        return x;
      },
    });
    expect(await m.analizza(FEN)).toEqual({ tipo: 'non-disponibile', motivo: 'tempo-scaduto' });
    expect(creati).toEqual(['completo']);
    expect(g.segnati).toEqual([true]);
  });

  it('termina e annulla non lanciano e dopo termina non si analizza', async () => {
    const m = creaMotoreAutomatico(finto('lite'), { crea: (o) => motoreSpia(o.variante ?? 'lite') });
    m.avvia();
    m.annulla();
    m.termina();
    expect(await m.analizza(FEN)).toEqual({ tipo: 'non-disponibile', motivo: 'annullata' });
  });
});
