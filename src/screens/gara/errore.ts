// Che cosa mostrare di un errore: tutto dai dati. Una posizione di repertorio usa la confutazione già preparata (`conf/`,
// `pos/`), senza motore; un puzzle usa la sua soluzione.
import { useEffect, useState } from 'preact/hooks';
import type { FrecciaScacchiera } from '../../board';
import { applicaUci } from '../../core/chess';
import type { Explanation, Level } from '../../core/model/types';
import { dati } from '../../data';
import { lessicoGiudizi as lessicoPuzzle, spiegaPuzzle } from '../../puzzles';
import type { EsitoSfida } from '../../sfida';
import { calcolaConfutazione } from '../../trainer';
import { fasciaDelNodo } from '../../trainer/indice';
import { lessicoGiudizi } from '../../trainer/lessico';

export interface ErroreSpiegato {
  /** Posizione mostrata. */
  fen: string;
  ultima?: string | undefined;
  freccia?: FrecciaScacchiera | undefined;
  /** Ciò che «Rivedi» fa vedere, mossa per mossa. */
  linea?: { fen: string; mosse: string[] } | undefined;
  spiegazione: Explanation | null;
  senzaAnalisi: boolean;
}

const freccia = (uci: string, tipo: FrecciaScacchiera['tipo']): FrecciaScacchiera => ({ da: uci.slice(0, 2), a: uci.slice(2, 4), tipo });

async function fascia(alberoId: string, key: string): Promise<Level> {
  const albero = await dati().albero(alberoId).catch(() => null);
  const nodo = albero?.nodes.findIndex((n) => n.key === key) ?? -1;
  return albero && nodo >= 0 ? fasciaDelNodo(albero, nodo) : 1;
}

async function spiega(e: EsitoSfida): Promise<ErroreSpiegato> {
  const { domanda } = e;
  const carta = domanda.carta;
  if (carta.tipo === 'puzzle') {
    // La posizione dell'errore con la mossa della soluzione; «Rivedi» mostra il resto della soluzione.
    let f = carta.puzzle.fen;
    const i = carta.puzzle.moves.findIndex((m) => {
      if (f === domanda.fen) return true;
      f = applicaUci(f, m);
      return false;
    });
    const mosse = i < 0 ? [e.giusta] : carta.puzzle.moves.slice(i);
    return {
      fen: domanda.fen, freccia: freccia(e.giusta, 'giusta'), linea: { fen: domanda.fen, mosse },
      spiegazione: spiegaPuzzle(carta.puzzle, lessicoPuzzle), senzaAnalisi: false,
    };
  }
  const c = await calcolaConfutazione({
    fen: domanda.fen, uci: e.giocata, giusta: e.giusta, level: await fascia(carta.alberoId, carta.key), dati: dati(), motore: null, lessico: lessicoGiudizi,
  });
  if (c.stato !== 'pronta') return { fen: domanda.fen, freccia: freccia(e.giusta, 'giusta'), spiegazione: null, senzaAnalisi: true };
  return {
    fen: c.fenDopo, ultima: e.giocata, freccia: freccia(c.linea[0]!, 'errore'), linea: { fen: c.fenDopo, mosse: c.linea },
    spiegazione: c.spiegazione, senzaAnalisi: false,
  };
}

/** `null` = in arrivo. */
export function useErrore(e: EsitoSfida): ErroreSpiegato | null {
  const [x, setX] = useState<ErroreSpiegato | null>(null);
  useEffect(() => {
    let vivo = true;
    const niente: ErroreSpiegato = { fen: e.domanda.fen, spiegazione: null, senzaAnalisi: true };
    spiega(e).catch(() => niente).then((r) => { if (vivo) setX(r); });
    return () => { vivo = false; };
  }, []);
  return x;
}
