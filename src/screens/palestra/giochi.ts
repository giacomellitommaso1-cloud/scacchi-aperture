// I giochi della Palestra (DESIGN_V3 4.11). Un gioco compare solo se è pronto: la sua rotta non è tra le `PROVVISORIE` e,
// se ha un file di dati suo, il manifest lo elenca. Mai «presto». Chi costruisce una schermata (H33, H41-H44) la toglie da
// `PROVVISORIE`: la tessera compare da sola.
import { PROVVISORIE } from '../../app/navigazione';
import type { Rotta } from '../../app/router';
import type { DataManifest, Run } from '../../core/model/types';
import type { NomeGioco } from '../../giochi/partita';
import type { ChiaveTesto } from '../../testi';

export interface Gioco {
  id: string;
  rotta: Rotta;
  href: string;
  /** Il «segno» della tessera è testo, nascosto a chi legge lo schermo (DESIGN_V3 3.14). */
  segno: string;
  nome: ChiaveTesto;
  info: ChiaveTesto;
  /** Inizio del percorso di un file che deve esserci nei dati. */
  file?: string;
  /** Il record è il punteggio più alto nella categoria dell'ultima partita di questo gioco. */
  record?: (r: Run) => boolean;
  /** Gioco con la partita a metà salvata (`giochi/partita`): con almeno una risposta la tessera dice «Riprendi». */
  inCorso?: NomeGioco;
}

export const GIOCHI: readonly Gioco[] = [
  { id: 'errore', rotta: 'gara', href: '#/gara/errore', segno: '1×', nome: 'pal.errore', info: 'pal.infoErrore', record: (r) => r.cat.startsWith('errore:') },
  { id: 'tempo', rotta: 'gara', href: '#/gara/tempo', segno: '3′', nome: 'pal.tempo', info: 'pal.infoTempo', record: (r) => r.cat.startsWith('tempo:') },
  { id: 'duello', rotta: 'duello', href: '#/duello', segno: '⇄', nome: 'pal.duello', info: 'pal.infoDuello' },
  { id: 'botta', rotta: 'botta', href: '#/botta', segno: '1·2', nome: 'pal.inDue', info: 'pal.infoInDue' },
  { id: 'valuta', rotta: 'valuta', href: '#/valuta', segno: '±', nome: 'pal.valuta', info: 'pal.infoValuta', file: 'giochi/valuta.json.gz', record: (r) => r.cat === 'valuta', inCorso: 'valuta' },
  { id: 'elo', rotta: 'elo', href: '#/elo', segno: '?', nome: 'pal.elo', info: 'pal.infoElo', file: 'giochi/elo.json.gz', record: (r) => r.cat === 'elo', inCorso: 'elo' },
  { id: 'maestri', rotta: 'maestri', href: '#/maestri', segno: '!', nome: 'pal.indovina', info: 'pal.infoIndovina', file: 'maestri/' },
  { id: 'linea', rotta: 'linea', href: '#/linea', segno: '1.', nome: 'pal.linea', info: 'pal.infoLinea' },
];

/** Il Corso non ha una rotta provvisoria: compare se ha almeno una lezione da mostrare. */
export const CORSO: Gioco = { id: 'corso', rotta: 'corso', href: '#/corso', segno: '§', nome: 'pal.corso', info: 'pal.infoCorso' };

/** La sfida del giorno sta sopra la griglia: entra quando ci sono la sua schermata e le sue edizioni. */
export const GIORNO = { rotta: 'giorno' as Rotta, file: 'giochi/giorno-' };

export function pronto(
  g: { rotta: Rotta; file?: string | undefined }, manifest: Pick<DataManifest, 'files'> | null, provvisorie: readonly Rotta[] = PROVVISORIE,
): boolean {
  if (provvisorie.includes(g.rotta)) return false;
  return g.file === undefined || !!manifest?.files.some((f) => f.path.startsWith(g.file!));
}

/** Il punteggio più alto nella categoria dell'ultima partita: categorie diverse (durata, aperture) non si confrontano. */
export function recordDi(runs: readonly Run[], mio: (r: Run) => boolean): number | undefined {
  const miei = runs.filter(mio);
  if (miei.length === 0) return undefined;
  const ultima = miei.reduce((a, b) => (b.ts > a.ts ? b : a)).cat;
  return Math.max(...miei.filter((r) => r.cat === ultima).map((r) => r.score));
}
