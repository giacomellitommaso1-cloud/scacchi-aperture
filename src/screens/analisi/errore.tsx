// Il maestro su un errore mio: che cosa dice in vista e che cosa apre «Di più». La stessa cosa in Analisi e in «I tuoi
// errori». Testi solo da fatti verificati o dai dati pubblicati; senza un motivo certo si mostra la linea e si dice.
import type { ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { applicaUci, uciToSan } from '../../core/chess';
import { sideToMove } from '../../core/repertoire/score';
import type { SpiegazionePartita } from '../../core/explain/partita';
import type { Evaluation, Explanation } from '../../core/model/types';
import { dati } from '../../data';
import { testo, type ChiaveTesto } from '../../testi';
import { MossaSan } from '../../ui/MossaSan';
import { descriviSan, type Notazione } from '../../ui/notazione';
import type { DatiSpiegazione } from '../../ui/spiegazioni';
import { fraseBreve, testoSpiegazione } from '../allenamento/frase';

/** Una frase con la mossa al posto di `{mossa}`, disegnata nella notazione scelta. */
export function ConMossa({ chiave, fen, uci, notazione }: { chiave: ChiaveTesto; fen: string; uci: string; notazione: Notazione }) {
  const [prima, dopo] = testo(chiave, { mossa: '\u0000' }).split('\u0000');
  const san = uciToSan(fen, uci);
  return <>{prima}<span aria-hidden="true"><MossaSan san={san} notazione={notazione} /></span><span class="solo-lettori">{descriviSan(san)}</span>{dopo}</>;
}

/**
 * Il testo pubblicato vale solo per chi ha mosso: la confutazione («La tua mossa … è un errore») per un errore mio,
 * `errore-avversario` per uno suo. `you`, se c'è, è il colore a cui il testo dà del «tu»: deve essere il mio.
 */
export function eDiChiHaMosso(e: Explanation, pos: string, mia: boolean): boolean {
  const chiMuove = sideToMove(pos);
  const mio = mia ? chiMuove : chiMuove === 'w' ? 'b' : 'w';
  return e.type === (mia ? 'confutazione' : 'errore-avversario') && (e.you === undefined || e.you === mio);
}

/** La spiegazione già pubblicata per un errore certo: viene prima di quella dal vivo (SPEC_ANALISI 4). */
export function usePubblicata(pos: string | undefined, uci: string | undefined, mia: boolean): Explanation | null {
  const [x, setX] = useState<{ per: string; e: Explanation } | null>(null);
  const per = `${pos} ${uci} ${mia}`;
  useEffect(() => {
    if (!pos || !uci) return;
    let vivo = true;
    dati().posizione(pos).then((r) => {
      const e = r?.explanations?.[uci];
      if (vivo && e && eDiChiHaMosso(e, pos, mia)) setX({ per, e });
    }, () => undefined);
    return () => { vivo = false; };
  }, [per]);
  return x?.per === per ? x.e : null;
}

export interface MaestroErrore {
  frase: ComponentChildren;
  /** Ciò che apre «Di più»; `null` = mancano i dati. */
  spiegazione: DatiSpiegazione | null;
  /** La frase da ripetere intera in cima al foglio (quando non è già il testo base). */
  fraseFoglio: ComponentChildren;
}

/** La linea del motore da mostrare: solo se è tutta legale e comincia con una mossa diversa da quella giocata. */
function lineaForte(fen: string, prima: Evaluation | undefined, uci: string): string[] {
  const linea = prima?.pvs[0]?.moves.slice(0, 4) ?? [];
  if (linea[0] === uci) return [];
  try {
    linea.reduce(applicaUci, fen);
    return linea;
  } catch {
    return [];
  }
}

export function maestroErrore(o: {
  /** Chiave della posizione prima dell'errore. */
  pos: string;
  /** La mossa giocata in partita. */
  uci: string;
  prima: Evaluation | undefined;
  spiegazione: SpiegazionePartita;
  pubblicata: Explanation | null;
  notazione: Notazione;
}): MaestroErrore {
  const { pos, uci, spiegazione: s, notazione } = o;
  const x = o.pubblicata ?? (s.disponibile ? ({ pos, move: uci, base: s.base, deep: s.deep, ...(s.frase ? { frase: s.frase } : {}) } as Explanation) : null);
  const detto = x ? testoSpiegazione(x, notazione) : null;
  if (x && detto) return { frase: detto, spiegazione: x, fraseFoglio: fraseBreve(x) ? detto : undefined };
  const fen = `${pos} 0 1`;
  const linea = lineaForte(fen, o.prima, uci);
  if (!linea.length) return { frase: testo('stato.spiegazioneMancante'), spiegazione: null, fraseFoglio: undefined };
  const frase = <ConMossa chiave="analisi.piuForte" fen={fen} uci={linea[0]!} notazione={notazione} />;
  return {
    frase,
    spiegazione: { pos, move: uci, base: `${testo('analisi.rispostaForte')} [[l:P:${linea.join(' ')}]]. ${testo('analisi.senzaMotivo')}`, deep: '' },
    fraseFoglio: frase,
  };
}
