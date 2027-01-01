// Elementi sovrapposti (DESIGN 4.12): dialogo di conferma, foglio inferiore e toast.
// Dialogo e foglio intrappolano il fuoco (Tab non esce), si chiudono con Esc o con il tasto Indietro, rimettono il fuoco dov'era e fermano lo scorrimento dello sfondo.
import type { ComponentChildren } from 'preact';
import { useEffect, useId, useLayoutEffect, useRef } from 'preact/hooks';
import { testo } from '../testi';
import { Pulsante, PulsanteIcona } from './Componenti';
import { apriStrato } from './indietro';
import { inCima, mettiInPila, togliDallaPila } from './pila';
import { annuncioLettori, fermaToast, messaggiToast, riprendiToast, svuotaToast, togliId } from './toast';

// Pannelli aperti che fermano lo scorrimento: l'ultimo che si chiude, in qualunque ordine, lo ripristina.
let bloccati = 0;
let overflowOriginale = '';
export function bloccaScorrimento(): void {
  if (bloccati++ === 0) overflowOriginale = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
}
export function sbloccaScorrimento(): void {
  if (bloccati === 0) return;
  if (--bloccati === 0) document.body.style.overflow = overflowOriginale;
}

const FOCALIZZABILI = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

function elementiFocalizzabili(radice: HTMLElement): HTMLElement[] {
  // Solo ciò che Tab raggiunge davvero: un primo o ultimo falso (nascosto dal CSS, `tabindex="-1"`) farebbe uscire il fuoco.
  return [...radice.querySelectorAll<HTMLElement>(FOCALIZZABILI)]
    .filter((e) => !e.hidden && !e.closest('[hidden]') && e.getAttribute('tabindex') !== '-1' && (e.checkVisibility?.() ?? true));
}

/**
 * Mentre il pannello è aperto il tasto Indietro lo chiude (come Esc), senza lasciare la pagina.
 * Restituisce `poi(azione)`: toglie prima la voce di cronologia del pannello e solo dopo esegue l'azione, che così può
 * navigare (o sostituire la pagina) senza lasciare voci in più. Se il pannello resta aperto, la voce si rimette.
 */
export function useIndietro(chiudi: () => void): (azione: () => void) => void {
  const ultimo = useRef(chiudi);
  ultimo.current = chiudi;
  const strato = useRef<((poi?: () => void) => void) | null>(null);
  const montato = useRef(false);
  const inCorso = useRef(false);
  const apri = () => {
    strato.current = apriStrato(() => {
      strato.current = null;
      ultimo.current();
      riarma();
    });
  };
  const riarma = () => setTimeout(() => { if (montato.current && !strato.current) apri(); }, 0);
  // Subito, non dopo il disegno: ciò che si vede ha già la sua voce, anche se «Indietro» arriva con il telefono sotto sforzo.
  useLayoutEffect(() => {
    montato.current = true;
    apri();
    return () => {
      montato.current = false;
      strato.current?.();
      strato.current = null;
    };
  }, []);
  return (azione) => {
    if (inCorso.current) return; // doppio tocco
    const lascia = strato.current;
    if (!lascia) return azione();
    inCorso.current = true;
    strato.current = null;
    lascia(() => {
      inCorso.current = false;
      azione();
      riarma();
    });
  };
}

