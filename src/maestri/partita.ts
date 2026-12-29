// Una partita di «Indovina la mossa»: stato senza DOM, con ripresa. Scrive SOLO in `answers`.
import { giudicaIndovina } from '../core/maestri';
import type { EsitoIndovina, Punti } from '../core/maestri';
import { applicaUci } from '../core/chess';
import type { Color, ExtraAnswer, GuessGame, GuessQuestion } from '../core/model/types';
import { mossaLegale } from '../core/srs/giudizio';
import type { Storage } from '../storage';
import { conta } from './catalogo';
import type { Conteggio } from './catalogo';

export interface Posizione {
  /** 1-based. */
  numero: number;
  totale: number;
  ply: number;
  fen: string;
  lato: Color;
  /** Le mosse già giocate: la schermata fa scorrere quelle tra una domanda e l'altra. */
  mosse: string[];
}
export interface EsitoMossa extends Posizione {
  risultato: EsitoIndovina | 'mostrata';
  /** La mia mossa; assente con «Mostra la mossa». */
  giocata?: string;
  /** La mossa della partita. */
  partita: string;
  righe?: { tua: Punti; partita: Punti };
}
export interface RiepilogoIndovina extends Conteggio {
  senzaAnalisi: number;
  /** Le posizioni con mossa peggiore, per «Rivedi». */
  daRivedere: EsitoMossa[];
  vincitore: Color;
  /** La partita intera. */
  mosse: string[];
}
export type StatoIndovina =
  | ({ fase: 'domanda' } & Posizione)
  /** `avviso`: risposta non salvata. */
  | ({ fase: 'esito'; avviso?: string } & EsitoMossa)
  | { fase: 'finita'; riepilogo: RiepilogoIndovina };

export interface Indovina {
  readonly run: string;
  stato(): StatoIndovina;
  /** Mossa illegale, o non è il momento (anche un doppio tocco) = `null`. */
  rispondi(uci: string): Promise<StatoIndovina | null>;
  /** «Mostra la mossa». */
  mostra(): Promise<StatoIndovina | null>;
  /** Dall'esito alla domanda successiva o alla fine. */
  avanti(): StatoIndovina;
}

export interface OpzioniIndovina {
  partita: GuessGame;
  storage: { answers: Pick<Storage['answers'], 'add' | 'list'> };
  /** Da `partitaAMeta` per riprendere; assente = partita nuova. */
  run?: string;
  now?: () => Date;
}

interface Domanda extends Posizione {
  dati: GuessQuestion;
}

/** `null` se la partita nei dati non sta in piedi (mossa illegale, domanda fuori posto, nessuna domanda). */
function domande(g: GuessGame): Domanda[] | null {
  const out: Domanda[] = [];
  let fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  let ply = 0;
  try {
    for (const q of g.questions) {
      if (q.ply < ply || q.ply >= g.moves.length || q.ply % 2 !== (g.winner === 'w' ? 0 : 1)) return null;
      for (; ply < q.ply; ply++) fen = applicaUci(fen, g.moves[ply]!);
      applicaUci(fen, g.moves[ply]!);
      if (out.at(-1)?.ply === q.ply) return null;
      out.push({ numero: out.length + 1, totale: g.questions.length, ply, fen, lato: g.winner, mosse: g.moves.slice(0, ply), dati: q });
    }
  } catch {
    return null;
  }
  return out.length > 0 ? out : null;
}

export async function creaIndovina(o: OpzioniIndovina): Promise<Indovina | null> {
  const g = o.partita;
  const tutte = domande(g);
  if (!tutte) return null;
  const now = o.now ?? (() => new Date());
  const run = o.run ?? crypto.randomUUID();
  const gia = new Map<string, ExtraAnswer>(
    o.run === undefined ? [] : (await o.storage.answers.list({ kind: 'maestri', ref: g.id })).filter((a) => a.run === run).map((a) => [a.item, a]),
  );

  const esitoDi = (d: Domanda, risultato: EsitoMossa['risultato'], salvata?: string): EsitoMossa => {
    const { dati, ...posizione } = d;
    const partita = g.moves[d.ply]!;
    // Una risposta salvata può non essere più legale (backup alterato, dati cambiati): allora resta solo il risultato.
    const giocata = salvata === undefined ? undefined : mossaLegale(d.fen, salvata) ?? undefined;
    const righe = giocata === undefined ? undefined : giudicaIndovina({ fen: d.fen, uci: giocata, partita, domanda: dati }).righe;
    return { ...posizione, risultato, partita, ...(giocata !== undefined ? { giocata } : {}), ...(righe ? { righe } : {}) };
  };
  // Ciò che è già stato risposto resta com'è stato salvato.
  const esiti: EsitoMossa[] = tutte.flatMap((d) => {
    const a = gia.get(String(d.ply));
    // `vicina` è dei minigiochi: qui non si scrive mai.
    return a && a.result !== 'vicina' ? [esitoDi(d, a.result, a.answerUci)] : [];
  });
  const fatte = new Set(esiti.map((e) => e.ply));
  const daFare = tutte.filter((d) => !fatte.has(d.ply));

  let indice = 0;
  let esito: EsitoMossa | null = null;
  let avviso: string | undefined;
  let occupata = false;
  let uscita = now().getTime();

  const riepilogo = (): RiepilogoIndovina => {
    const risposte = esiti.map((e) => ({ result: e.risultato }));
    return {
      ...conta(risposte),
      senzaAnalisi: risposte.filter((r) => r.result === 'senza-analisi').length,
      daRivedere: esiti.filter((e) => e.risultato === 'sbagliata').sort((a, b) => a.ply - b.ply),
      vincitore: g.winner,
      mosse: [...g.moves],
    };
  };
  const stato = (): StatoIndovina => {
    if (esito) return { fase: 'esito', ...esito, ...(avviso ? { avviso } : {}) };
    const d = daFare[indice];
    if (!d) return { fase: 'finita', riepilogo: riepilogo() };
    const { dati: _dati, ...posizione } = d;
    return { fase: 'domanda', ...posizione };
  };

  /** `mossa` assente = «Mostra la mossa». */
  async function chiudi(mossa?: string): Promise<StatoIndovina | null> {
    const d = daFare[indice];
    if (!d || esito || occupata) return null;
    let uci: string | undefined;
    if (mossa !== undefined) {
      const legale = mossaLegale(d.fen, mossa);
      if (legale === null) return null;
      uci = legale;
    }
    occupata = true;
    try {
      const risultato = uci === undefined ? 'mostrata' : giudicaIndovina({ fen: d.fen, uci, partita: g.moves[d.ply]!, domanda: d.dati }).risultato;
      const e = esitoDi(d, risultato, uci);
      const adesso = now();
      try {
        await o.storage.answers.add({
          ts: adesso.toISOString(), kind: 'maestri', run, ref: g.id, item: String(d.ply), result: risultato,
          ms: Math.max(0, Math.round(adesso.getTime() - uscita)), ...(uci !== undefined ? { answerUci: uci } : {}),
        });
      } catch (x) {
        avviso = x instanceof Error && x.name === 'StorageError' ? x.message : 'Risposta non salvata.';
      }
      esiti.push(e);
      esito = e;
    } finally {
      occupata = false;
    }
    return stato();
  }

  return {
    run,
    stato,
    rispondi: (uci) => chiudi(uci),
    mostra: () => chiudi(),
    avanti() {
      if (esito) {
        esito = null;
        avviso = undefined;
        indice++;
        uscita = now().getTime();
      }
      return stato();
    },
  };
}
