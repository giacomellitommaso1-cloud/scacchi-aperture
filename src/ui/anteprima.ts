// Collega il pannello delle spiegazioni alla scacchiera: toccando un chip la linea si anima sulla scacchiera
// (`lineaDaMostrare` di `src/ui/Scacchiera.tsx`); «Ripristina» riporta la posizione di partenza.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { LineaScacchiera, ProprietaScacchiera } from '../board';
import { apriStrato } from './indietro';

export interface LineaDaMostrare {
  /** FEN da cui parte la linea. */
  fen: string;
  /** Mosse in UCI. */
  mosse: string[];
}

/**
 * `proprieta` si distribuisce sulla scacchiera (`<Scacchiera fen={...} {...proprieta} />`: `fen` è già dentro).
 * `fenBase` è la posizione normale della schermata.
 */
export function useAnteprimaLinea(fenBase: string) {
  const [fen, setFen] = useState(fenBase);
  const [linea, setLinea] = useState<LineaScacchiera | undefined>();
  const contatore = useRef(0);

  const ripristina = useCallback(() => {
    setLinea(undefined);
    setFen(fenBase);
  }, [fenBase]);

  // Posizione di base nuova (es. un'altra mossa): si torna a lei.
  useEffect(() => { ripristina(); }, [ripristina]);

  const mostra = useCallback((l: LineaDaMostrare) => {
    contatore.current += 1;
    setFen(l.fen);
    setLinea({ id: contatore.current, mosse: l.mosse });
  }, []);

  const attiva = linea !== undefined;
  // Con un'anteprima aperta il tasto Indietro torna alla posizione di partenza, senza lasciare la pagina.
  const chiudi = useRef(ripristina);
  chiudi.current = ripristina;
  useLayoutEffect(() => (attiva ? apriStrato(() => chiudi.current()) : undefined), [attiva]);

  const proprieta: Pick<ProprietaScacchiera, 'fen' | 'lineaDaMostrare' | 'onPassoLinea'> = {
    fen,
    lineaDaMostrare: linea,
    // La `fen` resta la fonte di verità: segue i passi, così la scacchiera si ferma sull'ultima posizione.
    onPassoLinea: (_i, _uci, f) => setFen(f),
  };
  return { proprieta, mostra, ripristina, attiva };
}
