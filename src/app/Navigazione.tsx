import { Icona } from '../ui/Icona';
import { Marchio } from '../ui/Marchio';
import { rottaEvidenziataLaterale, rottaEvidenziataTelefono, VOCI_LATERALI, VOCI_TELEFONO, type Voce } from './navigazione';
import type { Rotta } from './router';

function Elemento({ voce, attiva, scorciatoia }: { voce: Voce; attiva: boolean; scorciatoia?: boolean }) {
  return (
    <li>
      <a
        class={attiva ? 'nav-voce nav-attiva' : 'nav-voce'}
        href={`#/${voce.rotta}`}
        aria-current={attiva ? 'page' : undefined}
      >
        <Icona nome={voce.icona} piena={attiva} />
        <span class="nav-etichetta">{voce.etichetta}</span>
        {scorciatoia && voce.tasto && (
          <span class="nav-tasto" aria-hidden="true">
            <kbd>G</kbd> <kbd>{voce.tasto}</kbd>
          </span>
        )}
      </a>
    </li>
  );
}

/** Barra inferiore (telefono) e barra laterale (tablet e PC): una sola è visibile, secondo la larghezza. */
export function Navigazione({ rotta }: { rotta: Rotta }) {
  const sotto = rottaEvidenziataTelefono(rotta);
  const lato = rottaEvidenziataLaterale(rotta);
  return (
    <>
      <nav class="nav nav-inferiore" aria-label="Navigazione principale">
        <ul>
          {VOCI_TELEFONO.map((v) => (
            <Elemento key={v.rotta} voce={v} attiva={v.rotta === sotto} />
          ))}
        </ul>
      </nav>
      <nav class="nav nav-laterale" aria-label="Navigazione principale">
        <a class="marchio-riga" href="#/oggi" aria-label="Scacchi Aperture, vai a Oggi">
          <Marchio />
          <span class="marchio-nome">Scacchi Aperture</span>
        </a>
        <ul>
          {VOCI_LATERALI.map((v) => (
            <Elemento key={v.rotta} voce={v} attiva={v.rotta === lato} scorciatoia />
          ))}
        </ul>
      </nav>
    </>
  );
}
