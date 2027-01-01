// La sfida del giorno (SPEC_HUB 5): tre puzzle e due posizioni da valutare, uguali per tutti, dalle edizioni congelate di
// `public/data/giochi/giorno-<lettera>.json.gz`. Il giorno è quello locale preso all'apertura: la mezzanotte non interrompe
// la partita. Un risultato al giorno; chi esce riprende dalla prima domanda senza risposta. Scrive solo in `answers` e, alla
// quinta risposta, un `Run`: niente punteggio dei puzzle, niente `cards`, niente `reviews`.
// Regola n.1: un giorno con una domanda che non torna non si gioca («non disponibile»), non si rimpiazza niente.
import { applicaUci, positionKey } from '../core/chess/chess';
import { casuale32, mescola } from '../core/caso';
import { fnv1a32 } from '../core/model/bucket';
import type { DomandaGiorno, ExtraAnswer, FileGiorno, Puzzle, Run } from '../core/model/types';
import { VALUTA } from '../core/params';
import { giocaPuzzle, iniziaPuzzle, soluzioneDaMostrare } from '../puzzles/risoluzione';
import type { StatoPuzzle } from '../puzzles/risoluzione';
import type { SessionePuzzle } from '../puzzles/sessione';
import type { Storage } from '../storage';
import { delGiorno, risultatoDel } from './giorno-stato';
import { classeValuta } from './valuta';

export * from './giorno-stato';

export const DOMANDE_GIORNO = 5;
export type SegnoGiorno = 'g' | 'v' | 'x' | 'n';
export type RisultatoGiorno = 'giusta' | 'vicina' | 'sbagliata' | 'mostrata';

const SEGNI: Record<RisultatoGiorno, SegnoGiorno> = { giusta: 'g', vicina: 'v', sbagliata: 'x', mostrata: 'x' };
const SPUNTE: Record<SegnoGiorno, string> = { g: '✓', v: '≈', x: '✗', n: '–' };

const giorniDa = (dal: string, giorno: string): number =>
  (Date.parse(`${giorno}T00:00:00Z`) - Date.parse(`${dal}T00:00:00Z`)) / 86_400_000;

/** L'edizione con `dal` più recente non dopo il giorno; `null` = nessuna è ancora cominciata. */
export function edizionePer(files: readonly FileGiorno[], giorno: string): FileGiorno | null {
  return files.filter((f) => f.dal <= giorno).sort((a, b) => (a.dal < b.dal ? 1 : a.dal > b.dal ? -1 : 0))[0] ?? null;
}

/** Quale elenco di domande tocca a quel giorno: finiti i giorni si ricomincia in un altro ordine. */
export function indiceDelGiorno(edizione: string, quanti: number, n: number): number {
  const ordine = mescola(Array.from({ length: quanti }, (_, i) => i), casuale32(fnv1a32(`${edizione}:${Math.floor(n / quanti)}`)));
  return ordine[n % quanti]!;
}

function legale(fen: string, linea: readonly string[]): boolean {
  try {
    linea.reduce((f, m) => applicaUci(f, m), fen);
    return linea.length > 0;
  } catch {
    return false;
  }
}

function domandaBuona(d: DomandaGiorno | undefined): boolean {
  try {
    if (d?.tipo === 'puzzle') {
      const { id, rating, themes } = d.puzzle;
      // Temi e punteggio si mostrano alla fine: senza, la schermata si romperebbe a partita cominciata.
      return typeof id === 'string' && Number.isFinite(rating) && Array.isArray(themes) && themes.every((t) => typeof t === 'string') &&
        iniziaPuzzle(d.puzzle) !== null;
    }
    if (d?.tipo !== 'valuta') return false;
    const p = d.posizione;
    return Number.isInteger(p.cp) && Number.isInteger(p.depth) && p.depth >= VALUTA.profonditaMin && typeof p.src === 'string' &&
      p.src !== '' && classeValuta(p.cp) === p.classe && positionKey(`${p.key} 0 1`) === p.key && legale(`${p.key} 0 1`, p.linea);
  } catch {
    return false;
  }
}

