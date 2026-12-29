// Schermata Posizione di Esplora (DESIGN 3.5; V1-040). Mosse più giocate, valutazione e spiegazione vengono da
// `public/data/pos` (SPEC 3.5); se un dato manca si dice, non si riempie. Nessun testo scacchistico qui.
import { computed } from '@preact/signals';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { filtroPartite, partiteContate } from '../app/filtro-partite';
import { impostazioni } from '../app/impostazioni';
import { statisticheDi } from '../core/statistiche-fasce';
import { FiltroPartite } from '../ui/FiltroPartite';
import { positionKey } from '../core/chess';
import type { ExplanationDepth, Opening, PositionRecord } from '../core/model/types';
import { dati } from '../data';
import { useAnteprimaLinea } from '../ui/anteprima';
import { Approfondimento } from '../ui/Approfondimento';
import { BarraValutazione } from '../ui/BarraValutazione';
import { Pulsante, StatoCaricamento, StatoErrore, StatoNonDisponibile } from '../ui/Componenti';
import { Icona } from '../ui/Icona';
import { MossaSan } from '../ui/MossaSan';
import { descriviSan, etichettaMosse, type Notazione } from '../ui/notazione';
import { PannelloSpiegazioni } from '../ui/PannelloSpiegazioni';
import { pannelloAperto } from '../ui/pila';
import { Scacchiera } from '../ui/Scacchiera';
import { etichettaValutazione, testoValutazione, type DatoValutazione } from '../ui/valutazione';
import { AggiungiRepertorio } from './AggiungiRepertorio';
import { fraseErrore, MosseCompatte, mosseDi, nomeDi, passaggio, tornaSu, useTitolo } from './esplora-comune';
import { FEN_INIZIALE, type VoceIndice } from './esplora-ricerca';
import {
  alternative, datoValutazione, lineeConcrete, righeMosse, testoPercento, valutazioneMossa,
  type RigaMossa,
} from './posizione-dati';
import { erroreLieve } from '../ui/spiegazioni';
import './posizione.css';
import { TELEFONO_ORIZZONTALE } from '../ui/orizzontale';

/** Linea giocata dalla posizione iniziale e punto in cui si è (`i` mosse fatte). Sta nella cronologia: resta ricaricando e tornando indietro. */
interface Percorso { mosse: string[]; i: number }

interface StatoCronologia { daScheda?: boolean; posizione?: Percorso }

function percorsoIniziale(apertura: Opening): Percorso {
  const salvato = (window.history.state as StatoCronologia | null)?.posizione;
  if (salvato) {
    try {
      mosseDi(salvato.mosse);
      return salvato;
    } catch { /* stato di un'altra versione: si riparte dall'apertura */ }
  }
  return { mosse: [...apertura.uci], i: apertura.uci.length };
}

/** Scelta Base/Approfondita fatta qui: resta mentre si cambia posizione, finché non la si cambia nelle Impostazioni. */
let modoScelto: ExplanationDepth | null = null;
computed(() => impostazioni.value.spiegazione).subscribe(() => { modoScelto = null; });

function useMedia(query: string): boolean {
  const [si, setSi] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const aggiorna = () => setSi(mq.matches);
    aggiorna();
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, [query]);
  return si;
}

/** Mosse mostrate subito su tablet e PC, così la spiegazione non finisce in fondo alla pagina. */
const MOSSE_IN_COLONNA = 6;

/** Barra verticale accanto alla scacchiera: due colonne (PC, tablet largo) e telefono in orizzontale. Stesse query di `posizione.css`. */
const DUE_COLONNE = `(min-width: 900px), ${TELEFONO_ORIZZONTALE}`;

