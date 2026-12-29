// Indice delle posizioni del repertorio (una per scheda) e scelta della linea da giocare. Funzioni pure.
import { INITIAL_FEN, pesiRisposte } from '../core/repertoire';
import { applicaUci } from '../core/chess';
import type { Color, Level } from '../core/model/types';
import type { AlberoLinee } from '../core/srs/linee';

/** Un punto di un albero in cui tocca a me. */
export interface Occorrenza {
  albero: AlberoLinee;
  nodo: number;
}
/** Una posizione del mio repertorio con la mia mossa: corrisponde a una scheda (`${colore}:${chiave}`). */
export interface PosizioneRepertorio {
  cardId: string;
  key: string;
  color: Color;
  uci: string;
  /** La più alta tra le occorrenze. */
  reach: number;
  occorrenze: Occorrenza[];
}
export type Indice = ReadonlyMap<string, PosizioneRepertorio>;

/** La fascia di un nodo: nell'albero unico il suo giro, cioè la fascia da cui vengono i suoi numeri (SPEC_UNICA 3). */
export const fasciaDelNodo = (albero: AlberoLinee, nodo: number): Level => ('bands' in albero ? albero.nodes[nodo]!.giro : albero.level);

export const idScheda = (color: Color, key: string): string => `${color}:${key}`;

/**
 * Posizioni di tutti gli alberi, nell'ordine dei nodi (per livelli di profondità). Se due alberi dello stesso colore hanno
 * mosse diverse nella stessa posizione vale il primo albero dell'elenco.
 */
export function indicizza(alberi: readonly AlberoLinee[]): Indice {
  const out = new Map<string, PosizioneRepertorio>();
  for (const albero of alberi) {
    albero.nodes.forEach((n, nodo) => {
      if (!n.my) return;
      const cardId = idScheda(albero.color, n.key);
      const p = out.get(cardId);
      if (!p) out.set(cardId, { cardId, key: n.key, color: albero.color, uci: n.my.uci, reach: n.reach, occorrenze: [{ albero, nodo }] });
      else if (p.uci === n.my.uci) {
        p.occorrenze.push({ albero, nodo });
        p.reach = Math.max(p.reach, n.reach);
      }
    });
  }
  return out;
}

/** Generatore pseudocasuale ripetibile (mulberry32), valori in [0, 1). */
export function casuale(seme: number): () => number {
  let a = seme >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Scelta pesata; con tutti i pesi nulli è uniforme. */
export function scegliPesato<T>(voci: readonly T[], peso: (v: T) => number, rnd: () => number): T {
  const pesi = voci.map((v) => Math.max(0, peso(v)));
  const somma = pesi.reduce((a, b) => a + b, 0);
  if (!(somma > 0)) return voci[Math.floor(rnd() * voci.length)]!;
  let x = rnd() * somma;
  for (let i = 0; i < voci.length; i++) {
    x -= pesi[i]!;
    if (x < 0) return voci[i]!;
  }
  return voci[voci.length - 1]!;
}

/** Mosse UCI dalla radice al nodo. */
export function percorso(albero: AlberoLinee, nodo: number): string[] {
  const out: string[] = [];
  for (let i: number | undefined = nodo; i !== undefined && i > 0; i = albero.nodes[i]!.parent) out.push(albero.nodes[i]!.via!);
  return out.reverse();
}

/** FEN dopo `mosse` dalla posizione iniziale. */
export function fenDopo(mosse: readonly string[], fen: string = INITIAL_FEN): string {
  return mosse.reduce((f, m) => applicaUci(f, m), fen);
}

export interface Bersaglio extends Occorrenza {
  cardId: string;
}

/**
 * La prossima posizione da chiedere scendendo da `da` (escluso) nell'albero: alle mosse dell'avversario si sceglie secondo le
 * frequenze della fascia, solo tra i rami che portano a una posizione richiesta; le mie mosse di passaggio le gioca l'app.
 * `null` = sotto `da` non c'è nulla di richiesto. `da` indefinito = dalla radice (radice compresa).
 */
export function scendi(
  indice: Indice, richieste: ReadonlySet<string>, albero: AlberoLinee, rnd: () => number, da?: number,
): Bersaglio | null {
  const bersagli = new Map<number, string>(); // nodo -> scheda
  const utili = new Set<number>(); // nodi da cui si arriva a un bersaglio
  for (const cardId of richieste) {
    for (const o of indice.get(cardId)?.occorrenze ?? []) {
      if (o.albero !== albero) continue;
      bersagli.set(o.nodo, cardId);
      for (let i: number | undefined = o.nodo; i !== undefined && !utili.has(i); i = albero.nodes[i]!.parent) utili.add(i);
    }
  }
  const figli = new Map<number, number[]>();
  albero.nodes.forEach((n, i) => {
    if (n.parent !== undefined && utili.has(i)) figli.set(n.parent, [...(figli.get(n.parent) ?? []), i]);
  });
  let cur = da ?? 0;
  if (da === undefined) {
    if (!utili.has(0)) return null;
    const radice = bersagli.get(0);
    if (radice !== undefined) return { albero, nodo: 0, cardId: radice };
  }
  for (;;) {
    const f = figli.get(cur);
    if (!f) return null;
    const peso = pesiRisposte(albero.nodes[cur]!.opp);
    cur = scegliPesato(f, (i) => peso(albero.nodes[i]!.via!) ?? 1, rnd);
    const cardId = bersagli.get(cur);
    if (cardId !== undefined) return { albero, nodo: cur, cardId };
  }
}

/** Il valore di `p`, oppure `altrimenti` se non arriva entro `ms`. `p` non deve rifiutare. */
export function entro<T>(p: Promise<T>, ms: number, altrimenti: T): Promise<T> {
  return new Promise((ok) => {
    const t = setTimeout(() => ok(altrimenti), ms);
    void p.then((v) => { clearTimeout(t); ok(v); });
  });
}
