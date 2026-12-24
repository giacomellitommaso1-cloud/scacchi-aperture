// «Le mie aperture» (V1-052): le famiglie di aperture dei repertori dell'utente. Se non c'è nessun repertorio (oggi non esiste
// ancora la schermata che lo crea) il gruppo non compare. Un repertorio salva le sue scelte come chiavi di posizione e mosse:
// la famiglia si ricava dalle aperture di chess-openings che finiscono in una posizione raggiunta da una mia mossa.
import { applicaUci, positionKey } from '../core/chess';
import type { RepertoireRecord } from '../core/model';

/** Identificativo del file di una famiglia (come nella pipeline: senza apostrofi, trattini bassi, minuscolo). */
export const idFamiglia = (nome: string): string => nome.replace(/['’]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '').toLowerCase();

export interface ApertureMinime {
  key: string;
  family: string;
}

/** Identificativi delle famiglie (ordinati) toccate dai repertori non cancellati. Vuoto se non c'è nessun repertorio. */
export function famiglieDelRepertorio(repertori: readonly RepertoireRecord[], aperture: readonly ApertureMinime[]): string[] {
  const raggiunte = new Set<string>();
  for (const r of repertori) {
    if (r.deleted) continue;
    for (const c of r.choices) {
      try {
        raggiunte.add(positionKey(applicaUci(`${c.key} 0 1`, c.uci)));
      } catch {
        /* una scelta non legale non porta a nessuna famiglia */
      }
    }
  }
  if (raggiunte.size === 0) return [];
  const fam = new Set<string>();
  for (const a of aperture) if (raggiunte.has(a.key)) fam.add(idFamiglia(a.family));
  return [...fam].sort();
}
