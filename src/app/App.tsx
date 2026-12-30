import type { ComponentType } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Pigra, Sezione } from '../screens/Sezione';
import { Icona } from '../ui/Icona';
import { avviaIndietro } from '../ui/indietro';
import { AreaToast } from '../ui/Sovrapposti';
import { AvvisoAggiornamento } from './AvvisoAggiornamento';
import { avviaImpostazioni, impostazioni } from './impostazioni';
import { Navigazione } from './Navigazione';
import { dimenticaPasso, primoAvvioFatto, segnaPrimoAvvioFatto } from './primo-avvio';
import { TITOLI, VOCI } from './navigazione';
import { avviaRouter, eraAutomatica, rottaCorrente, vai, type Rotta } from './router';
import { barraPropria, fermatiQui, schermoIntero } from './schermo-intero';
import { testo } from '../testi';
import { avviaTema } from './tema';

/** «G» poi il tasto della voce; «e», «r» e «s» restano dai tasti di prima. */
const SCORCIATOIE: Partial<Record<string, Rotta>> = {
  ...Object.fromEntries(VOCI.map((v) => [v.tasto, v.rotta])),
  e: 'esplora',
  r: 'repertorio',
  s: 'statistiche',
};

/**
 * Porta il fuoco sul titolo, anche se la schermata lo disegna dopo o lo sostituisce caricando (il segnaposto lascia il
 * posto al titolo vero). Dopo la prima volta lo rimette solo se è finito su BODY: non lo toglie a chi si è già mosso.
 */
function fuocoSulTitolo(): () => void {
  let messo: HTMLElement | null = null;
  let subito = true;
  const prova = () => {
    const t = document.getElementById('titolo-pagina');
    if (!t || t === messo) return;
    const ora = document.activeElement;
    const libero = messo ? ora === document.body : subito || !document.getElementById('contenuto')?.contains(ora);
    if (!libero) return;
    messo = t;
    t.focus({ preventScroll: true });
  };
  prova();
  subito = false;
  const guarda = new MutationObserver(prova);
  guarda.observe(document.body, { childList: true, subtree: true });
  const fine = window.setTimeout(() => guarda.disconnect(), 10_000);
  return () => {
    guarda.disconnect();
    clearTimeout(fine);
  };
}

function inCampoDiTesto(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  if (!el) return false;
  const ruolo = el.getAttribute?.('role');
  return (
    el.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) ||
    ruolo === 'textbox' || ruolo === 'combobox' || ruolo === 'searchbox'
  );
}

export function App() {
  const rotta = rottaCorrente.value;
  const primaVolta = useRef(true);
  const [fatto, setFatto] = useState(() => primoAvvioFatto());
  const dopoPrimoAvvio = useRef(false);
  const fineAvvio = () => {
    segnaPrimoAvvioFatto();
    dimenticaPasso();
    dopoPrimoAvvio.current = true;
    vai('oggi', true);
    setFatto(true);
  };

  // Finito il primo avvio il pulsante premuto sparisce: il fuoco va al titolo di Oggi (non resta su BODY).
  useEffect(() => {
    if (!fatto || !dopoPrimoAvvio.current) return;
    dopoPrimoAvvio.current = false;
    return fuocoSulTitolo();
  }, [fatto]);

  // Il motore completo (e il suo indicatore) arriva dopo il primo disegno: non pesa sul caricamento.
  const [Indicatore, setIndicatore] = useState<ComponentType | null>(null);
  useEffect(() => {
    let vivo = true;
    import('./IndicatoreMotore').then((m) => { if (vivo) setIndicatore(() => m.IndicatoreMotore); }, () => { /* senza rete e senza cache: niente indicatore */ });
    return () => { vivo = false; };
  }, []);

  useEffect(() => {
    const stopRouter = avviaRouter();
    avviaIndietro();
    const stopTema = avviaTema(impostazioni.value.tema);
    avviaImpostazioni(); // legge il profilo e applica tema e movimento
    return () => {
      stopRouter();
      stopTema();
    };
  }, []);

  // Titolo della scheda (nella lingua scelta) e fuoco sul titolo dopo un cambio di pagina (non al primo caricamento).
  const nomePagina = testo(TITOLI[rotta]);
  useEffect(() => {
    document.title = nomePagina ? `${nomePagina} · Scacchi Aperture` : 'Scacchi Aperture';
  }, [rotta, nomePagina]);
  useEffect(() => {
    const automatica = eraAutomatica(rotta); // letto sempre, così il flag si azzera anche al primo render
    if (primaVolta.current) {
      primaVolta.current = false;
      return;
    }
    if (automatica) return;
    return fuocoSulTitolo();
  }, [rotta]);

  // Scorciatoie: «G» poi O, A, P, L, T (DESIGN_V3 4.28). Non durante il primo avvio.
  useEffect(() => {
    if (!fatto) return;
    let attesa = 0;
    const giu = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat || e.isComposing || inCampoDiTesto(e.target)) return;
      const k = e.key.toLowerCase();
      if (attesa && Date.now() < attesa && Object.hasOwn(SCORCIATOIE, k)) {
        attesa = 0;
        e.preventDefault();
        vai(SCORCIATOIE[k]!);
      } else if (k === 'g') {
        attesa = Date.now() + 1500;
      } else {
        attesa = 0;
      }
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, [fatto]);

  const inAllenamento = fatto && rotta === 'allenamento';
  const esciSchermo = fatto ? schermoIntero.value : null; // puzzle o lezione in corso: niente menù, resta «Esci»
  const propria = fatto && barraPropria.value;
  const senzaBarra = inAllenamento || esciSchermo !== null || propria;
  return (
    <div class={!fatto ? 'guscio senza-nav guscio-primo-avvio' : senzaBarra ? 'guscio senza-nav' : 'guscio'}>
      <a class="salta" href="#contenuto" onClick={(e) => { e.preventDefault(); (document.getElementById('titolo-pagina') ?? document.querySelector<HTMLElement>('main h1'))?.focus(); }}>
        {testo('comune.saltaContenuto') || 'Salta al contenuto'}
      </a>
      {!fatto && <AvvisoAggiornamento />}
      {!fatto && <Pigra carica={() => import('../screens/PrimoAvvio').then((m) => () => <m.PrimoAvvio onFine={fineAvvio} />)} />}
      {fatto && !senzaBarra && <Navigazione rotta={rotta} />}
      {/* Solo per «Esci» e «Fermati qui»: senza comandi la testata non si vede. */}
      {fatto && <header class="testata">
        {propria ? null : esciSchermo ? (
          <button type="button" class="pulsante pulsante-testuale" onClick={esciSchermo}>
            <Icona nome="chiudi" dimensione={20} />
            {testo('comune.esci')}
          </button>
        ) : inAllenamento ? (
          <a class="pulsante pulsante-testuale" href="#/oggi">
            <Icona nome="chiudi" dimensione={20} />
            {testo('comune.esci')}
          </a>
        ) : null}
        {!propria && inAllenamento && fermatiQui.value && (
          <button type="button" class="pulsante pulsante-testuale testata-ferma" onClick={fermatiQui.value} data-testid="all-ferma">Fermati qui</button>
        )}
      </header>}
      {/* Nel flusso della pagina, sotto la testata: ha un posto suo e non copre mai comandi o testo. */}
      {fatto && <AvvisoAggiornamento />}
      {fatto && (
        <main id="contenuto" class="contenuto" key={rotta}>
          <Sezione rotta={rotta} />
        </main>
      )}
      {Indicatore && <Indicatore />}
      <AreaToast />
    </div>
  );
}
