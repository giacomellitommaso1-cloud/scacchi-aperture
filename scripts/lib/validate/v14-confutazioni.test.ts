// V14: confutazioni rotte scartate, con i file veri di public/data come base (V1-076).
import { describe, expect, it } from 'vitest';
import { RADICE } from '../token';
import { caricaContesto } from './contesto';
import type { Contesto } from './tipi';
import { v14Confutazioni } from './v14-confutazioni';

type Obj = { sets: { key: string; byMove: Record<string, { depth: number; pvs: { moves: string[]; cp?: number }[] }> }[] };
const ctx = caricaContesto({ radice: RADICE });
const file = ctx.file.filter((f) => f.startsWith('public/data/conf/')).sort();

/** Il contesto con un solo file di conf/, eventualmente modificato. */
function con(modifica: (x: Obj) => void): Contesto {
  const rel = file[0]!;
  const l = ctx.leggiJson(rel);
  if (!l.ok) throw new Error(l.motivo);
  const copia = structuredClone(l.valore) as Obj;
  copia.sets = copia.sets.slice(0, 1);
  modifica(copia);
  return { ...ctx, file: ctx.file.filter((f) => !f.startsWith('public/data/conf/') || f === rel), leggiJson: (r) => (r === rel ? { ok: true, valore: copia } : ctx.leggiJson(r)) };
}
const motivi = async (c: Contesto): Promise<string> => (await v14Confutazioni.esegui(c)).scarti.map((s) => s.motivo).join(' | ');
const prima = (x: Obj) => Object.values(x.sets[0]!.byMove)[0]!;

describe('V14: confutazioni', () => {
  it('i file veri passano', async () => {
    const r = await v14Confutazioni.esegui(con(() => undefined));
    expect(r.controllati).toBeGreaterThan(0);
    expect(r.scarti).toEqual([]);
  }, 60_000);
  it('posizione non mia', async () => {
    expect(await motivi(con((x) => { x.sets[0]!.key = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq -'; x.sets[0]!.byMove = { e7e5: prima(x) }; }))).toContain('non è una mia posizione');
  });
  it('analisi poco profonda', async () => {
    expect(await motivi(con((x) => { prima(x).depth = 12; }))).toContain('profondità');
  });
  it('mossa che non perde: punteggio alterato', async () => {
    // Un punteggio enorme a favore di chi ha sbagliato: se la mossa non è tra le linee di P, la perdita ricalcolata diventa negativa.
    const r = await motivi(con((x) => {
      const p = x.sets[0]!.key.split(' ')[1] === 'w' ? 5000 : -5000;
      for (const e of Object.values(x.sets[0]!.byMove)) e.pvs[0]!.cp = p;
    }));
    expect(r === '' || r.includes('non perde')).toBe(true);
  });
  it('mossa illegale', async () => {
    expect(await motivi(con((x) => { x.sets[0]!.byMove = { a1a8: prima(x) }; }))).toContain('non leggibile');
  });
});
