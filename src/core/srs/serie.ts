// Giorni di studio e serie con riposi (SPEC_HUB 2.1-2.2). La serie si calcola, non si salva. Funzioni pure: istante e fuso
// entrano come parametri; si confrontano date di calendario, mai durate.
import type { CourseProgress, ExtraAnswer, PuzzleAttempt, Review } from '../model/types';
import { SERIE } from '../params';
import { giornoPrima, localDay } from './day';

export interface ArchiviStudio {
  reviews?: readonly Review[];
  puzzleAttempts?: readonly PuzzleAttempt[];
  answers?: readonly ExtraAnswer[];
  courseProgress?: readonly CourseProgress[];
}
export interface EventoStudio {
  ts: string;
  /** Risposte che vale: 0 = passaggio, 1 = risposta, 5 = lezione completata. */
  peso: number;
  /** Giorno locale salvato; assente (versione 1) = si calcola da `ts` con il fuso attuale. */
  day?: string;
}

/**
 * Le `answers` in cui si ricorda qualcosa. «Valuta» ed «Elo» si scelgono, non si ricordano; un `kind` sconosciuto (backup di
 * una versione futura) non conta. Di `giorno` contano solo i puzzle (`item` "<n>:p:<id>").
 */
const CON_MEMORIA: ReadonlySet<string> = new Set(['linea', 'sfida', 'gara', 'maestri', 'errori', 'giorno']);
const contaRisposta = (x: ExtraAnswer): boolean =>
  CON_MEMORIA.has(x.kind) && x.result !== 'mostrata' && (x.kind !== 'giorno' || /^\d+:p:/.test(x.item));

const evento = (ts: string, peso: number, day: string | undefined): EventoStudio => (day ? { ts, peso, day } : { ts, peso });

/** Presentazione, prova e primo richiamo del metodo non si salvano: una posizione nuova conta una volta, al richiamo finale. */
export function eventiDiStudio(a: ArchiviStudio): EventoStudio[] {
  return [
    ...(a.reviews ?? []).map((r) => evento(r.ts, r.log?.['passaggio'] ? 0 : 1, r.day)),
    ...(a.puzzleAttempts ?? []).filter((t) => !t.deleted).map((t) => evento(t.ts, 1, t.day)),
    ...(a.answers ?? []).filter(contaRisposta).map((x) => evento(x.ts, 1, x.day)),
    ...(a.courseProgress ?? []).flatMap((c) => (!c.deleted && c.completedAt ? [evento(c.completedAt, SERIE.lezione, c.completedDay)] : [])),
  ];
}

/** I fusi differiscono dall'UTC per multipli di 15 minuti: un blocco ha un solo giorno locale (`Intl` è lento). */
const BLOCCO_MS = 900_000;

/** `localDay` per molti istanti dello stesso fuso: un solo calcolo per blocco. L'istante deve essere valido. */
export function giorniLocali(timeZone: string): (ms: number) => string {
  const blocchi = new Map<number, string>();
  return (ms) => {
    const b = Math.floor(ms / BLOCCO_MS);
    let g = blocchi.get(b);
    if (g === undefined) blocchi.set(b, (g = localDay(b * BLOCCO_MS, timeZone)));
    return g;
  };
}

/** Risposte per giorno locale. */
export function rispostePerGiorno(eventi: readonly EventoStudio[], timeZone: string): Map<string, number> {
  const giornoDi = giorniLocali(timeZone);
  const giorni = new Map<string, number>();
  for (const e of eventi) {
    let g = e.day;
    if (g === undefined) {
      const ms = Date.parse(e.ts);
      if (!Number.isFinite(ms)) continue;
      g = giornoDi(ms);
    }
    giorni.set(g, (giorni.get(g) ?? 0) + e.peso);
  }
  return giorni;
}

export type StatoGiorno = 'vale' | 'riposo' | 'vuoto' | 'in-corso' | 'futuro';

export interface StatoSerie {
  oggi: string;
  /** Giorni validi di fila, riposi esclusi; oggi conta solo se vale già. */
  serie: number;
  /** Giorni validi in tutto: non si azzera mai. */
  totale: number;
  /** Risposte di oggi. */
  fatte: number;
  valeOggi: boolean;
  /** Riposi ancora liberi in questa settimana. */
  riposiRimasti: number;
  /** Settimane da lunedì a domenica, dalla più vecchia; l'ultima è quella in corso. */
  settimane: { giorno: string; stato: StatoGiorno }[][];
}

const numero = (giorno: string): number => Date.parse(`${giorno}T00:00:00Z`) / 86_400_000;
const data = (n: number): string => new Date(n * 86_400_000).toISOString().slice(0, 10);
/** 0 = lunedì (il 1970-01-01 era un giovedì). */
const nellaSettimana = (n: number): number => (((n + 3) % 7) + 7) % 7;

export function calcolaSerie(o: {
  eventi: readonly EventoStudio[]; now: Date; timeZone: string;
  /** Quante settimane restituire (1 sul riquadro, 5 nel calendario). */
  settimane?: number;
}): StatoSerie {
  const oggi = localDay(o.now, o.timeZone);
  const giorni = rispostePerGiorno(o.eventi, o.timeZone);
  const vale = (g: string): boolean => (giorni.get(g) ?? 0) >= SERIE.risposte;
  // I giorni dopo oggi (orologio spostato avanti e poi corretto) si ignorano finché non arrivano.
  const validi = [...giorni.keys()].filter((g) => g <= oggi && vale(g)).sort();
  const n = numero(oggi);
  const stati = new Map<number, StatoGiorno>();
  let serie = 0, riposi = 0;
  for (let i = validi.length ? numero(validi[0]!) : n; i <= n; i++) {
    if (nellaSettimana(i) === 0) riposi = 0;
    if (vale(data(i))) { serie++; stati.set(i, 'vale'); }
    // Oggi, finché non vale, è in corso: non consuma riposi e non interrompe.
    else if (i === n) break;
    else if (serie > 0 && riposi < SERIE.riposi) { riposi++; stati.set(i, 'riposo'); }
    else { serie = 0; riposi = 0; }
  }
  const lunedi = n - nellaSettimana(n);
  const quante = o.settimane ?? 1;
  return {
    oggi, serie, totale: validi.length, fatte: giorni.get(oggi) ?? 0, valeOggi: vale(oggi),
    riposiRimasti: SERIE.riposi - riposi,
    settimane: Array.from({ length: quante }, (_, s) => Array.from({ length: 7 }, (_, d) => {
      const i = lunedi - 7 * (quante - 1 - s) + d;
      const giorno = giornoPrima(oggi, n - i);
      return { giorno, stato: stati.get(i) ?? (i > n ? 'futuro' : i === n ? 'in-corso' : 'vuoto') };
    })),
  };
}

/** «Oggi vale», una volta sola: all'inizio della sessione mancavano risposte e ora bastano. */
export const giornoAppenaValido = (fatteAllInizio: number, s: Pick<StatoSerie, 'valeOggi'>): boolean =>
  s.valeOggi && fatteAllInizio < SERIE.risposte;
