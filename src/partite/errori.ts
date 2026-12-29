// «I miei errori» come esercizi (SPEC_ANALISI 5.2): quali proporre, come si salvano, come si giudica una risposta e quando
// ritornano. Scrive solo in `mistakes` e `answers`: mai in `cards` o `reviews` (una partita non è un ripasso).
// Regola n.1: un esercizio nasce solo da un «Errore grave» certo e con un motivo concreto; se un dato manca, niente esercizio.
import { caloDi, GAME_ANALYSIS, rigioca, valoreDa, valutaPartita } from '../core/analisi';
import { applicaUci, caricaPosizione, positionKey } from '../core/chess';
import { spiegaErrorePartita, type SpiegazionePartita } from '../core/explain/partita';
import type { Card, Color, Evaluation, ExtraAnswer, Mistake } from '../core/model';
import { createFsrsScheduler, gradeFor, type Scheduler } from '../core/srs';
import { endOfLocalDay, startOfLocalDay } from '../core/srs/day';
import { mossaLegale } from '../core/srs/giudizio';
import type { Motore } from '../engine';
import type { Storage } from '../storage';
import type { GameAnalysis, ImportedGame } from './tipi';

export interface ErroreProposto {
  /** `<colore>:<chiave di posizione>`: stessa posizione e colore = un solo esercizio. */
  id: string;
  gameId: string;
  ply: number;
  /** Posizione prima dell'errore. */
  fen: string;
  playedUci: string;
  before: Evaluation;
  after: Evaluation;
  calo: number;
  spiegazione: SpiegazionePartita;
}

type PartitaAnalizzata = Pick<ImportedGame, 'id' | 'moves' | 'result' | 'myColor'>;

/**
 * Gli errori da proporre («Vuoi allenare questi [n] errori?»), dal calo più grande. Il tetto di `maxMistakesPerGame` conta
 * anche gli esercizi già creati da questa partita. `esistenti` = `storage.mistakes.list()`. Non salva nulla.
 */
export function erroriDaProporre(
  partita: PartitaAnalizzata, analisi: GameAnalysis | undefined, esistenti: readonly Mistake[],
): ErroreProposto[] {
  if (!analisi || analisi.gameId !== partita.id) return [];
  const vivi = esistenti.filter((m) => !m.deleted);
  const liberi = GAME_ANALYSIS.maxMistakesPerGame - vivi.filter((m) => m.gameId === partita.id).length;
  if (liberi <= 0) return [];
  let r;
  try {
    r = rigioca(partita.moves);
  } catch {
    return [];
  }
  const { mosse } = valutaPartita({ moves: partita.moves, result: partita.result, positions: analisi.positions, rigiocata: r });
  const candidati = mosse
    .filter((m) => m.chi === partita.myColor && m.giudizio === 'errore-grave' && m.sicurezza === 'certo')
    .sort((a, b) => b.calo! - a.calo! || a.ply - b.ply);
  const presi = new Set(vivi.map((m) => m.id));
  const out: ErroreProposto[] = [];
  for (const m of candidati) {
    if (out.length >= liberi) break;
    // Senza la valutazione di una delle due posizioni (stallo sulla scacchiera) lo schema non ha che cosa salvare.
    if (!m.prima || !m.dopo || !m.prima.pvs[0]?.moves[0]) continue;
    const fen = r.fens[m.ply]!;
    const p = positionKey(fen);
    const id = `${m.chi}:${p}`;
    if (presi.has(id)) continue;
    const spiegazione = spiegaErrorePartita({
      p, uci: m.uci, prima: m.prima, dopo: m.dopo, chi: 'tu',
      ...(m.ply > 0 ? { precedente: { p: positionKey(r.fens[m.ply - 1]!), uci: partita.moves[m.ply - 1]! } } : {}),
    });
    if (!spiegazione.disponibile) continue;
    presi.add(id);
    out.push({ id, gameId: partita.id, ply: m.ply, fen, playedUci: m.uci, before: m.prima, after: m.dopo, calo: m.calo!, spiegazione });
  }
  return out;
}

/** I campi di ripasso che `Mistake` ha in comune con `Card`. */
const campiSrs = (c: Omit<Card, 'uci' | 'createdAt' | 'updatedAt' | 'deleted'>) => ({
  due: c.due, stability: c.stability, difficulty: c.difficulty, elapsed_days: c.elapsed_days, scheduled_days: c.scheduled_days,
  reps: c.reps, lapses: c.lapses, state: c.state, ...(c.last_review !== undefined ? { last_review: c.last_review } : {}),
});

