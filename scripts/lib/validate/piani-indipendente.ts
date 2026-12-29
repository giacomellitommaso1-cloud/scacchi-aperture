// V8, controllo indipendente della linea più giocata e delle mosse citate (V2-020 a.5). Non usa `calcolaFattiPiano`,
// `costruisciScheda` né `escludiIdDoppi`: la regola di SPEC_UNICA/SPEC 3.7 è riscritta qui con chess.js, e le mosse citate
// nel testo si controllano facendo le mosse dalla posizione della chiave.
//  - linea più giocata: dalla chiave, ogni volta la mossa più giocata (a parità, UCI in ordine alfabetico), finché ha almeno
//    il 25% delle partite della posizione e almeno 50 partite, per al massimo 12 semimosse;
//  - ogni mossa della linea e ogni mossa citata con `[[l:P:…]]` è legale nella posizione in cui si gioca.
// I numeri dei piani (arrocco, spinte, case dei pezzi, struttura) restano confrontati da V8 con il ricalcolo del codice
// di `data:piani`: qui non ci sono copie di quelle regole.
import { Chess } from 'chess.js';
import { positionKey } from '../../../src/core/chess';
import type { FileMastersPiani } from '../piani';
import { fenDaChiave } from './legalita';
import { jsonStabile } from '../segreti';

type Obj = Record<string, unknown>;

/** Soglie di SPEC 3.7 (copia qui: il validatore non importa i parametri del codice che calcola). */
const QUOTA_MINIMA = 0.25;
const PARTITE_MINIME = 50;
const SEMIMOSSE_MASSIME = 12;

/** Fa una mossa UCI (da, a, promozione) con chess.js: vero se è legale. */
function faiMossa(g: Chess, uci: string): boolean {
  try {
    const m = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), ...(uci.length === 5 ? { promotion: uci[4] as 'q' | 'r' | 'b' | 'n' } : {}) });
    return m !== null;
  } catch {
    return false;
  }
}

/** Linea più giocata dalla posizione della chiave, con la regola di SPEC 3.7. Sui soli conteggi dei Maestri. */
export function lineaPiuGiocata(chiave: string, posizioni: Record<string, [number, [string, number][]]>): string[] {
  const linea: string[] = [];
  let k = chiave;
  for (let i = 0; i < SEMIMOSSE_MASSIME; i++) {
    const rec = Object.prototype.hasOwnProperty.call(posizioni, k) ? posizioni[k] : undefined;
    if (!rec || rec[1].length === 0) break;
    const [partite, mosse] = rec;
    const migliore = [...mosse].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))[0]!;
    if (!(migliore[1] >= QUOTA_MINIMA * partite && migliore[1] >= PARTITE_MINIME)) break;
    const g = new Chess(fenDaChiave(k));
    if (!faiMossa(g, migliore[0])) break;
    linea.push(migliore[0]);
    k = positionKey(g.fen());
  }
  return linea;
}

/** Le mosse di `linee` (una per citazione) fatte dalla posizione `chiave`: motivi (vuoto = tutte legali). */
export function controllaMosseCitate(chiave: string, linee: readonly string[][]): string[] {
  const motivi: string[] = [];
  for (const mosse of linee) {
    const g = new Chess(fenDaChiave(chiave));
    for (const uci of mosse) {
      if (!faiMossa(g, uci)) { motivi.push(`mossa citata ${uci} non legale dalla posizione della chiave`); return motivi; }
    }
  }
  return motivi;
}

/** Controllo indipendente di una scheda (vuoto = ok): linea più giocata uguale al conteggio, mosse citate legali. */
export function controllaPianoIndipendente(pl: Obj, rif: FileMastersPiani): string[] {
  const chiave = pl['key'];
  if (typeof chiave !== 'string') return [];
  const pubblicata = Array.isArray(pl['mainLine']) ? (pl['mainLine'] as unknown[]).map(String) : [];
  const attesa = lineaPiuGiocata(chiave, rif.posizioni);
  const motivi: string[] = [];
  if (jsonStabile(pubblicata) !== jsonStabile(attesa)) {
    motivi.push(`linea più giocata ${pubblicata.join(' ') || '(vuota)'}, dai conteggi dei Maestri risulta ${attesa.join(' ') || '(vuota)'} (quota 25%, 50 partite, 12 semimosse)`);
  }
  const testo = typeof (pl['explanation'] as Obj | undefined)?.['base'] === 'string' ? `${String((pl['explanation'] as Obj)['base'])} ${String((pl['explanation'] as Obj)['deep'] ?? '')}` : '';
  const citate = [...testo.matchAll(/\[\[l:P:([^\]]+)\]\]/g)].map((m) => m[1]!.trim().split(/\s+/));
  motivi.push(...controllaMosseCitate(chiave, [...pubblicata.length > 0 ? [pubblicata] : [], ...citate]));
  return motivi;
}
