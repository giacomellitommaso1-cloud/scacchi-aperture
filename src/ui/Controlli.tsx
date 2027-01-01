// Controlli condivisi (DESIGN 4.12): interruttore, casella di scelta, campo di ricerca, sezione comprimibile.
// Stili in `componenti.css`; solo token. Area di tocco >= 44 px, tastiera completa, nomi accessibili in italiano.
import type { ComponentChildren } from 'preact';
import { useId, useRef, useState } from 'preact/hooks';
import { testo } from '../testi';
import { Icona } from './Icona';

// ---- Interruttore (switch) --------------------------------------------------------------------

interface PropsInterruttore {
  acceso: boolean;
  onCambia: (v: boolean) => void;
  /** Testo visibile e nome accessibile («Suoni»). */
  etichetta: string;
  descrizione?: string;
  disabilitato?: boolean;
  /** `riquadro`: casella con spunta e nome, da mettere in una griglia `.interruttori` (DESIGN_V3 3.6). */
  forma?: 'riga' | 'riquadro';
}

/** Riga intera toccabile (>= 56 px): testo a sinistra, interruttore 52x32 a destra con «Attivo» / «Spento». */
export function Interruttore({ acceso, onCambia, etichetta, descrizione, disabilitato, forma = 'riga' }: PropsInterruttore) {
  const idDesc = useId();
  const idNome = useId();
  if (forma === 'riquadro') {
    return (
      <button
        type="button"
        role="switch"
        class="interruttore-riquadro"
        aria-checked={acceso}
        aria-labelledby={idNome}
        aria-describedby={descrizione ? idDesc : undefined}
        aria-disabled={disabilitato ? 'true' : undefined}
        onClick={() => { if (!disabilitato) onCambia(!acceso); }}
      >
        <span class="interruttore-casella" aria-hidden="true">{acceso && <Icona nome="spunta" dimensione={16} />}</span>
        <span class="interruttore-testo">
          <span id={idNome}>{etichetta}</span>
          {descrizione && <span class="scheda-desc" id={idDesc}>{descrizione}</span>}
        </span>
      </button>
    );
  }
  return (
    <button
      type="button"
      role="switch"
      class="interruttore"
      aria-checked={acceso}
      aria-labelledby={idNome}
      aria-disabled={disabilitato ? 'true' : undefined}
      aria-describedby={descrizione ? idDesc : undefined}
      onClick={() => { if (!disabilitato) onCambia(!acceso); }}
    >
      <span class="interruttore-testo">
        <span class="interruttore-nome" id={idNome}>{etichetta}</span>
        {descrizione && <span class="scheda-desc" id={idDesc}>{descrizione}</span>}
      </span>
      <span class="interruttore-stato" aria-hidden="true">{testo(acceso ? 'comune.attivo' : 'comune.spento')}</span>
      <span class="interruttore-pista" aria-hidden="true"><span class="interruttore-pallino" /></span>
    </button>
  );
}

// ---- Casella di scelta (checkbox) -------------------------------------------------------------

interface PropsCasella {
  selezionata: boolean;
  onCambia: (v: boolean) => void;
  children: ComponentChildren;
  disabilitata?: boolean;
}

/** Casella nativa (tastiera e lettori gratis): 24 px visibili, riga di almeno 44 px. */
export function Casella({ selezionata, onCambia, children, disabilitata }: PropsCasella) {
  return (
    <label class="casella">
      <input
        type="checkbox"
        class="casella-input"
        checked={selezionata}
        disabled={disabilitata}
        onChange={(e) => onCambia((e.currentTarget as HTMLInputElement).checked)}
      />
      <span class="casella-box" aria-hidden="true"><Icona nome="spunta" dimensione={18} /></span>
      <span class="casella-testo">{children}</span>
    </label>
  );
}

// ---- Campo di ricerca -------------------------------------------------------------------------

interface PropsRicerca {
  valore: string;
  onCambia: (v: string) => void;
  /** Nome accessibile e testo visibile come aiuto (segnaposto). */
  etichetta: string;
  segnaposto?: string;
  onInvio?: (v: string) => void;
}

/** Campo di ricerca da 48 px: icona, testo a 16 px (niente zoom su telefono), «Cancella» con Esc o con il pulsante. */
export function CampoRicerca({ valore, onCambia, etichetta, segnaposto, onInvio }: PropsRicerca) {
  const campo = useRef<HTMLInputElement>(null);
  const svuota = () => {
    onCambia('');
    campo.current?.focus();
  };
  return (
    <div class="ricerca" role="search">
      <Icona nome="cerca" dimensione={20} />
      <input
        ref={campo}
        type="search"
        class="ricerca-campo"
        value={valore}
        aria-label={etichetta}
        placeholder={segnaposto ?? etichetta}
        autoComplete="off"
        enterKeyHint="search"
        onInput={(e) => onCambia((e.currentTarget as HTMLInputElement).value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && valore !== '') { e.preventDefault(); e.stopPropagation(); svuota(); }
          else if (e.key === 'Enter') onInvio?.(valore);
        }}
      />
      {valore !== '' && (
        <button type="button" class="ricerca-cancella" aria-label={testo('ui.cancellaRicerca')} title={testo('ui.cancellaRicerca')} onClick={svuota}>
          <Icona nome="chiudi" dimensione={20} />
        </button>
      )}
    </div>
  );
}

// ---- Sezione comprimibile ---------------------------------------------------------------------

interface PropsComprimibile {
  titolo: string;
  /** Livello dell'intestazione (predefinito 3). */
  livello?: 2 | 3 | 4;
  apertaIniziale?: boolean;
  onCambia?: (aperta: boolean) => void;
  children: ComponentChildren;
}

/** Riga di 56 px con freccia che ruota in 150 ms; `aria-expanded`; il contenuto chiuso non si raggiunge col Tab. */
export function Comprimibile({ titolo, livello = 3, apertaIniziale = false, onCambia, children }: PropsComprimibile) {
  const [aperta, setAperta] = useState(apertaIniziale);
  const id = useId();
  const Titolo = `h${livello}` as 'h3';
  return (
    <section class={`comprimibile${aperta ? ' comprimibile-aperta' : ''}`}>
      <Titolo class="comprimibile-titolo">
        <button
          type="button"
          class="comprimibile-testa"
          aria-expanded={aperta}
          aria-controls={id}
          onClick={() => { setAperta(!aperta); onCambia?.(!aperta); }}
        >
          <span>{titolo}</span>
          <Icona nome="freccia" dimensione={20} />
        </button>
      </Titolo>
      <div class="comprimibile-corpo" id={id} hidden={!aperta}>{children}</div>
    </section>
  );
}
