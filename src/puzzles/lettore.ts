// Lettore locale dei file dei puzzle (V1-052). Il caricamento generale dei dati (`src/data`, V1-024) non esiste ancora:
// questo piccolo lettore si può sostituire con quello quando ci sarà. Fa `fetch` del file, e se i primi byte sono `1f 8b`
// (gzip) lo decomprime con `DecompressionStream`; se il server ha già decompresso (Content-Encoding) usa il testo com'è.
// Le risposte si tengono in memoria (una richiesta sola per file).
import type { FilePuzzle, IndicePuzzle } from './tipi';

export interface OpzioniLettore {
  /** Cartella dei dati, con la barra finale. Predefinito: `<BASE_URL>data/puzzles/`. */
  base?: string;
  fetch?: typeof fetch;
}

function baseDati(): string {
  const b = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';
  return `${b.endsWith('/') ? b : `${b}/`}data/puzzles/`;
}

/** Testo di un file letto: gzip (primi byte 1f 8b) oppure testo semplice. */
export async function decodifica(byte: Uint8Array): Promise<string> {
  if (byte.length >= 2 && byte[0] === 0x1f && byte[1] === 0x8b) {
    const flusso = new Blob([byte as BlobPart]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(flusso).text();
  }
  return new TextDecoder().decode(byte);
}

/** Delle aperture di `openings.json.gz` servono solo la chiave di posizione e la famiglia (per «Le mie aperture»). */
export interface ApertureFile {
  openings: { key: string; family: string }[];
}

export interface LettorePuzzle {
  indice(): Promise<IndicePuzzle>;
  /** `openings.json.gz` (una cartella sopra quella dei puzzle). */
  aperture(): Promise<ApertureFile>;
  /** `f-<id>` o `t-<tema>`: nome del file senza estensione. */
  file(nome: string): Promise<FilePuzzle>;
}

export function creaLettore(o: OpzioniLettore = {}): LettorePuzzle {
  const base = o.base ?? baseDati();
  const prendi = o.fetch ?? ((...a: Parameters<typeof fetch>) => fetch(...a));
  const cache = new Map<string, Promise<unknown>>();
  const leggi = <T>(nome: string): Promise<T> => {
    let p = cache.get(nome) as Promise<T> | undefined;
    if (!p) {
      p = (async () => {
        const r = await prendi(`${base}${nome}.json.gz`);
        if (!r.ok) throw new Error(`file non trovato: ${nome} (${r.status})`);
        return JSON.parse(await decodifica(new Uint8Array(await r.arrayBuffer()))) as T;
      })();
      cache.set(nome, p);
      p.catch(() => cache.delete(nome)); // un errore non resta in memoria: si può riprovare
    }
    return p;
  };
  return {
    indice: () => leggi<IndicePuzzle>('index'),
    aperture: () => leggi<ApertureFile>('../openings'),
    file: (nome) => {
      if (!/^[ft]-[A-Za-z0-9_]+$/.test(nome)) return Promise.reject(new Error(`nome di file non valido: ${nome}`));
      return leggi<FilePuzzle>(nome);
    },
  };
}

let predefinito: LettorePuzzle | null = null;
/** Il lettore dell'app (uno solo, con la cache in memoria). */
export function lettorePuzzle(): LettorePuzzle {
  return (predefinito ??= creaLettore());
}
