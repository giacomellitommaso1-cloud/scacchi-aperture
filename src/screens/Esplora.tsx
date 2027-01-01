// Schermate Esplora e Scheda apertura (DESIGN 3.3 e 3.4; V1-039). Nessun testo scacchistico qui: nomi e mosse vengono da
// `openings.json.gz`, «Obiettivo e piani» da `piani.json.gz`. Indirizzi: `#/esplora`, `#/esplora/<id>` (scheda),
// `#/esplora/<id>/posizione` (mosse: `Posizione.tsx`).
import { linguaAttiva, testo } from '../testi';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import type { Opening, PlanRecord } from '../core/model/types';
import { dati, type DatiError } from '../data';
import { useAnteprimaLinea } from '../ui/anteprima';
import { Pulsante, StatoCaricamento, StatoErrore, StatoNonDisponibile } from '../ui/Componenti';
import { CampoRicerca } from '../ui/Controlli';
import { useDoppioTocco } from '../ui/doppio-tocco';
import { ElencoMosse } from '../ui/ElencoMosse';
import { Icona } from '../ui/Icona';
import { Miniatura } from '../ui/Miniatura';
import { Scacchiera } from '../ui/Scacchiera';
import { StatoVuoto } from '../ui/StatoVuoto';
import { AggiungiRepertorio } from './AggiungiRepertorio';
import { clicSemplice, fraseErrore, MosseCompatte, mosseDi, passaggio, tornaSu, useTitolo } from './esplora-comune';
import { Linee } from './Linee';
import { famiglieItaliane, Nome, nomeMostrato, testoNome } from './nomi-aperture';
import { alberoPerApertura, leggiScelti, type Scelto } from './repertorio-dati';
import { Spiega, Testata } from './scheda-comune';
import { apriStorage } from '../app/motore-completo';
import { FattiPiano, type Evidenza } from './fatti-piano';
import { cercaAperture, FEN_INIZIALE, PASSO_ELENCO, preparaIndice, raggruppa } from './esplora-ricerca';
import type { VoceIndice } from './esplora-ricerca';
import { Posizione } from './Posizione';
import { Testa } from './intro';
import './esplora.css';

// Stato dell'elenco: vive fuori dai componenti, così si ritrova tornando indietro.
const memoria = { ricerca: '', mostrate: PASSO_ELENCO, scorrimento: 0, aperta: null as string | null, scelta: null as string | null, espansi: new Set<string>() };
let indiceLetto: VoceIndice[] | null = null;
let apertureLette: readonly Opening[] = [];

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
      (a) => { apertureLette = a; indiceLetto = preparaIndice(a); if (vivo) setIndice(indiceLetto); },
      (e: Error) => { if (vivo) setErrore(e); },
    );
    return () => { vivo = false; };
  }, [tentativo]);

  if (!indice || !impostazioniPronte.value) {
    return (
      <>
        {sotto.id === null ? <Testa pagina="esplora" /> : <h1 id="titolo-pagina" tabIndex={-1}>{testo('esplora.titolo')}</h1>}
        {errore ? (
          <StatoErrore frase={fraseErrore(errore)} onRiprova={() => { setErrore(null); setTentativo(tentativo + 1); }} />
        ) : (
          <StatoCaricamento etichetta={testo('esplora.carico')} />
        )}
      </>
    );
  }
  if (sotto.id === null) return <Elenco indice={indice} />;
  const apertura = indice.find((v) => v.apertura.id === sotto.id)?.apertura;
  if (!apertura) return <NonTrovata />;
  return sotto.posizione
    ? <Posizione key={apertura.id} apertura={apertura} indice={indice} aperture={apertureLette} />
    : <Scheda key={apertura.id} apertura={apertura} aperture={apertureLette} famiglie={famiglieItaliane(apertureLette)} />;
}

// ---- Elenco ---------------------------------------------------------------------------------------

