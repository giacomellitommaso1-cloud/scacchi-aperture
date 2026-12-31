// Componenti condivisi (DESIGN 3.12 e 4.4-4.9, 4.12): pulsanti, schede, chip, segmentato, stepper e stati.
// Gli stili stanno in `componenti.css` e usano solo i token di `app/stili.css`. Tutto è usabile da tastiera, con aree di tocco >= 44 px.
import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef } from 'preact/hooks';
import { testo } from '../testi';
import { Icona, type NomeSegno as NomeIcona } from './Icona';

// ---- Pulsanti (4.5) ---------------------------------------------------------------------------

export type VariantePulsante = 'primario' | 'secondario' | 'testuale' | 'pericolo';

interface PropsPulsante {
  variante?: VariantePulsante;
  icona?: NomeIcona;
  /** Mentre lavora: l'etichetta cambia (es. «Salvo...») e il pulsante non cambia larghezza. */
  inCorso?: boolean;
  disabilitato?: boolean;
  /** A tutta riga e più alto (il pulsante di Oggi). */
  largo?: boolean;
  /** Motivo (sempre leggibile vicino al pulsante disabilitato): collegato con aria-describedby. */
  idMotivo?: string;
  href?: string;
  tipo?: 'button' | 'submit';
  onClick?: (e: MouseEvent) => void;
  class?: string;
  children: ComponentChildren;
  'aria-label'?: string;
  'aria-pressed'?: boolean;
  'aria-expanded'?: boolean;
  'data-testid'?: string;
  /** La scritta cambia ma il comando è lo stesso: il tocco ripetuto vale (src/ui/tocco-ripetuto.ts). */
  'data-stesso-comando'?: boolean;
}

/** Pulsante o collegamento con l'aspetto di un pulsante. Disabilitato = `aria-disabled` (resta nell'ordine del Tab), il clic non fa nulla. */
export function Pulsante({ variante = 'secondario', icona, inCorso, disabilitato, largo, idMotivo, href, tipo = 'button', onClick, class: extra, children, ...resto }: PropsPulsante) {
  const spento = !!disabilitato || !!inCorso;
  const classe = `pulsante pulsante-${variante}${largo ? ' pulsante-largo' : ''}${spento ? ' pulsante-spento' : ''}${extra ? ` ${extra}` : ''}`;
  const dentro = (
    <>
      {icona && <Icona nome={icona} dimensione={20} />}
      <span>{children}</span>
    </>
  );
  const clic = (e: MouseEvent) => {
    if (spento) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };
  if (href !== undefined && !spento) {
    return <a class={classe} href={href} onClick={onClick} {...resto}>{dentro}</a>;
  }
  return (
    <button
      type={tipo}
      class={classe}
      aria-disabled={spento ? 'true' : undefined}
      aria-busy={inCorso ? 'true' : undefined}
      aria-describedby={spento ? idMotivo : undefined}
      onClick={clic}
      {...resto}
    >
      {dentro}
    </button>
  );
}

interface PropsPulsanteIcona {
  icona: NomeIcona;
  /** Etichetta accessibile e suggerimento (sempre obbligatoria: l'icona da sola non basta). */
  etichetta: string;
  onClick?: (e: MouseEvent) => void;
  disabilitato?: boolean;
  premuto?: boolean;
  class?: string;
}

/** Pulsante con la sola icona: 48x48 px, nome accessibile e suggerimento. */
export function PulsanteIcona({ icona, etichetta, onClick, disabilitato, premuto, class: extra }: PropsPulsanteIcona) {
  return (
    <button
      type="button"
      class={`pulsante-icona${disabilitato ? ' pulsante-spento' : ''}${extra ? ` ${extra}` : ''}`}
      aria-label={etichetta}
      title={etichetta}
      aria-pressed={premuto}
      aria-disabled={disabilitato ? 'true' : undefined}
      onClick={(e) => { if (!disabilitato) onClick?.(e); }}
    >
      <Icona nome={icona} />
    </button>
  );
}

// ---- Schede (4.6) -----------------------------------------------------------------------------

