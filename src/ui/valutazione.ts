// Barra di valutazione (DESIGN 4.9): calcoli puri. Il dato è sempre dal punto di vista del bianco.
// Non decide nulla di scacchistico: converte un numero già calcolato dal motore in una quota di barra e in testo.
import { testo as parola } from '../testi';

export interface DatoValutazione {
  /** Centipedoni dal punto di vista del bianco. */
  cp?: number | null;
  /**
   * Matto in N mosse: positivo se matta il bianco, negativo se matta il nero.
   * `0` NON è ammesso: senza segno non si sa chi ha dato matto, quindi vale come dato mancante (barra «n/d»).
   */
  matto?: number | null;
}

const haCp = (v: DatoValutazione | null | undefined): boolean => typeof v?.cp === 'number' && Number.isFinite(v.cp);
const haMatto = (v: DatoValutazione | null | undefined): boolean => typeof v?.matto === 'number' && Number.isFinite(v.matto) && v.matto !== 0;

export const valutazioneMancante = (v: DatoValutazione | null | undefined): boolean => !haMatto(v) && !haCp(v);

/** Quota di barra occupata dal bianco, da 0 a 100 (curva logistica, come nelle interfacce più note). Dato mancante: 50. */
export function quotaBianco(v: DatoValutazione | null | undefined): number {
  if (valutazioneMancante(v)) return 50;
  if (haMatto(v)) return v!.matto! > 0 ? 100 : 0;
  const cp = Math.max(-1000, Math.min(1000, v!.cp!));
  return Math.round((50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1)) * 10) / 10;
}

const MENO = '\u2212';

/** Testo breve: "+0,3", "−1,2", "M3", "−M2", oppure "n/d". */
export function testoValutazione(v: DatoValutazione | null | undefined): string {
  if (valutazioneMancante(v)) return 'n/d';
  if (haMatto(v)) return `${v!.matto! < 0 ? MENO : ''}M${Math.abs(v!.matto!)}`;
  const pedoni = v!.cp! / 100;
  const t = Math.abs(pedoni).toFixed(1).replace('.', ',');
  if (Math.abs(pedoni) < 0.05) return '0,0';
  return `${pedoni > 0 ? '+' : MENO}${t}`;
}

/** Testo per i lettori di schermo: "Vantaggio al bianco: +0,3". */
export function etichettaValutazione(v: DatoValutazione | null | undefined): string {
  if (valutazioneMancante(v)) return parola('ui.senzaValutazione');
  const valore = testoValutazione(v);
  if (haMatto(v)) return parola(v!.matto! > 0 ? 'ui.mattoBianco' : 'ui.mattoNero', { n: Math.abs(v!.matto!), valore });
  if (valore === '0,0') return parola('ui.valutazione', { valore });
  return parola(v!.cp! > 0 ? 'ui.vantaggioBianco' : 'ui.vantaggioNero', { valore });
}
