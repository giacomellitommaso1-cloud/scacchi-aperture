import { etichettaValutazione, quotaBianco, testoValutazione, valutazioneMancante, type DatoValutazione } from './valutazione';

interface Props {
  valutazione?: DatoValutazione | null;
  /** Orizzontale (telefono) o verticale (tablet e PC, a sinistra della scacchiera). */
  direzione: 'orizzontale' | 'verticale';
  /** Scacchiera girata: il bianco sta dall'altra parte. */
  girata?: boolean;
}

/** Barra di valutazione (DESIGN 4.9). Dato mancante: barra neutra grigia e «n/d». Transizione 300 ms. */
export function BarraValutazione({ valutazione, direzione, girata = false }: Props) {
  const mancante = valutazioneMancante(valutazione);
  const quota = quotaBianco(valutazione);
  const testo = testoValutazione(valutazione);
  const bianco = !mancante && quota >= 50;
  return (
    <div
      class={`barra-val barra-val-${direzione}${girata ? ' barra-val-girata' : ''}${mancante ? ' barra-val-nd' : ''}`}
      role="img"
      aria-label={etichettaValutazione(valutazione)}
      data-vantaggio={mancante ? 'nd' : bianco ? 'bianco' : 'nero'}
      style={`--quota:${quota}%`}
    >
      <span class="barra-val-pista" aria-hidden="true">
        <span class="barra-val-bianco" />
      </span>
      <span class="barra-val-numero" aria-hidden="true">{testo}</span>
    </div>
  );
}
