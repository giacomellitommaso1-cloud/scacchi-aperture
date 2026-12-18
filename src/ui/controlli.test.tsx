// Test di interruttore, casella, ricerca, sezione comprimibile, dialogo, foglio inferiore e toast (V1-035). Testi di prova.
import { render } from 'preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useState } from 'preact/hooks';
import { CampoRicerca, Casella, Comprimibile, Interruttore } from './Controlli';
import { AreaToast, Dialogo, FoglioInferiore } from './Sovrapposti';
import { DURATA_TOAST_MS, messaggiToast, mostraToast } from './toast';

const montati: HTMLElement[] = [];
const montato = (v: preact.VNode) => {
  const c = document.createElement('div');
  document.body.append(c);
  montati.push(c);
  render(v, c);
  return c;
};
// Gli effetti di Preact partono dopo il disegno (rAF): si lascia un po' di tempo.
const aspetta = () => new Promise<void>((r) => setTimeout(r, 100));
const tasto = (key: string, init: KeyboardEventInit = {}) =>
  (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init }));

afterEach(async () => {
  vi.useRealTimers();
  for (const c of montati.splice(0)) {
    render(null, c);
    c.remove();
  }
  await aspetta(); // Preact 11 esegue le pulizie degli effetti dopo il disegno: si lasciano finire prima del test seguente.
  messaggiToast.value = [];
  vi.useRealTimers();
  document.body.style.overflow = '';
});

describe('interruttore', () => {
  it('role switch con nome, stato «Attivo/Spento» e cambio al tocco', async () => {
    const Prova = () => {
      const [v, setV] = useState(false);
      return <Interruttore acceso={v} onCambia={setV} etichetta="Suoni" descrizione="Esempio" />;
    };
    const c = montato(<Prova />);
    const b = c.querySelector<HTMLButtonElement>('[role=switch]')!;
    expect(b.getAttribute('aria-checked')).toBe('false');
    expect(c.querySelector('.interruttore-stato')!.textContent).toBe('Spento');
    expect(b.querySelector('.interruttore-nome')!.textContent).toBe('Suoni');
    b.click();
    await aspetta();
    expect(b.getAttribute('aria-checked')).toBe('true');
    expect(c.querySelector('.interruttore-stato')!.textContent).toBe('Attivo');
  });
  it('disabilitato: aria-disabled e nessun cambio', () => {
    const onCambia = vi.fn();
    const c = montato(<Interruttore acceso={false} onCambia={onCambia} etichetta="Prova" disabilitato />);
    const b = c.querySelector<HTMLButtonElement>('[role=switch]')!;
    expect(b.getAttribute('aria-disabled')).toBe('true');
    b.click();
    expect(onCambia).not.toHaveBeenCalled();
  });
});

describe('casella di scelta', () => {
  it('è un vero checkbox dentro un\'etichetta: il tocco sul testo cambia il valore', () => {
    const onCambia = vi.fn();
    const c = montato(<Casella selezionata={false} onCambia={onCambia}>Esempio</Casella>);
    const input = c.querySelector<HTMLInputElement>('input[type=checkbox]')!;
    expect(c.querySelector('label')!.contains(input)).toBe(true);
    c.querySelector<HTMLElement>('.casella-testo')!.click();
    expect(onCambia).toHaveBeenCalledWith(true);
  });
});

describe('campo di ricerca', () => {
  it('ha nome accessibile, scrive, «Cancella» e Esc svuotano', () => {
    const Prova = () => {
      const [v, setV] = useState('');
      return <CampoRicerca valore={v} onCambia={setV} etichetta="Cerca un esempio" />;
    };
    const c = montato(<Prova />);
    const campo = c.querySelector<HTMLInputElement>('input[type=search]')!;
    expect(campo.getAttribute('aria-label')).toBe('Cerca un esempio');
    expect(c.querySelector('[role=search]')).not.toBeNull();
    expect(c.querySelector('.ricerca-cancella')).toBeNull();
    campo.value = 'abc';
    campo.dispatchEvent(new Event('input', { bubbles: true }));
    return aspetta().then(async () => {
      const x = c.querySelector<HTMLButtonElement>('.ricerca-cancella')!;
      expect(x.getAttribute('aria-label')).toBe('Cancella la ricerca');
      x.click();
      await aspetta();
      expect(campo.value).toBe('');
      campo.value = 'z';
      campo.dispatchEvent(new Event('input', { bubbles: true }));
      await aspetta();
      campo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await aspetta();
      expect(campo.value).toBe('');
    });
  });
});

