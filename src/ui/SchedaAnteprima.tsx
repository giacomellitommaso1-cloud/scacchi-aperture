// Scheda di scelta con anteprima (DESIGN_V3 3.6), per colori e maestro: tre per riga, scelta = bordo spesso. Pulsante di scelta vero.
import type { ComponentChildren } from 'preact';
import type { Colori } from '../app/tema';
import './hub.css';

interface Props {
  nome: string;
  /** Attributo `name` del gruppo. */
  gruppo: string;
  scelta: boolean;
  onScegli: () => void;
  children: ComponentChildren;
}

export function SchedaAnteprima({ nome, gruppo, scelta, onScegli, children }: Props) {
  return (
    <label class={`scheda-anteprima${scelta ? ' scheda-anteprima-scelta' : ''}`}>
      <input type="radio" class="scheda-scelta-input" name={gruppo} checked={scelta} onChange={onScegli} />
      <span aria-hidden="true">{children}</span>
      <span class="scheda-anteprima-nome">{nome}</span>
    </label>
  );
}

/** Scacchiera 4x4 di una raccolta di colori. */
export function AnteprimaColori({ colori }: { colori: Colori }) {
  return <span class="anteprima-colori" data-colori={colori} />;
}
