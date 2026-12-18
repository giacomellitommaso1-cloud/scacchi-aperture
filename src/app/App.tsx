import { useEffect, useRef } from 'preact/hooks';
import { Sezione } from '../screens/Sezione';
import { Icona } from '../ui/Icona';
import { Marchio } from '../ui/Marchio';
import { AvvisoAggiornamento } from './AvvisoAggiornamento';
import { Navigazione } from './Navigazione';
import { TITOLI } from './navigazione';
import { avviaRouter, eraAutomatica, rottaCorrente, vai } from './router';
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

  useEffect(() => {
    const stopRouter = avviaRouter();
    const stopTema = avviaTema();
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

  // Scorciatoie: «G» poi O, E, R, P, S (DESIGN 7).
  useEffect(() => {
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
  }, []);

  const inAllenamento = rotta === 'allenamento';
  return (
    <div class={inAllenamento ? 'guscio senza-nav' : 'guscio'}>
      <a class="salta" href="#contenuto" onClick={(e) => { e.preventDefault(); document.getElementById('titolo-pagina')?.focus(); }}>
        Salta al contenuto
      </a>
      {!inAllenamento && <Navigazione rotta={rotta} />}
      <header class="testata">
        {inAllenamento ? (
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
      </header>
      <main id="contenuto" class="contenuto" key={rotta}>
        <Sezione rotta={rotta} />
      </main>
      <AvvisoAggiornamento />
    </div>
  );
}
