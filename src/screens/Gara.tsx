// «Fino all'errore» e «A tempo» (DESIGN_V3 4.13 e 4.14): `#/gara/errore`, `#/gara/tempo`. La logica è di `src/sfida`;
// qui si scelgono aperture, contenuto e minuti (`gara/Scelta`) e si gioca (`gara/Partita`).
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { impostazioniPronte } from '../app/impostazioni';
import { barraPropria } from '../app/schermo-intero';
import { DatiError } from '../data';
import { testo } from '../testi';
import { StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { apriStrato } from '../ui/indietro';
import { Barra } from '../ui/Titoli';
import { creaPartita, leggiScelteGara, salvaScelteGara, type Niente, type Partita, type Regola, type Scelte } from './gara/dati';
import { Gioco } from './gara/Partita';
import { Scelta } from './gara/Scelta';
import './gara.css';

const regolaDaHash = (): Regola => (window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[1] === 'tempo' ? 'tempo' : 'errore');

export function Gara() {
  const [regola, setRegola] = useState(regolaDaHash);
  useEffect(() => {
    const cambia = () => { if (/^#\/?gara/.test(window.location.hash)) setRegola(regolaDaHash()); };
    window.addEventListener('hashchange', cambia);
    return () => window.removeEventListener('hashchange', cambia);
  }, []);
  if (!impostazioniPronte.value) return <StatoCaricamento />;
  return <Gare key={regola} regola={regola} />;
}

type Vista =
  | { nome: 'scelta'; vuota?: Niente }
  | { nome: 'preparo' }
  | { nome: 'errore'; senzaRete: boolean; frase?: string | undefined }
  | { nome: 'gioco'; partita: Partita; giro: number };

function Gare({ regola }: { regola: Regola }) {
  const [vista, setVista] = useState<Vista>({ nome: 'scelta' });
  const [scelte, setScelte] = useState(leggiScelteGara);
  // Cresce a ogni uscita: una partita preparata nel frattempo non si mostra e si chiude.
  const richiesta = useRef(0);
  const occupato = useRef(false);
  const giro = useRef(0);
  const titolo = testo(regola === 'errore' ? 'pal.errore' : 'tempo.titolo');
  useEffect(() => { document.title = `${titolo} · Scacchi Aperture`; }, [titolo]);
  useEffect(() => () => { richiesta.current++; }, []);

  const esci = (): void => {
    richiesta.current++;
    occupato.current = false;
    setVista({ nome: 'scelta' });
  };
  const fuori = vista.nome !== 'scelta';
  // Fuori dalla scelta, «Indietro» torna alla scelta e la gara si chiude.
  useLayoutEffect(() => (fuori ? apriStrato(esci) : undefined), [fuori]);
  const inGioco = vista.nome === 'gioco';
  useLayoutEffect(() => {
    barraPropria.value = inGioco;
    return () => { barraPropria.value = false; };
  }, [inGioco]);

  const gioca = async (s: Scelte): Promise<void> => {
    if (occupato.current) return;
    occupato.current = true;
    const mia = ++richiesta.current;
    setScelte(s);
    salvaScelteGara(s);
    setVista({ nome: 'preparo' });
    try {
      const p = await creaPartita(regola, s);
      if (mia !== richiesta.current) {
        if (typeof p !== 'string') p.sfida.chiudi();
        return;
      }
      setVista(typeof p === 'string' ? { nome: 'scelta', vuota: p } : { nome: 'gioco', partita: p, giro: ++giro.current });
    } catch (e) {
      if (mia !== richiesta.current) return;
      const scritta = e instanceof DatiError ? e.testoUtente : e instanceof Error && e.name === 'StorageError' ? e.message : undefined;
      setVista({ nome: 'errore', senzaRete: (e instanceof DatiError && e.tipo === 'non-scaricato') || navigator.onLine === false, frase: scritta });
    } finally {
      if (mia === richiesta.current) occupato.current = false;
    }
  };

  if (vista.nome === 'gioco') {
    return <Gioco key={vista.giro} partita={vista.partita} onEsci={esci} onAncora={() => { void gioca(scelte); }} />;
  }
  if (vista.nome === 'scelta') {
    return <Scelta regola={regola} titolo={titolo} scelte={scelte} vuota={vista.vuota} onInizia={(s) => { void gioca(s); }} />;
  }
  return (
    <>
      <Barra titolo={titolo} onIndietro={esci} />
      {vista.nome === 'preparo'
        ? <StatoCaricamento />
        : <StatoErrore senzaRete={vista.senzaRete} {...(vista.frase ? { frase: vista.frase } : {})} onRiprova={() => { void gioca(scelte); }} />}
    </>
  );
}
