import type { ComponentType } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Pigra, Sezione } from '../screens/Sezione';
import { Icona } from '../ui/Icona';
import { Marchio } from '../ui/Marchio';
import { avviaIndietro } from '../ui/indietro';
import { AreaToast } from '../ui/Sovrapposti';
import { AvvisoAggiornamento } from './AvvisoAggiornamento';
import { avviaImpostazioni, impostazioni } from './impostazioni';
import { Navigazione } from './Navigazione';
import { dimenticaPasso, primoAvvioFatto, segnaPrimoAvvioFatto } from './primo-avvio';
import { TITOLI } from './navigazione';
import { avviaRouter, eraAutomatica, rottaCorrente, vai } from './router';
import { fermatiQui, schermoIntero } from './schermo-intero';
import { avviaTema } from './tema';

const SCORCIATOIE: Record<string, 'oggi' | 'esplora' | 'repertorio' | 'puzzle' | 'statistiche'> = {
  o: 'oggi',
  e: 'esplora',
  r: 'repertorio',
  p: 'puzzle',
  s: 'statistiche',
};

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
    let prove = 0;
    let id = 0;
    const prova = () => {
      const t = document.getElementById('titolo-pagina');
      if (t) { dopoPrimoAvvio.current = false; t.focus({ preventScroll: true }); } else if (++prove < 30) id = requestAnimationFrame(prova);
    };
    prova();
    return () => cancelAnimationFrame(id);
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

  // «Altro» esiste solo sul telefono: su schermi più larghi si torna a Oggi.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 600px)');
    const controlla = () => {
      if (mq.matches && rottaCorrente.value === 'altro') vai('oggi', true);
    };
    controlla();
    mq.addEventListener('change', controlla);
    return () => mq.removeEventListener('change', controlla);
  }, [rotta]);

  // Titolo della scheda e focus sul titolo dopo un cambio di sezione (non al primo caricamento).
  useEffect(() => {
    document.title = `${TITOLI[rotta]} · Scacchi Aperture`;
    const automatica = eraAutomatica(rotta); // letto sempre, così il flag si azzera anche al primo render
    if (primaVolta.current) {
      primaVolta.current = false;
      return;
    }
    if (automatica) return;
    document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
  }, [rotta]);

  // Scorciatoie: «G» poi O, E, R, P, S (DESIGN 7). Non durante il primo avvio.
  useEffect(() => {
    if (!fatto) return;
    let attesa = 0;
    const giu = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat || e.isComposing || inCampoDiTesto(e.target)) return;
      const k = e.key.toLowerCase();
      if (attesa && Date.now() < attesa && SCORCIATOIE[k]) {
        attesa = 0;
        e.preventDefault();
        vai(SCORCIATOIE[k]);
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
  const esciSchermo = fatto ? schermoIntero.value : null; // puzzle in corso: niente barra, resta «Esci»
  const senzaBarra = inAllenamento || esciSchermo !== null;
  return (
    <div class={!fatto ? 'guscio senza-nav guscio-primo-avvio' : senzaBarra ? 'guscio senza-nav' : 'guscio'}>
      <a class="salta" href="#contenuto" onClick={(e) => { e.preventDefault(); document.getElementById('titolo-pagina')?.focus(); }}>
        Salta al contenuto
      </a>
      {!fatto && <AvvisoAggiornamento />}
      {!fatto && <Pigra carica={() => import('../screens/PrimoAvvio').then((m) => () => <m.PrimoAvvio onFine={fineAvvio} />)} />}
      {fatto && !senzaBarra && <Navigazione rotta={rotta} />}
      {fatto && <header class="testata">
        {esciSchermo ? (
          <button type="button" class="pulsante pulsante-testuale" onClick={esciSchermo}>
            <Icona nome="chiudi" dimensione={20} />
            Esci
          </button>
        ) : inAllenamento ? (
          <a class="pulsante pulsante-testuale" href="#/oggi">
            <Icona nome="chiudi" dimensione={20} />
            Esci
          </a>
        ) : (
          <span class="testata-marchio">
            <Marchio dimensione={28} />
            <span>Scacchi Aperture</span>
          </span>
        )}
        {inAllenamento && fermatiQui.value && (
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
