// Galleria dei componenti: SOLO sviluppo e test e2e (vedi main.tsx, `?dev=componenti`). Non è nella build di produzione.
// Usa solo testi di prova marcati «Esempio»: nessun contenuto scacchistico vero.
import { useState } from 'preact/hooks';
import { Scacchiera } from '../../ui/Scacchiera';
import { BarraValutazione } from '../../ui/BarraValutazione';
import { Navigazione } from '../Navigazione';
import { Casella, CampoRicerca, Comprimibile, Interruttore } from '../../ui/Controlli';
import { AreaToast, Dialogo, FoglioInferiore } from '../../ui/Sovrapposti';
import { mostraToast } from '../../ui/toast';
import { Chip, Pulsante, PulsanteIcona, Scheda, SchedaLink, Segmentato, StatoCaricamento, StatoErrore, StatoNonDisponibile, Stepper } from '../../ui/Componenti';
import { Icona } from '../../ui/Icona';
import { ICONE, type NomeIcona } from '../../ui/icone';
import { MossaSan } from '../../ui/MossaSan';
import { ElencoMosse } from '../../ui/ElencoMosse';
import { etichettaMosse, type Notazione } from '../../ui/notazione';
import { PannelloSpiegazioni } from '../../ui/PannelloSpiegazioni';
import { Approfondimento } from '../../ui/Approfondimento';
import { StatoVuoto } from '../../ui/StatoVuoto';
import { useAnteprimaLinea } from '../../ui/anteprima';
import { impostaTema, temaCorrente, type Tema } from '../tema';
import './galleria.css';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const CHIAVE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';

// Testi di prova: servono solo a provare la forma del pannello (testo, chip, base e approfondita).
const ESEMPIO = {
  pos: CHIAVE,
  base: 'Esempio di testo di prova, senza contenuto di studio. Linea di prova: [[l:P:e2e4 e7e5]] Fine dell\'esempio.',
  deep: 'Esempio di testo più lungo, solo per provare lo scorrimento e la forma.\n\nSecondo paragrafo di prova con due linee: [[l:P:g1f3 b8c6]] e [[l:P:e2e4 e7e5 g1f3 b8c6]] Fine dell\'esempio.',
};

const LARGHEZZE = [
  { valore: '360', etichetta: '360' },
  { valore: '412', etichetta: '412' },
  { valore: '768', etichetta: 'Tablet' },
  { valore: '1100', etichetta: 'PC' },
] as const;
const TEMI = [
  { valore: 'chiaro', etichetta: 'Chiaro' },
  { valore: 'scuro', etichetta: 'Scuro' },
] as const;
const NOTAZIONI = [
  { valore: 'simboli', etichetta: 'Simboli' },
  { valore: 'lettere', etichetta: 'Lettere' },
] as const;
const MOSSE_PROVA = ['Nf3', 'exd5', 'Qxe7+', 'Bb5', 'O-O', 'Rad1', 'e8=Q#', 'Kg2'];
// Mosse di forma dalla posizione iniziale, solo per provare l'elenco.
const LINEA_PROVA = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3'];
const OPZIONI_PROVA = [
  { valore: 'a', etichetta: 'Prima' },
  { valore: 'b', etichetta: 'Seconda' },
  { valore: 'c', etichetta: 'Terza' },
] as const;

