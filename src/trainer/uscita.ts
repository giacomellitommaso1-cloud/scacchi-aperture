// «Uscita dal repertorio» (SPEC_ANALISI 5.1): dove una partita importata ha lasciato le linee dell'utente. Funzione pura:
// non legge né scrive nulla (una partita non è un ripasso). Il confronto è per posizione, quindi una trasposizione
// rientra da sola: vale l'ULTIMA posizione della partita presente negli alberi.
import { applicaUci, arroccoUciStandard, positionKey } from '../core/chess';
import type { Color, ImportedGame } from '../core/model/types';
import { INITIAL_FEN } from '../core/repertoire';
import type { AlberoLinee } from '../core/srs/linee';
import { idScheda } from './indice';

/** Un repertorio scelto: l'albero che si studia (mosse cambiate già applicate) e le mosse cambiate dall'utente. */
export interface RepertorioPartita {
  albero: AlberoLinee;
  /** `RepertoireRecord.choices`: valgono anche quando l'albero non si è potuto ricalcolare. */
  scelte?: readonly { key: string; uci: string }[];
}

export type UscitaRepertorio = {
  /** Indice (da 0) della mossa che è uscita = numero di semimosse giocate dentro il repertorio. */
  ply: number;
  /** Numero della mossa come si scrive («alla mossa 3»). */
  mossa: number;
  /** L'ultima posizione della partita presente nel repertorio. */
  key: string;
  fen: string;
  alberoId: string;
  /** La partita era uscita dalle linee ed è rientrata per trasposizione. */
  trasposizione: boolean;
} & (
  /** `attesa` = la mia mossa del repertorio; la scheda (se esiste) è `cardId`. `dopo` = posizione dopo la mossa giocata. */
  | { tipo: 'mia'; giocata: string; attesa: string; cardId: string; dopo: { key: string; fen: string } }
  | { tipo: 'avversario'; giocata: string; dopo: { key: string; fen: string } }
  /** «Hai seguito la tua linea fino alla fine.» */
  | { tipo: 'linea-finita' }
  /** La partita è finita mentre si era ancora nel repertorio, con la linea non finita. */
  | { tipo: 'partita-finita' }
);

interface Nodo {
  alberoId: string;
  /** La mia mossa (quella cambiata, se c'è), quando tocca a me. */
  mie: string[];
  /** L'albero di `mie[0]`, la mossa attesa. */
  mieDa?: string;
  /** Dalla posizione il repertorio va avanti. */
  continua: boolean;
}

/**
 * `null` = il riquadro non compare: nessun repertorio di quel colore, partita senza mosse, posizione iniziale diversa
 * (`startFen`) o mosse non legali.
 */
export function uscitaDalRepertorio(
  partita: Pick<ImportedGame, 'moves' | 'myColor'> & { startFen?: string },
  repertorio: readonly RepertorioPartita[],
): UscitaRepertorio | null {
  const miei = repertorio.filter((r) => r.albero.color === partita.myColor && r.albero.nodes.length > 0);
  const { moves } = partita;
  if (!miei.length || !moves.length) return null;
  if (partita.startFen !== undefined && positionKey(partita.startFen) !== positionKey(INITIAL_FEN)) return null;

  const fens = [INITIAL_FEN];
  const giocate: string[] = [];
  try {
    for (const m of moves) {
      const fen = fens[fens.length - 1]!;
      const uci = arroccoUciStandard(fen, m);
      fens.push(applicaUci(fen, uci));
      giocate.push(uci);
    }
  } catch {
    return null;
  }
  const chiavi = fens.map((f) => positionKey(f));

  // Per chiave, su tutti gli alberi: nell'ordine degli alberi (come `indicizza`, la prima mossa è quella della scheda).
  const posizioni = new Map<string, Nodo>();
  const cercate = new Set(chiavi);
  for (const { albero, scelte } of miei) {
    const conFigli = new Set(albero.nodes.map((n) => n.parent));
    const mie = albero.nodes.map((n) => (n.my ? (scelte?.find((s) => s.key === n.key)?.uci ?? n.my.uci) : undefined));
    // Il seguito di una mossa che l'utente ha sostituito non è più suo (i padri precedono i figli).
    const fuori = new Set<number>();
    albero.nodes.forEach((n, i) => {
      const padre = n.parent;
      if (padre !== undefined && (fuori.has(padre) || (mie[padre] !== undefined && mie[padre] !== n.via))) {
        fuori.add(i);
        return;
      }
      if (!cercate.has(n.key)) return;
      const mia = mie[i];
      let p = posizioni.get(n.key);
      if (!p) posizioni.set(n.key, (p = { alberoId: albero.id, mie: [], continua: false }));
      if (mia !== undefined && !p.mie.includes(mia)) {
        p.mie.push(mia);
        p.mieDa ??= albero.id;
      }
      if (mia !== undefined || conFigli.has(i)) p.continua = true;
    });
  }

  let ply = chiavi.length - 1;
  while (ply >= 0 && !posizioni.has(chiavi[ply]!)) ply--;
  if (ply < 0) return null; // un albero senza la posizione iniziale: non succede con i dati veri
  const nodo = posizioni.get(chiavi[ply]!)!;
  const base = {
    ply,
    mossa: Math.floor(ply / 2) + 1,
    key: chiavi[ply]!,
    fen: fens[ply]!,
    alberoId: nodo.alberoId,
    trasposizione: chiavi.slice(0, ply).some((k) => !posizioni.has(k)),
  };
  if (!nodo.continua) return { ...base, tipo: 'linea-finita' };
  const giocata = giocate[ply];
  if (giocata === undefined) return { ...base, tipo: 'partita-finita' };
  const dopo = { key: chiavi[ply + 1]!, fen: fens[ply + 1]! };
  const colore: Color = ply % 2 === 0 ? 'w' : 'b';
  if (colore !== partita.myColor) return { ...base, tipo: 'avversario', giocata, dopo };
  // Ho giocato la mia mossa ma dopo non c'è nulla (mossa cambiata senza seguito): la linea finisce qui.
  if (nodo.mie.includes(giocata)) return { ...base, tipo: 'linea-finita' };
  const attesa = nodo.mie[0];
  if (attesa === undefined) return { ...base, tipo: 'linea-finita' };
  return { ...base, alberoId: nodo.mieDa!, tipo: 'mia', giocata, attesa, cardId: idScheda(partita.myColor, base.key), dopo };
}
