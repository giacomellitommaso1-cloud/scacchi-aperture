// @vitest-environment happy-dom
// V2-025: gesti di disegno interrotti, sulla scacchiera montata davvero.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { montaScacchiera } from './scacchiera';
import { TESTI_FINTI } from './testi-finti';
import type { ControlloScacchiera, ProprietaScacchiera } from './tipi';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const DOPO_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';

let controllo: ControlloScacchiera | null = null;
afterEach(() => {
  controllo?.distruggi();
  controllo = null;
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

function monta(extra: Partial<ProprietaScacchiera> = {}) {
  const props: ProprietaScacchiera = { fen: INIZIALE, ...extra };
  const ospite = document.body.appendChild(document.createElement('div'));
  const c = (controllo = montaScacchiera(ospite, props, TESTI_FINTI));
  const tavola = ospite.querySelector<HTMLElement>('.scacchiera-tavola')!;
  // happy-dom non impagina: scacchiera di 400 px nell'angolo, bianco in basso.
  tavola.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 400 }) as DOMRect;
  const punto = (casa: string) => ({ clientX: (casa.charCodeAt(0) - 97) * 50 + 25, clientY: (8 - Number(casa[1])) * 50 + 25 });
  const dito = (tipo: string, casa: string, id = 1, primario = true, da: Element = tavola) =>
    da.dispatchEvent(new PointerEvent(tipo, { bubbles: true, cancelable: true, button: 0, pointerId: id, isPrimary: primario, ...punto(casa) }));
  const destro = (tipo: string, casa: string) =>
    tavola.dispatchEvent(new MouseEvent(tipo, { bubbles: true, cancelable: true, button: 2, buttons: tipo === 'mouseup' ? 0 : 2, ...punto(casa) }));
  const segni = () =>
    Array.from(ospite.querySelectorAll('.scacchiera-segni-utente > g'), (g) => `${g.getAttribute('data-da')}${g.getAttribute('data-a') ?? ''}`);
  return { c, props, tavola, dito, destro, segni };
}

