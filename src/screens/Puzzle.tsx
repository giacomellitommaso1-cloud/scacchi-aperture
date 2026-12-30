// Schermata «Puzzle» (DESIGN_V3 4.10, SPEC_PUZZLE_V2 4): ingresso con il punteggio, «Risolvi» (l'unico che dà punti), un tema,
// le mie aperture, i puzzle sbagliati. La scelta del puzzle e il punteggio sono di `puzzles`. Gli esercizi del corso, che
// usano ancora la schermata di prima, stanno in `puzzle/Esercizio`.
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { apriStorage } from '../app/motore-completo';
import { barraPropria } from '../app/schermo-intero';
import { dati, DatiError } from '../data';
import {
  creaSessione, daRivedere, famiglieDelRepertorio, lettorePuzzle, prossimoDaRivedere, prossimoDelleAperture, prossimoPuzzle,
  punteggioAttuale, puzzleVistiInSfida, riepilogoTentativi, storiaPunteggio,
} from '../puzzles';
import type { PunteggioAttuale, PuntoStoria, Scelta as PuzzleScelto, SessionePuzzle } from '../puzzles';
import { linguaAttiva, testo } from '../testi';
import { Pulsante, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { apriStrato } from '../ui/indietro';
import { StatoVuoto } from '../ui/StatoVuoto';
import { Barra, TitoloPagina } from '../ui/Titoli';
import { impostazioni } from '../app/impostazioni';
import { Gioco, nomeTema } from './puzzle/Gioco';
import { Ingresso, Scelta } from './puzzle/Ingresso';
import { NOMI_TEMI } from './puzzle/temi';
import './puzzle.css';

export { GiocoPuzzle, useLatoMassimo } from './puzzle/Esercizio';

type Modo =
  | { tipo: 'risolvi' }
  | { tipo: 'tema'; tema: string }
  | { tipo: 'mie'; famiglie: string[] }
  | { tipo: 'sbagliati' };

type Vista =
  | { nome: 'ingresso' | 'temi' | 'aperture' | 'finiti' | 'nessuno' }
  | { nome: 'errore'; senzaRete: boolean; modo?: Modo }
  | { nome: 'gioco'; modo: Modo; sessione: SessionePuzzle; giro: number };

interface Stato {
  punteggio: PunteggioAttuale;
  storia: PuntoStoria[];
  risolti: number;
  sbagliati: number;
}

interface Famiglia { id: string; nome: string; originale?: string }

async function leggiStato(): Promise<Stato> {
  const st = await apriStorage();
  const [t, profilo] = await Promise.all([st.puzzleAttempts.list(), st.profile.get()]);
  return {
    punteggio: punteggioAttuale(t, profilo?.puzzleStart),
    storia: storiaPunteggio(t, profilo?.puzzleStart),
    risolti: riepilogoTentativi(t).risolti,
    sbagliati: daRivedere(t).length,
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
  const [carico, setCarico] = useState(false);
  const [guasto, setGuasto] = useState(false);
  const [giroStato, setGiroStato] = useState(0);
  // Cresce a ogni uscita: un puzzle che si stava preparando non deve più comparire.
  const richiesta = useRef(0);
  const saltati = useRef(new Set<string>());
  const giro = useRef(0);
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

  const fuori = vista.nome !== 'ingresso';
  const inGioco = vista.nome === 'gioco';
  const esci = (): void => {
    richiesta.current++;
    setCarico(false);
    setVista({ nome: 'ingresso' });
    rileggi();
  };
  // Fuori dall'ingresso, «Indietro» torna all'ingresso e non alla sezione precedente.
  useLayoutEffect(() => (fuori ? apriStrato(esci) : undefined), [fuori]);
  useLayoutEffect(() => {
    barraPropria.value = inGioco;
    return () => { barraPropria.value = false; };
  }, [inGioco]);

  const prossimo = async (modo: Modo): Promise<void> => {
    const mia = ++richiesta.current;
    setCarico(true);
    try {
      const scelto = await scegli(modo, saltati.current);
      if (mia !== richiesta.current) return;
      // Un puzzle già visto non si ripropone come nuovo.
      if (!scelto || scelto.ripetuto) {
        setVista({ nome: scelto || modo.tipo === 'sbagliati' ? 'finiti' : 'nessuno' });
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
      if (mia === richiesta.current) setCarico(false);
    }
  };
  const inizia = (modo: Modo): void => {
    saltati.current = new Set();
    void prossimo(modo);
  };

  const apriTemi = async (): Promise<void> => {
    const mia = ++richiesta.current;
    try {
      const generale = (await lettorePuzzle().indice()).general;
      if (mia !== richiesta.current) return;
      const elenco = Object.keys(generale?.themes ?? {}).filter((t) => Object.hasOwn(NOMI_TEMI, t));
      setTemi(elenco);
      setVista({ nome: elenco.length ? 'temi' : 'nessuno' });
    } catch (e) {
      if (mia === richiesta.current) setVista({ nome: 'errore', senzaRete: e instanceof DatiError && e.tipo === 'non-scaricato' });
    }
  };

  const titolo = <TitoloPagina titolo={testo('nav.puzzle')} />;
  if (guasto) return <>{titolo}<StatoErrore onRiprova={() => { setGuasto(false); setGiroStato((g) => g + 1); }} /></>;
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
  if (vista.nome === 'temi' && temi) {
    const voci = temi.map((t) => ({ id: t, nome: nomeTema(t)! })).sort((a, b) => a.nome.localeCompare(b.nome, linguaAttiva.value));
    return <Scelta titolo={testo('puzzle.tema')} voci={voci} onIndietro={esci} onScegli={(tema) => inizia({ tipo: 'tema', tema })} />;
  }
  if (vista.nome === 'aperture') {
    const tutte = famiglie.map((f) => f.id);
    return (
      <Scelta
        titolo={testo('puzzle.mieAperture')}
        voci={[{ id: '', nome: testo('puzzle.tutte') }, ...famiglie]}
        onIndietro={esci}
        onScegli={(id) => inizia({ tipo: 'mie', famiglie: id ? [id] : tutte })}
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
      sbagliati={stato.sbagliati}
      conAperture={famiglie.length > 0}
      carico={carico}
      onRisolvi={() => inizia({ tipo: 'risolvi' })}
      onTema={() => { void apriTemi(); }}
      onAperture={() => { if (famiglie.length === 1) inizia({ tipo: 'mie', famiglie: [famiglie[0]!.id] }); else setVista({ nome: 'aperture' }); }}
      onSbagliati={() => inizia({ tipo: 'sbagliati' })}
    />
  );
}
