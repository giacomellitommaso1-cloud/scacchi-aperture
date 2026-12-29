// V14 (coerenza di perdita e linea) e V14b (completezza) con i file veri e un dato rotto apposta (V2-020 a.2).
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import type { Evaluation, RefutationSet } from '../../../src/core/model';
import { findLine, lineScore, povScore, sideToMove, usableEval } from '../../../src/core/repertoire';
import { MIN_EVAL_DEPTH, MIN_TOLERANCE_CP } from '../../../src/core/params';
import { RADICE } from '../token';
import { caricaContesto } from './contesto';
import { indiceDi } from './indice';
import type { Contesto } from './tipi';
import { v14Confutazioni } from './v14-confutazioni';
import { v14Completezza } from './v14-completezza';

const ctx = caricaContesto({ radice: RADICE });
const idx = indiceDi(ctx);
const CONF = ctx.file.filter((f) => /^public\/data\/conf\//.test(f)).sort();
const dopo = (p: string, w: string): string => positionKey(applicaUci(`${p} 0 1`, w));
const TIMEOUT = 300_000;

/** Perdita dichiarata (linea di P per la mossa, altrimenti quella di dopo la mossa) e della linea mostrata, dal punto di vista di chi muove. */
function perdite(key: string, w: string, mostrata: Evaluation): { dichiarata: number; mostrata: number } | undefined {
  const eP = idx.posizioni.get(key)?.eval;
  if (!usableEval(eP, MIN_EVAL_DEPTH)) return undefined;
  const mover = sideToMove(key);
  const prima = povScore(lineScore(eP.pvs[0])!, mover);
  const dich = findLine(eP, w) ?? mostrata.pvs[0]!;
  return { dichiarata: prima - povScore(lineScore(dich)!, mover), mostrata: prima - povScore(lineScore(mostrata.pvs[0])!, mover) };
}

/** Il primo insieme di conf/ con una voce che ha la linea di P per la mossa e la perdita dichiarata sopra la tolleranza. */
function voceConLineaDiP(): { rel: string; i: number; w: string } | undefined {
  for (const rel of CONF) {
    const l = ctx.leggiJson(rel);
    if (!l.ok) continue;
    const sets = (l.valore as { sets: RefutationSet[] }).sets;
    for (let i = 0; i < sets.length; i++) {
      const s = sets[i]!;
      for (const [w, e] of Object.entries(s.byMove)) {
        if (!findLine(idx.posizioni.get(s.key)?.eval as Evaluation, w)) continue;
        const p = perdite(s.key, w, e);
        if (p && p.dichiarata > MIN_TOLERANCE_CP) return { rel, i, w };
      }
    }
  }
  return undefined;
}

/** Il contesto reale in cui un file di conf/ ha un solo insieme, modificato da `modifica` (come fa V14 con i file pubblicati). */
function conUnInsieme(rel: string, i: number, modifica: (s: RefutationSet) => void): Contesto {
  const l = ctx.leggiJson(rel);
  if (!l.ok) throw new Error(l.motivo);
  const copia = structuredClone(l.valore) as { sets: RefutationSet[] };
  copia.sets = [copia.sets[i]!];
  modifica(copia.sets[0]!);
  return { ...ctx, file: ctx.file.filter((f) => !RE_CONF_TEST.test(f) || f === rel), leggiJson: (r) => (r === rel ? { ok: true, valore: copia } : ctx.leggiJson(r)) };
}
const RE_CONF_TEST = /^public\/data\/conf\//;

describe('V14: coerenza tra perdita dichiarata e linea mostrata', () => {
  it('una voce con la linea di P e la linea mostrata che non perde più nulla: scarto (oggi passava)', async () => {
    const v = voceConLineaDiP();
    expect(v).toBeDefined();
    const lettura = ctx.leggiJson(v!.rel);
    if (!lettura.ok) throw new Error(lettura.motivo);
    const chiave = (lettura.valore as { sets: RefutationSet[] }).sets[v!.i]!.key;
    const eP = idx.posizioni.get(chiave)!.eval!;
    const c = conUnInsieme(v!.rel, v!.i, (s) => {
      // La linea mostrata di w prende il punteggio della posizione P: perdita zero, ma la perdita dichiarata resta quella di P.
      s.byMove[v!.w]!.pvs[0] = { ...s.byMove[v!.w]!.pvs[0]!, cp: eP.pvs[0]!.cp, moves: s.byMove[v!.w]!.pvs[0]!.moves };
      delete (s.byMove[v!.w]!.pvs[0] as { mate?: number }).mate;
    });
    const r = await v14Confutazioni.esegui(c);
    expect(r.scarti.some((x) => x.id.endsWith(v!.w) && /non concordano/.test(x.motivo))).toBe(true);
  }, TIMEOUT);
});

describe('V14b: completezza', () => {
  it('i file veri non hanno mancanze', () => {
    expect(v14Completezza.esegui(ctx).scarti).toEqual([]);
  }, TIMEOUT);

  it('conf/ con insiemi vuoti e alberi pubblicati: scarto (oggi passava)', () => {
    const vuoto: Contesto = { ...ctx, leggiJson: (r) => (RE_CONF_TEST.test(r) ? { ok: true, valore: { formatVersion: 1, bucket: r.slice(-14, -8), sets: [] } } : ctx.leggiJson(r)) };
    expect(v14Completezza.esegui(vuoto).scarti.map((s) => s.motivo).join(' ')).toMatch(/senza nessuna confutazione/);
    expect(v14Confutazioni.esegui(vuoto).scarti).toEqual([]);
  }, TIMEOUT);

  it('una mossa attesa tolta da conf/: scarto con la posizione e la mossa (oggi passava)', () => {
    // Una voce di conf/ che i dati pubblicati fanno attendere: analisi di P e di dopo la mossa pubblicate, perdita sopra la tolleranza.
    let scelta: { rel: string; i: number; w: string; key: string } | undefined;
    for (const rel of CONF) {
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue;
      const sets = (l.valore as { sets: RefutationSet[] }).sets;
      for (const s of sets) {
        for (const w of Object.keys(s.byMove)) {
          const eQ = idx.posizioni.get(dopo(s.key, w))?.eval;
          const p = usableEval(eQ, MIN_EVAL_DEPTH) ? perdite(s.key, w, eQ) : undefined;
          if (p && p.mostrata > MIN_TOLERANCE_CP && !scelta) scelta = { rel, i: sets.indexOf(s), w, key: s.key };
        }
      }
      if (scelta) break;
    }
    expect(scelta).toBeDefined();
    const l = ctx.leggiJson(scelta!.rel);
    if (!l.ok) throw new Error(l.motivo);
    const copia = structuredClone(l.valore) as { sets: RefutationSet[] };
    delete copia.sets[scelta!.i]!.byMove[scelta!.w];
    const c: Contesto = { ...ctx, leggiJson: (r) => (r === scelta!.rel ? { ok: true, valore: copia } : ctx.leggiJson(r)) };
    const r = v14Completezza.esegui(c);
    expect(r.scarti.some((s) => s.id === `${scelta!.key} ${scelta!.w}` && /assente da conf/.test(s.motivo))).toBe(true);
  }, TIMEOUT);
});
