import { describe, expect, it } from 'vitest';
import { applicaAlProfilo, daProfilo } from './impostazioni';
import { conPreferenze, leggiPreferenza, leggiPreferenze } from './preferenze';
import type { Profile } from '../core/model/types';

const profilo = (p: Partial<Profile>): Profile => ({ id: 'profile', createdAt: 'x', updatedAt: 'x', deleted: false, ...p }) as Profile;

describe('preferenze', () => {
  it('senza profilo valgono i predefiniti', () => {
    expect(leggiPreferenze(undefined)).toEqual({
      oggi: 'pulita', colori: 'registro', maestro: 'bruno', allenamento: 'maestro-sopra', momento: null, lingua: 'it', voce: 'spenta',
    });
  });
  it('un valore sconosciuto vale il predefinito e resta nel profilo, come le chiavi sconosciute', () => {
    const p = profilo({ prefs: { maestro: 'drago', futuro: 'sì' } });
    expect(leggiPreferenza(p, 'maestro')).toBe('bruno');
    const dopo = applicaAlProfilo(p, { modello: 'completa', allenamento: 'maestro-sotto' });
    expect(dopo.prefs).toEqual({ maestro: 'drago', futuro: 'sì', oggi: 'completa', allenamento: 'maestro-sotto' });
    expect(conPreferenze(dopo.prefs, { momento: null }).futuro).toBe('sì');
  });
  it('lo stile di scacchiera della versione 1 diventa la raccolta di colori', () => {
    expect(leggiPreferenza(profilo({ boardStyle: 'classico' }), 'colori')).toBe('legno');
    expect(leggiPreferenza(profilo({ boardStyle: 'classico', prefs: { colori: 'circolo' } }), 'colori')).toBe('circolo');
  });
  it('i riquadri si salvano e «Ripristina» li toglie', () => {
    const riquadri = [{ id: 'nuovo-domani', on: true }, { id: 'sfida', on: false }];
    const con = profilo({ ...applicaAlProfilo(undefined, { riquadri, modello: 'mia' }) });
    expect(daProfilo(con).riquadri).toEqual(riquadri);
    expect(daProfilo(con).modello).toBe('mia');
    expect('oggi' in applicaAlProfilo(con, { riquadri: null, modello: 'pulita' })).toBe(false);
  });
});
