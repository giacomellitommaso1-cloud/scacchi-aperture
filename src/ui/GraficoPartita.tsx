// Grafico del vantaggio mossa per mossa (DESIGN_V3 3.11): scala a radice, limiti ±10, matto = limite, buchi dove
// l'analisi manca. Si va a una mossa toccando il grafico o con le frecce.
import { testo } from '../testi';
import { testoValutazione, valutazioneMancante, type DatoValutazione } from './valutazione';
import './hub.css';

export type Giudizio = '?!' | '?' | '??';

interface Props {
  /** Una voce per mossa, dal punto di vista del Bianco; `null` = non ancora analizzata. */
  valutazioni: readonly (DatoValutazione | null)[];
  corrente: number;
  onVai: (indice: number) => void;
  giudizi?: Readonly<Record<number, Giudizio>>;
  /** Giudizi non ancora certi: il punto è vuoto. */
  provvisori?: ReadonlySet<number>;
}

const ALTO = 100;

/** Da -1 (Nero) a 1 (Bianco). */
export function altezzaGrafico(v: DatoValutazione): number {
  if (typeof v.matto === 'number' && v.matto !== 0) return Math.sign(v.matto);
  const cp = v.cp ?? 0;
  return Math.sign(cp) * Math.sqrt(Math.min(Math.abs(cp), 1000) / 1000);
}

export function GraficoPartita({ valutazioni, corrente, onVai, giudizi = {}, provvisori }: Props) {
  const n = valutazioni.length;
  if (n === 0) return null;
  const x = (i: number) => (n === 1 ? 50 : (i / (n - 1)) * 100);
  const punti = valutazioni.map((v, i) => (v && !valutazioneMancante(v) ? [x(i), ALTO / 2 - altezzaGrafico(v) * (ALTO / 2 - 2)] as const : null));
  const linea = punti.map((p, i) => (p ? `${punti[i - 1] ? 'L' : 'M'}${p[0].toFixed(2)} ${p[1].toFixed(2)}` : '')).join('');
  const i = Math.min(n - 1, Math.max(0, corrente));
  const vai = (k: number) => onVai(Math.min(n - 1, Math.max(0, k)));
  const ora = valutazioni[i];
  const nome = testo('grafico.nome', { mossa: i + 1, valore: ora && !valutazioneMancante(ora) ? testoValutazione(ora) : testo('stato.analisiMancante') });
  return (
    <div
      class="grafico"
      role="slider"
      tabIndex={0}
      aria-label={testo('mosse.striscia')}
      aria-valuemin={1}
      aria-valuemax={n}
      aria-valuenow={i + 1}
      aria-valuetext={nome}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        if (r.width > 0) vai(Math.round(((e.clientX - r.left) / r.width) * (n - 1)));
      }}
      onKeyDown={(e) => {
        const k = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : null;
        if (k === null) return;
        e.preventDefault();
        e.stopPropagation();
        vai(k);
      }}
    >
      <svg viewBox={`0 0 100 ${ALTO}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path class="grafico-guida" d={`M0 ${ALTO * 0.2}H100M0 ${ALTO * 0.8}H100`} />
        <path class="grafico-zero" d={`M0 ${ALTO / 2}H100`} />
        <path class="grafico-corrente" d={`M${x(i)} 0V${ALTO}`} />
        <path class="grafico-linea" d={linea} />
        {punti.map((p, k) => p && !punti[k - 1] && !punti[k + 1] && <path key={`s${k}`} class="grafico-solo" d={`M${p[0]} ${p[1]}h0`} />)}
        {/* Punti come tratti di lunghezza zero: restano tondi anche con il disegno stirato. */}
        {punti.map((p, k) => p && giudizi[k] && <path key={k} class={`grafico-punto grafico-${giudizi[k] === '?!' ? 'avviso' : 'errore'}`} d={`M${p[0]} ${p[1]}h0`} />)}
        {punti.map((p, k) => p && giudizi[k] && provvisori?.has(k) && <path key={`v${k}`} class="grafico-vuoto" d={`M${p[0]} ${p[1]}h0`} />)}
      </svg>
    </div>
  );
}