describe('sezione comprimibile', () => {
  it('aria-expanded, contenuto nascosto da chiusa', async () => {
    const c = montato(<Comprimibile titolo="Avanzate"><p>Dentro</p></Comprimibile>);
    const b = c.querySelector<HTMLButtonElement>('button')!;
    const corpo = c.querySelector<HTMLElement>('.comprimibile-corpo')!;
    expect(b.getAttribute('aria-expanded')).toBe('false');
    expect(corpo.hidden).toBe(true);
    expect(b.getAttribute('aria-controls')).toBe(corpo.id);
    b.click();
    await aspetta();
    expect(b.getAttribute('aria-expanded')).toBe('true');
    expect(corpo.hidden).toBe(false);
    expect(c.querySelector('h3')!.contains(b)).toBe(true);
  });
});

describe('dialogo di conferma', () => {
  const Dlg = (p: { aperto: boolean; onConferma?: () => void; onAnnulla?: () => void; pericolo?: boolean }) => (
    <Dialogo aperto={p.aperto} titolo="Titolo" frase="Una frase." etichettaConferma="Cancella" pericolo={p.pericolo} onConferma={p.onConferma ?? (() => undefined)} onAnnulla={p.onAnnulla ?? (() => undefined)} />
  );
  it('chiuso: niente nel DOM. Aperto: alertdialog con titolo e frase collegati, fuoco su «Annulla»', async () => {
    const c = montato(<Dlg aperto={false} />);
    expect(document.querySelector('[role=alertdialog]')).toBeNull();
    render(<Dlg aperto />, c);
    await aspetta();
    const d = c.querySelector<HTMLElement>('[role=alertdialog]')!;
    expect(d.getAttribute('aria-modal')).toBe('true');
    expect(d.querySelector('#' + CSS.escape(d.getAttribute('aria-labelledby')!))!.textContent).toBe('Titolo');
    expect(d.querySelector('#' + CSS.escape(d.getAttribute('aria-describedby')!))!.textContent).toBe('Una frase.');
    expect((document.activeElement as HTMLElement).textContent).toBe('Annulla');
    expect(document.body.style.overflow).toBe('hidden');
  });
  it('il fuoco resta dentro (Tab e Maiusc+Tab), Esc annulla, la conferma è a destra', async () => {
    const onAnnulla = vi.fn();
    const c = montato(<Dlg aperto onAnnulla={onAnnulla} />);
    await aspetta();
    const pulsanti = [...c.querySelectorAll<HTMLButtonElement>('button')];
    expect(pulsanti.map((b) => b.textContent)).toEqual(['Annulla', 'Cancella']);
    pulsanti[1]!.focus();
    tasto('Tab');
    expect(document.activeElement).toBe(pulsanti[0]);
    tasto('Tab', { shiftKey: true });
    expect(document.activeElement).toBe(pulsanti[1]);
    tasto('Escape');
    expect(onAnnulla).toHaveBeenCalledTimes(1);
  });
  it('chiudendo, il fuoco torna dov\'era e lo scorrimento si sblocca; il tocco sul velo annulla', async () => {
    const apri = document.createElement('button');
    document.body.append(apri);
    apri.focus();
    expect(document.activeElement).toBe(apri);
    const onAnnulla = vi.fn();
    const c = montato(<Dlg aperto onAnnulla={onAnnulla} />);
    await aspetta();
    c.querySelector<HTMLElement>('.velo')!.click();
    expect(onAnnulla).toHaveBeenCalledTimes(1);
    render(<Dlg aperto={false} />, c);
    await aspetta();
    expect(document.activeElement).toBe(apri);
    expect(document.body.style.overflow).toBe('');
    apri.remove();
  });
  it('conferma e pericolo', async () => {
    const onConferma = vi.fn();
    const c = montato(<Dlg aperto pericolo onConferma={onConferma} />);
    await aspetta();
    const b = c.querySelectorAll<HTMLButtonElement>('button')[1]!;
    expect(b.classList.contains('pulsante-pericolo')).toBe(true);
    b.click();
    expect(onConferma).toHaveBeenCalledTimes(1);
  });
});

