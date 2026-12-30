// Quanto ci mette il punteggio a trovare il livello di una persona, partendo da 1000. Simulazione con seme fisso: la persona
// risolve con la probabilità attesa di Elo tra il suo livello vero e il puzzle (modello, non dati di persone); i puzzle
// sono scelti come in `puzzles/scelta` (a caso dentro la finestra attorno al punteggio) con l'incertezza mediana dei dati.
import { describe, expect, it } from 'vitest';
import { aggiornaPunteggio, provvisorio, punteggioIniziale } from './glicko2';
import { PUNTEGGIO } from './parametri';

const RD_PUZZLE = 80;
const PROVE = 2000;
const TETTO = 200;

function casuale(seme: number): () => number {
  let a = seme;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Per ogni prova: quanti puzzle per arrivare entro 100 punti, e quanti perché sparisca «provvisorio». */
function simula(vero: number): { arrivo: number[]; certo: number[] } {
  const arrivo: number[] = [];
  const certo: number[] = [];
  for (let k = 0; k < PROVE; k++) {
    const rnd = casuale(vero * 10_000 + k);
    let p = punteggioIniziale();
    let a = 0;
    let c = 0;
    for (let n = 1; n <= TETTO && !(a && c); n++) {
      const finestra = Math.min(PUNTEGGIO.finestraMax, Math.max(PUNTEGGIO.finestraMin, p.rd));
      const q = Math.min(2999, Math.max(400, p.r + (rnd() * 2 - 1) * finestra));
      const esito = rnd() < 1 / (1 + 10 ** ((q - vero) / 400)) ? 1 : 0;
      p = aggiornaPunteggio(p, [{ r: q, rd: RD_PUZZLE, esito }]);
      if (!a && Math.abs(p.r - vero) <= 100) a = n;
      if (!c && !provvisorio(p)) c = n;
    }
    arrivo.push(a || TETTO);
    certo.push(c || TETTO);
  }
  return { arrivo: arrivo.sort((x, y) => x - y), certo: certo.sort((x, y) => x - y) };
}
const quantile = (v: readonly number[], q: number): number => v[Math.floor((v.length - 1) * q)]!;

describe('punteggio: partenza', () => {
  it('il primo errore contro un puzzle vicino toglie meno di 200 punti', () => {
    const p = aggiornaPunteggio(punteggioIniziale(), [{ r: 1000, rd: RD_PUZZLE, esito: 0 }]);
    expect(Math.round(p.r - 1000)).toBe(-85);
    expect(provvisorio(p)).toBe(true);
  });

  it.each([[700, 6, 21], [1400, 10, 27], [1800, 37, 57]])('chi vale %i arriva entro 100 punti (mediana, 9 su 10)', (vero, mediana, nove) => {
    const s = simula(vero);
    expect([quantile(s.arrivo, 0.5), quantile(s.arrivo, 0.9)]).toEqual([mediana, nove]);
    console.log(`vale ${vero}: entro 100 punti mediana ${quantile(s.arrivo, 0.5)}, 90% ${quantile(s.arrivo, 0.9)}; «provvisorio» sparisce dopo mediana ${quantile(s.certo, 0.5)}, 90% ${quantile(s.certo, 0.9)}`);
    // «provvisorio» dura abbastanza da voler dire qualcosa, ma non per sempre.
    expect(quantile(s.certo, 0.5)).toBeGreaterThanOrEqual(5);
    expect(quantile(s.certo, 0.9)).toBeLessThanOrEqual(30);
  });
});
