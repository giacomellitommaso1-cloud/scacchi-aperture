// Che cosa mostrare di un errore: tutto dai dati. Una posizione di repertorio usa la confutazione già preparata (`conf/`,
// `pos/`), senza motore; un puzzle usa la sua soluzione. La freccia e la frase del maestro dicono la stessa cosa.
import { useEffect, useState } from 'preact/hooks';
import type { FrecciaScacchiera } from '../../board';
import { applicaUci, positionKey } from '../../core/chess';
import type { Explanation, Level } from '../../core/model/types';
import { dati } from '../../data';
import { lessicoGiudizi as lessicoPuzzle, spiegaPuzzle } from '../../puzzles';
import type { EsitoSfida } from '../../sfida';
import { calcolaConfutazione } from '../../trainer';
import { fasciaDelNodo } from '../../trainer/indice';
import { lessicoGiudizi } from '../../trainer/lessico';
import { primaFrase, segmentiDaMarkup, type Segmento } from '../../ui/spiegazioni';
import { fraseBreve } from '../allenamento/frase';

/** Una posizione della linea da scorrere. */
export interface Passo {
  fen: string;
  ultima?: string | undefined;
  freccia?: FrecciaScacchiera | undefined;
}

export interface ErroreSpiegato {
  /** Il primo passo è la posizione dell'errore, con la mossa da trovare. */
  passi: Passo[];
  /** Il passo di cui parla la frase: è quello che si vede all'inizio. */
  inizio: number;
  spiegazione: Explanation | null;
  senzaAnalisi: boolean;
}

const freccia = (uci: string, tipo: FrecciaScacchiera['tipo']): FrecciaScacchiera => ({ da: uci.slice(0, 2), a: uci.slice(2, 4), tipo });

/** I passi di una linea: la posizione di partenza e quella dopo ogni mossa (fino alla prima illegale). */
export function passiDi(fen: string, mosse: readonly string[]): Passo[] {
  const passi: Passo[] = [{ fen }];
  try {
    for (const m of mosse) passi.push({ fen: applicaUci(passi.at(-1)!.fen, m), ultima: m });
  } catch { /* la linea si ferma qui */ }
  return passi;
}

/** Le linee citate da ciò che il maestro dice per primo: la frase breve, o la prima frase del testo. */
export function mosseDette(x: Explanation): Extract<Segmento, { tipo: 'linea' }>[] {
  const breve = fraseBreve(x);
  const paragrafi = segmentiDaMarkup(breve ?? x.base, x.pos, x.move);
  if (!paragrafi) return [];
  const segmenti = breve === undefined ? primaFrase(paragrafi) : paragrafi.flatMap((p) => p.segmenti);
  return segmenti.flatMap((s) => (s.tipo === 'linea' ? [s] : []));
}

/**
 * Un mio errore con la sua confutazione. La frase che propone una mossa al posto della mia: posizione dell'errore, freccia
 * verde su quella mossa. La frase che dice che cosa mi succede: posizione dopo la mia mossa, freccia rossa sulla risposta.
 */
export function vistaErrore(o: {
  fen: string; giocata: string; giusta: string; confutazione: readonly string[]; spiegazione: Explanation | null;
}): Pick<ErroreSpiegato, 'passi' | 'inizio'> {
  const passi = passiDi(o.fen, [o.giocata, ...o.confutazione]);
  const dette = o.spiegazione ? mosseDette(o.spiegazione) : [];
  const qui = positionKey(o.fen);
  const dopo = passi[1] ? positionKey(passi[1].fen) : undefined;
  const proposta = dette.find((l) => positionKey(l.fen) === qui && l.mosse[0]!.uci !== o.giocata)?.mosse[0]!.uci;
  const risposta = dette.find((l) => positionKey(l.fen) === dopo)?.mosse[0]!.uci;
  const miaDetta = dette.some((l) => l.mosse[0]!.uci === o.giocata);
  passi[0]!.freccia = freccia(proposta ?? o.giusta, 'giusta');
  const punizione = risposta ?? o.confutazione[0];
  if (passi[1] && punizione) passi[1].freccia = freccia(punizione, 'errore');
  return { passi, inizio: passi[1] && proposta === undefined && (risposta !== undefined || miaDetta) ? 1 : 0 };
}

async function fascia(alberoId: string, key: string): Promise<Level> {
  const albero = await dati().albero(alberoId).catch(() => null);
  const nodo = albero?.nodes.findIndex((n) => n.key === key) ?? -1;
  return albero && nodo >= 0 ? fasciaDelNodo(albero, nodo) : 1;
}

/** La posizione dell'errore con la sola mossa da trovare: quando non c'è una linea da mostrare. */
const solaGiusta = (e: EsitoSfida, mosse: readonly string[] = []): Pick<ErroreSpiegato, 'passi' | 'inizio'> => {
  const passi = passiDi(e.domanda.fen, mosse);
  passi[0]!.freccia = freccia(e.giusta, 'giusta');
  return { passi, inizio: 0 };
};

export async function spiega(e: EsitoSfida): Promise<ErroreSpiegato> {
  const { domanda } = e;
  const carta = domanda.carta;
  if (carta.tipo === 'puzzle') {
    // La posizione dell'errore con la mossa della soluzione; le frecce scorrono il resto della soluzione.
    let f = carta.puzzle.fen;
    const i = carta.puzzle.moves.findIndex((m) => {
      if (f === domanda.fen) return true;
      f = applicaUci(f, m);
      return false;
    });
    return { ...solaGiusta(e, i < 0 ? [e.giusta] : carta.puzzle.moves.slice(i)), spiegazione: spiegaPuzzle(carta.puzzle, lessicoPuzzle), senzaAnalisi: false };
  }
  const c = await calcolaConfutazione({
    fen: domanda.fen, uci: e.giocata, giusta: e.giusta, level: await fascia(carta.alberoId, carta.key), dati: dati(), motore: null, lessico: lessicoGiudizi,
  });
  if (c.stato !== 'pronta') return { ...solaGiusta(e), spiegazione: null, senzaAnalisi: true };
  return {
    ...vistaErrore({ fen: domanda.fen, giocata: e.giocata, giusta: e.giusta, confutazione: c.linea, spiegazione: c.spiegazione }),
    spiegazione: c.spiegazione, senzaAnalisi: false,
  };
}

/** `null` = in arrivo. */
export function useErrore(e: EsitoSfida): ErroreSpiegato | null {
  const [x, setX] = useState<ErroreSpiegato | null>(null);
  useEffect(() => {
    let vivo = true;
    const niente: ErroreSpiegato = { ...solaGiusta(e), spiegazione: null, senzaAnalisi: true };
    spiega(e).catch(() => niente).then((r) => { if (vivo) setX(r); });
    return () => { vivo = false; };
  }, []);
  return x;
}
