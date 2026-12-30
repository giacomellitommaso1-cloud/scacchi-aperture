import { beforeEach, describe, expect, it } from 'vitest';
import { avviaRouter, eraAutomatica, hashDaRotta, primoSegmento, ROTTE, rottaCorrente, rottaDaHash, vai } from './router';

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

  it('primoSegmento è unico per hash, maiuscole e parametri', () => {
    expect(primoSegmento('#/Puzzle/12?x=1')).toBe('puzzle');
    expect(primoSegmento('#')).toBe('');
  });

  it('gli indirizzi di prima restano validi; il duello tiene il suo codice', () => {
    for (const r of ['esplora', 'repertorio', 'corso', 'statistiche', 'impostazioni', 'allenamento', 'puzzle']) expect(rottaDaHash(`#/${r}`)).toBe(r);
    expect(rottaDaHash('#/altro')).toBe('personalizza');
    expect(rottaDaHash('#/duello/1.abc.3.xyz')).toBe('duello');
    expect(rottaDaHash('#/errori-miei')).toBe('errori-miei');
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
      vai('palestra', true);
      expect(rottaCorrente.value).toBe('palestra');
      stop();
    });
    it('indirizzo sconosciuto: reindirizzamento automatico, letto una sola volta', () => {
      window.location.hash = '#/boh';
      const stop = avviaRouter();
      expect(window.location.hash).toBe('#/oggi');
      expect(eraAutomatica('oggi')).toBe(true);
      expect(eraAutomatica('oggi')).toBe(false);
      stop();
    });
  });
});
