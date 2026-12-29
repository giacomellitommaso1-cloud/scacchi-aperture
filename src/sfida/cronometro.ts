// Il cronometro della sfida (SPEC_V2 4). Puro: gli istanti (`performance.now()`) entrano come parametri.
// Il tempo scende solo in `domanda` e si calcola dalla differenza tra due letture, mai contando gli scatti di un intervallo.
import { CHALLENGE } from '../core/params';

export type FaseCronometro = 'domanda' | 'esito' | 'pausa' | 'finita';

export interface Cronometro {
  fase: FaseCronometro;
  /** `null` = senza limite. */
  restanteMs: number | null;
  /** Tempo passato nelle domande. */
  spesoMs: number;
  /** Istante dell'ultima lettura. */
  ultimo: number;
  /** La fase a cui tornare dopo la pausa. */
  prima?: 'domanda' | 'esito';
}

export const creaCronometro = (minuti: number, t: number): Cronometro =>
  ({ fase: 'domanda', restanteMs: minuti > 0 ? minuti * 60_000 : null, spesoMs: 0, ultimo: t });

/**
 * Porta il cronometro all'istante `t`. Tra due letture si conta al più `CHALLENGE.maxGapMs` (telefono sospeso senza avviso):
 * la schermata deve leggere più spesso di così.
 */
export function leggi(c: Cronometro, t: number): Cronometro {
  if (c.fase !== 'domanda') return { ...c, ultimo: t };
  const passato = Math.min(CHALLENGE.maxGapMs, Math.max(0, t - c.ultimo));
  const conta = c.restanteMs === null ? passato : Math.min(passato, c.restanteMs);
  return { ...c, ultimo: t, spesoMs: c.spesoMs + conta, restanteMs: c.restanteMs === null ? null : c.restanteMs - conta };
}

export const scaduto = (c: Cronometro): boolean => c.restanteMs === 0;

/** Cambia fase dopo aver contato il tempo fino a `t`. In pausa cambia la fase a cui si tornerà. */
export function passa(c: Cronometro, fase: 'domanda' | 'esito' | 'finita', t: number): Cronometro {
  const x = leggi(c, t);
  if (x.fase === 'finita') return x;
  if (x.fase === 'pausa' && fase !== 'finita') return { ...x, prima: fase };
  return { ...x, fase };
}

export function pausa(c: Cronometro, t: number): Cronometro {
  const x = leggi(c, t);
  return x.fase === 'domanda' || x.fase === 'esito' ? { ...x, fase: 'pausa', prima: x.fase } : x;
}

export const riprendi = (c: Cronometro, t: number): Cronometro =>
  (c.fase === 'pausa' ? { ...c, fase: c.prima ?? 'domanda', ultimo: t } : c);
