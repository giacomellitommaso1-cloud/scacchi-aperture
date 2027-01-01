// La confutazione di un mio errore (SPEC 3.10, V1-076): i fatti e la spiegazione. Un solo codice per l'allenamento (dati
// precalcolati o motore nel browser), per la pipeline (copertura) e per `validate`, che rigenera e riverifica ogni spiegazione.
// Regola n.1: qui non c'è testo; i fatti vengono dalle analisi e da chess.js, le frasi da `templates.ts`, che li ricontrolla.
import { applicaUci, attacchiDifese, materiale, positionKey, uciToSan } from '../chess';
import type { Color, Evaluation, Level, PositionRecord } from '../model';
import { ERROR_MIN_ADVANTAGE_CP, LIVE_ENGINE, MATERIAL_VALUES, MIN_EVAL_DEPTH, MIN_TOLERANCE_CP, TACTIC_GAIN } from '../params';
import { findLine, lineScore, otherColor, povScore, sideToMove, usableEval } from '../repertoire/score';
import { difesaDi } from './difesa';
import { fraseConfutazione } from './frase';
import { effettiDellaMossa } from './effetti';
import { casaRicatturabile, distaccoDi, wordScaleOf } from './facts';
import type { ExplainData } from './facts';
import type { Lexicon } from './lexicon';
import { punizioneDi } from './punizione';
import { materialePerso } from './quiete';
import { generaSpiegazione } from './templates';
import type { FattiSpiegazione, RisultatoSpiegazione } from './templates';

