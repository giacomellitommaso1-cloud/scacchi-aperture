import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { applicaAlProfilo, cambia, caricaImpostazioni, daProfilo, impostazioni, predefinite, ripristinaAvanzate, senzaAvanzate } from './impostazioni';
import { openStorage } from '../storage';
import { validateProfile } from '../core/model';
import type { Profile } from '../core/model/types';

const base: Profile = { id: 'profile', createdAt: '2026-12-19T10:00:00.000Z', updatedAt: '2026-12-19T10:00:00.000Z', deleted: false };

describe('impostazioni: profilo <-> valori', () => {
  it('senza profilo valgono i predefiniti (colore da scelteEffettive)', () => {
    const d = daProfilo(undefined);
    expect(d).toEqual(predefinite());
    expect(d).toMatchObject({ spiegazione: 'base', minuti: 10, colore: 'w', notazione: 'simboli', tema: 'automatico', colori: 'registro', lingua: 'it', suoni: true, nuoveAlGiorno: 5, ripassiAlGiorno: 100, tolleranzaCp: 30, maxMosse: 20 });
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
  it('la spiegazione predefinita è quella di base', () => {
    expect(daProfilo(base).spiegazione).toBe('base');
    expect(daProfilo({ ...base, explanation: 'approfondita' }).spiegazione).toBe('approfondita');
  });
  it('i minuti al giorno: predefinito 10, le nuove seguono il tetto finché non sono messe a mano', () => {
    expect(daProfilo(base)).toMatchObject({ minuti: 10, nuoveAlGiorno: 5 });
    expect(daProfilo({ ...base, plan: { minutes: 20 } })).toMatchObject({ minuti: 20, nuoveAlGiorno: 8 });
    expect(daProfilo({ ...base, plan: { minutes: 20, dailyNew: 4 } })).toMatchObject({ minuti: 20, nuoveAlGiorno: 4 });
    const p = applicaAlProfilo({ ...base, plan: { dailyNew: 4 } }, { minuti: 30 }) as Profile;
    expect(p.plan).toEqual({ minutes: 30, dailyNew: 10 });
    expect(validateProfile({ ...base, ...p })).toEqual([]);
  });
  it('valori fuori intervallo o stile sconosciuto tornano entro i limiti o al predefinito', () => {
    const d = daProfilo({ ...base, boardStyle: 'strano', plan: { dailyNew: 99 }, advanced: { toleranceCp: 1, maxMoves: 99 } });
    expect(d).toMatchObject({ colori: 'registro', nuoveAlGiorno: 30, tolleranzaCp: 10, maxMosse: 20 });
  });
  it('il vecchio stile della scacchiera diventa la raccolta corrispondente, finché non se ne sceglie una', () => {
    expect([undefined, 'prato', 'classico', 'contrasto', 'altro'].map((boardStyle) => daProfilo({ ...base, ...(boardStyle && { boardStyle }) }).colori))
      .toEqual(['registro', 'registro', 'legno', 'contrasto', 'registro']);
    expect(daProfilo({ ...base, boardStyle: 'classico', prefs: { colori: 'circolo' } }).colori).toBe('circolo');
    const p = applicaAlProfilo({ ...base, boardStyle: 'classico', prefs: { voce: 'accesa', futura: 'x' } }, { colori: 'contrasto', lingua: 'en' }) as Profile;
    expect(p).toMatchObject({ boardStyle: 'classico', prefs: { voce: 'accesa', futura: 'x', colori: 'contrasto', lingua: 'en' } });
    expect(validateProfile({ ...base, ...p })).toEqual([]);
  });
  it('ogni modifica produce un profilo valido e non perde gli altri campi', () => {
    let p: Profile = { ...base, color: 'w' };
    const passi = [
      { notazione: 'lettere' }, { tema: 'scuro' }, { colori: 'circolo' }, { spiegazione: 'approfondita' }, { suoni: false }, { volume: 0.35 },
      { riduciAnimazioni: true }, { nuoveAlGiorno: 12 }, { ripassiAlGiorno: 150 }, { tolleranzaCp: 35 }, { maxMosse: 12 }, { colore: 'b' }, { minuti: 20 },
    ] as const;
    for (const patch of passi) {
      p = { ...base, ...applicaAlProfilo(p, patch) } as Profile;
      expect(validateProfile(p), JSON.stringify(patch)).toEqual([]);
    }
    expect(p).toMatchObject({
      color: 'b', notation: 'lettere', theme: 'scuro', prefs: { colori: 'circolo' }, explanation: 'approfondita',
      sound: { enabled: false, volume: 0.35 }, reducedMotion: true, plan: { minutes: 20, dailyNew: 8, dailyReviews: 150 }, advanced: { toleranceCp: 35, maxMoves: 12 },
    });
    expect(daProfilo(p)).toMatchObject({ minuti: 20, colore: 'b', volume: 0.35, suoni: false, tolleranzaCp: 35 });
  });
  it('«entrambi» toglie il colore dal profilo', () => {
    const p = applicaAlProfilo({ ...base, color: 'b' }, { colore: 'entrambi' }) as Record<string, unknown>;
    expect('color' in p).toBe(false);
  });
  it('ripristinare le avanzate toglie solo quelle', () => {
    const p = senzaAvanzate({ ...base, color: 'b', advanced: { toleranceCp: 40, maxMoves: 10 } }) as Record<string, unknown>;
    expect(p['advanced']).toBeUndefined();
    expect(p['color']).toBe('b');
  });
});

describe('impostazioni: stato dell\'app', () => {
  // `applica` scrive sul documento: in Node bastano questi pezzi.
  const radice = { dataset: {} as Record<string, string> };
  Object.assign(globalThis, {
    document: { documentElement: radice, querySelectorAll: () => [] },
    window: { matchMedia: () => ({ matches: false }) },
  });

  it('minuti e colore valgono subito e si salvano', async () => {
    const st = await openStorage({ name: 'impostazioni-stato-1' });
    const apri = async () => st;
    await caricaImpostazioni(st);
    await st.profile.put({ notation: 'lettere' });
    expect(await cambia({ minuti: 20 }, apri)).toBe(true);
    await cambia({ colore: 'b' }, apri);
    expect(impostazioni.value).toMatchObject({ minuti: 20, nuoveAlGiorno: 8, colore: 'b', spiegazione: 'base' });
    expect(await st.profile.get()).toMatchObject({ plan: { minutes: 20, dailyNew: 8 }, color: 'b', notation: 'lettere' });
    expect((await st.profile.get())!.explanation).toBeUndefined();
    await cambia({ colore: 'entrambi' }, apri);
    expect((await st.profile.get())!.color).toBeUndefined();
    st.close();
  });

  it('dopo l\'importazione di un backup la rilettura aggiorna tutti i valori', async () => {
    const st = await openStorage({ name: 'impostazioni-stato-2' });
    await st.profile.put({ explanation: 'approfondita', color: 'b', theme: 'scuro', sound: { enabled: false }, plan: { dailyNew: 12 } });
    await caricaImpostazioni(st);
    expect(impostazioni.value).toMatchObject({ colore: 'b', tema: 'scuro', suoni: false, nuoveAlGiorno: 12, spiegazione: 'approfondita' });
    expect(radice.dataset['tema']).toBe('scuro');
    st.close();
  });

  it('una lettura superata da una scelta non la cancella', async () => {
    const st = await openStorage({ name: 'impostazioni-stato-3' });
    const lettura = caricaImpostazioni(st);
    const scelta = cambia({ minuti: 30 }, async () => st);
    await Promise.all([lettura, scelta]);
    expect(impostazioni.value.minuti).toBe(30);
    st.close();
  });

  it('una scelta non salvata durante la lettura resta, e il resto viene dal profilo', async () => {
    const st = await openStorage({ name: 'impostazioni-stato-4' });
    await st.profile.put({ notation: 'lettere', advanced: { toleranceCp: 40 } });
    const rotto = async () => ({ profile: { get: () => st.profile.get(), put: () => Promise.reject(new Error('pieno')) } });
    const lettura = caricaImpostazioni(st);
    const scelta = cambia({ minuti: 30 }, rotto);
    await lettura;
    expect(await scelta).toBe(false);
    expect(impostazioni.value).toMatchObject({ minuti: 30, notazione: 'lettere', tolleranzaCp: 40, spiegazione: predefinite().spiegazione });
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

describe('«Ripassi» (plan.ripassi)', () => {
  it('predefinito la linea; si scrive senza toccare il resto del programma', () => {
    expect(daProfilo(undefined).ripassi).toBe('linea');
    const p = applicaAlProfilo({ plan: { dailyNew: 7 } } as never, { ripassi: 'posizione' });
    expect(p.plan).toEqual({ dailyNew: 7, ripassi: 'posizione' });
    expect(daProfilo(p as never).ripassi).toBe('posizione');
  });
});
