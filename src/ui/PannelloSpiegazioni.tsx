// Pannello delle spiegazioni (DESIGN 4.8). Non contiene testi scacchistici: mostra solo spiegazioni passate come dati.
// Telefono: scheda a scorrimento dal basso (maniglia, Esc la riduce). Tablet e PC: colonna con scorrimento interno.
import type { ComponentChildren } from 'preact';
import { useEffect, useId, useMemo, useRef, useState } from 'preact/hooks';
import { testo as parola } from '../testi';
import { Chip, Segmentato, StatoNonDisponibile } from './Componenti';
import { Icona } from './Icona';
import { MossaSan } from './MossaSan';
import { etichettaMosse, type Notazione } from './notazione';
import { parlaATu } from './seconda-persona';
import { segmentiDaMarkup, type DatiSpiegazione, type Paragrafo, type Segmento } from './spiegazioni';
import type { LineaDaMostrare } from './anteprima';
import { pannelloAperto } from './pila';

export type ModoSpiegazione = 'base' | 'approfondita';

interface Props {
  /** Titolo («Perché questa mossa», «Perché non funziona», «Idea del piano»): arriva da chi usa il pannello. */
  titolo: string;
  /** La spiegazione (formato `Explanation` di SPEC 3.8, bastano questi campi). Assente = analisi mancante. */
  spiegazione?: DatiSpiegazione | null;
  /** Esiste la valutazione ma non il testo: si mostra «Spiegazione non disponibile». */
  conValutazione?: boolean;
  notazione?: Notazione;
  /** Modo iniziale (dalle Impostazioni). */
  modoIniziale?: ModoSpiegazione;
  onModo?: (m: ModoSpiegazione) => void;
  /** Tocco su un chip: chi usa il pannello fa animare la linea sulla scacchiera (vedi `useAnteprimaLinea`). */
  onLinea?: (l: LineaDaMostrare) => void;
  /** «Ripristina» appare solo se una linea è mostrata. */
  lineaAttiva?: boolean;
  onRipristina?: () => void;
  /** `auto`: scheda dal basso su telefono e colonna oltre (CSS); gli altri valori la forzano (galleria). */
  forma?: 'auto' | 'scheda' | 'colonna';
  /** Tasti B e A per cambiare modo (PC). Attivi solo se c'è un pannello per schermata. */
  scorciatoie?: boolean;
  /** Contenuto mostrato in più nel modo Approfondita (es. «Alternative» e «Linee concrete»): lo prepara chi usa il pannello, con dati veri. */
  approfondimento?: ComponentChildren;
  /**
   * Colore che l'utente sta studiando in questa schermata (`null`: nessuno, come in Esplora). Se il testo dice «tu» a un
   * colore diverso si scrive quale. Assente: la nota non serve.
   */
  contestoColore?: 'w' | 'b' | null;
}

/**
 * La riga che dice chi è «tu»: solo se il testo in vista (`testo`) si rivolge a qualcuno e quel qualcuno non è il colore che
 * si studia (`null`: nessuno).
 */
export function NotaTu({ you, colore, testo }: { you: 'w' | 'b' | undefined; colore: 'w' | 'b' | null; testo: string }) {
  if (!you || you === colore || !parlaATu(testo)) return null;
  return <p class="pannello-tu" data-testid="pannello-tu">{parola(you === 'w' ? 'ui.tuBianco' : 'ui.tuNero')}</p>;
}

/** Vero sotto i 600 px (telefono): la forma `auto` diventa scheda dal basso. */
function useTelefono(): boolean {
  const query = '(max-width: 599px)';
  const [si, setSi] = useState(() => typeof window.matchMedia === 'function' && window.matchMedia(query).matches);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia(query);
    const aggiorna = () => setSi(mq.matches);
    aggiorna();
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, []);
  return si;
}

function inCampo(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  return !!el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName));
}

function ChipLinea({ s, notazione, onLinea }: { s: Extract<Segmento, { tipo: 'linea' }>; notazione: Notazione; onLinea?: Props['onLinea'] }) {
  return (
    <Chip
      class="chip-linea"
      etichetta={parola('ui.mostraLinea', { mosse: etichettaMosse(s.mosse.map((m) => m.san), notazione) })}
      onClick={() => onLinea?.({ fen: s.fen, mosse: s.mosse.map((m) => m.uci) })}
    >
      {s.mosse.map((m, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <MossaSan san={m.san} notazione={notazione} />
        </span>
      ))}
    </Chip>
  );
}

// Segni che non devono finire da soli a capo dopo un chip.
const PUNTEGGIATURA = /^[.,;:!?)»]+/;

