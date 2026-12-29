// Adattatore di V5 verso `buildTree` (`core/repertoire/tree.ts`, V1-066). Nessuna regola di costruzione qui: il validatore
// non ha una sua copia dell'albero. Questo file dà a `buildTree` solo le viste dei dati pubblicati (posizioni, nomi delle
// aperture) e basta. Dove un dato pubblicato manca, `buildTree` lo dice da sé (stato `incompleto`), e V5 lo segnala.
import { positionKey } from '../../../src/core/chess';
import type { Level, LevelStats, Opening } from '../../../src/core/model';
import { buildTree } from '../../../src/core/repertoire';
import type { BuildTreeOptions, BuildTreeResult, TreeDataProvider } from '../../../src/core/repertoire';
import { POSIZIONE_INIZIALE } from './legalita';
import type { Indice } from './indice';

/** Chiave della posizione iniziale. */
export const CHIAVE_INIZIALE = positionKey(`${POSIZIONE_INIZIALE} 0 1`);

/** Nomi delle aperture per posizione: copia di `nomiPerPosizione` (scripts/lib/grafo.ts, codice che produce i dati), qui riscritta. */
export function nomiPerPosizioneIndip(aperture: readonly Opening[]): Map<string, string[]> {
  const m = new Map<string, string[]>();
  for (const o of aperture) m.set(o.key, [...(m.get(o.key) ?? []), o.name]);
  return m;
}

/** Fornitore di `buildTree` sui dati pubblicati di un livello: frequenze, valutazioni e nomi delle posizioni. */
export function fornitoreDaIndice(idx: Indice, livello: Level): TreeDataProvider {
  const nomi = nomiPerPosizioneIndip(idx.elencoAperture);
  return {
    stats: (key): LevelStats | null => idx.posizioni.get(key)?.stats?.[livello] ?? null,
    valutazione: (key) => idx.posizioni.get(key)?.eval,
    nomi: (key) => nomi.get(key) ?? [],
  };
}

/** Ricostruisce un albero con `buildTree` sui dati pubblicati. Un errore di `buildTree` (input incoerente) arriva come eccezione. */
export function ricostruisciAlbero(o: BuildTreeOptions, idx: Indice): Promise<BuildTreeResult> {
  return buildTree(o, fornitoreDaIndice(idx, o.level));
}
