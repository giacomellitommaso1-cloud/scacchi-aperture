// Schermata «Puzzle» (DESIGN_V3 4.10, SPEC_PUZZLE_V2 4): ingresso con il punteggio, «Risolvi» (l'unico che dà punti), un tema,
// le mie aperture, i puzzle sbagliati. La scelta del puzzle e il punteggio sono di `puzzles`. Gli esercizi del corso, che
// usano ancora la schermata di prima, stanno in `puzzle/Esercizio`.
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { apriStorage } from '../app/motore-completo';
import { barraPropria } from '../app/schermo-intero';
import { dati, DatiError } from '../data';
import {
  creaSessione, daRivedere, famiglieDelRepertorio, lettorePuzzle, prossimoDaRivedere, prossimoDelleAperture, prossimoPuzzle,
  punteggioAttuale, puzzleVistiInSfida, riepilogoTentativi, sbagliatiPersi, storiaPunteggio,
} from '../puzzles';
import type { PunteggioAttuale, PuntoStoria, Scelta as PuzzleScelto, SessionePuzzle } from '../puzzles';
import { linguaAttiva, testo } from '../testi';
import { Pulsante, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { apriStrato } from '../ui/indietro';
import { StatoVuoto } from '../ui/StatoVuoto';
import { mostraToast } from '../ui/toast';
import { Barra, TitoloPagina } from '../ui/Titoli';
import { applicaAlProfilo, impostazioni } from '../app/impostazioni';
import type { PuzzleAttempt } from '../core/model';
import { Gioco, nomeTema } from './puzzle/Gioco';
import { Ingresso, Partenza, Scelta } from './puzzle/Ingresso';
import { NOMI_TEMI } from './puzzle/temi';
import './puzzle.css';

export { GiocoPuzzle, useLatoMassimo } from './puzzle/Esercizio';

type Modo =
  | { tipo: 'risolvi' }
  | { tipo: 'tema'; tema: string }
  | { tipo: 'mie'; famiglie: string[] }
  | { tipo: 'sbagliati' };

type Vista =
  | { nome: 'ingresso' | 'partenza' | 'temi' | 'aperture' | 'finiti' | 'nessuno' }
  | { nome: 'errore'; senzaRete: boolean; modo?: Modo }
  | { nome: 'gioco'; modo: Modo; sessione: SessionePuzzle; giro: number };

interface Stato {
  punteggio: PunteggioAttuale;
  storia: PuntoStoria[];
  risolti: number;
  tentativi: PuzzleAttempt[];
  /** `profile.puzzleStart`. */
  partenza: number | undefined;
}

/** Per questa sessione: quali puzzle sbagliati si ritrovano nei dati. */
const ritrovati = new Map<string, boolean>();

interface Famiglia { id: string; nome: string; originale?: string }

async function leggiStato(): Promise<Stato> {
  const st = await apriStorage();
  const [t, profilo] = await Promise.all([st.puzzleAttempts.list(), st.profile.get()]);
  return {
    punteggio: punteggioAttuale(t, profilo?.puzzleStart),
    storia: storiaPunteggio(t, profilo?.puzzleStart),
    risolti: riepilogoTentativi(t).risolti,
    tentativi: t,
    partenza: profilo?.puzzleStart,
  };
}

/** Le famiglie di aperture dei miei repertori, con il nome nella lingua scelta. Vuoto senza repertorio. */
async function leggiFamiglie(inglese: boolean): Promise<Famiglia[]> {
  const rep = await (await apriStorage()).repertoires.list();
  if (rep.length === 0) return [];
  const lettore = lettorePuzzle();
  const [ap, indice] = await Promise.all([lettore.aperture(), lettore.indice()]);
  const ids = new Set(famiglieDelRepertorio(rep, ap.openings));
  const italiani = inglese
    ? new Map<string, string>()
    : new Map((await dati().aperture().catch(() => [])).flatMap((x) => (x.nameIt ? [[x.name, x.nameIt] as const] : [])));
  return indice.families.filter((f) => ids.has(f.id)).map((f) => {
    const it = italiani.get(f.family);
    return it && it !== f.family ? { id: f.id, nome: it, originale: f.family } : { id: f.id, nome: f.family };
  });
}

/** Il puzzle da proporre ora, o `null` se i dati non ne hanno. `saltati`: gli sbagliati già rivisti in questo giro. */
async function scegli(modo: Modo, saltati: ReadonlySet<string>): Promise<PuzzleScelto | null> {
  const st = await apriStorage();
  const lettore = lettorePuzzle();
  const [tentativi, profilo, sfide] = await Promise.all([st.puzzleAttempts.list(), st.profile.get(), st.answers.list({ kind: 'sfida' })]);
  if (modo.tipo === 'sbagliati') {
    const p = await prossimoDaRivedere(lettore, tentativi, saltati);
    return p ? { puzzle: p, ripetuto: false } : null;
  }
  const richiesta = { tentativi, partenza: profilo?.puzzleStart, seme: st.deviceId, giaVisti: puzzleVistiInSfida(sfide) };
  if (modo.tipo === 'mie') return prossimoDelleAperture(lettore, { ...richiesta, famiglie: modo.famiglie });
  return prossimoPuzzle(lettore, { ...richiesta, ...(modo.tipo === 'tema' ? { tema: modo.tema } : {}) });
}

export function Puzzle() {
  const [stato, setStato] = useState<Stato | null>(null);
  const [famiglie, setFamiglie] = useState<Famiglia[]>([]);
  const [temi, setTemi] = useState<string[] | null>(null);
  const [vista, setVista] = useState<Vista>({ nome: 'ingresso' });
  /** Il comando che sta caricando (testid dell'ingresso o voce di un elenco). */
  const [carico, setCarico] = useState<string | null>(null);
  const [persi, setPersi] = useState<ReadonlySet<string>>(new Set());
  const [guasto, setGuasto] = useState(false);
  const [giroStato, setGiroStato] = useState(0);
  // Cresce a ogni uscita: un puzzle che si stava preparando non deve più comparire.
  const richiesta = useRef(0);
  const saltati = useRef(new Set<string>());
  const giro = useRef(0);
  /** Mentre si prepara qualcosa, un secondo tocco non avvia niente. */
  const occupato = useRef(false);
  /** Da quale voce dell'ingresso si è partiti: lì torna il fuoco. */
  const origine = useRef('puz-inizia');
  const vistaPrima = useRef<Vista['nome']>('ingresso');
  const inglese = linguaAttiva.value === 'en';

  const rileggi = (): void => {
    leggiStato().then((s) => { setStato(s); setGuasto(false); }, () => setGuasto(true));
  };
  useEffect(rileggi, [giroStato]);
  useEffect(() => {
    let vivo = true;
    // Senza repertorio o senza il file delle aperture la voce semplicemente non c'è.
    leggiFamiglie(inglese).then((f) => { if (vivo) setFamiglie(f); }, () => undefined);
    return () => { vivo = false; };
  }, [inglese]);

  const sbagliati = stato ? daRivedere(stato.tentativi).filter((t) => !persi.has(t.puzzleId)).length : 0;
  // Fuori dal puzzle si controlla che gli sbagliati ci siano ancora nei dati.
  useEffect(() => {
    if (!stato || vista.nome !== 'ingresso' || daRivedere(stato.tentativi).length === 0) return undefined;
    let vivo = true;
    sbagliatiPersi(lettorePuzzle(), stato.tentativi, ritrovati).then((p) => { if (vivo) setPersi(new Set(p)); }, () => undefined);
    return () => { vivo = false; };
  }, [stato, vista.nome]);

  // A ogni cambio di vista il fuoco va sul titolo; tornando all'ingresso, sulla voce di partenza. Nel puzzle ci pensa `Gioco`.
  const titoloAFuoco = (): void => { document.getElementById('titolo-pagina')?.focus({ preventScroll: true }); };
  useLayoutEffect(() => {
    if (vistaPrima.current === vista.nome) return;
    vistaPrima.current = vista.nome;
    if (vista.nome === 'gioco') return;
    const voce = vista.nome === 'ingresso' ? document.querySelector<HTMLElement>(`[data-testid="${origine.current}"]`) : null;
    if (voce) voce.focus({ preventScroll: true });
    else titoloAFuoco();
  }, [vista.nome]);
  // La voce di partenza può sparire dopo (l'ultimo sbagliato risolto).
  useLayoutEffect(() => {
    if (richiesta.current > 0 && vista.nome === 'ingresso' && document.activeElement === document.body) titoloAFuoco();
  }, [sbagliati]);

  const libera = (): void => { occupato.current = false; setCarico(null); };
  const fuori = vista.nome !== 'ingresso';
  const inGioco = vista.nome === 'gioco';
  const esci = (): void => {
    richiesta.current++;
    libera();
    setGuasto(false);
    setVista({ nome: 'ingresso' });
    rileggi();
  };
  // Fuori dall'ingresso, «Indietro» torna all'ingresso e non alla sezione precedente.
  useLayoutEffect(() => (fuori ? apriStrato(esci) : undefined), [fuori]);
  useLayoutEffect(() => {
    barraPropria.value = inGioco;
    return () => { barraPropria.value = false; };
  }, [inGioco]);

  const prossimo = async (modo: Modo, comando = ''): Promise<void> => {
    if (occupato.current) return;
    occupato.current = true;
    const mia = ++richiesta.current;
    setCarico(comando);
    try {
      const scelto = await scegli(modo, saltati.current);
      if (mia !== richiesta.current) return;
      // Un puzzle già visto non si ripropone come nuovo.
      if (!scelto || scelto.ripetuto) {
        // Sbagliati: «visti tutti» solo se in questo giro se n'è visto almeno uno.
        setVista({ nome: scelto || (modo.tipo === 'sbagliati' && saltati.current.size > 0) ? 'finiti' : 'nessuno' });
        return;
      }
      const sessione = await creaSessione(await apriStorage(), scelto.puzzle, { conPunteggio: modo.tipo === 'risolvi' });
      if (mia !== richiesta.current) return;
      if (!sessione) { setVista({ nome: 'nessuno' }); return; }
      saltati.current.add(scelto.puzzle.id);
      setVista({ nome: 'gioco', modo, sessione, giro: ++giro.current });
    } catch (e) {
      if (mia !== richiesta.current) return;
      setVista({ nome: 'errore', senzaRete: (e instanceof DatiError && e.tipo === 'non-scaricato') || navigator.onLine === false, modo });
    } finally {
      if (mia === richiesta.current) libera();
    }
  };
  const inizia = (modo: Modo, comando: string): void => {
    if (occupato.current) return;
    saltati.current = new Set();
    void prossimo(modo, comando);
  };

  /** La risposta alla domanda del primo «Risolvi»: la difficoltà di partenza. */
  const parti = async (puzzleStart: number, voce: string): Promise<void> => {
    if (occupato.current) return;
    occupato.current = true;
    const mia = ++richiesta.current;
    setCarico(voce);
    try {
      const st = await apriStorage();
      await st.profile.put({ ...applicaAlProfilo(await st.profile.get(), {}), puzzleStart });
      setStato(await leggiStato());
    } catch {
      mostraToast(testo('stato.nonSalvato'));
    }
    // «Indietro» mentre si salvava: la scelta resta scritta, ma nessun puzzle parte.
    if (mia !== richiesta.current) { rileggi(); return; }
    occupato.current = false;
    void prossimo({ tipo: 'risolvi' }, voce);
  };

  const apriTemi = async (): Promise<void> => {
    if (occupato.current) return;
    occupato.current = true;
    origine.current = 'puz-tema';
    const mia = ++richiesta.current;
    setCarico('puz-tema');
    try {
      const generale = (await lettorePuzzle().indice()).general;
      if (mia !== richiesta.current) return;
      const elenco = Object.keys(generale?.themes ?? {}).filter((t) => Object.hasOwn(NOMI_TEMI, t));
      setTemi(elenco);
      setVista({ nome: elenco.length ? 'temi' : 'nessuno' });
    } catch (e) {
      if (mia === richiesta.current) setVista({ nome: 'errore', senzaRete: e instanceof DatiError && e.tipo === 'non-scaricato' });
    } finally {
      if (mia === richiesta.current) libera();
    }
  };

  const titolo = <TitoloPagina titolo={testo('nav.puzzle')} />;
  // Una rilettura fallita a puzzle in corso non toglie il gioco: si vedrà all'uscita.
  if (guasto && vista.nome !== 'gioco') return <>{titolo}<StatoErrore onRiprova={() => { setGuasto(false); setGiroStato((g) => g + 1); }} /></>;
  if (!stato) return <>{titolo}<StatoCaricamento /></>;

  if (vista.nome === 'gioco') {
    const m = vista.modo;
    const modo = m.tipo === 'tema' ? nomeTema(m.tema) : m.tipo === 'mie' ? testo('puzzle.mieAperture') : m.tipo === 'sbagliati' ? testo('puzzle.sbagliati') : undefined;
    return (
      <Gioco
        key={vista.giro}
        sessione={vista.sessione}
        punti={stato.punteggio}
        {...(modo !== undefined ? { modo } : {})}
        onEsci={esci}
        onAvanti={() => prossimo(m)}
        onDeciso={rileggi}
      />
    );
  }
  if (vista.nome === 'partenza') return <Partenza carico={carico} onIndietro={esci} onScegli={(n, voce) => { void parti(n, voce); }} />;
  if (vista.nome === 'temi' && temi) {
    const voci = temi.map((t) => ({ id: t, nome: nomeTema(t)! })).sort((a, b) => a.nome.localeCompare(b.nome, linguaAttiva.value));
    return <Scelta titolo={testo('puzzle.tema')} voci={voci} carico={carico} onIndietro={esci} onScegli={(tema) => inizia({ tipo: 'tema', tema }, tema)} />;
  }
  if (vista.nome === 'aperture') {
    const tutte = famiglie.map((f) => f.id);
    return (
      <Scelta
        titolo={testo('puzzle.mieAperture')}
        voci={[{ id: '', nome: testo('puzzle.tutte') }, ...famiglie]}
        carico={carico}
        onIndietro={esci}
        onScegli={(id) => inizia({ tipo: 'mie', famiglie: id ? [id] : tutte }, id)}
      />
    );
  }
  if (vista.nome === 'errore') {
    const modo = vista.modo;
    return (
      <>
        <Barra titolo={testo('nav.puzzle')} onIndietro={esci} />
        <StatoErrore senzaRete={vista.senzaRete} onRiprova={() => { if (modo) void prossimo(modo); else void apriTemi(); }} />
      </>
    );
  }
  if (vista.nome === 'finiti' || vista.nome === 'nessuno') {
    return (
      <>
        <Barra titolo={testo('nav.puzzle')} onIndietro={esci} />
        <StatoVuoto
          maestro={impostazioni.value.maestro}
          frase={testo(vista.nome === 'finiti' ? 'puzzle.finiti' : 'puzzle.nessuno')}
          azione={<Pulsante variante="primario" onClick={esci}>{testo('comune.indietro')}</Pulsante>}
        />
      </>
    );
  }
  return (
    <Ingresso
      punteggio={stato.punteggio}
      storia={stato.storia}
      risolti={stato.risolti}
      sbagliati={sbagliati}
      conAperture={famiglie.length > 0}
      carico={carico}
      onRisolvi={() => {
        origine.current = 'puz-inizia';
        // Chi non ha ancora un punteggio né una difficoltà di partenza risponde prima a una domanda (V2-036).
        if (stato.punteggio.giocati === 0 && stato.partenza === undefined) { if (!occupato.current) setVista({ nome: 'partenza' }); } else inizia({ tipo: 'risolvi' }, 'puz-inizia');
      }}
      onTema={() => { void apriTemi(); }}
      onAperture={() => {
        if (occupato.current) return;
        origine.current = 'puz-aperture';
        if (famiglie.length === 1) inizia({ tipo: 'mie', famiglie: [famiglie[0]!.id] }, 'puz-aperture');
        else setVista({ nome: 'aperture' });
      }}
      onSbagliati={() => { origine.current = 'puz-sbagliati'; inizia({ tipo: 'sbagliati' }, 'puz-sbagliati'); }}
    />
  );
}
