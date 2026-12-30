import { testo } from '../testi';
import { etichettaValutazione, quotaBianco, testoValutazione, valutazioneMancante, type DatoValutazione } from './valutazione';

interface Props {
  valutazione?: DatoValutazione | null;
  /** Orizzontale (telefono) o verticale (tablet e PC, a sinistra della scacchiera). */
  direzione: 'orizzontale' | 'verticale';
  /** Scacchiera girata: il bianco sta dall'altra parte. */
  girata?: boolean;
  /** Barra di DESIGN_V3 3.12: 12 px in verticale, 16 in orizzontale; senza valutazione la barra non c'è. */
  sottile?: boolean;
  /** Con `sottile`: `false` se il numero lo scrive chi la usa. */
  numero?: boolean;
}

/** Barra di valutazione (DESIGN 4.9). Dato mancante: barra neutra grigia e «n/d». Transizione 300 ms. */
export function BarraValutazione({ valutazione, direzione, girata = false, sottile = false, numero = true }: Props) {
  const mancante = valutazioneMancante(valutazione);
  const quota = quotaBianco(valutazione);
  const bianco = !mancante && quota >= 50;
  if (sottile && mancante) return <p class="barra-val-manca">{testo('stato.analisiMancante')}</p>;
  const scritto = testoValutazione(valutazione);
  return (
    <div
      class={`barra-val${sottile ? ' barra-val-sottile' : ''} barra-val-${direzione}${girata ? ' barra-val-girata' : ''}${mancante ? ' barra-val-nd' : ''}`}
      role="img"
      aria-label={sottile ? testo(!valutazione?.matto && Math.round((valutazione?.cp ?? 0) / 10) === 0 ? 'valutazione.pari' : 'valutazione.nome', { valore: scritto, colore: testo(quota >= 50 ? 'colore.bianco' : 'colore.nero') }) : etichettaValutazione(valutazione)}
      data-vantaggio={mancante ? 'nd' : bianco ? 'bianco' : 'nero'}
      style={`--quota:${quota}%`}
    >
      <span class="barra-val-pista" aria-hidden="true">
        <span class="barra-val-bianco" />
      </span>
      {numero && <span class="barra-val-numero" aria-hidden="true">{scritto}</span>}
    </div>
  );
}
