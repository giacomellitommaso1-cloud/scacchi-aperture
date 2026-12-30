import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it, vi } from 'vitest';
import { CHIAVE_PROGRAMMA } from '../../core/srs/programma-oggi';
import type { Dati } from '../../data';
import { openStorage } from '../../storage';
import { leggiFonti, type ContestoFonti } from './fonti';
import { fontiDi, riquadriAttivi } from './registro';

async function contesto(): Promise<ContestoFonti & { salvato: Map<string, string> }> {
  const storage = await openStorage({ factory: new IDBFactory(), timeZone: 'Europe/Rome' });
  const salvato = new Map<string, string>();
  return {
    storage,
    dati: {} as Dati, // senza repertorio non si legge nessun file
    limiti: { nuoveAlGiorno: 3, ripassiAlGiorno: 30, minuti: 10 },
    adesso: new Date('2026-12-30T10:00:00Z'),
    fuso: 'Europe/Rome',
    memoria: { getItem: (k) => salvato.get(k) ?? null, setItem: (k, v) => void salvato.set(k, v) },
    salvato,
  };
}

describe('fonti dei riquadri', () => {
  it('con «Pulita» si leggono solo piano e serie', async () => {
    const c = await contesto();
    const spie = [vi.spyOn(c.storage.runs, 'list'), vi.spyOn(c.storage.games, 'list'), vi.spyOn(c.storage.analyses, 'list'), vi.spyOn(c.storage.mistakes, 'list')];
    const d = await leggiFonti(fontiDi(riquadriAttivi('pulita')), c);
    expect(Object.keys(d).sort()).toEqual(['piano', 'serie']);
    for (const s of spie) expect(s).not.toHaveBeenCalled();
  });

  it('ogni archivio si legge una volta sola', async () => {
    const c = await contesto();
    const reviews = vi.spyOn(c.storage.reviews, 'list');
    const cards = vi.spyOn(c.storage.cards, 'list');
    const tentativi = vi.spyOn(c.storage.puzzleAttempts, 'list');
    await leggiFonti(['piano', 'serie', 'schede', 'puzzle', 'piano'], c);
    expect(reviews).toHaveBeenCalledTimes(1);
    expect(cards).toHaveBeenCalledTimes(1);
    expect(tentativi).toHaveBeenCalledTimes(1);
  });

  it('senza repertorio: solo cinque puzzle, e non si fissa niente', async () => {
    const c = await contesto();
    const { piano, serie } = await leggiFonti(['piano', 'serie'], c);
    expect(piano?.ok && piano.valore.stato).toBe('senza-repertorio');
    expect(piano?.ok && piano.valore.righe).toEqual([{ voce: 'puzzle', totale: 5, fatti: 0, finita: false, minuti: 3 }]);
    expect(serie?.ok && serie.valore.serie).toBe(0);
    expect(serie?.ok && serie.valore.settimane).toHaveLength(5);
    expect(c.salvato.has(CHIAVE_PROGRAMMA)).toBe(false);
  });

  it('una fonte che fallisce non ferma le altre', async () => {
    const c = await contesto();
    vi.spyOn(c.storage.runs, 'list').mockRejectedValue(new Error('guasto'));
    const d = await leggiFonti(['runs', 'partite'], c);
    expect(d.runs?.ok).toBe(false);
    expect(d.partite?.ok).toBe(true);
  });
});
