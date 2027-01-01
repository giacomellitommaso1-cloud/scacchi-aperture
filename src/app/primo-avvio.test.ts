import 'fake-indexeddb/auto';
import { describe, expect, it, vi } from 'vitest';
import { MESSAGGI_ERRORE } from '../engine';
import type { StatoMotoreCompleto } from '../engine';
import { openStorage, StorageError } from '../storage';
import { toStorageError } from '../storage/errors';
import { indicatoreVisibile, osservaAvvisiMotore, percentuale, soglia } from './motore-avvisi';
import {
  CHIAVE_PASSO, CHIAVE_PRIMO_AVVIO, DURATA_DUELLO_MS, cercaProgressi, COLORE_PREDEFINITO, attendiConTetto, codaScritture, dimenticaDuello, dimenticaPasso, duelloInAttesa,
  eDuello, haProgressi, passiPrimoAvvio, passoSalvato, salvaDuello, salvaPasso, scelteEffettive, primoAvvioFatto, prossimoPasso,
  segnaPrimoAvvioFatto,
} from './primo-avvio';

const memoria = () => {
  const d = new Map<string, string>();
  return { getItem: (k: string) => d.get(k) ?? null, setItem: (k: string, v: string) => void d.set(k, v) };
};

describe('passi del primo avvio', () => {
  it('ordine, con e senza invito a installare', () => {
    expect(passiPrimoAvvio({ installabile: true })).toEqual(['benvenuto', 'apertura', 'tempo', 'installa', 'archivio']);
    expect(passiPrimoAvvio({ installabile: false })).toEqual(['benvenuto', 'apertura', 'tempo', 'archivio']);
  });
  it('prossimo passo: salta quello che non c\u2019è e finisce con null', () => {
    const p = passiPrimoAvvio({ installabile: false });
    expect(prossimoPasso(p, 'tempo')).toBe('archivio');
    expect(prossimoPasso(p, 'installa')).toBe('archivio');
    expect(prossimoPasso(p, 'archivio')).toBeNull();
  });
});