export function Posizione({ apertura, indice }: { apertura: Opening; indice: VoceIndice[] }) {
  const [percorso, setPercorso] = useState(() => percorsoIniziale(apertura));
  const [girata, setGirata] = useState(false);
  // Record già letti (`null` = nessuna analisi): una posizione già letta si disegna subito, senza scheletro né salti.
  const lette = useRef(new Map<string, PositionRecord | null>()).current;
  const [fallita, setFallita] = useState<{ per: string; errore: Error } | null>(null);
  const [dopo, setDopo] = useState<{ per: string; fallite: Set<string> } | null>(null);
  const [, setArrivate] = useState(0);
  const [tentativo, setTentativo] = useState(0);
  const [tentativoDopo, setTentativoDopo] = useState(0);
  const imp = impostazioni.value;
  const filtro = filtroPartite.value;
  const notazione = imp.notazione;
  const verticale = useMedia(DUE_COLONNE);
  const telefono = useMedia('(max-width: 599px)'); // lì l'elenco scorre di lato e si mostra intero
  const [espanso, setEspanso] = useState<string | null>(null); // posizione in cui si è chiesto di vedere tutte le mosse
  const tavola = useRef<HTMLDivElement>(null);
  const titoloMosse = useRef<HTMLHeadingElement>(null);
  const rimettiFuoco = useRef(false);
  const datiRef = useRef<HTMLDivElement>(null);
  const altezzaDati = useRef(0);

  const { mosse, i } = percorso;
  const giocate = mosseDi(mosse);
  const fen = i > 0 ? giocate[i - 1]!.fen : FEN_INIZIALE;
  const fenPrima = i > 1 ? giocate[i - 2]!.fen : FEN_INIZIALE;
  const ultima = i > 0 ? giocate[i - 1]! : null;
  const chiave = positionKey(fen);
  const chiavePrima = ultima ? positionKey(fenPrima) : null;
  const per = `${chiavePrima ?? ''}>${chiave}`;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (passaggio.daScheda === apertura.id) window.history.replaceState({ daScheda: true }, '');
    passaggio.daScheda = null;
  }, []);
  useTitolo(nomeDi(apertura));
  useEffect(() => {
    window.history.replaceState({ ...(window.history.state as StatoCronologia | null), posizione: percorso }, '');
  }, [percorso]);

  const leggi = async (key: string) => {
    const record = await dati().posizione(key);
    lette.set(key, record);
    return record;
  };
  const inMemoria = lette.has(chiave) && (!chiavePrima || lette.has(chiavePrima));

  // Il secchio della posizione e quello della posizione di prima (lì sta la spiegazione dell'ultima mossa).
  useEffect(() => {
    if (inMemoria) return;
    let vivo = true;
    Promise.all([leggi(chiave), chiavePrima ? leggi(chiavePrima) : null]).then(
      () => { if (vivo) setArrivate((n) => n + 1); },
      (errore: Error) => { if (vivo) setFallita({ per, errore }); },
    );
    return () => { vivo = false; };
  }, [per, tentativo]);

  const errore = !inMemoria && fallita?.per === per ? fallita.errore : null;
  const pronta = inMemoria || errore !== null;
  const qui = inMemoria ? lette.get(chiave)! : null;
  const prima = inMemoria && chiavePrima ? lette.get(chiavePrima)! : null;
  const stats = useMemo(() => statisticheDi(qui, filtro), [qui, filtro]);
  const righe = useMemo(() => (stats ? righeMosse(fen, stats) : []), [stats, fen]);
  const chiaviDopo = useMemo(
    () => new Map(righe.map((r) => [r.uci, positionKey(mosseDi([...mosse.slice(0, i), r.uci]).at(-1)!.fen)])),
    [righe],
  );

  // Poi, senza far aspettare: le posizioni che seguono le mosse in elenco (la loro valutazione, e sono già pronte al tocco).
  useEffect(() => {
    if (righe.length === 0) return;
    let vivo = true;
    const fallite = new Set<string>();
    void Promise.all([...chiaviDopo].map(async ([uci, key]) => {
      try {
        if (!lette.has(key)) await leggi(key);
      } catch { fallite.add(uci); }
    })).then(() => { if (vivo) setDopo({ per, fallite }); });
    return () => { vivo = false; };
  }, [righe, tentativoDopo]);

  const fallite = dopo?.per === per ? dopo.fallite : null;

  // Il pulsante della mossa scelta sparisce con l'elenco: il fuoco passa al nuovo elenco.
  useLayoutEffect(() => {
    if (inMemoria && datiRef.current) altezzaDati.current = datiRef.current.offsetHeight;
    if (!pronta || !rimettiFuoco.current) return;
    rimettiFuoco.current = false;
    (document.querySelector<HTMLElement>('.pos-mossa') ?? titoloMosse.current)?.focus({ preventScroll: true });
  });

  const anteprima = useAnteprimaLinea(fen);
  // Chiudendo un'anteprima o la promozione si torna alla voce precedente della cronologia, che ha il percorso di prima.
  const percorsoOra = useRef(percorso);
  percorsoOra.current = percorso;
  useEffect(() => {
    const riscrivi = () => {
      if (window.location.hash !== `#/esplora/${apertura.id}/posizione`) return;
      window.history.replaceState({ ...(window.history.state as StatoCronologia | null), posizione: percorsoOra.current }, '');
    };
    window.addEventListener('popstate', riscrivi);
    return () => window.removeEventListener('popstate', riscrivi);
  }, []);
  const ripristina = () => {
    anteprima.ripristina();
    // «Ripristina» sparisce: il fuoco passa a «Indietro».
    document.querySelector<HTMLElement>('[data-testid="pos-indietro"]')?.focus({ preventScroll: true });
  };

  const vaiA = (nuovo: Percorso) => {
    anteprima.ripristina();
    setPercorso(nuovo);
  };
  // Con un'anteprima aperta «Indietro» esce prima da lì, senza togliere una mossa.
  const indietro = () => {
    if (anteprima.attiva) anteprima.ripristina();
    else if (i > 0) vaiA({ mosse, i: i - 1 });
  };
  const avanti = () => { if (i < mosse.length) vaiA({ mosse, i: i + 1 }); };
  const gioca = (uci: string) => {
    // La stessa mossa di prima tiene il seguito della linea, così «Avanti» funziona ancora.
    vaiA(mosse[i] === uci ? { mosse, i: i + 1 } : { mosse: [...mosse.slice(0, i), uci], i: i + 1 });
  };
  const giocaDaElenco = (uci: string) => {
    rimettiFuoco.current = true;
    gioca(uci);
    tavola.current?.scrollIntoView?.({ block: 'nearest' });
  };

  // Tastiera (DESIGN 7): frecce avanti e indietro, F gira.
  const comandi = useRef({ indietro, avanti, esci: anteprima.ripristina });
  comandi.current = { indietro, avanti, esci: anteprima.ripristina };
  useEffect(() => {
    const giu = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || pannelloAperto()) return;
      const dentro = (e.target as HTMLElement | null)?.closest?.('input, textarea, select, .scacchiera, [role="radiogroup"]');
      if (dentro) return;
      if (e.key === 'ArrowLeft') comandi.current.indietro();
      else if (e.key === 'ArrowRight') comandi.current.avanti();
      else if (e.key === 'Escape') comandi.current.esci();
      else if (e.key.toLowerCase() === 'f') setGirata((g) => !g);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, []);

  // Nome dell'ultima apertura con nome lungo la linea, se non è quella da cui si è partiti.
  const perChiave = useMemo(() => new Map(indice.map((v) => [v.apertura.key, v.apertura])), [indice]);
  const attuale = useMemo(() => {
    for (let k = i - 1; k >= 0; k--) {
      const a = perChiave.get(positionKey(giocate[k]!.fen));
      if (a) return a;
    }
    return null;
  }, [giocate, i, perChiave]);

  const valutazione = datoValutazione(qui?.eval?.pvs[0]);
  const spiegazione = (ultima ? prima?.explanations?.[ultima.uci] : undefined) ?? null;
  const altre = ultima ? alternative(fenPrima, prima?.eval, ultima.uci) : [];
  const linee = lineeConcrete(fen, qui?.eval);
  const niente = inMemoria && !stats && !qui?.eval && !spiegazione;
  const orientamento = girata ? 'nero' : 'bianco';
  const tutte = telefono || espanso === per || righe.length <= MOSSE_IN_COLONNA;

  return (
    <div class="pos" data-testid="posizione" data-pronta={pronta ? 'si' : 'no'}>
      <header class="pos-testa">
        <a class="pulsante pulsante-testuale pos-torna" href={`#/esplora/${apertura.id}`} onClick={(e) => tornaSu(e, 'daScheda', `#/esplora/${apertura.id}`)}>
          <Icona nome="freccia" dimensione={20} />
          <span class="pos-torna-testo">Torna alla scheda</span>
        </a>
        <h1 id="titolo-pagina" tabIndex={-1} lang={apertura.nameIt ? undefined : 'en'}>{nomeDi(apertura)}</h1>
      </header>

      <div class="pos-tavola" ref={tavola}>
        <BarraValutazione valutazione={valutazione} direzione={verticale ? 'verticale' : 'orizzontale'} girata={girata} />
        <div class="pos-scacchiera">
          <Scacchiera
            fen={anteprima.attiva ? anteprima.proprieta.fen : fen}
            lineaDaMostrare={anteprima.proprieta.lineaDaMostrare}
            onPassoLinea={anteprima.proprieta.onPassoLinea}
            orientamento={orientamento}
            ultimaMossa={anteprima.attiva ? undefined : ultima?.uci}
            bloccata={anteprima.attiva}
            stile={imp.stile}
            suoni={imp.suoni}
            volume={imp.volume}
            onMossa={(m) => { gioca(m.uci); return true; }}
            etichetta={`Scacchiera, ${orientamento} in basso`}
          />
        </div>
      </div>

      <div class="pos-controlli">
        {anteprima.attiva && <span class="anteprima-segno" data-testid="pos-in-anteprima">Anteprima</span>}
        {anteprima.attiva && <Pulsante key="ripristina" class="anteprima-ripristina" onClick={ripristina} data-testid="pos-ripristina">Ripristina</Pulsante>}
        <Pulsante key="indietro" class="pos-indietro" onClick={indietro} disabilitato={i === 0 && !anteprima.attiva} data-testid="pos-indietro">Indietro</Pulsante>
        {!anteprima.attiva && <Pulsante key="avanti" class="pos-avanti" onClick={avanti} disabilitato={i >= mosse.length} data-testid="pos-avanti">Avanti</Pulsante>}
        <Pulsante key="gira" onClick={() => setGirata(!girata)} aria-pressed={girata} data-testid="pos-gira">Gira</Pulsante>
      </div>

      <div class="pos-corpo">
        {/* Qui e non in testata: comparendo non sposta la scacchiera. */}
        {attuale && nomeDi(attuale) !== nomeDi(apertura) && (
          <p class="pos-ora" data-testid="pos-ora">Ora: <span lang={attuale.nameIt ? undefined : 'en'}>{nomeDi(attuale)}</span></p>
        )}
        <p class="pos-linea" data-testid="pos-linea">
          {i === 0 ? 'Posizione di partenza' : <MosseCompatte uci={mosse.slice(0, i)} notazione={notazione} />}
        </p>
        <p class="solo-lettori" role="status">{anteprima.attiva ? 'Anteprima di una linea' : ultima ? `Dopo ${descriviSan(ultima.san)}` : 'Posizione di partenza'}</p>

        {/* In attesa si tiene il posto (niente salti) e lo scheletro compare solo se la lettura è lenta. */}
        {!pronta && <div class="pos-attesa" style={{ minHeight: `${altezzaDati.current}px` }}><StatoCaricamento /></div>}
        {errore && <StatoErrore frase={fraseErrore(errore)} tornaA={null} onRiprova={() => { setFallita(null); setTentativo(tentativo + 1); }} />}
        {niente && <StatoNonDisponibile testo="Analisi non disponibile per questa posizione. Puoi muovere i pezzi lo stesso o tornare indietro." />}

        {inMemoria && !niente && (
          <div class="pos-dati" ref={datiRef}>
            <section class="pos-giocate" aria-labelledby="pos-giocate-t">
              <div class="pos-giocate-testa">
                <h2 id="pos-giocate-t" class="espl-titolo-gruppo" ref={titoloMosse} tabIndex={-1}>Mosse più giocate</h2>
                <FiltroPartite />
              </div>
              {filtro === 'tutti' && stats && partiteContate(stats.fasce) && <p class="pos-nota">{partiteContate(stats.fasce)}</p>}
              {righe.length > 0 ? (
                <ul class="pos-mosse" key={per}>
                  {(tutte ? righe : righe.slice(0, MOSSE_IN_COLONNA)).map((r) => (
                    <li key={r.uci}>
                      <Mossa
                        riga={r}
                        notazione={notazione}
                        // Se la posizione seguente non si legge non si mostra la riserva: «—».
                        valutazione={lette.has(chiaviDopo.get(r.uci)!) ? valutazioneMossa(lette.get(chiaviDopo.get(r.uci)!)?.eval, qui?.eval, r.uci) : null}
                        mancante={lette.has(chiaviDopo.get(r.uci)!) ? null : fallite?.has(r.uci) ? 'errore' : 'attesa'}
                        onClick={() => giocaDaElenco(r.uci)}
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <StatoNonDisponibile testo="Analisi non disponibile: per questa posizione non ci sono dati sulle mosse giocate in queste partite." />
              )}
              {fallite && fallite.size > 0 && (
                <div class="pos-avviso" role="alert" data-testid="pos-avviso">
                  <p>Non sono riuscito a caricare tutte le valutazioni delle mosse.</p>
                  <Pulsante
                    onClick={() => { setDopo(null); setTentativoDopo(tentativoDopo + 1); titoloMosse.current?.focus({ preventScroll: true }); }}
                  >
                    Riprova
                  </Pulsante>
                </div>
              )}
              {!tutte && (
                <Pulsante variante="testuale" class="pos-altre" onClick={() => setEspanso(per)} data-testid="pos-altre">
                  Mostra altre {righe.length - MOSSE_IN_COLONNA} mosse
                </Pulsante>
              )}
              <p class="pos-nota">Il punteggio può essere diverso da quello di altri siti.</p>
            </section>
            {(spiegazione || qui?.eval) && (
              <PannelloSpiegazioni
                titolo={spiegazione?.type === 'errore-avversario' ? (erroreLieve(spiegazione) ? 'Spiegazione' : 'Perché non funziona') : ultima ? 'Perché questa mossa' : 'Spiegazione'}
                spiegazione={spiegazione}
                contestoColore={null}
                conValutazione={valutazione !== null}
                notazione={notazione}
                modoIniziale={modoScelto ?? imp.spiegazione}
                onModo={(m) => { modoScelto = m; }}
                forma="colonna"
                scorciatoie
                onLinea={(l) => { tavola.current?.scrollIntoView?.({ block: 'nearest' }); anteprima.mostra(l); }}
                lineaAttiva={anteprima.attiva}
                onRipristina={anteprima.ripristina}
                approfondimento={altre.length + linee.length > 0 ? (
                  <Approfondimento
                    alternative={altre}
                    linee={linee}
                    notazione={notazione}
                    onLinea={(l) => { tavola.current?.scrollIntoView?.({ block: 'nearest' }); anteprima.mostra(l); }}
                  />
                ) : undefined}
              />
            )}
          </div>
        )}
        <AggiungiRepertorio
          candidate={attuale ? [attuale, apertura] : [apertura]}
          posizione={{ key: chiave, turno: fen.split(' ')[1] === 'b' ? 'b' : 'w', iniziale: i === 0 }}
        />
      </div>
    </div>
  );
}

/** Di chi è il vantaggio, per il pallino accanto al numero (il numero dice già tutto: il pallino è solo un aiuto). */
function lato(v: DatoValutazione): 'bianco' | 'nero' | 'pari' {
  const n = v.matto ?? v.cp ?? 0;
  if (v.matto === undefined && Math.abs(n) < 5) return 'pari';
  return n > 0 ? 'bianco' : 'nero';
}

interface PropsMossa {
  riga: RigaMossa;
  notazione: Notazione;
  valutazione: DatoValutazione | null;
  /** La valutazione non è (ancora) stata letta: non è la stessa cosa di «n/d», che vuol dire che il dato non esiste. */
  mancante: 'attesa' | 'errore' | null;
  onClick: () => void;
}

function Mossa({ riga, notazione, valutazione, mancante, onClick }: PropsMossa) {
  const quota = riga.percento === null ? 'Poche partite' : testoPercento(riga.percento);
  const nome = [
    etichettaMosse([riga.san], notazione),
    riga.percento === null ? quota : `${quota} delle partite`,
    !valutazione && mancante ? (mancante === 'errore' ? 'valutazione non caricata' : 'valutazione in caricamento') : etichettaValutazione(valutazione),
  ].join(', ');
  return (
    <button type="button" class="pos-mossa" data-uci={riga.uci} data-stesso-comando="mossa" aria-label={nome} onClick={onClick}>
      <span class="pos-mossa-san"><MossaSan san={riga.san} notazione={notazione} /></span>
      <span class="pos-barra" aria-hidden="true">
        {riga.percento !== null && <span style={`width:${riga.percento}%`} />}
      </span>
      <span class={`pos-quota${riga.percento === null ? ' pos-poche' : ''}`}>{quota}</span>
      <span class="pos-val">
        {valutazione && <span class={`pos-pallino pos-pallino-${lato(valutazione)}`} aria-hidden="true" />}
        {!valutazione && mancante ? (mancante === 'errore' ? '—' : '…') : testoValutazione(valutazione)}
      </span>
    </button>
  );
}
