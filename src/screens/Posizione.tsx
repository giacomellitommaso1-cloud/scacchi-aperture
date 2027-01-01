// Schermata Posizione di Esplora (DESIGN_V3 4.7; V1-040, H27). Mosse più giocate, valutazione e spiegazione vengono da
// `public/data/pos` (SPEC 3.5); se un dato manca si dice, non si riempie. Nessun testo scacchistico qui.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { filtroPartite, partiteContate } from '../app/filtro-partite';
import { impostazioni } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { caricaPosizione, positionKey } from '../core/chess';
import type { Opening, PositionRecord } from '../core/model/types';
import { statisticheDi } from '../core/statistiche-fasce';
import { dati } from '../data';
import { testo } from '../testi';
import { idScheda } from '../trainer';
import { useAnteprimaLinea } from '../ui/anteprima';
import { Approfondimento } from '../ui/Approfondimento';
import { BarraValutazione } from '../ui/BarraValutazione';
import { useDisegna } from '../ui/Disegna';
import { Pulsante, StatoCaricamento, StatoErrore, StatoNonDisponibile } from '../ui/Componenti';
import { ElencoMosse } from '../ui/ElencoMosse';
import { FiltroPartite } from '../ui/FiltroPartite';
import { FraseMaestro } from '../ui/FraseMaestro';
import { Icona } from '../ui/Icona';
import { MossaSan } from '../ui/MossaSan';
import { descriviSan, etichettaMosse, type Notazione } from '../ui/notazione';
import { pannelloAperto } from '../ui/pila';
import { Scacchiera } from '../ui/Scacchiera';
import { FoglioInferiore } from '../ui/Sovrapposti';
import { erroreLieve } from '../ui/spiegazioni';
import { etichettaValutazione, testoValutazione, type DatoValutazione } from '../ui/valutazione';
import { AggiungiRepertorio } from './AggiungiRepertorio';
import { hashAllenamento } from './allenamento-dati';
import { fraseErrore, mosseDi, passaggio, tornaSu, useTitolo } from './esplora-comune';
import { FEN_INIZIALE, type VoceIndice } from './esplora-ricerca';
import { famiglieItaliane, Nome, nomeMostrato, testoNome } from './nomi-aperture';
import {
  alternative, datoValutazione, lineeConcrete, righeMosse, testoPercento, valutazioneMossa,
  type RigaMossa,
} from './posizione-dati';
import { alberiPerPosizione, leggiScelti, studio, type PosizioneVista } from './repertorio-dati';
import { Spiega, Testata } from './scheda-comune';
import './posizione.css';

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

/** Mosse mostrate subito nella colonna del PC, così il resto non finisce in fondo. */
const MOSSE_IN_COLONNA = 6;

/** Sul PC le mosse stanno nella colonna di destra; altrove dietro «Mosse». Stessa soglia in `posizione.css`. */
const COLONNA = '(min-width: 1024px) and (min-height: 501px)';

/** Dove si allena la posizione mostrata: solo se un repertorio scelto la contiene. */
function useAllena(posizione: PosizioneVista, candidate: readonly Opening[]) {
  const [letto, setLetto] = useState<{ scelti: Awaited<ReturnType<typeof leggiScelti>>; schede: Map<string, string> } | null>(null);
  const [giro, setGiro] = useState(0);
  useEffect(() => {
    let vivo = true;
    (async () => {
      const storage = await apriStorage();
      const [scelti, schede] = await Promise.all([leggiScelti(storage, dati()), storage.cards.list()]);
      if (vivo) setLetto({ scelti, schede: new Map(schede.filter((c) => !c.deleted).map((c) => [c.id, c.uci])) });
    })().catch(() => undefined);
    return () => { vivo = false; };
  }, [giro]);
  const alberi = useMemo(() => (letto ? studio(letto.scelti).alberi : []), [letto]);
  let indirizzo: string | null = null;
  const albero = alberiPerPosizione(alberi, posizione, candidate)[0];
  const scelto = albero && letto!.scelti.find((s) => s.albero?.id === albero.id);
  if (albero && scelto) {
    const id = idScheda(albero.color, posizione.key);
    const mia = letto!.schede.get(id);
    // Una posizione sola si allena solo se l'ho già studiata; altrimenti la sessione del repertorio.
    const sola = mia !== undefined && albero.nodes.some((n) => n.key === posizione.key && n.my?.uci === mia);
    indirizzo = hashAllenamento({ repertorio: scelto.record.id, ...(sola ? { scheda: id } : {}) });
  }
  return { indirizzo, rileggi: () => setGiro((g) => g + 1) };
}

