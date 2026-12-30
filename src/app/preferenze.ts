// Preferenze in `profile.prefs` (SPEC_HUB 1.2 e 1.3): lettura con i predefiniti e scrittura che conserva ciò che questa
// versione non conosce. La tabella chiave, valori e predefinito sta in `core/params` (`PREFERENZE`).
import type { Profile } from '../core/model/types';
import { PREFERENZE } from '../core/params';

export type ChiavePreferenza = keyof typeof PREFERENZE;
export type ValorePreferenza<K extends ChiavePreferenza> =
  | (typeof PREFERENZE)[K]['valori'][number]
  | ((typeof PREFERENZE)[K]['predefinito'] extends null ? null : never);
export type Preferenze = { [K in ChiavePreferenza]: ValorePreferenza<K> };

/** Chi aveva scelto uno stile di scacchiera (`boardStyle`, versione 1) lo ritrova nella raccolta corrispondente. */
const DA_STILE: Partial<Record<string, Preferenze['colori']>> = { classico: 'legno', contrasto: 'contrasto' };

/** Il valore di una preferenza: assente o sconosciuto = il predefinito (il dato nel profilo resta com'è). */
export function leggiPreferenza<K extends ChiavePreferenza>(p: Pick<Profile, 'prefs' | 'boardStyle'> | undefined, chiave: K): ValorePreferenza<K> {
  const { valori, predefinito } = PREFERENZE[chiave];
  const salvato = p?.prefs?.[chiave];
  const noto = (valori as readonly string[]).find((v) => v === salvato);
  const base = chiave === 'colori' ? DA_STILE[p?.boardStyle ?? ''] ?? predefinito : predefinito;
  return (noto ?? base) as ValorePreferenza<K>;
}

export function leggiPreferenze(p: Pick<Profile, 'prefs' | 'boardStyle'> | undefined): Preferenze {
  return Object.fromEntries((Object.keys(PREFERENZE) as ChiavePreferenza[]).map((k) => [k, leggiPreferenza(p, k)])) as unknown as Preferenze;
}

/** Le `prefs` con le modifiche: le altre chiavi (anche sconosciute) restano; `null` toglie la chiave. */
export function conPreferenze(prefs: Record<string, string> | undefined, patch: Partial<Preferenze>): Record<string, string> {
  const out: Record<string, string> = { ...prefs };
  for (const [k, v] of Object.entries(patch)) {
    if (v === null) delete out[k]; else if (v !== undefined) out[k] = v;
  }
  return out;
}
