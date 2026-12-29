// Giorno locale con un fuso IANA esplicito (SPEC 3.13): nessun orologio nascosto, il tempo entra come parametro.
// Intl è del linguaggio, non del DOM. Il confine è cercato per bisezione: regge ore legali, salti a mezzanotte e fusi con mezz'ora.
import { DAY_SEARCH_WINDOW_HOURS } from '../params';

const FMT_CACHE_MAX = 32;
const fmtCache = new Map<string, Intl.DateTimeFormat>();
function fmt(tz: string): Intl.DateTimeFormat {
  let f = fmtCache.get(tz);
  if (!f) {
    if (fmtCache.size >= FMT_CACHE_MAX) fmtCache.delete(fmtCache.keys().next().value!);
    f = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' });
    fmtCache.set(tz, f);
  }
  return f;
}

function checkInstant(t: Date | number): number {
  const n = t instanceof Date ? t.getTime() : t;
  if (!Number.isFinite(n)) throw new RangeError('Istante non valido: la data è mancante o non leggibile');
  return n;
}

/** Giorno locale "AAAA-MM-GG" di un istante. Lancia RangeError se l'istante non è valido o il fuso non esiste. */
export function localDay(t: Date | number, timeZone: string): string {
  checkInstant(t);
  const parts = fmt(timeZone).formatToParts(t);
  const g = (type: string) => parts.find((p) => p.type === type)!.value;
  return `${g('year')}-${g('month')}-${g('day')}`;
}

/** Il giorno di calendario `n` giorni prima di `giorno` ("AAAA-MM-GG"). Sulle date, mai togliendo ore a un istante. */
export function giornoPrima(giorno: string, n = 1): string {
  return new Date(Date.parse(`${giorno}T00:00:00Z`) - n * 86_400_000).toISOString().slice(0, 10);
}

/** Primo istante (al millisecondo) il cui giorno locale è >= `day`, cercato in [lo, hi]. */
function firstInstantFrom(day: string, timeZone: string, lo: number, hi: number): number {
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (localDay(mid, timeZone) >= day) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

/** Inizio (mezzanotte locale, inclusa) del giorno locale che contiene `now`. */
export function startOfLocalDay(now: Date, timeZone: string): Date {
  const t = checkInstant(now);
  const w = DAY_SEARCH_WINDOW_HOURS * 3_600_000;
  return new Date(firstInstantFrom(localDay(t, timeZone), timeZone, t - w, t));
}

/** Mezzanotte locale successiva (esclusa): le schede con `due` strettamente prima sono "di oggi". */
export function endOfLocalDay(now: Date, timeZone: string): Date {
  const t = checkInstant(now);
  const w = DAY_SEARCH_WINDOW_HOURS * 3_600_000;
  const today = localDay(t, timeZone);
  // Il primo istante con giorno locale diverso da oggi (i giorni durano 23-25 ore, la finestra basta).
  let lo = t, hi = t + w;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (localDay(mid, timeZone) > today) hi = mid;
    else lo = mid + 1;
  }
  return new Date(lo);
}
