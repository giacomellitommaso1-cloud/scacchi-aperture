// Le fonti dei riquadri di Oggi (SPEC_HUB 3.1): si leggono solo quelle chieste, ognuna una volta sola, e una che fallisce
// non ferma le altre. I calcoli sono di `core/srs`, `trainer` e `puzzles`; qui si mettono insieme. Nessun testo scacchistico.
import type { AlberoUnito, Card, Color, GameAnalysis, ImportedGame, Mistake, Opening, Review, Run } from '../../core/model/types';
import { calcolaSerie, eventiDiStudio, type StatoSerie } from '../../core/srs/serie';
import {
  CHIAVE_PROGRAMMA, fattiOggi, fissaProgramma, programmaOggi, righeProgramma, riservaPuzzle, schedeDiOggi, secondiPuzzle,
  type MemoProgramma, type Quantita, type RigaProgramma,
} from '../../core/srs/programma-oggi';
import { localDay } from '../../core/srs/day';
import { minutiPiano } from '../../core/srs/plan';
import type { Dati } from '../../data';
import { punteggioAttuale, storiaPunteggio, type PunteggioAttuale, type PuntoStoria } from '../../puzzles/storia';
import type { Storage } from '../../storage';
import { indicizza } from '../../trainer/indice';
import { preparaPiano } from '../../trainer/piano';
import { calcolaStatistiche, type Statistiche } from '../../trainer/statistiche';
import { erroriDiOggi } from '../../partite/esercizi-di-oggi';
import { calcolaMappaErrori, type MappaErrori } from '../../trainer/mappa-errori';
import { fusoOrario, quante, type Limiti } from '../allenamento-dati';
import { AVVISI, leggiScelti, studio } from '../repertorio-dati';
import type { Fonte } from './registro';

export interface FontePiano {
  /** Il giorno locale a cui si riferiscono questi numeri: «Fatto per oggi» vale per quello, non per l'ora del ridisegno. */
  giorno: string;
  stato: 'senza-repertorio' | 'senza-linee' | 'pronto';
  /** Le righe del programma (una riga vuota non c'è), con i minuti di tutta la riga. */
  righe: (RigaProgramma & { minuti: number })[];
  /** «I tuoi errori» in scadenza oggi (SPEC_ANALISI 5.2): fuori dalle righe e dal «Fatto per oggi». */
  errori: number;
  finito: boolean;
  /** Ciò che il piano ha ancora da fare. */
  inCoda: { ripassi: number; novita: number };
  /** Il piano ha lasciato fuori qualcosa per i limiti del giorno: «Continua» può proseguire. */
  altro: boolean;
  /** I tre numeri di «Fatto per oggi», contati sulle risposte di oggi. */
  resoconto: { mosse: { giuste: number; totale: number }; nuove: number; puzzle: { risolti: number; totale: number } };
  /** La prima posizione da ripassare (Oggi su PC, modello «Pulita»). */
  primoRipasso?: { cardId: string; color: Color; key: string };
  avviso?: string;
}
export interface FonteSchede {
  /** Falso: nessun repertorio scelto. */
  scelto: boolean;
  alberi: AlberoUnito[];
  /** Per i nomi delle aperture; vuoto senza linee. */
  aperture: readonly Opening[];
  cards: Card[];
  reviews: Review[];
  statistiche: Statistiche;
  /** La mappa degli errori (SPEC_V2 5): calcolata qui una volta, la leggono «Da rivedere» ed «Errori». */
  mappa: MappaErrori;
  avviso?: string;
}
export interface ValoriFonti {
  piano: FontePiano;
  /** `settimane`: le ultime 5, l'ultima è quella in corso. */
  serie: StatoSerie;
  schede: FonteSchede;
  puzzle: { attuale: PunteggioAttuale; storia: PuntoStoria[] };
  partite: { partite: ImportedGame[]; analisi: GameAnalysis[]; errori: Mistake[] };
  runs: Run[];
}
export type EsitoFonte<T> = { ok: true; valore: T } | { ok: false; errore: unknown };
/** Una fonte non chiesta non c'è. */
export type DatiFonti = { [F in Fonte]?: EsitoFonte<ValoriFonti[F]> };