function Elenco({ indice }: { indice: VoceIndice[] }) {
  const [ricerca, setRicerca] = useState(memoria.ricerca);
  const [mostrate, setMostrate] = useState(memoria.mostrate);
  const [scelta, setScelta] = useState(memoria.scelta);
  const [espansi, setEspansi] = useState(memoria.espansi);
  const altre = useDoppioTocco(DOPPIO_TOCCO_MS); // voci appena comparse
  const linee = useDoppioTocco(DOPPIO_TOCCO_MS); // «+N linee»
  const lista = useRef<HTMLUListElement>(null);
  const nuova = useRef<number | null>(null);
  const spostaSuApri = useRef(false);
  const notazione = impostazioni.value.notazione;

  const trovate = useMemo(() => raggruppa(cercaAperture(indice, ricerca, null)), [indice, ricerca]);
  const visibili = trovate.slice(0, mostrate);
  const aVista = visibili.flatMap((g) => (espansi.has(g.apertura.id) ? [g.apertura, ...g.altre] : [g.apertura]));
  const anteprima = aVista.find((a) => a.id === scelta) ?? aVista[0];
  Object.assign(memoria, { ricerca, mostrate, scelta, espansi });

  useEffect(() => { document.title = `${testo('esplora.titolo')} · Scacchi Aperture`; }, []);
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

  const conto = testo('esplora.conto', { n: trovate.length });
  const voce = (a: Opening, sotto = false) => (
    <a
      class={`espl-voce${sotto ? ' espl-sotto' : ''}`}
      href={`#/esplora/${a.id}`}
      data-id={a.id}
      data-scelta={a.id === anteprima?.id ? 'si' : undefined}
      onClick={(e) => clicVoce(e, a)}
    >
      <span class="espl-figura" aria-hidden="true"><Miniatura fen={mosseDi(a.uci).at(-1)?.fen ?? FEN_INIZIALE} orientamento="bianco" etichetta="" /></span>
      <span class="espl-nomi">
        <Nomi apertura={a} />
        {/* Le linee con lo stesso nome si distinguono dalle mosse. */}
        {sotto && <MosseCompatte uci={a.uci} notazione={notazione} />}
      </span>
      <Icona nome="avanti" dimensione={20} />
    </a>
  );

  return (
    <div class="espl">
      <Testa pagina="esplora" />
      <CampoRicerca valore={ricerca} onCambia={cambiaRicerca} etichetta={testo('esplora.cercaNome')} segnaposto={testo('esplora.cerca')} />

      {/* Il conto è solo per chi legge lo schermo; a zero risultati la frase visibile sta nello stato vuoto. */}
      <p class="solo-lettori" role="status" data-testid="espl-conto">{trovate.length === 0 ? testo('esplora.nessuna') : conto}</p>

      {trovate.length === 0 ? (
        <StatoVuoto
          maestro={impostazioni.value.maestro}
          frase={testo('esplora.nessuna')}
          azione={<Pulsante variante="primario" onClick={() => cambiaRicerca('')}>{testo('esplora.mostraTutte')}</Pulsante>}
        />
      ) : (
        <div class="espl-colonne">
          <div class="espl-sinistra">
            <ul class="espl-elenco" ref={lista} aria-label={testo('nav.aperture')}>
              {visibili.map(({ apertura: a, altre: varianti }) => {
                const espanso = espansi.has(a.id);
                const quante = testo('esplora.piuLinee', { n: varianti.length });
                return (
                  <li key={a.id}>
                    {voce(a)}
                    {varianti.length > 0 && (
                      <button
                        type="button"
                        class="pulsante pulsante-testuale espl-linee"
                        aria-expanded={espanso}
                        aria-label={`${quante}: ${testoNome(nomeDiA(a))}`}
                        onClick={(e: MouseEvent) => espandi(e, a.id)}
                      >
                        {quante}
                        <Icona nome={espanso ? 'su' : 'giu'} dimensione={20} />
                      </button>
                    )}
                    {espanso && (
                      <ul class="espl-elenco espl-sottoelenco" aria-label={testo('esplora.altreLinee', { nome: testoNome(nomeDiA(a)) })}>
                        {varianti.map((b) => <li key={b.id}>{voce(b, true)}</li>)}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
            {trovate.length > visibili.length && (
              <Pulsante class="espl-altre" onClick={() => { altre.blocca(); nuova.current = visibili.length; setMostrate(mostrate + PASSO_ELENCO); }} data-testid="espl-altre">
                {testo('esplora.mostraAltre')}
              </Pulsante>
            )}
          </div>
          {anteprima && <Anteprima apertura={anteprima} onApri={() => ricorda(anteprima.id)} />}
        </div>
      )}
    </div>
  );
}

const nomeDiA = (a: Opening) => nomeMostrato(a, famiglieItaliane(apertureLette));

/** Il nome e, se diverso, l'originale sotto. */
function Nomi({ apertura: a }: { apertura: Opening }) {
  const n = nomeDiA(a);
  return (
    <>
      <span class="espl-nome" lang={n.inglese || linguaAttiva.value === 'en' ? 'en' : undefined}>{n.inglese ? n.nome : <Nome n={n} />}</span>
      {n.originale && <span class="espl-originale" lang="en">{n.originale}</span>}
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
    <aside class="espl-anteprima" aria-label={testo('aperture.anteprima')} data-testid="espl-anteprima">
      <h2 class="espl-anteprima-titolo"><Nomi apertura={apertura} /></h2>
      <Scacchiera
        fen={mosseDi(apertura.uci).at(-1)?.fen ?? FEN_INIZIALE}
        bloccata
        tastiera={false}
        latoMassimo={360}
        etichetta={testo('esplora.posizioneDi', { nome: testoNome(nomeDiA(apertura)) })}
      />
      <Pulsante variante="primario" href={`#/esplora/${apertura.id}`} onClick={(e) => { if (clicSemplice(e)) onApri(); }} data-testid="espl-apri">{testo('esplora.apri')}</Pulsante>
    </aside>
  );
}

// ---- Scheda apertura ------------------------------------------------------------------------------

type Piano = { stato: 'carico' } | { stato: 'pronto'; piano: PlanRecord | null } | { stato: 'errore'; errore: Error };

/** Il repertorio scelto che contiene davvero questa apertura, se c'è. */
function useRepertorioDi(apertura: Opening) {
  const [letto, setLetto] = useState<{ scelto: Scelto; scelti: Scelto[] } | null>(null);
  const [giro, setGiro] = useState(0);
  useEffect(() => {
    let vivo = true;
    // Senza archivio o file le linee non compaiono: la schermata Aperture dice il perché.
    (async () => {
      const scelti = await leggiScelti(await apriStorage(), dati());
      const albero = alberoPerApertura(scelti.flatMap((s) => (s.albero ? [s.albero] : [])), apertura);
      const scelto = scelti.find((s) => s.albero === albero);
      if (vivo) setLetto(albero && scelto ? { scelto, scelti } : null);
    })().catch(() => undefined);
    return () => { vivo = false; };
  }, [giro]);
  return { repertorio: letto, rileggi: () => setGiro((g) => g + 1) };
}

function Scheda({ apertura, aperture, famiglie }: { apertura: Opening; aperture: readonly Opening[]; famiglie: ReadonlyMap<string, string> }) {
  const mosse = mosseDi(apertura.uci);
  const [corrente, setCorrente] = useState(mosse.length - 1);
  const [piano, setPiano] = useState<Piano>({ stato: 'carico' });
  const [tentativo, setTentativo] = useState(0);
  const [aperto, setAperto] = useState(false);
  const [evidenza, setEvidenza] = useState<Evidenza | null>(null);
  const imp = impostazioni.value;
  const anteprima = useAnteprimaLinea(mosse[corrente]?.fen ?? FEN_INIZIALE);
  const scacchiera = useRef<HTMLDivElement>(null);
  const { repertorio, rileggi } = useRepertorioDi(apertura);
  const nome = nomeMostrato(apertura, famiglie);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    // Si segna nella cronologia che sotto questa pagina c'è l'elenco (vedi `tornaAllElenco`).
    if (passaggio.daElenco === apertura.id) window.history.replaceState({ daElenco: true }, '');
    passaggio.daElenco = null;
  }, []);
  useTitolo(testoNome(nome));

  useEffect(() => {
    let vivo = true;
    setPiano({ stato: 'carico' });
    dati().pianoDellaPosizione(apertura.key).then(
      (p) => { if (vivo) setPiano({ stato: 'pronto', piano: p }); },
      (errore: Error) => { if (vivo) setPiano({ stato: 'errore', errore }); },
    );
    return () => { vivo = false; };
  }, [tentativo]);

  const inVista = () => scacchiera.current?.scrollIntoView?.({ block: 'nearest' });
  const record = piano.stato === 'pronto' ? piano.piano : null;

  return (
    <div class="espl-scheda">
      <Testata
        class="espl-scheda-testa"
        indietro={{ href: '#/esplora', nome: testo('scheda.tornaElenco'), onClick: (e) => tornaSu(e, 'daElenco', '#/esplora') }}
        titolo={<Nome n={nome} />}
        sotto={(
          <p class="espl-sottotitolo">
            <span class="espl-eco" title={testo('scheda.eco')}>{apertura.eco}</span>
            {nome.originale && <span class="barra-originale" lang="en">{nome.originale}</span>}
          </p>
        )}
      />

      <div class="espl-scheda-scacchiera" ref={scacchiera}>
        <Scacchiera
          {...anteprima.proprieta}
          cerchi={evidenza?.cerchi}
          frecce={evidenza?.frecce}
          bloccata
          tastiera={false}
          latoMassimo={480}
          etichetta={testo('scheda.posizione', { nome: testoNome(nome) })}
        />
      </div>

      <div class="espl-scheda-azioni">
        {anteprima.attiva && (
          <div class="anteprima-barra">
            <span class="anteprima-segno" role="status">{testo('aperture.anteprima')}</span>
            <Pulsante onClick={() => { anteprima.ripristina(); document.querySelector<HTMLElement>('[data-testid="espl-esplora"]')?.focus({ preventScroll: true }); }} data-testid="espl-ripristina">{testo('scheda.ripristina')}</Pulsante>
          </div>
        )}
        {/* Un solo pulsante pieno: con le linee è «Impara questa linea». */}
        <Pulsante variante={repertorio ? 'secondario' : 'primario'} href={`#/esplora/${apertura.id}/posizione`} onClick={(e) => { if (clicSemplice(e)) passaggio.daScheda = apertura.id; }} data-testid="espl-esplora">{testo('scheda.esplora')}</Pulsante>
        <AggiungiRepertorio candidate={[apertura]} onCambia={rileggi} />
      </div>

      <div class="espl-scheda-corpo">
        <section aria-label={testo('posizione.mosse')}>
          <ElencoMosse
            mosse={mosse.map((m) => m.san)}
            notazione={imp.notazione}
            corrente={anteprima.attiva ? -1 : corrente}
            onScegli={(i) => { anteprima.ripristina(); setEvidenza(null); setCorrente(i); }}
          />
        </section>
        {repertorio && <Linee scelto={repertorio.scelto} scelti={repertorio.scelti} aperture={aperture} inizio={apertura.uci} />}
        <div class="espl-piano" data-testid="espl-piano">
          <Pulsante aria-expanded={aperto} onClick={() => setAperto(!aperto)} data-testid="espl-apri-piano">{testo('aperture.piani')}</Pulsante>
          {piano.stato === 'errore' && <StatoErrore frase={fraseErrore(piano.errore)} tornaA={null} onRiprova={() => setTentativo(tentativo + 1)} />}
          {aperto && piano.stato !== 'errore' && (
            <section aria-label={testo('aperture.piani')}>
              {piano.stato === 'carico' && <StatoCaricamento />}
              {piano.stato === 'pronto' && !record && <StatoNonDisponibile testo={testo('aperture.pianiAssenti')} />}
              {record && (
                <>
                  <Spiega
                    spiegazione={record.explanation}
                    colore={null}
                    tasti
                    onLinea={(l) => { setEvidenza(null); inVista(); anteprima.mostra(l); }}
                  />
                  <FattiPiano
                    piano={record}
                    notazione={imp.notazione}
                    evidenza={evidenza}
                    onEvidenzia={(e) => {
                      // Le case si riferiscono alla posizione dell'apertura: si torna a quella.
                      anteprima.ripristina();
                      setCorrente(mosse.length - 1);
                      setEvidenza(e);
                      if (e) inVista();
                    }}
                  />
                </>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Apertura sconosciuta ---------------------------------------------------------------------------

function NonTrovata() {
  useTitolo(testo('esplora.titolo'));
  return (
    <>
      <h1 id="titolo-pagina" tabIndex={-1}>{testo('esplora.titolo')}</h1>
      <StatoVuoto
        illustrazione="lente"
        frase={testo('esplora.nonTrovata')}
        azione={<Pulsante variante="primario" href="#/esplora">{testo('esplora.tornaElenco')}</Pulsante>}
      />
    </>
  );
}