interface PropsScheda {
  titolo?: string;
  /** Livello dell'intestazione (predefinito 3: la pagina ha un solo h1). */
  livello?: 2 | 3 | 4;
  azione?: ComponentChildren;
  children?: ComponentChildren;
  class?: string;
}

/** Scheda semplice: titolo, contenuto e al massimo un'azione. */
export function Scheda({ titolo, livello = 3, azione, children, class: extra }: PropsScheda) {
  const Titolo = `h${livello}` as 'h3';
  return (
    <section class={`scheda${extra ? ` ${extra}` : ''}`}>
      {titolo && <Titolo class="scheda-titolo">{titolo}</Titolo>}
      {children}
      {azione}
    </section>
  );
}

interface PropsSchedaLink {
  titolo: string;
  descrizione?: string;
  icona?: NomeIcona;
  href?: string;
  onClick?: () => void;
  /** Valore attuale, al posto della freccia (voce di elenco, DESIGN_V3 3.6). */
  valore?: string;
  /** Scheda «selezionata»: bordo 2 px, fondo tenue e spunta. Se c'è, la scheda è un'opzione da scegliere. */
  selezionata?: boolean;
}

/** Scheda toccabile intera (>= 56 px): collegamento, oppure pulsante se si sceglie tra più opzioni. */
export function SchedaLink({ titolo, descrizione, icona, href, onClick, selezionata, valore }: PropsSchedaLink) {
  const contenuto = (
    <>
      {icona && <span class="scheda-icona"><Icona nome={icona} /></span>}
      <span class="scheda-testo">
        <span class="scheda-nome">{titolo}</span>
        {descrizione && <span class="scheda-desc">{descrizione}</span>}
      </span>
      {selezionata ? <Icona nome="spunta" /> : valore !== undefined ? <span class="scheda-valore">{valore}</span> : <Icona nome="freccia" dimensione={20} />}
    </>
  );
  const classe = `scheda-link${selezionata ? ' scheda-selezionata' : ''}`;
  if (href !== undefined) return <a class={classe} href={href} onClick={onClick}>{contenuto}</a>;
  return (
    <button type="button" class={classe} aria-pressed={selezionata === undefined ? undefined : selezionata} onClick={onClick}>
      {contenuto}
    </button>
  );
}

interface PropsSchedaScelta {
  titolo: string;
  /** Nome originale inglese, quando il titolo è quello italiano. */
  originale?: string | undefined;
  descrizione?: string;
  /** Nome del gruppo (come l'attributo `name` dei pulsanti di scelta). */
  gruppo: string;
  selezionata: boolean;
  onSeleziona: () => void;
}

/** Scheda di scelta singola (DESIGN 3.1): pulsante di scelta vero, nascosto sotto la scheda. Bordo 2 px + spunta solo se scelta; niente freccia. */
export function SchedaScelta({ titolo, originale, descrizione, gruppo, selezionata, onSeleziona }: PropsSchedaScelta) {
  return (
    <label class={`scheda-link scheda-scelta${selezionata ? ' scheda-selezionata' : ''}`}>
      <input type="radio" class="scheda-scelta-input" name={gruppo} checked={selezionata} onChange={onSeleziona} />
      <span class="scheda-testo">
        <span class="scheda-nome">{titolo}</span>
        {originale && <span class="scheda-desc" lang="en">{originale}</span>}
        {descrizione && <span class="scheda-desc">{descrizione}</span>}
      </span>
      <span class="scheda-spunta" aria-hidden="true">{selezionata && <Icona nome="spunta" />}</span>
    </label>
  );
}

// ---- Chip (4.12) ------------------------------------------------------------------------------

interface PropsChip {
  children: ComponentChildren;
  /** Se presente il chip è un interruttore (filtro): `aria-pressed`. */
  selezionato?: boolean;
  onClick?: (e: MouseEvent) => void;
  /** Nome accessibile, se diverso dal testo visibile. */
  etichetta?: string;
  class?: string;
}

