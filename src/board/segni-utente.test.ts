import { describe, expect, it } from 'vitest';
import { alternaSegno, casaDaPunto, coloreDaTasti, disegnaSegniUtente, gestoDestro, segnoDaGesto } from './segni-utente';
import type { SegnoUtente } from './segni-utente';

const R = { left: 10, top: 20, width: 400, height: 400 };

describe('segni dell\'utente', () => {
  it('colori dai tasti; con Ctrl+clic di macOS il Ctrl non conta', () => {
    expect(coloreDaTasti({})).toBe('verde');
    expect(coloreDaTasti({ shiftKey: true })).toBe('rosso');
    expect(coloreDaTasti({ ctrlKey: true })).toBe('rosso');
    expect(coloreDaTasti({ altKey: true })).toBe('blu');
    expect(coloreDaTasti({ metaKey: true })).toBe('blu');
    expect(coloreDaTasti({ shiftKey: true, altKey: true })).toBe('giallo');
    expect(coloreDaTasti({ ctrlKey: true }, true)).toBe('verde');
    expect(coloreDaTasti({ ctrlKey: true, shiftKey: true }, true)).toBe('rosso');
  });

  it('tasto destro, e Ctrl+clic solo su macOS', () => {
    expect(gestoDestro({ button: 2, ctrlKey: false }, false)).toBe(true);
    expect(gestoDestro({ button: 0, ctrlKey: true }, true)).toBe(true);
    expect(gestoDestro({ button: 0, ctrlKey: true }, false)).toBe(false);
    expect(gestoDestro({ button: 0, ctrlKey: false }, true)).toBe(false);
  });

  it('ripetere toglie, un altro colore sostituisce, la freccia inversa è un\'altra', () => {
    const f = segnoDaGesto('e2', 'e4', 'verde');
    const una = alternaSegno([], f);
    expect(una).toEqual([f]);
    expect(alternaSegno(una, f)).toEqual([]);
    expect(alternaSegno(una, { ...f, colore: 'rosso' })).toEqual([{ ...f, colore: 'rosso' }]);
    expect(alternaSegno(una, segnoDaGesto('e4', 'e2', 'verde'))).toHaveLength(2);
    expect(segnoDaGesto('e4', 'e4', 'blu')).toEqual({ da: 'e4', colore: 'blu' });
  });

  it('casa sotto il punto, nei due orientamenti e fuori', () => {
    expect(casaDaPunto(11, 419, R, true)).toBe('a1');
    expect(casaDaPunto(409, 21, R, true)).toBe('h8');
    expect(casaDaPunto(11, 419, R, false)).toBe('h8');
    expect(casaDaPunto(9, 100, R, true)).toBeNull();
    expect(casaDaPunto(100, 420, R, true)).toBeNull();
  });

  it('disegna frecce e caselle con forme diverse da quelle dell\'app; il gesto in corso è più tenue', () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const segni: SegnoUtente[] = [{ da: 'e2', a: 'e4', colore: 'verde' }, { da: 'd5', colore: 'rosso' }];
    disegnaSegniUtente(svg, segni, true, { da: 'g1', a: 'f3', colore: 'blu' });
    expect(svg.querySelectorAll('.segno-utente-freccia')).toHaveLength(2);
    expect(svg.querySelectorAll('.segno-utente-casa rect')).toHaveLength(2);
    expect(svg.querySelectorAll('circle, .segno-freccia')).toHaveLength(0);
    expect(svg.querySelector('[data-da="g1"]')!.getAttribute('opacity')).toBe('0.6');
    disegnaSegniUtente(svg, [], true);
    expect(svg.children).toHaveLength(0);
  });
});