/** Mentre il pannello è aperto: fuoco dentro, Tab circolare, Esc, scorrimento dello sfondo fermo, fuoco restituito alla chiusura. */
function useTrappola(radice: { current: HTMLElement | null }, onEsc: () => void, iniziale: string) {
  const esc = useRef(onEsc);
  esc.current = onEsc;
  // Subito, non dopo il disegno: un Esc premuto appena il pannello si vede deve andare a lui, non a quello sotto; e
  // appena si chiude, al pannello sotto.
  useLayoutEffect(() => {
    const el = radice.current;
    if (!el) return;
    const prima = document.activeElement as HTMLElement | null;
    svuotaToast();
    bloccaScorrimento();
    mettiInPila(el);
    (el.querySelector<HTMLElement>(iniziale) ?? elementiFocalizzabili(el)[0] ?? el).focus();
    const giu = (e: KeyboardEvent) => {
      if (!inCima(el)) return; // sopra c'è un altro pannello: tocca a lui
      if (e.key === 'Escape') {
        // Un campo di ricerca con del testo: Esc lo svuota prima di chiudere il pannello.
        const t = e.target as HTMLInputElement | null;
        if (t && t.tagName === 'INPUT' && t.type === 'search' && t.value !== '') return;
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
      togliDallaPila(el);
      sbloccaScorrimento();
      if (prima && document.contains(prima)) prima.focus();
    };
  }, []);
}

/**
 * La parte che scorre di un dialogo o foglio (testo grande, finestra bassa): quando non ci sta tutta prende il fuoco, così
 * si scorre anche da tastiera. Va chiamato dopo `useTrappola`, per non rubarle il fuoco iniziale.
 */
function useScorrevole(corpo: { current: HTMLElement | null }) {
  useLayoutEffect(() => {
    const el = corpo.current;
    if (!el) return;
    const misura = () => {
      if (el.scrollHeight > el.clientHeight + 1) el.tabIndex = 0;
      else el.removeAttribute('tabindex');
    };
    misura();
    if (typeof ResizeObserver !== 'function') return;
    const occhio = new ResizeObserver(misura);
    for (const x of [el, ...el.children]) occhio.observe(x);
    return () => occhio.disconnect();
  });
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

/** Gestori del velo: chiude solo se pressione e rilascio (`pointerup`) sono entrambi sul velo (una selezione di testo trascinata dentro o fuori non conta). */
function useVelo(chiudi: () => void) {
  // `giu`: la pressione era sul velo. `su`: il rilascio è avvenuto sul velo. Entrambi `null` = nessuna pressione vista (clic sintetico, es. da uno strumento di assistenza): conta il solo bersaglio del clic.
  const giu = useRef<boolean | null>(null);
  const su = useRef<boolean | null>(null);
  const toglia = useRef<(() => void) | null>(null);
  const azzera = () => { giu.current = null; su.current = null; toglia.current?.(); toglia.current = null; };
  useEffect(() => azzera, []);
  return {
    onPointerDown: (e: PointerEvent) => {
      azzera();
      const velo = e.currentTarget as HTMLElement;
      giu.current = e.target === velo;
      // Il rilascio si osserva su tutto il documento: così si sa anche se cade fuori dal velo. `pointercancel` azzera.
      const rilascio = (x: PointerEvent) => { su.current = x.target === velo; toglia.current?.(); toglia.current = null; };
      const annulla = () => azzera();
      document.addEventListener('pointerup', rilascio, true);
      document.addEventListener('pointercancel', annulla, true);
      toglia.current = () => { document.removeEventListener('pointerup', rilascio, true); document.removeEventListener('pointercancel', annulla, true); };
    },
    onClick: (e: MouseEvent) => {
      const ok = e.target === e.currentTarget && (giu.current === null || (giu.current === true && su.current === true));
      azzera();
      if (ok) chiudi();
    },
  };
}

function DialogoAperto({ titolo, frase, etichettaConferma, etichettaAnnulla = testo('comune.annulla'), primarioAnnulla, pericolo, onConferma, onAnnulla, children }: Omit<PropsDialogo, 'aperto'>) {
  const radice = useRef<HTMLDivElement>(null);
  const idTitolo = useId();
  const idFrase = useId();
  const corpo = useRef<HTMLDivElement>(null);
  useTrappola(radice, onAnnulla, '.dialogo-annulla');
  useScorrevole(corpo);
  const poi = useIndietro(onAnnulla);
  const conferma = () => poi(onConferma);
  const velo = useVelo(onAnnulla);
  return (
    <div class="velo" {...velo}>
      <div ref={radice} class="dialogo" role="alertdialog" aria-modal="true" aria-labelledby={idTitolo} aria-describedby={idFrase} tabIndex={-1}>
        <div ref={corpo} class="dialogo-corpo" role="group" aria-labelledby={idTitolo}>
          <h2 class="dialogo-titolo" id={idTitolo}>{titolo}</h2>
          <p class="dialogo-frase" id={idFrase}>{frase}</p>
          {children}
        </div>
        <div class="dialogo-azioni">
          {primarioAnnulla ? (
            <>
              <Pulsante variante="secondario" onClick={conferma}>{etichettaConferma}</Pulsante>
              <Pulsante variante="primario" class="dialogo-annulla" onClick={onAnnulla}>{etichettaAnnulla}</Pulsante>
            </>
          ) : (
            <>
              <Pulsante variante="secondario" class="dialogo-annulla" onClick={onAnnulla}>{etichettaAnnulla}</Pulsante>
              <Pulsante variante={pericolo ? 'pericolo' : 'primario'} onClick={conferma}>{etichettaConferma}</Pulsante>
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
  /** Al posto del titolo visibile (es. il ritratto del maestro); il titolo resta come nome per i lettori di schermo. */
  testa?: ComponentChildren;
  etichettaChiudi?: string;
}

/** Trascinamento verso il basso oltre questa distanza (px) chiude il foglio. */
const SOGLIA_TRASCINAMENTO = 80;

function FoglioAperto({ titolo, onChiudi, children, testa, etichettaChiudi }: Omit<PropsFoglio, 'aperto'>) {
  const radice = useRef<HTMLDivElement>(null);
  const idTitolo = useId();
  const partenza = useRef<number | null>(null);
  const corpo = useRef<HTMLDivElement>(null);
  useTrappola(radice, onChiudi, '.foglio-chiudi');
  useScorrevole(corpo);
  useIndietro(onChiudi);
  const velo = useVelo(onChiudi);

  const sposta = (dy: number) => { if (radice.current) radice.current.style.transform = dy > 0 ? `translateY(${dy}px)` : ''; };
  return (
    <div class="velo velo-foglio" {...velo}>
      <div ref={radice} class="foglio" role="dialog" aria-modal="true" aria-labelledby={idTitolo} tabIndex={-1}>
        <div
          class={`foglio-maniglia${testa ? ' foglio-maniglia-bassa' : ''}`}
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
        <header class={`foglio-testata${testa ? ' foglio-testata-libera' : ''}`}>
          {testa}
          <h2 class={testa ? 'solo-lettori' : 'foglio-titolo'} id={idTitolo}>{titolo}</h2>
          <PulsanteIcona icona="chiudi" etichetta={etichettaChiudi ?? testo('comune.chiudi')} class="foglio-chiudi" onClick={onChiudi} />
        </header>
        <div ref={corpo} class="foglio-corpo" role="group" aria-labelledby={idTitolo}>{children}</div>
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
  const area = useRef<HTMLDivElement>(null);
  // Il tempo si ferma solo con un movimento vero sull'avviso: se compare sotto un puntatore fermo non arriva nessun
  // spostamento (un `pointerenter` sì, e bloccherebbe l'avviso per sempre).
  useLayoutEffect(() => {
    let x: number | undefined;
    let y: number | undefined;
    const muovi = (e: PointerEvent) => {
      const spostato = e.clientX !== x || e.clientY !== y;
      x = e.clientX;
      y = e.clientY;
      if (spostato && e.target !== area.current && area.current?.contains(e.target as Node)) fermaToast('puntatore');
    };
    document.addEventListener('pointermove', muovi, true);
    return () => document.removeEventListener('pointermove', muovi, true);
  }, []);
  return (
    <div
      ref={area}
      class="toast-area"
      role="status"
      aria-live="polite"
      aria-atomic="false"
      onPointerLeave={() => riprendiToast('puntatore')}
      onFocusIn={() => fermaToast('fuoco')}
      onFocusOut={() => riprendiToast('fuoco')}
    >
      {/* Se si chiude l'avviso sotto il puntatore non arriva nessun «esce»: gli altri riprendono subito. */}
      {messaggiToast.value.map((m) => (
        <p key={m.id} class="toast" onClick={() => { togliId(m.id); riprendiToast('puntatore'); }}>{m.testo}</p>
      ))}
      <p class="solo-lettori">{annuncioLettori.value}</p>
    </div>
  );
}
