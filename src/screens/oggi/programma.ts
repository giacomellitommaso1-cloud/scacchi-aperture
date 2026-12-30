// Oggi: dal programma e dalla serie a ciò che si tocca e si legge. Funzioni pure.
import type { StatoSerie } from '../../core/srs/serie';
import type { StatoGiorno } from '../../ui/Settimana';
import { hashAllenamento } from '../allenamento-dati';
import type { FontePiano } from './fonti';

type Voce = FontePiano['righe'][number]['voce'];

export const NOMI = { ripassi: 'oggi.ripasso', novita: 'oggi.novita', puzzle: 'oggi.puzzle' } as const;

/** La sessione di una riga. */
export const destinazione = (voce: Voce): string =>
  voce === 'puzzle' ? '#/puzzle' : hashAllenamento({ modo: voce === 'ripassi' ? 'ripassa' : 'impara' });

/** Dove porta «Inizia»: la prima riga da fare; con ripassi e novità insieme, il piano intero. */
export function destinazioneInizia(righe: FontePiano['righe']): string | null {
  const daFare = righe.filter((r) => !r.finita).map((r) => r.voce);
  if (daFare.includes('ripassi') && daFare.includes('novita')) return hashAllenamento({ modo: 'piano' });
  return daFare[0] ? destinazione(daFare[0]) : null;
}

/** «Continua» a programma finito: ciò che il piano aveva lasciato fuori, altrimenti altri puzzle. */
export const destinazioneContinua = (piano: Pick<FontePiano, 'altro'>): string =>
  (piano.altro ? hashAllenamento({ modo: 'piano', ancora: true }) : '#/puzzle');

export const cominciato = (righe: FontePiano['righe']): boolean => righe.some((r) => r.fatti > 0 || r.finita);

const giorni = (a: string, b: string): number => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

/**
 * Il saluto del maestro (DESIGN_V3 4.1): «ritorno» se sono passati due o più giorni interi senza un giorno valido.
 * La serie guarda cinque settimane: con giorni in tutto e nessuno lì dentro, è passato di più.
 */
export function salutoDi(s: Pick<StatoSerie, 'oggi' | 'totale' | 'valeOggi' | 'settimane'>): 'saluto' | 'ritorno' {
  if (s.valeOggi) return 'saluto';
  const ultimo = s.settimane.flat().filter((g) => g.stato === 'vale' && g.giorno < s.oggi).at(-1);
  if (!ultimo) return s.totale > 0 ? 'ritorno' : 'saluto';
  return giorni(ultimo.giorno, s.oggi) > 2 ? 'ritorno' : 'saluto';
}

/** La settimana in corso nel formato di `Settimana`: oggi non ancora valido è una casella vuota con il bordo. */
export function settimanaDi(s: Pick<StatoSerie, 'oggi' | 'settimane'>): { stati: StatoGiorno[]; oggi: number } {
  const ultima = s.settimane.at(-1)!;
  return {
    stati: ultima.map((g) => (g.stato === 'in-corso' ? 'vuoto' : g.stato)),
    oggi: ultima.findIndex((g) => g.giorno === s.oggi),
  };
}

/** Le colonne di «Fatto per oggi»: un numero senza dato si toglie. */
export function numeriFinito({ mosse, nuove, puzzle }: FontePiano['resoconto']) {
  return [
    ...(mosse.totale > 0 ? [{ chiave: 'finito.mosse' as const, valore: `${mosse.giuste}/${mosse.totale}` }] : []),
    ...(nuove > 0 ? [{ chiave: 'finito.nuove' as const, valore: String(nuove) }] : []),
    ...(puzzle.totale > 0 ? [{ chiave: 'finito.puzzle' as const, valore: `${puzzle.risolti}/${puzzle.totale}` }] : []),
  ];
}
