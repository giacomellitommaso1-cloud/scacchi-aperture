// Allenamento (DESIGN_V3 4.8, SPEC_MEMORIA 7). La sessione è di `trainer`; qui c'è solo la presentazione. Nessun testo
// scacchistico: mosse, nomi, spiegazioni, confutazioni e valutazioni arrivano dai dati; ciò che manca è «non disponibile».
// La scacchiera non si sposta: tutto ciò che le sta intorno ha un'altezza fissa (allenamento.css).
import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import { apriStorage, motoreAutomatico } from '../app/motore-completo';
import { barraPropria } from '../app/schermo-intero';
import { creaSuoni } from '../board/suoni';
import { applicaUci, arroccoUciStandard } from '../core/chess';
import { INITIAL_FEN } from '../core/repertoire';
import { minutiPiano } from '../core/srs';
import { dati, DatiError } from '../data';
import { linguaAttiva, testo, type ChiaveTesto } from '../testi';
import {
  creaSessione, fenDopo, type FuoriRepertorio, type Sezione as ParteSessione, type SessioneAllenamento, type SpiegazioneMossa,
  type StatoFuori, type StatoSessione,
} from '../trainer';
import type { Explanation } from '../core/model/types';
import { Chip, Pulsante, PulsanteIcona, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { Comprimibile } from '../ui/Controlli';
import { useDoppioTocco } from '../ui/doppio-tocco';
import { FoglioSpiegazione } from '../ui/FoglioSpiegazione';
import { FraseMaestro } from '../ui/FraseMaestro';
import { Icona } from '../ui/Icona';
import { apriStrato } from '../ui/indietro';
import type { Espressione } from '../ui/maestri/tipi';
import { Mossa, sanDi as san } from '../ui/Mossa';
import { MossaSan } from '../ui/MossaSan';
import type { Notazione } from '../ui/notazione';
import { pannelloAperto } from '../ui/pila';
import { Scacchiera } from '../ui/Scacchiera';
import { segmentiDaMarkup } from '../ui/spiegazioni';
import { Dialogo, FoglioInferiore } from '../ui/Sovrapposti';
import { StatoVuoto } from '../ui/StatoVuoto';
import { svuotaToast } from '../ui/toast';
import { Timbro, type TipoTimbro } from '../ui/Timbro';
import { Avanzamento, Barra } from '../ui/Titoli';
import {
  carica, dettaLinea, dettaMossa, fraseDati, fusoOrario, hashAllenamento, leggiParametri, titoloAllenamento, paroleValutazione, prossimoRipasso,
  quante, valorePrincipio,
  type Parametri, type Pronto, type Caricato,
} from './allenamento-dati';
import { movimentoRidotto, useRegista, type Tavola } from './allenamento-regista';
import { Fine } from './allenamento/Fine';
import { ChiTu, fraseBreve, testoSpiegazione } from './allenamento/frase';
import { Striscia, type Storia } from './allenamento/Striscia';
import { Varianti } from './allenamento/Varianti';
import { nomeDiLinea, testoNome } from './nomi-aperture';
import { AVVISI } from './repertorio-dati';
import './allenamento.css';

/** Dopo un cambio di passo i comandi non rispondono per un attimo: il secondo di un doppio tocco non fa nulla. */
const ARMA_MS = 350;
/** Dopo un errore si anima solo la risposta dell'avversario: il resto della linea sta nel chip e si vede toccandolo. */
const PUNIZIONE_MAX = 1;
/** Semimosse della risposta scritte nel chip: la linea intera si guarda toccandolo (e l'etichetta la dice tutta). */
const NEL_CHIP = 3;
/** Lato massimo della scacchiera su PC (il resto lo decide il CSS). */
const LATO_MASSIMO = 960;

const FASI: Record<ParteSessione, ChiaveTesto> = {
  impara: 'all.impara', ripeti: 'all.ripeti', ripassi: 'all.ripassi', finale: 'all.provaFinale', partita: 'all.gioca',
};

/** Lascia la schermata senza aggiungere voci alla cronologia: Indietro non riapre la sessione. */
const lascia = (hash: string): void => window.location.replace(hash);

/** Le schermate senza scacchiera: stessa barra, con «Esci». */
function Cornice({ onEsci, children }: { onEsci: () => void; children: ComponentChildren }) {
  return (
    <div class="all-semplice">
      <Barra esci onIndietro={onEsci} titolo={testo('all.titolo')} />
      {children}
    </div>
  );
}

export function Allenamento() {
  const [hash, setHash] = useState(window.location.hash);
  const [giro, setGiro] = useState(0);
  useLayoutEffect(() => {
    barraPropria.value = true;
    // Gli avvisi di prima (per esempio «Repertorio salvato») non si portano qui, sopra comandi e scacchiera.
    svuotaToast();
    return () => { barraPropria.value = false; };
  }, []);
  useEffect(() => {
    const cambia = () => {
      if (!window.location.hash.startsWith('#/allenamento')) return;
      setHash(window.location.hash);
      setGiro((g) => g + 1);
    };
    window.addEventListener('hashchange', cambia);
    return () => window.removeEventListener('hashchange', cambia);
  }, []);
  if (!impostazioniPronte.value) return <Cornice onEsci={() => lascia('#/oggi')}><StatoCaricamento /></Cornice>;
  return <Corsa key={giro} parametri={leggiParametri(hash)} />;
}

function Corsa({ parametri }: { parametri: ReturnType<typeof leggiParametri> }) {
  const [esito, setEsito] = useState<Caricato | { stato: 'carico' } | { stato: 'errore'; testo: string }>({ stato: 'carico' });
  const [tentativo, setTentativo] = useState(0);
  const [modo, setModo] = useState(parametri.modo);
  const uscita = parametri.scheda ? '#/statistiche' : parametri.repertorio ? '#/repertorio' : '#/oggi';
  const esci = () => lascia(uscita);

  useEffect(() => {
    let vivo = true;
    setEsito({ stato: 'carico' });
    void (async () => {
      try {
        const st = await apriStorage();
        const i = impostazioni.value;
        const r = await carica(parametri, st, dati(), i);
        if (vivo && r.stato === 'pronto' && r.modo) setModo(r.modo);
        if (vivo) setEsito(r);
      } catch (e) {
        // Si mostrano solo messaggi scritti per l'utente: mai quelli tecnici del browser.
        // I messaggi di dati e archivio sono scritti in italiano: in inglese vale la frase generica.
        const scritta = e instanceof DatiError ? e.testoUtente
          : e instanceof Error && (e.name === 'StorageError' || e.message === AVVISI.dati) ? e.message : null;
        const frase = scritta && (linguaAttiva.value !== 'en' || scritta === AVVISI.dati) ? scritta : testo('all.erroreDati');
        if (vivo) setEsito({ stato: 'errore', testo: frase });
      }
    })();
    return () => { vivo = false; };
  }, [tentativo]);

  if (esito.stato === 'carico') return <Cornice onEsci={esci}><StatoCaricamento etichetta={testo('all.preparo')} /></Cornice>;
  if (esito.stato === 'errore') {
    return <Cornice onEsci={esci}><StatoErrore frase={esito.testo} onRiprova={() => setTentativo(tentativo + 1)} /></Cornice>;
  }
  if (esito.stato !== 'pronto') {
    const frase = testo(esito.stato === 'senza-repertorio' ? 'all.senzaRepertorio'
      : esito.stato === 'repertorio-assente' ? 'all.repertorioAssente'
        : esito.stato === 'posizione-assente' ? 'all.posizioneAssente' : esito.stato === 'linea-assente' ? 'all.lineaAssente' : 'all.senzaLinee');
    return (
      <Cornice onEsci={esci}>
        <StatoVuoto
          illustrazione="scacchiera"
          frase={frase}
          azione={<a class="pulsante pulsante-primario" href="#/repertorio">{testo(esito.stato === 'senza-repertorio' ? 'all.scegliRepertorio' : 'all.vaiRepertorio')}</a>}
        />
      </Cornice>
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
    const min = Math.max(1, minutiPiano(n.ripassi, n.nuove, esito.oggi.tempi).totale);
    return (
      <Cornice onEsci={esci}>
        <section class="all-scelta" aria-label={testo('all.cosaFare')} data-testid="all-scelta">
          <p class="all-scelta-nome">{parametri.repertorio ? nomi.join(', ') : nomi.length === 1 ? nomi[0] : testo('all.tuttoRepertorio')}</p>
          <p data-testid="all-conteggio">{testo('all.conteggio', { ripassi: n.ripassi, nuove: n.nuove, min })}</p>
          {esito.oggi.piano.soloRipassi && <p>{testo('all.soloRipassi')}</p>}
          {esito.avviso && <p class="all-nota" role="status">{esito.avviso}</p>}
          {esito.giaOggi > 0 && <p class="all-nota" role="status" data-testid="all-ripresa">{testo('all.ripresa', { n: esito.giaOggi })}</p>}
          <div class="all-scelta-azioni">
            <Pulsante variante="primario" onClick={() => inizia('piano')} data-testid="all-inizia">{testo('comune.inizia')}</Pulsante>
            {n.ripassi > 0 && n.nuove > 0 && <Pulsante onClick={() => inizia('ripassa')} data-testid="all-ripassa">{testo('all.soloRipasso')}</Pulsante>}
            {n.ripassi > 0 && n.nuove > 0 && <Pulsante onClick={() => inizia('impara')} data-testid="all-impara">{testo('all.soloNuove')}</Pulsante>}
          </div>
        </section>
      </Cornice>
    );
  }
  return <Gioco pronto={esito} parametri={parametri} modo={modo ?? 'piano'} uscita={uscita} />;
}

// ---- La sessione ----------------------------------------------------------------------------------

type Vista = 'esito' | 'soluzione' | 'prova' | 'prova-ok';
/** Che cosa è aperto sopra la sessione. */
type Foglio = 'spiega' | 'varianti' | 'aiuto' | null;
type ConPasso = Extract<StatoSessione, { passo: unknown }>;

const freccia = (uci: string, tipo: 'giusta' | 'errore' | 'alternativa') => ({ da: uci.slice(0, 2), a: uci.slice(2, 4), tipo });

/** Che cosa dice il maestro in questo momento. */
interface Voce {
  /** Solo per chi legge lo schermo: esito e mosse, in un unico annuncio. */
  annuncio?: ComponentChildren;
  /** Frase di servizio in vista (e, con la spiegazione, in testa al foglio). */
  attacco?: ComponentChildren;
  /** La spiegazione dai dati: si apre con «Di più». */
  x?: Explanation | null;
  /** Il testo della spiegazione non sta nel blocco (c'è solo la frase di servizio). */
  soloAttacco?: boolean;
  /** Il colore per cui la spiegazione è stata scritta rispetto a chi studia. */
  colore?: 'w' | 'b';
  tono?: 'info' | 'giusto' | 'errore';
  espressione?: Espressione;
}

/** Due colonne (PC, tablet in orizzontale, telefono in orizzontale) e tablet in verticale: come in allenamento.css. */
const DUE_COLONNE = '(min-width: 1024px), (min-width: 700px) and (orientation: landscape), (orientation: landscape) and (max-height: 500px)';
const LARGO = '(min-width: 600px)';

function useMedia(query: string): boolean {
  const leggi = () => typeof window.matchMedia === 'function' && window.matchMedia(query).matches;
  const [si, setSi] = useState(leggi);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia(query);
    const aggiorna = () => setSi(mq.matches);
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, []);
  return si;
}

/** Vibrazione leggera su errore e fine sessione (DESIGN 5): tace con «Riduci animazioni» o con i suoni spenti. */
function vibra(): void {
  if (movimentoRidotto() || !impostazioni.value.suoni || navigator.userActivation?.hasBeenActive === false) return;
  navigator.vibrate?.(60);
}

interface PropsGioco {
  pronto: Pronto;
  parametri: ReturnType<typeof leggiParametri>;
  modo: NonNullable<Parametri['modo']>;
  uscita: string;
}

/** La mossa in figura, e a parole per chi legge lo schermo. */
const MossaSanDetta = ({ san: s, notazione }: { san: string; notazione: Notazione }) => (
  <><span aria-hidden="true"><MossaSan san={s} notazione={notazione} /></span><span class="solo-lettori">{dettaMossa(s)}</span></>
);

function Gioco({ pronto, parametri, modo, uscita }: PropsGioco) {
  const imp = impostazioni.value;
  const notazione = imp.notazione;
  const dueColonne = useMedia(DUE_COLONNE);
  const largo = useMedia(LARGO);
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
  const [foglio, setFoglio] = useState<Foglio>(null);
  const [approfondita, setApprofondita] = useState(imp.spiegazione === 'approfondita');
  const [anteprima, setAnteprima] = useState(false);
  const [fuori, setFuori] = useState<StatoFuori | null>(null);
  const [consiglio, setConsiglio] = useState(false);
  const [girata, setGirata] = useState(false);
  const [armato, setArmato] = useState(false);
  const [conferma, setConferma] = useState(false);
  const [prossimo, setProssimo] = useState<string | null>(null);

  const sessione = useRef<SessioneAllenamento>(null as unknown as SessioneAllenamento);
  const stato = useRef<StatoSessione | null>(null);
  const vistaRef = useRef<Vista>('esito');
  const deviazione = useRef<FuoriRepertorio | null>(null);
  const animate = useRef(0); // mosse della deviazione già mostrate
  const occupato = useRef(false);
  const salvata = useRef<Tavola | null>(null); // la scacchiera prima di un'anteprima
  const inizio = useRef(0); // quando la domanda è diventata giocabile
  /** La risposta è stata data dalla scacchiera con il fuoco dentro: alla domanda dopo il fuoco ci torna. */
  const daScacchiera = useRef(false);
  /** Mosse dalla posizione iniziale fino a ogni posizione incontrata (FEN): per la striscia. */
  const percorsi = useRef(new Map<string, readonly string[]>());
  const arma = useRef<number | undefined>(undefined);
  const nonSalvata = useRef(false);

  const cambiaVista = (v: Vista) => { vistaRef.current = v; setVista(v); };
  const protezione = useDoppioTocco(ARMA_MS, {
    poi: () => { arma.current = window.setTimeout(() => setArmato(true), ARMA_MS); },
  });
  const riarma = () => {
    protezione.blocca();
    setArmato(false);
    clearTimeout(arma.current);
  };

  /** Dopo una risposta giusta: avanti, oppure l'avversario esce dal repertorio. */
  const avanzaDaGiusta = () => {
    const n = stato.current;
    if (!n || n.fase !== 'giusta' || deviazione.current) return;
    const d = sessione.current.uscita(parametri.fuori ? { sempre: true } : {});
    if (!d) return sessione.current.avanti();
    deviazione.current = d;
    animate.current = 0;
    setFoglio(null);
    setAnteprima(false);
    d.iscrivi(suFuori);
    suFuori(d.stato());
    riarma();
  };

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
  const scacchieraInVista = () => document.querySelector('.all-campo')?.scrollIntoView?.({ block: 'nearest' });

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

  /** Rosso solo se i dati provano l'errore; altrimenti (perdita piccola, analisi mancante) la mossa è solo diversa. */
  const segnoDi = (n: Extract<StatoSessione, { fase: 'errore' }>) => (n.confutazione.stato === 'pronta' && n.confutazione.grave ? 'errore' : 'alternativa') as 'errore' | 'alternativa';

  function mostraPunizione(n: Extract<StatoSessione, { fase: 'errore' }>): void {
    if (n.confutazione.stato !== 'pronta') return;
    const da = applicaUci(n.passo.fen, n.mossaGiocata);
    const linea = n.confutazione.linea.slice(0, PUNIZIONE_MAX);
    regia.cambia({ fen: da, ultima: n.mossaGiocata, frecce: [], cerchi: [], bloccata: true });
    regia.avvia([
      { dopo: 300, fai: () => regia.cambia({ frecce: [freccia(linea[0]!, segnoDi(n))] }) },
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
        // Suono e vibrazione di errore solo quando i dati lo provano: non per «Vicino» né per le mosse non giudicate.
        if (n.confutazione.stato === 'pronta' && n.confutazione.grave) { suonaEsito('errore'); vibra(); }
        if (n.confutazione.stato === 'non-disponibile') annullaMossa(n);
        else mostraPunizione(n);
      }
      return;
    }

    deviazione.current = null;
    occupato.current = false;
    nonSalvata.current = false;
    cambiaVista('esito');
    setRisposta(null);
    setNota(null);
    setFuori(null);
    setFoglio(null);
    setApprofondita(impostazioni.value.spiegazione === 'approfondita');
    setAnteprima(false);
    salvata.current = null;
    riarma();
    if (n.fase === 'domanda' || n.fase === 'presentazione' || n.fase === 'offerta') scacchieraInVista();

    switch (n.fase) {
      case 'offerta':
        regia.avvia(versoLaDomanda(n.passo));
        break;
      case 'domanda':
        regia.avvia([...versoLaDomanda(n.passo), { dopo: 0, fai: () => { inizio.current = performance.now(); regia.cambia({ bloccata: false }); } }]);
        break;
      case 'presentazione': {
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
        break;
      case 'alternativa':
      case 'non-giudicata':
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
        regia.cambia({ cerchi: [{ casa: n.mossaGiocata.slice(2, 4), tipo: segnoDi(n) }], frecce: [], bloccata: true });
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
      storage: pronto.storage, alberi: pronto.alberi, oggi: pronto.oggi, dal: pronto.dal, modo, dati: dati(), motore, timeZone: fusoOrario(),
      toleranceCp: impostazioni.value.tolleranzaCp, laSoGia: true, ripassi: impostazioni.value.ripassi, ...(parametri.seme !== undefined ? { seme: parametri.seme } : {}),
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
        regia.concludi();
      } else {
        if (nascosta) inizio.current += performance.now() - nascosta;
        nascosta = 0;
      }
    };
    document.addEventListener('visibilitychange', visibilita);
    return () => {
      document.removeEventListener('visibilitychange', visibilita);
      clearTimeout(avvio);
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
    daScacchiera.current = !!document.activeElement?.closest('.scacchiera');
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
        // Rosso solo con la prova: la mossa è quella già confutata come errore grave. Di ogni altra non si sa: testo neutro.
        const provata = n.fase === 'errore' && uci === n.mossaGiocata && n.confutazione.stato === 'pronta' && n.confutazione.grave;
        setNota(provata ? { testo: testo('all.provaAncora'), errore: true }
          : (n.fase === 'alternativa' || n.fase === 'errore') && n.buone.includes(uci)
            ? { testo: testo('all.buonaAltra'), errore: false }
            : { testo: testo('all.nonRepertorioAncora'), errore: false });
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
    setFoglio(null);
    void sessione.current.rispondi(uci, { ms: performance.now() - inizio.current });
    return true;
  };

  // ---- Comandi ------------------------------------------------------------------------------------

  const conPausa = (f: () => void) => (e?: Event) => { if (!protezione.troppoPresto(e)) f(); };
  const indizio = (e?: Event) => {
    const n = stato.current;
    if (n?.fase !== 'domanda' || n.passo.momento === 'saputa' || occupato.current || deviazione.current || protezione.troppoPresto(e)) return;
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
    // La colonna «Di più» del PC si chiude: altrimenti sparisce con il testo e ricompare da sola a mossa giocata.
    setFoglio(null);
    scacchieraInVista();
    setNota(null);
    setAnteprima(false);
    salvata.current = null;
    regia.ferma();
    regia.cambia({ fen: n.passo.fen, ultima: n.passo.mosse.at(-1), frecce: [], cerchi: [], bloccata: false });
    riarma();
  });
  // Un chip della spiegazione fa vedere la linea sulla scacchiera; «Ripristina» riporta tutto com'era.
  const mostraLinea = (l: { fen: string; mosse: string[] }) => {
    setFoglio(null);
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
  const esci = () => { if (nonSalvata.current || avviso) setConferma(true); else lascia(uscita); };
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
    // A e B: la spiegazione approfondita o di base (DESIGN 7).
    else if ((k === 'a' || k === 'b') && !e.shiftKey && document.querySelector('.frase-di-piu')) {
      setApprofondita(k === 'a');
      setFoglio('spiega');
    }
    else if (e.key === 'Enter' && !t.closest('button, a, [role="gridcell"], summary')) {
      document.querySelector<HTMLElement>('[data-primario]')?.click();
    }
  };
  useEffect(() => {
    const giu = (e: KeyboardEvent) => tasti.current(e);
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, []);

  // Il pulsante premuto può sparire: il fuoco va all'azione principale (mai via dalla scacchiera se si sta ancora giocando).
  const passo = s && 'passo' in s ? s.passo : null;
  useEffect(() => {
    if (!s) return;
    if (s.fase === 'fine') { document.getElementById('all-fine-titolo')?.focus(); return; }
    const a = document.activeElement;
    const perso = !a || a === document.body;
    if (s.fase === 'domanda') {
      if (perso && daScacchiera.current) document.querySelector<HTMLElement>('.all .scacchiera [tabindex="0"]')?.focus({ preventScroll: true });
      return;
    }
    if (perso || a.closest('.scacchiera')) document.querySelector<HTMLElement>('.all [data-primario]')?.focus({ preventScroll: true });
  }, [s?.fase, passo, vista]);

  useEffect(() => {
    if (s?.fase !== 'fine') return;
    let vivo = true;
    prossimoRipasso(pronto.storage, pronto.indice).then((p) => { if (vivo) setProssimo(p); }, () => {});
    return () => { vivo = false; };
  }, [s?.fase, s?.fase === 'fine' ? s.riepilogo.posizioni : 0]);

  if (!s) return <Cornice onEsci={esci}><StatoCaricamento /></Cornice>;

  const dialogo = (
    <Dialogo
      aperto={conferma}
      titolo={testo('all.esciTitolo')}
      frase={testo('all.esciFrase')}
      etichettaConferma={testo('comune.esci')}
      etichettaAnnulla={testo('all.resta')}
      onConferma={() => lascia(uscita)}
      onAnnulla={() => setConferma(false)}
    />
  );
  const chi = imp.maestro;
  const nomeLinea = (id: string): string | undefined => {
    const n = pronto.linee?.get(id);
    return n && testoNome(nomeDiLinea(n, pronto.perNome, pronto.famiglie));
  };
  const ripresa = pronto.giaOggi > 0 ? testo('all.ripresa', { n: pronto.giaOggi }) : null;

  if (s.fase === 'fine') {
    const imparate = s.riepilogo.lineeImparate.flatMap((id) => nomeLinea(id) ?? []);
    // Le posizioni ferme per mossa cambiata si dicono anche qui; «Riprendi» se non c'è stata nemmeno una domanda.
    const note = [s.motivo === 'vuota' ? ripresa : null, pronto.avviso].flatMap((x) => x || []);
    return (
      <Cornice onEsci={esci}>
        <div class="all-fine" data-testid="all-fine" data-armato={armato ? 'si' : 'no'}>
          <Fine
            s={s}
            chi={chi}
            notazione={notazione}
            imparate={imparate}
            note={note}
            prossimo={prossimo}
            {...(modo === 'gioca' ? { senzaDomande: testo('all.prima') } : {})}
            onFatto={() => lascia(uscita)}
            altro={(
              <>
                {s.puoAncora && <Pulsante onClick={conPausa(() => sessione.current.ancora())} data-testid="all-ancora">{testo('all.ancora')}</Pulsante>}
                {s.motivo === 'vuota' && modo === 'ripassa' && pronto.oggi.piano.news.length > 0 && (
                  <Pulsante href={hashAllenamento({ ...(parametri.repertorio ? { repertorio: parametri.repertorio } : {}), modo: 'impara' })}>{testo('all.imparaNuove')}</Pulsante>
                )}
              </>
            )}
          />
        </div>
        {dialogo}
      </Cornice>
    );
  }

  const p = s.passo;
  const attesaUci = pronto.indice.get(p.cardId)!.uci;
  const apertura = pronto.nomi.get(p.alberoId);
  const nome = apertura ? titoloAllenamento(
    apertura, p.lineaId ? pronto.linee?.get(p.lineaId) : undefined, p.lineaId ? pronto.risposte?.get(p.lineaId) : undefined,
    pronto.famiglie, pronto.perNome,
  ) : undefined;
  const perche = nome?.sotto;
  const ultimaAvversario = p.mosse.length ? { fen: fenDopo(p.mosse.slice(0, -1), p.fenPartenza), uci: p.mosse.at(-1)! } : null;
  const detta = (fen: string, uci: string) => dettaMossa(san(fen, uci));
  const mossa = (fen: string, uci: string) => <Mossa fen={fen} uci={uci} notazione={notazione} />;
  const spiegazioneDi = (x: SpiegazioneMossa | { tipo: 'in-arrivo' }): Explanation | null => (x.tipo === 'ok' ? x.spiegazione : null);
  const mancante = (x: SpiegazioneMossa): string | undefined => (x.tipo === 'ok' ? undefined : fraseDati(x.testo));

  // Perdita piccola: non si dice che la mossa non funziona. «Sbagliata» solo se i fatti lo provano (Regola n.1).
  const grave = s.fase === 'errore' && s.confutazione.stato === 'pronta' && s.confutazione.grave;
  const lieve = s.fase === 'errore' && s.confutazione.stato === 'pronta' && !s.confutazione.grave;

  // ---- Che cosa dice il maestro, e il timbro -----------------------------------------------------

  let voce: Voce;
  let timbro: { tipo: TipoTimbro; parola: ChiaveTesto } | null = null;
  const GIUSTA = { tipo: 'giusto', parola: 'esito.giusta' } as const;
  if (fuori) {
    voce = { espressione: 'riflette' };
    if (fuori.fase === 'fine') voce.attacco = testo('all.fuoriFine');
    else if (fuori.fase === 'attesa') voce.attacco = testo('all.fuoriAttesa');
    else {
      voce.attacco = testo('all.fuoriUscito', { n: fuori.numero, max: fuori.massimo });
      voce.annuncio = ` ${testo('all.fuoriHaGiocato', { mossa: detta(fenDopo(fuori.mosse.slice(0, -1)), fuori.mosse.at(-1)!) })}`;
    }
  } else if (s.fase === 'offerta') {
    voce = { attacco: testo('all.offerta') };
  } else if (s.fase === 'domanda') {
    // Finché i dati non dicono se è un errore o una buona alternativa, l'esito resta neutro.
    if (risposta === 'giusta') { voce = { attacco: testo('all.giusto'), tono: 'giusto', espressione: 'approva' }; timbro = GIUSTA; }
    else if (risposta === 'no') voce = { attacco: testo('all.nonRepertorio'), espressione: 'riflette' };
    // L'aiuto chiesto dopo un salvataggio fallito si vede e si annuncia; l'avviso resta sotto.
    else if (s.suggerimento) {
      const aiuto = s.suggerimento.a
        ? <>{testo('all.laMossaE')} {mossa(p.fen, attesaUci)}. {testo('all.giocala')}</>
        : testo('all.muoviDa', { casa: s.suggerimento.da });
      voce = { attacco: avviso ? <>{aiuto}<span class="all-nota all-blocco all-messaggio-errore">{avviso}</span></> : aiuto };
    } else if (avviso) voce = { attacco: avviso, tono: 'errore', espressione: 'avverte' };
    else {
      voce = {
        attacco: (
          <>
            {testo('all.tocca')}
            {ultimaAvversario && <span class="solo-lettori">{testo('all.haGiocatoAvversario', { mossa: detta(ultimaAvversario.fen, ultimaAvversario.uci) })}</span>}
            {p.riproposta && <span class="all-etichetta">{testo('all.diNuovo')}</span>}
          </>
        ),
      };
    }
  } else if (s.fase === 'presentazione') {
    const x = spiegazioneDi(s.spiegazione);
    const annuncio = <>{testo('all.nuovaPosizione')} {mossa(p.fen, s.mossaGiusta)}. </>;
    const daErrore = p.daErrore ? testo('all.siImpara') : undefined;
    voce = s.spiegazione.tipo === 'ok' ? { annuncio, x, ...(daErrore ? { attacco: daErrore } : {}) }
      : s.spiegazione.tipo === 'in-arrivo' ? { annuncio, attacco: daErrore ?? testo('all.carico'), espressione: 'riflette' }
        : { attacco: <>{annuncio}{daErrore && `${daErrore} `}{fraseDati(s.spiegazione.testo)}</> };
  } else if (s.fase === 'giusta') {
    timbro = GIUSTA;
    const nomeImparata = s.lineaImparata ? nomeLinea(s.lineaImparata) : undefined;
    const imparata = !s.lineaImparata ? '' : `${nomeImparata ? testo('all.lineaImparataNome', { nome: nomeImparata }) : testo('all.lineaImparata')}. `;
    voce = {
      annuncio: `${testo('all.giusto')} ${testo('all.haiGiocato', { mossa: detta(p.fen, s.mossa) })} ${imparata}`,
      attacco: mancante(s.spiegazione),
      x: spiegazioneDi(s.spiegazione), espressione: 'approva', tono: 'giusto',
    };
  } else {
    if (s.fase === 'alternativa') timbro = { tipo: 'giusto', parola: 'esito.vaBene' };
    else if (s.fase === 'errore') timbro = grave ? { tipo: 'errore', parola: 'esito.sbagliata' } : lieve ? { tipo: 'avviso', parola: 'esito.quasi' } : null;
    const giustaX = spiegazioneDi(s.spiegazioneGiusta);
    if (vista === 'prova') {
      timbro = null;
      voce = { attacco: nota?.testo ?? testo('all.riprova'), tono: nota?.errore ? 'errore' : 'info' };
    } else if (vista === 'prova-ok') {
      timbro = GIUSTA;
      voce = { attacco: testo('all.giustoRepertorio'), tono: 'giusto', espressione: 'approva', x: giustaX, soloAttacco: true };
    } else if (vista === 'soluzione') {
      voce = { attacco: <>{testo('all.mossaGiustaE')} {mossa(p.fen, s.mossaGiusta)}. {mancante(s.spiegazioneGiusta)}</>, x: giustaX };
    } else if (s.fase === 'errore') {
      const c = s.confutazione;
      const giocata = testo('all.haiGiocato', { mossa: detta(p.fen, s.mossaGiocata) });
      const risposto = c.stato === 'pronta' ? ` ${testo('all.rispostaAvversario', { mossa: detta(c.fenDopo, c.linea[0]!) })}` : '';
      const annuncio = `${grave ? `${testo('all.nonQuesta')} ` : ''}${giocata}${risposto} `;
      if (c.stato === 'in-arrivo') voce = { annuncio, attacco: <>{testo('all.nonRepertorio')} {testo('all.analizzo')}</>, espressione: 'riflette' };
      else if (c.stato === 'non-disponibile') {
        voce = { annuncio, attacco: <>{testo('all.nonRepertorio')} <span data-testid="all-senza-analisi">{fraseDati(c.testo)}</span></>, espressione: 'riflette' };
      } else {
        voce = {
          annuncio, x: c.spiegazione,
          // Se la frase breve dice già che nel repertorio c'è un'altra mossa, non lo si ripete.
          attacco: lieve && !(c.spiegazione && fraseBreve(c.spiegazione)?.includes('nel repertorio')) ? testo('all.altraMossa')
            : c.spiegazione ? undefined : testo('stato.spiegazioneMancante'),
          tono: grave ? 'errore' : 'info', espressione: grave ? 'avverte' : 'spiega',
        };
      }
    } else if (s.fase === 'alternativa') {
      const segmenti = segmentiDaMarkup(s.testo, p.key)?.flatMap((x) => x.segmenti) ?? [];
      voce = {
        attacco: linguaAttiva.value === 'en'
          ? <>{testo('all.buonaAltra')} {testo('all.mossaE')} {mossa(p.fen, s.mossaGiusta)}.</>
          : segmenti.map((x, i) => (x.tipo === 'testo' ? <span key={i}>{x.testo}</span> : x.mosse.map((m) => <Mossa key={m.uci} fen={x.fen} uci={m.uci} notazione={notazione} />))),
        x: giustaX, soloAttacco: true, espressione: 'approva',
      };
    } else {
      voce = { attacco: <>{fraseDati(s.testo).replace(/\.$/, '')}. {testo('all.mossaE')} {mossa(p.fen, s.mossaGiusta)}.</>, x: giustaX, soloAttacco: true, espressione: 'riflette' };
    }
  }

  // La confutazione è scritta per chi ha sbagliato; le altre per chi gioca la mossa: il colore che si studia è sempre `p.color`.
  const x = voce.x ?? null;
  const corpo = x && !voce.soloAttacco ? testoSpiegazione(x, notazione) : null;
  const breve = x ? fraseBreve(x) : undefined; // con le mosse nel markup: si disegna con `testoSpiegazione`
  const nienteDaDire = voce.attacco === undefined && !corpo;
  // Chi riprende lo deve sapere, e così per le mosse cambiate nei dati: all'inizio della sessione.
  // Stanno sotto la scacchiera, al posto delle mosse: nel blocco del maestro il testo si taglia.
  const inizioSessione = !fuori && s.progresso.fatte === 0 && (s.fase === 'domanda' || s.fase === 'presentazione' || s.fase === 'offerta');
  const note = inizioSessione && (ripresa || pronto.avviso) ? (
    <div class="all-note" role="status" data-testid="all-note">
      {ripresa && <p class="all-nota" data-testid="all-ripresa">{ripresa}</p>}
      {pronto.avviso && <p class="all-nota" data-testid="all-avviso">{pronto.avviso}</p>}
    </div>
  ) : null;
  const tono = voce.tono ?? 'info';
  const frase = (
    <span class={`all-messaggio all-messaggio-${tono}`} data-testid="all-messaggio">
      {voce.annuncio && <span class="solo-lettori">{voce.annuncio}</span>}
      {x && !voce.soloAttacco && <ChiTu x={x} colore={p.color} />}
      {voce.attacco}{voce.attacco !== undefined && corpo ? ' ' : ''}
      {corpo && <span data-testid="all-frase">{corpo}</span>}
      {nienteDaDire && testo('stato.spiegazioneMancante')}
    </span>
  );

  // ---- Comandi in fondo --------------------------------------------------------------------------

  const orientamento = (p.color === 'w') !== girata ? 'bianco' : 'nero';
  const primario = (etichetta: ChiaveTesto, f: (e?: Event) => void, id: string) => (
    <button key={id} type="button" class="pulsante pulsante-primario" onClick={f} data-primario data-testid={id}>{testo(etichetta)}</button>
  );
  const secondario = (etichetta: ChiaveTesto, f: (e?: Event) => void, id: string) => (
    <Pulsante key={id} onClick={f} data-testid={id}>{testo(etichetta)}</Pulsante>
  );
  const piccolo = (etichetta: ChiaveTesto, f: (e?: Event) => void, id: string) => (
    <Pulsante key={id} variante="testuale" onClick={f} data-testid={id}>{testo(etichetta)}</Pulsante>
  );
  const mostra = () => (
    <Pulsante key="all-giusta" onClick={vediGiusta} data-testid="all-giusta" aria-label={testo('all.mostra')}>{testo('all.mostraBreve')}</Pulsante>
  );
  const varianti = secondario('mosse.varianti', () => setFoglio('varianti'), 'all-varianti');
  const avantiF = primario('comune.avanti', avanti, 'all-avanti');
  let azioni: ComponentChildren;
  if (fuori) {
    const continua = conPausa(() => sessione.current.avanti());
    azioni = fuori.fase === 'fine' ? primario('comune.continua', continua, 'all-avanti') : (
      <>
        {fuori.fase === 'tocca-a-te' && secondario('all.suggerimento', () => setFoglio('aiuto'), 'all-aiuto')}
        {primario('all.tornaLinee', continua, 'all-avanti')}
      </>
    );
  } else if (s.fase === 'offerta') {
    azioni = (
      <>
        <Pulsante onClick={conPausa(() => sessione.current.laSoGia())} aria-label={testo('all.laSoGiaNome')} data-testid="all-la-so">{testo('all.laSoGia')}</Pulsante>
        {primario('all.impara', avanti, 'all-tappa-impara')}
      </>
    );
  } else if (s.fase === 'domanda' && p.momento === 'saputa') {
    azioni = secondario('all.impara', conPausa(() => { if (!occupato.current) sessione.current.impara(); }), 'all-saputa-impara');
  } else if (s.fase === 'domanda') {
    azioni = (
      <>
        {piccolo('comune.salta', salta, 'all-salta')}
        {!s.suggerimento?.a && (
          <Pulsante key="all-indizio" variante="testuale" onClick={indizio} data-testid="all-indizio" aria-label={testo(s.suggerimento ? 'all.mostra' : 'all.suggerimento')}>
            {testo(s.suggerimento ? 'all.mostraBreve' : 'all.suggerimento')}
          </Pulsante>
        )}
      </>
    );
  } else if (s.fase === 'presentazione') {
    azioni = <>{piccolo('comune.salta', salta, 'all-salta')}{varianti}{primario('all.oraProvo', avanti, 'all-provo')}</>;
  } else if (s.fase === 'giusta') {
    azioni = <>{varianti}{avantiF}</>;
  } else if (vista === 'prova') {
    azioni = <>{mostra()}{avantiF}</>;
  } else if (vista === 'prova-ok') {
    azioni = <>{varianti}{avantiF}</>;
  } else if (vista === 'soluzione') {
    azioni = <>{secondario('all.rigioca', riprova, 'all-riprova')}{avantiF}</>;
  } else if (s.fase === 'errore') {
    azioni = (
      <>
        {mostra()}
        {secondario('comune.avanti', avanti, 'all-avanti')}
        {primario('all.rigioca', riprova, 'all-riprova')}
      </>
    );
  } else {
    azioni = <>{mostra()}{secondario('all.rigioca', riprova, 'all-riprova')}{avantiF}</>;
  }

  // ---- Striscia sotto la scacchiera ---------------------------------------------------------------

  const daCapo = p.fenPartenza === INITIAL_FEN;
  const fino = daCapo ? [] : percorsi.current.get(p.fenPartenza);
  const storia: Storia = { fen: fino ? INITIAL_FEN : p.fenPartenza, mosse: [...(fino ?? []), ...p.mosse] };
  percorsi.current.set(p.fen, storia.mosse);
  percorsi.current.set(applicaUci(p.fen, attesaUci), [...storia.mosse, attesaUci]);
  const giocata = fuori || s.fase === 'domanda' || s.fase === 'offerta' ? null
    : s.fase === 'giusta' ? s.mossa
      : s.fase === 'presentazione' || vista === 'soluzione' || vista === 'prova-ok' ? attesaUci : null;
  const mostrate: Storia = fuori ? { fen: INITIAL_FEN, mosse: fuori.mosse }
    : giocata ? { fen: storia.fen, mosse: [...storia.mosse, giocata] } : storia;

  function mostraPunizioneDaCapo() {
    const n = stato.current;
    if (n?.fase !== 'errore') return;
    salvata.current = null;
    setAnteprima(false);
    mostraPunizione(n);
  }

  const confutazione = !fuori && s.fase === 'errore' && vista === 'esito' && s.confutazione.stato === 'pronta' ? s.confutazione : null;
  let striscia: ComponentChildren;
  if (anteprima) striscia = piccolo('all.ripristina', ripristina, 'all-ripristina');
  else if (confutazione) {
    let f = confutazione.fenDopo;
    const sans = confutazione.linea.map((u) => { const y = san(f, u); f = applicaUci(f, u); return y; });
    const azione = copione === 'scorre' ? 'pausa' : copione === 'pausa' ? 'riprendi' : 'ripeti';
    striscia = (
      <>
        <div class="all-linea">
          <span class="solo-lettori">{testo('all.risposta')}</span>
          <Chip class="chip-linea" etichetta={testo('all.guardaLinea', { mosse: dettaLinea(sans, notazione) })} onClick={() => mostraLinea({ fen: confutazione.fenDopo, mosse: confutazione.linea })}>
            {sans.slice(0, NEL_CHIP).map((y, i) => <span key={i}>{i > 0 && ' '}<MossaSan san={y} notazione={notazione} /></span>)}
            {sans.length > NEL_CHIP && ' …'}
          </Chip>
        </div>
        <Pulsante
          variante="testuale"
          data-testid="all-pausa"
          data-stesso-comando
          aria-label={testo(azione === 'pausa' ? 'all.pausaNome' : azione === 'riprendi' ? 'all.riprendiNome' : 'all.ripetiNome')}
          onClick={() => (azione === 'pausa' ? regia.pausa() : azione === 'riprendi' ? regia.riprendi() : mostraPunizioneDaCapo())}
        >
          {testo(azione === 'pausa' ? 'all.pausa' : azione === 'riprendi' ? 'all.riprendi' : 'all.ripeti.risposta')}
        </Pulsante>
      </>
    );
  } else if (!fuori && s.fase === 'giusta' && s.lineaImparata) {
    const n = nomeLinea(s.lineaImparata);
    striscia = <p class="all-imparata">{n ? testo('all.lineaImparataNome', { nome: n }) : testo('all.lineaImparata')}</p>;
  } else if (!note) striscia = <Striscia storia={mostrate} notazione={notazione} />;

  // ---- Disposizione ------------------------------------------------------------------------------

  const { fatte, totale } = s.progresso;
  const bollo = timbro && <Timbro tipo={timbro.tipo} parola={testo(timbro.parola)} />;
  const sotto = imp.allenamento === 'maestro-sotto';
  const testa = (
    <header key="testa" class={`barra-pagina all-testa${(nome?.titolo.length ?? 0) > 18 ? ' all-testa-lunga' : ''}`}>
      <div class="barra-lato all-esci"><PulsanteIcona icona="chiudi" etichetta={testo('comune.esci')} onClick={esci} /></div>
      <div class="barra-centro">
        <h1 id="titolo-pagina" tabIndex={-1} lang={nome?.inglese ? 'en' : undefined}>{nome?.titolo ?? testo('all.titolo')}</h1>
        <p>
          {perche && (
            <>
              <span class="all-variante" data-testid="all-perche">
                {perche.risposta && <>{testo('all.seRisponde')} {perche.risposta.numero}<MossaSanDetta san={perche.risposta.san} notazione={notazione} />{perche.nome && ': '}</>}
                {perche.nome && <span lang={perche.inglese ? 'en' : undefined}>{perche.nome}</span>}
              </span>
              <span class="solo-lettori">, </span>
            </>
          )}
          <span class="all-fase">{testo(p.momento === 'saputa' && !fuori ? 'all.laSoGia' : FASI[p.sezione] ?? 'all.ripassi')}</span>
        </p>
      </div>
      <div class="barra-lato barra-destra">
        {dueColonne
          ? <PulsanteIcona icona="gira" etichetta={testo('all.gira')} onClick={() => setGirata(!girata)} premuto={girata} class="all-gira" />
          : bollo}
      </div>
    </header>
  );
  const avanzamento = (
    <div key="avanzamento" class="all-avanzamento">
      <Avanzamento fatte={fatte} totale={totale} />
      <span class="solo-lettori" data-testid="all-progresso" aria-hidden="true">{fatte}/{totale}</span>
      <button type="button" class="pulsante-icona all-ferma" aria-label={testo('all.fermati')} title={testo('all.fermati')} onClick={fermati} data-testid="all-ferma">
        <Icona nome="ferma" dimensione={20} />
      </button>
    </div>
  );
  const maestro = (
    <div key="maestro" class="all-maestro">
      <FraseMaestro
        chi={chi}
        espressione={voce.espressione ?? 'spiega'}
        errore={tono === 'errore'}
        frase={frase}
        onDiPiu={x ? () => setFoglio('spiega') : undefined}
      />
    </div>
  );
  const campo = (
    <div key="campo" class="all-campo">
      <Scacchiera
        fen={tavola.fen}
        ultimaMossa={tavola.ultima}
        orientamento={orientamento}
        bloccata={tavola.bloccata}
        frecce={tavola.frecce}
        cerchi={tavola.cerchi}
        suoni={imp.suoni}
        volume={imp.volume}
        latoMassimo={LATO_MASSIMO}
        onMossa={onMossa}
        etichetta={testo('all.scacchiera', { colore: testo(orientamento === 'bianco' ? 'all.bianco' : 'all.nero') })}
      />
    </div>
  );
  const sottoScacchiera = (
    <div key="striscia" class="all-striscia">
      {dueColonne && bollo && <p class="all-bollo">{bollo}</p>}
      {note}
      {striscia && <div class="all-striscia-riga">{striscia}</div>}
      {/* Sul PC si apre qui, al posto delle mosse; altrove è un foglio dal basso. */}
      <FoglioSpiegazione
        key={approfondita ? 'a' : 'b'}
        aperto={foglio === 'spiega' && x !== null}
        onChiudi={() => setFoglio(null)}
        chi={chi}
        espressione={voce.espressione ?? 'spiega'}
        spiegazione={x}
        approfondita={approfondita}
        notazione={notazione}
        onLinea={mostraLinea}
        contestoColore={p.color}
        frase={(
          <>
            {nome && <span class="all-nome-intero">{nome.intero}</span>}
            <span class="all-frase-foglio">{x && breve ? testoSpiegazione(x, notazione) : voce.attacco}</span>
          </>
        )}
      />
    </div>
  );
  const fila = <div key="azioni" class="all-azioni">{azioni}</div>;
  // L'ordine del documento è quello che si vede.
  // Sopra o sotto conta solo sul telefono in verticale: dal tablet in su la scacchiera viene prima.
  const centro = dueColonne || largo ? [campo, maestro, sottoScacchiera]
    : sotto ? [campo, sottoScacchiera, maestro] : [maestro, campo, sottoScacchiera];

  return (
    <div class={`all${sotto ? ' all-sotto' : ''}`} data-testid="all" data-fase={fuori ? 'fuori' : s.fase} data-vista={vista} data-armato={armato ? 'si' : 'no'} data-scheda={p.cardId}>
      {testa}
      {avanzamento}
      {centro}
      {fila}
      {foglio === 'varianti' && !fuori && (
        <Varianti posizione={p} mossa={attesaUci} notazione={notazione} onLinea={mostraLinea} onChiudi={() => setFoglio(null)} />
      )}
      {foglio === 'aiuto' && fuori?.fase === 'tocca-a-te' && (
        <FoglioInferiore aperto titolo={testo('all.suggerimento')} onChiudi={() => setFoglio(null)}>
          <div class="all-fuori" data-testid="all-fuori">
            {!consiglio && <Pulsante onClick={() => setConsiglio(true)} data-testid="all-consiglio">{testo('all.consiglio')}</Pulsante>}
            {consiglio && (
              <p data-testid="all-consiglio-testo" role="status">
                {fuori.suggerimento.stato === 'in-arrivo' ? testo('all.motoreGuarda') : fuori.suggerimento.stato === 'non-disponibile' ? fraseDati(fuori.suggerimento.testo) : (
                  <>{testo('all.motoreGiocherebbe')} {mossa(fuori.fen, fuori.suggerimento.uci)}: {paroleValutazione(fuori.suggerimento.valutazione.scala)}
                    {fuori.suggerimento.valutazione.scala === 'equilibrio' ? '' : ` ${testo('all.del', { colore: testo(fuori.suggerimento.valutazione.lato === 'w' ? 'colore.bianco' : 'colore.nero') })}`}.</>
                )}
              </p>
            )}
            <Comprimibile titolo={testo('all.principi')}>
              <ul class="all-principi">
                {fuori.principi.map((y) => <li key={y.id}><span>{y.testo}</span><span class="all-nota">{valorePrincipio(y)}</span></li>)}
              </ul>
            </Comprimibile>
          </div>
        </FoglioInferiore>
      )}
      {dialogo}
    </div>
  );
}
