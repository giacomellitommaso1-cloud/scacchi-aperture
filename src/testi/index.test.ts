import { afterAll, describe, expect, it as prova } from 'vitest';
import { caricaLingua, testo } from '.';

afterAll(() => caricaLingua('it'));

describe('testo', () => {
  prova('sostituisce i segnaposto e sceglie il singolare', async () => {
    await caricaLingua('it');
    expect(testo('comune.min', { n: 4 })).toBe('4 min');
    expect(testo('oggi.giorni', { n: 1 })).toBe('giorno');
    expect(testo('oggi.giorni', { n: 3 })).toBe('giorni');
  });

  prova('cambia lingua e <html lang>', async () => {
    expect(await caricaLingua('en')).toBe(true);
    expect(testo('comune.avanti')).toBe('Next');
    expect(document.documentElement.lang).toBe('en');
  });

  prova('tra due richieste vince l’ultima', async () => {
    await Promise.all([caricaLingua('en'), caricaLingua('it')]);
    expect(testo('comune.avanti')).toBe('Avanti');
  });
});
