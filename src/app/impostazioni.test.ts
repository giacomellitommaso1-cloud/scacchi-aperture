import { describe, expect, it } from 'vitest';
import { applicaAlProfilo, daProfilo, predefinite, senzaAvanzate } from './impostazioni';
import { validateProfile } from '../core/model';
import type { Profile } from '../core/model/types';

const base: Profile = { id: 'profile', createdAt: '2026-12-19T10:00:00.000Z', updatedAt: '2026-12-19T10:00:00.000Z', deleted: false };

describe('impostazioni: profilo <-> valori', () => {
  it('senza profilo valgono i predefiniti (livello e colore da scelteEffettive)', () => {
    const d = daProfilo(undefined);
    expect(d).toEqual(predefinite());
    expect(d).toMatchObject({ livello: 2, colore: 'w', notazione: 'simboli', tema: 'automatico', stile: 'prato', suoni: true, nuoveAlGiorno: 10, ripassiAlGiorno: 100, tolleranzaCp: 30, maxMosse: 20 });
  });
  it('«entrambi» solo se il colore è vuoto e il segno del dispositivo c\'è', () => {
    expect(daProfilo(base, true).colore).toBe('entrambi');
    expect(daProfilo({ ...base, color: 'b' }, true).colore).toBe('b');
    expect(daProfilo(base, false).colore).toBe('w');
  });
  it('il tema «sistema» del profilo è «automatico» nell\'app, e viceversa', () => {
    expect(daProfilo({ ...base, theme: 'sistema' }).tema).toBe('automatico');
    expect((applicaAlProfilo(base, { tema: 'automatico' }) as { theme: string }).theme).toBe('sistema');
  });
  it('la spiegazione predefinita segue il livello se non è scelta', () => {
    expect(daProfilo({ ...base, level: 4 }).spiegazione).toBe('approfondita');
    expect(daProfilo({ ...base, level: 4, explanation: 'base' }).spiegazione).toBe('base');
  });
  it('valori fuori intervallo o stile sconosciuto tornano entro i limiti o al predefinito', () => {
    const d = daProfilo({ ...base, boardStyle: 'strano', plan: { dailyNew: 99 }, advanced: { toleranceCp: 1, maxMoves: 99 } });
    expect(d).toMatchObject({ stile: 'prato', nuoveAlGiorno: 30, tolleranzaCp: 10, maxMosse: 20 });
  });
  it('ogni modifica produce un profilo valido e non perde gli altri campi', () => {
    let p: Profile = { ...base, level: 3, color: 'w' };
    const passi = [
      { notazione: 'lettere' }, { tema: 'scuro' }, { stile: 'contrasto' }, { spiegazione: 'approfondita' }, { suoni: false }, { volume: 0.35 },
      { riduciAnimazioni: true }, { nuoveAlGiorno: 12 }, { ripassiAlGiorno: 150 }, { tolleranzaCp: 35 }, { maxMosse: 12 }, { colore: 'b' }, { livello: 5 },
    ] as const;
    for (const patch of passi) {
      p = { ...base, ...applicaAlProfilo(p, patch) } as Profile;
      expect(validateProfile(p), JSON.stringify(patch)).toEqual([]);
    }
    expect(p).toMatchObject({
      level: 5, color: 'b', notation: 'lettere', theme: 'scuro', boardStyle: 'contrasto', explanation: 'approfondita',
      sound: { enabled: false, volume: 0.35 }, reducedMotion: true, plan: { dailyNew: 12, dailyReviews: 150 }, advanced: { toleranceCp: 35, maxMoves: 12 },
    });
    expect(daProfilo(p)).toMatchObject({ livello: 5, colore: 'b', volume: 0.35, suoni: false, tolleranzaCp: 35 });
  });
  it('«entrambi» toglie il colore dal profilo', () => {
    const p = applicaAlProfilo({ ...base, color: 'b' }, { colore: 'entrambi' }) as Record<string, unknown>;
    expect('color' in p).toBe(false);
  });
  it('ripristinare le avanzate toglie solo quelle', () => {
    const p = senzaAvanzate({ ...base, level: 2, advanced: { toleranceCp: 40, maxMoves: 10 } }) as Record<string, unknown>;
    expect(p['advanced']).toBeUndefined();
    expect(p['level']).toBe(2);
  });
});
