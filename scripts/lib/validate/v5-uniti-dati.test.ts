// V5, alberi uniti con i file veri e un dato rotto apposta alla volta (V2-020 a.1). Ogni caso deve essere scartato.
import { describe, expect, it } from 'vitest';
import { RADICE } from '../token';
import { caricaContesto } from './contesto';
import { indiceDi } from './indice';
import type { Contesto } from './tipi';
import type { AlberoUnito } from '../../../src/core/model';
import { FILE_FASCE_EXTRA, coerenzaAlbero, conflittiTraColori, controllaUniti } from './v5-uniti';

const ctx = caricaContesto({ radice: RADICE });

/** Il contesto reale in cui un solo file si legge modificato. Le modifiche lavorano su una copia. */
function conFile(rel: string, modifica: (v: any) => void): Contesto {
  const l = ctx.leggiJson(rel);
  if (!l.ok) throw new Error(l.motivo);
  const copia = structuredClone(l.valore);
  modifica(copia);
  return { ...ctx, leggiJson: (r) => (r === rel ? { ok: true, valore: copia } : ctx.leggiJson(r)) };
}

async function scartiDi(c: Contesto): Promise<string[]> {
  const out: string[] = [];
  await controllaUniti(c, indiceDi(c), (f, id, m) => out.push(`${f} ${id}: ${m}`));
  return out;
}

const EXTRA = FILE_FASCE_EXTRA;
const BISHOP = 'public/data/rep/w-bishop-s-opening.json.gz';
const ITALIANA = 'public/data/rep/w-italian-game.json.gz';
const TIMEOUT = 180_000;

describe('V5 con i dati veri', () => {
  it('i file veri non danno scarti', async () => {
    expect(await scartiDi(ctx)).toEqual([]);
  }, TIMEOUT);

  it('fasce extra: l\'albero della fascia 5 di Bishop\'s Opening manca nel file delle fasce extra: scarto (oggi passava)', async () => {
    const c = conFile(EXTRA, (v) => {
      for (const lv of v.livelli) if (lv.level === 5) lv.trees = lv.trees.filter((t: { id: string }) => t.id !== 'w5-bishop-s-opening');
    });
    const s = await scartiDi(c);
    expect(s.some((x) => x.startsWith(BISHOP) && /fascia 5 senza albero/.test(x))).toBe(true);
  }, TIMEOUT);

  it('fasce extra: un nodo alterato nell\'albero della fascia 5 di Bishop\'s Opening non coincide più con la ricostruzione: scarto (oggi passava)', async () => {
    const c = conFile(EXTRA, (v) => {
      for (const lv of v.livelli) for (const t of lv.trees) if (t.id === 'w5-bishop-s-opening') t.nodes[1].reach = 0.5;
    });
    const s = await scartiDi(c);
    expect(s.some((x) => x.startsWith(BISHOP) && /albero della fascia 5/.test(x))).toBe(true);
  }, TIMEOUT);

  it('freqTutti: un valore sbagliato su una mossa dell\'avversario dell\'albero Italiana: scarto', async () => {
    const c = conFile(ITALIANA, (v) => {
      const n = v.tree.nodes.find((x: { opp?: unknown[] }) => (x.opp?.length ?? 0) > 0);
      n.opp[0].freqTutti = 0.99;
    });
    const s = await scartiDi(c);
    expect(s.some((x) => x.startsWith(ITALIANA) && /freqTutti/.test(x))).toBe(true);
  }, TIMEOUT);

  it('giro che scende lungo una linea (un figlio con giro più basso del padre): scarto con la mossa', async () => {
    const c = conFile(ITALIANA, (v) => {
      const i = v.tree.nodes.findIndex((n: { parent?: number }) => n.parent !== undefined && v.tree.nodes[n.parent].giro >= 2);
      v.tree.nodes[i].giro = 1;
    });
    const s = await scartiDi(c);
    expect(s.some((x) => x.startsWith(ITALIANA) && /giro 1 minore di quello del padre/.test(x))).toBe(true);
  }, TIMEOUT);

  it('fasce: l\'albero unito Italiana senza la fascia 5 non è quello atteso: scarto', async () => {
    const c = conFile(ITALIANA, (v) => { v.tree.bands = [1, 2, 3, 4]; });
    const s = await scartiDi(c);
    expect(s.some((x) => x.startsWith(ITALIANA) && /fasce .* diverse da quelle attese/.test(x))).toBe(true);
  }, TIMEOUT);
});

describe('V5: regole sul file dell\'albero unito (sintetiche)', () => {
  const nodo = (over: Record<string, unknown>) => ({ ply: 0, reach: 1, giro: 1, fasce: [1], ...over });
  it('due mie mosse diverse nella stessa posizione dello stesso albero: motivo', () => {
    const t = { id: 'w-x', color: 'w', bands: [1], nodes: [nodo({ key: 'A', my: { uci: 'e2e4' } }), nodo({ key: 'A', parent: 0, via: 'e7e5', ply: 1, my: { uci: 'd2d4' } })] } as unknown as AlberoUnito;
    expect(coerenzaAlbero(t).join(' ')).toMatch(/due mie mosse diverse/);
  });
  it('stessa posizione con mie mosse diverse contro 1.e4 e contro 1.d4: conflitto', () => {
    const e4 = { id: 'b-e4', color: 'b', firstMove: 'e2e4', nodes: [nodo({ key: 'K', my: { uci: 'g8f6' } })] };
    const d4 = { id: 'b-d4', color: 'b', firstMove: 'd2d4', nodes: [nodo({ key: 'K', my: { uci: 'd7d5' } })] };
    expect(conflittiTraColori([e4, d4] as unknown as AlberoUnito[])).toHaveLength(1);
  });
  it('due alternative contro la stessa prima mossa (1.e4) non sono un conflitto', () => {
    const a = { id: 'b-a', color: 'b', firstMove: 'e2e4', nodes: [nodo({ key: 'K', my: { uci: 'g8f6' } })] };
    const b = { id: 'b-b', color: 'b', firstMove: 'e2e4', nodes: [nodo({ key: 'K', my: { uci: 'd7d5' } })] };
    expect(conflittiTraColori([a, b] as unknown as AlberoUnito[])).toEqual([]);
  });
});