/** Le cinque domande del giorno; `null` = il giorno è fuori dall'edizione o una domanda non è usabile. */
export function domandeDelGiorno(file: FileGiorno, giorno: string): DomandaGiorno[] | null {
  const n = giorniDa(file.dal, giorno);
  if (!Number.isInteger(n) || n < 0 || file.giorni.length === 0) return null;
  const domande = file.giorni[indiceDelGiorno(file.edizione, file.giorni.length, n)];
  return Array.isArray(domande) && domande.length === DOMANDE_GIORNO && domande.every(domandaBuona) ? domande : null;
}

/**
 * La sfida di quel giorno si può proporre: c'è già il risultato, oppure le cinque domande dell'edizione che le tocca
 * (quella della partita cominciata, altrimenti la più recente non dopo il giorno) sono tutte usabili.
 */
export function sfidaDaMostrare(files: readonly FileGiorno[], giorno: string, runs: readonly Run[], answers: readonly ExtraAnswer[]): boolean {
  if (risultatoDel(runs, giorno)) return true;
  const lettera = answers.find((a) => a.kind === 'giorno' && delGiorno(a.ref, giorno))?.ref!.split(':')[0];
  const file = lettera ? files.find((f) => f.edizione === lettera) : edizionePer(files, giorno);
  return !!file && domandeDelGiorno(file, giorno) !== null;
}

/** La voce di `answers.item`: posto (da 1), tipo, identificativo. */
export const vociGiorno = (domande: readonly DomandaGiorno[]): string[] =>
  domande.map((d, i) => (d.tipo === 'puzzle' ? `${i + 1}:p:${d.puzzle.id}` : `${i + 1}:v:${d.posizione.key}`));

/** Senza mosse, senza soluzioni, senza nomi. Le parole le passa la schermata, già nella sua lingua. */
export function testoCondivisione(o: { titolo: string; segni: readonly SegnoGiorno[]; punti: string; indirizzo: string }): string {
  return [o.titolo, `${o.segni.map((s) => SPUNTE[s]).join(' ')}${o.segni.length ? '   ' : ''}${o.punti}`, o.indirizzo].join('\n');
}

/**
 * Il puzzle della sfida con la forma che la schermata «Puzzle» si aspetta: un tentativo solo (il primo errore lo chiude),
 * nessun aiuto, nessun punteggio. `decidi` è chiamata una volta sola, appena l'esito è certo.
 */
export function sessionePuzzleGiorno(puzzle: Puzzle, decidi: (r: RisultatoGiorno, uci?: string) => void): SessionePuzzle | null {
  const iniziale = iniziaPuzzle(puzzle);
  if (!iniziale) return null;
  let stato: StatoPuzzle = iniziale;
  let riuscito: boolean | null = null;
  const chiudi = (r: RisultatoGiorno, uci?: string): void => {
    if (riuscito !== null) return;
    riuscito = r === 'giusta';
    decidi(r, uci);
  };
  return {
    puzzle,
    vista: () => {
      const finito = stato.esito !== 'in-corso';
      return {
        puzzleId: puzzle.id, fenIniziale: stato.fenIniziale, fen: stato.fen, lato: stato.lato, errori: stato.errori, esito: stato.esito,
        riuscito, conPunteggio: false, variazione: null, temi: finito ? [...puzzle.themes] : null, rating: finito ? puzzle.rating : null,
      };
    },
    gioca: async (uci) => {
      const r = giocaPuzzle(stato, uci);
      if (r.tipo === 'illegale') return r;
      if (r.tipo === 'sbagliata' || r.tipo === 'fallito') {
        stato = { ...r.stato, esito: 'fallito' };
        chiudi('sbagliata', uci);
        return { tipo: 'fallito', stato };
      }
      stato = r.stato;
      if (r.tipo === 'risolto') chiudi('giusta', uci);
      return r;
    },
    aiuto: async () => null,
    soluzione: async () => {
      if (stato.esito === 'in-corso') {
        stato = { ...stato, esito: 'fallito' };
        chiudi('mostrata');
      }
      return soluzioneDaMostrare(stato);
    },
  };
}

