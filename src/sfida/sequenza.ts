// La sequenza delle gare (SPEC_HUB 6.1). Pura: stesse aperture, stesso seme e stessi dati danno la stessa sequenza, qualunque
// siano le risposte. Usa gli alberi PUBBLICATI (non le mosse cambiate dall'utente): la gara è uguale per tutti.
import { casuale32, mescola, pesato } from '../core/caso';
import { applicaUci } from '../core/chess';
import { fnv1a32 } from '../core/model/bucket';
import type { AlberoUnito, Level } from '../core/model/types';
import { DUELLO, GARE } from '../core/params';
import { INITIAL_FEN, pesiRisposte } from '../core/repertoire';
import type { CartaRepertorio } from './mazzo';

export interface CartaSequenza extends CartaRepertorio {
  linea: number;
  accettate: string[];
  giro: Level;
}

/** Il codice corto di un'apertura, per categorie dei record e link. */
export const codiceApertura = (id: string): string =>
  fnv1a32(id).toString(36).padStart(DUELLO.caratteriApertura, '0').slice(-DUELLO.caratteriApertura);

/** La posizione dove tocca a me e la mossa la do io (le prime `GARE.mosseApp` le gioca l'app). */
const scheda = (a: AlberoUnito, i: number): string | null => {
  const n = a.nodes[i]!;
  return n.my && Math.floor(n.ply / 2) + 1 > GARE.mosseApp ? `${a.color}:${n.key}` : null;
};

/** Quante domande diverse offrono queste aperture. */
export function domandeDisponibili(alberi: readonly AlberoUnito[]): number {
  return new Set(alberi.flatMap((a) => a.nodes.flatMap((_, i) => scheda(a, i) ?? []))).size;
}

/** Per nodo, il giro più basso di una domanda non ancora fatta lì o più avanti (`Infinity` = nessuna). */
function giriRimasti(a: AlberoUnito, chieste: ReadonlySet<string>): number[] {
  const min = a.nodes.map(() => Infinity);
  // I padri precedono i figli: si risale in un solo passaggio.
  for (let i = a.nodes.length - 1; i >= 0; i--) {
    const n = a.nodes[i]!;
    const id = scheda(a, i);
    if (id !== null && !chieste.has(id)) min[i] = Math.min(min[i]!, n.giro);
    if (n.parent !== undefined) min[n.parent] = Math.min(min[n.parent]!, min[i]!);
  }
  return min;
}

/** Le domande una alla volta, linea dopo linea, finché ce ne sono. */
export function* sequenza(alberi: readonly AlberoUnito[], seme: string): Generator<CartaSequenza, void, void> {
  const g = casuale32(fnv1a32(seme));
  // L'ordine in cui le aperture sono state scelte non conta.
  const tutti = [...alberi].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const accettate = new Map<string, string[]>();
  const figli = tutti.map((a) => {
    const out: number[][] = a.nodes.map(() => []);
    a.nodes.forEach((n, i) => {
      if (n.parent !== undefined) out[n.parent]!.push(i);
      const id = scheda(a, i);
      if (id === null) return;
      const v = accettate.get(id) ?? [];
      if (!v.includes(n.my!.uci)) accettate.set(id, [...v, n.my!.uci]);
    });
    return out;
  });
  const fen = tutti.map(() => new Map<number, string>([[0, INITIAL_FEN]]));
  const fenDi = (k: number, i: number): string => {
    let f = fen[k]!.get(i);
    if (f === undefined) {
      const n = tutti[k]!.nodes[i]!;
      f = applicaUci(fenDi(k, n.parent!), n.via!);
      fen[k]!.set(i, f);
    }
    return f;
  };

  const chieste = new Set<string>();
  let fatte = 0;
  let linea = 0;
  let turno: number[] = [];
  const rimaste = (k: number): boolean => giriRimasti(tutti[k]!, chieste)[0] !== Infinity;
  for (;;) {
    if (turno.length === 0) turno = mescola(tutti.map((_, k) => k).filter(rimaste), g);
    const k = turno.shift();
    if (k === undefined) return;
    const a = tutti[k]!;
    const min = giriRimasti(a, chieste);
    if (min[0] === Infinity) continue;
    const soglia = (): number => Math.max(min[0]!, Math.min(GARE.giroMax, 1 + Math.floor(fatte / GARE.domandePerGiro)));
    linea++;
    const mosse: string[] = [];
    for (let i: number | undefined = 0; i !== undefined; ) {
      const n: AlberoUnito['nodes'][number] = a.nodes[i]!;
      let prossimo: number | undefined;
      if (n.my) {
        const id = scheda(a, i);
        if (id !== null && !chieste.has(id) && n.giro <= soglia()) {
          chieste.add(id);
          fatte++;
          yield {
            tipo: 'repertorio', item: `r:${id}`, cardId: id, key: n.key, color: a.color, alberoId: a.id,
            fen: fenDi(k, i), mosse: [...mosse], uci: n.my.uci, linea, accettate: accettate.get(id)!, giro: n.giro,
          };
        }
        prossimo = figli[k]![i]!.find((f) => a.nodes[f]!.via === n.my!.uci);
      } else {
        const rami: number[] = figli[k]![i]!.filter((f) => min[f]! <= soglia());
        if (rami.length > 0) {
          const peso = pesiRisposte(n.opp);
          prossimo = rami[pesato(rami.map((f) => Math.max(1, Math.round((peso(a.nodes[f]!.via!) ?? 0) * GARE.pesoFrequenza))), g)];
        }
      }
      if (prossimo !== undefined) mosse.push(a.nodes[prossimo]!.via!);
      i = prossimo;
    }
  }
}
