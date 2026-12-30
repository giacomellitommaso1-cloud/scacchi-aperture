// Esercizi del corso (V1-057): un puzzle di una serie, senza punteggio. La schermata «Puzzle» è `../Puzzle.tsx`.
// Nessun testo scacchistico qui: la spiegazione della soluzione viene da `puzzles/spiegazione`.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../../app/impostazioni';
import type { LineaScacchiera } from '../../board';
import type { Explanation } from '../../core/model';
import { giocaPuzzle, iniziaPuzzle, lessicoGiudizi, soluzioneDaMostrare, spiegaPuzzle, tentatoSenzaFinire } from '../../puzzles';
import type { Puzzle as DatiPuzzle, StatoPuzzle } from '../../puzzles';
import { Pulsante } from '../../ui/Componenti';
import { useDoppioTocco } from '../../ui/doppio-tocco';
import { inOrizzontale, latoEntro } from '../../ui/orizzontale';
import { PannelloSpiegazioni } from '../../ui/PannelloSpiegazioni';
import { Scacchiera } from '../../ui/Scacchiera';
import '../puzzle.css';

export interface Esito {
  id: string;
  risolto: boolean;
  alPrimo: boolean;
}

const nomeLato = (l: 'w' | 'b'): string => (l === 'w' ? 'Bianco' : 'Nero');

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
    <div class="puz-gioco puz-esercizio" data-puzzle-id={puzzle.id} data-fase={fase}>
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