export interface FineGiorno {
  /** Vuoto se il risultato salvato non ha i segni. */
  segni: SegnoGiorno[];
  giuste: number;
  totale: number;
  edizione: string;
  /** Per «Rivedi»; `null` = l'edizione di quel risultato non c'è più. */
  domande: DomandaGiorno[] | null;
}

/** `nonSalvato` = una scrittura non è riuscita. `altrove` = la partita è andata avanti in un'altra scheda. */
export type AvvisoGiorno = 'nonSalvato' | 'altrove';

export type StatoSfida = { avviso?: AvvisoGiorno } & (
  /** `numero` parte da 1. `esito` = il risultato di questa domanda, `null` finché è aperta. */
  | { fase: 'domanda'; numero: number; domanda: DomandaGiorno; esito: RisultatoGiorno | null }
  | { fase: 'finita'; fine: FineGiorno }
);

export interface SfidaGiorno {
  giorno: string;
  stato(): StatoSfida;
  iscrivi(ascolta: (s: StatoSfida) => void): () => void;
  /** L'esito della domanda aperta. `false` = già data. */
  rispondi(risultato: RisultatoGiorno, answerUci?: string): boolean;
  avanti(): void;
  /** Si risolve quando le scritture in corso sono finite. */
  salvata(): Promise<void>;
}

export type Apertura =
  | { stato: 'non-ancora'; dal: string }
  | { stato: 'non-disponibile' }
  | { stato: 'pronto'; sfida: SfidaGiorno };

export interface OpzioniGiorno {
  storage: {
    answers: Pick<Storage['answers'], 'add' | 'list'>;
    runs: Pick<Storage['runs'], 'add' | 'list'>;
  };
  /** Le edizioni presenti nei dati. */
  files: readonly FileGiorno[];
  /** Giorno locale "AAAA-MM-GG", preso quando si apre. */
  giorno: string;
  /** UUID di una partita nuova (se si riprende, vale il suo). */
  run: string;
  /** `performance.now()`. */
  orologio?: () => number;
  now?: () => Date;
}

const segniDi = (marks: string | undefined): SegnoGiorno[] =>
  marks && marks.length === DOMANDE_GIORNO && /^[gvxn]+$/.test(marks) ? ([...marks] as SegnoGiorno[]) : [];

const fineDa = (run: Pick<Run, 'marks' | 'score' | 'total' | 'ref'>, files: readonly FileGiorno[], giorno: string): FineGiorno => {
  const edizione = run.ref!.split(':')[0]!;
  const file = files.find((f) => f.edizione === edizione);
  return { segni: segniDi(run.marks), giuste: run.score, totale: run.total, edizione, domande: file ? domandeDelGiorno(file, giorno) : null };
};

