// Allenamento (V1-043, DESIGN 3.7). La sessione è di `trainer`; qui c'è solo la presentazione. Nessun testo scacchistico:
// mosse, nomi, spiegazioni, confutazioni e valutazioni arrivano dai dati; ciò che manca è «non disponibile».
import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import { apriStorage, motoreAutomatico } from '../app/motore-completo';
import { creaSuoni } from '../board/suoni';
import { fermatiQui, schermoIntero } from '../app/schermo-intero';
import { applicaUci, arroccoUciStandard } from '../core/chess';
import type { Color } from '../core/model/types';
import { findLine } from '../core/repertoire';
import { minutiPiano } from '../core/srs';
import { dati, DatiError } from '../data';
import {
  creaSessione, fenDopo, type FuoriRepertorio, type SessioneAllenamento, type SpiegazioneMossa, type StatoFuori, type StatoSessione,
} from '../trainer';
import { BarraValutazione } from '../ui/BarraValutazione';
import { Chip, Pulsante, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { Comprimibile } from '../ui/Controlli';
import { useDoppioTocco } from '../ui/doppio-tocco';
import { apriStrato } from '../ui/indietro';
import { Mossa, sanDi as san } from '../ui/Mossa';
import { inOrizzontale, latoEntro } from '../ui/orizzontale';
import { MossaSan } from '../ui/MossaSan';
import { descriviSan, etichettaMosse, type Notazione } from '../ui/notazione';
import { NotaTu, PannelloSpiegazioni, type ModoSpiegazione } from '../ui/PannelloSpiegazioni';
import { pannelloAperto } from '../ui/pila';
import { Scacchiera } from '../ui/Scacchiera';
import { primaFrase, segmentiDaMarkup } from '../ui/spiegazioni';
import { Dialogo, FoglioInferiore } from '../ui/Sovrapposti';
import { StatoVuoto } from '../ui/StatoVuoto';
import {
  carica, fusoOrario, hashAllenamento, leggiParametri, PAROLE_VALUTAZIONE, prossimoRipasso, quante, valorePrincipio,
  type Parametri, type Pronto, type Caricato,
} from './allenamento-dati';
import { movimentoRidotto, useRegista, type Tavola } from './allenamento-regista';
import { AVVISI } from './repertorio-dati';
import './allenamento.css';

/** Dopo un cambio di passo i comandi non rispondono per un attimo: il secondo di un doppio tocco non fa nulla. */
const ARMA_MS = 350;
/** Quanto resta «Giusto!» prima di andare avanti da soli. */
const AVANZA_MS = 900;
/** Dopo un errore si anima solo la risposta dell'avversario: il resto della linea sta nel chip e si vede toccandolo. */
const PUNIZIONE_MAX = 1;
const CHIAVE_SPIEGA = 'scacchi-aperture:spiega-sempre';

const Titolo = ({ visibile = true }: { visibile?: boolean }) => (
  <h1 id="titolo-pagina" tabIndex={-1} class={visibile ? undefined : 'solo-lettori'}>Allenamento</h1>
);

/** Lascia la schermata senza aggiungere voci alla cronologia: Indietro non riapre la sessione. */
const lascia = (hash: string): void => window.location.replace(hash);

export function Allenamento() {
  const [hash, setHash] = useState(window.location.hash);
  const [giro, setGiro] = useState(0);
  useEffect(() => {
    const cambia = () => {
      if (!window.location.hash.startsWith('#/allenamento')) return;
      setHash(window.location.hash);
      setGiro((g) => g + 1);
    };
    window.addEventListener('hashchange', cambia);
    return () => window.removeEventListener('hashchange', cambia);
  }, []);
  if (!impostazioniPronte.value) return <><Titolo /><StatoCaricamento /></>;
  return <Corsa key={giro} parametri={leggiParametri(hash)} />;
}

function Corsa({ parametri }: { parametri: ReturnType<typeof leggiParametri> }) {
  const [esito, setEsito] = useState<Caricato | { stato: 'carico' } | { stato: 'errore'; testo: string }>({ stato: 'carico' });
  const [tentativo, setTentativo] = useState(0);
  const [modo, setModo] = useState(parametri.modo);
  const uscita = parametri.scheda ? '#/statistiche' : parametri.repertorio ? '#/repertorio' : '#/oggi';
  const esci = useRef<() => void>(() => lascia(uscita));

  useEffect(() => {
    schermoIntero.value = () => esci.current();
    return () => { schermoIntero.value = null; };
  }, []);

  useEffect(() => {
    let vivo = true;
    setEsito({ stato: 'carico' });
    void (async () => {
      try {
        const st = await apriStorage();
        const i = impostazioni.value;
        const r = await carica(parametri, st, dati(), i);
        if (vivo) setEsito(r);
      } catch (e) {
        // Si mostrano solo messaggi scritti per l'utente: mai quelli tecnici del browser.
        const testo = e instanceof DatiError ? e.testoUtente
          : e instanceof Error && (e.name === 'StorageError' || e.message === AVVISI.dati) ? e.message
            : 'Non riesco ad aprire questi dati. Riprova.';
        if (vivo) setEsito({ stato: 'errore', testo });
      }
    })();
    return () => { vivo = false; };
  }, [tentativo]);

  if (esito.stato === 'carico') return <><Titolo /><StatoCaricamento etichetta="Preparo l'allenamento" /></>;
  if (esito.stato === 'errore') {
    return <><Titolo /><StatoErrore frase={esito.testo} onRiprova={() => setTentativo(tentativo + 1)} /></>;
  }
  if (esito.stato !== 'pronto') {
    const frase = esito.stato === 'senza-repertorio'
      ? 'Non hai ancora un repertorio. Scegline uno e le sue mosse compaiono qui.'
      : esito.stato === 'repertorio-assente'
        ? 'Questo repertorio non c’è più.'
        : esito.stato === 'posizione-assente'
          ? 'Questa posizione non è più nel tuo repertorio.'
        : 'Le linee di questo repertorio non ci sono più nei dati.';
    return (
      <>
        <Titolo />
        <StatoVuoto
          illustrazione="scacchiera"
          frase={frase}
          azione={<a class="pulsante pulsante-primario" href="#/repertorio">{esito.stato === 'senza-repertorio' ? 'Scegli un repertorio' : 'Vai al repertorio'}</a>}
        />
      </>
    );
  }

  const n = quante(esito.oggi);
  if (!modo && n.ripassi + n.nuove > 0) {
    const inizia = (m: NonNullable<Parametri['modo']>) => {
      // Il modo resta nell'indirizzo: dopo una ricarica si riprende subito da dove si era.
      window.history.replaceState(window.history.state, '', hashAllenamento({ ...(parametri.repertorio ? { repertorio: parametri.repertorio } : {}), modo: m }));
      setModo(m);
    };
    const nomi = [...esito.nomi.values()].map((x) => x.nome);
    return (
      <>
        <Titolo />
        <section class="all-scelta" aria-label="Cosa vuoi fare" data-testid="all-scelta">
          <p class="all-scelta-nome">{parametri.repertorio ? nomi.join(', ') : `${nomi.length === 1 ? nomi[0] : 'Tutto il repertorio'}`}</p>
          <p data-testid="all-conteggio">Posizioni da ripassare: {n.ripassi}. Posizioni nuove: {n.nuove}. Circa {Math.max(1, minutiPiano(n.ripassi, n.nuove, esito.oggi.tempi).totale)} min.</p>
          {esito.avviso && <p class="all-nota" role="status">{esito.avviso}</p>}
          {esito.giaOggi > 0 && <Ripresa n={esito.giaOggi} />}
          <div class="all-scelta-azioni">
            <Pulsante variante="primario" onClick={() => inizia('piano')} data-testid="all-inizia">Inizia</Pulsante>
            {n.ripassi > 0 && n.nuove > 0 && <Pulsante onClick={() => inizia('ripassa')} data-testid="all-ripassa">Solo ripasso</Pulsante>}
            {n.ripassi > 0 && n.nuove > 0 && <Pulsante onClick={() => inizia('impara')} data-testid="all-impara">Solo posizioni nuove</Pulsante>}
          </div>
        </section>
      </>
    );
  }
  return <Gioco pronto={esito} parametri={parametri} modo={modo ?? 'piano'} uscita={uscita} esci={esci} />;
}

// ---- La sessione ----------------------------------------------------------------------------------

type Vista = 'esito' | 'soluzione' | 'prova' | 'prova-ok';
type ConPasso = Extract<StatoSessione, { passo: unknown }>;
/** `colore`: quello della scheda della mossa, che in un piano misto può non essere quello della scheda sullo schermo. */
interface Precedente { fen: string; mossa: string; colore: Color; spiegazione: SpiegazioneMossa }

const freccia = (uci: string, tipo: 'giusta' | 'errore' | 'alternativa') => ({ da: uci.slice(0, 2), a: uci.slice(2, 4), tipo });

/** La prima frase del perché, subito in vista: il resto si apre a richiesta (DESIGN 3.7). */
function PrimaFrase({ x, colore, notazione, children }: { x: SpiegazioneMossa; colore: Color; notazione: Notazione; children?: ComponentChildren }) {
  const paragrafi = x.tipo === 'ok' ? segmentiDaMarkup(x.spiegazione.base, x.spiegazione.pos, x.spiegazione.move) : null;
  const inVista = paragrafi ? primaFrase(paragrafi) : [];
  return (
    <>
      {x.tipo === 'ok' && paragrafi && <NotaTu you={x.spiegazione.you} colore={colore} testo={inVista.map((s) => (s.tipo === 'testo' ? s.testo : ' ')).join('')} />}
      <p class="all-frase" data-testid="all-frase">
        {children}
        {paragrafi
          ? inVista.map((s, i) => (s.tipo === 'testo' ? <span key={i}>{s.testo}</span> : (
            <span key={i} class="all-mossa">
              {s.mosse.map((m, j) => (
                <span key={j}>{j > 0 && ' '}<span aria-hidden="true"><MossaSan san={m.san} notazione={notazione} /></span><span class="solo-lettori">{descriviSan(m.san)}</span></span>
              ))}
            </span>
          )))
          : 'Analisi non disponibile.'}
      </p>
    </>
  );
}

/** Il contatore conta solo ciò che resta da fare: chi riprende lo deve sapere. */
const Ripresa = ({ n }: { n: number }) => (
  <p class="all-nota" role="status" data-testid="all-ripresa">
    Riprendi: oggi hai già fatto {n === 1 ? '1 posizione' : `${n} posizioni`}. Il contatore conta quelle che restano.
  </p>
);

/** Vibrazione leggera su errore e fine sessione (DESIGN 5): tace con «Riduci animazioni» o con i suoni spenti. */
function vibra(): void {
  if (movimentoRidotto() || !impostazioni.value.suoni || navigator.userActivation?.hasBeenActive === false) return;
  navigator.vibrate?.(60);
}

function ancheTelefono(): number {
  if (typeof window.matchMedia !== 'function') return 640;
  if (inOrizzontale()) return latoEntro(window.innerHeight - 60);
  // Due colonne solo su PC e sui tablet in orizzontale (come in allenamento.css).
  if (window.matchMedia('(min-width: 1024px), (min-width: 700px) and (orientation: landscape)').matches) return latoEntro(window.innerHeight - 160);
  // Telefono in verticale: tutta la larghezza, lasciando posto a testata, messaggio, comandi e spiegazione.
  return latoEntro(window.innerHeight - 340);
}

function useLato(): number {
  const [lato, setLato] = useState(ancheTelefono);
  useEffect(() => {
    const aggiorna = () => setLato(ancheTelefono());
    window.addEventListener('resize', aggiorna);
    return () => window.removeEventListener('resize', aggiorna);
  }, []);
  return lato;
}

interface PropsGioco {
  pronto: Pronto;
  parametri: ReturnType<typeof leggiParametri>;
  modo: NonNullable<Parametri['modo']>;
  uscita: string;
  esci: { current: () => void };
}

function Gioco({ pronto, parametri, modo, uscita, esci }: PropsGioco) {
  const imp = impostazioni.value;
  const notazione = imp.notazione;
  const lato = useLato();
  const [suoni] = useState(() => creaSuoni());
  const { tavola, regia, copione } = useRegista((fen, uci) => {
    if (!impostazioni.value.suoni || document.visibilityState === 'hidden') return;
    const x = san(fen, uci);
    suoni.suona(/[+#]/.test(x) ? 'scacco' : x.includes('x') ? 'cattura' : 'computer', impostazioni.value.volume);
  });

  const [s, setS] = useState<StatoSessione | null>(null);
  const [vista, setVista] = useState<Vista>('esito');
  const [risposta, setRisposta] = useState<'giusta' | 'no' | null>(null);
  /** Che cosa dire di un tentativo di «Riprova» diverso dalla mossa del repertorio: rosso solo se la mossa non è tra le buone. */
  const [nota, setNota] = useState<{ testo: string; errore: boolean } | null>(null);
  const [spiega, setSpiega] = useState(false);
  const [sempre, setSempre] = useState(() => { try { return localStorage.getItem(CHIAVE_SPIEGA) === '1'; } catch { return false; } });
  const [modoSpiegazione, setModoSpiegazione] = useState<ModoSpiegazione>(imp.spiegazione);
  const [precedente, setPrecedente] = useState<Precedente | null>(null);
  const [foglio, setFoglio] = useState(false);
  const [anteprima, setAnteprima] = useState(false);
  const [fuori, setFuori] = useState<StatoFuori | null>(null);
  const [consiglio, setConsiglio] = useState(false);
  const [girata, setGirata] = useState(false);
  const [armato, setArmato] = useState(false);
  const [conferma, setConferma] = useState(false);
  const [valutazione, setValutazione] = useState<{ cp?: number; matto?: number } | null>(null);
  const [prossimo, setProssimo] = useState<string | null>(null);

  const sessione = useRef<SessioneAllenamento>(null as unknown as SessioneAllenamento);
  const stato = useRef<StatoSessione | null>(null);
  const vistaRef = useRef<Vista>('esito');
  const deviazione = useRef<FuoriRepertorio | null>(null);
  const animate = useRef(0); // mosse della deviazione già mostrate
  const occupato = useRef(false);
  const sempreRef = useRef(sempre);
  sempreRef.current = sempre;
  const daLeggere = useRef(false); // l'utente ha chiesto la spiegazione: non si va avanti da soli
  const salvata = useRef<Tavola | null>(null); // la scacchiera prima di un'anteprima
  const inizio = useRef(0); // quando la domanda è diventata giocabile
  const avanzamento = useRef<number | undefined>(undefined);
  const arma = useRef<number | undefined>(undefined);
  const nonSalvata = useRef(false);

  const cambiaVista = (v: Vista) => { vistaRef.current = v; setVista(v); };
  const protezione = useDoppioTocco(ARMA_MS, {
    poi: () => {
      arma.current = window.setTimeout(() => setArmato(true), ARMA_MS);
      // Il tempo per leggere «Giusto!» e toccare «Perché?» parte quando i comandi sono a schermo, anche su un telefono lento.
      if (puoAvanzare()) programmaAvanzamento();
    },
  });
  const riarma = () => {
    protezione.blocca();
    setArmato(false);
    clearTimeout(arma.current);
  };
  const fermaAvanzamento = () => { clearTimeout(avanzamento.current); avanzamento.current = undefined; };

  const avanzaDaGiusta = () => {
    fermaAvanzamento();
    const n = stato.current;
    if (!n || n.fase !== 'giusta' || deviazione.current) return;
    const d = sessione.current.uscita(parametri.fuori ? { sempre: true } : {});
    if (!d) return sessione.current.avanti();
    deviazione.current = d;
    animate.current = 0;
    setSpiega(false);
    setAnteprima(false);
    d.iscrivi(suFuori);
    suFuori(d.stato());
    riarma();
  };
  const programmaAvanzamento = () => {
    fermaAvanzamento();
    avanzamento.current = window.setTimeout(avanzaDaGiusta, AVANZA_MS);
  };
  /** Si va avanti da soli solo dopo una risposta giusta che l'utente non sta leggendo, con l'app in vista. */
  const puoAvanzare = (): boolean => stato.current?.fase === 'giusta' && !deviazione.current && !sempreRef.current
    && !daLeggere.current && !salvata.current && document.visibilityState !== 'hidden';

  function suFuori(f: StatoFuori): void {
    setFuori(f);
    if (f.fase === 'tocca-a-te' && animate.current !== f.mosse.length) {
      animate.current = f.mosse.length;
      setConsiglio(false);
      const prima = fenDopo(f.mosse.slice(0, -1));
      regia.cambia({ fen: prima, ultima: f.mosse[f.mosse.length - 2], frecce: [], cerchi: [], bloccata: true });
      regia.avvia([...regia.mosse(prima, f.mosse.slice(-1), 300), { dopo: 0, fai: () => regia.cambia({ bloccata: false }) }]);
    } else if (f.fase === 'fine') {
      regia.concludi();
      regia.cambia({ bloccata: true, frecce: [], cerchi: [] });
    }
  }

  /** Con il testo molto grande scorre la pagina: tornando alla posizione la scacchiera si riporta tutta in vista. */
  const scacchieraInVista = () => document.querySelector('.all-campo .scacchiera-radice')?.scrollIntoView?.({ block: 'nearest' });

  /** Porta la scacchiera alla posizione da giocare, mostrando le ultime mosse; restituisce i passi. */
  function versoLaDomanda(passo: ConPasso['passo']) {
    const continua = passo.continua && regia.attuale().fen === passo.fenPartenza;
    const k = continua ? 0 : Math.max(0, passo.mosse.length - 2);
    const da = fenDopo(passo.mosse.slice(0, k), passo.fenPartenza);
    regia.cambia({ ...(continua ? {} : { fen: da, ultima: passo.mosse[k - 1] }), frecce: [], cerchi: [], bloccata: true });
    return regia.mosse(da, passo.mosse.slice(k), 350, 250);
  }

  /** Senza una risposta da mostrare la mossa sbagliata si ritira dopo un istante. */
  function annullaMossa(n: Extract<StatoSessione, { fase: 'errore' }>): void {
    regia.avvia([{ dopo: 600, fai: () => regia.cambia({ fen: n.passo.fen, ultima: n.passo.mosse.at(-1), frecce: [], cerchi: [] }) }]);
  }

  function mostraPunizione(n: Extract<StatoSessione, { fase: 'errore' }>): void {
    if (n.confutazione.stato !== 'pronta') return;
    const da = applicaUci(n.passo.fen, n.mossaGiocata);
    const linea = n.confutazione.linea.slice(0, PUNIZIONE_MAX);
    regia.cambia({ fen: da, ultima: n.mossaGiocata, frecce: [], cerchi: [], bloccata: true });
    regia.avvia([
      { dopo: 300, fai: () => regia.cambia({ frecce: [freccia(linea[0]!, 'errore')] }) },
      ...regia.mosse(da, linea, 400, 400),
    ]);
  }

  const suonaEsito = (tipo: 'giusto' | 'errore') => {
    if (impostazioni.value.suoni) suoni.suona(tipo, impostazioni.value.volume);
  };

  function suStato(n: StatoSessione): void {
    const prima = stato.current;
    stato.current = n;
    setS(n);
    const nuovo = !prima || prima.fase !== n.fase || ('passo' in n && 'passo' in prima && n.passo !== prima.passo);
    if (!nuovo) {
      if (n.fase === 'domanda') {
        if (n.avviso && occupato.current) {
          // Risposta non salvata: la scacchiera torna alla domanda, si può ripetere la mossa.
          occupato.current = false;
          nonSalvata.current = true;
          setRisposta(null);
          regia.avvia([{ dopo: 300, fai: () => regia.cambia({ fen: n.passo.fen, ultima: n.passo.mosse.at(-1), bloccata: false }) }]);
        }
        if (n.suggerimento) {
          const { da, a } = n.suggerimento;
          regia.cambia(a ? { frecce: [freccia(da + a, 'giusta')], cerchi: [] } : { cerchi: [{ casa: da, tipo: 'giusta' }], frecce: [] });
        }
      } else if (n.fase === 'errore' && prima?.fase === 'errore' && prima.confutazione !== n.confutazione && vistaRef.current === 'esito') {
        if (n.confutazione.stato === 'non-disponibile') annullaMossa(n);
        else mostraPunizione(n);
      }
      return;
    }

    fermaAvanzamento();
    deviazione.current = null;
    occupato.current = false;
    nonSalvata.current = false;
    cambiaVista('esito');
    setRisposta(null);
    setNota(null);
    setSpiega(sempreRef.current);
    daLeggere.current = false;
    setFuori(null);
    setFoglio(false);
    setAnteprima(false);
    salvata.current = null;
    riarma();
    if (n.fase === 'domanda' || n.fase === 'presentazione') scacchieraInVista();

    switch (n.fase) {
      case 'domanda':
        // Dopo una mossa di passaggio «la mossa di prima» non sarebbe più quella appena giocata; nel richiamo e nella prova
        // finale si gioca senza aiuti.
        if (n.passo.momento === 'passaggio' || n.passo.momento === 'richiamo' || n.passo.momento === 'finale') setPrecedente(null);
        regia.avvia([...versoLaDomanda(n.passo), { dopo: 0, fai: () => { inizio.current = performance.now(); regia.cambia({ bloccata: false }); } }]);
        break;
      case 'presentazione': {
        setPrecedente(null);
        const passi = versoLaDomanda(n.passo);
        regia.avvia([
          ...passi,
          { dopo: 250, fai: () => regia.cambia({ frecce: [freccia(n.mossaGiusta, 'giusta')] }) },
          ...regia.mosse(n.passo.fen, [n.mossaGiusta], 500),
        ]);
        break;
      }
      case 'giusta':
        suonaEsito('giusto');
        regia.cambia({ cerchi: [{ casa: n.mossa.slice(2, 4), tipo: 'giusta' }], frecce: [], bloccata: true });
        setPrecedente({ fen: n.passo.fen, mossa: n.mossa, colore: n.passo.color, spiegazione: n.spiegazione });
        break; // si va avanti da soli: il conto parte a schermata disegnata (`protezione`)
      case 'alternativa':
      case 'non-giudicata':
        setPrecedente(null);
        regia.cambia({ bloccata: true });
        regia.avvia([{
          dopo: 500,
          fai: () => regia.cambia({
            fen: n.passo.fen, ultima: n.passo.mosse.at(-1),
            frecce: [freccia(n.mossaGiocata, 'alternativa'), freccia(n.mossaGiusta, 'giusta')],
          }),
        }]);
        break;
      case 'errore':
        setPrecedente(null);
        regia.cambia({ cerchi: [{ casa: n.mossaGiocata.slice(2, 4), tipo: 'errore' }], frecce: [], bloccata: true });
        suonaEsito('errore');
        vibra();
        if (n.confutazione.stato === 'pronta') mostraPunizione(n);
        else if (n.confutazione.stato === 'non-disponibile') annullaMossa(n);
        break;
      case 'fine':
        if (n.motivo === 'completata') vibra();
        regia.ferma();
        break;
    }
  }

  const [motore] = useState(() => (typeof Worker === 'undefined' ? null : motoreAutomatico()));

  useEffect(() => {
    const se = creaSessione({
      storage: pronto.storage, alberi: pronto.alberi, oggi: pronto.oggi, modo, dati: dati(), motore, timeZone: fusoOrario(),
      toleranceCp: impostazioni.value.tolleranzaCp, ...(parametri.seme !== undefined ? { seme: parametri.seme } : {}),
    });
    sessione.current = se;
    se.iscrivi(suStato);
    // «Ancora 5 minuti» e «Impara nuove linee» da Oggi: a piano finito si aggiunge subito ciò che era rimasto fuori.
    const primo = se.stato();
    if (parametri.ancora && primo.fase === 'fine' && primo.motivo === 'vuota' && primo.puoAncora) se.ancora();
    suStato(se.stato());
    // Il motore si avvia in anticipo (serve solo se si sbaglia), a schermata già pronta.
    const avvio = window.setTimeout(() => motore?.avvia(), 1200);

    let nascosta = 0;
    const visibilita = () => {
      if (document.visibilityState === 'hidden') {
        nascosta = performance.now();
        fermaAvanzamento();
        regia.concludi();
      } else {
        if (nascosta) inizio.current += performance.now() - nascosta;
        nascosta = 0;
        if (puoAvanzare()) programmaAvanzamento();
      }
    };
    document.addEventListener('visibilitychange', visibilita);
    return () => {
      document.removeEventListener('visibilitychange', visibilita);
      clearTimeout(avvio);
      fermaAvanzamento();
      clearTimeout(arma.current);
      se.chiudi();
      motore?.termina();
      suoni.chiudi();
    };
  }, []);

  const onMossa = (m: { uci: string; fenDopo: string }): boolean => {
    const n = stato.current;
    const t = regia.attuale();
    if (!n || t.bloccata || !('passo' in n)) return false;
    let uci: string;
    try { uci = arroccoUciStandard(t.fen, m.uci); } catch { return false; }
    const posa = () => regia.cambia({ fen: m.fenDopo, ultima: uci, frecce: [], cerchi: [], bloccata: true });
    const d = deviazione.current;
    if (d) {
      if (d.stato().fase !== 'tocca-a-te') return false;
      posa();
      void d.muovi(uci);
      return true;
    }
    const attesa = pronto.indice.get(n.passo.cardId)!.uci;
    const giusta = uci === arroccoUciStandard(n.passo.fen, attesa);
    if (vistaRef.current === 'prova') {
      posa();
      if (giusta) { cambiaVista('prova-ok'); setNota(null); riarma(); } else {
        setNota(n.fase === 'non-giudicata' ? { testo: 'Non è la mossa del repertorio. Prova ancora.', errore: false }
          : (n.fase === 'alternativa' || n.fase === 'errore') && n.buone.includes(uci)
            ? { testo: 'Buona, ma nel tuo repertorio c’è un’altra mossa.', errore: false }
            : { testo: 'Non è questa. Prova ancora.', errore: true });
        regia.avvia([{ dopo: 500, fai: () => regia.cambia({ fen: n.passo.fen, ultima: n.passo.mosse.at(-1), bloccata: false }) }]);
      }
      return true;
    }
    if (n.fase !== 'domanda' || occupato.current) return false;
    occupato.current = true;
    posa();
    // L'esito si dice subito, senza aspettare il salvataggio e i dati.
    setRisposta(giusta ? 'giusta' : 'no');
    setNota(null);
    setFoglio(false);
    void sessione.current.rispondi(uci, { ms: performance.now() - inizio.current });
    return true;
  };

  // ---- Comandi ------------------------------------------------------------------------------------

  const conPausa = (f: () => void) => (e?: Event) => { if (!protezione.troppoPresto(e)) f(); };
  const indizio = (e?: Event) => {
    const n = stato.current;
    if (n?.fase !== 'domanda' || occupato.current || deviazione.current || protezione.troppoPresto(e)) return;
    if (salvata.current) ripristina();
    sessione.current.suggerimento();
  };
  const salta = conPausa(() => { if (!occupato.current) sessione.current.salta(); });
  const fermati = conPausa(() => sessione.current.fermati());
  const avanti = (e?: Event) => {
    const n = stato.current;
    if (n?.fase === 'giusta') avanzaDaGiusta();
    else if (!protezione.troppoPresto(e)) sessione.current.avanti();
  };
  const vediGiusta = conPausa(() => {
    const n = stato.current;
    if (!n || !('mossaGiusta' in n)) return;
    cambiaVista('soluzione');
    scacchieraInVista();
    setNota(null);
    setAnteprima(false);
    salvata.current = null;
    regia.cambia({ fen: n.passo.fen, ultima: n.passo.mosse.at(-1), frecce: [freccia(n.mossaGiusta, 'giusta')], cerchi: [], bloccata: true });
    regia.avvia(regia.mosse(n.passo.fen, [n.mossaGiusta], 500, 600));
    riarma();
  });
  const riprova = conPausa(() => {
    const n = stato.current;
    if (!n || !('passo' in n)) return;
    cambiaVista('prova');
    scacchieraInVista();
    setNota(null);
    setAnteprima(false);
    salvata.current = null;
    regia.ferma();
    regia.cambia({ fen: n.passo.fen, ultima: n.passo.mosse.at(-1), frecce: [], cerchi: [], bloccata: false });
    riarma();
  });
  const perche = () => {
    fermaAvanzamento();
    daLeggere.current = true;
    setSpiega(true);
  };
  const cambiaSempre = () => {
    const v = !sempre;
    setSempre(v);
    try { localStorage.setItem(CHIAVE_SPIEGA, v ? '1' : '0'); } catch { /* vale solo per questa visita */ }
    if (stato.current?.fase === 'giusta' && v) perche();
  };

  // Un chip della spiegazione fa vedere la linea sulla scacchiera; «Ripristina» riporta tutto com'era.
  const mostraLinea = (l: { fen: string; mosse: string[] }) => {
    fermaAvanzamento();
    setFoglio(false);
    if (!salvata.current) {
      regia.concludi();
      salvata.current = regia.attuale();
    }
    setAnteprima(true);
    regia.cambia({ fen: l.fen, ultima: undefined, frecce: [], cerchi: [], bloccata: true });
    regia.avvia(regia.mosse(l.fen, l.mosse, 500, 300));
  };
  const ripristina = () => {
    regia.ferma();
    if (salvata.current) regia.cambia(salvata.current);
    salvata.current = null;
    setAnteprima(false);
    scacchieraInVista();
    document.querySelector<HTMLElement>('.all [data-primario]')?.focus({ preventScroll: true });
  };

  // ---- Indietro, «Esci», tastiera, fuoco ------------------------------------------------------------

  const avviso = s?.fase === 'domanda' || s?.fase === 'fine' ? s.avviso : undefined;
  esci.current = () => { if (nonSalvata.current || avviso) setConferma(true); else lascia(uscita); };
  // «Indietro» consuma lo strato dell'avviso: si riapre quando il dialogo si chiude, altrimenti la volta dopo si uscirebbe senza conferma.
  useLayoutEffect(() => (avviso && !conferma ? apriStrato(() => setConferma(true)) : undefined), [avviso !== undefined, conferma]);

  const tasti = useRef<(e: KeyboardEvent) => void>(() => {});
  tasti.current = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || pannelloAperto()) return;
    const t = e.target as HTMLElement;
    if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === 's' && !e.shiftKey) indizio(e);
    else if (k === 'f' && !e.shiftKey) setGirata((g) => !g);
    else if (e.key === 'Enter' && !t.closest('button, a, [role="gridcell"], summary')) {
      document.querySelector<HTMLElement>('[data-primario]')?.click();
    }
  };
  useEffect(() => {
    const giu = (e: KeyboardEvent) => tasti.current(e);
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, []);

  // «Fermati qui» vive nella testata dell'app finché c'è una sessione in corso.
  const inCorso = s !== null && s.fase !== 'fine';
  useLayoutEffect(() => {
    fermatiQui.value = inCorso ? fermati : null;
    return () => { fermatiQui.value = null; };
  }, [inCorso]);

  // La sfumatura in fondo al pannello dice che sotto c'è dell'altro.
  const pannelloRef = useRef<HTMLDivElement>(null);
  const segnaAltro = () => {
    const x = pannelloRef.current;
    if (x) x.dataset['altro'] = x.scrollHeight - x.scrollTop - x.clientHeight > 4 ? 'si' : 'no';
  };
  useEffect(() => {
    const x = pannelloRef.current;
    if (!x || typeof MutationObserver === 'undefined') return;
    const cambi = new MutationObserver(segnaAltro);
    cambi.observe(x, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['open', 'hidden', 'class'] });
    const misure = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(segnaAltro);
    misure?.observe(x);
    segnaAltro();
    return () => { cambi.disconnect(); misure?.disconnect(); };
  }, [inCorso]);

  // Il pulsante premuto può sparire: il fuoco va all'azione principale (mai via dalla scacchiera se si sta ancora giocando).
  const passo = s && 'passo' in s ? s.passo : null;
  useEffect(() => {
    if (!s || s.fase === 'domanda' || s.fase === 'giusta') return;
    if (s.fase === 'fine') { document.getElementById('all-fine-titolo')?.focus(); return; }
    const a = document.activeElement;
    if (!a || a === document.body || a.closest('.scacchiera')) document.querySelector<HTMLElement>('[data-primario]')?.focus({ preventScroll: true });
  }, [s?.fase, passo, vista]);

  // Con il testo molto grande la pagina può essere scorsa: il messaggio dell'errore non resta sotto la testata.
  const confutazione = s?.fase === 'errore' ? s.confutazione.stato : null;
  useEffect(() => {
    if (!confutazione || vista !== 'esito') return;
    const riga = document.querySelector('.all-riga');
    if (!riga) return;
    const coperto = (document.querySelector('.testata')?.getBoundingClientRect().bottom ?? 0) - riga.getBoundingClientRect().top;
    if (coperto > 0) window.scrollBy(0, -coperto - 8);
  }, [confutazione, vista]);

  // La valutazione compare solo dopo la risposta, ed è quella della linea della mossa mostrata (se i dati l'hanno).
  const mossaValutata = !s || fuori ? null
    : s.fase === 'giusta' ? s.mossa
      : s.fase === 'errore' && vista === 'esito' ? s.mossaGiocata
        : 'mossaGiusta' in s && s.fase !== 'presentazione' && vista !== 'prova' ? s.mossaGiusta : null;
  useEffect(() => {
    setValutazione(null);
    if (!mossaValutata || !passo) return;
    let vivo = true;
    dati().posizione(passo.key).then((r) => {
      const pv = r?.eval ? findLine(r.eval, mossaValutata) : undefined;
      if (vivo && pv) setValutazione({ ...(typeof pv.cp === 'number' ? { cp: pv.cp } : {}), ...(typeof pv.mate === 'number' ? { matto: pv.mate } : {}) });
    }, () => {});
    return () => { vivo = false; };
  }, [mossaValutata, passo?.key]);

  useEffect(() => {
    if (s?.fase !== 'fine') return;
    let vivo = true;
    prossimoRipasso(pronto.storage, pronto.indice).then((p) => { if (vivo) setProssimo(p); }, () => {});
    return () => { vivo = false; };
  }, [s?.fase, s?.fase === 'fine' ? s.riepilogo.posizioni : 0]);

  if (!s) return <><Titolo /><StatoCaricamento /></>;

  const dialogo = (
    <Dialogo
      aperto={conferma}
      titolo="Uscire dall'allenamento?"
      frase="L'ultima risposta non è stata salvata. Le altre restano."
      etichettaConferma="Esci"
      etichettaAnnulla="Resta"
      onConferma={() => lascia(uscita)}
      onAnnulla={() => setConferma(false)}
    />
  );

  if (s.fase === 'fine') {
    const r = s.riepilogo;
    return (
      <div class="all-fine" data-testid="all-fine" data-armato={armato ? 'si' : 'no'}>
        <h1 id="titolo-pagina" tabIndex={-1} class="solo-lettori">Allenamento</h1>
        <h2 id="all-fine-titolo" tabIndex={-1}>
          {s.motivo === 'vuota' ? 'Niente da ripassare' : s.motivo === 'fermata' ? 'Ti sei fermato' : 'Sessione finita'}
        </h2>
        {s.motivo === 'fermata' && <p>Hai fatto {r.posizioni} di {r.totale}. Bene così.</p>}
        {s.motivo === 'vuota' && <p>Per adesso hai finito.</p>}
        {s.motivo !== 'vuota' && (
          <dl class="all-numeri">
            <div><dt>Posizioni</dt><dd data-testid="all-posizioni">{r.posizioni}</dd></div>
            <div><dt>Giuste al primo tentativo</dt><dd data-testid="all-giuste">{r.giusteAlPrimoColpo}</dd></div>
            <div><dt>Da rivedere</dt><dd data-testid="all-rivedere">{r.daRivedere}</dd></div>
            {r.saltate > 0 && <div><dt>Saltate</dt><dd data-testid="all-saltate">{r.saltate}</dd></div>}
          </dl>
        )}
        {s.avviso && <p class="all-nota" role="alert">{s.avviso}</p>}
        {prossimo && <p data-testid="all-prossimo">Prossimo ripasso: {prossimo}.</p>}
        <div class="all-scelta-azioni">
          <Pulsante variante="primario" onClick={() => lascia(uscita)} data-testid="all-fatto">Fatto</Pulsante>
          {s.puoAncora && <Pulsante onClick={conPausa(() => sessione.current.ancora())} data-testid="all-ancora">Ancora 5 minuti</Pulsante>}
          {s.motivo === 'vuota' && modo === 'ripassa' && pronto.oggi.piano.news.length > 0 && (
            <Pulsante href={hashAllenamento({ ...(parametri.repertorio ? { repertorio: parametri.repertorio } : {}), modo: 'impara' })}>Impara nuove posizioni</Pulsante>
          )}
        </div>
        {r.errori.length > 0 && (
          <section aria-labelledby="all-errori-t">
            <h3 id="all-errori-t">Da rivedere</h3>
            <ul class="all-errori">
              {r.errori.map((e) => {
                const fen = `${e.cardId.slice(2)} 0 1`;
                return (
                  <li key={`${e.cardId} ${e.giocata}`} data-testid="all-errore">
                    Hai giocato <Mossa fen={fen} uci={e.giocata} notazione={notazione} />, nel repertorio c'è <Mossa fen={fen} uci={e.giusta} notazione={notazione} />
                    {e.volte > 1 ? ` (${e.volte} volte)` : ''}
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        {dialogo}
      </div>
    );
  }

  const p = s.passo;
  const attesaUci = pronto.indice.get(p.cardId)!.uci;
  const nome = pronto.nomi.get(p.alberoId);
  const ultimaAvversario = p.mosse.length ? { fen: fenDopo(p.mosse.slice(0, -1), p.fenPartenza), uci: p.mosse.at(-1)! } : null;

  // Perdita piccola: non si dice che la mossa non funziona, solo che il repertorio ne ha un'altra.
  const lieve = s.fase === 'errore' && s.confutazione.stato === 'pronta' && !s.confutazione.grave;

  // Finché la confutazione è in arrivo non si sa quanto pesa l'errore: messaggio neutro, che non cambia tono due volte.
  const inSospeso = s.fase === 'errore' && s.confutazione.stato === 'in-arrivo';

  // Messaggio: una sola frase, annunciata dal lettore di schermo.
  let tono: 'info' | 'giusto' | 'errore' = 'info';
  let messaggio: ComponentChildren = null;
  if (fuori) {
    messaggio = fuori.fase === 'fine'
      ? 'Deviazione finita.'
      : fuori.fase === 'attesa'
        ? 'L’avversario sta per muovere.'
        : (
          <>
            L'avversario è uscito dal repertorio. Gioca come vuoi ({fuori.numero} di {fuori.massimo}).
            <span class="solo-lettori"> Ha giocato {descriviSan(san(fenDopo(fuori.mosse.slice(0, -1)), fuori.mosse.at(-1)!))}.</span>
          </>
        );
  } else if (s.fase === 'domanda') {
    // Finché i dati non dicono se è un errore o una buona alternativa, l'esito resta neutro.
    if (risposta === 'giusta') { tono = 'giusto'; messaggio = 'Giusto!'; } else if (risposta === 'no') { messaggio = 'Non è la mossa del repertorio.'; } else if (avviso) {
      tono = 'errore'; messaggio = avviso;
    } else if (s.suggerimento) {
      messaggio = s.suggerimento.a
        ? <>La mossa è <Mossa fen={p.fen} uci={attesaUci} notazione={notazione} />. Giocala.</>
        : `Suggerimento: muovi il pezzo in ${s.suggerimento.da}.`;
    } else {
      messaggio = (
        <>
          Tocca a te
          {ultimaAvversario && <span class="solo-lettori">. L'avversario ha giocato {descriviSan(san(ultimaAvversario.fen, ultimaAvversario.uci))}</span>}
          {p.riproposta && <span class="all-etichetta">Di nuovo</span>}
        </>
      );
    }
  } else if (s.fase === 'presentazione') {
    messaggio = <>Posizione nuova: la mossa è <Mossa fen={p.fen} uci={s.mossaGiusta} notazione={notazione} />.</>;
  } else if (s.fase === 'giusta') {
    tono = 'giusto';
    messaggio = <><span>Giusto!</span><span class="solo-lettori"> Hai giocato {descriviSan(san(p.fen, s.mossa))}.</span></>;
  } else if (vista === 'prova') {
    messaggio = nota?.testo ?? 'Riprova: gioca la mossa del repertorio.';
    if (nota?.errore) tono = 'errore';
  } else if (vista === 'prova-ok') {
    tono = 'giusto';
    messaggio = 'Giusto! È la mossa del repertorio.';
  } else if (vista === 'soluzione') {
    messaggio = <>La mossa giusta è <Mossa fen={p.fen} uci={s.mossaGiusta} notazione={notazione} />.</>;
  } else if (s.fase === 'errore') {
    tono = lieve || inSospeso ? 'info' : 'errore';
    messaggio = (
      <>
        {inSospeso ? 'Non è la mossa del repertorio.' : lieve ? 'Nel repertorio c’è un’altra mossa.' : 'Non è questa.'}
        <span class="solo-lettori">
          {' '}Hai giocato {descriviSan(san(p.fen, s.mossaGiocata))}.
          {s.confutazione.stato === 'pronta' ? ` Risposta dell'avversario: ${descriviSan(san(s.confutazione.fenDopo, s.confutazione.linea[0]!))}.` : ''}
        </span>
      </>
    );
  } else if (s.fase === 'alternativa') {
    const segmenti = segmentiDaMarkup(s.testo, p.key)?.flatMap((x) => x.segmenti) ?? [];
    messaggio = (
      <>
        {segmenti.map((x, i) => (x.tipo === 'testo' ? <span key={i}>{x.testo}</span> : x.mosse.map((m) => <Mossa key={m.uci} fen={x.fen} uci={m.uci} notazione={notazione} />)))}
      </>
    );
  } else {
    messaggio = <>{s.testo.replace(/\.$/, '')}. La mossa del repertorio è <Mossa fen={p.fen} uci={s.mossaGiusta} notazione={notazione} />.</>;
  }

  // Spiegazione sotto i comandi.
  const pannello = (titolo: string, x: SpiegazioneMossa | { tipo: 'in-arrivo' }, colore: Color = p.color) => (x.tipo === 'in-arrivo'
    ? <StatoCaricamento etichetta="Carico la spiegazione" />
    : (
      <PannelloSpiegazioni
        titolo={titolo}
        spiegazione={x.tipo === 'ok' ? x.spiegazione : null}
        contestoColore={colore}
        notazione={notazione}
        modoIniziale={modoSpiegazione}
        onModo={setModoSpiegazione}
        onLinea={mostraLinea}
        forma="colonna"
        scorciatoie
      />
    ));

  let spiegazione: ComponentChildren = null;
  if (fuori) {
    if (fuori.fase === 'tocca-a-te') {
      const c = fuori.suggerimento;
      spiegazione = (
        <div class="all-fuori" data-testid="all-fuori">
          {!consiglio && <Pulsante onClick={() => setConsiglio(true)} data-testid="all-consiglio">Suggerimento del motore</Pulsante>}
          {consiglio && (
            <p data-testid="all-consiglio-testo" role="status">
              {c.stato === 'in-arrivo' ? 'Il motore sta guardando…' : c.stato === 'non-disponibile' ? c.testo : (
                <>Il motore giocherebbe <Mossa fen={fuori.fen} uci={c.uci} notazione={notazione} />: {PAROLE_VALUTAZIONE[c.valutazione.scala]}
                  {c.valutazione.scala === 'equilibrio' ? '' : ` del ${c.valutazione.lato === 'w' ? 'Bianco' : 'Nero'}`}.</>
              )}
            </p>
          )}
          <Comprimibile titolo="Principi da seguire">
            <ul class="all-principi">
              {fuori.principi.map((x) => <li key={x.id}><span>{x.testo}</span><span class="all-nota">{valorePrincipio(x)}</span></li>)}
            </ul>
          </Comprimibile>
        </div>
      );
    }
  } else if (s.fase === 'presentazione') {
    spiegazione = pannello('Perché questa mossa', s.spiegazione);
  } else if (s.fase === 'giusta') {
    spiegazione = spiega ? pannello('Perché questa mossa', s.spiegazione) : <PrimaFrase x={s.spiegazione} colore={p.color} notazione={notazione} />;
  } else if (s.fase === 'domanda') {
    if (precedente && !anteprima && !s.suggerimento && !risposta) {
      // Si va avanti senza aspettare: la frase della mossa appena giocata resta leggibile sotto la domanda nuova.
      spiegazione = (
        <PrimaFrase x={precedente.spiegazione} colore={precedente.colore} notazione={notazione}>
          La mossa di prima, <Mossa fen={precedente.fen} uci={precedente.mossa} notazione={notazione} />:{' '}
        </PrimaFrase>
      );
    }
  } else if (vista === 'soluzione' || vista === 'prova-ok') {
    spiegazione = pannello('Perché sì', s.spiegazioneGiusta);
  } else if (vista === 'esito') {
    if (s.fase !== 'errore') spiegazione = pannello('Perché la mossa del repertorio', s.spiegazioneGiusta);
    else if (s.confutazione.stato === 'in-arrivo') spiegazione = <StatoCaricamento etichetta="Analizzo la mossa" />;
    else if (s.confutazione.stato === 'non-disponibile') spiegazione = <div class="non-disponibile" role="status" data-testid="all-senza-analisi"><p>{s.confutazione.testo}</p></div>;
    else {
      const c = s.confutazione;
      let f = c.fenDopo;
      const sans = c.linea.map((u) => { const x = san(f, u); f = applicaUci(f, u); return x; });
      spiegazione = (
        <>
          <div class="all-linea">
            <span>La risposta:</span>
            <Chip class="chip-linea" etichetta={`Guarda la linea: ${etichettaMosse(sans, notazione)}`} onClick={() => mostraLinea({ fen: c.fenDopo, mosse: c.linea })}>
              {sans.map((x, i) => <span key={i}>{i > 0 && ' '}<MossaSan san={x} notazione={notazione} /></span>)}
            </Chip>
          </div>
          <PannelloSpiegazioni
            titolo={c.grave ? 'Perché non funziona' : 'Nel repertorio c’è un’altra mossa'}
            spiegazione={c.spiegazione}
            contestoColore={p.color}
            conValutazione
            notazione={notazione}
            modoIniziale={modoSpiegazione}
            onModo={setModoSpiegazione}
            onLinea={mostraLinea}
            forma="colonna"
            scorciatoie
          />
        </>
      );
    }
  }

  function mostraPunizioneDaCapo() {
    const n = stato.current;
    if (n?.fase !== 'errore') return;
    salvata.current = null;
    setAnteprima(false);
    mostraPunizione(n);
  }

  const gira = <Pulsante onClick={() => setGirata(!girata)} aria-pressed={girata} data-testid="all-gira">Gira</Pulsante>;
  const primario = (testo: string, f: () => void, id: string) => (
    <button type="button" class="pulsante pulsante-primario" onClick={f} data-primario data-testid={id}>{testo}</button>
  );
  let azioni: ComponentChildren;
  if (fuori) {
    azioni = fuori.fase === 'fine'
      ? primario('Continua', conPausa(() => sessione.current.avanti()), 'all-avanti')
      : <>{primario('Torna alle mie linee', conPausa(() => sessione.current.avanti()), 'all-avanti')}{gira}</>;
  } else if (s.fase === 'domanda') {
    azioni = (
      <>
        {s.suggerimento?.a
          ? null
          : <Pulsante onClick={indizio} data-testid="all-indizio">{s.suggerimento ? 'Mostra la mossa' : 'Suggerimento'}</Pulsante>}
        <Pulsante onClick={salta} data-testid="all-salta">Salta</Pulsante>
        {gira}
        {precedente && !s.suggerimento && !risposta && (
          <Pulsante variante="testuale" onClick={() => setFoglio(true)} data-testid="all-perche-prima">Perché la mossa di prima?</Pulsante>
        )}
      </>
    );
  } else if (s.fase === 'presentazione') {
    azioni = <>{primario('Ora provo', avanti, 'all-provo')}<Pulsante onClick={salta} data-testid="all-salta">Salta</Pulsante>{gira}</>;
  } else if (s.fase === 'giusta') {
    azioni = (
      <>
        {primario('Avanti', avanti, 'all-avanti')}
        {!spiega && <Pulsante onClick={perche} data-testid="all-perche">Perché?</Pulsante>}
        {gira}
      </>
    );
  } else if (s.fase === 'errore' && vista === 'esito') {
    azioni = <>{primario('Vedi la mossa giusta', vediGiusta, 'all-giusta')}<Pulsante onClick={avanti} data-testid="all-avanti">Avanti</Pulsante></>;
  } else {
    azioni = (
      <>
        {primario('Avanti', avanti, 'all-avanti')}
        {vista !== 'prova' && <Pulsante onClick={riprova} data-testid="all-riprova">Riprova</Pulsante>}
        {vista === 'prova' && <Pulsante onClick={vediGiusta} data-testid="all-giusta">Mostra la mossa</Pulsante>}
      </>
    );
  }

  const orientamento = (p.color === 'w') !== girata ? 'bianco' : 'nero';
  const { fatte, totale } = s.progresso;

  return (
    <div class="all" data-testid="all" data-fase={fuori ? 'fuori' : s.fase} data-vista={vista} data-armato={armato ? 'si' : 'no'} data-scheda={p.cardId}>
      <h1 id="titolo-pagina" tabIndex={-1} class="solo-lettori">Allenamento</h1>
      <div class="all-testa">
        <div class="all-testa-riga">
          <p class="all-nome">
            <span data-testid="all-progresso">{fatte}/{totale}</span>
            {nome && <span class="all-apertura">{nome.nome}{nome.originale && <span lang="en"> ({nome.originale})</span>}</span>}
          </p>
        </div>
        <div class="all-barra" role="progressbar" aria-label="Posizioni fatte" aria-valuemin={0} aria-valuemax={totale} aria-valuenow={fatte}>
          <div style={{ width: `${totale ? Math.round((fatte / totale) * 100) : 0}%` }} />
        </div>
      </div>
      <div class="all-riga">
        <p class={`all-messaggio all-messaggio-${fuori ? 'fuori' : tono}`} role="status" aria-atomic="true" data-testid="all-messaggio"><span>{messaggio}</span></p>
        {/* Pausa e ripeti della risposta animata (DESIGN 5): accanto al messaggio, dove non tolgono righe alla spiegazione. */}
        {/* Una mossa toccata nella spiegazione è sulla scacchiera: «Ripristina» sta qui, sempre in vista. */}
        {anteprima && <Pulsante variante="testuale" onClick={ripristina} data-testid="all-ripristina">Ripristina</Pulsante>}
        {!anteprima && !fuori && s.fase === 'errore' && vista === 'esito' && s.confutazione.stato === 'pronta' && (
          <Pulsante
            variante="testuale"
            data-testid="all-pausa"
            data-stesso-comando
            aria-label={copione === 'scorre' ? 'Pausa la risposta' : copione === 'pausa' ? 'Riprendi la risposta' : 'Ripeti la risposta'}
            onClick={() => (copione === 'scorre' ? regia.pausa() : copione === 'pausa' ? regia.riprendi() : mostraPunizioneDaCapo())}
          >
            {copione === 'scorre' ? 'Pausa' : copione === 'pausa' ? 'Riprendi' : 'Ripeti'}
          </Pulsante>
        )}
      </div>
      <div class="all-campo">
        <div class="all-valutazione" data-visibile={valutazione ? 'si' : 'no'}>
          {valutazione && <BarraValutazione valutazione={valutazione} direzione={inOrizzontale() ? 'verticale' : 'orizzontale'} girata={orientamento === 'nero'} />}
        </div>
        <Scacchiera
          fen={tavola.fen}
          ultimaMossa={tavola.ultima}
          orientamento={orientamento}
          bloccata={tavola.bloccata}
          frecce={tavola.frecce}
          cerchi={tavola.cerchi}
          stile={imp.stile}
          suoni={imp.suoni}
          volume={imp.volume}
          latoMassimo={lato}
          onMossa={onMossa}
          etichetta={`Scacchiera dell'allenamento, ${orientamento} in basso`}
        />
      </div>
      <div class="all-azioni">{azioni}</div>
      <div class="all-pannello" ref={pannelloRef} onScroll={segnaAltro}>
        {pronto.avviso && s.fase === 'domanda' && !precedente && <p class="all-nota">{pronto.avviso}</p>}
        {pronto.giaOggi > 0 && s.progresso.fatte === 0 && (s.fase === 'domanda' || s.fase === 'presentazione') && <Ripresa n={pronto.giaOggi} />}
        {spiegazione}
        {!fuori && (s.fase === 'giusta' || s.fase === 'presentazione') && (
          <label class="all-sempre">
            <input type="checkbox" checked={sempre} onChange={cambiaSempre} data-testid="all-sempre" /> Spiega ogni mossa giusta
          </label>
        )}
      </div>
      <FoglioInferiore aperto={foglio && precedente !== null} titolo="La mossa di prima" onChiudi={() => setFoglio(false)}>
        {precedente && (
          <>
            <p>Hai giocato <Mossa fen={precedente.fen} uci={precedente.mossa} notazione={notazione} />.</p>
            {pannello('Perché questa mossa', precedente.spiegazione, precedente.colore)}
          </>
        )}
      </FoglioInferiore>
      {dialogo}
    </div>
  );
}
