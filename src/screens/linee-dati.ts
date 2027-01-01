// Le linee di un albero con il loro avanzamento (SPEC_MEMORIA 7). Linee e nomi vengono da `lineeDi` e `nomiLinee`, lo stato
// dalle schede salvate: qui nessun contenuto scacchistico.
import type { AlberoUnito, Card, Opening, Review } from '../core/model/types';
import { lineeDi } from '../core/srs';
import { ordineLinee, posizioneChiave, posizioneImparata } from '../core/srs/linee';
import { indicizza, nomiLinee } from '../trainer';
import { mosseDi } from './esplora-comune';
import { famiglieItaliane, nomeDiLinea, type NomeMostrato } from './nomi-aperture';

export type StatoLinea = 'daIniziare' | 'inCorso' | 'imparata';

export interface LineaElenco {
  /** Lo stesso id di `lineeDi`: è quello che si passa all'allenamento. */
  id: string;
  nome: NomeMostrato;
  /** Con nomi uguali: la mossa che distingue questa linea («3.», SAN). */
  distintiva?: { numero: string; san: string };
  mosse: string[];
  fatte: number;
  totale: number;
  stato: StatoLinea;
}

/** Le mosse fatte sono quelle imparate (`posizioneImparata`). */
export function elencoLinee(
  albero: AlberoUnito, schede: readonly Card[], ripassi: readonly Review[], aperture: readonly Opening[],
): LineaElenco[] {
  const ultima = new Map<string, number>(ripassi.map((r) => [r.cardId, r.rating])); // in ordine di data
  const carte = new Map(schede.filter((c) => !c.deleted).map((c) => [c.id, c]));
  const indice = indicizza([albero]);
  const chiave = albero.posizioneChiave ?? posizioneChiave(albero, aperture);
  // Nell'ordine in cui si studiano: prima l'apertura scelta (`ordineLinee`).
  const linee = lineeDi([chiave === undefined ? albero : { ...albero, posizioneChiave: chiave }], (id) => indice.get(id)?.uci)
    .sort(ordineLinee);
  const nomi = nomiLinee(linee, aperture);
  const famiglie = famiglieItaliane(aperture);
  const perNome = new Map(aperture.map((a) => [a.name, a]));
  return linee.map((l) => {
    const n = nomi.get(l.id)!;
    const studiate = l.posizioni.filter((p) => carte.get(p.cardId)?.uci === p.uci);
    const fatte = studiate.filter((p) => posizioneImparata(carte.get(p.cardId), p.uci, ultima.get(p.cardId))).length;
    const d = n.distintiva;
    return {
      id: l.id,
      nome: nomeDiLinea(n, perNome, famiglie),
      ...(d ? { distintiva: { numero: `${Math.floor(d.indice / 2) + 1}${d.indice % 2 === 0 ? '.' : '…'}`, san: mosseDi(l.mosse)[d.indice]!.san } } : {}),
      mosse: l.mosse,
      fatte,
      totale: l.posizioni.length,
      stato: fatte === l.posizioni.length ? 'imparata' : studiate.length > 0 ? 'inCorso' : 'daIniziare',
    };
  });
}