describe('foglio inferiore', () => {
  it('dialogo con titolo, «Chiudi» con il fuoco iniziale, Esc chiude', async () => {
    const onChiudi = vi.fn();
    const c = montato(<FoglioInferiore aperto titolo="Filtri" onChiudi={onChiudi}><button type="button">Dentro</button></FoglioInferiore>);
    await aspetta();
    const f = c.querySelector<HTMLElement>('[role=dialog]')!;
    expect(f.getAttribute('aria-modal')).toBe('true');
    expect(f.querySelector('#' + CSS.escape(f.getAttribute('aria-labelledby')!))!.textContent).toBe('Filtri');
    expect((document.activeElement as HTMLElement).getAttribute('aria-label')).toBe('Chiudi');
    tasto('Tab', { shiftKey: true });
    expect((document.activeElement as HTMLElement).textContent).toBe('Dentro');
    tasto('Escape');
    expect(onChiudi).toHaveBeenCalledTimes(1);
  });
  it('trascinando la maniglia in basso oltre la soglia chiude; poco, no', async () => {
    const onChiudi = vi.fn();
    const c = montato(<FoglioInferiore aperto titolo="Filtri" onChiudi={onChiudi}>x</FoglioInferiore>);
    await aspetta();
    const m = c.querySelector<HTMLElement>('.foglio-maniglia')!;
    const ev = (tipo: string, y: number) => {
      const e = new Event(tipo, { bubbles: true });
      Object.assign(e, { clientY: y, pointerId: 1 });
      m.dispatchEvent(e);
    };
    ev('pointerdown', 100);
    ev('pointermove', 130);
    ev('pointerup', 130);
    expect(onChiudi).not.toHaveBeenCalled();
    ev('pointerdown', 100);
    ev('pointermove', 220);
    ev('pointerup', 220);
    expect(onChiudi).toHaveBeenCalledTimes(1);
  });
  it('chiuso: niente nel DOM', () => {
    montato(<FoglioInferiore aperto={false} titolo="x" onChiudi={() => undefined}>x</FoglioInferiore>);
    expect(document.querySelector('.foglio')).toBeNull();
  });
});

describe('toast', () => {
  it('l\'area è sempre presente con aria-live; l\'avviso sparisce dopo 3 secondi', async () => {
    vi.useFakeTimers();
    const c = montato(<AreaToast />);
    const area = c.querySelector('.toast-area')!;
    expect(area.getAttribute('role')).toBe('status');
    expect(area.getAttribute('aria-live')).toBe('polite');
    mostraToast('Fatto.');
    await vi.advanceTimersByTimeAsync(0);
    expect(area.textContent).toBe('Fatto.');
    await vi.advanceTimersByTimeAsync(DURATA_TOAST_MS - 1);
    expect(area.textContent).toBe('Fatto.');
    await vi.advanceTimersByTimeAsync(2);
    expect(area.textContent).toBe('');
  });
  it('al massimo tre avvisi insieme; si può togliere uno subito', () => {
    vi.useFakeTimers();
    for (let i = 0; i < 5; i++) mostraToast(`n${i}`);
    expect(messaggiToast.value.map((m) => m.testo)).toEqual(['n2', 'n3', 'n4']);
    const togli = mostraToast('x');
    togli();
    expect(messaggiToast.value.map((m) => m.testo)).toEqual(['n3', 'n4']);
  });
});