export interface ContestoFonti {
  storage: Storage;
  dati: Dati;
  limiti: Limiti;
  adesso?: Date;
  fuso?: string;
  /** Dove si fissano le quantità del giorno (predefinito `localStorage`). */
  memoria?: Pick<globalThis.Storage, 'getItem' | 'setItem'>;
}

const unaVolta = <T>(leggi: () => Promise<T>): (() => Promise<T>) => {
  let p: Promise<T> | undefined;
  return () => (p ??= leggi());
};

function leggiMemo(m: ContestoFonti['memoria']): MemoProgramma | undefined {
  try {
    const x: unknown = JSON.parse((m ?? localStorage).getItem(CHIAVE_PROGRAMMA) ?? 'null');
    return x && typeof x === 'object' ? (x as MemoProgramma) : undefined;
  } catch {
    return undefined;
  }
}

export async function leggiFonti(fonti: Iterable<Fonte>, c: ContestoFonti): Promise<DatiFonti> {
  const { storage, dati, limiti } = c;
  const adesso = c.adesso ?? new Date();
  const fuso = c.fuso ?? fusoOrario();
  const reviews = unaVolta(() => storage.reviews.list());
  const cards = unaVolta(() => storage.cards.list());
  const tentativi = unaVolta(() => storage.puzzleAttempts.list());
  // Piano e statistiche leggono solo schede e ripassi: ricevono quelli già letti.
  const letto = { cards: { list: cards }, reviews: { list: reviews } } as unknown as Storage;
  const mie = unaVolta(async () => {
    const scelti = await leggiScelti({ ...storage, cards: letto.cards }, dati);
    if (scelti.some((s) => s.motivo === 'dati')) throw new Error(AVVISI.dati);
    return { scelto: scelti.length > 0, ...studio(scelti) };
  });

  async function piano(): Promise<FontePiano> {
    const { scelto, alberi, avviso } = await mie();
    const [risposte, puzzle] = await Promise.all([reviews(), tentativi()]);
    const giorno = localDay(adesso.getTime(), fuso);
    const secondi = secondiPuzzle(puzzle);
    const fatti: Quantita = fattiOggi({ reviews: risposte, puzzleAttempts: puzzle, giorno, timeZone: fuso });
    const conPiano = alberi.length
      ? await preparaPiano({
        storage: letto, alberi, now: adesso, timeZone: fuso, dailyNew: limiti.nuoveAlGiorno, dailyReviews: limiti.ripassiAlGiorno,
        minutes: limiti.minuti, riservaSecondi: riservaPuzzle(limiti.minuti, secondi),
      })
      : undefined;
    const n = conPiano ? quante(conPiano) : { ripassi: 0, nuove: 0 };
    const inCoda = { ripassi: n.ripassi, novita: n.nuove };
    let memo: MemoProgramma;
    if (conPiano) {
      const salvato = leggiMemo(c.memoria);
      // Chi ha sbagliato oggi è ancora in coda ma sta già tra i fatti: nel totale del giorno si conta una volta sola.
      const contate = schedeDiOggi(risposte, giorno, fuso);
      const daContare = (ids: readonly string[]): number => ids.filter((id) => !contate.ripassi.has(id) && !contate.novita.has(id)).length;
      const nonFatte = {
        ripassi: daContare([...conPiano.piano.reviews, ...conPiano.daRiproporre.ripassi]),
        novita: daContare([...conPiano.piano.news, ...conPiano.daRiproporre.nuove]),
      };
      memo = fissaProgramma({ giorno, salvato, inCoda: nonFatte, fatti, minuti: limiti.minuti });
      if (memo !== salvato) {
        try { (c.memoria ?? localStorage).setItem(CHIAVE_PROGRAMMA, JSON.stringify(memo)); } catch { /* vale per questa visita */ }
      }
    } else {
      // Senza linee da studiare non si fissa niente: scegliendo un'apertura in giornata le righe devono comparire.
      memo = { giorno, ...programmaOggi({ ripassi: 0, novita: 0, minuti: limiti.minuti }) };
    }
    const { righe, finito } = righeProgramma(memo, fatti, conPiano ? inCoda : undefined);
    const studioMin = conPiano ? minutiPiano(memo.ripassi, memo.novita, conPiano.tempi) : undefined;
    const primo = conPiano?.piano.reviews[0];
    const posizione = primo === undefined ? undefined : indicizza(alberi).get(primo);
    const diOggi = (x: { ts: string; day?: string }): boolean => (x.day ?? localDay(Date.parse(x.ts), fuso)) === giorno;
    const mosse = risposte.filter((r) => !r.log?.['passaggio'] && !r.log?.['partenza'] && diOggi(r));
    const tentati = puzzle.filter((t) => !t.deleted && t.score && diOggi(t));
    const errori = await Promise.all([storage.mistakes.list(), storage.answers.list({ kind: 'errori' })])
      .then(([m, a]) => erroriDiOggi(m, a, adesso, fuso).length, () => 0);
    return {
      errori,
      giorno,
      stato: !scelto ? 'senza-repertorio' : conPiano ? 'pronto' : 'senza-linee',
      righe: righe.map((r) => ({
        ...r,
        // Mai zero: una riga con 0 minuti sparirebbe dal programma.
        minuti: Math.max(1, r.voce === 'puzzle' ? Math.round((r.totale * secondi) / 60) : (r.voce === 'ripassi' ? studioMin?.ripassi : studioMin?.nuove) ?? 0),
      })),
      finito,
      inCoda,
      altro: !!conPiano && conPiano.piano.overflowReviews.length + conPiano.piano.overflowNews.length > 0,
      resoconto: {
        mosse: { giuste: mosse.filter((r) => r.correct).length, totale: mosse.length },
        nuove: fatti.novita,
        puzzle: { risolti: tentati.filter((t) => t.solved).length, totale: tentati.length },
      },
      ...(posizione ? { primoRipasso: { cardId: primo!, color: posizione.color, key: posizione.key } } : {}),
      ...(avviso ? { avviso } : {}),
    };
  }

  const lettori: { [F in Fonte]: () => Promise<ValoriFonti[F]> } = {
    piano,
    serie: async () => {
      const [r, puzzleAttempts, answers, courseProgress] = await Promise.all([reviews(), tentativi(), storage.answers.list(), storage.courseProgress.list()]);
      return calcolaSerie({ eventi: eventiDiStudio({ reviews: r, puzzleAttempts, answers, courseProgress }), now: adesso, timeZone: fuso, settimane: 5 });
    },
    schede: async () => {
      const { scelto, alberi, avviso } = await mie();
      const [schede, risposte, statistiche] = await Promise.all([cards(), reviews(), calcolaStatistiche({ storage: letto, alberi, now: adesso, timeZone: fuso })]);
      const aperture = alberi.length ? await dati.aperture() : [];
      const mappa = calcolaMappaErrori({ alberi, cards: schede, reviews: risposte, now: adesso, timeZone: fuso });
      return { scelto, alberi, aperture, cards: schede, reviews: risposte, statistiche, mappa, ...(avviso ? { avviso } : {}) };
    },
    puzzle: async () => {
      const [t, profilo] = await Promise.all([tentativi(), storage.profile.get()]);
      return { attuale: punteggioAttuale(t, profilo?.puzzleStart), storia: storiaPunteggio(t, profilo?.puzzleStart) };
    },
    partite: async () => {
      const [partite, analisi, errori] = await Promise.all([storage.games.list(), storage.analyses.list(), storage.mistakes.list()]);
      return { partite, analisi, errori };
    },
    runs: () => storage.runs.list(),
  };

  const esiti = await Promise.all([...new Set(fonti)].map(async (f) => {
    try {
      return [f, { ok: true, valore: await lettori[f]() }] as const;
    } catch (errore) {
      return [f, { ok: false, errore }] as const;
    }
  }));
  return Object.fromEntries(esiti) as DatiFonti;
}
