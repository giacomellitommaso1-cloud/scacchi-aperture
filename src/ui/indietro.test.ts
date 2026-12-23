// Tasto Indietro e strati sovrapposti: uno alla volta, nessuna voce lasciata indietro. Cronologia finta (happy-dom non la percorre).
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type * as Modulo from './indietro';

let voci: unknown[] = [];
let ora = 0;
let indietro: typeof Modulo;
/** Come il browser: il ritorno è asincrono e poi arriva `popstate`. */
const back = () => setTimeout(() => {
  if (ora === 0) return;
  ora--;
  window.dispatchEvent(new Event('popstate'));
}, 0);
const aspetta = () => new Promise((r) => setTimeout(r, 15));

beforeEach(async () => {
  voci = [null];
  ora = 0;
  Object.defineProperty(window, 'history', {
    configurable: true,
    value: {
      get state() { return voci[ora]; },
      pushState(s: unknown) { voci = [...voci.slice(0, ora + 1), s]; ora++; },
      replaceState(s: unknown) { voci[ora] = s; },
      back,
    },
  });
  vi.resetModules();
  indietro = await import('./indietro');
});

describe('apriStrato', () => {
  it('Indietro chiude solo lo strato in cima', async () => {
    const sotto = vi.fn();
    const sopra = vi.fn();
    indietro.apriStrato(sotto);
    indietro.apriStrato(sopra);
    back();
    await aspetta();
    expect(sopra).toHaveBeenCalledTimes(1);
    expect(sotto).not.toHaveBeenCalled();
    back();
    await aspetta();
    expect(sotto).toHaveBeenCalledTimes(1);
    expect(ora).toBe(0);
  });

  it('chiusi in altro modo, in qualunque ordine: si torna alla voce di partenza', async () => {
    const a = indietro.apriStrato(() => {});
    const b = indietro.apriStrato(() => {});
    a();
    b();
    await aspetta();
    expect(ora).toBe(0);
  });

  it('uno prende il posto di un altro: il nuovo resta aperto', async () => {
    const chiudi = vi.fn();
    indietro.apriStrato(() => {})();
    indietro.apriStrato(chiudi);
    await aspetta();
    expect(chiudi).not.toHaveBeenCalled();
    expect(ora).toBe(1);
  });

  it('aperto mentre un ritorno è in corso: non viene chiuso da quel ritorno', async () => {
    const lascia = indietro.apriStrato(() => {});
    lascia();
    await Promise.resolve(); // parte `history.back`
    const chiudi = vi.fn();
    indietro.apriStrato(chiudi);
    await aspetta();
    expect(chiudi).not.toHaveBeenCalled();
    expect(ora).toBe(1);
  });

  it('`poi` parte quando la voce è stata lasciata', async () => {
    let dove = -1;
    indietro.apriStrato(() => {})(() => { dove = ora; });
    await aspetta();
    expect(dove).toBe(0);
  });

  it('dopo una ricarica la voce rimasta si lascia', async () => {
    voci = [null, { strato: 5 }];
    ora = 1;
    indietro.avviaIndietro();
    await aspetta();
    expect(ora).toBe(0);
  });

  it('il browser risponde tardi: non si torna indietro due volte', async () => {
    voci = [null, null, { strato: 5 }];
    ora = 2;
    let risposte = 0;
    window.history.back = () => { risposte++; };
    vi.useFakeTimers();
    try {
      indietro.avviaIndietro();
      vi.advanceTimersByTime(1500);
      indietro.avviaIndietro();
      expect(risposte).toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });
});
