// Linee e tappe (SPEC_MEMORIA 1). Funzioni pure: una «linea» va dalla radice a una foglia di un albero scelto; le sue
// «posizioni» sono i nodi in cui tocca a me. Una «tappa» sono le prossime posizioni senza scheda di una sola linea.
import type { RepertoireTree } from '../model/types';

export interface PosizioneLinea {
  cardId: string;
  nodo: number;
  uci: string;
  reach: number;
  /** Numero della mia mossa nella linea (da 1). */
  mossa: number;
}
export interface Linea {
  /** Stabile: albero + mosse UCI. */
  id: string;
  albero: RepertoireTree;
  foglia: number;
  mosse: string[];
  /** `reach` della foglia. */
  reach: number;
  posizioni: PosizioneLinea[];
}
export interface Tappa { linea: Linea; posizioni: PosizioneLinea[] }

/**
 * Tutte le linee degli alberi, nell'ordine di alberi e foglie. `attesa` dà la mossa della scheda di una posizione: dove un
 * albero ne ha un'altra (due alberi dello stesso colore) la posizione non si chiede in quella linea. Di due linee con le stesse
 * posizioni resta quella con `reach` più alto; una linea che è l'inizio di un'altra non è una linea a sé.
 */
export function lineeDi(alberi: readonly RepertoireTree[], attesa?: (cardId: string) => string | undefined): Linea[] {
  const perPosizioni = new Map<string, Linea>();
  for (const albero of alberi) {
    const conFigli = new Set(albero.nodes.map((n) => n.parent));
    albero.nodes.forEach((n, foglia) => {
      if (conFigli.has(foglia)) return;
      const catena: number[] = [];
      for (let i: number | undefined = foglia; i !== undefined; i = albero.nodes[i]!.parent) catena.push(i);
      catena.reverse();
      const posizioni: PosizioneLinea[] = [];
      let mossa = 0;
      for (const i of catena) {
        const x = albero.nodes[i]!;
        if (!x.my) continue;
        mossa++;
        const cardId = `${albero.color}:${x.key}`;
        if (attesa && attesa(cardId) !== x.my.uci) continue;
        posizioni.push({ cardId, nodo: i, uci: x.my.uci, reach: x.reach, mossa });
      }
      if (posizioni.length === 0) return;
      const mosse = catena.slice(1).map((i) => albero.nodes[i]!.via!);
      const k = posizioni.map((p) => p.cardId).join('|');
      const gia = perPosizioni.get(k);
      if (!gia || n.reach > gia.reach) perPosizioni.set(k, { id: `${albero.id}:${mosse.join(' ')}`, albero, foglia, mosse, reach: n.reach, posizioni });
    });
  }
  const inizi = new Set<string>();
  for (const k of perPosizioni.keys()) {
    const p = k.split('|');
    for (let i = 1; i < p.length; i++) inizi.add(p.slice(0, i).join('|'));
  }
  return [...perPosizioni].filter(([k]) => !inizi.has(k)).map(([, l]) => l);
}

/** Tutte le posizioni hanno una scheda e l'ultima risposta di nessuna è `Again`. */
export function lineaImparata(l: Linea, studiate: ReadonlySet<string>, inErrore: ReadonlySet<string>): boolean {
  return l.posizioni.every((p) => studiate.has(p.cardId) && !inErrore.has(p.cardId));
}

/** Ciò che non cambia mentre si scelgono le linee: si calcola una volta sola. */
export interface DatiLinee {
  /** In quante linee sta ogni posizione. */
  presenze: ReadonlyMap<string, number>;
  /** Per albero, il `reach` di ogni sua posizione. */
  reach: ReadonlyMap<RepertoireTree, ReadonlyMap<string, number>>;
}
export function datiLinee(linee: readonly Linea[]): DatiLinee {
  const presenze = new Map<string, number>();
  const reach = new Map<RepertoireTree, Map<string, number>>();
  for (const l of linee) {
    let r = reach.get(l.albero);
    if (!r) reach.set(l.albero, (r = new Map()));
    for (const p of l.posizioni) {
      presenze.set(p.cardId, (presenze.get(p.cardId) ?? 0) + 1);
      r.set(p.cardId, p.reach);
    }
  }
  return { presenze, reach };
}

