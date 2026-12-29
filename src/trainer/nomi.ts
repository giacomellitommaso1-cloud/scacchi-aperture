// Nomi delle linee (SPEC_MEMORIA 7): il nome d'apertura più specifico lungo il percorso, preso dai dati. Nessun nome inventato.
import type { Opening } from '../core/model/types';
import type { AlberoLinee, Linea } from '../core/srs';

export interface NomeLinea {
  /** In italiano se i dati lo hanno; altrimenti il nome originale. */
  nome: string;
  originale?: string;
  /** Con nomi uguali: la prima mossa che distingue questa linea (posizione prima della mossa e mossa UCI). */
  distintiva?: { indice: number; uci: string };
}

export function nomiLinee(linee: readonly Linea<AlberoLinee>[], aperture: readonly Opening[]): Map<string, NomeLinea> {
  const perChiave = new Map<string, Opening>();
  for (const a of aperture) if (!perChiave.has(a.key)) perChiave.set(a.key, a);
  const nomi = linee.map((l): { l: Linea<AlberoLinee>; n: NomeLinea } => {
    let trovata: Opening | undefined;
    for (let i: number | undefined = l.foglia; i !== undefined && !trovata; i = l.albero.nodes[i]!.parent) trovata = perChiave.get(l.albero.nodes[i]!.key);
    const en = trovata?.name ?? l.albero.key ?? '';
    const it = trovata ? trovata.nameIt : l.albero.label;
    return { l, n: it && it !== en ? { nome: it, originale: en } : { nome: en } };
  });
  const out = new Map<string, NomeLinea>();
  for (const { l, n } of nomi) {
    const uguali = nomi.filter((x) => x.l !== l && x.n.nome === n.nome).map((x) => x.l);
    if (uguali.length === 0) { out.set(l.id, n); continue; }
    // La prima mossa che la separa dalla linea omonima più vicina: la più avanti tra le prime differenze.
    const indice = Math.max(...uguali.map((u) => l.mosse.findIndex((m, i) => u.mosse[i] !== m)));
    out.set(l.id, indice < 0 ? n : { ...n, distintiva: { indice, uci: l.mosse[indice]! } });
  }
  return out;
}