export function Testo({ paragrafi, notazione, onLinea }: { paragrafi: Paragrafo[]; notazione: Notazione; onLinea?: Props['onLinea'] }) {
  return (
    <>
      {paragrafi.map((p, i) => (
        <p key={i} class="pannello-paragrafo">
          {p.segmenti.map((s, j) => {
            if (s.tipo === 'testo') {
              // La punteggiatura iniziale sta già accanto al chip precedente.
              return <span key={j}>{p.segmenti[j - 1]?.tipo === 'linea' ? s.testo.replace(PUNTEGGIATURA, '') : s.testo}</span>;
            }
            const dopo = p.segmenti[j + 1];
            const segno = dopo?.tipo === 'testo' ? PUNTEGGIATURA.exec(dopo.testo)?.[0] : undefined;
            const chip = <ChipLinea key={j} s={s} notazione={notazione} onLinea={onLinea} />;
            return segno ? <span key={j} class="chip-con-segno">{chip}<span>{segno}</span></span> : chip;
          })}
        </p>
      ))}
    </>
  );
}

export function PannelloSpiegazioni({
  titolo, spiegazione, conValutazione = false, notazione = 'simboli', modoIniziale = 'base', onModo,
  onLinea, lineaAttiva = false, onRipristina, forma = 'auto', scorciatoie = false, approfondimento,
  contestoColore,
}: Props) {
  const [modo, setModo] = useState<ModoSpiegazione>(modoIniziale);
  const [aperta, setAperta] = useState(true); // solo per la scheda (telefono)
  const idCorpo = useId();
  const maniglia = useRef<HTMLButtonElement>(null);
  const telefono = useTelefono();
  const scheda = forma === 'scheda' || (forma === 'auto' && telefono);
  const cambia = (m: ModoSpiegazione) => {
    setModo(m);
    onModo?.(m);
  };
  // Il gestore dei tasti deve vedere sempre l'ultimo `cambia`/`onModo`, senza riagganciarsi a ogni disegno.
  const cambiaRef = useRef(cambia);
  cambiaRef.current = cambia;

  const testo = spiegazione ? (modo === 'base' ? spiegazione.base : spiegazione.deep) : '';
  const paragrafi = useMemo(
    () => (spiegazione ? segmentiDaMarkup(testo, spiegazione.pos, spiegazione.move) : null),
    [spiegazione, testo],
  );

  useEffect(() => {
    if (!scorciatoie) return;
    const giu = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || inCampo(e.target) || pannelloAperto()) return; // con un dialogo aperto i tasti A e B non fanno nulla
      const k = e.key.toLowerCase();
      if (k === 'b') cambiaRef.current('base');
      else if (k === 'a') cambiaRef.current('approfondita');
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, [scorciatoie]);

  const nonDisp = !spiegazione && conValutazione ? parola('stato.spiegazioneMancante') : undefined;
  return (
    <section
      class={`pannello ${scheda ? 'pannello-scheda' : 'pannello-colonna'}${scheda && !aperta ? ' pannello-chiuso' : ''}`}
      data-forma={scheda ? 'scheda' : 'colonna'}
      aria-label={titolo}
      onKeyDown={(e) => {
        if (!scheda || e.key !== 'Escape') return;
        // Il corpo si nasconde: se il fuoco era dentro (es. su un chip) finirebbe sul body, quindi passa alla maniglia.
        const dentro = (e.target as HTMLElement).closest('.pannello-corpo');
        setAperta(false);
        if (dentro) maniglia.current?.focus();
      }}
    >
      <button
        ref={maniglia}
        type="button"
        class="pannello-maniglia"
        aria-expanded={aperta}
        aria-controls={idCorpo}
        aria-label={parola(aperta ? 'ui.riduciSpiegazione' : 'ui.apriSpiegazione')}
        onClick={() => setAperta(!aperta)}
      >
        <span class="pannello-barretta" aria-hidden="true" />
        <Icona nome={aperta ? 'giu' : 'su'} dimensione={20} />
      </button>
      <header class="pannello-testata">
        <h2 class="pannello-titolo">{titolo}</h2>
        <Segmentato<ModoSpiegazione>
          opzioni={[{ valore: 'base', etichetta: parola('imp.base') }, { valore: 'approfondita', etichetta: parola('imp.approfondita') }]}
          valore={modo}
          onCambia={cambia}
          etichetta={parola('ui.tipoSpiegazione')}
        />
      </header>
      <div class="pannello-corpo" id={idCorpo} data-testid="pannello-corpo">
        {paragrafi && contestoColore !== undefined && <NotaTu you={spiegazione?.you} colore={contestoColore} testo={testo} />}
        {paragrafi ? (
          <Testo paragrafi={paragrafi} notazione={notazione} onLinea={onLinea} />
        ) : (
          <StatoNonDisponibile {...(nonDisp ? { testo: nonDisp } : {})} />
        )}
        {/* Con la valutazione ma senza testo le alternative e le linee, che sono dati, si mostrano lo stesso. */}
        {modo === 'approfondita' && (paragrafi || conValutazione) && approfondimento}
        {lineaAttiva && (
          <button type="button" class="pulsante pulsante-testuale pannello-ripristina" onClick={onRipristina}>
            <Icona nome="ripristina" dimensione={20} />
            {parola('all.ripristina')}
          </button>
        )}
      </div>
    </section>
  );
}
