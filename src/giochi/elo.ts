// «Indovina l'Elo» (SPEC_HUB 4.2): si guarda una partita vera e si stima la media dei due punteggi col cursore.
// Una partita con mosse illegali o campi sbagliati si salta.
import { applicaUci } from '../core/chess/chess';
import { mescola } from '../core/caso';
import type { FileElo, PartitaElo } from '../core/model/types';
import { ELO } from '../core/params';
import type { ChiaveTesto } from '../testi';
import { avviaGioco } from './partita';
import type { Gioco, OpzioniGioco, RisultatoGioco } from './partita';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export interface DomandaElo {
  id: string;
  /** UCI, dalla posizione iniziale. */
  mosse: string[];
  /** Una in più delle mosse: `fens[0]` è la posizione iniziale, l'ultima quella finale. */
  fens: string[];
  risultatoPartita: PartitaElo['r'];
}
export interface EsitoElo {
  risultato: RisultatoGioco;
  chiave: ChiaveTesto;
  stima: number;
  /** Media dei due punteggi, arrotondata. */
  vero: number;
  bianco: number;
  nero: number;
  punti: number;
  /** Va mostrata sempre insieme alla risposta: senza l'unità di misura il numero inganna. */
  spiegazione: ChiaveTesto;
}

export const mediaElo = (p: Pick<PartitaElo, 'w' | 'b'>): number => Math.round((p.w + p.b) / 2);

/** Fuori dalla corsa del cursore conta l'estremo: altrimenti quella partita non si potrebbe indovinare. */
export function punteggioElo(stima: number, vero: number): RisultatoGioco {
  const scarto = Math.abs(stima - Math.min(ELO.cursore.max, Math.max(ELO.cursore.min, vero)));
  return scarto <= ELO.giustaEntro ? 'giusta' : scarto <= ELO.vicinaEntro ? 'vicina' : 'sbagliata';
}

const CHIAVI: Record<RisultatoGioco, ChiaveTesto> = { giusta: 'elo.giusto', vicina: 'elo.vicino', sbagliata: 'elo.lontano' };

const rating = (x: unknown): boolean => Number.isInteger(x) && (x as number) > 0 && (x as number) < 4000;
function voceBuona(p: PartitaElo | null): p is PartitaElo {
  return typeof p?.id === 'string' && rating(p.w) && rating(p.b) && typeof p.uci === 'string' &&
    (p.r === '1-0' || p.r === '0-1' || p.r === '1/2-1/2');
}
function rigioca(p: PartitaElo): DomandaElo | null {
  const mosse = p.uci.split(' ');
  const fens = [INIZIO];
  try {
    for (const m of mosse) fens.push(applicaUci(fens.at(-1)!, m));
  } catch {
    return null;
  }
  return { id: p.id, mosse, fens, risultatoPartita: p.r };
}

export type GiocoElo = Gioco<DomandaElo, number, EsitoElo>;

/** `null` = nessuna partita usabile, o file di un'altra cadenza (la spiegazione dice «rapid»). */
export function avviaElo(o: OpzioniGioco & { file: FileElo }): Promise<GiocoElo | null> {
  if (o.file.cadenza !== ELO.cadenza) return Promise.resolve(null);
  const partite = new Map((o.file.partite as (PartitaElo | null)[]).filter(voceBuona).map((p) => [p.id, p]));
  const rigiocate = new Map<string, DomandaElo | null>();
  const domanda = (id: string): DomandaElo | null => {
    const p = partite.get(id);
    if (!p) return null;
    let d = rigiocate.get(id);
    if (d === undefined) rigiocate.set(id, (d = rigioca(p)));
    return d;
  };
  return avviaGioco<DomandaElo, number, EsitoElo>({
    gioco: 'elo',
    prefisso: 'e',
    punti: ELO.punti,
    scegli(caso) {
      // Una partita per fascia di punteggio, a giro, così in una partita da 5 i livelli sono diversi.
      const ordinate = [...partite.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
      const fascia = (p: PartitaElo): number => ELO.fasceDa.filter((s) => (p.w + p.b) / 2 >= s).length;
      const mazzi = mescola(Array.from({ length: ELO.fasceDa.length + 1 }, (_, i) => i), caso)
        .map((f) => mescola(ordinate.filter((p) => fascia(p) === f), caso));
      const scelte: string[] = [];
      for (let giro = 0; scelte.length < ELO.domande && mazzi.some((m) => m.length > 0); giro++) {
        const p = mazzi[giro % mazzi.length]!.pop();
        if (p && domanda(p.id)) scelte.push(p.id);
      }
      return mescola(scelte, caso);
    },
    domanda,
    giudica(d, stima) {
      const { min, max, passo } = ELO.cursore;
      if (!Number.isInteger(stima) || stima < min || stima > max || (stima - min) % passo !== 0) return null;
      const partita = partite.get(d.id)!;
      const vero = mediaElo(partita);
      const risultato = punteggioElo(stima, vero);
      return {
        risultato, chiave: CHIAVI[risultato], stima, vero, bianco: partita.w, nero: partita.b,
        punti: ELO.punti[risultato], spiegazione: 'elo.spiega',
      };
    },
  }, o);
}
