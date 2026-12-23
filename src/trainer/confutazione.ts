// Confutazione di un mio errore (SPEC 3.10): prima quella precalcolata (`conf/`), altrimenti il motore nel browser.
// Regola n.1: nessun testo proprio; la spiegazione viene da `core/explain` ed esiste solo se i fatti sono verificati.
import { applicaUci, attacchiDifese, materiale, positionKey, uciToSan } from '../core/chess';
import { ANALISI_NON_DISPONIBILE, casaRicatturabile, difesaDi, generaSpiegazione, wordScaleOf } from '../core/explain';
import type { ExplainData, FattiSpiegazione, Lexicon } from '../core/explain';
import type { Color, Evaluation, Explanation, Level, PositionRecord } from '../core/model/types';
import { LIVE_ENGINE, MAX_PV_PLIES, MATERIAL_VALUES, MIN_EVAL_DEPTH, MIN_TOLERANCE_CP } from '../core/params';
import { findLine, lineScore, otherColor, povScore, sideToMove, usableEval } from '../core/repertoire';
import type { Dati } from '../data';
import type { Motore } from '../engine';

export const SPIEGAZIONE_NON_DISPONIBILE = 'Spiegazione non disponibile';

export type Confutazione =
  | { stato: 'in-arrivo' }
  | {
    stato: 'pronta';
    /** Mosse UCI dalla posizione dopo la mia mossa sbagliata (la prima è la risposta dell'avversario). */
    linea: string[];
    fenDopo: string;
    /** `null` = mostrare solo la linea con `SPIEGAZIONE_NON_DISPONIBILE`. */
    spiegazione: Explanation | null;
  }
  | { stato: 'non-disponibile'; testo: typeof ANALISI_NON_DISPONIBILE };

export interface RichiestaConfutazione {
  /** FEN della posizione in cui ho sbagliato. */
  fen: string;
  /** La mia mossa sbagliata (UCI standard, legale). */
  uci: string;
  level: Level;
  dati: Pick<Dati, 'posizione' | 'confutazioni'>;
  motore: Pick<Motore, 'analizza'> | null;
  lessico: Lexicon;
  /** Vero se nel frattempo l'utente è andato avanti: il motore non si avvia. */
  superata?: () => boolean;
}

/** La più lunga apertura della linea che non si ferma prima di una cattura o promozione (stessa regola del verificatore). */
function prefissoTranquillo(fen: string, pv: readonly string[], massimo: number): string[] {
  const fens = [fen];
  for (const m of pv.slice(0, massimo)) fens.push(applicaUci(fens[fens.length - 1]!, m));
  for (let k = fens.length - 1; k > 0; k--) {
    if (k === pv.length) {
      if (casaRicatturabile(fen, pv.slice(0, k)) === undefined) return pv.slice(0, k);
    } else if (!/[x=]/.test(uciToSan(fens[k]!, pv[k]!))) return pv.slice(0, k);
  }
  return [];
}

/** Fatti ricalcolabili dalla posizione dopo l'errore e dalla sua analisi. */
function fattiDopo(fenQ: string, valutazione: Evaluation, mio: Color): FattiSpiegazione {
  const q = positionKey(fenQ);
  const lui = otherColor(mio);
  const pv = valutazione.pvs[0]!;
  const bianco = lineScore(pv)!;
  const fatti: FattiSpiegazione = {};
  const lato: Color = povScore(bianco, 'w') >= 0 ? 'w' : 'b';
  const scala = wordScaleOf(povScore(bianco, lato));
  if (scala) fatti.valutazione = { type: 'valutazione', pos: q, side: lato, scale: scala };
  if (typeof pv.mate === 'number' && pv.mate !== 0 && (pv.mate > 0 ? 'w' : 'b') === lui) {
    fatti.matto = { type: 'matto', base: q, side: lui, inN: Math.abs(pv.mate) };
  }
  const linea = prefissoTranquillo(fenQ, pv.moves, LIVE_ENGINE.liveMaxPlies);
  if (linea.length > 0) {
    const netto = (f: string): number => {
      const m = materiale(f);
      return lui === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
    };
    const punti = netto(linea.reduce((f, m) => applicaUci(f, m), fenQ)) - netto(fenQ);
    if (punti > 0) fatti.materiale = { type: 'materiale', base: q, line: linea, side: lui, points: punti };
  }
  // Un mio pezzo senza difesa che la linea del motore prende subito.
  const presa = pv.moves[0]?.slice(2, 4);
  const appeso = attacchiDifese(fenQ).find((a) => a.casa === presa && a.lato === (mio === 'w' ? 'bianco' : 'nero')
    && a.pezzo !== 'k' && a.indifeso === true && a.determinabile && a.attaccanti.includes(pv.moves[0]!.slice(0, 2)));
  const difesa = appeso ? difesaDi(fenQ, appeso.casa) : undefined;
  const ripresa = difesa?.senzaRicattura.find((y) => y.da === pv.moves[0]?.slice(0, 2));
  if (appeso && difesa && ripresa && MATERIAL_VALUES[appeso.pezzo as keyof typeof MATERIAL_VALUES] > 0) {
    fatti.statici = [
      difesa.difensori.length === 0
        ? { type: 'statico', pos: q, kind: 'indifeso', params: { casa: appeso.casa } }
        : { type: 'statico', pos: q, kind: 'non-ripreso', params: { casa: appeso.casa, da: pv.moves[0]!.slice(0, 2), motivo: ripresa.motivo } },
      { type: 'statico', pos: q, kind: 'attacca', params: { da: pv.moves[0]!.slice(0, 2), a: appeso.casa } },
    ];
  }
  return fatti;
}

