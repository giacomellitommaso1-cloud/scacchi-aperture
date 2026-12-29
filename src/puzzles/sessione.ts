// Un puzzle sullo schermo (SPEC_PUZZLE_V2 2 e 4). Il tentativo si salva UNA volta sola, appena è deciso: al primo errore,
// all'aiuto, alla soluzione, oppure risolvendo tutto. Così una ricarica non toglie un errore e non regala né toglie punti.
import { aggiornaPunteggio, provvisorio } from '../core/punteggio';
import type { Color, Puzzle, PuzzleAttempt } from '../core/model';
import type { Storage } from '../storage';
import { giocaPuzzle, iniziaPuzzle, soluzioneDaMostrare } from './risoluzione';
import type { Risposta, StatoPuzzle } from './risoluzione';
import { punteggioAttuale, puzzleVistiInSfida, tentativiConPunteggio } from './storia';

export interface Variazione {
  /** Arrotondati, come si mostrano. */
  prima: number;
  dopo: number;
  delta: number;
  provvisorio: boolean;
}

export interface VistaSessione {
  puzzleId: string;
  fenIniziale: string;
  fen: string;
  lato: Color;
  errori: number;
  esito: StatoPuzzle['esito'];
  /** Deciso al primo errore o aiuto, o alla fine; `null` finché è ancora aperto. */
  riuscito: boolean | null;
  /** Falso: questo puzzle non muove il punteggio (scelta libera, prova, o già tentato). */
  conPunteggio: boolean;
  variazione: Variazione | null;
  /** Restano nascosti finché il puzzle non è finito. */
  temi: string[] | null;
  rating: number | null;
}

export interface SessionePuzzle {
  readonly puzzle: Puzzle;
  vista(): VistaSessione;
  gioca(uci: string): Promise<Risposta>;
  /** La casa del pezzo da muovere; conta come errore per il punteggio. `null` se il puzzle è finito. */
  aiuto(): Promise<string | null>;
  /** Chiude il puzzle e dà le mosse dalla posizione iniziale; se non era ancora deciso, è sbagliato. */
  soluzione(): Promise<{ fen: string; mosse: string[] }>;
}

export interface OpzioniSessione {
  /** Vero solo per «Risolvi». */
  conPunteggio: boolean;
  now?: () => Date;
}

/** `null` se la soluzione del puzzle non è legale. Se un salvataggio fallisce la promessa è rifiutata e la sessione non avanza. */
export async function creaSessione(archivio: Pick<Storage, 'puzzleAttempts' | 'profile'> & Partial<Pick<Storage, 'answers'>>, puzzle: Puzzle, o: OpzioniSessione): Promise<SessionePuzzle | null> {
  const iniziale = iniziaPuzzle(puzzle);
  if (!iniziale) return null;
  let stato: StatoPuzzle = iniziale;
  const now = o.now ?? (() => new Date());
  const inizio = now().getTime();
  const nuovo = !(await archivio.puzzleAttempts.list({ includeDeleted: true })).some((t) => t.puzzleId === puzzle.id)
    // Visto in una sfida: niente punteggio, altrimenti premierebbe la memoria.
    && !puzzleVistiInSfida(await archivio.answers?.list({ kind: 'sfida' }) ?? []).has(puzzle.id);
  let conPunteggio = o.conPunteggio && nuovo;
  let riuscito: boolean | null = null;
  let variazione: Variazione | null = null;

  async function decidi(risolto: boolean): Promise<void> {
    if (riuscito !== null) return;
    const tutti = await archivio.puzzleAttempts.list({ includeDeleted: true });
    // Ricontrollo: un'altra scheda del browser può averlo già registrato.
    const punta = conPunteggio && !tutti.some((t) => t.puzzleId === puzzle.id);
    const adesso = now();
    let ts = adesso.getTime();
    let score: PuzzleAttempt['score'];
    let v: Variazione | null = null;
    if (punta) {
      const partenza = (await archivio.profile.get())?.puzzleStart;
      const prima = punteggioAttuale(tutti, partenza);
      score = aggiornaPunteggio({ r: prima.r, rd: prima.rd, vol: prima.vol }, [{ r: puzzle.rating, rd: puzzle.rd, esito: risolto ? 1 : 0 }]);
      v = { prima: Math.round(prima.r), dopo: Math.round(score.r), delta: Math.round(score.r) - Math.round(prima.r), provvisorio: provvisorio(score) };
      // L'ordine della storia è quello del tempo: regge anche se l'orologio del dispositivo torna indietro.
      const ultimo = tentativiConPunteggio(tutti).at(-1);
      if (ultimo) ts = Math.max(ts, Date.parse(ultimo.ts) + 1);
    }
    await archivio.puzzleAttempts.put({
      id: crypto.randomUUID(),
      puzzleId: puzzle.id,
      ts: new Date(ts).toISOString(),
      solved: risolto,
      firstTry: risolto,
      ms: Math.max(0, Math.round(adesso.getTime() - inizio)),
      themes: [...puzzle.themes],
      puzzleRating: puzzle.rating,
      ...(score ? { score } : {}),
    });
    conPunteggio = punta;
    riuscito = risolto;
    variazione = v;
  }

  // Le chiamate vanno in fila: un doppio tocco non salva due volte.
  let coda: Promise<unknown> = Promise.resolve();
  const inFila = <T>(fn: () => Promise<T>): Promise<T> => {
    const r = coda.then(fn);
    coda = r.catch(() => undefined);
    return r;
  };

  return {
    puzzle,
    vista: () => {
      const finito = stato.esito !== 'in-corso';
      return {
        puzzleId: puzzle.id, fenIniziale: stato.fenIniziale, fen: stato.fen, lato: stato.lato, errori: stato.errori, esito: stato.esito,
        riuscito, conPunteggio, variazione,
        temi: finito ? [...puzzle.themes] : null,
        rating: finito ? puzzle.rating : null,
      };
    },
    gioca: (uci) => inFila(async () => {
      const r = giocaPuzzle(stato, uci);
      if (r.tipo === 'illegale') return r;
      if (r.tipo === 'sbagliata' || r.tipo === 'fallito') await decidi(false);
      else if (r.tipo === 'risolto') await decidi(true);
      stato = r.stato;
      return r;
    }),
    aiuto: () => inFila(async () => {
      if (stato.esito !== 'in-corso') return null;
      await decidi(false);
      return stato.soluzione[stato.passo]!.slice(0, 2);
    }),
    soluzione: () => inFila(async () => {
      if (stato.esito === 'in-corso') {
        await decidi(false);
        stato = { ...stato, esito: 'fallito' };
      }
      return soluzioneDaMostrare(stato);
    }),
  };
}
