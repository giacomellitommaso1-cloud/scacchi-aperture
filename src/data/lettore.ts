// Lettura dei file di `public/data` (V1-024, SPEC 3.15): `fetch`, gzip con `DecompressionStream` (solo se i primi byte sono `1f 8b`,
// altrimenti il testo com'è), controllo di `formatVersion`, cache in memoria con le richieste contemporanee unite.
// Un errore non resta in cache: la richiesta successiva riprova.
import { FORMAT_VERSION } from '../core/model/types';

/** `non-scaricato`: rete o file assente. `rovinato`: contenuto illeggibile o inatteso. `versione`: formato non supportato. */
export type TipoErroreDati = 'non-scaricato' | 'rovinato' | 'versione';

export const DATI_NON_SCARICATI = 'Dati non ancora scaricati';
export const DATI_DA_AGGIORNARE = 'Dati in un formato non supportato: aggiorna l’app';

/**
 * File che non si riesce a leggere. Non vuol dire «analisi non disponibile»: quella è un `null` dei caricatori, non un errore.
 * `testoUtente` è la frase da mostrare; `message` aggiunge il dettaglio tecnico.
 */
export class DatiError extends Error {
  readonly testoUtente: string;
  /** Stato HTTP, quando il server ha risposto con un errore. */
  stato?: number;
  constructor(readonly tipo: TipoErroreDati, readonly file: string, dettaglio: string, options?: ErrorOptions) {
    const testo = tipo === 'versione' ? DATI_DA_AGGIORNARE : DATI_NON_SCARICATI;
    super(`${testo}: ${dettaglio}`, options);
    this.name = 'DatiError';
    this.testoUtente = testo;
  }
}

export interface OpzioniLettura {
  /** Cartella dei dati, con la barra finale. Predefinito: `<BASE_URL>data/`. */
  base?: string;
  fetch?: typeof fetch;
}

/** Controllo di forma minimo di un file. */
export type Forma = (x: Record<string, unknown>) => boolean;

/** Vero se `x` è un elenco di oggetti che hanno tutti i `campi` come testo. */
export const elenco = (x: unknown, ...campi: string[]): boolean =>
  Array.isArray(x) && x.every((v) => typeof v === 'object' && v !== null && campi.every((c) => typeof (v as Record<string, unknown>)[c] === 'string'));

export interface LettoreFile {
  /**
   * Contenuto di un file (percorso relativo alla cartella, con estensione). `valido` controlla la forma minima del contenuto;
   * la validazione completa dello schema la fa `npm run validate` prima della pubblicazione.
   * La cache è per percorso: `valido` è obbligatorio e chi legge lo stesso file deve usare lo stesso controllo, così un
   * contenuto non valido non resta in cache qualunque sia il primo chiamante.
   * L'oggetto restituito è condiviso tra tutti i chiamanti: non va modificato.
   */
  leggi<T>(percorso: string, valido: Forma): Promise<T>;
  /** Toglie un file dalla cache: la richiesta successiva lo riscarica. */
  dimentica(percorso: string): void;
}

export function cartellaDati(): string {
  const b = import.meta.env.BASE_URL || '/';
  return `${b.endsWith('/') ? b : `${b}/`}data/`;
}

/** Testo di un file letto: gzip (primi byte 1f 8b) oppure testo semplice. */
export async function decodifica(byte: Uint8Array): Promise<string> {
  if (byte.length >= 2 && byte[0] === 0x1f && byte[1] === 0x8b) {
    const flusso = new Blob([byte as BlobPart]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(flusso).text();
  }
  return new TextDecoder().decode(byte);
}

export function creaLettoreFile(o: OpzioniLettura = {}): LettoreFile {
  const base = o.base ?? cartellaDati();
  const prendi = o.fetch ?? ((...a: Parameters<typeof fetch>) => fetch(...a));
  const cache = new Map<string, Promise<unknown>>();

  const scarica = async (percorso: string, valido: Forma): Promise<unknown> => {
    let byte: Uint8Array;
    try {
      const r = await prendi(`${base}${percorso}`);
      if (!r.ok) {
        const errore = new DatiError('non-scaricato', percorso, `file non trovato: ${percorso} (${r.status})`);
        errore.stato = r.status;
        throw errore;
      }
      byte = new Uint8Array(await r.arrayBuffer());
    } catch (e) {
      if (e instanceof DatiError) throw e;
      throw new DatiError('non-scaricato', percorso, `errore di rete: ${percorso}`, { cause: e });
    }
    let x: unknown;
    try {
      x = JSON.parse(await decodifica(byte));
    } catch (e) {
      throw new DatiError('rovinato', percorso, `file illeggibile: ${percorso}`, { cause: e });
    }
    if (typeof x !== 'object' || x === null || Array.isArray(x)) throw new DatiError('rovinato', percorso, `contenuto inatteso: ${percorso}`);
    const oggetto = x as Record<string, unknown>;
    const versione = oggetto['formatVersion'];
    if (versione !== FORMAT_VERSION) {
      if (typeof versione === 'number') throw new DatiError('versione', percorso, `versione ${versione} di ${percorso} non supportata`);
      throw new DatiError('rovinato', percorso, `manca formatVersion in ${percorso}`);
    }
    if (!valido(oggetto)) throw new DatiError('rovinato', percorso, `contenuto inatteso: ${percorso}`);
    return oggetto;
  };

  return {
    leggi<T>(percorso: string, valido: Forma): Promise<T> {
      let p = cache.get(percorso);
      if (!p) {
        p = scarica(percorso, valido);
        cache.set(percorso, p);
        p.catch(() => cache.delete(percorso));
      }
      return p as Promise<T>;
    },
    dimentica(percorso) {
      cache.delete(percorso);
    },
  };
}

let predefinito: LettoreFile | null = null;
/** Il lettore dell'app, con una sola cache in memoria per tutti i moduli. */
export function lettoreFile(): LettoreFile {
  return (predefinito ??= creaLettoreFile());
}
