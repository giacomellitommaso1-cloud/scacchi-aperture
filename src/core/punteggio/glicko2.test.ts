import { describe, expect, it } from 'vitest';
import { aggiornaPunteggio, provvisorio, punteggioIniziale } from './glicko2';

describe('Glicko-2', () => {
  // Esempio numerico del documento di Glickman (http://www.glicko.net/glicko/glicko2.pdf), tau = 0,5.
  it('riproduce l’esempio del documento', () => {
    const p = aggiornaPunteggio({ r: 1500, rd: 200, vol: 0.06 }, [
      { r: 1400, rd: 30, esito: 1 },
      { r: 1550, rd: 100, esito: 0 },
      { r: 1700, rd: 300, esito: 0 },
    ], 0.5);
    expect(p.r).toBeCloseTo(1464.06, 1);
    expect(p.rd).toBeCloseTo(151.52, 1);
    expect(p.vol).toBeCloseTo(0.059996, 5);
  });
  it('partenza provvisoria; vincere alza, perdere abbassa, l’incertezza cala', () => {
    const p = punteggioIniziale();
    expect(p).toEqual({ r: 1000, rd: 200, vol: 0.06 });
    expect(provvisorio(p)).toBe(true);
    const su = aggiornaPunteggio(p, [{ r: 1000, rd: 80, esito: 1 }]);
    const giu = aggiornaPunteggio(p, [{ r: 1000, rd: 80, esito: 0 }]);
    expect(su.r).toBeGreaterThan(1080);
    expect(giu.r).toBeCloseTo(2000 - su.r, 3);
    expect(su.rd).toBeLessThan(200);
  });
  it('senza partite cresce solo l’incertezza, fino a 200', () => {
    expect(aggiornaPunteggio({ r: 1200, rd: 60, vol: 0.06 }, []).rd).toBeGreaterThan(60);
    expect(aggiornaPunteggio(punteggioIniziale(), []).rd).toBe(200);
  });
});
