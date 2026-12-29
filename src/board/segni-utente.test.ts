import { describe, expect, it } from 'vitest';
import { alternaSegno, casaDaPunto, coloreDaTasti, disegnaSegniUtente, gestoDestro, segnoDaGesto, tracciatoFreccia } from './segni-utente';
import type { SegnoUtente } from './segni-utente';
import { centroCasa } from './segni';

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
    expect(svg.querySelectorAll('.segno-utente-casa path')).toHaveLength(2);
    // Un solo tracciato pieno e semitrasparente per freccia: niente opacità che si somma, nessun bordo.
    for (const f of svg.querySelectorAll('.segno-utente-freccia')) {
      expect(f.children).toHaveLength(1);
      expect(Number(f.firstElementChild!.getAttribute('fill-opacity'))).toBeLessThan(1);
      expect(f.firstElementChild!.hasAttribute('stroke')).toBe(false);
    }
    expect(svg.querySelectorAll('circle, .segno-freccia')).toHaveLength(0);
    expect(svg.querySelector('[data-da="g1"]')!.getAttribute('opacity')).toBe('0.6');
    disegnaSegniUtente(svg, [], true);
    expect(svg.children).toHaveLength(0);
  });
});

/** Vertici del tracciato; l'ultima coppia di una curva è il punto d'arrivo (il controllo è compreso). */
function vertici(d: string): [number, number][] {
  const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  return Array.from({ length: n.length / 2 }, (_, i) => [n[2 * i]!, n[2 * i + 1]!]);
}
/** Il punto è dentro il poligono (regola pari-dispari). */
function dentro([x, y]: [number, number], p: [number, number][]): boolean {
  let si = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [ax, ay] = p[i]!;
    const [bx, by] = p[j]!;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) si = !si;
  }
  return si;
}

describe('forma delle frecce dell\'utente', () => {
  // Da d4: per ogni salto, la casa del gomito (in fondo al tratto lungo).
  const SALTI: [string, string][] = [
    ['e6', 'd6'], ['c6', 'd6'], ['e2', 'd2'], ['c2', 'd2'],
    ['f5', 'f4'], ['f3', 'f4'], ['b5', 'b4'], ['b3', 'b4'],
  ];

  it.each([true, false].flatMap((bianco) => SALTI.map(([a, g]) => [a, g, bianco] as const)))(
    'cavallo d4-%s: a L con il gomito in %s (bianco in basso: %s)',
    (a, gomito, bianco) => {
      const p = vertici(tracciatoFreccia('d4', a, bianco));
      const c1 = centroCasa('d4', bianco);
      const c2 = centroCasa(a, bianco);
      const e = centroCasa(gomito, bianco);
      const mezzo = (q: [number, number], r: [number, number]): [number, number] => [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2];
      for (const punto of [mezzo(c1, e), mezzo(e, c2), e]) expect(dentro(punto, p)).toBe(true);
      expect(dentro(mezzo(c1, c2), p)).toBe(false); // non è la diagonale
      // La punta sta poco oltre il centro d'arrivo, lungo il tratto corto.
      const punta: [number, number] = [c2[0] + (c2[0] - e[0]) * 0.08, c2[1] + (c2[1] - e[1]) * 0.08];
      expect(p.some(([x, y]) => Math.hypot(x - punta[0], y - punta[1]) < 0.002)).toBe(true);
    },
  );

  it.each(['d5', 'd8', 'h4', 'a4', 'e5', 'g7', 'a1', 'g5', 'h7'])('d4-%s resta dritta', (a) => {
    for (const bianco of [true, false]) {
      const p = vertici(tracciatoFreccia('d4', a, bianco));
      expect(p).toHaveLength(7);
      const c1 = centroCasa('d4', bianco);
      const c2 = centroCasa(a, bianco);
      expect(dentro([(c1[0] + c2[0]) / 2, (c1[1] + c2[1]) / 2], p)).toBe(true);
    }
  });
});
