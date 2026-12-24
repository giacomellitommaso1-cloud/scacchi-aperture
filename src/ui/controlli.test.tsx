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
    // Prima si lascia la voce di cronologia del dialogo, poi parte l'azione (V1-041).
    await vi.waitFor(() => expect(onConferma).toHaveBeenCalledTimes(1));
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

const muoviSopra = (area: Element, x: number) =>
  area.querySelector('.toast')!.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: x, clientY: 5 }));

describe('rifiniture di V1-038 (revisione e collaudo di V1-035)', () => {
  it('interruttore: aria-labelledby punta solo al nome, la descrizione resta in aria-describedby', () => {
    const c = montato(<Interruttore acceso={false} onCambia={() => undefined} etichetta="Suoni" descrizione="Esempio" />);
    const b = c.querySelector('[role=switch]')!;
    expect(c.querySelector('#' + CSS.escape(b.getAttribute('aria-labelledby')!))!.textContent).toBe('Suoni');
    expect(c.querySelector('#' + CSS.escape(b.getAttribute('aria-describedby')!))!.textContent).toBe('Esempio');
  });

  it('dialogo sopra un foglio: Esc chiude solo il dialogo, poi il foglio', async () => {
    let foglio = true;
    let dialogo = true;
    const Prova = () => {
      const [f, setF] = useState(true);
      const [d, setD] = useState(true);
      foglio = f; dialogo = d;
      return (
        <>
          <FoglioInferiore aperto={f} titolo="Foglio" onChiudi={() => setF(false)}><button type="button">Dentro</button></FoglioInferiore>
          <Dialogo aperto={d} titolo="Dialogo" frase="Prova" etichettaConferma="Ok" onConferma={() => setD(false)} onAnnulla={() => setD(false)} />
        </>
      );
    };
    montato(<Prova />);
    await aspetta();
    tasto('Escape');
    await aspetta();
    expect(dialogo).toBe(false);
    expect(foglio).toBe(true);
    tasto('Escape');
    await aspetta();
    expect(foglio).toBe(false);
  });

  it('campo di ricerca dentro un foglio: Esc svuota prima il campo, poi chiude', async () => {
    let chiuso = false;
    const Prova = () => {
      const [v, setV] = useState('abc');
      return <FoglioInferiore aperto titolo="Cerca" onChiudi={() => { chiuso = true; }}><CampoRicerca valore={v} onCambia={setV} etichetta="Cerca" /></FoglioInferiore>;
    };
    const c = montato(<Prova />);
    await aspetta();
    const campo = c.querySelector('input')!;
    campo.focus();
    campo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    await aspetta();
    expect(campo.value).toBe('');
    expect(chiuso).toBe(false);
    campo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    await aspetta();
    expect(chiuso).toBe(true);
  });

  it('velo: una selezione di testo trascinata fuori dal dialogo non lo chiude, un clic vero sì', async () => {
    let chiuso = 0;
    const c = montato(<Dialogo aperto titolo="Dialogo" frase="Prova" etichettaConferma="Ok" onConferma={() => undefined} onAnnulla={() => { chiuso++; }} />);
    await aspetta();
    const velo = c.querySelector('.velo')!;
    const dentro = c.querySelector('.dialogo')!;
    dentro.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    velo.dispatchEvent(new MouseEvent('click', { bubbles: true })); // il rilascio cade sul velo, ma la pressione era dentro
    expect(chiuso).toBe(0);
    velo.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    velo.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    velo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(chiuso).toBe(1);
  });

  it('velo: pressione sul velo, trascinamento e rilascio dentro il dialogo non chiude', async () => {
    let chiuso = 0;
    const c = montato(<Dialogo aperto titolo="Dialogo" frase="Prova" etichettaConferma="Ok" onConferma={() => undefined} onAnnulla={() => { chiuso++; }} />);
    await aspetta();
    const velo = c.querySelector('.velo')!;
    const dentro = c.querySelector('.dialogo')!;
    velo.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    dentro.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    velo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(chiuso).toBe(0);
    velo.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    velo.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    velo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(chiuso).toBe(1);
  });

  it('velo: una pressione annullata o rilasciata fuori non lascia il velo «armato»', async () => {
    let chiuso = 0;
    const c = montato(<Dialogo aperto titolo="Dialogo" frase="Prova" etichettaConferma="Ok" onConferma={() => undefined} onAnnulla={() => { chiuso++; }} />);
    await aspetta();
    const velo = c.querySelector('.velo')!;
    velo.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    velo.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true }));
    velo.dispatchEvent(new MouseEvent('click', { bubbles: true })); // clic sintetico senza pressione valida: conta il bersaglio
    expect(chiuso).toBe(1);
    // Pressione sul velo, rilascio fuori (nessun pointerup sul velo): poi un clic sul dialogo non chiude
    const dentro = c.querySelector('.dialogo')!;
    velo.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    dentro.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    dentro.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(chiuso).toBe(1);
    // Pressione sul velo e nessun rilascio visto (fuori dalla finestra): un clic sintetico successivo, dopo una nuova pressione dentro, non chiude
    velo.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    dentro.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    velo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(chiuso).toBe(1);
  });

  it('scorrimento: due pannelli chiusi fuori ordine lasciano lo scorrimento com\'era', async () => {
    document.body.style.overflow = '';
    const c1 = montato(<Dialogo aperto titolo="A" frase="a" etichettaConferma="Ok" onConferma={() => undefined} onAnnulla={() => undefined} />);
    const c2 = montato(<Dialogo aperto titolo="B" frase="b" etichettaConferma="Ok" onConferma={() => undefined} onAnnulla={() => undefined} />);
    await aspetta();
    expect(document.body.style.overflow).toBe('hidden');
    render(null, c1);
    await aspetta();
    expect(document.body.style.overflow).toBe('hidden');
    render(null, c2);
    await aspetta();
    expect(document.body.style.overflow).toBe('');
  });

  it('toast: il tempo riparte solo quando puntatore e fuoco se ne sono andati', async () => {
    vi.useFakeTimers();
    mostraToast('Uno');
    const c = montato(<AreaToast />);
    const area = c.querySelector('.toast-area')!;
    muoviSopra(area, 10);
    area.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    area.dispatchEvent(new PointerEvent('pointerleave'));
    vi.advanceTimersByTime(10_000);
    expect(messaggiToast.value).toHaveLength(1); // il fuoco è ancora dentro
    area.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    vi.advanceTimersByTime(DURATA_TOAST_MS);
    expect(messaggiToast.value).toHaveLength(0);
  });

  it('toast: due avvisi uguali si uniscono; con il puntatore sopra il tempo si ferma e poi riprende', async () => {
    vi.useFakeTimers();
    mostraToast('Salvato');
    mostraToast('Salvato');
    expect(messaggiToast.value).toHaveLength(1);
    const c = montato(<AreaToast />);
    const area = c.querySelector('.toast-area')!;
    vi.advanceTimersByTime(DURATA_TOAST_MS - 500);
    muoviSopra(area, 20);
    vi.advanceTimersByTime(10_000);
    expect(messaggiToast.value).toHaveLength(1); // fermo
    area.dispatchEvent(new PointerEvent('pointerleave'));
    vi.advanceTimersByTime(2000);
    expect(messaggiToast.value).toHaveLength(0);
  });

  it('toast: comparso sotto un puntatore fermo (entra, o si muove senza spostarsi) il tempo non si ferma', async () => {
    vi.useFakeTimers();
    const c = montato(<AreaToast />);
    const area = c.querySelector('.toast-area')!;
    document.dispatchEvent(new PointerEvent('pointermove', { clientX: 30, clientY: 5 })); // il puntatore è già lì
    mostraToast('Salvato');
    await vi.advanceTimersByTimeAsync(0);
    area.dispatchEvent(new PointerEvent('pointerenter'));
    muoviSopra(area, 30);
    await vi.advanceTimersByTimeAsync(DURATA_TOAST_MS);
    expect(messaggiToast.value).toHaveLength(0);
  });

  it('toast: un clic chiude solo quell\'avviso e gli altri riprendono; nessun ruolo né fuoco nuovo', async () => {
    vi.useFakeTimers();
    const c = montato(<AreaToast />);
    mostraToast('Uno');
    mostraToast('Due');
    await vi.advanceTimersByTimeAsync(0);
    const area = c.querySelector('.toast-area')!;
    muoviSopra(area, 40);
    const primo = area.querySelector<HTMLElement>('.toast')!;
    expect(primo.hasAttribute('role') || primo.hasAttribute('tabindex')).toBe(false);
    primo.click();
    expect(messaggiToast.value.map((m) => m.testo)).toEqual(['Due']);
    await vi.advanceTimersByTimeAsync(DURATA_TOAST_MS);
    expect(messaggiToast.value).toHaveLength(0);
  });
});
