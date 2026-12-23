// Come si scrivono i numeri delle metriche nei pro e contro. Una sola regola per il modello di frase e per il verificatore.
import { SYSTEM_INDEX_PLIES_MY_MOVES } from '../params';
import type { Fact } from '../model';

/** Centesimi di pedone scritti in pedoni, con il segno (come nella schermata). */
export function pedoni(cp: number): string {
  const v = Math.round(cp);
  const n = (Math.abs(v) / 100).toFixed(2).replace(/0+$/, '').replace(/\.$/, '').replace('.', ',');
  return v === 0 ? '0' : `${v > 0 ? '+' : '-'}${n}`;
}

/** Le cifre che una frase può contenere citando questo fatto `metrica` (senza segno né %). */
export function numeriDellaMetrica(f: Extract<Fact, { type: 'metrica' }>): string[] {
  switch (f.metric) {
    case 'solidity': return [pedoni(f.value).replace(/^[+-]/, '')];
    case 'theoryLoad': return [String(Math.round(f.value))];
    default: {
      const q = f.value > 0 && f.value < 0.01 ? '1' : String(Math.round(f.value * 100));
      // «la tua 5ª mossa» e «le tue prime 5 mosse» sono la definizione della metrica.
      return f.metric === 'coverage5' ? [q, '5'] : f.metric === 'S' ? [q, String(SYSTEM_INDEX_PLIES_MY_MOVES)] : [q];
    }
  }
}
