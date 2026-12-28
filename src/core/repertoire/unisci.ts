// L'albero unico di un'apertura (SPEC_UNICA 1.4): l'unione degli alberi delle fasce. Funzione pura.
// Nessun numero nuovo: ogni frequenza e ogni `reach` è quello di una fascia vera (Regola n.1), mai una media.
import { LEVELS_LIST } from '../params';
import type {
  AlberoUnito, ExcludedMoveUnita, Level, NodoUnito, OppMoveUnita, RepertoireTree, TreeNode,
} from '../model/types';

/** L'albero di una sola fascia (i file `rep/1…5`). */
export type AlberoFascia = RepertoireTree;

/** Identificativo senza la cifra della fascia: "w2-italian-game" -> "w-italian-game". */
export const idSenzaFascia = (id: string): string => id.replace(/^([wb])[1-5]-/, '$1-');

const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** Il nodo di un percorso nelle fasce che lo contengono, in ordine crescente di fascia. */
interface Voce { percorso: string[]; in: { fascia: Level; nodo: TreeNode; foglia: boolean }[] }

/** Unione delle mosse: ognuna dalla fascia più bassa che la elenca, scritta in `da`. */
function unisciMosse<M extends { uci: string }>(elenchi: readonly { fascia: Level; mosse: readonly M[] }[]): (M & { da: Level })[] {
  const out = new Map<string, M & { da: Level }>();
  for (const { fascia, mosse } of elenchi) {
    for (const m of mosse) if (!out.has(m.uci)) out.set(m.uci, { ...m, da: fascia });
  }
  return [...out.values()];
}

/**
 * Alberi della stessa apertura, colore e prima mossa, uno per fascia. Lancia un errore se non lo sono, se due fasce sono
 * uguali o se due alberi danno una mia mossa diversa nella stessa posizione (anche per trasposizione): non si sceglie in silenzio.
 */
export function unisciAlberi(alberi: readonly AlberoFascia[]): AlberoUnito {
  if (alberi.length === 0) throw new Error('unisciAlberi: nessun albero');
  const ordinati = [...alberi].sort((a, b) => a.level - b.level);
  const primo = ordinati[0]!;
  const id = idSenzaFascia(primo.id);
  const bands = ordinati.map((a) => a.level);
  if (new Set(bands).size !== bands.length) throw new Error(`unisciAlberi: fascia ripetuta in ${id}`);
  for (const a of ordinati) {
    if (idSenzaFascia(a.id) !== id || a.color !== primo.color || a.key !== primo.key || a.firstMove !== primo.firstMove) {
      throw new Error(`unisciAlberi: "${a.id}" e "${primo.id}" non sono la stessa apertura`);
    }
  }

  const voci = new Map<string, Voce>();
  /** Per posizione, la mia mossa e la fascia che l'ha detta per prima. */
  const mie = new Map<string, { uci: string; fascia: Level }>();
  for (const albero of ordinati) {
    const conFigli = new Set(albero.nodes.map((n) => n.parent));
    const percorsi: string[][] = [];
    albero.nodes.forEach((n, i) => {
      const percorso = n.parent === undefined ? [] : [...percorsi[n.parent]!, n.via!];
      percorsi.push(percorso);
      const k = percorso.join(' ');
      let v = voci.get(k);
      if (!v) voci.set(k, (v = { percorso, in: [] }));
      else if (v.in[0]!.nodo.key !== n.key) throw new Error(`unisciAlberi: ${id}, percorso "${k}" con due posizioni diverse`);
      v.in.push({ fascia: albero.level, nodo: n, foglia: !conFigli.has(i) });
      if (!n.my) return;
      const gia = mie.get(n.key);
      if (!gia) mie.set(n.key, { uci: n.my.uci, fascia: albero.level });
      else if (gia.uci !== n.my.uci) {
        throw new Error(`unisciAlberi: ${id}, conflitto sulla mia mossa in "${n.key}": ${gia.uci} (fascia ${gia.fascia}) e ${n.my.uci} (fascia ${albero.level})`);
      }
    });
  }

  // Semimossa, giro, `reach` decrescente, percorso: il padre precede sempre il figlio.
  const lista = [...voci].sort(([ka, a], [kb, b]) => a.percorso.length - b.percorso.length
    || a.in[0]!.fascia - b.in[0]!.fascia || b.in[0]!.nodo.reach - a.in[0]!.nodo.reach || cmp(ka, kb));
  const indice = new Map(lista.map(([k], i) => [k, i]));

  const nodes = lista.map(([, v]): NodoUnito => {
    const { fascia: giro, nodo } = v.in[0]!;
    const fine = v.in.filter((x) => x.foglia);
    const my = v.in.find((x) => x.nodo.my)?.nodo.my;
    const opp: OppMoveUnita[] = unisciMosse(v.in.map((x) => ({ fascia: x.fascia, mosse: x.nodo.opp ?? [] })));
    const incluse = new Set(opp.map((m) => m.uci));
    const excluded: ExcludedMoveUnita[] = unisciMosse(v.in.map((x) => ({
      fascia: x.fascia, mosse: (x.nodo.excluded ?? []).filter((m) => m.reason !== 'campione-piccolo' && !incluse.has(m.uci)),
    })));
    const leaf = [...fine].reverse().find((x) => x.nodo.leaf)?.nodo.leaf;
    return {
      key: nodo.key, ply: nodo.ply, reach: nodo.reach, giro, fasce: v.in.map((x) => x.fascia),
      ...(v.percorso.length ? { parent: indice.get(v.percorso.slice(0, -1).join(' '))!, via: nodo.via! } : {}),
      ...(nodo.main ? { main: true as const } : {}),
      ...(my ? { my } : {}),
      ...(opp.length ? { opp } : {}),
      ...(excluded.length ? { excluded } : {}),
      ...(fine.length ? { fine: fine.map((x) => x.fascia), reachFine: fine[0]!.nodo.reach } : {}),
      ...(leaf ? { leaf } : {}),
    };
  });

  const label = ordinati.find((a) => a.label !== undefined)?.label;
  return {
    id, color: primo.color, bands,
    ...(primo.key !== undefined ? { key: primo.key } : {}),
    ...(label !== undefined ? { label } : {}),
    ...(primo.firstMove !== undefined ? { firstMove: primo.firstMove } : {}),
    params: Object.fromEntries(ordinati.map((a) => [a.level, a.params])),
    nodes,
    // Solidità e popolarità della fascia più bassa; la popolarità sulla somma delle partite la scrive la pipeline (U5).
    metrics: {
      solidityCp: primo.metrics.solidityCp, popularity: primo.metrics.popularity,
      // Posizioni distinte (= schede): una trasposizione conta una volta sola.
      positions: LEVELS_LIST.map((g) => new Set(nodes.filter((n) => n.my && n.giro <= g).map((n) => n.key)).size),
    },
  };
}
