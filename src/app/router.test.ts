import { beforeEach, describe, expect, it } from 'vitest';
import { avviaRouter, hashDaRotta, ROTTE, rottaCorrente, rottaDaHash, vai } from './router';

describe('router con #', () => {
  it('riconosce ogni rotta nota', () => {
    for (const r of ROTTE) expect(rottaDaHash(`#/${r}`)).toBe(r);
  });
  it('indirizzo sconosciuto o vuoto porta a Oggi', () => {
    expect(rottaDaHash('')).toBe('oggi');
    expect(rottaDaHash('#')).toBe('oggi');
    expect(rottaDaHash('#/boh')).toBe('oggi');
    expect(rottaDaHash('#/__proto__')).toBe('oggi');
  });
  it('ignora maiuscole, parti successive e parametri', () => {
    expect(rottaDaHash('#/Esplora')).toBe('esplora');
    expect(rottaDaHash('#/puzzle/123')).toBe('puzzle');
    expect(rottaDaHash('#/corso?x=1')).toBe('corso');
    expect(rottaDaHash('#esplora')).toBe('esplora');
  });
  it('hashDaRotta è l\'inverso', () => {
    expect(hashDaRotta('statistiche')).toBe('#/statistiche');
  });

  describe('nel browser', () => {
    beforeEach(() => {
      window.location.hash = '';
    });
    it('segue hashchange e vai()', async () => {
      const stop = avviaRouter();
      expect(rottaCorrente.value).toBe('oggi');
      vai('puzzle');
      await new Promise((r) => setTimeout(r, 20));
      expect(window.location.hash).toBe('#/puzzle');
      expect(rottaCorrente.value).toBe('puzzle');
      vai('altro', true);
      expect(rottaCorrente.value).toBe('altro');
      stop();
    });
  });
});