function Sezione({ id, titolo, children }: { id: string; titolo: string; children: preact.ComponentChildren }) {
  return (
    <section class="gal-sezione" id={id} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`} class="gal-titolo">{titolo}</h2>
      {children}
    </section>
  );
}

/** «Approfondita» (DESIGN 4.8) con dati di prova: le linee partono dalla posizione iniziale e non hanno valutazione. */
function ApprofondimentoDiProva({ notazione }: { notazione: Notazione }) {
  const linea = (...m: [string, string][]) => ({ fen: INIZIALE, mosse: m.map(([uci, san]) => ({ uci, san })), valutazione: null });
  return (
    <div class="gal-approf" data-testid="approfondimento-prova">
      <p class="gal-nota">Contenuto di prova: serve solo a mostrare la forma. Non è un consiglio di gioco.</p>
      <Approfondimento
        alternative={[linea(['a2a3', 'a3']), linea(['h2h3', 'h3'])]}
        linee={[linea(['e2e4', 'e4'], ['e7e5', 'e5'])]}
        notazione={notazione}
      />
    </div>
  );
}

function ProvaScacchiera() {
  const a = useAnteprimaLinea(INIZIALE);
  return (
    <div class="gal-scacchiera">
      <div class="gal-scacchiera-lato">
        <Scacchiera {...a.proprieta} latoMassimo={320} bloccata />
      </div>
      <PannelloSpiegazioni
        titolo="Esempio: pannello con la scacchiera"
        spiegazione={ESEMPIO}
        forma="colonna"
        onLinea={a.mostra}
        lineaAttiva={a.attiva}
        onRipristina={a.ripristina}
      />
    </div>
  );
}

export function PaginaComponenti() {
  const [tema, setTema] = useState<Tema>(temaCorrente.value === 'scuro' ? 'scuro' : 'chiaro');
  const [larghezza, setLarghezza] = useState<(typeof LARGHEZZE)[number]['valore']>('412');
  const [notazione, setNotazione] = useState<Notazione>('simboli');
  const [scelta, setScelta] = useState<'a' | 'b' | 'c'>('a');
  const [stepper, setStepper] = useState(5);
  const [premuto, setPremuto] = useState(false);
  const [filtro, setFiltro] = useState(false);
  const [sel, setSel] = useState(1);
  const [valEval, setValEval] = useState(30);
  const [girata, setGirata] = useState(false);
  const [mossa, setMossa] = useState(LINEA_PROVA.length - 1);
  const [acceso, setAcceso] = useState(true);
  const [acceso2, setAcceso2] = useState(false);
  const [casella1, setCasella1] = useState(true);
  const [casella2, setCasella2] = useState(false);
  const [ricerca, setRicerca] = useState('');
  const [dialogo, setDialogo] = useState<'conferma' | 'pericolo' | null>(null);
  const [esitoDialogo, setEsitoDialogo] = useState('Nessuna scelta ancora.');
  const [foglio, setFoglio] = useState(false);

  const cambiaTema = (t: 'chiaro' | 'scuro') => {
    setTema(t);
    impostaTema(t);
  };

  return (
    <div class="gal">
      <header class="gal-testata">
        <h1 id="titolo-pagina" tabIndex={-1}>Galleria dei componenti</h1>
        <p>Solo sviluppo. Tutti i testi sono di prova.</p>
        <div class="gal-controlli">
          <Segmentato opzioni={TEMI} valore={tema === 'scuro' ? 'scuro' : 'chiaro'} onCambia={cambiaTema} etichetta="Tema" />
          <Segmentato opzioni={LARGHEZZE} valore={larghezza} onCambia={setLarghezza} etichetta="Larghezza dell'area" />
          <Segmentato opzioni={NOTAZIONI} valore={notazione} onCambia={setNotazione} etichetta="Notazione delle mosse" />
        </div>
        <nav aria-label="Indice della galleria" class="gal-indice">
          <a href="#gal-pulsanti">Pulsanti</a>
          <a href="#gal-schede">Schede</a>
          <a href="#gal-chip">Chip e controlli</a>
          <a href="#gal-mosse">Elenco mosse</a>
          <a href="#gal-controlli">Interruttori e campi</a>
          <a href="#gal-sovrapposti">Dialogo, foglio, avviso</a>
          <a href="#gal-navigazione">Navigazione</a>
          <a href="#gal-stati">Stati</a>
          <a href="#gal-valutazione">Valutazione</a>
          <a href="#gal-pannello">Pannello</a>
          <a href="#gal-icone">Icone</a>
        </nav>
      </header>

      <main class="gal-area" data-testid="area" style={{ maxWidth: `${larghezza}px` }}>
        <Sezione id="gal-pulsanti" titolo="Pulsanti">
          <Pulsante variante="primario">Primario</Pulsante>
          <Pulsante variante="primario" icona="spunta">Con icona</Pulsante>
          <Pulsante variante="secondario">Secondario</Pulsante>
          <Pulsante variante="testuale">Testuale</Pulsante>
          <Pulsante variante="pericolo">Pericolo</Pulsante>
          <Pulsante variante="primario" disabilitato idMotivo="gal-motivo">Disabilitato</Pulsante>
          <p id="gal-motivo" class="gal-nota">Motivo: esempio di pulsante non ancora disponibile.</p>
          <Pulsante variante="primario" inCorso>Salvo...</Pulsante>
          <div class="gal-riga">
            <PulsanteIcona icona="impostazioni" etichetta="Impostazioni (esempio)" />
            <PulsanteIcona icona="piu" etichetta="Interruttore (esempio)" premuto={premuto} onClick={() => setPremuto(!premuto)} />
            <PulsanteIcona icona="chiudi" etichetta="Disabilitato (esempio)" disabilitato />
          </div>
        </Sezione>

        <Sezione id="gal-schede" titolo="Schede">
          <Scheda titolo="Scheda semplice" azione={<Pulsante variante="secondario">Azione</Pulsante>}>
            <p>Esempio di contenuto di una scheda.</p>
          </Scheda>
          <SchedaLink titolo="Scheda toccabile" descrizione="Esempio di descrizione" icona="info" href="#gal-schede" />
          <SchedaLink titolo="Opzione uno" descrizione="Esempio di scelta" selezionata={sel === 1} onClick={() => setSel(1)} />
          <SchedaLink titolo="Opzione due" descrizione="Esempio di scelta" selezionata={sel === 2} onClick={() => setSel(2)} />
        </Sezione>

        <Sezione id="gal-chip" titolo="Chip, segmentato e stepper">
          <div class="gal-riga">
            <Chip>Esempio</Chip>
            <Chip selezionato={filtro} onClick={() => setFiltro(!filtro)}>Filtro</Chip>
            <Chip selezionato>Selezionato</Chip>
          </div>
          <Segmentato opzioni={OPZIONI_PROVA} valore={scelta} onCambia={setScelta} etichetta="Scelta di prova" />
          <Stepper valore={stepper} min={1} max={9} onCambia={setStepper} etichetta="Valore di prova" formato={(v) => `${v} di 9`} />
          <h3 class="gal-sotto">Mosse nella notazione scelta</h3>
          <div class="gal-riga" data-testid="mosse-prova">
            {MOSSE_PROVA.map((m) => (
              <Chip key={m} etichetta={etichettaMosse([m], notazione)}>
                <MossaSan san={m} notazione={notazione} />
              </Chip>
            ))}
          </div>
        </Sezione>

        <Sezione id="gal-mosse" titolo="Elenco mosse">
          <div class="gal-pieno" data-testid="elenco-tabella">
            <h3 class="gal-sotto">Tabella (PC e tablet)</h3>
            <ElencoMosse mosse={LINEA_PROVA} notazione={notazione} corrente={mossa} onScegli={setMossa} forma="tabella" />
          </div>
          <div class="gal-pieno" data-testid="elenco-fila">
            <h3 class="gal-sotto">Fila di chip (telefono)</h3>
            <ElencoMosse mosse={LINEA_PROVA} notazione={notazione} corrente={mossa} onScegli={setMossa} forma="fila" />
          </div>
        </Sezione>

        <Sezione id="gal-controlli" titolo="Interruttore, casella, ricerca e sezione comprimibile">
          <div class="gal-pieno">
            <Interruttore acceso={acceso} onCambia={setAcceso} etichetta="Esempio: suoni" descrizione="Esempio di descrizione" />
            <Interruttore acceso={acceso2} onCambia={setAcceso2} etichetta="Esempio: promemoria" />
            <Interruttore acceso={false} onCambia={() => undefined} etichetta="Esempio: non disponibile" disabilitato />
          </div>
          <Casella selezionata={casella1} onCambia={setCasella1}>Esempio: casella scelta</Casella>
          <Casella selezionata={casella2} onCambia={setCasella2}>Esempio: casella con un testo più lungo, per vedere come va a capo su due righe</Casella>
          <Casella selezionata={false} onCambia={() => undefined} disabilitata>Esempio: casella disabilitata</Casella>
          <div class="gal-pieno">
            <CampoRicerca valore={ricerca} onCambia={setRicerca} etichetta="Cerca un esempio" segnaposto="Cerca (esempio)" />
            <p class="gal-nota" data-testid="valore-ricerca">{ricerca === '' ? 'Nessun testo cercato.' : `Hai scritto: ${ricerca}`}</p>
          </div>
          <div class="gal-pieno">
            <Comprimibile titolo="Esempio: avanzate">
              <p>Esempio di contenuto che si apre e si chiude.</p>
              <Pulsante variante="secondario">Azione di prova</Pulsante>
            </Comprimibile>
            <Comprimibile titolo="Esempio: già aperta" apertaIniziale>
              <p>Questa sezione parte aperta.</p>
            </Comprimibile>
          </div>
        </Sezione>

        <Sezione id="gal-sovrapposti" titolo="Dialogo, foglio inferiore e avviso">
          <div class="gal-riga">
            <Pulsante variante="secondario" onClick={() => setDialogo('conferma')}>Apri dialogo di conferma</Pulsante>
            <Pulsante variante="secondario" onClick={() => setDialogo('pericolo')}>Apri dialogo con azione pericolosa</Pulsante>
            <Pulsante variante="secondario" onClick={() => setFoglio(true)}>Apri foglio inferiore</Pulsante>
            <Pulsante variante="secondario" onClick={() => mostraToast('Esempio di avviso breve.')}>Mostra un avviso</Pulsante>
          </div>
          <p class="gal-nota" data-testid="esito-dialogo">{esitoDialogo}</p>
        </Sezione>

        <Sezione id="gal-navigazione" titolo="Barra di navigazione">
          <p class="gal-nota">Telefono (barra inferiore) e tablet/PC (barra laterale), con la voce «Aperture» attiva.</p>
          <div class="gal-nav gal-nav-sotto"><Navigazione rotta="esplora" /></div>
          <div class="gal-nav gal-nav-lato"><Navigazione rotta="esplora" /></div>
        </Sezione>

        <Sezione id="gal-stati" titolo="Stati vuoto, caricamento ed errore">
          <StatoVuoto illustrazione="scacchiera" frase="Esempio di stato vuoto." azione={<Pulsante variante="primario">Azione</Pulsante>} />
          <StatoCaricamento />
          <StatoErrore onRiprova={() => undefined} />
          <StatoNonDisponibile />
        </Sezione>

        <Sezione id="gal-valutazione" titolo="Barra di valutazione">
          <div class="gal-riga">
            <Stepper valore={valEval} min={-1000} max={1000} passo={50} onCambia={setValEval} etichetta="Centipedoni di prova" formato={(v) => `${v} cp`} />
            <Chip selezionato={girata} onClick={() => setGirata(!girata)}>Girata</Chip>
          </div>
          <BarraValutazione valutazione={{ cp: valEval }} direzione="orizzontale" girata={girata} />
          <BarraValutazione valutazione={{ matto: 3 }} direzione="orizzontale" girata={girata} />
          <BarraValutazione valutazione={null} direzione="orizzontale" girata={girata} />
          <div class="gal-riga gal-verticali">
            <BarraValutazione valutazione={{ cp: valEval }} direzione="verticale" girata={girata} />
            <BarraValutazione valutazione={{ cp: -valEval }} direzione="verticale" girata={girata} />
            <BarraValutazione valutazione={{ matto: -2 }} direzione="verticale" girata={girata} />
            <BarraValutazione valutazione={undefined} direzione="verticale" girata={girata} />
          </div>
        </Sezione>

        <Sezione id="gal-pannello" titolo="Pannello delle spiegazioni">
          <div class="gal-pannelli" data-notazione={notazione}>
            <PannelloSpiegazioni titolo="Esempio: con testo" spiegazione={ESEMPIO} notazione={notazione} forma="colonna" />
 <PannelloSpiegazioni titolo="Esempio: modo Approfondita" spiegazione={ESEMPIO} notazione={notazione} forma="colonna" modoIniziale="approfondita" approfondimento={<ApprofondimentoDiProva notazione={notazione} />} />
            <PannelloSpiegazioni titolo="Esempio: scheda" spiegazione={ESEMPIO} notazione={notazione} forma="scheda" />
            <PannelloSpiegazioni titolo="Esempio: forma automatica" spiegazione={ESEMPIO} notazione={notazione} scorciatoie />
            <PannelloSpiegazioni titolo="Esempio: analisi mancante" forma="colonna" />
            <PannelloSpiegazioni titolo="Esempio: valutazione senza testo" conValutazione forma="colonna" />
          </div>
          <h3 class="gal-sotto">Con la scacchiera</h3>
          <ProvaScacchiera />
        </Sezione>

        <Sezione id="gal-icone" titolo="Icone">
          <ul class="gal-icone">
            {(Object.keys(ICONE) as NomeIcona[]).map((n) => (
              <li key={n}><Icona nome={n} /><span>{n}</span></li>
            ))}
          </ul>
        </Sezione>
      </main>

      <Dialogo
        aperto={dialogo !== null}
        titolo={dialogo === 'pericolo' ? 'Esempio: cancellare i dati?' : 'Esempio: confermi?'}
        frase="Esempio di una sola frase che spiega cosa succede."
        etichettaConferma={dialogo === 'pericolo' ? 'Cancella' : 'Conferma'}
        pericolo={dialogo === 'pericolo'}
        onConferma={() => { setDialogo(null); setEsitoDialogo('Hai confermato.'); mostraToast('Esempio: fatto.'); }}
        onAnnulla={() => { setDialogo(null); setEsitoDialogo('Hai annullato.'); }}
      />
      <FoglioInferiore aperto={foglio} titolo="Esempio: foglio inferiore" onChiudi={() => setFoglio(false)}>
        <p>Esempio di contenuto del foglio. Si chiude con Esc, con «Chiudi», toccando fuori o trascinando la maniglia.</p>
        <Casella selezionata={casella1} onCambia={setCasella1}>Esempio: opzione uno</Casella>
        <Casella selezionata={casella2} onCambia={setCasella2}>Esempio: opzione due</Casella>
        <Pulsante variante="secondario" onClick={() => setDialogo('conferma')}>Apri dialogo sopra il foglio</Pulsante>
        <Pulsante variante="primario" onClick={() => setFoglio(false)}>Applica</Pulsante>
      </FoglioInferiore>
      <AreaToast />
    </div>
  );
}
