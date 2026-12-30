import { describe, expect, it } from 'vitest';
import type { FileElo, PartitaElo } from '../core/model/types';
import { ELO } from '../core/params';
import { DatiError } from '../data';
import { caricaElo, caricaValuta } from './carica';
import { avviaElo, mediaElo, punteggioElo } from './elo';
import type { GiocoElo } from './elo';
import { archivioFinto, depositoFinto, RUN_1, RUN_2 } from './prove';

// CASI DI PROVA, NON DATI: la stessa breve sequenza legale con punteggi inventati.
const partite: PartitaElo[] = Array.from({ length: 36 }, (_, i) => ({
  id: `p${String(i).padStart(2, '0')}`, w: 650 + (i % 9) * 200, b: 660 + (i % 9) * 200, r: '1-0' as const, uci: 'e2e4 e7e5 g1f3',
}));
const file: FileElo = { formatVersion: 1, src: 'prova', cadenza: 'rapid', mese: '2026-11', partite };
const domanda = (g: GiocoElo) => {
  const s = g.stato();
  if (s.fase !== 'domanda') throw new Error(s.fase);
  return s.domanda;
};
function finisci(g: GiocoElo, stima: number): string[] {
  const viste: string[] = [];
  while (g.stato().fase === 'domanda') {
    viste.push(domanda(g).id);
    g.rispondi(stima);
    g.avanti();
  }
  return viste;
}

describe('punteggio', () => {
  it('entro 100 giusta, entro 250 vicina', () => {
    expect([1100, 1101, 1250, 1251, 900, 750].map((v) => punteggioElo(1000, v)))
      .toEqual(['giusta', 'vicina', 'vicina', 'sbagliata', 'giusta', 'vicina']);
  });
  it('fuori dalla corsa del cursore conta l\'estremo', () => {
    expect(punteggioElo(ELO.cursore.max, 2900)).toBe('giusta');
    expect(punteggioElo(ELO.cursore.min, 250)).toBe('giusta');
  });
});

describe('partita', () => {
  it('cinque partite di fasce diverse, stesso seme stesse domande, punti e spiegazione', async () => {
    const a = archivioFinto();
    const g = (await avviaElo({ file, storage: a.storage, run: RUN_1, seme: 's' }))!;
    const h = (await avviaElo({ file: { ...file, partite: [...partite].reverse() }, storage: a.storage, run: RUN_2, seme: 's' }))!;
    const d = domanda(g);
    const sua = partite.find((p) => p.id === d.id)!;
    expect(Object.keys(d).sort()).toEqual(['fens', 'id', 'mosse', 'risultatoPartita']);
    expect(d.fens).toHaveLength(d.mosse.length + 1);
    for (const non of [399, 2450, 1010, NaN]) expect(g.rispondi(non)).toBe(false);
    expect(g.rispondi(1250)).toBe(true);
    const s = g.stato();
    expect(s.fase === 'esito' && s.esito).toMatchObject(
      { stima: 1250, vero: mediaElo(sua), bianco: sua.w, nero: sua.b, spiegazione: 'elo.spiega' });
    g.avanti();
    const viste = [d.id, ...finisci(g, 1250)];
    expect(viste).toEqual(finisci(h, 1250));
    expect(new Set(viste.map((id) => partite.find((p) => p.id === id)!.w)).size).toBe(ELO.domande);
    await g.salvata();
    const f = g.stato();
    if (f.fase !== 'finita') throw new Error(f.fase);
    const r = f.riepilogo;
    expect(r.massimo).toBe(10);
    expect(r.punti).toBe(2 * r.giuste + r.vicine);
    expect(a.runs.find((x) => x.id === RUN_1)).toMatchObject({ game: 'elo', cat: 'elo', score: r.punti, total: 5 });
    expect(a.risposte[0]).toMatchObject({ kind: 'elo', item: `e:${d.id}` });
  });

  it('file di un\'altra cadenza: rifiutato', async () => {
    expect(await avviaElo({ file: { ...file, cadenza: 'blitz' }, storage: archivioFinto().storage, run: RUN_1 })).toBeNull();
  });

  it('record battuto', async () => {
    const a = archivioFinto();
    const una = { ...file, partite: [partite[0]!] };
    const prima = (await avviaElo({ file: una, storage: a.storage, run: RUN_1 }))!;
    finisci(prima, 2400);
    await prima.salvata();
    const g = (await avviaElo({ file: una, storage: a.storage, run: RUN_2 }))!;
    finisci(g, 650);
    const f = g.stato();
    expect(f.fase === 'finita' && f.riepilogo).toMatchObject({ recordPrima: 0, punti: 2, nuovoRecord: true });
  });

  it('partite rovinate o mancanti non bloccano', async () => {
    const rotte = [
      null, { ...partite[0]!, id: 'x1', uci: 'e2e5' }, { ...partite[0]!, id: 'x2', uci: '' }, { ...partite[0]!, id: 'x3', w: -1 },
      { ...partite[0]!, id: 'x4', r: '*' },
    ] as PartitaElo[];
    const archivio = archivioFinto();
    const opzioni = { storage: archivio.storage, run: RUN_1 };
    expect(await avviaElo({ ...opzioni, file: { ...file, partite: rotte } })).toBeNull();
    const g = (await avviaElo({ ...opzioni, file: { ...file, partite: [...rotte, ...partite.slice(0, 2)] } }))!;
    expect(g.stato().totale).toBe(2);

    const deposito = depositoFinto();
    const prima = (await avviaElo({ ...opzioni, file, deposito }))!;
    prima.rispondi(1000);
    const vuoto = { ...file, partite: [] };
    // I dati cambiano del tutto a metà: la partita si chiude con le risposte date.
    const dopo = await avviaElo({ ...opzioni, file: vuoto, deposito });
    expect(dopo).toBeNull();
    expect(archivio.runs).toMatchObject([{ total: 1 }]);
    expect(deposito.voci.size).toBe(0);
  });
});

describe('caricamento', () => {
  const manifest = (paths: string[]) => ({ manifest: async () => ({ files: paths.map((path) => ({ path })) }) as never });
  it('non preparato = null; illeggibile = errore', async () => {
    expect(await caricaValuta({ dati: manifest([]) })).toBeNull();
    expect(await caricaElo({ dati: manifest(['giochi/elo.json.gz']), lettore: { leggi: async <T>() => file as T } })).toBe(file);
    const rotto = { leggi: async () => { throw new DatiError('rovinato', 'x', 'x'); } };
    await expect(caricaElo({ dati: manifest(['giochi/elo.json.gz']), lettore: rotto })).rejects.toBeInstanceOf(DatiError);
  });
});