/**
 * Crea gli esercizi che l'utente ha accettato (mai in automatico). Un esercizio che c'è già non si tocca (i progressi
 * restano); il tetto per partita si ricontrolla; partita eliminata nel frattempo = non si crea nulla.
 */
export async function creaEsercizi(
  storage: Pick<Storage, 'games' | 'mistakes'>, proposti: readonly ErroreProposto[],
  o: { now?: Date; scheduler?: Scheduler } = {},
): Promise<Mistake[]> {
  const now = o.now ?? new Date();
  const scheduler = o.scheduler ?? createFsrsScheduler();
  const creati: Mistake[] = [];
  for (const e of proposti) {
    const partita = await storage.games.get(e.gameId);
    if (!partita || partita.deleted) continue;
    const tutti = await storage.mistakes.list({ includeDeleted: true });
    const vecchio = tutti.find((m) => m.id === e.id);
    if (vecchio && !vecchio.deleted) continue;
    if (tutti.filter((m) => !m.deleted && m.gameId === e.gameId).length >= GAME_ANALYSIS.maxMistakesPerGame) continue;
    const srs = campiSrs(vecchio ?? scheduler.newCard(e.id, e.playedUci, now));
    creati.push(await storage.mistakes.put({
      id: e.id, gameId: e.gameId, ply: e.ply, playedUci: e.playedUci, before: e.before, after: e.after,
      ...srs, suspended: false, deleted: false,
    }));
  }
  return creati;
}

/** Ciò che serve per mostrare l'esercizio («Trova una mossa migliore»). `attesa` = prima scelta del motore. */
export function posizioneEsercizio(m: Pick<Mistake, 'id' | 'before'>): { fen: string; colore: Color; attesa: string } {
  return { colore: m.id[0] as Color, fen: `${m.id.slice(2)} 0 1`, attesa: m.before.pvs[0]!.moves[0]! };
}

export type EsitoRisposta =
  /** La prima scelta del motore. */
  | { esito: 'giusta' }
  /** «Va bene anche questa»: calo sotto 0,1. */
  | { esito: 'alternativa' }
  /** `prima` e `dopo` (stesso motore, profondità 18) servono a mostrare la linea e la spiegazione. Stallo: niente `dopo`. */
  | { esito: 'sbagliata'; prima: Evaluation; dopo?: Evaluation }
  /** «Non riesco a giudicarla»: nessun voto. */
  | { esito: 'non-giudicata' }
  | { esito: 'illegale' }
  | { esito: 'annullata' };

/** Non salva nulla. `motore: null` = solo la prima scelta e la mossa della partita si possono giudicare. */
export async function giudicaRisposta(o: {
  esercizio: Pick<Mistake, 'id' | 'playedUci' | 'before' | 'after'>;
  uci: string;
  motore: Pick<Motore, 'analizza' | 'annulla'> | null;
  ferma?: AbortSignal;
}): Promise<EsitoRisposta> {
  const { esercizio: m, motore, ferma } = o;
  const { fen, colore, attesa } = posizioneEsercizio(m);
  const uci = mossaLegale(fen, o.uci);
  if (!uci) return { esito: 'illegale' };
  if (uci === mossaLegale(fen, attesa)) return { esito: 'giusta' };
  if (uci === mossaLegale(fen, m.playedUci)) return { esito: 'sbagliata', prima: m.before, dopo: m.after };

  const fenDopo = applicaUci(fen, uci);
  const scacchiera = caricaPosizione(fenDopo);
  if (scacchiera.isCheckmate()) return { esito: 'alternativa' };
  if (ferma?.aborted) return { esito: 'annullata' };

  const annulla = () => motore?.annulla();
  ferma?.addEventListener('abort', annulla);
  try {
    const analizza = async (f: string): Promise<Evaluation | 'annullata' | null> => {
      if (!motore) return null;
      const e = await motore.analizza(f, {
        movetimeMs: GAME_ANALYSIS.deepMs, maxDepth: GAME_ANALYSIS.deepDepth, minDepth: GAME_ANALYSIS.deepDepth,
        totaleMs: GAME_ANALYSIS.deepMs + GAME_ANALYSIS.engineMarginMs,
      });
      if (ferma?.aborted || (e.tipo !== 'ok' && e.motivo === 'annullata')) return 'annullata';
      return e.tipo === 'ok' && e.evaluation.depth >= GAME_ANALYSIS.deepDepth ? e.evaluation : null;
    };
    let dopo: Evaluation | undefined;
    if (!scacchiera.isStalemate()) {
      const e = await analizza(fenDopo);
      if (e === 'annullata') return { esito: 'annullata' };
      if (!e) return { esito: 'non-giudicata' };
      dopo = e;
    }
    // Un giudizio confronta due analisi dello stesso motore: se è cambiato si rianalizza anche la posizione prima.
    let prima = m.before;
    if (dopo && dopo.src !== prima.src) {
      const e = await analizza(fen);
      if (e === 'annullata') return { esito: 'annullata' };
      if (!e || e.src !== dopo.src) return { esito: 'non-giudicata' };
      prima = e;
    }
    const a = valoreDa(prima);
    const b = dopo ? valoreDa(dopo) : { cp: 0 };
    if (!a || !b) return { esito: 'non-giudicata' };
    if (caloDi(a, b, colore) < GAME_ANALYSIS.inaccuracy) return { esito: 'alternativa' };
    return { esito: 'sbagliata', prima, ...(dopo ? { dopo } : {}) };
  } catch {
    return { esito: 'non-giudicata' };
  } finally {
    ferma?.removeEventListener('abort', annulla);
  }
}