async function prova<T>(f: () => Promise<T>): Promise<T | null> {
  try {
    return await f();
  } catch {
    return null; // dati non scaricati o illeggibili: si prova con il motore
  }
}

/** Non lancia mai: ciò che non si può calcolare è "non disponibile". */
export async function calcolaConfutazione(r: RichiestaConfutazione): Promise<Confutazione> {
  const niente: Confutazione = { stato: 'non-disponibile', testo: ANALISI_NON_DISPONIBILE };
  try {
    const p = positionKey(r.fen);
    const fenDopo = applicaUci(r.fen, r.uci);
    const q = positionKey(fenDopo);
    const mio = sideToMove(p);
    const [insieme, record] = await Promise.all([prova(() => r.dati.confutazioni(p)), prova(() => r.dati.posizione(p))]);

    let valutazione: Evaluation | undefined = insieme?.byMove[r.uci];
    const precalcolata = usableEval(valutazione, MIN_EVAL_DEPTH) && valutazione.pvs[0]!.moves.length > 0;
    if (!precalcolata) {
      if (!r.motore || r.superata?.()) return niente;
      const esito = await r.motore.analizza(fenDopo);
      // Sotto la profondità minima del motore nel browser non si mostra nulla (SPEC 3.10.2).
      if (esito.tipo !== 'ok' || !usableEval(esito.evaluation, LIVE_ENGINE.minDepth)) return niente;
      valutazione = esito.evaluation;
    }
    if (!valutazione || lineScore(valutazione.pvs[0]) === undefined || valutazione.pvs[0]!.moves.length === 0) return niente;
    const linea = valutazione.pvs[0]!.moves.slice(0, precalcolata ? MAX_PV_PLIES : LIVE_ENGINE.liveMaxPlies);
    linea.reduce((f, m) => applicaUci(f, m), fenDopo); // una linea illegale non si mostra

    const fatti = fattiDopo(fenDopo, valutazione, mio);
    const src = [valutazione.src];
    const recordQ: PositionRecord = { key: q, eval: valutazione };
    let recordP: PositionRecord | undefined;
    // Solo con i dati precalcolati si confrontano le analisi (SPEC 3.10.3: dal vivo nessun confronto numerico).
    if (precalcolata) {
      fatti.migliore = { type: 'migliore', pos: q, uci: linea[0]! };
      if (record) {
        recordP = record;
        const e = record.eval;
        if (usableEval(e, MIN_EVAL_DEPTH)) {
          const dopo = findLine(e, r.uci) ?? valutazione.pvs[0]!;
          const perdita = Math.floor(povScore(lineScore(e.pvs[0])!, mio) - povScore(lineScore(dopo)!, mio));
          if (perdita >= MIN_TOLERANCE_CP) fatti.perdita = { type: 'perdita', pos: p, uci: r.uci, minCp: perdita };
          src.push(e.src);
        }
        const s = record.stats?.[r.level];
        const m = s?.moves.find((x) => x.uci === r.uci);
        if (s && m && s.games > 0) {
          fatti.frequenza = { type: 'frequenza', pos: p, level: r.level, uci: r.uci, percent: (m.games / s.games) * 100 };
          src.push(s.src);
        }
      }
    }
    const data: ExplainData = {
      position: (k) => (k === q ? recordQ : k === p ? recordP : undefined),
      ...(precalcolata ? {} : { dalVivo: true }),
    };
    const esito = generaSpiegazione('confutazione', fatti, {
      pos: p, move: r.uci, data, lexicon: r.lessico, src: [...new Set(src)], modo: precalcolata ? 'salvata' : 'dal-vivo',
    });
    return { stato: 'pronta', linea, fenDopo, spiegazione: esito.ok ? esito.spiegazione : null };
  } catch {
    return niente;
  }
}
