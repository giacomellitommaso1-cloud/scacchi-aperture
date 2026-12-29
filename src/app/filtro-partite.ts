// Filtro facoltativo «Partite di» (SPEC_UNICA 3): di che rating sono le partite da contare in Esplora e Posizione.
// Predefinito «Tutti». Si ricorda sul dispositivo, non nel profilo.
import { signal } from '@preact/signals';
import { LEVELS, LEVELS_LIST } from '../core/params';
import type { Level } from '../core/model/types';
import type { FiltroPartite } from '../core/statistiche-fasce';

export const CHIAVE_PARTITE = 'scacchi-aperture:partite-di';

const inizio = (l: Level): number => LEVELS[l].ratings[0]!;

/** «fino a 999», «1000-1399», «da 2200»: gli estremi vengono dai parametri. */
export function etichettaRating(l: Level): string {
  const dopo = LEVELS_LIST[LEVELS_LIST.indexOf(l) + 1];
  return l === LEVELS_LIST[0] ? `fino a ${inizio(dopo!) - 1}` : dopo ? `${inizio(l)}-${inizio(dopo) - 1}` : `da ${inizio(l)}`;
}

export const OPZIONI_PARTITE: readonly { valore: FiltroPartite; etichetta: string }[] = [
  { valore: 'tutti', etichetta: 'Tutti' },
  ...LEVELS_LIST.map((l) => ({ valore: l, etichetta: etichettaRating(l) })),
];

/** Le partite contate con «Tutti» quando ne mancano alcune: si dice quali, mai «tutti» (SPEC_UNICA 3.1). `null` = ci sono tutte. */
export function partiteContate(fasce: readonly Level[]): string | null {
  if (fasce.length === 0 || fasce.length === LEVELS_LIST.length) return null;
  const primo = fasce[0]!;
  const unite = fasce.every((f, i) => f === primo + i);
  const ultimo = fasce[fasce.length - 1]!;
  if (unite && ultimo === LEVELS_LIST[LEVELS_LIST.length - 1]) return `Contate solo le partite di giocatori da ${inizio(primo)} in su.`;
  if (unite && primo === LEVELS_LIST[0]) return `Contate solo le partite di giocatori fino a ${inizio((ultimo + 1) as Level) - 1}.`;
  return `Contate solo le partite di giocatori ${fasce.map(etichettaRating).join(', ')}.`;
}

function salvato(): FiltroPartite {
  try {
    const v = globalThis.localStorage?.getItem(CHIAVE_PARTITE);
    return OPZIONI_PARTITE.find((o) => String(o.valore) === v)?.valore ?? 'tutti';
  } catch {
    return 'tutti';
  }
}

export const filtroPartite = signal<FiltroPartite>(salvato());

export function impostaFiltroPartite(f: FiltroPartite): void {
  filtroPartite.value = f;
  try { globalThis.localStorage?.setItem(CHIAVE_PARTITE, String(f)); } catch { /* vale solo per questa visita */ }
}
