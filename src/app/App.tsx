import type { ComponentType } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Pigra, Sezione } from '../screens/Sezione';
import { Icona } from '../ui/Icona';
import { avviaIndietro } from '../ui/indietro';
import { pannelloAperto } from '../ui/pila';
import { Pulsante, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { AreaToast } from '../ui/Sovrapposti';
import { mostraToast } from '../ui/toast';
import { AvvisoAggiornamento } from './AvvisoAggiornamento';
import { avviaImpostazioni, impostazioni, impostazioniPronte } from './impostazioni';
import { Navigazione } from './Navigazione';
import { apriStorage, usaArchivio } from './archivio';
import {
  avvioDaRifare, cercaProgressi, dimenticaPasso, passoSalvato, primoAvvioFatto, segnaPrimoAvvioFatto,
  type FineAvvio,
} from './primo-avvio';
import { TITOLI, VOCI } from './navigazione';
import { avviaRouter, eraAutomatica, indirizzoRimandato, rottaCorrente, vai, type Rotta } from './router';
import { barraPropria, schermoIntero } from './schermo-intero';
import { StorageError } from '../storage/errors';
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

/** Dopo quanto, senza sapere se ci sono progressi, si dice che si sta aspettando. */
const ATTESA_LUNGA_MS = 4000;

export function App() {
  const rotta = rottaCorrente.value;
  const primaVolta = useRef(true);
  // `null`: senza il segno sul dispositivo si guarda prima se ci sono già dei progressi (arriva dalla versione 1, o ha
  // perso solo quel segno): chi ne ha non rivede il primo avvio.
  const [stato, setFatto] = useState<boolean | null>(() => (primoAvvioFatto() ? true : passoSalvato() === 'benvenuto' ? null : false));
  // Finché non si sa, niente primo avvio: dopo un po' si dice che cosa si aspetta, e si può riprovare.
  const [attesa, setAttesa] = useState<'breve' | 'lunga' | 'guasta'>('breve');
  // «Continua senza i progressi»: si entra con un archivio vuoto che non scrive, e il primo avvio non si segna come fatto.
  const [senza, setSenza] = useState(false);
  const senzaScelto = useRef(false);
  useEffect(() => {
    if (stato !== null) return;
    const lenta = window.setTimeout(() => setAttesa('lunga'), ATTESA_LUNGA_MS);
    void cercaProgressi(apriStorage).then((ha) => {
      clearTimeout(lenta);
      if (senzaScelto.current) return; // risposta arrivata dopo la scelta: non cambia più nulla
      if (ha === 'incerto') return setAttesa('guasta');
      if (ha === 'si') segnaPrimoAvvioFatto();
      setFatto(ha === 'si');
    });
    return () => clearTimeout(lenta);
  }, []);
  const rifa = avvioDaRifare.value;
  const fatto = stato === true && !rifa;
  const mostraAvvio = stato === false || rifa;
  const dopoPrimoAvvio = useRef(false);
  const continuaSenza = () => {
    senzaScelto.current = true;
    void import('./senza-progressi').then((m) => {
      usaArchivio(m.archivioVuoto(() => new StorageError('non-disponibile')));
      // Restano le scelte ricordate dal dispositivo (tema, colori, lingua): non c'è un profilo da leggere.
      impostazioniPronte.value = true;
      dopoPrimoAvvio.current = true;
      setSenza(true);
      setFatto(true);
    }, () => { senzaScelto.current = false; });
  };
  const fineAvvio = (verso: FineAvvio = 'oggi') => {
    if (!senzaScelto.current) segnaPrimoAvvioFatto();
    dimenticaPasso();
    dopoPrimoAvvio.current = true;
    if (rifa) {
      // Rifatto dalle Impostazioni: «Salta» lascia dove si era.
      avvioDaRifare.value = false;
      if (verso !== 'salta') vai(verso);
      return;
    }
    vai(verso === 'salta' ? 'oggi' : verso, true);
    setFatto(true);
  };

  // Un indirizzo di una schermata rimandata ha portato a Oggi: lo si dice, appena c'è l'app (e la lingua).
  const rimandato = indirizzoRimandato.value;
  const fraseRimandato = testo('stato.nonPronta');
  useEffect(() => {
    if (!fatto || !rimandato || !fraseRimandato) return;
    indirizzoRimandato.value = false;
    mostraToast(fraseRimandato);
  }, [fatto, rimandato, fraseRimandato]);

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

  // Il pannello «?» arriva al primo «?»: prima non è scaricato.
  const [Tasti, setTasti] = useState<ComponentType<{ onChiudi: () => void }> | null>(null);

  // Scorciatoie: «?» e «G» poi O, A, P, L, T (DESIGN_V3 4.28). Non durante il primo avvio, nei campi di testo e con un pannello aperto.
  useEffect(() => {
    if (!fatto) return;
    let attesa = 0;
    const giu = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.isComposing || inCampoDiTesto(e.target) || pannelloAperto()) return;
      // «?» si scrive con Maiusc (e su certe tastiere con AltGr): conta il carattere.
      if (e.key === '?' && !e.metaKey) {
        e.preventDefault();
        void import('../ui/Scorciatoie').then((m) => setTasti(() => m.Scorciatoie), () => undefined);
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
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
      {stato === null && attesa !== 'breve' && (
        <main id="contenuto" class="contenuto" data-testid="avvio-attesa">
          {attesa === 'guasta' ? <StatoErrore frase={testo('avvio.nonLetti')} onRiprova={() => window.location.reload()} tornaA={null} /> : (
            <>
              <p role="status">{testo('avvio.attesa')}</p>
              <StatoCaricamento />
              <Pulsante onClick={() => window.location.reload()}>{testo('comune.riprova')}</Pulsante>
            </>
          )}
          <Pulsante variante="testuale" onClick={continuaSenza} data-testid="avvio-senza">{testo('avvio.senza')}</Pulsante>
        </main>
      )}
      {mostraAvvio && <AvvisoAggiornamento />}
      {mostraAvvio && <Pigra carica={() => import('../screens/PrimoAvvio').then((m) => () => <m.PrimoAvvio onFine={fineAvvio} />)} />}
      {fatto && !senzaBarra && <Navigazione rotta={rotta} />}
      {/* Solo per «Esci»: senza comandi la testata non si vede. */}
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
      </header>}
      {/* Nel flusso della pagina, sotto la testata: ha un posto suo e non copre mai comandi o testo. Con la scacchiera in uso
          (allenamento, puzzle, lezione) la sposterebbe: aspetta che si esca. */}
      {fatto && !senzaBarra && <AvvisoAggiornamento />}
      {fatto && senza && !senzaBarra && (
        <div class="avviso-aggiornamento" role="status" data-testid="avviso-senza">
          <span>{testo('avvio.senzaAvviso')}</span>
          <div class="avviso-azioni"><Pulsante variante="testuale" onClick={() => window.location.reload()}>{testo('comune.riprova')}</Pulsante></div>
        </div>
      )}
      {fatto && (
        <main id="contenuto" class="contenuto" key={rotta}>
          <Sezione rotta={rotta} />
        </main>
      )}
      {Indicatore && <Indicatore />}
      {Tasti && <Tasti onChiudi={() => setTasti(null)} />}
      <AreaToast />
    </div>
  );
}