describe('gesti di disegno interrotti', () => {
  it.each(['pointercancel', 'lostpointercapture'])('%s annulla il gesto del dito, e solo il suo', (tipo) => {
    const { dito, segni } = monta({ modoDisegna: true });
    dito('pointerdown', 'e2');
    dito('pointermove', 'e4');
    dito(tipo, 'e4', 2);
    expect(segni()).toEqual(['e2e4']);
    dito(tipo, 'e4');
    expect(segni()).toEqual([]);
    dito('pointerup', 'e4');
    expect(segni()).toEqual([]);
  });

  it('la cattura persa da un elemento interno non annulla', () => {
    const { tavola, dito, segni } = monta({ modoDisegna: true });
    dito('pointerdown', 'e2');
    dito('lostpointercapture', 'e2', 1, true, tavola.querySelector('cg-board')!);
    dito('pointerup', 'e4');
    expect(segni()).toEqual(['e2e4']);
  });

  it('il secondo dito non sposta, non chiude e non sostituisce il gesto', () => {
    const { dito, segni } = monta({ modoDisegna: true });
    dito('pointerdown', 'e2');
    dito('pointerdown', 'a7', 2, false);
    dito('pointermove', 'a5', 2, false);
    dito('pointerup', 'a5', 2, false);
    expect(segni()).toEqual(['e2']); // solo il gesto in corso del primo dito
    dito('pointerup', 'e4');
    expect(segni()).toEqual(['e2e4']);
  });

  it('blur: annullati sia il dito sia il tasto destro', () => {
    const a = monta({ modoDisegna: true });
    a.dito('pointerdown', 'e2');
    a.dito('pointermove', 'e4');
    window.dispatchEvent(new Event('blur'));
    a.dito('pointerup', 'e4');
    expect(a.segni()).toEqual([]);
    a.destro('mousedown', 'g1');
    a.destro('mousemove', 'f3');
    expect(a.segni()).toEqual(['g1f3']);
    window.dispatchEvent(new Event('blur'));
    a.destro('mouseup', 'f3');
    expect(a.segni()).toEqual([]);
  });

  it.each<[string, Partial<ProprietaScacchiera>]>([
    ['la posizione', { fen: DOPO_E4 }],
    ['il lato in basso', { orientamento: 'nero' }],
    ['modoDisegna', { modoDisegna: false }],
  ])('cambia %s a metà: il rilascio non lascia segni', (_nome, nuove) => {
    const { c, props, dito, segni } = monta({ modoDisegna: true });
    dito('pointerdown', 'd2');
    dito('pointermove', 'd4');
    c.aggiorna({ ...props, modoDisegna: true, ...nuove });
    expect(segni()).toEqual([]);
    dito('pointerup', 'd4');
    expect(segni()).toEqual([]);
  });

  it('segniUtente spento cancella i segni già fatti', () => {
    const { c, props, destro, segni } = monta();
    destro('mousedown', 'g1');
    destro('mouseup', 'f3');
    expect(segni()).toEqual(['g1f3']);
    c.aggiorna({ ...props, segniUtente: false });
    expect(segni()).toEqual([]);
    c.aggiorna({ ...props, segniUtente: true });
    expect(segni()).toEqual([]);
  });

  it('dopo distruggi non restano ascoltatori su documento e finestra', () => {
    const spie = [document, window].map((t) => ({ piu: vi.spyOn(t, 'addEventListener'), meno: vi.spyOn(t, 'removeEventListener') }));
    const { c } = monta();
    c.distruggi();
    controllo = null;
    const cattura = (o: unknown) => (typeof o === 'boolean' ? o : !!(o as AddEventListenerOptions | undefined)?.capture);
    for (const { piu, meno } of spie) {
      const rimasti = piu.mock.calls.filter(
        ([tipo, f, o]) => !meno.mock.calls.some(([t, g, q]) => t === tipo && g === f && cattura(q) === cattura(o)),
      );
      expect(rimasti.map(([tipo]) => tipo)).toEqual([]);
    }
    expect(spie[0]!.piu.mock.calls.map(([t]) => t)).toEqual(expect.arrayContaining(['mousemove', 'mouseup', 'contextmenu']));
    expect(spie[1]!.piu.mock.calls.map(([t]) => t)).toContain('blur');
  });
});

describe('«Disegna» (H37)', () => {
  it('«cancellaSegni» che cambia toglie tutti i segni, anche a disegno acceso', () => {
    const { c, props, dito, segni } = monta({ modoDisegna: true, cancellaSegni: 0 });
    dito('pointerdown', 'e2');
    dito('pointerup', 'e4');
    dito('pointerdown', 'd4');
    dito('pointerup', 'd4');
    expect(segni()).toEqual(['e2e4', 'd4']);
    c.aggiorna({ ...props, cancellaSegni: 0 });
    expect(segni()).toHaveLength(2);
    c.aggiorna({ ...props, cancellaSegni: 1 });
    expect(segni()).toEqual([]);
  });

  it('acceso non muove i pezzi nemmeno da tastiera o da lettore di schermo', async () => {
    const onMossa = vi.fn();
    const { c, props } = monta({ onMossa });
    c.aggiorna({ ...props, modoDisegna: true });
    const casella = (casa: string) => document.querySelector<HTMLElement>(`[data-casa="${casa}"]`)!;
    casella('e2').click();
    casella('e4').click();
    await new Promise((fatto) => setTimeout(fatto, 20)); // Chessground chiama il richiamo al giro dopo
    expect(onMossa).not.toHaveBeenCalled();
    c.aggiorna({ ...props, modoDisegna: false });
    casella('e2').click();
    casella('e4').click();
    await vi.waitFor(() => expect(onMossa).toHaveBeenCalledTimes(1));
  });
});
