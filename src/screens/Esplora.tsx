// Schermate Esplora e Scheda apertura (DESIGN 3.3 e 3.4; V1-039). Nessun testo scacchistico qui: nomi e mosse vengono da
// `openings.json.gz`, «Obiettivo e piani» da `piani.json.gz`. Indirizzi: `#/esplora`, `#/esplora/<id>` (scheda),
// `#/esplora/<id>/posizione` (mosse: `Posizione.tsx`).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import { schedeLivello } from '../app/primo-avvio';
import type { Opening, PlanRecord } from '../core/model/types';
import { dati, type DatiError } from '../data';
import { useAnteprimaLinea } from '../ui/anteprima';
import { Chip, Pulsante, StatoCaricamento, StatoErrore, StatoNonDisponibile } from '../ui/Componenti';
import { CampoRicerca } from '../ui/Controlli';
import { useDoppioTocco } from '../ui/doppio-tocco';
import { ElencoMosse } from '../ui/ElencoMosse';
import { Icona } from '../ui/Icona';
import { MossaSan } from '../ui/MossaSan';
import { etichettaMosse, type Notazione } from '../ui/notazione';
import { PannelloSpiegazioni } from '../ui/PannelloSpiegazioni';
import { Scacchiera } from '../ui/Scacchiera';
import { StatoVuoto } from '../ui/StatoVuoto';
import { AggiungiRepertorio } from './AggiungiRepertorio';
import { clicSemplice, fraseErrore, MosseCompatte, mosseDi, nomeDi, passaggio, tornaSu, useTitolo } from './esplora-comune';
import { FattiPiano, type Evidenza } from './fatti-piano';
import { cercaAperture, FEN_INIZIALE, giocaMosse, PASSO_ELENCO, preparaIndice, PRIME_MOSSE, raggruppa } from './esplora-ricerca';
import type { FiltroPrimaMossa, VoceIndice } from './esplora-ricerca';
import { Posizione } from './Posizione';
import { Intro, TestaInAttesa } from './intro';
import './esplora.css';

// Stato dell'elenco: vive fuori dai componenti, così si ritrova tornando indietro.
const memoria = { ricerca: '', prima: null as FiltroPrimaMossa, mostrate: PASSO_ELENCO, scorrimento: 0, aperta: null as string | null, scelta: null as string | null, espansi: new Set<string>() };
let indiceLetto: VoceIndice[] | null = null;

