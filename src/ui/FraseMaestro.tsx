// Maestro con la sua frase (DESIGN_V3 3.8): blocco di altezza fissa, così la scacchiera non si sposta quando cambia il testo.
// Non scrive testi scacchistici: mostra la `frase` ricevuta dai dati, oppure «Spiegazione non disponibile».
import type { ComponentChildren } from 'preact';
import type { Ref } from 'preact';
import { testo } from '../testi';
import { Icona } from './Icona';
import { Maestro } from './maestri/Maestro';
import type { Espressione, IdMaestro } from './maestri/tipi';
import './hub.css';

interface Props {
  chi: IdMaestro;
  espressione: Espressione;
  /**
   * La frase dai dati, o un saluto. Assente = «Spiegazione non disponibile.». Con «Di più» si ferma a 3 righe (va passata
   * anche a `FoglioSpiegazione`, che la mostra intera); senza, non si taglia e il blocco cresce.
   */
  frase?: ComponentChildren;
  /** Cornice e testo del colore dell'errore. */
  errore?: boolean;
  /** Con questa funzione compare «Di più»: passarla solo se c'è almeno il testo base. */
  onDiPiu?: (() => void) | undefined;
  refDiPiu?: Ref<HTMLButtonElement>;
}

export function FraseMaestro({ chi, espressione, frase, errore = false, onDiPiu, refDiPiu }: Props) {
  return (
    <div class={`frase-maestro${errore ? ' frase-errore' : ''}${onDiPiu ? '' : ' frase-intera'}`}>
      <Maestro chi={chi} espressione={espressione} lato={64} />
      <div class="frase-colonna">
        <p class="frase-testo" role="status">{frase ?? testo('stato.spiegazioneMancante')}</p>
        {onDiPiu && (
          <button ref={refDiPiu} type="button" class="pulsante pulsante-testuale frase-di-piu" aria-haspopup="dialog" onClick={onDiPiu}>
            {testo('spiega.diPiu')}
            <Icona nome="su" dimensione={18} />
          </button>
        )}
      </div>
    </div>
  );
}
