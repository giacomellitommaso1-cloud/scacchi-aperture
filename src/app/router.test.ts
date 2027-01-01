import { beforeEach, describe, expect, it, vi } from 'vitest';
import { avviaRouter, eraAutomatica, hashDaRotta, indirizzoRimandato, primoSegmento, ROTTE, rottaCorrente, rottaDaHash, tornaA, vai } from './router';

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

  it('gli indirizzi di prima restano validi', () => {
    for (const r of ['esplora', 'repertorio', 'corso', 'statistiche', 'impostazioni', 'allenamento', 'puzzle']) expect(rottaDaHash(`#/${r}`)).toBe(r);
    expect(rottaDaHash('#/altro')).toBe('personalizza');
    expect(rottaDaHash('#/errori-miei')).toBe('errori-miei');
  });

  describe('nel browser', () => {
    beforeEach(() => {
      window.location.hash = '';
    });
    it.each(['duello/1.abc.3.xyz', 'botta', 'linea', 'errori', 'maestri', 'Duello'])('la schermata rimandata %s porta a Oggi e si ricorda di dirlo', (r) => {
      indirizzoRimandato.value = false;
      window.history.replaceState(null, '', `#/${r}`);
      const stop = avviaRouter();
      expect(rottaCorrente.value).toBe('oggi');
      expect(window.location.hash).toBe('#/oggi');
      expect(indirizzoRimandato.value).toBe(true);
      stop();
    });
    it('un indirizzo solo sbagliato non dice nulla', () => {
      indirizzoRimandato.value = false;
      window.history.replaceState(null, '', '#/boh');
      const stop = avviaRouter();
      expect(rottaCorrente.value).toBe('oggi');
      expect(indirizzoRimandato.value).toBe(false);
      stop();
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
    const clic = () => new MouseEvent('click', { button: 0, cancelable: true });
    it('tornaA: da un indirizzo aperto da fuori sostituisce la voce', () => {
      window.history.replaceState(null, '', '#/serie');
      const stop = avviaRouter();
      const voci = window.history.length;
      const indietro = vi.spyOn(window.history, 'back').mockImplementation(() => undefined);
      const e = clic();
      tornaA(e, 'oggi');
      expect(e.defaultPrevented).toBe(true);
      expect(indietro).not.toHaveBeenCalled();
      expect(window.location.hash).toBe('#/oggi');
      expect(rottaCorrente.value).toBe('oggi');
      expect(window.history.length).toBe(voci);
      indietro.mockRestore();
      stop();
    });
    it('tornaA: arrivando dall’app torna indietro, una volta anche con due tocchi', () => {
      window.history.replaceState(null, '', '#/oggi');
      const stop = avviaRouter();
      // Come fa il browser con un collegamento: voce nuova senza stato, poi `hashchange` (happy-dom non le crea).
      window.history.pushState(null, '', '#/serie');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      const indietro = vi.spyOn(window.history, 'back').mockImplementation(() => undefined);
      tornaA(clic(), 'oggi');
      tornaA(clic(), 'oggi');
      expect(indietro).toHaveBeenCalledTimes(1);
      window.dispatchEvent(new PopStateEvent('popstate'));
      indietro.mockRestore();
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
