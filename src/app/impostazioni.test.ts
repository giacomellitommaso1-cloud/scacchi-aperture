import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { applicaAlProfilo, cambia, caricaImpostazioni, daProfilo, impostazioni, predefinite, ripristinaAvanzate, senzaAvanzate } from './impostazioni';
import { openStorage } from '../storage';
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

describe('impostazioni: stato dell\'app', () => {
  // `applica` scrive sul documento: in Node bastano questi pezzi.
  const radice = { dataset: {} as Record<string, string> };
  Object.assign(globalThis, {
    document: { documentElement: radice, querySelectorAll: () => [] },
    window: { matchMedia: () => ({ matches: false }) },
  });

  it('livello e colore valgono subito, e la spiegazione non scelta segue il livello', async () => {
    const st = await openStorage({ name: 'impostazioni-stato-1' });
    const apri = async () => st;
    await caricaImpostazioni(st);
    await st.profile.put({ notation: 'lettere' });
    expect(await cambia({ livello: 5 }, apri)).toBe(true);
    await cambia({ colore: 'b' }, apri);
    expect(impostazioni.value).toMatchObject({ livello: 5, colore: 'b', spiegazione: 'approfondita' });
    expect(await st.profile.get()).toMatchObject({ level: 5, color: 'b', notation: 'lettere' });
    expect((await st.profile.get())!.explanation).toBeUndefined();
    await cambia({ colore: 'entrambi' }, apri);
    expect((await st.profile.get())!.color).toBeUndefined();
    await cambia({ spiegazione: 'base' }, apri);
    await cambia({ livello: 4 }, apri);
    expect(impostazioni.value.spiegazione).toBe('base');
    st.close();
  });

  it('dopo l\'importazione di un backup la rilettura aggiorna tutti i valori', async () => {
    const st = await openStorage({ name: 'impostazioni-stato-2' });
    await st.profile.put({ level: 4, color: 'b', theme: 'scuro', sound: { enabled: false }, plan: { dailyNew: 12 } });
    await caricaImpostazioni(st);
    expect(impostazioni.value).toMatchObject({ livello: 4, colore: 'b', tema: 'scuro', suoni: false, nuoveAlGiorno: 12, spiegazione: 'approfondita' });
    expect(radice.dataset['tema']).toBe('scuro');
    st.close();
  });

  it('una lettura superata da una scelta non la cancella', async () => {
    const st = await openStorage({ name: 'impostazioni-stato-3' });
    const lettura = caricaImpostazioni(st);
    const scelta = cambia({ livello: 3 }, async () => st);
    await Promise.all([lettura, scelta]);
    expect(impostazioni.value.livello).toBe(3);
    st.close();
  });

  it('una scelta non salvata durante la lettura resta, e il resto viene dal profilo', async () => {
    const st = await openStorage({ name: 'impostazioni-stato-4' });
    await st.profile.put({ level: 4, notation: 'lettere', advanced: { toleranceCp: 40 } });
    const rotto = async () => ({ profile: { get: () => st.profile.get(), put: () => Promise.reject(new Error('pieno')) } });
    const lettura = caricaImpostazioni(st);
    const scelta = cambia({ livello: 3 }, rotto);
    await lettura;
    expect(await scelta).toBe(false);
    expect(impostazioni.value).toMatchObject({ livello: 3, notazione: 'lettere', tolleranzaCp: 40, spiegazione: predefinite().spiegazione });
    st.close();
  });

  it('il ripristino delle avanzate durante la lettura non viene annullato', async () => {
    const st = await openStorage({ name: 'impostazioni-stato-5' });
    await st.profile.put({ advanced: { toleranceCp: 40, maxMoves: 10 } });
    const rotto = async () => ({ profile: { get: () => st.profile.get(), put: () => Promise.reject(new Error('pieno')) } });
    const lettura = caricaImpostazioni(st);
    const ripristino = ripristinaAvanzate(rotto);
    await Promise.all([lettura, ripristino]);
    expect(impostazioni.value).toMatchObject({ tolleranzaCp: 30, maxMosse: 20 });
    st.close();
  });
});