/** Chip: area di tocco 44 px, parte visibile 32 px. */
export function Chip({ children, selezionato, onClick, etichetta, class: extra }: PropsChip) {
  return (
    <button
      type="button"
      class={`chip${selezionato ? ' chip-selezionato' : ''}${extra ? ` ${extra}` : ''}`}
      aria-pressed={selezionato}
      aria-label={etichetta}
      onClick={onClick}
    >
      <span class="chip-corpo">{children}</span>
    </button>
  );
}

// ---- Segmentato (4.12) ------------------------------------------------------------------------

export interface OpzioneSegmentato<T extends string> {
  valore: T;
  etichetta: string;
  /** Al posto dell'etichetta (un'icona, una mossa): l'etichetta resta il nome accessibile. */
  contenuto?: ComponentChildren;
}

interface PropsSegmentato<T extends string> {
  opzioni: readonly OpzioneSegmentato<T>[];
  valore: T;
  onCambia: (v: T) => void;
  /** Nome del gruppo per i lettori di schermo. */
  etichetta: string;
}

/** Scelta singola con frecce (gruppo `radiogroup`): la parte attiva scorre in 150 ms. */
/**
 * Le voci stanno in fila solo se ognuna entra intera nella sua parte, altrimenti vanno una sotto l'altra. Si misura il
 * testo vero: nessuna soglia legata a un carattere o a una larghezza di schermo.
 */
function useInColonna(radice: { current: HTMLDivElement | null }): void {
  const misura = () => {
    const g = radice.current;
    if (!g) return;
    const parti = [...g.querySelectorAll<HTMLElement>('.segmentato-parte')];
    // Lo spazio di una voce in fila si ricava dal gruppo, così non serve cambiare disposizione per misurare.
    const parte = g.clientWidth / parti.length;
    const stretta = parte > 0 && parti.some((p) => {
      const s = getComputedStyle(p);
      const testo = p.firstElementChild as HTMLElement;
      testo.style.whiteSpace = 'nowrap'; // larghezza del testo su una riga sola, anche se ora va a capo
      testo.style.maxWidth = 'none';
      const serve = testo.offsetWidth;
      testo.style.whiteSpace = testo.style.maxWidth = '';
      return serve > parte - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) + 1;
    });
    if (stretta) g.dataset['colonna'] = 'si';
    else delete g.dataset['colonna'];
  };
  useLayoutEffect(misura);
  useEffect(() => {
    const g = radice.current;
    if (!g || typeof ResizeObserver === 'undefined') return;
    // Cambiano la larghezza del gruppo o quella dei testi (dimensione del carattere, carattere caricato dopo).
    let giro = 0;
    const oss = new ResizeObserver(() => { cancelAnimationFrame(giro); giro = requestAnimationFrame(misura); });
    [g, ...g.querySelectorAll('.segmentato-testo')].forEach((e) => oss.observe(e));
    return () => { cancelAnimationFrame(giro); oss.disconnect(); };
  }, []);
}

export function Segmentato<T extends string>({ opzioni, valore, onCambia, etichetta }: PropsSegmentato<T>) {
  const radice = useRef<HTMLDivElement>(null);
  useInColonna(radice);
  const indice = Math.max(0, opzioni.findIndex((o) => o.valore === valore));
  const vaiA = (i: number) => {
    onCambia(opzioni[i]!.valore);
    radice.current?.querySelectorAll<HTMLElement>('[role=radio]')[i]?.focus();
  };
  const sposta = (verso: number) => vaiA((indice + verso + opzioni.length) % opzioni.length);
  const tasto = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); sposta(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); sposta(-1); }
    else if (e.key === 'Home') { e.preventDefault(); vaiA(0); }
    else if (e.key === 'End') { e.preventDefault(); vaiA(opzioni.length - 1); }
  };
  return (
    <div
      ref={radice}
      class="segmentato"
      role="radiogroup"
      aria-label={etichetta}
      style={`--n:${opzioni.length};--i:${indice}`}
      onKeyDown={tasto}
    >
      <span class="segmentato-attivo" aria-hidden="true" />
      {opzioni.map((o) => (
        <button
          key={o.valore}
          type="button"
          role="radio"
          aria-checked={o.valore === valore}
          aria-label={o.contenuto ? o.etichetta : undefined}
          tabIndex={o.valore === valore ? 0 : -1}
          class="segmentato-parte"
          onClick={() => onCambia(o.valore)}
        >
          <span class="segmentato-testo">{o.contenuto ?? o.etichetta}</span>
        </button>
      ))}
    </div>
  );
}

