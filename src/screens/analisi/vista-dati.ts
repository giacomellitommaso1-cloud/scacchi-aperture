// Calcoli puri per la schermata Analisi. I giudizi vengono da `core/analisi`, le spiegazioni da `core/explain`:
// qui si sceglie solo che cosa mostrare. Niente di tutto questo si salva.
import { perPosizione, valoreDa, type MossaValutata, type PartitaRigiocata, type PosizioneAnalizzata, type Valore } from '../../core/analisi';
import { positionKey } from '../../core/chess';
import { spiegaErrorePartita, type SpiegazionePartita } from '../../core/explain/partita';
import type { Color } from '../../core/model/types';
import type { ChiaveTesto } from '../../testi';
import type { Giudizio as Segno } from '../../ui/GraficoPartita';
import type { DatoValutazione } from '../../ui/valutazione';

/** Il valore di ogni posizione: approfondita, poi dati dell'app, poi passata veloce. `null` = non ancora analizzata. */
export function valori(r: PartitaRigiocata, positions: readonly PosizioneAnalizzata[]): (Valore | null)[] {
  const per = perPosizione(positions);
  return r.fens.map((_, i) => {
    if (r.terminali[i]) return r.terminali[i]!;
    const [dati, veloce, fonda] = per.get(i) ?? [];
    const e = fonda ?? dati ?? veloce;
    return e ? valoreDa(e) : null;
  });
}

export function datoDi(v: Valore | null): DatoValutazione | null {
  if (!v) return null;
  if ('cp' in v) return { cp: v.cp };
  const segno = v.vince === 'w' ? 1 : -1;
  // Matto sulla scacchiera: per barra e grafico è il limite.
  return v.matto === 0 ? { cp: segno * 10_000 } : { matto: segno * v.matto };
}

export const eErrore = (m: MossaValutata | undefined): boolean => m?.giudizio === 'errore' || m?.giudizio === 'errore-grave';

export const SEGNI: Partial<Record<NonNullable<MossaValutata['giudizio']>, Segno>> = { imprecisione: '?!', errore: '?', 'errore-grave': '??' };

/** Segni per striscia e grafico; `provvisori` = da disegnare vuoti (tutto ciò che non è certo). */
export function segni(mosse: readonly MossaValutata[]): { giudizi: Record<number, Segno>; provvisori: Set<number> } {
  const giudizi: Record<number, Segno> = {};
  const provvisori = new Set<number>();
  for (const m of mosse) {
    const s = m.giudizio ? SEGNI[m.giudizio] : undefined;
    if (!s) continue;
    giudizi[m.ply] = s;
    if (m.sicurezza !== 'certo') provvisori.add(m.ply);
  }
  return { giudizi, provvisori };
}

/** Il nome del giudizio; gli errori non certi lo dicono. `null` = niente da dire (mossa unica o senza analisi). */
export function nomeGiudizio(m: MossaValutata): ChiaveTesto | null {
  switch (m.giudizio) {
    case 'repertorio': return 'analisi.libro';
    case 'ottima': return 'analisi.ottima';
    case 'buona': return 'analisi.buona';
    case 'imprecisione': return 'analisi.imprecisione';
    case 'errore':
    case 'errore-grave':
      if (m.sicurezza === 'da-controllare') return 'analisi.daControllare';
      if (m.sicurezza === 'provvisorio') return 'analisi.erroreProvvisorio';
      return m.giudizio === 'errore' ? 'analisi.errore' : 'analisi.grave';
    default: return null;
  }
}

/** La spiegazione dal vivo di un errore certo, solo dai fatti verificati. */
export function spiegaMossa(
  m: MossaValutata, r: PartitaRigiocata, moves: readonly string[], colore: Color,
): { pos: string; spiegazione: SpiegazionePartita } | null {
  if (!eErrore(m) || m.sicurezza !== 'certo' || !m.prima) return null;
  const pos = positionKey(r.fens[m.ply]!);
  return {
    pos,
    spiegazione: spiegaErrorePartita({
      p: pos, uci: m.uci, prima: m.prima, ...(m.dopo ? { dopo: m.dopo } : {}), chi: m.chi === colore ? 'tu' : 'avversario',
      ...(m.ply > 0 ? { precedente: { p: positionKey(r.fens[m.ply - 1]!), uci: moves[m.ply - 1]! } } : {}),
    }),
  };
}