export interface IngressoConfutazione {
  /** P: la posizione (chiave) in cui ho sbagliato. */
  p: string;
  /** La mia mossa sbagliata (UCI). */
  uci: string;
  level: Level;
  /** La mossa del repertorio in P, se si conosce. */
  giusta?: string;
  /** Il record salvato di P (analisi e statistiche), se c'è. */
  recordP?: PositionRecord;
  /** L'analisi della posizione dopo la mia mossa. */
  valutazioneQ: Evaluation;
  /** Vero se `valutazioneQ` è calcolata ora nel browser: niente confronti tra analisi diverse. */
  dalVivo?: boolean;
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

/**
 * Una sola fonte per numero, giudizio e testo: se l'analisi salvata di P ha già la linea della mia mossa `uci`, è quella che
 * vale come analisi della posizione dopo (la linea senza la mia mossa, stesso punteggio e profondità). Due analisi diverse
 * possono giudicare la mossa in due modi. `undefined`: P non la contiene, o la linea finisce con la mia mossa.
 */
export function analisiDaP(p: string, uci: string, evalP: Evaluation | undefined): Evaluation | undefined {
  if (!usableEval(evalP, MIN_EVAL_DEPTH)) return undefined;
  const l = findLine(evalP, uci);
  if (!l || l.moves.length < 2 || lineScore(l) === undefined) return undefined;
  const { moves, ...punti } = l;
  if (typeof punti.mate === 'number' && (punti.mate > 0 ? 'w' : 'b') === sideToMove(p)) {
    // Il matto è mio: dopo la mia mossa ne manca una in meno.
    punti.mate -= Math.sign(punti.mate);
    if (punti.mate === 0) return undefined;
  }
  return {
    src: evalP.src, depth: evalP.depth, ...(evalP.nodes !== undefined ? { nodes: evalP.nodes } : {}), ...(evalP.knodes !== undefined ? { knodes: evalP.knodes } : {}),
    multipv: 1, pvs: [{ ...punti, moves: moves.slice(1) }],
  };
}

export function fattiConfutazione(x: IngressoConfutazione): { fatti: FattiSpiegazione; data: ExplainData; src: string[] } {
  const { p, uci } = x;
  const daP = analisiDaP(p, uci, x.recordP?.eval);
  const valutazioneQ = daP ?? x.valutazioneQ;
  const dalVivo = !daP && x.dalVivo === true;
  const q = positionKey(applicaUci(`${p} 0 1`, uci));
  const fenQ = `${q} 0 1`;
  const mio = sideToMove(p);
  const lui = otherColor(mio);
  const recordQ: PositionRecord = { key: q, eval: valutazioneQ };
  const data: ExplainData = {
    position: (k) => (k === q ? recordQ : k === p ? x.recordP : undefined),
    ...(dalVivo ? { dalVivo: true, confutazione: true } : {}),
  };
  const src = new Set([valutazioneQ.src]);
  const pv = valutazioneQ.pvs[0]!;
  const bianco = lineScore(pv)!;
  const fatti: FattiSpiegazione = {};

  const lato: Color = povScore(bianco, 'w') >= 0 ? 'w' : 'b';
  const scala = wordScaleOf(povScore(bianco, lato));
  if (scala) fatti.valutazione = { type: 'valutazione', pos: q, side: lato, scale: scala };
  // Dal vivo un matto lungo non si conta a mosse (SPEC_ANALISI 4): resta la valutazione «vantaggio decisivo».
  // Con i dati salvati nulla cambia: quei testi sono già pubblicati.
  if (typeof pv.mate === 'number' && pv.mate !== 0 && (pv.mate > 0 ? 'w' : 'b') === lui && !(dalVivo && Math.abs(pv.mate) > TACTIC_GAIN.mateMoves)) {
    fatti.matto = { type: 'matto', base: q, side: lui, inN: Math.abs(pv.mate) };
  }
  // Il materiale «si perde» solo se resta perso alla fine tranquilla della linea intera, e non lo era già prima.
  const lineaMigliore = usableEval(x.recordP?.eval, MIN_EVAL_DEPTH) ? x.recordP.eval.pvs[0]?.moves : undefined;
  const perso = materialePerso(p, uci, pv.moves, lineaMigliore);
  if (perso) fatti.perso = perso;
  const linea = prefissoTranquillo(fenQ, pv.moves, LIVE_ENGINE.liveMaxPlies);
  if (linea.length > 0) {
    const netto = (f: string): number => {
      const m = materiale(f);
      return lui === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
    };
    const punti = netto(linea.reduce((f, m) => applicaUci(f, m), fenQ)) - netto(fenQ);
    // Se la mia mossa ha già preso qualcosa (o promosso), contare solo da qui direbbe «vince un pezzo» di una semplice
    // ripresa: di quel caso parla la punizione, che dice anche che cosa è stato preso prima.
    // Stessa soglia di `materialeDellaLinea`: un guadagno che il motore considera compensato non si presenta come «vinto».
    if (punti > 0 && povScore(bianco, lui) >= ERROR_MIN_ADVANTAGE_CP && netto(fenQ) === netto(`${p} 0 1`) && perso !== undefined && perso.netto >= punti) fatti.materiale = { type: 'materiale', base: q, line: linea, side: lui, points: punti };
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

  // Che cosa concede: la risposta migliore, con ciò che fa, ed eventualmente la punizione.
  const risposta = pv.moves[0]!;
  fatti.migliore = { type: 'migliore', pos: q, uci: risposta };
  const effettiRisposta = effettiDellaMossa(q, risposta);
  if (effettiRisposta.length > 0) fatti.effettiRisposta = effettiRisposta;
  const effetti = effettiDellaMossa(p, uci);
  if (effetti.length > 0) fatti.effetti = effetti;
  const punizione = punizioneDi(q, valutazioneQ, effettiRisposta, effetti.find((f) => f.kind === 'cattura'), perso);
  if (punizione) fatti.punizione = punizione;

  // Quanto perde e che cosa fa invece la mossa giusta: servono l'analisi salvata di P.
  const e = x.recordP?.eval;
  const salvata = usableEval(e, MIN_EVAL_DEPTH) && lineScore(e.pvs[0]) !== undefined ? e : undefined;
  const prima = salvata?.pvs[0]?.moves[0];
  if (salvata && prima !== undefined && prima !== uci) {
    src.add(salvata.src);
    // Si confronta con la linea che si mostra: quella di P (`daP`), oppure la sola analisi della posizione dopo. Se P giudica
    // la mossa ma la sua linea non si può mostrare, o dal vivo senza la mossa in P (SPEC 3.10.3), non si dà nessun numero.
    if (daP || (!dalVivo && !salvata.pvs.some((l) => l.moves[0] === uci))) {
      const punti = lineScore(pv);
      if (punti !== undefined) {
        const perdita = Math.floor(povScore(lineScore(salvata.pvs[0])!, mio) - povScore(punti, mio));
        if (perdita >= MIN_TOLERANCE_CP) fatti.perdita = { type: 'perdita', pos: p, uci, minCp: perdita };
      }
      const distacco = distaccoDi(data, p, salvata, uci);
      if (distacco) fatti.confronto = { type: 'confronto', pos: p, a: prima, b: uci, distacco, secondo: salvata.pvs[1]?.moves[0] === uci };
    }
    fatti.miglioreQui = { type: 'migliore', pos: p, uci: prima };
  }
  if (x.giusta !== undefined && x.giusta !== uci) fatti.mossaRepertorio = x.giusta;
  const giusta = fatti.mossaRepertorio ?? (prima !== uci ? prima : undefined);
  if (giusta !== undefined) {
    const cose = effettiDellaMossa(p, giusta);
    if (cose.length > 0) fatti.effettiGiusta = cose;
  }
  const s = x.recordP?.stats?.[x.level];
  const m = s?.moves.find((y) => y.uci === uci);
  if (!dalVivo && s && m && s.games > 0) {
    fatti.frequenza = { type: 'frequenza', pos: p, level: x.level, uci, percent: (m.games / s.games) * 100 };
    src.add(s.src);
  }
  return { fatti, data, src: [...src].sort() };
}

/** La spiegazione, solo se i fatti la sostengono. */
export function spiegaConfutazione(x: IngressoConfutazione, lexicon: Lexicon): RisultatoSpiegazione {
  const { fatti, data, src } = fattiConfutazione(x);
  const r = generaSpiegazione('confutazione', fatti, { pos: x.p, move: x.uci, data, lexicon, src, modo: data.dalVivo === true ? 'dal-vivo' : 'salvata' });
  if (r.ok) {
    const frase = fraseConfutazione(x, fatti);
    if (frase !== undefined) r.spiegazione.frase = frase;
  }
  return r;
}
