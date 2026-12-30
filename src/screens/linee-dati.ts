// Le linee di un albero con il loro avanzamento (SPEC_MEMORIA 7). Linee e nomi vengono da `lineeDi` e `nomiLinee`, lo stato
// dalle schede salvate: qui nessun contenuto scacchistico.
import type { AlberoUnito, Card, Opening, Review } from '../core/model/types';
import { lineeDi } from '../core/srs';
import { indicizza, nomiLinee } from '../trainer';
import { mosseDi } from './esplora-comune';
import { famiglieItaliane, nomeMostrato, type NomeMostrato } from './nomi-aperture';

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

/** «Imparata» come nel traguardo: c'è la scheda con quella mossa e l'ultima risposta non è uno sbaglio. */
export function elencoLinee(
  albero: AlberoUnito, schede: readonly Card[], ripassi: readonly Review[], aperture: readonly Opening[],
): LineaElenco[] {
  const ultima = new Map<string, number>(ripassi.map((r) => [r.cardId, r.rating])); // in ordine di data
  const attese = new Map(schede.filter((c) => !c.deleted).map((c) => [c.id, c.uci]));
  const indice = indicizza([albero]);
  // Nell'ordine in cui si studiano: giro più basso, poi le più giocate.
  const linee = lineeDi([albero], (id) => indice.get(id)?.uci)
    .sort((a, b) => a.giro - b.giro || b.reach - a.reach || a.id.localeCompare(b.id));
  const nomi = nomiLinee(linee, aperture);
  const famiglie = famiglieItaliane(aperture);
  const perNome = new Map(aperture.map((a) => [a.name, a]));
  return linee.map((l) => {
    const n = nomi.get(l.id)!;
    const originale = n.originale ?? n.nome;
    const apertura = perNome.get(originale);
    const studiate = l.posizioni.filter((p) => attese.get(p.cardId) === p.uci);
    const fatte = studiate.filter((p) => ultima.get(p.cardId) !== 1).length;
    const d = n.distintiva;
    return {
      id: l.id,
      // Senza riga in `openings` (la chiave dell'albero) vale il nome di `nomiLinee`.
      nome: nomeMostrato(apertura ?? { name: originale, ...(n.originale ? { nameIt: n.nome } : {}), family: originale.split(':')[0]! }, famiglie),
      ...(d ? { distintiva: { numero: `${Math.floor(d.indice / 2) + 1}${d.indice % 2 === 0 ? '.' : '…'}`, san: mosseDi(l.mosse)[d.indice]!.san } } : {}),
      mosse: l.mosse,
      fatte,
      totale: l.posizioni.length,
      stato: fatte === l.posizioni.length ? 'imparata' : studiate.length > 0 ? 'inCorso' : 'daIniziare',
    };
  });
}
