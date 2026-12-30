// Parti comuni di scheda, posizione e albero: la barra in testa e il maestro con la sua spiegazione (DESIGN_V3 3.8, 3.9).
// Nessun testo scacchistico: la frase, il testo e le linee arrivano dai dati.
import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../app/impostazioni';
import type { Explanation } from '../core/model/types';
import { testo } from '../testi';
import type { LineaDaMostrare } from '../ui/anteprima';
import { FoglioSpiegazione } from '../ui/FoglioSpiegazione';
import { FraseMaestro } from '../ui/FraseMaestro';
import { Icona } from '../ui/Icona';
import { pannelloAperto } from '../ui/pila';
import { parlaATu } from '../ui/seconda-persona';
import type { Espressione } from '../ui/maestri/tipi';
import { fraseBreve, testoSpiegazione } from './allenamento/frase';
import './scheda-comune.css';

interface PropsTestata {
  indietro: { href: string; nome: string; onClick: (e: MouseEvent) => void; class?: string };
  titolo: ComponentChildren;
  /** Sotto il titolo. */
  sotto?: ComponentChildren;
  destra?: ComponentChildren;
  class?: string;
}

/** Come `ui/Titoli.Barra`, ma il collegamento «indietro» dice dove porta. */
export function Testata({ indietro, titolo, sotto, destra, class: extra }: PropsTestata) {
  return (
    <header class={`barra-pagina ${extra ?? ''}`}>
      <div class="barra-lato">
        <a class={`pulsante-icona ${indietro.class ?? ''}`} href={indietro.href} aria-label={indietro.nome} title={indietro.nome} onClick={indietro.onClick}>
          <Icona nome="indietro" />
        </a>
      </div>
      <div class="barra-centro">
        <h1 id="titolo-pagina" tabIndex={-1}>{titolo}</h1>
        {sotto}
      </div>
      <div class="barra-lato barra-destra">{destra}</div>
    </header>
  );
}

const PC = '(min-width: 1024px)';

interface PropsSpiega {
  spiegazione: Explanation | null;
  /** Che cosa dice il maestro se manca il testo; senza, «Spiegazione non disponibile.». */
  senza?: ComponentChildren;
  /** Il colore che si studia qui (`null`: nessuno). */
  colore: 'w' | 'b' | null;
  espressione?: Espressione;
  errore?: boolean;
  onLinea?: (l: LineaDaMostrare) => void;
  /** Alternative e linee, sotto il testo approfondito: `mostra` porta la linea sulla scacchiera come quelle del testo. */
  approfondimento?: (mostra: (l: LineaDaMostrare) => void) => ComponentChildren;
  /** Tasti B e A (PC): base e approfondita. */
  tasti?: boolean;
}

/**
 * Maestro, frase e «Di più». La frase è il campo `frase` dei dati quando c'è, altrimenti il testo base fermo a 3 righe: nel
 * foglio si legge intera (la frase breve sopra il testo; il testo base è già il testo).
 */
export function Spiega({ spiegazione: x, senza, colore, espressione = 'spiega', errore = false, onLinea, approfondimento, tasti = false }: PropsSpiega) {
  const imp = impostazioni.value;
  const [aperto, setAperto] = useState<'base' | 'approfondita' | null>(null);
  const diPiu = useRef<HTMLButtonElement>(null);
  const detto = x ? testoSpiegazione(x, imp.notazione) : null;
  const tu = x && x.you && x.you !== colore && parlaATu(fraseBreve(x) ?? x.base) ? x.you : null;
  if (aperto && !x) setAperto(null);

  useEffect(() => {
    if (!tasti || !x) return;
    const giu = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || pannelloAperto()) return;
      if ((e.target as HTMLElement | null)?.closest?.('input, textarea, select')) return;
      const k = e.key.toLowerCase();
      if (k === 'b') setAperto('base');
      else if (k === 'a') setAperto('approfondita');
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, [tasti, !!x]);

  const mostra = (l: LineaDaMostrare) => {
    // Il foglio copre la scacchiera: si chiude. La colonna del PC resta aperta accanto.
    if (!window.matchMedia(PC).matches) setAperto(null);
    onLinea?.(l);
  };

  return (
    <div class="pannello-corpo spiega-blocco" data-testid="pannello-corpo">
      <FraseMaestro
        chi={imp.maestro}
        espressione={x ? espressione : 'riflette'}
        errore={errore}
        frase={detto ? (
          <>
            {tu && <span class="all-tu" data-testid="pannello-tu">{testo(tu === 'w' ? 'all.tuBianco' : 'all.tuNero')}</span>}
            <span lang="it">{detto}</span>
          </>
        ) : senza}
        onDiPiu={x ? () => setAperto(imp.spiegazione === 'approfondita' ? 'approfondita' : 'base') : undefined}
        refDiPiu={diPiu}
      />
      <FoglioSpiegazione
        key={aperto ?? ''}
        aperto={aperto !== null && x !== null}
        onChiudi={() => setAperto(null)}
        chi={imp.maestro}
        spiegazione={x}
        notazione={imp.notazione}
        contestoColore={colore}
        approfondita={aperto === 'approfondita'}
        frase={x && fraseBreve(x) ? detto : undefined}
        approfondimento={approfondimento?.(mostra)}
        onLinea={onLinea && mostra}
      />
    </div>
  );
}
