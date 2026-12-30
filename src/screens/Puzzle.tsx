// Schermata Puzzle (DESIGN 3.9, P6; V1-052). Nessun testo scacchistico qui: la spiegazione della soluzione viene da
// `puzzles/spiegazione` (fatti verificati sulla soluzione dell'archivio); se manca si mostra «Analisi non disponibile».
import { testo } from '../testi';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { schermoIntero } from '../app/schermo-intero';
import type { LineaScacchiera } from '../board';
import type { Explanation, PuzzleAttempt } from '../core/model';
import {
  DIFFICOLTA, DIFFICOLTA_PREDEFINITA, DIMENSIONE_SERIE, famiglieDelRepertorio, fileDaLeggere, giocaPuzzle, iniziaPuzzle, leggiAncoraVariata, leggiFinoAUnaSerie, lessicoGiudizi,
  lettorePuzzle, ordinaPuzzle, prossimaSerie, quantiPuzzle, registraTentativo, riepilogoTentativi, soluzioneDaMostrare, spiegaPuzzle, statoTentativi, tentatoSenzaFinire,
  fasciaPuzzle, punteggioAttuale,
} from '../puzzles';
import type { Difficolta, IndicePuzzle, Puzzle as DatiPuzzle, StatoPuzzle } from '../puzzles';
import { Pulsante, SchedaScelta, Segmentato, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { CampoRicerca } from '../ui/Controlli';
import { useDoppioTocco } from '../ui/doppio-tocco';
import { apriStrato } from '../ui/indietro';
import { inOrizzontale, latoEntro } from '../ui/orizzontale';
import { PannelloSpiegazioni } from '../ui/PannelloSpiegazioni';
import { Scacchiera } from '../ui/Scacchiera';
import { StatoVuoto } from '../ui/StatoVuoto';
import { mostraToast } from '../ui/toast';
import { dati } from '../data';
import './puzzle.css';

/** `null` = qualsiasi apertura; `mie` = tutte le famiglie del mio repertorio; altrimenti l'identificativo di una famiglia. */
type Apertura = string | null;
const TUTTE_MIE = 'mie';
/** Quante aperture si elencano: poche se non si cerca (la scelta resta corta), di più con una ricerca. */
const MASSIMO_SENZA_RICERCA = 4;
const MASSIMO_CON_RICERCA = 8;

interface Esito {
  id: string;
  risolto: boolean;
  alPrimo: boolean;
}
interface Sessione {
  /** Puzzle con i filtri scelti, dei file letti finora (senza ordine). */
  grezzi: DatiPuzzle[];
  /** File non ancora letti (si leggono solo se per «Ancora 5» servono altri puzzle). */
  rimasti: string[];
  serie: DatiPuzzle[];
  visti: Set<string>;
  esiti: Esito[];
  /** Numero della serie (cambia a ogni «Ancora 5»: ricrea la schermata del puzzle). */
  giro: number;
}
type Fase = 'scelta' | 'carico' | 'gioco' | 'fine' | 'vuoto' | 'errore';

const nomeLato = (l: 'w' | 'b'): string => (l === 'w' ? 'Bianco' : 'Nero');
const minuscolo = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function Puzzle() {
  const [indice, setIndice] = useState<IndicePuzzle | null>(null);
  const [erroreIndice, setErroreIndice] = useState(false);
  const [tentativi, setTentativi] = useState<PuzzleAttempt[]>([]);
  const [mie, setMie] = useState<string[]>([]);
  const [apertura, setApertura] = useState<Apertura>(null);
  const [difficolta, setDifficolta] = useState<Difficolta>(DIFFICOLTA_PREDEFINITA);
  const [ricerca, setRicerca] = useState('');
  const [fase, setFase] = useState<Fase>('scelta');
  const [sessione, setSessione] = useState<Sessione | null>(null);
  const [passo, setPasso] = useState(0);
  const [esauriti, setEsauriti] = useState(false);
  const [tentaDi, setTentaDi] = useState(0);
  // Difficoltà rispetto al punteggio personale dei puzzle (1000 all'inizio).
  const [partenza, setPartenza] = useState<number>();
  const livello = fasciaPuzzle(punteggioAttuale(tentativi, partenza).r);
  // Cresce tornando ai filtri: i puzzle che si stavano preparando non devono più comparire.
  const richiesta = useRef(0);

  // Fuori dalla scelta, «Indietro» torna ai filtri e non alla sezione precedente.
  const fuoriDallaScelta = fase !== 'scelta';
  useLayoutEffect(
    () => (fuoriDallaScelta ? apriStrato(() => { richiesta.current++; setFase('scelta'); }) : undefined),
    [fuoriDallaScelta],
  );

  useEffect(() => {
    let vivo = true;
    lettorePuzzle().indice().then((i) => { if (vivo) setIndice(i); }, () => { if (vivo) setErroreIndice(true); });
    (async () => {
      try {
        const st = await apriStorage();
        const t = await st.puzzleAttempts.list();
        const profilo = await st.profile.get();
        if (vivo) { setTentativi(t); setPartenza(profilo?.puzzleStart); }
        // «Le mie aperture»: solo se esiste almeno un repertorio. Le aperture si caricano solo in quel caso.
        const rep = await st.repertoires.list();
        if (rep.length === 0 || !vivo) return;
        const ap = await lettorePuzzle().aperture();
        if (vivo) setMie(famiglieDelRepertorio(rep, ap.openings));
      } catch {
        /* senza archivio i puzzle si fanno lo stesso, ma i tentativi non si salvano */
      }
    })();
    return () => { vivo = false; };
  }, [tentaDi]);

  useEffect(() => {
    schermoIntero.value = fase === 'gioco' ? () => { setFase('scelta'); } : null;
    return () => { schermoIntero.value = null; };
  }, [fase]);

  const stato = useMemo(() => statoTentativi(tentativi), [tentativi]);

  const inizia = async (): Promise<void> => {
    if (!indice) return;
    setFase('carico');
    const mia = ++richiesta.current;
    try {
      const file = fileDaLeggere(
        indice,
        { apertura: apertura === TUTTE_MIE ? null : apertura, mie: apertura === TUTTE_MIE ? mie : undefined },
        livello,
        difficolta,
      );
      const { grezzi, rimasti } = await leggiFinoAUnaSerie(lettorePuzzle(), file, livello, difficolta, stato);
      if (mia !== richiesta.current) return;
      const serie = prossimaSerie(ordinaPuzzle(grezzi, livello, stato), new Set());
      if (serie.length === 0) {
        setFase('vuoto');
        return;
      }
      setSessione({ grezzi, rimasti, serie, visti: new Set(serie.map((p) => p.id)), esiti: [], giro: 1 });
      setPasso(0);
      setEsauriti(false);
      setFase('gioco');
    } catch {
      if (mia === richiesta.current) setFase('errore');
    }
  };

  const fineSerie = (esiti: Esito[], s: Sessione): void => {
    const restano = s.rimasti.length > 0 || prossimaSerie(ordinaPuzzle(s.grezzi, livello, stato), s.visti).length > 0;
    setEsauriti(!restano);
    setSessione({ ...s, esiti });
    setFase('fine');
  };

  const ancora5 = async (): Promise<void> => {
    if (!sessione) return;
    setFase('carico');
    const mia = ++richiesta.current;
    try {
      // Si leggono altri file solo se i puzzle già letti non bastano per un'altra serie.
      // Varietà: a ogni «Ancora 5» si passa al file successivo (di solito un altro tema).
      const { grezzi, rimasti, serie } = await leggiAncoraVariata(lettorePuzzle(), sessione.rimasti, livello, difficolta, stato, sessione.visti, sessione.grezzi);
      if (mia !== richiesta.current) return;
      if (serie.length === 0) {
        setSessione({ ...sessione, grezzi, rimasti });
        setEsauriti(true);
        setFase('fine');
        return;
      }
      setSessione({ ...sessione, grezzi, rimasti, serie, visti: new Set([...sessione.visti, ...serie.map((p) => p.id)]), esiti: [], giro: sessione.giro + 1 });
      setPasso(0);
      setFase('gioco');
    } catch {
      if (mia === richiesta.current) setFase('errore');
    }
  };

  const registra = (p: DatiPuzzle, risolto: boolean, alPrimo: boolean, ms: number): Promise<void> =>
    (async () => {
      try {
        const st = await apriStorage();
        const t = await registraTentativo(st, { puzzleId: p.id, solved: risolto, firstTry: alPrimo, ms });
        setTentativi((prima) => [...prima, t]);
      } catch {
        mostraToast('Non riesco a salvare questo risultato.');
      }
    })();

  const prossimo = (esito: Esito): void => {
    if (!sessione) return;
    const esiti = [...sessione.esiti, esito];
    if (passo + 1 >= sessione.serie.length) fineSerie(esiti, sessione);
    else {
      setSessione({ ...sessione, esiti });
      setPasso(passo + 1);
    }
  };

  if (!impostazioniPronte.value) return <><h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.puzzle')}</h1><StatoCaricamento /></>;
  if (erroreIndice) return <><h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.puzzle')}</h1><StatoErrore onRiprova={() => { setErroreIndice(false); setTentaDi(tentaDi + 1); }} /></>;
  if (!indice) return <><h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.puzzle')}</h1><StatoCaricamento /></>;

  if (fase === 'carico') return <><h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.puzzle')}</h1><StatoCaricamento etichetta="Preparo i puzzle" /></>;
  if (fase === 'errore') {
    return <><h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.puzzle')}</h1><StatoErrore frase="Non riesco a preparare i puzzle. Riprova." onRiprova={() => { void inizia(); }} /></>;
  }
  if (fase === 'vuoto') {
    return (
      <>
        <h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.puzzle')}</h1>
        <StatoVuoto
          illustrazione="scacchiera"
          frase="Nessun puzzle con questi filtri. Prova una difficoltà diversa."
          azione={<Pulsante variante="primario" onClick={() => setFase('scelta')}>Cambia i filtri</Pulsante>}
        />
      </>
    );
  }
  if (fase === 'gioco' && sessione) {
    const p = sessione.serie[passo]!;
    return (
      <GiocoPuzzle
        key={`${sessione.giro}-${p.id}`}
        puzzle={p}
        numero={passo + 1}
        totale={sessione.serie.length}
        onRegistra={registra}
        onProssimo={prossimo}
      />
    );
  }
  if (fase === 'fine' && sessione) {
    const risolti = sessione.esiti.filter((e) => e.risolto).length;
    const alPrimo = sessione.esiti.filter((e) => e.alPrimo).length;
    return (
      <>
        <h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.puzzle')}</h1>
        <section class="puz-fine" aria-labelledby="puz-fine-t">
          <h2 id="puz-fine-t" class="puz-fine-titolo">Serie finita</h2>
          <p class="puz-fine-numero" data-testid="puz-riepilogo">Hai risolto {risolti} puzzle su {sessione.esiti.length}.</p>
          <p class="puz-nota">{alPrimo === 0 ? 'Nessuno al primo tentativo.' : alPrimo === 1 ? 'Uno al primo tentativo.' : `${alPrimo} al primo tentativo.`}</p>
          {esauriti && <p class="puz-nota">Hai visto tutti i puzzle con questi filtri. Prova una difficoltà o un'apertura diversa.</p>}
          <div class="puz-azioni">
            {!esauriti && <Pulsante variante="primario" onClick={() => { void ancora5(); }} data-testid="puz-ancora">Ancora {DIMENSIONE_SERIE}</Pulsante>}
            <Pulsante variante={esauriti ? 'primario' : 'secondario'} onClick={() => setFase('scelta')}>{esauriti ? 'Cambia i filtri' : 'Fatto'}</Pulsante>
          </div>
        </section>
      </>
    );
  }

  return (
    <Selezione
      indice={indice}
      livello={livello}
      tentativi={tentativi}
      mie={mie}
      apertura={apertura}
      onApertura={setApertura}
      difficolta={difficolta}
      onDifficolta={setDifficolta}
      ricerca={ricerca}
      onRicerca={setRicerca}
      onInizia={() => { void inizia(); }}
    />
  );
}

// ---- Scelta dei filtri ----------------------------------------------------------------------------

interface PropsSelezione {
  indice: IndicePuzzle;
  livello: ReturnType<typeof fasciaPuzzle>;
  tentativi: PuzzleAttempt[];
  mie: string[];
  apertura: Apertura;
  onApertura: (a: Apertura) => void;
  difficolta: Difficolta;
  onDifficolta: (d: Difficolta) => void;
  ricerca: string;
  onRicerca: (s: string) => void;
  onInizia: () => void;
}

function Selezione({ indice, livello, tentativi, mie, apertura, onApertura, difficolta, onDifficolta, ricerca, onRicerca, onInizia }: PropsSelezione) {
  const riepilogo = riepilogoTentativi(tentativi);
  const famiglie = indice.families;
  // Nomi italiani del glossario (in `openings`): finché non arrivano, o se mancano, resta quello inglese.
  const [italiani, setItaliani] = useState<ReadonlyMap<string, string>>(new Map());
  useEffect(() => {
    let vivo = true;
    dati().aperture().then((a) => { if (vivo) setItaliani(new Map(a.flatMap((x) => (x.nameIt ? [[x.name, x.nameIt] as const] : [])))); }, () => undefined);
    return () => { vivo = false; };
  }, []);
  const nomi = (family: string) => {
    const it = italiani.get(family);
    return it && it !== family ? { titolo: it, originale: family } : { titolo: family, originale: undefined };
  };
  const conto = (id: string): number => quantiPuzzle(famiglie.find((f) => f.id === id), livello, difficolta);
  const cerca = minuscolo(ricerca.trim());
  const filtrate = useMemo(() => {
    const l = famiglie.filter((f) => cerca === '' || minuscolo(f.family).includes(cerca) || minuscolo(italiani.get(f.family) ?? '').includes(cerca));
    return l.sort((a, b) => quantiPuzzle(b, livello, difficolta) - quantiPuzzle(a, livello, difficolta) || (a.family < b.family ? -1 : 1));
  }, [famiglie, cerca, livello, difficolta, italiani]);
  const massimo = cerca === '' ? MASSIMO_SENZA_RICERCA : MASSIMO_CON_RICERCA;
  const visibili = filtrate.slice(0, massimo);
  // L'apertura scelta resta sempre visibile, anche se la ricerca non la include.
  const scelta = apertura !== null && apertura !== TUTTE_MIE ? famiglie.find((f) => f.id === apertura) : undefined;
  const elenco = scelta && !visibili.includes(scelta) ? [scelta, ...visibili] : visibili;
  const mieVoci = mie.map((id) => famiglie.find((f) => f.id === id)).filter((f): f is NonNullable<typeof f> => f !== undefined);
  const descrizione = (n: number): string => (n === 0 ? 'Nessun puzzle' : n === 1 ? '1 puzzle' : `${n} puzzle`);

  return (
    <>
      <h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.puzzle')}</h1>
      <div class="puz-scelta">
        <p class="puz-nota" data-testid="puz-statistiche">
          {riepilogo.risolti === 0
            ? 'Non hai ancora risolto nessun puzzle.'
            : `Puzzle risolti: ${riepilogo.risolti}, di cui ${riepilogo.alPrimoTentativo} al primo tentativo.`}
        </p>

        <section class="puz-gruppo" aria-labelledby="puz-di-t">
          <h2 id="puz-di-t" class="puz-titolo-gruppo">Difficoltà</h2>
          <Segmentato opzioni={DIFFICOLTA.map((d) => ({ valore: d.valore, etichetta: d.etichetta }))} valore={difficolta} onCambia={onDifficolta} etichetta="Difficoltà" />
          <p class="puz-nota">Rispetto al tuo punteggio.</p>
        </section>

        <div class="puz-azioni">
          <Pulsante variante="primario" onClick={onInizia} data-testid="puz-inizia">Inizia</Pulsante>
        </div>

        <section class="puz-gruppo" aria-labelledby="puz-ap-t">
          <h2 id="puz-ap-t" class="puz-titolo-gruppo">Apertura</h2>
          <CampoRicerca valore={ricerca} onCambia={onRicerca} etichetta="Cerca un'apertura" />
          <div class="puz-elenco" role="radiogroup" aria-label="Apertura">
            {cerca === '' && (
              <SchedaScelta titolo="Qualsiasi apertura" descrizione="Puzzle di vari temi" gruppo="puz-apertura" selezionata={apertura === null} onSeleziona={() => onApertura(null)} />
            )}
            {cerca === '' && mieVoci.length > 0 && (
              <>
                <h3 class="puz-sottotitolo">Le mie aperture</h3>
                <SchedaScelta titolo="Tutte le mie aperture" gruppo="puz-apertura" selezionata={apertura === TUTTE_MIE} onSeleziona={() => onApertura(TUTTE_MIE)} />
                {mieVoci.map((f) => (
                  <SchedaScelta key={`mia-${f.id}`} {...nomi(f.family)} descrizione={descrizione(conto(f.id))} gruppo="puz-apertura" selezionata={apertura === f.id} onSeleziona={() => onApertura(f.id)} />
                ))}
              </>
            )}
            {(cerca !== '' || mieVoci.length > 0) && elenco.length > 0 && <h3 class="puz-sottotitolo">{cerca === '' ? 'Altre aperture' : 'Risultati'}</h3>}
            {elenco.map((f) => (
              <SchedaScelta key={f.id} {...nomi(f.family)} descrizione={descrizione(conto(f.id))} gruppo="puz-apertura" selezionata={apertura === f.id} onSeleziona={() => onApertura(f.id)} />
            ))}
            {cerca !== '' && filtrate.length === 0 && <p class="puz-nota">Nessuna apertura con questo nome.</p>}
            {filtrate.length > massimo && <p class="puz-nota">Altre {filtrate.length - massimo} aperture: scrivi il nome per trovarle.</p>}
          </div>
        </section>
      </div>
    </>
  );
}

// ---- Un puzzle ------------------------------------------------------------------------------------

type FaseGioco = 'gioco' | 'risolto' | 'fallito' | 'soluzione';

interface PropsGioco {
  puzzle: DatiPuzzle;
  numero: number;
  totale: number;
  /** La promessa finisce quando il tentativo è nell'archivio (non va mai in errore). */
  onRegistra: (p: DatiPuzzle, risolto: boolean, alPrimo: boolean, ms: number) => Promise<void>;
  onProssimo: (e: Esito) => void;
  /** Negli esercizi del corso: «Esercizio», il titolo della lezione per i lettori di schermo e il pulsante dopo l'ultimo. */
  nome?: string;
  titolo?: string;
  etichettaFine?: string;
  /** Il tema della lezione o degli esercizi per tema: la spiegazione nomina quello, se il puzzle ce l'ha. Assente in «Puzzle». */
  temaLezione?: string;
}

const PAUSA_RISPOSTA_MS = 450;
const DURATA_RISPOSTA_MS = 350;

/** Telefono in orizzontale: la scacchiera non supera l'altezza visibile (meno testata, progresso, messaggio e pulsante). */
export function useLatoMassimo(): number {
  const calcola = (): number => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 640;
    // Telefono orizzontale (DESIGN, layout generale): scacchiera a sinistra, alta quanto lo spazio libero, mai sotto 240 px.
    if (inOrizzontale()) return latoEntro(window.innerHeight - RISERVATO_TELEFONO_ORIZZONTALE);
    if (!window.matchMedia('(orientation: landscape) and (max-height: 600px)').matches) return 640;
    return Math.max(160, Math.min(640, window.innerHeight - RISERVATO_ORIZZONTALE));
  };
  const [lato, setLato] = useState(calcola);
  useEffect(() => {
    const aggiorna = () => setLato(calcola());
    window.addEventListener('resize', aggiorna);
    return () => window.removeEventListener('resize', aggiorna);
  }, []);
  return lato;
}
const RISERVATO_ORIZZONTALE = 240;
// Testata compatta (44 px) più i margini del contenuto (2 x 8 px): come `--lato-orizzontale` di app/stili.css.
const RISERVATO_TELEFONO_ORIZZONTALE = 60;

export function GiocoPuzzle({ puzzle, numero, totale, onRegistra, onProssimo, nome = 'Puzzle', titolo = 'Puzzle', etichettaFine = 'Vedi il riepilogo', temaLezione }: PropsGioco) {
  const iniziale = useMemo(() => iniziaPuzzle(puzzle)!, [puzzle]);
  const [stato, setStato] = useState<StatoPuzzle>(iniziale);
  const statoRef = useRef(stato);
  statoRef.current = stato;
  const [fen, setFen] = useState(iniziale.fenIniziale);
  const [mossaMostrata, setMossaMostrata] = useState<string | undefined>();
  const [bloccata, setBloccata] = useState(false);
  const [fase, setFase] = useState<FaseGioco>('gioco');
  const [messaggio, setMessaggio] = useState<{ tipo: 'info' | 'giusto' | 'errore'; testo: string }>({
    tipo: 'info',
    testo: `Tocca al ${nomeLato(iniziale.lato)}: trova la mossa migliore`,
  });
  const [linea, setLinea] = useState<LineaScacchiera | undefined>();
  const [daChip, setDaChip] = useState(false);
  const contatore = useRef(0);
  const inizio = useRef(Date.now());
  const timer = useRef<number[]>([]);
  const imp = impostazioni.value;

  const registraRef = useRef(onRegistra);
  registraRef.current = onRegistra;
  // «Prossimo» mostra il passo seguente solo a salvataggio finito: una ricarica subito dopo non perde il risultato.
  const salvataggio = useRef<Promise<void>>(Promise.resolve());
  const avanzando = useRef(false);
  const montato = useRef(true);
  // Pulizia di layout: il salvataggio parte nello stesso istante in cui si lascia il puzzle, non dopo il disegno seguente.
  useLayoutEffect(() => () => {
    montato.current = false;
    timer.current.forEach((t) => clearTimeout(t));
    // Uscita a metà puzzle («Esci» o cambio di pagina): se ha già giocato una mossa, conta come tentato e non risolto.
    if (tentatoSenzaFinire(statoRef.current)) registraRef.current(puzzle, false, false, Date.now() - inizio.current);
  }, []);
  // Il pulsante principale prende il fuoco quando compare (tastiera e lettori di schermo).
  useEffect(() => {
    if (fase === 'gioco') return;
    (document.querySelector('[data-testid="puz-principale"]') as HTMLElement | null)?.focus({ preventScroll: true });
  }, [fase]);

  // Dopo un puzzle risolto il «Perché» si apre solo se lo si chiede: la serie non rallenta.
  const [perche, setPerche] = useState(false);
  const conPannello = fase === 'soluzione' || (fase === 'risolto' && perche);
  const spiegazione: Explanation | null = useMemo(
    () => (conPannello ? spiegaPuzzle(puzzle, lessicoGiudizi, temaLezione) : null),
    [conPannello, puzzle, temaLezione],
  );

  const dopo = (ms: number, f: () => void): void => { timer.current.push(window.setTimeout(f, ms)); };

  const onMossa = (m: { uci: string }): boolean => {
    const r = giocaPuzzle(statoRef.current, m.uci);
    switch (r.tipo) {
      case 'illegale':
        return false;
      case 'sbagliata':
        setStato(r.stato);
        setMessaggio({ tipo: 'errore', testo: 'Non è questa. Prova ancora.' });
        return false;
      case 'fallito':
        setStato(r.stato);
        setFase('fallito');
        setBloccata(true);
        setMessaggio({ tipo: 'errore', testo: 'Non è questa. Puoi vedere la soluzione.' });
        salvataggio.current = onRegistra(puzzle, false, false, Date.now() - inizio.current);
        return false;
      case 'risolto':
        setStato(r.stato);
        setFen(r.fenDopoMossa);
        setBloccata(true);
        setFase('risolto');
        setMessaggio({ tipo: 'giusto', testo: 'Giusto! Puzzle risolto.' });
        salvataggio.current = onRegistra(puzzle, true, r.stato.errori === 0, Date.now() - inizio.current);
        return true;
      case 'giusta':
        setStato(r.stato);
        setFen(r.fenDopoMossa);
        setBloccata(true);
        setMessaggio({ tipo: 'giusto', testo: 'Giusto! Continua.' });
        dopo(PAUSA_RISPOSTA_MS, () => setMossaMostrata(r.risposta));
        dopo(PAUSA_RISPOSTA_MS + DURATA_RISPOSTA_MS, () => {
          setFen(r.stato.fen);
          setMossaMostrata(undefined);
          setBloccata(false);
          setMessaggio({ tipo: 'info', testo: `Tocca al ${nomeLato(r.stato.lato)}: trova la mossa migliore` });
        });
        return true;
    }
  };

  const vediSoluzione = (): void => {
    const s = soluzioneDaMostrare(statoRef.current);
    comparsa.blocca();
    setFase('soluzione');
    setMessaggio({ tipo: 'info', testo: 'Ecco la soluzione.' });
    setMossaMostrata(undefined);
    setDaChip(false);
    setFen(s.fen);
    contatore.current += 1;
    setLinea({ id: contatore.current, mosse: s.mosse });
  };
  /** «Vedi la soluzione» prima di aver finito: il puzzle conta come non risolto. */
  const arrenditi = (): void => {
    if (statoRef.current.esito !== 'in-corso') return;
    timer.current.forEach((t) => clearTimeout(t));
    const perso: StatoPuzzle = { ...statoRef.current, esito: 'fallito' };
    statoRef.current = perso;
    setStato(perso);
    setBloccata(true);
    onRegistra(puzzle, false, false, Date.now() - inizio.current);
    vediSoluzione();
  };
  // Un chip del pannello fa rivedere una linea sulla scacchiera.
  const mostraLinea = (l: { fen: string; mosse: string[] }): void => {
    setDaChip(true);
    setFen(l.fen);
    contatore.current += 1;
    setLinea({ id: contatore.current, mosse: l.mosse });
  };
  const ripristina = (): void => {
    const s = soluzioneDaMostrare(statoRef.current);
    setDaChip(false);
    contatore.current += 1;
    setLinea({ id: contatore.current, mosse: s.mosse });
    setFen(s.fen);
  };

  // «Vedi la soluzione» e «Prossimo» compaiono nello stesso punto: un doppio tocco non deve saltare la soluzione.
  const comparsa = useDoppioTocco(400);
  const lato = useLatoMassimo();
  // Il blocco vale per il tocco e il clic; da tastiera (`detail` 0) l'Invio non si ignora in silenzio.
  const prossimo = (e: MouseEvent): void => {
    if (e.detail !== 0 && comparsa.troppoPresto(e)) return;
    if (avanzando.current) return;
    avanzando.current = true;
    const s = statoRef.current;
    void salvataggio.current.then(() => {
      if (montato.current) onProssimo({ id: puzzle.id, risolto: s.esito === 'risolto', alPrimo: s.esito === 'risolto' && s.errori === 0 });
    });
  };

  const perc = Math.round(((numero - (fase === 'gioco' ? 1 : 0)) / totale) * 100);
  const finale = numero >= totale;

  return (
    <div class="puz-gioco" data-puzzle-id={puzzle.id} data-fase={fase}>
      <h1 id="titolo-pagina" tabIndex={-1} class="puz-sr">{titolo}</h1>
      <div class="puz-progresso">
        <p class="puz-progresso-testo" data-testid="puz-progresso">{nome} {numero} di {totale}</p>
        <div class="puz-barra" role="progressbar" aria-label="Avanzamento della serie" aria-valuemin={0} aria-valuemax={totale} aria-valuenow={numero - (fase === 'gioco' ? 1 : 0)}>
          <div class="puz-barra-piena" style={`width:${perc}%`} />
        </div>
      </div>
      <div class="puz-colonna-scacchiera">
        <p class={`puz-messaggio puz-messaggio-${messaggio.tipo}`} role="status" data-testid="puz-messaggio">{messaggio.testo}</p>
        <Scacchiera
          fen={fen}
          orientamento={iniziale.lato === 'w' ? 'bianco' : 'nero'}
          bloccata={bloccata}
          suoni={imp.suoni}
          volume={imp.volume}
          mossaDaMostrare={mossaMostrata}
          onMossa={onMossa}
          lineaDaMostrare={linea}
          onPassoLinea={(_i, _u, f) => setFen(f)}
          latoMassimo={lato}
          etichetta={`Scacchiera del puzzle, ${iniziale.lato === 'w' ? 'bianco' : 'nero'} in basso`}
        />
        <div class="puz-azioni puz-azioni-gioco">
          {daChip && <Pulsante variante="testuale" onClick={() => { ripristina(); document.querySelector<HTMLElement>('[data-testid="puz-principale"]')?.focus({ preventScroll: true }); }} data-testid="puz-ripristina">Ripristina</Pulsante>}
          {fase === 'gioco' && <Pulsante variante="testuale" onClick={arrenditi} data-testid="puz-soluzione">Vedi la soluzione</Pulsante>}
          {fase === 'fallito' && <Pulsante variante="primario" onClick={vediSoluzione} data-testid="puz-principale">Vedi la soluzione</Pulsante>}
          {(fase === 'risolto' || fase === 'soluzione') && (
            <span style={{ display: 'contents' }} onKeyDown={(e) => { if (e.repeat) e.preventDefault(); }}><Pulsante variante="primario" onClick={prossimo} data-testid="puz-principale">{finale ? etichettaFine : 'Prossimo'}</Pulsante></span>
          )}
          {fase === 'risolto' && <Pulsante variante="testuale" onClick={() => setPerche(!perche)} aria-expanded={perche} data-testid="puz-perche">Perché</Pulsante>}
        </div>
      </div>
      {conPannello && (
        <div class="puz-colonna-pannello">
          <PannelloSpiegazioni
            titolo="Perché"
            spiegazione={spiegazione}
            contestoColore={iniziale.lato}
            notazione={imp.notazione}
            modoIniziale={imp.spiegazione}
            onLinea={mostraLinea}
            forma="colonna"
            scorciatoie
          />
        </div>
      )}
    </div>
  );
}