// ---- Stepper (4.12) ---------------------------------------------------------------------------

interface PropsStepper {
  valore: number;
  min: number;
  max: number;
  passo?: number;
  onCambia: (v: number) => void;
  /** Nome del valore, per i lettori di schermo (es. «Mosse al giorno»). */
  etichetta: string;
  /** Testo del valore (predefinito: il numero). */
  formato?: (v: number) => string;
}

/** Pulsanti «-» e «+» da 44 px con il valore al centro. */
export function Stepper({ valore, min, max, passo = 1, onCambia, etichetta, formato }: PropsStepper) {
  const vai = (d: number) => onCambia(Math.min(max, Math.max(min, valore + d * passo)));
  const mostrato = formato ? formato(valore) : String(valore);
  return (
    <div class="stepper" role="group" aria-label={etichetta}>
      <PulsanteIcona icona="meno" etichetta={testo('comune.diminuisci', { nome: etichetta })} disabilitato={valore <= min} onClick={() => vai(-1)} />
      <output class="stepper-valore" aria-live="polite">{mostrato}</output>
      <PulsanteIcona icona="piu" etichetta={testo('comune.aumenta', { nome: etichetta })} disabilitato={valore >= max} onClick={() => vai(1)} />
    </div>
  );
}

// ---- Stati trasversali (3.12) -----------------------------------------------------------------

/** Scheletri per liste e schede: blocchi con pulsazione lenta (ferma con movimento ridotto). Nessuno spinner a schermo intero. */
export function StatoCaricamento({ righe = 3, etichetta = testo('stato.caricamento'), scacchiera = false }: { righe?: number; etichetta?: string; scacchiera?: boolean }) {
  return (
    <div class="scheletro" role="status" aria-label={etichetta} aria-busy="true">
      {scacchiera && <span class="scheletro-blocco scheletro-scacchiera" />}
      {Array.from({ length: righe }, (_, i) => (
        <span key={i} class="scheletro-blocco" style={{ width: i === righe - 1 ? '60%' : '100%' }} />
      ))}
    </div>
  );
}

interface PropsErrore {
  frase?: string;
  onRiprova?: () => void;
  /** Collegamento «Torna a Oggi» (predefinito `#/oggi`); `null` lo toglie. */
  tornaA?: string | null;
  /** Il file manca e non c'è rete. */
  senzaRete?: boolean;
}

/** Errore: icona, frase chiara, «Riprova» e «Torna a Oggi». Mai codici tecnici. */
export function StatoErrore({ senzaRete = false, frase = testo(senzaRete ? 'stato.senzaRete' : 'stato.errore'), onRiprova, tornaA = '#/oggi' }: PropsErrore) {
  return (
    <section class="stato-errore" role="alert">
      <Icona nome={senzaRete ? 'senzaRete' : 'errore'} dimensione={32} />
      <p>{frase}</p>
      <div class="stato-azioni">
        {onRiprova && <Pulsante variante="secondario" onClick={onRiprova}>{testo('comune.riprova')}</Pulsante>}
        {tornaA !== null && <Pulsante variante="testuale" href={tornaA}>{testo('comune.tornaOggi')}</Pulsante>}
      </div>
    </section>
  );
}

/** «Analisi non disponibile»: blocco neutro, bordo tratteggiato, icona «i». Non riempie mai il vuoto con altro. */
export function StatoNonDisponibile({ testo = 'Analisi non disponibile per questa posizione.' }: { testo?: string }) {
  return (
    <div class="non-disponibile" role="status">
      <Icona nome="info" dimensione={24} />
      <p>{testo}</p>
    </div>
  );
}
