// Testa di pagina e barra delle schermate interne (DESIGN_V3 3.1) e barra di avanzamento.
import type { ComponentChildren } from 'preact';
import { testo } from '../testi';
import { Icona } from './Icona';
import './hub.css';

/** Pagine del menù: `h1` a sinistra, al massimo un pulsante icona a destra, doppia riga sotto. */
export function TitoloPagina({ titolo, azione }: { titolo: string; azione?: ComponentChildren }) {
  return (
    <header class="titolo-pagina">
      <h1 id="titolo-pagina" tabIndex={-1}>{titolo}</h1>
      {azione}
    </header>
  );
}

interface PropsBarra {
  /** Titolo della schermata (va a capo, non si tronca). */
  titolo?: string;
  /** Riga piccola sotto il titolo (es. la fase dell'allenamento). */
  sotto?: string;
  /** Al posto del titolo: punti, avanzamento, tempo. */
  centro?: ComponentChildren;
  /** Il comando a sinistra è «Esci» (croce) invece di «Indietro». */
  esci?: boolean;
  onIndietro?: (e: MouseEvent) => void;
  href?: string;
  /** Icona o timbro a destra. */
  destra?: ComponentChildren;
}

export function Barra({ titolo, sotto, centro, esci = false, onIndietro, href, destra }: PropsBarra) {
  const nome = testo(esci ? 'comune.esci' : 'comune.indietro');
  const icona = <Icona nome={esci ? 'chiudi' : 'indietro'} />;
  return (
    <header class="barra-pagina">
      <div class="barra-lato">
        {href !== undefined
          ? <a class="pulsante-icona" href={href} aria-label={nome} title={nome} onClick={onIndietro}>{icona}</a>
          : onIndietro && <button type="button" class="pulsante-icona" aria-label={nome} title={nome} onClick={onIndietro}>{icona}</button>}
      </div>
      <div class="barra-centro">
        {centro ?? (titolo && <h1 id="titolo-pagina" tabIndex={-1}>{titolo}</h1>)}
        {sotto && <p>{sotto}</p>}
      </div>
      <div class="barra-lato barra-destra">{destra}</div>
    </header>
  );
}

export function Avanzamento({ fatte, totale }: { fatte: number; totale: number }) {
  const quota = totale > 0 ? Math.min(1, Math.max(0, fatte / totale)) : 0;
  return (
    <div class="avanzamento" role="progressbar" aria-label={testo('comune.di', { fatte, totale })} aria-valuemin={0} aria-valuemax={totale} aria-valuenow={fatte}>
      <span style={{ width: `${quota * 100}%` }} />
    </div>
  );
}