export interface RispostaEsercizio {
  /** `Mistake.id`. */
  id: string;
  /** `mostrata` = l'utente ha chiesto la soluzione senza rispondere. */
  esito: 'giusta' | 'alternativa' | 'sbagliata' | 'mostrata';
  uci?: string;
  /** UUID della sessione. */
  run: string;
  ms: number;
  hintUsed?: boolean;
  now?: Date;
}

/**
 * Salva il voto (solo la prima risposta di una sessione a un esercizio). Restituisce l'esercizio aggiornato, o invariato se
 * la risposta non vale un voto; `undefined` se nel frattempo è stato eliminato: non si ricrea. «Non giudicata» non si passa.
 */
export async function registraRisposta(
  storage: Pick<Storage, 'mistakes' | 'answers'>, r: RispostaEsercizio, scheduler: Scheduler = createFsrsScheduler(),
): Promise<Mistake | undefined> {
  const m = await storage.mistakes.get(r.id);
  if (!m || m.deleted) return undefined;
  const gia = await storage.answers.list({ kind: 'errori' });
  if (gia.some((a) => a.run === r.run && a.item === r.id)) return m;

  const richiesta = r.now ?? new Date();
  // Orologio tornato indietro: il ripasso non può precedere il precedente.
  const now = m.last_review && Date.parse(m.last_review) > richiesta.getTime() ? new Date(m.last_review) : richiesta;
  const giusta = r.esito === 'giusta' || r.esito === 'alternativa';
  const voto = gradeFor({ correct: giusta, firstTry: true, hintUsed: r.hintUsed ?? false });
  const scheda: Card = {
    ...campiSrs(m), id: m.id, uci: m.playedUci, suspended: m.suspended,
    createdAt: m.createdAt, updatedAt: m.updatedAt, deleted: m.deleted,
  };
  const { card } = scheduler.review(scheda, voto, now);
  // Prima l'esercizio, poi il registro: un salvataggio a metà non deve perdere il progresso.
  const salvato = await storage.mistakes.put({ ...m, ...campiSrs(card) });
  const risposta: Omit<ExtraAnswer, 'id' | 'deviceId'> = {
    ts: richiesta.toISOString(), kind: 'errori', run: r.run, ref: m.gameId, item: m.id,
    result: r.esito === 'alternativa' ? 'equivalente' : r.esito, ms: Math.max(0, Math.round(r.ms)),
    ...(r.uci !== undefined ? { answerUci: r.uci } : {}),
  };
  await storage.answers.add(risposta);
  return salvato;
}

/**
 * «I tuoi errori» di oggi: gli esercizi in scadenza, dal più arretrato, al massimo `maxMistakesPerDay` al giorno contando
 * quelli già fatti oggi (fuori dal conteggio delle mosse nuove). `answers` = `storage.answers.list({ kind: 'errori' })`.
 */
export function erroriDiOggi(
  mistakes: readonly Mistake[], answers: readonly ExtraAnswer[], now: Date, timeZone: string,
): Mistake[] {
  const inizio = startOfLocalDay(now, timeZone).getTime();
  const fine = endOfLocalDay(now, timeZone).getTime();
  const fatti = new Set(
    answers.filter((a) => a.kind === 'errori' && Date.parse(a.ts) >= inizio && Date.parse(a.ts) < fine).map((a) => a.item),
  );
  return mistakes
    .filter((m) => !m.deleted && !m.suspended && !fatti.has(m.id) && Date.parse(m.due) < fine)
    .sort((a, b) => Date.parse(a.due) - Date.parse(b.due) || (a.id < b.id ? -1 : 1))
    .slice(0, Math.max(0, GAME_ANALYSIS.maxMistakesPerDay - fatti.size));
}