export function Posizione({ apertura, indice, aperture }: { apertura: Opening; indice: VoceIndice[]; aperture: readonly Opening[] }) {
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
  const inColonna = useMedia(COLONNA);
  const disegna = useDisegna();
  const [foglioMosse, setFoglioMosse] = useState(false);
  const [espanso, setEspanso] = useState<string | null>(null); // posizione in cui si è chiesto di vedere tutte le mosse
  const tavola = useRef<HTMLDivElement>(null);
  const titoloMosse = useRef<HTMLHeadingElement>(null);
  const rimettiFuoco = useRef(false);

  const { mosse, i } = percorso;
  const giocate = mosseDi(mosse);
  const fen = i > 0 ? giocate[i - 1]!.fen : FEN_INIZIALE;
  const fenPrima = i > 1 ? giocate[i - 2]!.fen : FEN_INIZIALE;
  const ultima = i > 0 ? giocate[i - 1]! : null;
  const chiave = positionKey(fen);
  const chiavePrima = ultima ? positionKey(fenPrima) : null;
  const per = `${chiavePrima ?? ''}>${chiave}`;

  const famiglie = famiglieItaliane(aperture);
  const nome = nomeMostrato(apertura, famiglie);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (passaggio.daScheda === apertura.id) window.history.replaceState({ daScheda: true }, '');
    passaggio.daScheda = null;
  }, []);
  useTitolo(testoNome(nome));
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

  // Nella colonna il pulsante della mossa scelta sparisce con l'elenco: il fuoco passa al nuovo elenco.
  useLayoutEffect(() => {
    if (!pronta || !rimettiFuoco.current) return;
    rimettiFuoco.current = false;
    (document.querySelector<HTMLElement>('.pos-mossa') ?? titoloMosse.current)?.focus({ preventScroll: true });
  });

  const anteprima = useAnteprimaLinea(fen);
  // Chiudendo un'anteprima, un foglio o la promozione si torna alla voce precedente della cronologia, che ha il percorso di prima.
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
    // «Ripristina» sparisce: il fuoco passa a «Mossa precedente».
    document.querySelector<HTMLElement>('[data-testid="pos-indietro"]')?.focus({ preventScroll: true });
  };

  const vaiA = (nuovo: Percorso) => {
    anteprima.ripristina();
    setPercorso(nuovo);
  };
  // Con un'anteprima aperta «indietro» esce prima da lì, senza togliere una mossa.
  const indietro = () => {
    if (anteprima.attiva) anteprima.ripristina();
    else if (i > 0) vaiA({ mosse, i: i - 1 });
  };
  const avanti = () => { if (i < mosse.length) vaiA({ mosse, i: i + 1 }); };
  const gioca = (uci: string) => {
    // La stessa mossa di prima tiene il seguito della linea, così «avanti» funziona ancora.
    vaiA(mosse[i] === uci ? { mosse, i: i + 1 } : { mosse: [...mosse.slice(0, i), uci], i: i + 1 });
  };
  const inVista = () => tavola.current?.scrollIntoView?.({ block: 'nearest' });
  const giocaDaElenco = (uci: string) => {
    if (inColonna) rimettiFuoco.current = true;
    setFoglioMosse(false);
    gioca(uci);
    inVista();
  };
  const mostraLinea = (l: { fen: string; mosse: string[] }) => { setFoglioMosse(false); inVista(); anteprima.mostra(l); };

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
  const nomeOra = attuale ? nomeMostrato(attuale, famiglie) : null;

  const candidate = attuale ? [attuale, apertura] : [apertura];
  const posizione: PosizioneVista = { key: chiave, turno: fen.split(' ')[1] === 'b' ? 'b' : 'w', iniziale: i === 0 };
  const allena = useAllena(posizione, candidate);

  const valutazione = datoValutazione(qui?.eval?.pvs[0]);
  const spiegazione = (ultima ? prima?.explanations?.[ultima.uci] : undefined) ?? null;
  const altre = ultima ? alternative(fenPrima, prima?.eval, ultima.uci) : [];
  const linee = lineeConcrete(fen, qui?.eval);
  const niente = inMemoria && !stats && !qui?.eval && !spiegazione;
  const finita = useMemo(() => caricaPosizione(fen).moves().length === 0, [fen]);
  const orientamento = girata ? 'nero' : 'bianco';
  const colore = testo(girata ? 'colore.nero' : 'colore.bianco').toLowerCase();
  const tutte = !inColonna || espanso === per || righe.length <= MOSSE_IN_COLONNA;
  const erroreAvversario = spiegazione?.type === 'errore-avversario' && !erroreLieve(spiegazione);
  const sanFatte = giocate.map((m) => m.san);

  const elenco = inMemoria && !niente && (
    <section class="pos-giocate" aria-labelledby="pos-giocate-t">
      <div class="pos-giocate-testa">
        <h2 id="pos-giocate-t" ref={titoloMosse} tabIndex={-1}>{testo('posizione.giocate')}</h2>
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
        <StatoNonDisponibile testo={testo(finita ? 'posizione.nessunaMossa' : 'posizione.senzaMosse')} />
      )}
      {fallite && fallite.size > 0 && (
        <div class="pos-avviso" role="alert" data-testid="pos-avviso">
          <p>{testo('posizione.avviso')}</p>
          <Pulsante onClick={() => { setDopo(null); setTentativoDopo(tentativoDopo + 1); titoloMosse.current?.focus({ preventScroll: true }); }}>
            {testo('comune.riprova')}
          </Pulsante>
        </div>
      )}
      {!tutte && (
        <Pulsante variante="testuale" class="pos-altre" onClick={() => setEspanso(per)} data-testid="pos-altre">
          {testo('posizione.altre', { n: righe.length - MOSSE_IN_COLONNA })}
        </Pulsante>
      )}
      {righe.length > 0 && <p class="pos-nota">{testo('posizione.punteggio')}</p>}
      <Approfondimento alternative={[]} linee={linee} notazione={notazione} onLinea={mostraLinea} />
    </section>
  );

  return (
    <div class="pos" data-testid="posizione" data-pronta={pronta ? 'si' : 'no'}>
      <Testata
        class="pos-testa"
        indietro={{ href: `#/esplora/${apertura.id}`, nome: testo('scheda.tornaScheda'), onClick: (e) => tornaSu(e, 'daScheda', `#/esplora/${apertura.id}`) }}
        titolo={<Nome n={nome} />}
        destra={(
          <>
            {/* Il numero è anche nel nome della barra: qui è solo da vedere. */}
            <span class="pos-numero" aria-hidden="true">{valutazione ? testoValutazione(valutazione) : ''}</span>
            {disegna.pulsante}
            <button type="button" class="pulsante-icona" aria-label={testo('comune.giraScacchiera')} title={testo('comune.giraScacchiera')} aria-pressed={girata} onClick={() => setGirata(!girata)} data-testid="pos-gira">
              <Icona nome="gira" />
            </button>
          </>
        )}
      />

      <div class="pos-tavola" ref={tavola}>
        {/* Il posto della barra c'è sempre: la scacchiera non cambia misura quando arriva il dato. */}
        <div class="pos-val-barra">
          {valutazione && <BarraValutazione valutazione={valutazione} direzione="verticale" girata={girata} sottile numero={false} />}
        </div>
        <div class="pos-scacchiera">
          <Scacchiera
            fen={anteprima.attiva ? anteprima.proprieta.fen : fen}
            lineaDaMostrare={anteprima.proprieta.lineaDaMostrare}
            onPassoLinea={anteprima.proprieta.onPassoLinea}
            orientamento={orientamento}
            ultimaMossa={anteprima.attiva ? undefined : ultima?.uci}
            bloccata={anteprima.attiva}
            suoni={imp.suoni}
            volume={imp.volume}
            onMossa={(m) => { gioca(m.uci); return true; }}
            latoMassimo={980}
            etichetta={testo('scacchiera.nome', { colore })}
            {...disegna.proprieta}
          />
        </div>
      </div>

      <div class="pos-corpo">
        {disegna.barra}
        {errore && <StatoErrore frase={fraseErrore(errore)} tornaA={null} onRiprova={() => { setFallita(null); setTentativo(tentativo + 1); }} />}
        <div class="pos-linea" data-testid="pos-linea" data-i={i}>
          {mosse.length === 0
            ? <p>{testo('posizione.partenza')}</p>
            : <ElencoMosse forma="striscia" mosse={sanFatte} notazione={notazione} corrente={i - 1} onScegli={(k) => vaiA({ mosse, i: k + 1 })} />}
        </div>
        <p class="solo-lettori" role="status">{anteprima.attiva ? testo('posizione.anteprimaLinea') : ultima ? testo('posizione.dopo', { mossa: descriviSan(ultima.san) }) : testo('posizione.partenza')}</p>
        {/* Qui e non in testata: comparendo non sposta la scacchiera. */}
        {nomeOra && testoNome(nomeOra) !== testoNome(nome) && (
          <p class="pos-ora" data-testid="pos-ora">{testo('posizione.ora')} <Nome n={nomeOra} /></p>
        )}

        {!pronta && <div class="pos-attesa"><StatoCaricamento /></div>}
        {niente && <FraseMaestro chi={imp.maestro} espressione="riflette" frase={testo(finita ? 'posizione.nessunaMossa' : 'posizione.senzaAnalisi')} />}
        {inMemoria && !niente && (
          <Spiega
            // Cambiando posizione il testo aperto si chiude: parlava della mossa di prima.
            key={per}
            spiegazione={spiegazione}
            colore={null}
            espressione={erroreAvversario ? 'avverte' : 'spiega'}
            errore={erroreAvversario}
            tasti
            onLinea={mostraLinea}
            approfondimento={altre.length + linee.length > 0
              ? (mostra) => <Approfondimento alternative={altre} linee={linee} notazione={notazione} onLinea={mostra} />
              : undefined}
          />
        )}
        {inMemoria && !niente && !valutazione && <p class="pos-nota" data-testid="pos-senza-analisi">{testo('stato.analisiMancante')}</p>}
        {inColonna && elenco}
        <AggiungiRepertorio candidate={candidate} posizione={posizione} onCambia={allena.rileggi} />
      </div>

      <div class="fila pos-controlli">
        <button type="button" key="indietro" class={`pulsante-icona pos-indietro${i === 0 && !anteprima.attiva ? ' pulsante-spento' : ''}`} aria-label={testo('comune.mossaPrecedente')} title={testo('comune.mossaPrecedente')} aria-disabled={i === 0 && !anteprima.attiva ? 'true' : undefined} onClick={indietro} data-testid="pos-indietro">
          <Icona nome="indietro" />
        </button>
        {anteprima.attiva ? (
          <>
            <span class="anteprima-segno" data-testid="pos-in-anteprima">{testo('aperture.anteprima')}</span>
            <Pulsante key="ripristina" variante="primario" onClick={ripristina} data-testid="pos-ripristina">{testo('scheda.ripristina')}</Pulsante>
          </>
        ) : (
          <>
            {!inColonna && elenco && (
              <Pulsante key="mosse" variante={allena.indirizzo ? 'secondario' : 'primario'} aria-expanded={foglioMosse} onClick={() => setFoglioMosse(true)} data-testid="pos-mosse">{testo('posizione.mosse')}</Pulsante>
            )}
            {allena.indirizzo && <Pulsante key="allena" variante="primario" href={allena.indirizzo} data-testid="pos-allena">{testo('posizione.allena')}</Pulsante>}
            <button type="button" key="avanti" class={`pulsante-icona pos-avanti${i >= mosse.length ? ' pulsante-spento' : ''}`} aria-label={testo('comune.mossaSuccessiva')} title={testo('comune.mossaSuccessiva')} aria-disabled={i >= mosse.length ? 'true' : undefined} onClick={avanti} data-testid="pos-avanti">
              <Icona nome="avanti" />
            </button>
          </>
        )}
      </div>

      <FoglioInferiore aperto={foglioMosse && !inColonna} titolo={testo('posizione.mosse')} onChiudi={() => setFoglioMosse(false)}>
        {elenco}
      </FoglioInferiore>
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
  const quota = riga.percento === null ? testo('posizione.poche') : testoPercento(riga.percento);
  const nome = [
    etichettaMosse([riga.san], notazione),
    riga.percento === null ? quota : testo('posizione.quota', { p: quota }),
    !valutazione && mancante ? testo(mancante === 'errore' ? 'posizione.valGuasta' : 'posizione.valAttesa') : etichettaValutazione(valutazione),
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
