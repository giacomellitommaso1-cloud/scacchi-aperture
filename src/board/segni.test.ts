import { describe, expect, it } from 'vitest';
import { centroCasa, chiaveCerchio, chiaveFreccia, disegnaSegni, geometriaFreccia, tratteggio, NOMI_SEGNI, SPESSORE_FRECCIA } from './segni';

describe('geometria delle frecce', () => {
  it('centro delle case, con il bianco o il nero in basso', () => {
    expect(centroCasa('a1', true)).toEqual([0.5, 7.5]);
    expect(centroCasa('h8', true)).toEqual([7.5, 0.5]);
    expect(centroCasa('a1', false)).toEqual([7.5, 0.5]);
    expect(centroCasa('h8', false)).toEqual([0.5, 7.5]);
  });

  it('freccia verticale e2-e4: l\'asta finisce prima della punta, il vertice è al centro della casa', () => {
    const g = geometriaFreccia('e2', 'e4', true)!;
    expect(g.x1).toBe(4.5);
    expect(g.y1).toBe(6.5);
    expect(g.x2).toBe(4.5);
    expect(g.y2).toBe(4.5);
    expect(g.ya).toBeGreaterThan(g.y2);
    expect(g.lunghezza).toBeCloseTo(2 - 0.3, 5);
    expect(g.b1[1]).toBeCloseTo(g.ya, 5);
    expect(Math.abs(g.b1[0] - g.b2[0])).toBeCloseTo(0.36, 5);
  });

  it('il salto del cavallo è a L: prima il tratto lungo, la punta segue il corto', () => {
    const g = geometriaFreccia('g1', 'f3', true)!;
    expect(g.gomito).toEqual([g.x1, g.y2]);
    expect(g.ya).toBe(g.y2);
    expect(g.xa).toBeGreaterThan(g.x2);
    expect(g.lunghezza).toBeCloseTo(2 + 1 - 0.3, 5);
    expect(geometriaFreccia('g1', 'e2', true)!.gomito).toEqual([4.5, 7.5]);
    expect(geometriaFreccia('e2', 'e4', true)!.gomito).toBeNull();
  });

  it('la freccia del maestro è più spessa, con il bordo bianco pieno', () => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    disegnaSegni(s, [{ da: 'g1', a: 'f3', tipo: 'maestro' }], [], true, new Set(), false);
    const asta = s.querySelector('.segno-asta')!;
    const bordo = s.querySelector('.segno-contorno')!;
    expect(Number(asta.getAttribute('stroke-width'))).toBeGreaterThan(SPESSORE_FRECCIA);
    expect(asta.getAttribute('stroke')).toBe('#C0291D');
    expect(asta.getAttribute('stroke-dasharray')).toBeNull();
    expect(bordo.getAttribute('stroke')).toBe('#fff');
    expect(bordo.getAttribute('stroke-opacity')).toBe('1');
    expect(Number(bordo.getAttribute('stroke-width'))).toBeGreaterThan(Number(asta.getAttribute('stroke-width')));
    expect(s.querySelector('.segno-punta')!.getAttribute('stroke')).toBe('#fff');
    expect(asta.getAttribute('d')!.match(/L/g)).toHaveLength(2);
  });

  it('case non valide o uguali: nessuna freccia', () => {
    expect(geometriaFreccia('e2', 'e2', true)).toBeNull();
    expect(geometriaFreccia('z9', 'e4', true)).toBeNull();
    expect(geometriaFreccia('e2', '', true)).toBeNull();
  });
});

describe('tre tratti diversi (si distinguono senza colore)', () => {
  it('piena, tratteggiata, puntinata', () => {
    expect(tratteggio('giusta').dash).toBeNull();
    expect(tratteggio('errore').dash).not.toBeNull();
    expect(tratteggio('alternativa').dash).not.toBeNull();
    expect(tratteggio('errore').dash).not.toBe(tratteggio('alternativa').dash);
    expect(tratteggio('alternativa').cap).toBe('round');
  });

  it('nomi a parole per i lettori di schermo', () => {
    expect(NOMI_SEGNI.errore).toBe('rossa tratteggiata');
    expect(NOMI_SEGNI.giusta).toBe('verde piena');
    expect(NOMI_SEGNI.alternativa).toBe('blu puntinata');
  });
});

