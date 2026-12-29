import { describe, expect, it } from 'vitest';
import { TIME_PER_CARD } from '../core/params';
import { minutiPiano, timePerCard } from '../core/srs';
import { giornoEsteso, minutiScelti, modoScelto, msAlCambioGiorno, stimaPersonale, totali } from './progressi-dati';

const tempi = { review: TIME_PER_CARD.reviewSeconds, new: TIME_PER_CARD.newSeconds, pass: TIME_PER_CARD.passSeconds };

describe('scelta del piano', () => {
  it('parte solo ciò che è spuntato e c’è', () => {
    const tutto = { ripassi: true, nuove: true };
    expect(modoScelto({ ripassi: 3, nuove: 2 }, tutto)).toBe('piano');
    expect(modoScelto({ ripassi: 3, nuove: 0 }, tutto)).toBe('ripassa');
    expect(modoScelto({ ripassi: 3, nuove: 2 }, { ripassi: false, nuove: true })).toBe('impara');
    expect(modoScelto({ ripassi: 3, nuove: 2 }, { ripassi: false, nuove: false })).toBeNull();
    expect(minutiScelti({ ripassi: 3, nuove: 2, tempi }, { ripassi: false, nuove: false })).toBe(0);
  });
  it('il totale dei minuti è la somma delle voci, deviazione compresa', () => {
    const d = { ripassi: 10, nuove: 10, tempi };
    const m = minutiPiano(d.ripassi, d.nuove, tempi);
    expect(m).toEqual({ ripassi: 4, nuove: 10, fuori: 1, totale: 15 });
    expect(minutiScelti(d, { ripassi: true, nuove: true })).toBe(m.ripassi + m.nuove + m.fuori);
    expect(minutiScelti(d, { ripassi: true, nuove: false })).toBe(m.ripassi + m.fuori);
  });
  it('dice se la stima usa i tempi dell’utente', () => {
    expect(stimaPersonale(tempi)).toBe(false);
    // Il tempo di una mossa nuova resta sempre quello di partenza: basta il ripasso misurato.
    expect(stimaPersonale(timePerCard(Array.from({ length: 20 }, (_, i) => ({ cardId: `c${i}`, giorno: '2026-01-01', ms: 4000, sbagliata: false }))))).toBe(true);
    expect(stimaPersonale(timePerCard([]))).toBe(false);
  });
});

describe('giorni', () => {
  it('la mezzanotte è quella del fuso, anche nel giorno dell’ora legale', () => {
    expect(msAlCambioGiorno(new Date('2026-03-29T00:00:00+01:00'), 'Europe/Rome')).toBe(23 * 3_600_000);
    expect(msAlCambioGiorno(new Date('2026-03-10T23:00:00Z'), 'UTC')).toBe(3_600_000);
  });
  it('un giorno locale non si sposta quando lo si scrive', () => {
    expect(giornoEsteso('2026-03-03')).toBe('3 marzo');
  });
  it('totali del grafico', () => {
    const g = (risposte: number, giuste: number) => ({ giorno: '', risposte, giuste, sbagliate: 0, nuove: 0 });
    expect(totali([g(2, 1), g(5, 5)])).toEqual({ risposte: 7, giuste: 6, massimo: 5 });
    expect(totali([])).toEqual({ risposte: 0, giuste: 0, massimo: 0 });
  });
});
