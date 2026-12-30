// Il pezzo della lingua non arriva: l'app resta leggibile e riprova, con una ricarica sola (H21b punto 3).
import { afterEach, describe, expect, it, vi } from 'vitest';
import { avviaLingua, CHIAVE_RICARICA } from './lingua-avvio';

const inLinea = (si: boolean) => vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(si);

afterEach(() => {
  sessionStorage.clear();
  localStorage.clear();
  vi.restoreAllMocks();
  vi.doUnmock('../testi/en');
});

describe('lingua che non arriva', () => {
  it('con l’inglese scelto e il suo pezzo perso restano i testi italiani', async () => {
    vi.resetModules();
    vi.doMock('../testi/en', () => { throw new Error('pezzo perso'); });
    localStorage.setItem('scacchi-aperture:lingua', 'en');
    const testi = await import('../testi');
    expect(await testi.caricaLingua('en')).toBe(false);
    expect(testi.testo('comune.avanti')).toBe('Avanti');
    expect(testi.linguaAttiva.value).toBe('it');
    expect(document.documentElement.lang).toBe('it');
  });

  it('ricarica una volta sola, poi basta; riuscendo si azzera', async () => {
    inLinea(true);
    const ricarica = vi.fn();
    await avviaLingua('en', async () => false, ricarica);
    await avviaLingua('en', async () => false, ricarica);
    expect(ricarica).toHaveBeenCalledTimes(1);
    await avviaLingua('en', async () => true, ricarica);
    expect(sessionStorage.getItem(CHIAVE_RICARICA)).toBeNull();
  });

  it('senza rete non ricarica: riprova quando torna', async () => {
    inLinea(false);
    const ricarica = vi.fn();
    const carica = vi.fn(async () => false);
    await avviaLingua('en', carica, ricarica);
    window.dispatchEvent(new Event('online'));
    window.dispatchEvent(new Event('online'));
    expect(carica).toHaveBeenCalledTimes(2);
    expect(ricarica).not.toHaveBeenCalled();
  });
});
