// I file di `public/data/giochi/`. `null` = non preparato; `DatiError` = c'è ma non si legge (si può riprovare).
import type { FileElo, FileGiorno, FileValuta } from '../core/model/types';
import { dati as datiApp, lettoreFile } from '../data';
import type { Dati, Forma, LettoreFile } from '../data';

export interface FontiGiochi {
  dati?: Pick<Dati, 'manifest'>;
  lettore?: Pick<LettoreFile, 'leggi'>;
}

async function carica<T>(percorso: string, valido: Forma, o: FontiGiochi): Promise<T | null> {
  const manifest = await (o.dati ?? datiApp()).manifest();
  if (!manifest.files.some((f) => f.path === percorso)) return null;
  return (o.lettore ?? lettoreFile()).leggi<T>(percorso, valido);
}

export const caricaValuta = (o: FontiGiochi = {}): Promise<FileValuta | null> =>
  carica<FileValuta>('giochi/valuta.json.gz', (x) => Array.isArray(x['posizioni']), o);
export const caricaElo = (o: FontiGiochi = {}): Promise<FileElo | null> =>
  carica<FileElo>('giochi/elo.json.gz', (x) => Array.isArray(x['partite']), o);
/** Tutte le edizioni della sfida del giorno presenti nei dati (di solito una); elenco vuoto = non preparate. */
export async function caricaGiorni(o: FontiGiochi = {}): Promise<FileGiorno[]> {
  const manifest = await (o.dati ?? datiApp()).manifest();
  const percorsi = manifest.files.map((f) => f.path).filter((p) => /^giochi\/giorno-[a-z0-9]+\.json\.gz$/.test(p));
  const valido: Forma = (x) => typeof x['edizione'] === 'string' && typeof x['dal'] === 'string' && Array.isArray(x['giorni']);
  return Promise.all(percorsi.map((p) => (o.lettore ?? lettoreFile()).leggi<FileGiorno>(p, valido)));
}
