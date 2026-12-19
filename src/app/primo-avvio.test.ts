import 'fake-indexeddb/auto';
import { describe, expect, it, vi } from 'vitest';
import { MESSAGGI_ERRORE } from '../engine';
import type { StatoMotoreCompleto } from '../engine';
import { openStorage } from '../storage';
import { indicatoreVisibile, osservaAvvisiMotore, percentuale, soglia } from './motore-avvisi';
import {
  CHIAVE_PASSO, CHIAVE_PRIMO_AVVIO, COLORE_PREDEFINITO, LIVELLO_PREDEFINITO, TETTO_MOTORE_MS, attendiConTetto, codaScritture, dimenticaPasso,
  passiPrimoAvvio, passoSalvato, salvaPasso, scelteEffettive, primoAvvioFatto, propostaMotore, prossimoPasso, salvaScelte, schedeLivello, segnaPrimoAvvioFatto,
} from './primo-avvio';

const memoria = () => {
  const d = new Map<string, string>();
  return { getItem: (k: string) => d.get(k) ?? null, setItem: (k: string, v: string) => void d.set(k, v) };
};

describe('passi del primo avvio', () => {
  it('ordine completo con motore e installazione', () => {
    expect(passiPrimoAvvio({ motore: true, installabile: true })).toEqual(['benvenuto', 'livello', 'colore', 'motore', 'installa', 'persistenza']);
  });
  it('senza motore e senza invito a installare i due passi spariscono', () => {
    expect(passiPrimoAvvio({ motore: false, installabile: false })).toEqual(['benvenuto', 'livello', 'colore', 'persistenza']);
  });
  it('prossimo passo: salta quello che non c\u2019è e finisce con null', () => {
    const p = passiPrimoAvvio({ motore: false, installabile: true });
    expect(prossimoPasso(p, 'colore')).toBe('installa');
    expect(prossimoPasso(p, 'persistenza')).toBeNull();
    // Dopo «Scarica» l'invito a installare può sparire: si continua comunque con il passo giusto.
    expect(prossimoPasso(['benvenuto', 'livello', 'colore', 'persistenza'], 'motore')).toBe('persistenza');
  });
  it('il passo del motore compare solo con stato assente e dispositivo idoneo', () => {
    expect(propostaMotore({ stato: 'assente', disponibile: true })).toBe(true);
    for (const stato of ['non-disponibile', 'pronto', 'in-corso'] as const) expect(propostaMotore({ stato, disponibile: true })).toBe(false);
    expect(propostaMotore({ stato: 'assente', disponibile: false })).toBe(false);
  });
  it('5 schede con le fasce dei parametri', () => {
    expect(schedeLivello().map((s) => s.titolo)).toEqual([
      'Livello 1 · fino a 999', 'Livello 2 · 1000-1399', 'Livello 3 · 1400-1799', 'Livello 4 · 1800-2199', 'Livello 5 · 2200 e oltre',
    ]);
  });
});

describe('memoria del primo avvio', () => {
  it('dopo il segno non ricompare', () => {
    const m = memoria();
    expect(primoAvvioFatto(m)).toBe(false);
    segnaPrimoAvvioFatto(m);
    expect(m.getItem(CHIAVE_PRIMO_AVVIO)).toBe('1');
    expect(primoAvvioFatto(m)).toBe(true);
  });
  it('senza memoria non lancia', () => {
    expect(primoAvvioFatto(undefined)).toBe(false);
    expect(() => segnaPrimoAvvioFatto(undefined)).not.toThrow();
  });
});

describe('salvataggio nel profilo', () => {
  it('salva livello e colore e conserva gli altri campi', async () => {
    const st = await openStorage({ name: 'primo-avvio-1' });
    await st.profile.put({ notation: 'lettere' });
    await salvaScelte(st, { livello: 3, colore: 'b' });
    expect(await st.profile.get()).toMatchObject({ level: 3, color: 'b', notation: 'lettere' });
    await salvaScelte(st, { colore: 'entrambi' });
    const p = (await st.profile.get())!;
    expect(p.level).toBe(3);
    expect(p.color).toBeUndefined();
    st.close();
  });
  it('senza scelte non scrive nulla', async () => {
    const st = await openStorage({ name: 'primo-avvio-2' });
    await salvaScelte(st, {});
    expect(await st.profile.get()).toBeUndefined();
    st.close();
  });
});

const base: StatoMotoreCompleto = { stato: 'assente', inCorso: false, pezziPresenti: [], pezziTotali: 5, byteScaricati: 0, byteTotali: 100, disponibile: true };

