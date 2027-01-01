// Dati di «Valuta la posizione» (SPEC_HUB 4.1, H08): filtri e scelta delle posizioni da `pos/`. Funzioni pure: stessi record,
// stesso file. Nessun numero nuovo: `cp`, `depth` e `src` sono quelli della valutazione pubblicata in `pos/`.
import { Chess } from 'chess.js';
import { positionKey } from '../../src/core/chess';
import { CLASSI_VALUTA, DIFFICOLTA_VALUTA } from '../../src/core/model';
import type { ClasseValuta, PositionRecord, VoceValuta } from '../../src/core/model';
import { VALUTA } from '../../src/core/params';
import { statisticheDi } from '../../src/core/statistiche-fasce';
import { difficoltaValuta } from '../../src/core/valuta';

/** Perché una posizione con valutazione non si usa, nell'ordine dei filtri. */
export const MOTIVI_VALUTA = ['profondita', 'matto', 'ambigua', 'al-confine', 'troppo-ovvia', 'scacco', 'non-ferma'] as const;
export type MotivoValuta = (typeof MOTIVI_VALUTA)[number];

export interface CandidataValuta extends VoceValuta {
  /** Partite in tutte le fasce presenti: l'ordine di scelta. */
  partite: number;
}

/** La posizione come domanda, oppure il primo filtro che la scarta. `undefined` se non ha una valutazione. */
export function esaminaValuta(r: PositionRecord): CandidataValuta | MotivoValuta | undefined {
  const e = r.eval;
  const pv = e?.pvs[0];
  if (!e || !pv) return undefined;
  if (e.depth < VALUTA.profonditaMin) return 'profondita';
  if (pv.mate !== undefined || pv.cp === undefined) return 'matto';
  const cp = pv.cp;
  const forza = Math.abs(cp);
  if (forza > VALUTA.pariFinoCp && forza < VALUTA.meglioDaCp) return 'ambigua';
  if (forza > VALUTA.pariFinoCp - VALUTA.margineCp && forza < VALUTA.meglioDaCp + VALUTA.margineCp) return 'al-confine';
  if (forza > VALUTA.oltreEscluseCp) return 'troppo-ovvia';
  const g = new Chess(`${r.key} 0 1`);
  if (g.inCheck()) return 'scacco';
  const prima = pv.moves[0];
  if (prima === undefined) return 'non-ferma';
  const m = g.move({ from: prima.slice(0, 2), to: prima.slice(2, 4), ...(prima[4] ? { promotion: prima[4] } : {}) });
  if (m.captured || m.promotion || /[+#]/.test(m.san)) return 'non-ferma';
  const classe: ClasseValuta = forza <= VALUTA.pariFinoCp ? 'pari' : cp > 0 ? 'bianco' : 'nero';
  return {
    key: r.key, cp, depth: e.depth, src: e.src, classe, difficolta: difficoltaValuta(r.key, classe),
    partite: statisticheDi(r, 'tutti')?.games ?? 0,
  };
}

/** Le posizioni a una mossa di distanza in avanti. */
export function figlie(key: string): string[] {
  const g = new Chess(`${key} 0 1`);
  return g.moves({ verbose: true }).map((m) => positionKey(m.after));
}

export interface SceltaValuta {
  voci: VoceValuta[];
  /** Candidate saltate perché a una mossa da una già scelta. */
  troppoVicine: number;
}

/**
 * `perClasse` posizioni per classe, prima quelle con più partite, mai due a una mossa di distanza (in nessuna classe).
 * Prima si assicura a ogni classe il minimo per grado (una partita intera), poi si riempie. Le classi scarse scelgono prima.
 * A parità di partite decide la chiave.
 */
export function scegliValuta(
  candidate: readonly CandidataValuta[], perClasse: number = VALUTA.perClasse, minimo: number = VALUTA.domande,
): SceltaValuta {
  const ordinate = [...candidate].sort((a, b) => b.partite - a.partite || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  const scarse = [...CLASSI_VALUTA].sort((a, b) => ordinate.filter((c) => c.classe === a).length - ordinate.filter((c) => c.classe === b).length);
  const scelte = new Map<string, CandidataValuta>();
  const vicine = new Set<string>(); // figlie delle scelte
  const saltate = new Set<string>();
  const memo = new Map<string, string[]>();
  const sue = (k: string): string[] => { let f = memo.get(k); if (!f) memo.set(k, (f = figlie(k))); return f; };
  const quante = (filtro: (c: CandidataValuta) => boolean): number => [...scelte.values()].filter(filtro).length;
  const prendi = (serve: (c: CandidataValuta) => boolean, quanteNeServono: number): void => {
    let mancano = quanteNeServono - quante(serve);
    for (const c of ordinate) {
      if (mancano <= 0) return;
      if (scelte.has(c.key) || !serve(c)) continue;
      if (vicine.has(c.key) || sue(c.key).some((k) => scelte.has(k))) { saltate.add(c.key); continue; }
      scelte.set(c.key, c);
      for (const k of sue(c.key)) vicine.add(k);
      mancano--;
    }
  };
  for (const classe of scarse) for (const d of DIFFICOLTA_VALUTA) prendi((c) => c.classe === classe && c.difficolta === d, minimo);
  for (const classe of scarse) prendi((c) => c.classe === classe, perClasse);
  const voci = [...scelte.values()].sort((a, b) => (a.key < b.key ? -1 : 1)).map(({ partite: _, ...v }) => v);
  return { voci, troppoVicine: saltate.size };
}
