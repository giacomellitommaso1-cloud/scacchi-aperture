// Giorni di studio, serie, settimana e obiettivo del giorno (SPEC_V2 2). Funzioni pure: istante e fuso entrano come parametri.
// Si confrontano giorni di calendario, mai durate: i giorni di 23 e 25 ore contano uno.
import type { CourseProgress, ExtraAnswer, PuzzleAttempt, Review } from '../model/types';
import { GOAL } from '../params';
import { giornoPrima, localDay } from './day';

export interface ArchiviStudio {
  reviews?: readonly Review[];
  puzzleAttempts?: readonly PuzzleAttempt[];
  answers?: readonly ExtraAnswer[];
  courseProgress?: readonly CourseProgress[];
}
/** `conta: false` = rende il giorno «studiato» ma non è una risposta dell'obiettivo. */
export interface EventoStudio { ts: string; conta: boolean }

/**
 * Le risposte salvate. Non contano: le mosse di passaggio (quelle giuste non si salvano nemmeno) e le lezioni completate.
 * Presentazione, prova e richiamo del metodo non si salvano: una posizione nuova conta una volta, al richiamo finale.
 */
export function eventiDiStudio(a: ArchiviStudio): EventoStudio[] {
  return [
    ...(a.reviews ?? []).map((r) => ({ ts: r.ts, conta: !r.log?.['passaggio'] })),
    ...(a.puzzleAttempts ?? []).filter((t) => !t.deleted).map((t) => ({ ts: t.ts, conta: true })),
    ...(a.answers ?? []).map((x) => ({ ts: x.ts, conta: true })),
    ...(a.courseProgress ?? []).flatMap((c) => (!c.deleted && c.completedAt ? [{ ts: c.completedAt, conta: false }] : [])),
  ];
}

export interface StatoSerie {
  oggi: string;
  /** Giorni di studio di fila fino a oggi; se oggi è ancora vuoto, fino a ieri. */
  serie: number;
  /** Risposte di oggi. */
  fatte: number;
  studiatoOggi: boolean;
  /** Gli ultimi 7 giorni, da oggi-6 a oggi. */
  settimana: { giorno: string; studiato: boolean }[];
  obiettivo: number;
  /** Falso se non c'è un obiettivo. */
  raggiunto: boolean;
}

/** I fusi differiscono dall'UTC per multipli di 15 minuti: un blocco ha un solo giorno locale (`Intl` è lento). */
const BLOCCO_MS = 900_000;

export function calcolaSerie(o: {
  eventi: readonly EventoStudio[]; now: Date; timeZone: string;
  /** Obiettivo in risposte; assente = `GOAL.default`. Il profilo non lo salva più (SPEC_HUB): sparisce con H02. */
  obiettivo?: number;
}): StatoSerie {
  const oggi = localDay(o.now, o.timeZone);
  const blocchi = new Map<number, string>();
  /** Giorno -> risposte. */
  const giorni = new Map<string, number>();
  for (const e of o.eventi) {
    const ms = Date.parse(e.ts);
    if (!Number.isFinite(ms)) continue;
    const b = Math.floor(ms / BLOCCO_MS);
    let g = blocchi.get(b);
    if (g === undefined) blocchi.set(b, (g = localDay(b * BLOCCO_MS, o.timeZone)));
    // Un giorno dopo oggi (orologio spostato) non si conta.
    if (g > oggi) continue;
    giorni.set(g, (giorni.get(g) ?? 0) + (e.conta ? 1 : 0));
  }
  let serie = 0;
  for (let c = giorni.has(oggi) ? oggi : giornoPrima(oggi); giorni.has(c); c = giornoPrima(c)) serie++;
  const fatte = giorni.get(oggi) ?? 0;
  const obiettivo = o.obiettivo ?? GOAL.default;
  return {
    oggi, serie, fatte, studiatoOggi: giorni.has(oggi),
    settimana: Array.from({ length: 7 }, (_, i) => {
      const giorno = giornoPrima(oggi, 6 - i);
      return { giorno, studiato: giorni.has(giorno) };
    }),
    obiettivo, raggiunto: obiettivo > 0 && fatte >= obiettivo,
  };
}

/** «Obiettivo di oggi raggiunto», una volta sola: all'inizio della sessione mancava e ora c'è. */
export const obiettivoAppenaRaggiunto = (fatteAllInizio: number, s: Pick<StatoSerie, 'obiettivo' | 'raggiunto'>): boolean =>
  s.raggiunto && fatteAllInizio < s.obiettivo;
