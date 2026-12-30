// Il prossimo puzzle dalla raccolta generale (SPEC_PUZZLE_V2 3). Deterministico: stessi tentativi e stesso seme, stesso puzzle.
// Per questo una ricarica a metà ripropone lo stesso: non si può saltare un puzzle difficile. Si leggono solo le fasce che servono.
import { FINESTRA_FASI, PUNTEGGIO, QUOTE_FASI } from '../core/punteggio';
import { fnv1a32 } from '../core/model';
import type { Puzzle, PuzzleAttempt } from '../core/model';
import type { LettorePuzzle } from './lettore';
import { iniziaPuzzle } from './risoluzione';
import { daRivedere, faseDaiTemi, punteggioAttuale, tentativiConPunteggio } from './storia';
import type { Fase } from './storia';
import type { IndiceGenerale } from './tipi';

/** Temi che descrivono fase, lunghezza, origine o esito: non sono un tipo di problema e non contano per l'alternanza. */
const DESCRITTIVI: ReadonlySet<string> = new Set([
  'opening', 'middlegame', 'endgame', 'oneMove', 'short', 'long', 'veryLong',
  'master', 'masterVsMaster', 'superGM', 'crushing', 'advantage', 'equality', 'mix', 'playerGames',
]);

/** Generatore ripetibile (mulberry32) da un testo (FNV-1a). */
function casuale(seme: string): () => number {
  let a = 2166136261;
  for (let i = 0; i < seme.length; i++) a = Math.imul(a ^ seme.charCodeAt(i), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Ordine dei candidati: ognuno ha il suo posto, che dipende solo da seme, numero e id. Così il puzzle proposto non cambia
 * quando altre attività (temi, sfida, corso) segnano come visti altri puzzle.
 */
function posto(chiave: string): number {
  let h = fnv1a32(chiave);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

/** Le fasi, dalla più indietro rispetto alla sua quota negli ultimi puzzle con punteggio. */
export function ordineFasi(tentativi: readonly PuzzleAttempt[]): Fase[] {
  const ultimi = tentativiConPunteggio(tentativi).slice(-(FINESTRA_FASI - 1));
  const quante = (f: Fase): number => ultimi.filter((t) => faseDaiTemi(t.themes ?? []) === f).length;
  const manca = (f: Fase): number => QUOTE_FASI[f] * (ultimi.length + 1) - quante(f);
  return (['mediogioco', 'finale', 'apertura'] as Fase[]).sort((a, b) => manca(b) - manca(a));
}

/** Temi presenti in tutti e due gli ultimi puzzle con punteggio: il prossimo non deve averli (mai tre di fila). */
export function temiDaEvitare(tentativi: readonly PuzzleAttempt[]): Set<string> {
  const [a, b] = tentativiConPunteggio(tentativi).slice(-2);
  if (!a || !b) return new Set();
  return new Set((a.themes ?? []).filter((t) => !DESCRITTIVI.has(t) && (b.themes ?? []).includes(t)));
}

export interface RichiestaPuzzle {
  tentativi: readonly PuzzleAttempt[];
  /** `profile.puzzleStart`. */
  partenza?: number;
  /** `storage.deviceId`. */
  seme: string;
  /** «Scegli un tema»: solo puzzle con questo tema, senza alternanze (senza punteggio). */
  tema?: string;
  /** Altri puzzle già visti fuori dai tentativi (`puzzleVistiInSfida`). */
  giaVisti?: ReadonlySet<string>;
  /** Prova iniziale: difficoltà voluta al posto del punteggio. */
  bersaglio?: number;
}

export interface Scelta {
  puzzle: Puzzle;
  /** Vero solo se non ci sono più puzzle nuovi: si ripropone uno già visto, che non dà punteggio. */
  ripetuto: boolean;
}

type Lettura = Pick<LettorePuzzle, 'indice' | 'file'>;

/** `null` se manca la raccolta generale o non c'è nessun puzzle adatto (tema inesistente). */
export async function prossimoPuzzle(lettore: Lettura, o: RichiestaPuzzle): Promise<Scelta | null> {
  const generale: IndiceGenerale | undefined = (await lettore.indice()).general;
  if (!generale || generale.bands.length === 0) return null;
  if (o.tema !== undefined && !generale.themes[o.tema]) return null;

  const conPunteggio = o.tema === undefined && o.bersaglio === undefined;
  const stato = punteggioAttuale(o.tentativi, o.partenza);
  const fasce = [...generale.bands].sort((a, b) => a.rating - b.rating);
  const basso = fasce[0]!.rating;
  const alto = fasce.at(-1)!.rating + 99;
  const centro = Math.min(alto, Math.max(basso, o.bersaglio ?? stato.r));
  const finestra = o.bersaglio !== undefined ? PUNTEGGIO.finestraMin : Math.min(PUNTEGGIO.finestraMax, Math.max(PUNTEGGIO.finestraMin, stato.rd));
  const n = conPunteggio ? stato.giocati : o.tentativi.length;
  const seme = `${o.seme}:${n}:${o.tema ?? ''}:${o.bersaglio ?? ''}`;
  const rnd = casuale(seme);
  // La fascia da cui cominciare è a caso dentro la finestra: di solito basta leggere quel file.
  const mira = centro + (rnd() * 2 - 1) * finestra;
  const distanza = (b: { rating: number }): number => Math.abs(b.rating + 50 - mira);

  const visti = new Set([...o.tentativi.map((t) => t.puzzleId), ...(o.giaVisti ?? [])]);
  const evita = conPunteggio ? temiDaEvitare(o.tentativi) : new Set<string>();
  const fasi: (Fase | null)[] = conPunteggio ? ordineFasi(o.tentativi) : [null];

  async function cerca(w: number, fase: Fase | null, temiLiberi: boolean, ripeti: boolean): Promise<Puzzle | null> {
    const vicine = fasce.filter((b) => b.rating <= centro + w && b.rating + 99 >= centro - w).sort((a, b) => distanza(a) - distanza(b));
    for (const b of vicine) {
      const { puzzles } = await lettore.file(b.file);
      const adatti = puzzles.filter((p) =>
        Math.abs(p.rating - centro) <= w &&
        (ripeti || !visti.has(p.id)) &&
        (o.tema === undefined || p.themes.includes(o.tema)) &&
        (fase === null || faseDaiTemi(p.themes) === fase) &&
        (temiLiberi || !p.themes.some((t) => evita.has(t))));
      const inFila = adatti.map((p) => [posto(`${seme}:${p.id}`), p] as const).sort((a, b) => a[0] - b[0]);
      for (const [, p] of inFila) if (iniziaPuzzle(p) !== null) return p;
    }
    return null;
  }

  const tutto = alto - basso + finestra;
  // 1) vicino al punteggio, con fasi e temi alternati.
  for (const w of [finestra, finestra + 100]) {
    for (const fase of fasi) {
      const p = await cerca(w, fase, false, false);
      if (p) return { puzzle: p, ripetuto: false };
    }
  }
  // 2) senza alternanze, allargando; 3) solo se non c'è più nulla di nuovo, un puzzle già visto.
  for (const ripeti of [false, true]) {
    for (let w = finestra; ; w += 100) {
      const p = await cerca(w, null, true, ripeti);
      if (p) return { puzzle: p, ripetuto: ripeti };
      if (w >= tutto) break;
    }
  }
  return null;
}

/**
 * Il puzzle di un tentativo sbagliato: nella fascia del suo rating (o vicino al punteggio di allora), poi nei file dei suoi temi,
 * infine in quelli delle aperture («Dalle mie aperture»: il tentativo non dice quale). `null` se non si ritrova.
 */
export async function puzzleDelTentativo(lettore: Lettura, t: PuzzleAttempt): Promise<Puzzle | null> {
  const indice = await lettore.indice();
  const fasce = indice.general?.bands ?? [];
  const riferimento = t.puzzleRating ?? t.score?.r;
  const margine = t.puzzleRating !== undefined ? 0 : 300;
  const file = riferimento === undefined ? [] : fasce
    .filter((b) => b.rating <= riferimento + margine && b.rating + 99 >= riferimento - margine)
    .sort((a, b) => Math.abs(a.rating + 50 - riferimento) - Math.abs(b.rating + 50 - riferimento))
    .map((b) => b.file);
  // I tentativi della versione 1 non hanno i temi: i loro puzzle potevano venire da qualsiasi file dei temi.
  file.push(...indice.themes.filter((v) => !t.themes || t.themes.includes(v.theme)).map((v) => v.file));
  file.push(...indice.families.map((v) => v.file));
  for (const f of file) {
    const p = (await lettore.file(f)).puzzles.find((x) => x.id === t.puzzleId);
    if (p) return p;
  }
  return null;
}

/**
 * Gli sbagliati che i dati di oggi non hanno più (raccolta cambiata, storia importata): non vanno contati né proposti.
 * `noti` ricorda le risposte già date. Un file che non si legge non dice niente: il puzzle resta contato.
 */
export async function sbagliatiPersi(lettore: Lettura, tentativi: readonly PuzzleAttempt[], noti: Map<string, boolean>): Promise<string[]> {
  const persi: string[] = [];
  for (const t of daRivedere(tentativi)) {
    let c = noti.get(t.puzzleId);
    if (c === undefined) {
      try {
        const p = await puzzleDelTentativo(lettore, t);
        noti.set(t.puzzleId, (c = p !== null && iniziaPuzzle(p) !== null));
      } catch {
        continue;
      }
    }
    if (!c) persi.push(t.puzzleId);
  }
  return persi;
}

/** «Rivedi i puzzle sbagliati»: il più recente tra quelli non in `saltati` che si riesce a ritrovare. */
export async function prossimoDaRivedere(lettore: Lettura, tentativi: readonly PuzzleAttempt[], saltati: ReadonlySet<string> = new Set()): Promise<Puzzle | null> {
  let mancato: unknown;
  for (const t of daRivedere(tentativi)) {
    if (saltati.has(t.puzzleId)) continue;
    try {
      const p = await puzzleDelTentativo(lettore, t);
      if (p && iniziaPuzzle(p) !== null) return p;
    } catch (e) {
      mancato = e; // un file che non si legge non nasconde gli altri errori da rivedere
    }
  }
  if (mancato !== undefined) throw mancato;
  return null;
}

/**
 * «Dalle mie aperture»: un puzzle mai visto dai file delle famiglie date (`f-<id>`), vicino al punteggio; se vicino non ce n'è,
 * il più vicino. `ripetuto` solo se non ce n'è più di nuovi. Deterministico come `prossimoPuzzle`.
 */
export async function prossimoDelleAperture(
  lettore: Lettura, o: Omit<RichiestaPuzzle, 'tema' | 'bersaglio'> & { famiglie: readonly string[] },
): Promise<Scelta | null> {
  const voci = (await lettore.indice()).families.filter((f) => o.famiglie.includes(f.id));
  const tutti = new Map<string, Puzzle>();
  for (const v of voci) for (const p of (await lettore.file(v.file)).puzzles) if (iniziaPuzzle(p) !== null) tutti.set(p.id, p);
  if (tutti.size === 0) return null;
  const stato = punteggioAttuale(o.tentativi, o.partenza);
  const visti = new Set([...o.tentativi.map((t) => t.puzzleId), ...(o.giaVisti ?? [])]);
  const nuovi = [...tutti.values()].filter((p) => !visti.has(p.id));
  const finestra = Math.min(PUNTEGGIO.finestraMax, Math.max(PUNTEGGIO.finestraMin, stato.rd));
  const lontano = (p: Puzzle): number => Math.max(0, Math.abs(p.rating - stato.r) - finestra);
  const seme = `${o.seme}:${o.tentativi.length}:mie`;
  const inFila = (nuovi.length ? nuovi : [...tutti.values()])
    .map((p) => [lontano(p), posto(`${seme}:${p.id}`), p] as const)
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return { puzzle: inFila[0]![2], ripetuto: nuovi.length === 0 };
}