/** Un archivio che non si legge fa rifiutare la promessa: senza, non si può garantire un solo tentativo. */
export async function apriGiorno(o: OpzioniGiorno): Promise<Apertura> {
  const orologio = o.orologio ?? (() => performance.now());
  const now = o.now ?? (() => new Date());
  const { giorno, storage, files } = o;

  const finita = (fine: FineGiorno, avviso?: AvvisoGiorno): Apertura => ({
    stato: 'pronto',
    sfida: {
      giorno,
      stato: () => ({ fase: 'finita', fine, ...(avviso ? { avviso } : {}) }),
      iscrivi: () => () => undefined,
      rispondi: () => false,
      avanti: () => undefined,
      salvata: async () => undefined,
    },
  });

  const fatta = risultatoDel(await storage.runs.list(), giorno);
  if (fatta) return finita(fineDa(fatta, files, giorno));

  const mie = (await storage.answers.list({ kind: 'giorno' })).filter((a) => delGiorno(a.ref, giorno));
  // Una partita cominciata va avanti con la sua edizione, anche se nel frattempo ne è arrivata un'altra.
  const lettera = mie[0]?.ref!.split(':')[0];
  const file = lettera ? files.find((f) => f.edizione === lettera) : edizionePer(files, giorno);
  if (!file) {
    const prima = files.map((f) => f.dal).sort()[0];
    return !lettera && prima !== undefined && prima > giorno ? { stato: 'non-ancora', dal: prima } : { stato: 'non-disponibile' };
  }
  const domande = domandeDelGiorno(file, giorno);
  if (!domande) return { stato: 'non-disponibile' };

  const ref = `${file.edizione}:${giorno}`;
  const voci = vociGiorno(domande);
  const run = mie[0]?.run ?? o.run;
  const date: ({ risultato: RisultatoGiorno; ms: number; ts: string } | undefined)[] = voci.map((item) => {
    const a = mie.find((x) => x.item === item);
    return a && Object.hasOwn(SEGNI, a.result) ? { risultato: a.result as RisultatoGiorno, ms: a.ms, ts: a.ts } : undefined;
  });

  const componi = (): Omit<Run, 'day' | 'deviceId'> => {
    const tutte = date.map((d) => d!);
    return {
      id: run, ts: tutte.map((d) => d.ts).sort().at(-1)!, game: 'giorno', cat: 'giorno',
      score: tutte.filter((d) => d.risultato === 'giusta').length, total: DOMANDE_GIORNO,
      ms: tutte.reduce((s, d) => s + d.ms, 0), end: 'contenuti', ref, marks: tutte.map((d) => SEGNI[d.risultato]).join(''),
    };
  };
  /** Scrive il risultato se quel giorno non ne ha già uno. */
  const salvaRun = async (): Promise<void> => {
    if (risultatoDel(await storage.runs.list(), giorno)) return;
    await storage.runs.add(componi());
  };
  const prossima = (): number => date.findIndex((d) => d === undefined);

  let i = prossima();
  // Cinque risposte e nessun risultato (app chiusa sul più bello): si scrive ora.
  if (i < 0) {
    const r = componi();
    let avviso: AvvisoGiorno | undefined;
    await salvaRun().catch(() => { avviso = 'nonSalvato'; });
    return finita(fineDa(r, files, giorno), avviso);
  }

  let esito: RisultatoGiorno | null = null;
  let chiusa = false;
  let avviso: AvvisoGiorno | undefined;
  let inizio = orologio();
  let ascoltatori: ((s: StatoSfida) => void)[] = [];
  let coda: Promise<void> = Promise.resolve();

  const stato = (): StatoSfida => {
    const comune = avviso ? { avviso } : {};
    if (chiusa) return { ...comune, fase: 'finita', fine: fineDa(componi(), files, giorno) };
    return { ...comune, fase: 'domanda', numero: i + 1, domanda: domande[i]!, esito };
  };
  const emetti = (): void => {
    const s = stato();
    for (const a of ascoltatori) a(s);
  };

  return {
    stato: 'pronto',
    sfida: {
      giorno,
      stato,
      iscrivi(a) {
        ascoltatori.push(a);
        return () => { ascoltatori = ascoltatori.filter((x) => x !== a); };
      },
      rispondi(risultato, answerUci) {
        if (chiusa || esito !== null || avviso === 'altrove') return false;
        const item = voci[i]!;
        const data = { risultato, ms: Math.max(0, Math.round(orologio() - inizio)), ts: now().toISOString() };
        date[i] = data;
        esito = risultato;
        const ultima = prossima() < 0;
        const answer: Omit<ExtraAnswer, 'id' | 'deviceId'> = {
          ts: data.ts, kind: 'giorno', run, ref, item, result: risultato, ms: data.ms, ...(answerUci ? { answerUci } : {}),
        };
        coda = coda.then(async () => {
          // Si rilegge prima di scrivere: un'altra scheda può aver già risposto.
          if ((await storage.answers.list({ kind: 'giorno' })).some((a) => a.ref === ref && a.item === item)) {
            avviso = 'altrove';
            emetti();
            return;
          }
          await storage.answers.add(answer);
          if (ultima) await salvaRun();
        }).catch(() => {
          avviso = 'nonSalvato';
          emetti();
        });
        emetti();
        return true;
      },
      avanti() {
        if (chiusa || esito === null) return;
        esito = null;
        const n = prossima();
        if (n < 0) chiusa = true;
        else {
          i = n;
          inizio = orologio();
        }
        emetti();
      },
      salvata: () => coda,
    },
  };
}
