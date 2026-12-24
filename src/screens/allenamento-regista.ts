// La «regia» della scacchiera in Allenamento: una coda di passi a tempo (mosse, frecce, sblocco). Un solo copione alla volta;
// uno nuovo cancella il precedente. Con l'app in secondo piano si va subito all'ultimo passo: nulla resta a metà.
import { useEffect, useRef, useState } from 'preact/hooks';
import type { CerchioScacchiera, FrecciaScacchiera } from '../board';
import { applicaUci } from '../core/chess';
import { INITIAL_FEN } from '../core/repertoire';

export interface Tavola {
  fen: string;
  ultima?: string;
  frecce: FrecciaScacchiera[];
  cerchi: CerchioScacchiera[];
  bloccata: boolean;
}

export interface Passo {
  /** Millisecondi dopo il passo precedente. */
  dopo: number;
  fai: () => void;
}

export const movimentoRidotto = (): boolean =>
  document.documentElement.dataset['movimento'] === 'ridotto' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

/** `suono` = chiamata a ogni mossa giocata dall'app (i pezzi scivolano da soli al cambio di posizione). */
export function useRegista(suono: (fenPrima: string, uci: string) => void) {
  const [tavola, setTavola] = useState<Tavola>({ fen: INITIAL_FEN, frecce: [], cerchi: [], bloccata: true });
  const attuale = useRef(tavola);
  const coda = useRef<Passo[]>([]);
  const timer = useRef<number | undefined>(undefined);
  /** Solo per i comandi «Pausa» e «Ripeti»: se il copione sta andando, è fermo a metà o è finito. */
  const [copione, setCopione] = useState<'fermo' | 'scorre' | 'pausa'>('fermo');

  const [regia] = useState(() => {
    const cambia = (x: Partial<Tavola>): void => {
      attuale.current = { ...attuale.current, ...x };
      setTavola(attuale.current);
    };
    const ferma = (): void => {
      clearTimeout(timer.current);
      timer.current = undefined;
      coda.current = [];
      setCopione('fermo');
    };
    const avanti = (): void => {
      const p = coda.current[0];
      if (!p) { timer.current = undefined; setCopione('fermo'); return; }
      timer.current = window.setTimeout(() => {
        coda.current.shift();
        p.fai();
        avanti();
      }, p.dopo);
    };
    return {
      cambia,
      ferma,
      attuale: (): Tavola => attuale.current,
      avvia(passi: Passo[]): void {
        ferma();
        coda.current = passi;
        if (passi.length) setCopione('scorre');
        avanti();
      },
      pausa(): void {
        if (!coda.current.length) return;
        clearTimeout(timer.current);
        timer.current = undefined;
        setCopione('pausa');
      },
      riprendi(): void {
        if (!coda.current.length || timer.current !== undefined) return;
        setCopione('scorre');
        avanti();
      },
      /** Esegue subito tutto ciò che resta. */
      concludi(): void {
        const resto = coda.current;
        ferma();
        for (const p of resto) p.fai();
      },
      /**
       * I passi che giocano `mosse` a partire da `fen`, una ogni `passoMs` (la prima dopo `primaMs`). `aOgni` riceve la mossa.
       */
      mosse(fen: string, mosse: readonly string[], passoMs: number, primaMs = passoMs, aOgni?: (uci: string) => void): Passo[] {
        let f = fen;
        return mosse.map((uci, i) => {
          const prima = f;
          const dopo = applicaUci(prima, uci);
          f = dopo;
          return { dopo: i === 0 ? primaMs : passoMs, fai: () => { suono(prima, uci); aOgni?.(uci); cambia({ fen: dopo, ultima: uci }); } };
        });
      },
    };
  });

  useEffect(() => () => regia.ferma(), [regia]);
  return { tavola, regia, copione };
}

export type Regia = ReturnType<typeof useRegista>['regia'];
