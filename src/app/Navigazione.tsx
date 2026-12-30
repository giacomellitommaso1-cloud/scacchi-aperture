import { testo } from '../testi';
import { Icona } from '../ui/Icona';
import { VOCE_DI, VOCI } from './navigazione';
import type { Rotta } from './router';

/** Barra in basso (telefono) e a sinistra (tablet e PC): una sola è visibile, secondo la larghezza. */
export function Navigazione({ rotta }: { rotta: Rotta }) {
  const attiva = VOCE_DI[rotta];
  const elenco = (
    <ul>
      {VOCI.map((v) => (
        <li key={v.rotta}>
          <a
            class={v.rotta === attiva ? 'nav-voce nav-attiva' : 'nav-voce'}
            href={`#/${v.rotta}`}
            aria-current={v.rotta === attiva ? 'page' : undefined}
          >
            <Icona nome={v.icona} />
            <span class="nav-etichetta">{testo(v.etichetta)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <nav class="nav nav-inferiore" aria-label={testo('nav.etichetta')}>{elenco}</nav>
      <nav class="nav nav-laterale" aria-label={testo('nav.etichetta')}>{elenco}</nav>
    </>
  );
}