describe('chi ha progressi e il link di un duello', () => {
  const vuoto = { list: () => Promise.resolve([]) };
  const tutti = { cards: vuoto, reviews: vuoto, repertoires: vuoto, puzzleAttempts: vuoto, courseProgress: vuoto };
  it('basta una cosa studiata per non rivedere il primo avvio', async () => {
    await expect(haProgressi(tutti as never)).resolves.toBe(false);
    for (const chiave of Object.keys(tutti)) {
      await expect(haProgressi({ ...tutti, [chiave]: { list: () => Promise.resolve([{}]) } } as never)).resolves.toBe(true);
    }
  });
  it('riconosce e ricorda solo i link dei duelli', () => {
    const d = new Map<string, string>();
    const m = { getItem: (k: string) => d.get(k) ?? null, setItem: (k: string, v: string) => void d.set(k, v), removeItem: (k: string) => void d.delete(k) };
    expect(eDuello('#/duello/1.a.3.b.c.4.d')).toBe(true);
    for (const h of ['', '#/duello', '#/duello/', '#/oggi']) expect(eDuello(h), h).toBe(false);
    salvaDuello('#/duello/1.x', m);
    expect(duelloInAttesa(m)).toBe('#/duello/1.x');
    dimenticaDuello(m);
    expect(duelloInAttesa(m)).toBeNull();
    salvaDuello('https://altrove', m);
    expect(duelloInAttesa(m)).toBeNull();
  });
  it('il link di un duello scade dopo 24 ore', () => {
    const m = memoria();
    salvaDuello('#/duello/1.x', m, 1000);
    expect(duelloInAttesa(m, 1000 + DURATA_DUELLO_MS - 1)).toBe('#/duello/1.x');
    expect(duelloInAttesa(m, 1000 + DURATA_DUELLO_MS)).toBeNull();
  });
  it('un archivio lento si aspetta; se non si legge non si dice «nessun progresso»', async () => {
    const vuoto = { list: () => Promise.resolve([]) };
    const pieno = { cards: vuoto, reviews: vuoto, repertoires: { list: () => Promise.resolve([{}]) }, puzzleAttempts: vuoto, courseProgress: vuoto } as never;
    vi.useFakeTimers();
    try {
      const r = cercaProgressi(() => new Promise((ok) => setTimeout(() => ok(pieno), 60_000)));
      await vi.advanceTimersByTimeAsync(60_000);
      await expect(r).resolves.toBe('si');
    } finally {
      vi.useRealTimers();
    }
    await expect(cercaProgressi(() => Promise.reject(new StorageError('bloccata')))).resolves.toBe('incerto');
    await expect(cercaProgressi(() => Promise.reject(new StorageError('non-disponibile')))).resolves.toBe('no');
  });
  it.each(['UnknownError', 'InvalidStateError'])('un %s passeggero all’apertura si riprova; se resta, non si dice «no»', async (nome) => {
    const vuoto = { list: () => Promise.resolve([]) };
    const pieno = { cards: vuoto, reviews: vuoto, repertoires: { list: () => Promise.resolve([{}]) }, puzzleAttempts: vuoto, courseProgress: vuoto } as never;
    const guasto = () => toStorageError(new DOMException('x', nome), { opening: true });
    let volte = 0;
    await expect(cercaProgressi(() => (++volte < 3 ? Promise.reject(guasto()) : Promise.resolve(pieno)))).resolves.toBe('si');
    await expect(cercaProgressi(() => Promise.reject(guasto()))).resolves.toBe('incerto');
  });
  it('salvataggio vietato dal browser: «no» subito', async () => {
    let volte = 0;
    const vietato = () => { volte++; return Promise.reject(toStorageError(new DOMException('x', 'SecurityError'), { opening: true })); };
    await expect(cercaProgressi(vietato)).resolves.toBe('no');
    expect(volte).toBe(1);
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

describe('attesa con tetto', () => {
  const TETTO = 2000;
  it('se la risposta arriva in tempo la restituisce', async () => {
    await expect(attendiConTetto(Promise.resolve(7), TETTO)).resolves.toBe(7);
  });
  it('se la risposta tarda oltre il tetto, si prosegue senza (undefined)', async () => {
    vi.useFakeTimers();
    try {
      const lenta = new Promise<number>((ok) => setTimeout(() => ok(1), 10_000));
      const r = attendiConTetto(lenta, TETTO);
      let finita = false;
      void r.then(() => { finita = true; });
      await vi.advanceTimersByTimeAsync(TETTO - 1);
      expect(finita).toBe(false); // «Continua» resta in attesa
      await vi.advanceTimersByTimeAsync(2);
      await expect(r).resolves.toBeUndefined();
    } finally {
      vi.useRealTimers();
    }
  });
  it('se la richiesta fallisce non lancia', async () => {
    await expect(attendiConTetto(Promise.reject(new Error('rete')), TETTO)).resolves.toBeUndefined();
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
    salvaPasso('tempo', m);
    expect(passoSalvato(m)).toBe('tempo');
    m.setItem(CHIAVE_PASSO, 'boh');
    expect(passoSalvato(m)).toBe('benvenuto');
    salvaPasso('archivio', m);
    dimenticaPasso(m);
    expect(passoSalvato(m)).toBe('benvenuto');
  });
  it('i passi di una versione precedente riprendono dalla scelta dell’apertura', () => {
    const m = mem();
    for (const v of ['livello', 'colore', 'motore', 'persistenza']) {
      m.setItem(CHIAVE_PASSO, v);
      expect(passoSalvato(m), v).toBe('apertura');
    }
  });
  it('senza scelte si usa il Bianco; con la scelta, quella del profilo', () => {
    expect(COLORE_PREDEFINITO).toBe('w');
    expect(scelteEffettive(undefined)).toEqual({ colore: 'w' });
    expect(scelteEffettive({ color: 'b' })).toEqual({ colore: 'b' });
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
