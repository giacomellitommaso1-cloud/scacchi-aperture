// «Botta e risposta» (SPEC_HUB 6.3): due persone, stesso schermo, una posizione a testa. Non riceve nessun archivio: non salva
// nulla e non conta per la serie. Chi sbaglia perde, ma il secondo risponde sempre alla sua: stesso numero di domande.
import { GARE } from '../core/params';
import { mossaLegale } from '../core/srs/giudizio';
import type { Giudizio } from '../core/srs/giudizio';
import type { CartaRepertorio } from './mazzo';
import { giudicaCarta } from './sfida';
import type { OpzioniSfida } from './sfida';

export type Giocatore = 0 | 1;
export interface EsitoTurno {
  carta: CartaRepertorio;
  risultato: Giudizio;
  giocata: string;
  giusta: string;
}
export interface FineBotta {
  /** `null` = nessun vincitore. */
  vincitore: Giocatore | null;
  motivo: 'errore' | 'senza-analisi' | 'contenuti' | 'chiusa';
}
/** `punti`: risposte buone di ciascuno. */
export type StatoBotta = { punti: [number, number] } & (
  | { fase: 'domanda'; turno: Giocatore; carta: CartaRepertorio }
  | { fase: 'esito'; turno: Giocatore; esito: EsitoTurno; ultima?: true }
  | ({ fase: 'finita' } & FineBotta)
);
export interface Botta {
  stato(): StatoBotta;
  iscrivi(ascolta: (s: StatoBotta) => void): () => void;
  /** Mossa di chi è di turno. Illegale, doppia o fuori fase = ignorata (`false`). */
  rispondi(uci: string): Promise<boolean>;
  avanti(): void;
  chiudi(): void;
}

export function creaBotta(o: {
  /** Da `sequenza`. */
  carte: Iterable<CartaRepertorio>;
  dati: OpzioniSfida['dati'];
  attesaDatiMs?: number;
}): Botta {
  const carte = o.carte[Symbol.iterator]();
  const punti: [number, number] = [0, 0];
  const senzaAnalisi = [0, 0];
  let turno: Giocatore = 0;
  let primoHaSbagliato = false;
  let carta!: CartaRepertorio;
  let lineaChiusa: number | undefined;
  let esito: EsitoTurno | null = null;
  let fine: FineBotta | null = null;
  let finita = false;
  let occupata = false;
  let ascoltatori: ((s: StatoBotta) => void)[] = [];

  const vista = (): StatoBotta => {
    const p: [number, number] = [...punti];
    if (finita) return { fase: 'finita', punti: p, ...fine! };
    if (esito) return { fase: 'esito', punti: p, turno, esito, ...(fine ? { ultima: true as const } : {}) };
    return { fase: 'domanda', punti: p, turno, carta };
  };
  const emetti = (): void => {
    const s = vista();
    for (const a of ascoltatori) a(s);
  };
  const pesca = (): boolean => {
    for (;;) {
      const p = carte.next();
      if (p.done) return false;
      if (p.value.linea !== undefined && p.value.linea === lineaChiusa) continue;
      carta = p.value;
      return true;
    }
  };
  const termina = (f: FineBotta): void => {
    fine ??= f;
    finita = true;
  };

  if (!pesca()) termina({ vincitore: null, motivo: 'contenuti' });

  return {
    stato: vista,
    iscrivi(a) {
      ascoltatori.push(a);
      return () => { ascoltatori = ascoltatori.filter((x) => x !== a); };
    },
    async rispondi(mossa) {
      if (finita || esito || occupata) return false;
      const uci = mossaLegale(carta.fen, mossa);
      if (uci === null) return false;
      occupata = true;
      try {
        const risultato = await giudicaCarta(carta, uci, { dati: o.dati, sogliaCp: GARE.sogliaCp, attesaDatiMs: o.attesaDatiMs });
        if (finita) return false;
        esito = { carta, risultato, giocata: uci, giusta: carta.uci };
        if (risultato === 'senza-analisi') {
          lineaChiusa = carta.linea;
          if (++senzaAnalisi[turno]! >= GARE.maxSenzaAnalisi) fine = { vincitore: null, motivo: 'senza-analisi' };
        } else {
          if (risultato !== 'sbagliata') punti[turno]++;
          const sbagliata = risultato === 'sbagliata';
          if (turno === 1 && sbagliata !== primoHaSbagliato) fine = { vincitore: sbagliata ? 0 : 1, motivo: 'errore' };
        }
        emetti();
        return true;
      } finally {
        occupata = false;
      }
    },
    avanti() {
      if (finita || !esito) return;
      if (fine) termina(fine);
      else {
        // `senza-analisi` non vale: lo stesso giocatore riceve un'altra posizione.
        if (esito.risultato !== 'senza-analisi') {
          if (turno === 0) primoHaSbagliato = esito.risultato === 'sbagliata';
          turno = turno === 0 ? 1 : 0;
        }
        esito = null;
        if (!pesca()) termina({ vincitore: null, motivo: 'contenuti' });
      }
      emetti();
    },
    chiudi() {
      if (finita) return;
      termina({ vincitore: null, motivo: 'chiusa' });
      emetti();
    },
  };
}
