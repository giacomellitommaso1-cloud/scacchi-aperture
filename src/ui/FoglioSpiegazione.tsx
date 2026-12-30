// «Di più» e «Approfondisci» (DESIGN_V3 3.9): foglio dal basso con il testo base, poi l'approfondito. Sul PC (>= 1024 px)
// non è un foglio: il testo si apre dove sta il componente (la colonna di destra). Mostra solo testi ricevuti dai dati.
import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { testo } from '../testi';
import { PulsanteIcona, Pulsante } from './Componenti';
import { Maestro } from './maestri/Maestro';
import type { Espressione, IdMaestro } from './maestri/tipi';
import type { LineaDaMostrare } from './anteprima';
import type { Notazione } from './notazione';
import { NotaTu, Testo } from './PannelloSpiegazioni';
import { segmentiDaMarkup, type DatiSpiegazione } from './spiegazioni';
import { FoglioInferiore, useIndietro } from './Sovrapposti';
import './hub.css';

interface Props {
  aperto: boolean;
  onChiudi: () => void;
  chi: IdMaestro;
  espressione?: Espressione;
  spiegazione?: DatiSpiegazione | null;
  notazione?: Notazione;
  onLinea?: (l: LineaDaMostrare) => void;
  /** Come in `PannelloSpiegazioni`: il colore che si studia, per dire chi è «tu». */
  contestoColore?: 'w' | 'b' | null;
  /** Sotto il testo approfondito (alternative e linee, dati veri). */
  approfondimento?: ComponentChildren;
  /** La stessa frase di `FraseMaestro`: qui si legge intera (là si ferma a 3 righe). */
  frase?: ComponentChildren;
  /** Si apre già sul testo approfondito (preferenza «Spiegazione», tasto A). */
  approfondita?: boolean;
  /** `auto`: colonna da 1024 px, foglio sotto. */
  forma?: 'auto' | 'foglio' | 'colonna';
}

const PC = '(min-width: 1024px)';

function usePc(): boolean {
  const [si, setSi] = useState(() => typeof window.matchMedia === 'function' && window.matchMedia(PC).matches);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia(PC);
    const aggiorna = () => setSi(mq.matches);
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, []);
  return si;
}

function Contenuto({ spiegazione, frase, notazione = 'simboli', onLinea, contestoColore, approfondimento, approfondita = false }: Props) {
  // «Approfondisci» vale per quel testo: quando la spiegazione cambia si torna alla base.
  const chiave = JSON.stringify([spiegazione?.pos, spiegazione?.move, spiegazione?.base, spiegazione?.deep]);
  const [fondoDi, setFondoDi] = useState<string | null>(approfondita && spiegazione?.deep.trim() ? chiave : null);
  if (fondoDi !== null && fondoDi !== chiave) setFondoDi(null);
  const fondo = fondoDi === chiave;
  const corpo = useRef<HTMLDivElement>(null);
  const leggi = (t: string | undefined) => (spiegazione && t !== undefined ? segmentiDaMarkup(t, spiegazione.pos, spiegazione.move) : null);
  const base = useMemo(() => leggi(spiegazione?.base), [spiegazione]);
  const profonda = useMemo(() => leggi(spiegazione?.deep), [spiegazione]);
  const paragrafi = fondo ? profonda : base;
  // Sparito il pulsante «Approfondisci», il fuoco va sul testo nuovo (che scorre anche da tastiera).
  useEffect(() => { if (fondo) corpo.current?.focus(); }, [fondo]);
  useLayoutEffect(() => { if (corpo.current) corpo.current.scrollTop = 0; }, [chiave]);
  return (
    <>
      <div ref={corpo} class={`spiega-testo${fondo ? ' spiega-fondo' : ''}`} tabIndex={fondo ? 0 : -1}>
        {frase && <p class="spiega-frase">{frase}</p>}
        {paragrafi && contestoColore !== undefined && <NotaTu you={spiegazione?.you} colore={contestoColore} testo={(fondo ? spiegazione?.deep : spiegazione?.base) ?? ''} />}
        {paragrafi
          ? <Testo paragrafi={paragrafi} notazione={notazione} onLinea={onLinea} />
          : <p>{testo('stato.spiegazioneMancante')}</p>}
        {fondo && approfondimento}
      </div>
      {!fondo && base && profonda && <Pulsante class="spiega-oltre" onClick={() => setFondoDi(chiave)}>{testo('spiega.approfondisci')}</Pulsante>}
    </>
  );
}

/** Sul PC il testo sta nella pagina: il fuoco entra su «chiudi» e, alla chiusura, torna da dove era partito («Di più»). */
function Colonna({ ritratto, ...p }: Props & { ritratto: ComponentChildren }) {
  const radice = useRef<HTMLElement>(null);
  // Come il foglio: Indietro chiude la colonna, senza lasciare la pagina (PC e tablet orizzontale).
  useIndietro(p.onChiudi);
  useLayoutEffect(() => {
    const prima = document.activeElement as HTMLElement | null;
    radice.current?.querySelector<HTMLElement>('.spiega-chiudi')?.focus();
    return () => {
      // Solo se il fuoco era rimasto qui dentro (o si è perso con la chiusura): non si ruba a chi è andato altrove.
      const ora = document.activeElement;
      if (prima?.isConnected && (!ora || ora === document.body || radice.current?.contains(ora))) prima.focus();
    };
  }, []);
  return (
    <section ref={radice} class="spiega-colonna" aria-label={testo('spiega.titolo')} onKeyDown={(e) => { if (e.key === 'Escape') p.onChiudi(); }}>
      <header class="spiega-testa">
        {ritratto}
        <PulsanteIcona icona="chiudi" etichetta={testo('spiega.chiudi')} class="spiega-chiudi" onClick={p.onChiudi} />
      </header>
      <Contenuto {...p} />
    </section>
  );
}

export function FoglioSpiegazione(p: Props) {
  const pc = usePc();
  if (!p.aperto) return null;
  const ritratto = <Maestro chi={p.chi} espressione={p.espressione ?? 'spiega'} lato={64} />;
  if (p.forma === 'colonna' || (p.forma !== 'foglio' && pc)) return <Colonna {...p} ritratto={ritratto} />;
  return (
    <FoglioInferiore aperto titolo={testo('spiega.titolo')} testa={ritratto} etichettaChiudi={testo('spiega.chiudi')} onChiudi={p.onChiudi}>
      <Contenuto {...p} />
    </FoglioInferiore>
  );
}
