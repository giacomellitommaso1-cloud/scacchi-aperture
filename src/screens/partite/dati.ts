// Ciò che elenco e risultati ricavano da una partita: apertura, data, cadenza, stato dell'analisi, messaggi d'errore.
import { rigioca, valutaPartita } from '../../core/analisi/partita';
import { positionKey } from '../../core/chess';
import type { GameAnalysis, ImportedGame, Opening } from '../../core/model/types';
import { dati } from '../../data';
import { ErroreImportazione, NOME_SITO } from '../../partite/rete';
import type { Sito } from '../../partite/rete';
import { linguaAttiva, testo, type ChiaveTesto } from '../../testi';

/** Oltre queste semimosse le aperture con un nome non arrivano. */
const SEMIMOSSE_APERTURA = 40;

export interface Aperture {
  elenco: readonly Opening[];
  perChiave: ReadonlyMap<string, Opening>;
}

/** Senza il file delle aperture (mai scaricato e senza rete) le righe restano senza nome. */
export async function caricaAperture(): Promise<Aperture> {
  const elenco = await dati().aperture().catch((): readonly Opening[] => []);
  return { elenco, perChiave: new Map(elenco.map((a) => [a.key, a])) };
}

/** L'ultima posizione della partita che ha un nome. */
export function aperturaDi(mosse: readonly string[], perChiave: ReadonlyMap<string, Opening>): Opening | undefined {
  if (!perChiave.size || !mosse.length) return undefined;
  try {
    const { fens } = rigioca(mosse.slice(0, SEMIMOSSE_APERTURA));
    for (let i = fens.length - 1; i > 0; i--) {
      const a = perChiave.get(positionKey(fens[i]!));
      if (a) return a;
    }
  } catch {
    /* mosse rovinate: nessun nome */
  }
  return undefined;
}

export type Esito = 'vinta' | 'persa' | 'patta' | 'senzaEsito';

export function esitoDi(g: Pick<ImportedGame, 'result' | 'myColor'>): Esito {
  if (g.result === '*') return 'senzaEsito';
  if (g.result === '1/2-1/2') return 'patta';
  return (g.result === '1-0') === (g.myColor === 'w') ? 'vinta' : 'persa';
}

export function dataDi(iso: string | undefined): string {
  if (!iso) return '';
  return new Intl.DateTimeFormat(linguaAttiva.value === 'en' ? 'en-GB' : 'it-IT', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));
}

const CADENZE: Partial<Record<string, ChiaveTesto>> = {
  ultraBullet: 'partite.cadenza.ultraBullet', bullet: 'partite.cadenza.bullet', blitz: 'partite.cadenza.blitz',
  rapid: 'partite.cadenza.rapid', classical: 'partite.cadenza.classical',
  daily: 'partite.cadenza.daily', correspondence: 'partite.cadenza.daily',
};

/** La cadenza detta dal sito; per il PGN il tempo scritto («600+5» -> «10+5»). */
export function cadenzaDi(g: Pick<ImportedGame, 'speed' | 'timeControl'>): string {
  const k = g.speed && Object.hasOwn(CADENZE, g.speed) ? CADENZE[g.speed] : undefined;
  if (k) return testo(k);
  const m = /^(\d+)(?:\+(\d+))?$/.exec(g.timeControl ?? '');
  if (!m || Number(m[1]) < 60) return '';
  const minuti = Math.round((Number(m[1]) / 60) * 10) / 10;
  return `${minuti.toLocaleString(linguaAttiva.value)}+${m[2] ?? 0}`;
}

export function statoAnalisi(g: ImportedGame, a: GameAnalysis | undefined): string {
  if (!a || !a.positions.length) return testo('partite.daAnalizzare');
  if (!a.complete) return testo('partite.aMeta');
  try {
    const p = valutaPartita({ moves: g.moves, result: g.result, positions: a.positions }).precisione[g.myColor];
    if (p !== null) return testo('partite.precisione', { n: Math.round(p) });
  } catch {
    /* analisi che non torna con la partita: si dice solo che c'è */
  }
  return testo('partite.analizzate');
}

export interface Avviso {
  frase: string;
  /** Il sito non dà le partite: si propone il PGN. */
  pgn: boolean;
  /** Per il 429: quando si può riprovare. */
  fino?: number;
}

export function avvisoDi(e: unknown, sito: Sito | null, adesso = Date.now()): Avviso {
  if (!(e instanceof ErroreImportazione)) return { frase: testo('comune.datiGuasti'), pgn: false };
  const s = { sito: sito ? NOME_SITO[sito] : '' };
  switch (e.tipo) {
    case 'nome-non-valido': return { frase: testo('partite.nomeNonValido'), pgn: false };
    case 'non-trovato': return { frase: `${testo('partite.nonTrovato', s)} ${testo('partite.controlla')}`, pgn: true };
    case 'troppe-richieste': return { frase: testo('partite.aspetta', s), pgn: true, fino: adesso + (e.attesaMs ?? 0) };
    case 'senza-rete': return { frase: `${testo('partite.serveRete')} ${testo('partite.salvateOk')}`, pgn: true };
    case 'sito-non-risponde': return { frase: testo('partite.nonRisponde', s), pgn: true };
    case 'sito-non-disponibile': return { frase: testo('partite.nonDisponibile', s), pgn: true };
    case 'annullata': return { frase: testo('partite.annullata'), pgn: false };
    case 'pgn-troppo-grande': return { frase: testo('partite.troppoGrande'), pgn: false };
    case 'pgn-illeggibile':
      return { frase: e.numero ? testo('partite.pgnRotto', { n: e.numero }) : testo('partite.illeggibile'), pgn: false };
  }
}

export const indirizzoAnalisi = (id: string): string => `#/analisi/${encodeURIComponent(id)}`;
