import { describe, expect, it } from 'vitest';
import { giornoEsteso, msAlCambioGiorno, totali } from './progressi-dati';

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
