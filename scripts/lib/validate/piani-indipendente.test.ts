// V8, linea più giocata e mosse citate con codice proprio (V2-020 a.5). Dati di prova: conteggi finti dei Maestri.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import { controllaMosseCitate, controllaPianoIndipendente, lineaPiuGiocata } from './piani-indipendente';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const K0 = positionKey(INIZIALE);
const K1 = positionKey(applicaUci(INIZIALE, 'e2e4'));

describe('linea più giocata (SPEC 3.7)', () => {
  const conteggi: Record<string, [number, [string, number][]]> = {
    [K0]: [200, [['e2e4', 120], ['d2d4', 80]]],
    [K1]: [120, [['e7e5', 60], ['c7c5', 60]]],
  };

  it('segue la più giocata, a parità l\'UCI in ordine alfabetico, finché non finiscono i conteggi', () => {
    expect(lineaPiuGiocata(K0, conteggi)).toEqual(['e2e4', 'c7c5']);
  });

  it('sotto il 25% della posizione o sotto 50 partite la linea si ferma', () => {
    expect(lineaPiuGiocata(K0, { [K0]: [200, [['e2e4', 48], ['d2d4', 48], ['g1f3', 48], ['b1c3', 48], ['c2c4', 8]]] })).toEqual([]);
    expect(lineaPiuGiocata(K0, { [K0]: [50, [['e2e4', 40], ['d2d4', 10]]] })).toEqual([]);
  });

  it('una mossa citata che non è legale dalla posizione è un motivo', () => {
    expect(controllaMosseCitate(K0, [['e2e4', 'e7e9']])).toHaveLength(1);
    expect(controllaMosseCitate(K0, [['e2e4', 'e7e5']])).toEqual([]);
  });

  it('una scheda con la linea giusta passa; con una linea diversa dal conteggio è scartata', () => {
    const ok = { key: K0, mainLine: ['e2e4', 'c7c5'], explanation: { base: 'Da qui [[l:P:e2e4 c7c5]] si continua.', deep: '' } };
    expect(controllaPianoIndipendente(ok, { posizioni: conteggi } as never)).toEqual([]);
    const no = { ...ok, mainLine: ['e2e4', 'e7e5'], explanation: { base: '', deep: '' } };
    expect(controllaPianoIndipendente(no, { posizioni: conteggi } as never).join(' ')).toMatch(/linea più giocata/);
  });
});

describe('piani veri', () => {
  it('i 22 piani pubblicati passano il controllo indipendente', async () => {
    const { RADICE } = await import('../token');
    const { caricaContesto } = await import('./contesto');
    const { leggiRiferimento } = await import('./v8-piani');
    const ctx = caricaContesto({ radice: RADICE });
    const rif = leggiRiferimento(ctx);
    if (!rif.ok) throw new Error(rif.motivo);
    const lettura = ctx.leggiJson('public/data/piani.json.gz');
    if (!lettura.ok) throw new Error(lettura.motivo);
    const piani = (lettura.valore as { plans: Record<string, unknown>[] }).plans;
    expect(piani.length).toBeGreaterThan(0);
    for (const pl of piani) expect(controllaPianoIndipendente(pl, rif.file)).toEqual([]);
  }, 120_000);

  it('un piano vero con una mossa in più nella linea pubblicata: scartato (linea più giocata diversa)', async () => {
    const { RADICE } = await import('../token');
    const { caricaContesto } = await import('./contesto');
    const { leggiRiferimento } = await import('./v8-piani');
    const ctx = caricaContesto({ radice: RADICE });
    const rif = leggiRiferimento(ctx);
    if (!rif.ok) throw new Error(rif.motivo);
    const lettura = ctx.leggiJson('public/data/piani.json.gz');
    if (!lettura.ok) throw new Error(lettura.motivo);
    const piani = (lettura.valore as { plans: Record<string, unknown>[] }).plans;
    const pl = piani.find((p) => Array.isArray(p['mainLine']) && (p['mainLine'] as unknown[]).length > 0)!;
    const rotto = { ...pl, mainLine: [...(pl['mainLine'] as string[]), 'a7a6'] };
    expect(controllaPianoIndipendente(rotto, rif.file).join(' ')).toMatch(/linea più giocata/);
  }, 120_000);
});