describe('avvisi del download', () => {
  function prova() {
    let cb: (s: StatoMotoreCompleto) => void = () => undefined;
    const mostra = vi.fn();
    osservaAvvisiMotore({ osserva: (f) => { cb = f; return () => undefined; } }, mostra);
    return { emetti: (p: Partial<StatoMotoreCompleto>) => cb({ ...base, ...p }), mostra };
  }
  it('a fine download mostra «Analisi più forte pronta» una volta sola', () => {
    const { emetti, mostra } = prova();
    emetti({ inCorso: true, stato: 'in-corso', byteScaricati: 50 });
    emetti({ inCorso: false, stato: 'pronto', byteScaricati: 100 });
    emetti({ inCorso: false, stato: 'pronto', byteScaricati: 100 });
    expect(mostra).toHaveBeenCalledTimes(1);
    expect(mostra).toHaveBeenCalledWith('Analisi più forte pronta');
  });
  it('non avvisa se il motore era già pronto', () => {
    const { emetti, mostra } = prova();
    emetti({ stato: 'pronto' });
    expect(mostra).not.toHaveBeenCalled();
  });
  it('un errore mostra la frase di MESSAGGI_ERRORE, una volta', () => {
    const { emetti, mostra } = prova();
    emetti({ errore: 'rete' });
    emetti({ errore: 'rete', byteScaricati: 3 });
    expect(mostra).toHaveBeenCalledTimes(1);
    expect(mostra).toHaveBeenCalledWith(MESSAGGI_ERRORE.rete);
  });
  it('percentuale, soglie e visibilità dell\u2019indicatore', () => {
    expect(percentuale({ ...base, byteScaricati: 49 })).toBe(49);
    expect(percentuale({ ...base, byteTotali: 0 })).toBe(0);
    expect(percentuale({ ...base, stato: 'pronto' })).toBe(100);
    expect([0, 24, 25, 74, 75, 99, 100].map(soglia)).toEqual([0, 0, 25, 50, 75, 75, 100]);
    expect(indicatoreVisibile({ ...base, inCorso: true })).toBe(true);
    expect(indicatoreVisibile({ ...base, stato: 'in-corso' })).toBe(true);
    expect(indicatoreVisibile({ ...base, errore: 'rete' })).toBe(true);
    expect(indicatoreVisibile(base)).toBe(false);
    expect(indicatoreVisibile({ ...base, stato: 'pronto' })).toBe(false);
    expect(indicatoreVisibile({ ...base, stato: 'non-disponibile', errore: 'non-disponibile' })).toBe(false);
  });
});

describe('attesa con tetto sul passo del motore', () => {
  it('se la risposta arriva in tempo la restituisce', async () => {
    await expect(attendiConTetto(Promise.resolve(7), TETTO_MOTORE_MS)).resolves.toBe(7);
  });
  it('se la risposta tarda oltre il tetto, si prosegue senza (undefined)', async () => {
    vi.useFakeTimers();
    try {
      const lenta = new Promise<number>((ok) => setTimeout(() => ok(1), 10_000));
      const r = attendiConTetto(lenta, TETTO_MOTORE_MS);
      let finita = false;
      void r.then(() => { finita = true; });
      await vi.advanceTimersByTimeAsync(TETTO_MOTORE_MS - 1);
      expect(finita).toBe(false); // «Continua» resta in attesa
      await vi.advanceTimersByTimeAsync(2);
      await expect(r).resolves.toBeUndefined();
    } finally {
      vi.useRealTimers();
    }
  });
  it('se la richiesta fallisce non lancia', async () => {
    await expect(attendiConTetto(Promise.reject(new Error('rete')), TETTO_MOTORE_MS)).resolves.toBeUndefined();
  });
});

describe('passo salvato e valori predefiniti', () => {
  const mem = () => {
    const d = new Map<string, string>();
    return { getItem: (k: string) => d.get(k) ?? null, setItem: (k: string, v: string) => void d.set(k, v), removeItem: (k: string) => void d.delete(k), d };
  };
  it('si riparte dal passo salvato; valore sconosciuto o assente = benvenuto', () => {
    const m = mem();
    expect(passoSalvato(m)).toBe('benvenuto');
    salvaPasso('colore', m);
    expect(passoSalvato(m)).toBe('colore');
    m.setItem(CHIAVE_PASSO, 'boh');
    expect(passoSalvato(m)).toBe('benvenuto');
    salvaPasso('livello', m);
    dimenticaPasso(m);
    expect(passoSalvato(m)).toBe('benvenuto');
  });
  it('senza scelte si usano livello 2 e Bianco; con scelte, quelle del profilo', () => {
    expect(LIVELLO_PREDEFINITO).toBe(2);
    expect(COLORE_PREDEFINITO).toBe('w');
    expect(scelteEffettive(undefined)).toEqual({ livello: 2, colore: 'w' });
    expect(scelteEffettive({ level: 4 })).toEqual({ livello: 4, colore: 'w' });
    expect(scelteEffettive({ level: 1, color: 'b' })).toEqual({ livello: 1, colore: 'b' });
  });
  it('la coda esegue le scritture una dopo l\u2019altra anche se una fallisce', async () => {
    const accoda = codaScritture();
    const ordine: string[] = [];
    const a = accoda(async () => { await new Promise((r) => setTimeout(r, 10)); ordine.push('a'); });
    const b = accoda(async () => { ordine.push('b'); throw new Error('x'); });
    const c = accoda(async () => { ordine.push('c'); });
    await a;
    await expect(b).rejects.toThrow();
    await c;
    expect(ordine).toEqual(['a', 'b', 'c']);
  });
});
