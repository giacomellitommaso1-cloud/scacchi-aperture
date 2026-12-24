// V3 per gli alberi dei repertori (SPEC 3.6.5): ogni chiave di nodo è normalizzata; ogni mossa (`firstMove`, `via`, `my`,
// `opp`, `excluded`) è legale nella posizione da cui parte; ogni `via` porta alla chiave del nodo ed è sul lato giusto:
// la mia mossa (`my`) la gioca il colore dell'albero, quelle dell'avversario (`opp`, `excluded`) l'altro.
// Il `ply` cresce di 1 lungo ogni linea. La radice di un albero è sempre la posizione iniziale (V1-066: `buildTree`).
// La `key` dell'albero NON è una posizione: è il nome di una famiglia o variante d'apertura, e la controlla V4 (aperture).
// Le confutazioni stanno in `conf/` e si controllano in v3-posizioni.ts. Motivi di scelta in docs/DECISIONS.md (V1-007, V1-068).
import { positionKey } from '../../../src/core/chess';
import { POSIZIONE_INIZIALE, chiaveValida, fenDaChiave, fenDopo, motivoChiave, sequenza } from './legalita';
import { accorcia } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Lato che muove nella chiave (`w` o `b`), o `undefined` se la chiave non è valida. */
function lato(key: string): 'w' | 'b' | undefined {
  const l = key.split(' ')[1];
  return l === 'w' || l === 'b' ? l : undefined;
}

/** Una mossa del nodo: legale dalla chiave, e giocata dal lato atteso. */
function motivoMossa(key: string, uci: unknown, etichetta: string, latoAtteso: 'w' | 'b' | 'nessuno'): string[] {
  const r = sequenza(fenDaChiave(key), [uci]);
  if (!r.ok) return [`${etichetta} "${accorcia(uci, 10)}": ${r.motivo}`];
  if (latoAtteso !== 'nessuno' && lato(key) !== latoAtteso) {
    return [`${etichetta} "${accorcia(uci, 10)}" non è una mossa del lato giusto nella posizione`];
  }
  return [];
}

/** Controlla un albero: `key` e `firstMove` del radice, poi ogni nodo. Restituisce i motivi (vuoto = legale). */
export function controllaAlbero(v: Obj): string[] {
  const out: string[] = [];
  const colore = v['color'] === 'w' || v['color'] === 'b' ? v['color'] : undefined;
  // Radice: sempre la posizione iniziale (`buildTree` parte da lì anche quando l'albero ha una chiave d'apertura).
  const radice = positionKey(`${POSIZIONE_INIZIALE} 0 1`);
  if (v['firstMove'] !== undefined) {
    // Non dice di chi è la mossa: è solo la navigazione dell'albero (1.e4 / 1.d4), quindi solo legalità.
    out.push(...motivoMossa(radice, v['firstMove'], 'primo passo', 'nessuno'));
  }

  const nodi = lista(v['nodes']);
  nodi.forEach((n, i) => {
    if (!isObj(n)) return;
    const m0 = motivoChiave(n['key']);
    if (m0 !== undefined) {
      out.push(`nodo ${i}: ${m0}`);
      return;
    }
    const key = n['key'] as string;

    // Linea: il padre precede il nodo, il `ply` cresce di 1, la mossa `via` è legale nel padre e porta a questa chiave.
    if (typeof n['parent'] === 'number') {
      const padre = nodi[n['parent']];
      if (isObj(padre) && typeof padre['key'] === 'string' && chiaveValida(padre['key'])) {
        const kPadre = padre['key'];
        if (typeof padre['ply'] === 'number' && typeof n['ply'] === 'number' && n['ply'] !== padre['ply'] + 1) {
          out.push(`nodo ${i}: il ply ${n['ply']} non segue quello del padre (${padre['ply']})`);
        }
        if (typeof n['via'] === 'string') {
          const dopo = fenDopo(kPadre, n['via']);
          if (dopo === undefined) out.push(`nodo ${i}: la mossa "${accorcia(n['via'], 10)}" non è legale nella posizione del padre`);
          else if (positionKey(dopo) !== key) out.push(`nodo ${i}: la mossa "${accorcia(n['via'], 10)}" dal padre non porta alla chiave del nodo`);
        }
      }
    }

    // Mie mosse (colore dell'albero) e mosse dell'avversario: legali, e dal lato giusto.
    if (isObj(n['my'])) {
      out.push(...motivoMossa(key, n['my']['uci'], 'mia mossa', colore ?? 'nessuno'));
    }
    const altro = colore === undefined ? 'nessuno' : colore === 'w' ? 'b' : 'w';
    for (const o of lista(n['opp'])) if (isObj(o)) out.push(...motivoMossa(key, o['uci'], 'mossa dell\'avversario', altro));
    for (const x of lista(n['excluded'])) if (isObj(x)) out.push(...motivoMossa(key, x['uci'], 'mossa esclusa', altro));
  });
  return out;
}
