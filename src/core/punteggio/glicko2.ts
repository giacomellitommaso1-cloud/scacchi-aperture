// Glicko-2, algoritmo di pubblico dominio di Mark E. Glickman: «Example of the Glicko-2 system»,
// http://www.glicko.net/glicko/glicko2.pdf (i passi citati nei commenti sono quelli del documento).
// Il suo esempio numerico è il test di questo file. Funzioni pure.
import { PUNTEGGIO } from './parametri';

export interface Punteggio {
  r: number;
  rd: number;
  vol: number;
}
export interface Partita {
  /** Punteggio e incertezza dell'avversario (qui: il puzzle). */
  r: number;
  rd: number;
  /** 1 vinta, 0,5 patta, 0 persa. */
  esito: number;
}

const SCALA = 173.7178;
const CENTRO = 1500;
const EPSILON = 0.000001;

const g = (phi: number): number => 1 / Math.sqrt(1 + (3 * phi * phi) / (Math.PI * Math.PI));

/** Passo 5: la nuova volatilità (metodo «Illinois» del documento). */
function nuovaVolatilita(phi: number, vol: number, v: number, delta: number, tau: number): number {
  const a = Math.log(vol * vol);
  const f = (x: number): number => {
    const ex = Math.exp(x);
    return (ex * (delta * delta - phi * phi - v - ex)) / (2 * (phi * phi + v + ex) ** 2) - (x - a) / (tau * tau);
  };
  let A = a;
  let B: number;
  if (delta * delta > phi * phi + v) B = Math.log(delta * delta - phi * phi - v);
  else {
    let k = 1;
    while (f(a - k * tau) < 0) k++;
    B = a - k * tau;
  }
  let fA = f(A);
  let fB = f(B);
  while (Math.abs(B - A) > EPSILON) {
    const C = A + ((A - B) * fA) / (fB - fA);
    const fC = f(C);
    if (fC * fB <= 0) {
      A = B;
      fA = fB;
    } else fA /= 2;
    B = C;
    fB = fC;
  }
  return Math.exp(A / 2);
}

/** Un periodo di valutazione (nell'app: una sola partita, cioè un puzzle). L'incertezza non supera quella di partenza. */
export function aggiornaPunteggio(p: Punteggio, partite: readonly Partita[], tau: number = PUNTEGGIO.tau): Punteggio {
  const mu = (p.r - CENTRO) / SCALA;
  const phi = p.rd / SCALA;
  const limita = (x: number): number => Math.min(x * SCALA, PUNTEGGIO.rd);
  if (partite.length === 0) return { ...p, rd: limita(Math.sqrt(phi * phi + p.vol * p.vol)) };
  let somma = 0;
  let inversoV = 0;
  for (const q of partite) {
    const gj = g(q.rd / SCALA);
    const e = 1 / (1 + Math.exp(-gj * (mu - (q.r - CENTRO) / SCALA)));
    inversoV += gj * gj * e * (1 - e);
    somma += gj * (q.esito - e);
  }
  const v = 1 / inversoV;
  const vol = nuovaVolatilita(phi, p.vol, v, v * somma, tau);
  const phiStella = Math.sqrt(phi * phi + vol * vol);
  const nuovoPhi = 1 / Math.sqrt(1 / (phiStella * phiStella) + 1 / v);
  return { r: CENTRO + SCALA * (mu + nuovoPhi * nuovoPhi * somma), rd: limita(nuovoPhi), vol };
}

export const punteggioIniziale = (r: number = PUNTEGGIO.r): Punteggio => ({ r, rd: PUNTEGGIO.rd, vol: PUNTEGGIO.vol });
export const provvisorio = (p: Punteggio): boolean => p.rd > PUNTEGGIO.rdProvvisorio;