interface Sotto { id: string | null; posizione: boolean }
function sottoPagina(): Sotto {
  const parti = window.location.hash.replace(/^#\/?/, '').split('?')[0]!.split('/');
  return { id: parti[1] || null, posizione: parti[2] === 'posizione' };
}

const titolo = () => document.getElementById('titolo-pagina');
/** Un secondo tocco entro questo tempo è un doppio tocco, non una seconda scelta. Si contano gli istanti dei tocchi
 * (`timeStamp`), non quelli in cui vengono elaborati: su un telefono carico il secondo può aspettare il disegno del primo. */
const DOPPIO_TOCCO_MS = 400;

export function Esplora() {
  const [sotto, setSotto] = useState(sottoPagina);
  const [indice, setIndice] = useState(indiceLetto);
  const [errore, setErrore] = useState<DatiError | Error | null>(null);
  const [tentativo, setTentativo] = useState(0);

  useEffect(() => {
    const aggiorna = () => { if (window.location.hash.startsWith('#/esplora')) setSotto(sottoPagina()); };
    window.addEventListener('hashchange', aggiorna);
    return () => window.removeEventListener('hashchange', aggiorna);
  }, []);

  useEffect(() => {
    if (indiceLetto) return;
    let vivo = true;
    dati().aperture().then(
      (a) => { indiceLetto = preparaIndice(a); if (vivo) setIndice(indiceLetto); },
      (e: Error) => { if (vivo) setErrore(e); },
    );
    return () => { vivo = false; };
  }, [tentativo]);

  if (!indice || !impostazioniPronte.value) {
    return (
      <>
        {sotto.id === null ? <TestaInAttesa pagina="esplora" titolo="Esplora" /> : <h1 id="titolo-pagina" tabIndex={-1}>Esplora</h1>}
        {errore ? (
          <StatoErrore frase={fraseErrore(errore)} onRiprova={() => { setErrore(null); setTentativo(tentativo + 1); }} />
        ) : (
          <StatoCaricamento etichetta="Carico le aperture" />
        )}
      </>
    );
  }
  if (sotto.id === null) return <Elenco indice={indice} />;
  const apertura = indice.find((v) => v.apertura.id === sotto.id)?.apertura;
  if (!apertura) return <NonTrovata />;
  return sotto.posizione ? <Posizione key={apertura.id} apertura={apertura} indice={indice} /> : <Scheda key={apertura.id} apertura={apertura} />;
}

// ---- Elenco ---------------------------------------------------------------------------------------

function Elenco({ indice }: { indice: VoceIndice[] }) {
  const [ricerca, setRicerca] = useState(memoria.ricerca);
  const [prima, setPrima] = useState<FiltroPrimaMossa>(memoria.prima);
  const [mostrate, setMostrate] = useState(memoria.mostrate);
  const [scelta, setScelta] = useState(memoria.scelta);
  const [espansi, setEspansi] = useState(memoria.espansi);
  const altre = useDoppioTocco(DOPPIO_TOCCO_MS); // voci appena comparse
  const linee = useDoppioTocco(DOPPIO_TOCCO_MS); // «+N linee»
  const lista = useRef<HTMLUListElement>(null);
  const nuova = useRef<number | null>(null);
  const spostaSuApri = useRef(false);
  const notazione = impostazioni.value.notazione;
  const livello = impostazioni.value.livello;

  const trovate = useMemo(() => raggruppa(cercaAperture(indice, ricerca, prima, livello)), [indice, ricerca, prima, livello]);
  const visibili = trovate.slice(0, mostrate);
  const aVista = visibili.flatMap((g) => (espansi.has(g.apertura.id) ? [g.apertura, ...g.altre] : [g.apertura]));
  const anteprima = aVista.find((a) => a.id === scelta) ?? aVista[0];
  Object.assign(memoria, { ricerca, prima, mostrate, scelta, espansi });

  useEffect(() => { document.title = 'Esplora · Scacchi Aperture'; }, []);
  // Ritorno dalla scheda: stesso scorrimento e fuoco sulla voce da cui si era partiti.
  useLayoutEffect(() => {
    const riprendi = () => {
      const id = memoria.aperta;
      if (id === null) return;
      memoria.aperta = null;
      window.scrollTo(0, memoria.scorrimento);
      const voce = lista.current?.querySelector<HTMLElement>(`[data-id="${id}"]`);
      (voce ?? titolo())?.focus({ preventScroll: true });
    };
    if (memoria.aperta !== null) riprendi();
    else if (document.activeElement === document.body) titolo()?.focus({ preventScroll: true });
    // Con il dispositivo sotto sforzo «Indietro» può arrivare prima che la scheda sia disegnata: l'elenco non si è mai
    // smontato, quindi il ritorno si riconosce dall'indirizzo.
    const torna = () => { if (window.location.hash.startsWith('#/esplora') && sottoPagina().id === null) riprendi(); };
    window.addEventListener('hashchange', torna);
    return () => window.removeEventListener('hashchange', torna);
  }, []);
  // «Mostra altre»: il fuoco passa alla prima voce appena aggiunta.
  useLayoutEffect(() => {
    if (nuova.current === null) return;
    lista.current?.querySelectorAll<HTMLElement>(':scope > li > a')[nuova.current]?.focus();
    nuova.current = null;
  }, [mostrate]);
  useLayoutEffect(() => {
    if (!spostaSuApri.current) return;
    spostaSuApri.current = false;
    document.querySelector<HTMLElement>('[data-testid="espl-apri"]')?.focus();
  }, [scelta]);

  const cambiaRicerca = (v: string) => { setRicerca(v); setMostrate(PASSO_ELENCO); };
  const cambiaPrima = (v: FiltroPrimaMossa) => { setPrima(prima === v ? null : v); setMostrate(PASSO_ELENCO); };
  const ricorda = (id: string) => { memoria.aperta = id; memoria.scorrimento = window.scrollY; passaggio.daElenco = id; };

  const espandi = (e: MouseEvent, id: string) => {
    // Doppio tocco su «+N linee»: il secondo non deve richiudere né aprire la scheda di una voce appena comparsa.
    if (linee.troppoPresto(e)) return;
    linee.blocca();
    altre.blocca();
    const s = new Set(espansi);
    if (!s.delete(id)) s.add(id);
    setEspansi(s);
  };

  const clicVoce = (e: MouseEvent, a: Opening) => {
    // Doppio tocco su «Mostra altre» o «+N linee»: il secondo cade su una voce appena comparsa e non deve aprirla.
    if (altre.troppoPresto(e)) {
      e.preventDefault();
      return;
    }
    if (!clicSemplice(e)) return;
    // PC: il primo clic mostra l'anteprima a destra, il secondo (o «Apri») apre la scheda.
    if (window.matchMedia('(min-width: 1024px)').matches && anteprima?.id !== a.id) {
      e.preventDefault();
      spostaSuApri.current = e.detail === 0;
      setScelta(a.id);
      return;
    }
    ricorda(a.id);
  };

  const conto = trovate.length === 1 ? '1 apertura' : `${trovate.length} aperture`;
  const voce = (a: Opening, classe = '') => (
    <a
      class={`espl-voce ${classe}`}
      href={`#/esplora/${a.id}`}
      data-id={a.id}
      data-scelta={a.id === anteprima?.id ? 'si' : undefined}
      onClick={(e) => clicVoce(e, a)}
    >
      <span class="espl-nomi">
        <Nomi apertura={a} />
        <MosseCompatte uci={a.uci} notazione={notazione} />
      </span>
      <span class="espl-eco">{a.eco}</span>
    </a>
  );

  return (
    <div class="espl">
      <div class="espl-testa">
        <h1 id="titolo-pagina" tabIndex={-1}>Esplora</h1>
        <a class="espl-fascia" href="#/impostazioni" aria-label={`${schedeLivello()[livello - 1]!.titolo}, cambia nelle impostazioni`}>
          {schedeLivello()[livello - 1]!.titolo}
        </a>
      </div>
      <Intro pagina="esplora" />
      <div class="espl-filtri">
        <CampoRicerca valore={ricerca} onCambia={cambiaRicerca} etichetta="Cerca un'apertura" segnaposto="Nome o ECO" />
        <div class="espl-chip" role="group" aria-label="Prima mossa">
          {PRIME_MOSSE.map((uci) => {
            const san = giocaMosse([uci])[0]!.san;
            return (
              <Chip key={uci} selezionato={prima === uci} onClick={() => cambiaPrima(uci)} etichetta={etichettaMosse([san], notazione)}>
                <MossaSan san={san} notazione={notazione} />
              </Chip>
            );
          })}
          <Chip selezionato={prima === 'altre'} onClick={() => cambiaPrima('altre')}>Altre</Chip>
        </div>
      </div>

      {/* A zero risultati la frase visibile sta nello stato vuoto: qui resta solo l'annuncio. */}
      <p class={`espl-conto${trovate.length === 0 ? ' solo-lettori' : ''}`} role="status" data-testid="espl-conto">{trovate.length === 0 ? 'Nessuna apertura trovata' : conto}</p>

      {trovate.length === 0 && prima !== null ? (
        <StatoVuoto
          illustrazione="lente"
          frase={`Nessuna apertura trovata con il filtro «${prima === 'altre' ? 'Altre' : giocaMosse([prima])[0]!.san}».`}
          azione={<Pulsante variante="primario" onClick={() => { setPrima(null); setMostrate(PASSO_ELENCO); }}>Togli il filtro</Pulsante>}
        />
      ) : trovate.length === 0 ? (
        <StatoVuoto
          illustrazione="lente"
          frase="Nessuna apertura trovata. Prova un altro nome o un codice ECO."
          azione={<Pulsante variante="primario" onClick={() => { cambiaRicerca(''); setPrima(null); }}>Mostra tutte</Pulsante>}
        />
      ) : (
        <div class="espl-colonne">
          <div class="espl-sinistra">
            <ul class="espl-elenco" ref={lista} aria-label="Aperture">
              {visibili.map(({ apertura: a, altre: varianti }) => {
                const espanso = espansi.has(a.id);
                return (
                  <li key={a.id}>
                    {voce(a)}
                    {varianti.length > 0 && (
                      <button
                        type="button"
                        class="pulsante pulsante-testuale espl-linee"
                        aria-expanded={espanso}
                        aria-label={`${contoLinee(varianti.length)}: ${nomeDi(a)}`}
                        onClick={(e: MouseEvent) => espandi(e, a.id)}
                      >
                        {contoLinee(varianti.length)}
                        <Icona nome={espanso ? 'su' : 'giu'} dimensione={20} />
                      </button>
                    )}
                    {espanso && (
                      <ul class="espl-elenco espl-sottoelenco" aria-label={`Altre linee: ${nomeDi(a)}`}>
                        {varianti.map((b) => <li key={b.id}>{voce(b, 'espl-sotto')}</li>)}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
            {trovate.length > visibili.length && (
              <Pulsante class="espl-altre" onClick={() => { altre.blocca(); nuova.current = visibili.length; setMostrate(mostrate + PASSO_ELENCO); }} data-testid="espl-altre">
                Mostra altre
              </Pulsante>
            )}
          </div>
          {anteprima && <Anteprima apertura={anteprima} onApri={() => ricorda(anteprima.id)} />}
        </div>
      )}
    </div>
  );
}

const contoLinee = (n: number): string => (n === 1 ? '+1 linea' : `+${n} linee`);

/** Nome italiano e, se diverso, l'originale accanto; senza traduzione solo l'originale. */
function Nomi({ apertura: a }: { apertura: Opening }) {
  if (!a.nameIt) return <span class="espl-nome" lang="en">{a.name}</span>;
  return (
    <>
      <span class="espl-nome">{a.nameIt}</span>
      {a.nameIt !== a.name && <span class="espl-originale" lang="en">{a.name}</span>}
    </>
  );
}

/** Solo PC: miniatura dell'apertura scelta e «Apri». */
function Anteprima({ apertura, onApri }: { apertura: Opening; onApri: () => void }) {
  const [largo, setLargo] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const aggiorna = () => setLargo(mq.matches);
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, []);
  if (!largo) return null;
  const imp = impostazioni.value;
  return (
    <aside class="espl-anteprima" aria-label="Anteprima" data-testid="espl-anteprima">
      <h2 class="espl-anteprima-titolo"><Nomi apertura={apertura} /></h2>
      <Scacchiera
        fen={mosseDi(apertura.uci).at(-1)?.fen ?? FEN_INIZIALE}
        bloccata
        tastiera={false}
        stile={imp.stile}
        latoMassimo={360}
        etichetta={`Posizione dell'apertura ${nomeDi(apertura)}`}
      />
      <Pulsante variante="primario" href={`#/esplora/${apertura.id}`} onClick={(e) => { if (clicSemplice(e)) onApri(); }} data-testid="espl-apri">Apri</Pulsante>
    </aside>
  );
}

// ---- Scheda apertura ------------------------------------------------------------------------------

type Piano = { stato: 'carico' } | { stato: 'pronto'; piano: PlanRecord | null } | { stato: 'errore'; errore: Error };

function Scheda({ apertura }: { apertura: Opening }) {
  const mosse = mosseDi(apertura.uci);
  const [corrente, setCorrente] = useState(mosse.length - 1);
  const [piano, setPiano] = useState<Piano>({ stato: 'carico' });
  const [tentativo, setTentativo] = useState(0);
  const [evidenza, setEvidenza] = useState<Evidenza | null>(null);
  const imp = impostazioni.value;
  const anteprima = useAnteprimaLinea(mosse[corrente]?.fen ?? FEN_INIZIALE);
  const scacchiera = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    // Si segna nella cronologia che sotto questa pagina c'è l'elenco (vedi `tornaAllElenco`).
    if (passaggio.daElenco === apertura.id) window.history.replaceState({ daElenco: true }, '');
    passaggio.daElenco = null;
  }, []);
  useTitolo(nomeDi(apertura));

  useEffect(() => {
    let vivo = true;
    setPiano({ stato: 'carico' });
    dati().pianoDellaPosizione(apertura.key).then(
      (p) => { if (vivo) setPiano({ stato: 'pronto', piano: p }); },
      (errore: Error) => { if (vivo) setPiano({ stato: 'errore', errore }); },
    );
    return () => { vivo = false; };
  }, [tentativo]);

  return (
    <div class="espl-scheda">
      <header class="espl-scheda-testa">
        <a class="pulsante pulsante-testuale espl-indietro" href="#/esplora" onClick={(e) => tornaSu(e, 'daElenco', '#/esplora')}>
          <Icona nome="freccia" dimensione={20} />
          Elenco
        </a>
        <h1 id="titolo-pagina" tabIndex={-1} lang={apertura.nameIt ? undefined : 'en'}>{nomeDi(apertura)}</h1>
        <p class="espl-sottotitolo">
          <span class="espl-eco" title="Codice ECO">{apertura.eco}</span>
          {apertura.nameIt && apertura.nameIt !== apertura.name && <span class="espl-originale" lang="en">{apertura.name}</span>}
        </p>
      </header>

      <div class="espl-scheda-scacchiera" ref={scacchiera}>
        <Scacchiera
          {...anteprima.proprieta}
          cerchi={evidenza?.cerchi}
          frecce={evidenza?.frecce}
          bloccata
          tastiera={false}
          stile={imp.stile}
          latoMassimo={480}
          etichetta={`Posizione dell'apertura ${nomeDi(apertura)}, bianco in basso`}
        />
      </div>

      <div class="espl-scheda-azioni">
        {anteprima.attiva && (
          <div class="anteprima-barra">
            <span class="anteprima-segno" role="status">Anteprima</span>
            <Pulsante onClick={() => { anteprima.ripristina(); document.querySelector<HTMLElement>('[data-testid="espl-esplora"]')?.focus({ preventScroll: true }); }} data-testid="espl-ripristina">Ripristina</Pulsante>
          </div>
        )}
        <Pulsante variante="primario" href={`#/esplora/${apertura.id}/posizione`} onClick={(e) => { if (clicSemplice(e)) passaggio.daScheda = apertura.id; }} data-testid="espl-esplora">Esplora le mosse</Pulsante>
        <AggiungiRepertorio candidate={[apertura]} />
      </div>

      <div class="espl-scheda-corpo">
        <section aria-labelledby="espl-mosse-t">
          <h2 id="espl-mosse-t" class="espl-titolo-gruppo">Mosse</h2>
          <ElencoMosse
            mosse={mosse.map((m) => m.san)}
            notazione={imp.notazione}
            corrente={anteprima.attiva ? -1 : corrente}
            onScegli={(i) => { anteprima.ripristina(); setEvidenza(null); setCorrente(i); }}
          />
        </section>
        <div data-testid="espl-piano">
          {piano.stato === 'pronto' && piano.piano ? (
            <>
              <PannelloSpiegazioni
                titolo="Obiettivo e piani"
                spiegazione={piano.piano.explanation}
                contestoColore={null}
                notazione={imp.notazione}
                modoIniziale={imp.spiegazione}
                forma="colonna"
                scorciatoie
                onLinea={(l) => { setEvidenza(null); scacchiera.current?.scrollIntoView?.({ block: 'nearest' }); anteprima.mostra(l); }}
                lineaAttiva={anteprima.attiva}
                onRipristina={anteprima.ripristina}
              />
              <FattiPiano
                piano={piano.piano}
                notazione={imp.notazione}
                evidenza={evidenza}
                onEvidenzia={(e) => {
                  // Le case si riferiscono alla posizione dell'apertura: si torna a quella.
                  anteprima.ripristina();
                  setCorrente(mosse.length - 1);
                  setEvidenza(e);
                  if (e) scacchiera.current?.scrollIntoView?.({ block: 'nearest' });
                }}
              />
            </>
          ) : (
            <section aria-labelledby="espl-piano-t">
              <h2 id="espl-piano-t" class="espl-titolo-gruppo">Obiettivo e piani</h2>
              {piano.stato === 'carico' && <StatoCaricamento />}
              {piano.stato === 'pronto' && <StatoNonDisponibile testo="Scheda non ancora disponibile per questa apertura" />}
              {piano.stato === 'errore' && <StatoErrore frase={fraseErrore(piano.errore)} tornaA={null} onRiprova={() => setTentativo(tentativo + 1)} />}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Apertura sconosciuta ---------------------------------------------------------------------------

function NonTrovata() {
  useTitolo('Esplora');
  return (
    <>
      <h1 id="titolo-pagina" tabIndex={-1}>Esplora</h1>
      <StatoVuoto
        illustrazione="lente"
        frase="Questa apertura non c'è più nell'elenco."
        azione={<Pulsante variante="primario" href="#/esplora">Torna all'elenco</Pulsante>}
      />
    </>
  );
}
