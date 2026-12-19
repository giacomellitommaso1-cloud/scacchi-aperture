// Elementi sovrapposti (DESIGN 4.12): dialogo di conferma, foglio inferiore e toast.
// Dialogo e foglio intrappolano il fuoco (Tab non esce), si chiudono con Esc, rimettono il fuoco dov'era e fermano lo scorrimento dello sfondo.
import type { ComponentChildren } from 'preact';
import { useEffect, useId, useRef } from 'preact/hooks';
import { Pulsante, PulsanteIcona } from './Componenti';
import { annuncioLettori, messaggiToast } from './toast';

const FOCALIZZABILI = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

function elementiFocalizzabili(radice: HTMLElement): HTMLElement[] {
  return [...radice.querySelectorAll<HTMLElement>(FOCALIZZABILI)].filter((e) => !e.hidden && !e.closest('[hidden]'));
}

/** Mentre il pannello è aperto: fuoco dentro, Tab circolare, Esc, scorrimento dello sfondo fermo, fuoco restituito alla chiusura. */
function useTrappola(radice: { current: HTMLElement | null }, onEsc: () => void, iniziale: string) {
  const esc = useRef(onEsc);
  esc.current = onEsc;
  useEffect(() => {
    const el = radice.current;
    if (!el) return;
    const prima = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    (el.querySelector<HTMLElement>(iniziale) ?? elementiFocalizzabili(el)[0] ?? el).focus();
    const giu = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        esc.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const lista = elementiFocalizzabili(el);
      if (lista.length === 0) { e.preventDefault(); return; }
      const primo = lista[0]!;
      const ultimo = lista[lista.length - 1]!;
      const attivo = document.activeElement;
      if (!el.contains(attivo)) { e.preventDefault(); primo.focus(); }
      else if (e.shiftKey && attivo === primo) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && attivo === ultimo) { e.preventDefault(); primo.focus(); }
    };
    document.addEventListener('keydown', giu, true);
    return () => {
      document.removeEventListener('keydown', giu, true);
      document.body.style.overflow = overflow;
      if (prima && document.contains(prima)) prima.focus();
    };
  }, []);
}

// ---- Dialogo di conferma ----------------------------------------------------------------------

interface PropsDialogo {
  aperto: boolean;
  titolo: string;
  /** Una sola frase. */
  frase: string;
  etichettaConferma: string;
  etichettaAnnulla?: string;
  /** Il primario è «annulla» (a destra) e l'azione è il secondario: per i dialoghi dove «Chiudi» è l'uscita normale. */
  primarioAnnulla?: boolean;
  /** Azione che distrugge dati: pulsante «pericolo», mai pieno. */
  pericolo?: boolean;
  onConferma: () => void;
  onAnnulla: () => void;
  /** Contenuto facoltativo sotto la frase (es. una barra di avanzamento). */
  children?: ComponentChildren;
}

function DialogoAperto({ titolo, frase, etichettaConferma, etichettaAnnulla = 'Annulla', primarioAnnulla, pericolo, onConferma, onAnnulla, children }: Omit<PropsDialogo, 'aperto'>) {
  const radice = useRef<HTMLDivElement>(null);
  const idTitolo = useId();
  const idFrase = useId();
  useTrappola(radice, onAnnulla, '.dialogo-annulla');
  return (
    <div class="velo" onClick={(e) => { if (e.target === e.currentTarget) onAnnulla(); }}>
      <div ref={radice} class="dialogo" role="alertdialog" aria-modal="true" aria-labelledby={idTitolo} aria-describedby={idFrase} tabIndex={-1}>
        <h2 class="dialogo-titolo" id={idTitolo}>{titolo}</h2>
        <p class="dialogo-frase" id={idFrase}>{frase}</p>
        {children}
        <div class="dialogo-azioni">
          {primarioAnnulla ? (
            <>
              <Pulsante variante="secondario" onClick={onConferma}>{etichettaConferma}</Pulsante>
              <Pulsante variante="primario" class="dialogo-annulla" onClick={onAnnulla}>{etichettaAnnulla}</Pulsante>
            </>
          ) : (
            <>
              <Pulsante variante="secondario" class="dialogo-annulla" onClick={onAnnulla}>{etichettaAnnulla}</Pulsante>
              <Pulsante variante={pericolo ? 'pericolo' : 'primario'} onClick={onConferma}>{etichettaConferma}</Pulsante>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** Dialogo di conferma: titolo, una frase, due pulsanti (azione a destra). Il fuoco parte su «Annulla», l'opzione sicura. */
export function Dialogo(props: PropsDialogo) {
  if (!props.aperto) return null;
  const { aperto: _aperto, ...resto } = props;
  return <DialogoAperto {...resto} />;
}

// ---- Foglio inferiore -------------------------------------------------------------------------

interface PropsFoglio {
  aperto: boolean;
  titolo: string;
  onChiudi: () => void;
  children: ComponentChildren;
}

/** Trascinamento verso il basso oltre questa distanza (px) chiude il foglio. */
const SOGLIA_TRASCINAMENTO = 80;

function FoglioAperto({ titolo, onChiudi, children }: Omit<PropsFoglio, 'aperto'>) {
  const radice = useRef<HTMLDivElement>(null);
  const idTitolo = useId();
  const partenza = useRef<number | null>(null);
  useTrappola(radice, onChiudi, '.foglio-chiudi');

  const sposta = (dy: number) => { if (radice.current) radice.current.style.transform = dy > 0 ? `translateY(${dy}px)` : ''; };
  return (
    <div class="velo velo-foglio" onClick={(e) => { if (e.target === e.currentTarget) onChiudi(); }}>
      <div ref={radice} class="foglio" role="dialog" aria-modal="true" aria-labelledby={idTitolo} tabIndex={-1}>
        <div
          class="foglio-maniglia"
          aria-hidden="true"
          onPointerDown={(e) => { partenza.current = e.clientY; (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); }}
          onPointerMove={(e) => { if (partenza.current !== null) sposta(e.clientY - partenza.current); }}
          onPointerUp={(e) => {
            const dy = partenza.current === null ? 0 : e.clientY - partenza.current;
            partenza.current = null;
            if (dy > SOGLIA_TRASCINAMENTO) onChiudi(); else sposta(0);
          }}
          onPointerCancel={() => { partenza.current = null; sposta(0); }}
        >
          <span class="pannello-barretta" />
        </div>
        <header class="foglio-testata">
          <h2 class="foglio-titolo" id={idTitolo}>{titolo}</h2>
          <PulsanteIcona icona="chiudi" etichetta="Chiudi" class="foglio-chiudi" onClick={onChiudi} />
        </header>
        <div class="foglio-corpo">{children}</div>
      </div>
    </div>
  );
}

/** Foglio inferiore: sale dal basso su telefono (maniglia visibile), diventa un riquadro centrato su schermi larghi. Si chiude con Esc, «Chiudi», tocco fuori o trascinando. */
export function FoglioInferiore(props: PropsFoglio) {
  if (!props.aperto) return null;
  const { aperto: _aperto, ...resto } = props;
  return <FoglioAperto {...resto} />;
}

// ---- Toast ------------------------------------------------------------------------------------

/** Area degli avvisi: va montata una volta sola nella pagina e resta sempre presente (serve a `aria-live`). */
export function AreaToast() {
  return (
    <div class="toast-area" role="status" aria-live="polite" aria-atomic="false">
      {messaggiToast.value.map((m) => (
        <p key={m.id} class="toast">{m.testo}</p>
      ))}
      <p class="solo-lettori">{annuncioLettori.value}</p>
    </div>
  );
}