/**
 * La linea da continuare: quella già iniziata (una posizione solo sua, studiata, e non finita), la più recente; altrimenti,
 * nell'albero con la quota appresa (pesata con `reach`) più bassa, la linea con `reach` più alto. Pari: l'ordine dato.
 * `quando` = istante dell'ultima risposta di una posizione.
 */
export function scegliLinea(
  linee: readonly Linea[], studiate: ReadonlySet<string>, quando: (cardId: string) => number = () => 0,
  dati: DatiLinee = datiLinee(linee),
): Linea | undefined {
  const aperte = linee.filter((l) => l.posizioni.some((p) => !studiate.has(p.cardId)));
  if (aperte.length === 0) return undefined;

  let iniziata: Linea | undefined;
  let recente = -Infinity;
  for (const l of aperte) {
    const proprie = l.posizioni.filter((p) => dati.presenze.get(p.cardId) === 1 && studiate.has(p.cardId));
    if (proprie.length === 0) continue;
    const t = Math.max(...proprie.map((p) => quando(p.cardId)));
    if (t > recente || (t === recente && l.reach > iniziata!.reach)) { iniziata = l; recente = t; }
  }
  if (iniziata) return iniziata;

  const quota = (albero: RepertoireTree): number => {
    let tot = 0, so = 0;
    for (const [id, r] of dati.reach.get(albero)!) { tot += r; if (studiate.has(id)) so += r; }
    return tot > 0 ? so / tot : 0;
  };
  let albero = aperte[0]!.albero;
  let minima = quota(albero);
  for (const a of new Set(aperte.map((l) => l.albero))) {
    const q = quota(a);
    if (q < minima) { albero = a; minima = q; }
  }
  return aperte.filter((l) => l.albero === albero).reduce((a, b) => (b.reach > a.reach ? b : a));
}

/** Tutte le posizioni senza scheda, nell'ordine di studio: una tappa (cioè una linea) dopo l'altra. */
export function componiTappe(
  linee: readonly Linea[], studiate: ReadonlySet<string>, quando?: (cardId: string) => number,
): Tappa[] {
  const gia = new Set(studiate);
  const out: Tappa[] = [];
  const dati = datiLinee(linee);
  for (let l = scegliLinea(linee, gia, quando, dati); l; l = scegliLinea(linee, gia, quando, dati)) {
    const posizioni: PosizioneLinea[] = [];
    for (const p of l.posizioni) if (!gia.has(p.cardId)) { gia.add(p.cardId); posizioni.push(p); }
    out.push({ linea: l, posizioni });
  }
  return out;
}

/** Divide le tappe: le prime `max` posizioni sono di oggi, il resto resta fuori (una tappa può essere spezzata). */
export function tagliaTappe(tappe: readonly Tappa[], max: number): { scelte: Tappa[]; resto: Tappa[] } {
  const scelte: Tappa[] = [], resto: Tappa[] = [];
  let posto = Math.max(0, max);
  for (const t of tappe) {
    const n = Math.min(posto, t.posizioni.length);
    if (n > 0) scelte.push({ linea: t.linea, posizioni: t.posizioni.slice(0, n) });
    if (n < t.posizioni.length) resto.push({ linea: t.linea, posizioni: t.posizioni.slice(n) });
    posto -= n;
  }
  return { scelte, resto };
}

/**
 * «Da dove parti» (SPEC_MEMORIA 5.2): la prossima posizione della prova iniziale, o `undefined` se è finita. Si va linea per
 * linea, dall'inizio, alternando gli alberi; al primo errore la linea si interrompe. `esiti`: posizione -> risposta giusta.
 */
export function prossimaDomandaProva(
  linee: readonly Linea[], esiti: ReadonlyMap<string, boolean>, max: number,
): { linea: Linea; posizione: PosizioneLinea } | undefined {
  if (esiti.size >= max) return undefined;
  const perAlbero = new Map<RepertoireTree, Linea[]>();
  for (const l of linee) perAlbero.set(l.albero, [...(perAlbero.get(l.albero) ?? []), l]);
  const code = [...perAlbero.values()].map((v) => [...v].sort((a, b) => b.reach - a.reach));
  for (let i = 0; code.some((c) => i < c.length); i++) {
    for (const c of code) {
      const linea = c[i];
      if (!linea) continue;
      for (const posizione of linea.posizioni) {
        const e = esiti.get(posizione.cardId);
        if (e === undefined) return { linea, posizione };
        if (!e) break;
      }
    }
  }
  return undefined;
}
