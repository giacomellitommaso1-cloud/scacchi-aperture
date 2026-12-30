// La cache di `data:elo` (.cache/elo/<mese>/): stato dello scaricamento e fette dell'archivio. Le fette portano nel nome la
// versione del file remoto (ETag); il conto dei byte scaricati è su disco anche se il processo viene ucciso a metà.
import { existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Stato {
  dimensione: number;
  etag: string;
  scaricataIl: string;
  /** Byte ricevuti dalla rete in tutte le esecuzioni, compresi i tentativi interrotti (mai per difetto). */
  byteScaricati: number;
}

/** Prima un file provvisorio: un'interruzione non lascia un file a metà. */
function scriviIntero(file: string, dati: string | Buffer): void {
  writeFileSync(`${file}.part`, dati);
  renameSync(`${file}.part`, file);
}
export const salvaStato = (cartella: string, s: Stato): void => scriviIntero(join(cartella, 'stato.json'), `${JSON.stringify(s, null, 1)}\n`);

export const percorsoFetta = (cartella: string, da: number, etag: string): string =>
  join(cartella, `fetta-${da}-${etag.replace(/[^0-9A-Za-z]+/g, '')}.bin`);

/**
 * Lo stato salvato, o `null` se non c'è. Le fette di prima (`fetta-<da>.bin`, senza versione) erano della versione scritta in
 * quello stato: prendono il nome nuovo, senza riscaricarle. Senza stato non si sa di quale versione siano e non si usano.
 */
export function leggiStato(cartella: string): Stato | null {
  const file = join(cartella, 'stato.json');
  if (!existsSync(file)) return null;
  const s = JSON.parse(readFileSync(file, 'utf8')) as Stato;
  for (const nome of readdirSync(cartella)) {
    const da = /^fetta-(\d+)\.bin$/.exec(nome)?.[1];
    if (da !== undefined) renameSync(join(cartella, nome), percorsoFetta(cartella, Number(da), s.etag));
  }
  return s;
}

/**
 * La fetta di `bytes` byte che comincia a `da`: dalla cache, altrimenti con `scarica` (che chiama `conta` per ogni pezzo
 * ricevuto). I byte si segnano su disco **prima** della richiesta, tutti: se il processo muore a metà restano contati per
 * eccesso, quindi il limite non si supera. A richiesta finita, bene o male, resta il numero vero.
 */
export async function fettaDallaCache(o: {
  cartella: string; stato: Stato; da: number; bytes: number; limite: number;
  scarica: (conta: (n: number) => void) => Promise<Buffer>;
}): Promise<Buffer> {
  const { cartella, stato, bytes } = o;
  const file = percorsoFetta(cartella, o.da, stato.etag);
  if (existsSync(file) && statSync(file).size === bytes) return readFileSync(file);
  const prima = stato.byteScaricati;
  if (prima + bytes > o.limite) throw new Error(`Limite di ${o.limite} byte scaricati raggiunto`);
  let ricevuti = 0;
  stato.byteScaricati = prima + bytes;
  salvaStato(cartella, stato);
  try {
    // Con i tentativi ripetuti si può ricevere più di una fetta: il conto su disco cresce con loro.
    const dati = await o.scarica((n) => {
      ricevuti += n;
      if (prima + ricevuti > stato.byteScaricati) {
        stato.byteScaricati = prima + ricevuti;
        salvaStato(cartella, stato);
      }
    });
    scriviIntero(file, dati);
    return dati;
  } finally {
    stato.byteScaricati = prima + ricevuti;
    salvaStato(cartella, stato);
  }
}