describe('disegno SVG', () => {
  const svg = () => document.createElementNS('http://www.w3.org/2000/svg', 'svg');

  it('una freccia e un cerchio; i segni non validi si saltano; i doppi si uniscono', () => {
    const s = svg();
    const chiavi = disegnaSegni(
      s,
      [
        { da: 'e2', a: 'e4', tipo: 'giusta' },
        { da: 'e2', a: 'e4', tipo: 'giusta' },
        { da: 'x1', a: 'e4', tipo: 'errore' },
      ],
      [{ casa: 'e5', tipo: 'alternativa' }, { casa: 'zz', tipo: 'giusta' }],
      true,
      new Set(),
      false,
    );
    expect(s.querySelectorAll('.segno-freccia')).toHaveLength(1);
    expect(s.querySelectorAll('.segno-cerchio')).toHaveLength(1);
    expect(chiavi.size).toBe(2);
    expect(s.querySelector('.segno-asta')!.getAttribute('stroke-dasharray')).toBeNull();
  });

  it('la freccia rossa ha l\'asta tratteggiata', () => {
    const s = svg();
    disegnaSegni(s, [{ da: 'd2', a: 'd4', tipo: 'errore' }], [], true, new Set(), false);
    expect(s.querySelector('.segno-asta')!.getAttribute('stroke-dasharray')).toBe('0.24 0.14');
  });

  it('sotto ogni asta c\'è un contorno bianco, con lo stesso tratteggio e cap', () => {
    for (const tipo of ['giusta', 'errore', 'alternativa'] as const) {
      const s = svg();
      disegnaSegni(s, [{ da: 'e2', a: 'e4', tipo }], [], true, new Set(), true);
      const gruppo = s.querySelector('.segno-freccia')!;
      const contorno = gruppo.querySelector('.segno-contorno')!;
      const asta = gruppo.querySelector('.segno-asta')!;
      expect(contorno).not.toBeNull();
      expect(contorno.nextElementSibling).toBe(asta);
      expect(contorno.getAttribute('stroke')).toBe('#fff');
      expect(Number(contorno.getAttribute('stroke-width'))).toBeCloseTo(SPESSORE_FRECCIA + 0.06, 5);
      expect(contorno.getAttribute('stroke-opacity')).toBe('0.7');
      expect(contorno.getAttribute('stroke-dasharray')).toBe(asta.getAttribute('stroke-dasharray'));
      expect(contorno.getAttribute('stroke-linecap')).toBe(asta.getAttribute('stroke-linecap'));
      expect(gruppo.getAttribute('mask')).toMatch(/^url\(#/);
    }
  });

  it('si animano solo i segni nuovi, e solo se il movimento non è ridotto', () => {
    const s = svg();
    const f = { da: 'e2', a: 'e4', tipo: 'giusta' as const };
    const prime = disegnaSegni(s, [f], [], true, new Set(), true);
    expect(s.querySelectorAll('mask')).toHaveLength(1);
    expect(s.querySelector('.segno-freccia')!.getAttribute('mask')).toMatch(/^url\(#/);
    disegnaSegni(s, [f], [], true, prime, true);
    expect(s.querySelectorAll('mask')).toHaveLength(0);
    disegnaSegni(s, [f], [], true, new Set(), false);
    expect(s.querySelectorAll('mask')).toHaveLength(0);
    expect(s.querySelector('.segno-freccia')!.getAttribute('mask')).toBeNull();
  });

  it('chiavi diverse per tipo e casa', () => {
    expect(chiaveFreccia({ da: 'e2', a: 'e4', tipo: 'giusta' })).not.toBe(chiaveFreccia({ da: 'e2', a: 'e4', tipo: 'errore' }));
    expect(chiaveCerchio({ casa: 'e4', tipo: 'giusta' })).not.toBe(chiaveCerchio({ casa: 'e5', tipo: 'giusta' }));
  });
});
