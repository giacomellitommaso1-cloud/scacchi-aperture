// Ricerca e presentazione delle aperture di `openings.json.gz` (V1-039). Funzioni pure: nessun testo o mossa propri,
// tutto viene dai dati; le mosse in SAN si ricavano dalle mosse UCI con chess.js.
import { caricaPosizione } from '../core/chess';
import type { Opening } from '../core/model/types';

export const PASSO_ELENCO = 20;
export const PRIME_MOSSE = ['e2e4', 'd2d4', 'c2c4', 'g1f3'] as const;
/** `null` = nessun filtro; `altre` = prima mossa diversa dalle quattro in vista. */
export type FiltroPrimaMossa = (typeof PRIME_MOSSE)[number] | 'altre' | null;

/** Minuscole, senza accenti né apostrofi; ogni altro segno diventa uno spazio. */
export function normalizza(testo: string): string {
  return testo
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/['’‘ʼ`´]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

// Articoli e preposizioni: nella ricerca non contano («sistema di londra» = «sistema londra»).
const VUOTE = new Set(
  'il lo la i gli le l un uno una di d del dell dello della dei degli delle a al all allo alla ai agli alle da dal dall dallo dalla in nel nell nello nella su sul sull sullo sulla con per tra fra e ed'.split(' '),
);
/** «l'italiana» -> «italiana»: l'articolo con l'apostrofo si stacca prima che `normalizza` lo incolli alla parola. */
const senzaElisioni = (testo: string): string => testo.replace(/(^|\s)(?:l|d|un|dell|nell|all|dall|sull)['’‘ʼ`´]/gi, '$1');
/** Le parole che contano; se sono tutte articoli o preposizioni restano come sono. */
function parolePiene(normalizzato: string): string[] {
  const tutte = normalizzato === '' ? [] : normalizzato.split(' ');
  const piene = tutte.filter((p) => !VUOTE.has(p));
  return piene.length > 0 ? piene : tutte;
}

interface Testi {
  /** Tutti i nomi insieme, per le parole lunghe. */
  testo: string;
  /** Le parole intere, per quelle fino a 3 lettere. */
  parole: string[];
}
const testi = (nomi: string[]): Testi => {
  const testo = nomi.join(' ');
  return { testo, parole: testo.split(' ') };
};

export interface VoceIndice {
  apertura: Opening;
  /** Nomi su cui si cerca, normalizzati. */
  nomi: string[];
  /** Gli stessi nomi senza articoli e preposizioni, per riconoscere un nome uguale. */
  chiavi: string[];
  tutti: Testi;
  /** Solo il nome della famiglia (italiano e originale). */
  famiglia: Testi;
  eco: string;
}

/** Ogni nome normalizzato, più la forma senza elisioni quando è diversa. */
const forme = (nomi: (string | undefined)[]): string[] =>
  [...new Set(nomi.filter((n): n is string => !!n).flatMap((n) => [normalizza(n), normalizza(senzaElisioni(n))]))];

/**
 * Indice di ricerca. Oltre al proprio nome italiano, una variante si trova anche con il nome italiano della sua famiglia
 * (quello del glossario sulla riga che ha il nome della famiglia).
 */
export function preparaIndice(aperture: readonly Opening[]): VoceIndice[] {
  const famiglie = new Map<string, string>();
  for (const a of aperture) if (a.nameIt && a.name === a.family) famiglie.set(a.family, a.nameIt);
  return aperture.map((a) => {
    const famiglia = famiglie.get(a.family);
    let c: Pick<VoceIndice, 'nomi' | 'chiavi' | 'tutti' | 'famiglia'> | undefined;
    // I testi di ricerca si preparano alla prima ricerca: normalizzare migliaia di nomi bloccherebbe l'apertura di Esplora.
    const campi = () => {
      if (c) return c;
      // Il terzo è il nome italiano della famiglia + la variante come nell'originale.
      const nomi = forme([a.nameIt, a.name, famiglia && famiglia + a.name.slice(a.family.length)]);
      return (c = { nomi, chiavi: nomi.map((n) => parolePiene(n).join(' ')), tutti: testi(nomi), famiglia: testi(forme([famiglia, a.family])) });
    };
    return {
      apertura: a,
      eco: a.eco.toLowerCase(),
      get nomi() { return campi().nomi; },
      get chiavi() { return campi().chiavi; },
      get tutti() { return campi().tutti; },
      get famiglia() { return campi().famiglia; },
    };
  });
}

/** 0 = la parola c'è; 1 = c'è solo come inizio di parola (ultima ancora da finire); null = non c'è. */
function trova(t: Testi, parola: string, inScrittura: boolean): 0 | 1 | null {
  if (parola.length > 3) return t.testo.includes(parola) ? 0 : null;
  if (t.parole.includes(parola)) return 0;
  return inScrittura && t.parole.some((p) => p.startsWith(parola)) ? 1 : null;
}

/**
 * Aperture che contengono tutte le parole cercate (nel nome italiano o inglese) o hanno quel codice ECO.
 * Con un testo, in ordine: nome uguale; parole nel nome della famiglia (prima l'apertura di famiglia, poi le varianti);
 * nomi che iniziano così; gli altri. A parità, le più giocate, poi le linee più corte. L'inizio di
 * una parola corta vale solo se nessuno ha la parola intera. Senza testo: le più giocate, a parità (o senza
 * dati di popolarità) nell'ordine dei dati.
 */
export function cercaAperture(indice: readonly VoceIndice[], ricerca: string, prima: FiltroPrimaMossa): Opening[] {
  // Partite di tutti i rating insieme (`pop`: un numero, o nei dati di prima uno per gruppo di rating).
  const giocate = (a: Opening): number => [a.pop ?? 0].flat().reduce((x, y) => x + y, 0);
  const q = normalizza(senzaElisioni(ricerca));
  const parole = parolePiene(q);
  const chiave = parole.join(' ');
  // Senza spazio in fondo, l'ultima parola si sta forse ancora scrivendo.
  const aperta = !/\s$/.test(ricerca) && parole.at(-1) === q.split(' ').at(-1);
  const trovate: { a: Opening; inizio: number; grado: number; variante: number }[] = [];
  for (const v of indice) {
    const a = v.apertura;
    if (prima === 'altre' ? (PRIME_MOSSE as readonly string[]).includes(a.firstMove) : prima !== null && a.firstMove !== prima) continue;
    if (parole.length === 0) {
      trovate.push({ a, inizio: 0, grado: 0, variante: 0 });
      continue;
    }
    let inizio = 0;
    let inFamiglia = true;
    let tutte = true;
    for (const [i, p] of parole.entries()) {
      const scrivendo = aperta && i === parole.length - 1;
      const nellaFamiglia = trova(v.famiglia, p, scrivendo);
      let dove = trova(v.tutti, p, scrivendo);
      if (dove !== 0 && /^[a-e]\d{1,2}$/.test(p) && v.eco.startsWith(p)) dove = 0;
      if (nellaFamiglia === null) inFamiglia = false;
      if (dove === null) tutte = false;
      else inizio = Math.max(inizio, dove);
    }
    // «carokann» trova «Caro-Kann».
    if (!tutte && !(parole.length === 1 && chiave.length > 3 && v.nomi.some((n) => n.replace(/ /g, '').includes(chiave)))) continue;
    const uguale = v.nomi.includes(q) || v.chiavi.includes(chiave);
    const grado = uguale ? 0 : tutte && inFamiglia ? 1 : v.nomi.some((n) => n.startsWith(q)) ? 2 : 3;
    trovate.push({ a, inizio, grado, variante: grado === 1 && a.name !== a.family ? 1 : 0 });
  }
  if (parole.length > 0) {
    // Se qualcuno ha la parola intera («gambetto di re»), chi combacia solo con l'inizio («re» di «reti») non serve.
    if (trovate.some((t) => t.inizio === 0)) trovate.splice(0, trovate.length, ...trovate.filter((t) => t.inizio === 0));
    trovate.sort(
      (x, y) =>
        x.inizio - y.inizio || x.grado - y.grado || x.variante - y.variante || giocate(y.a) - giocate(x.a) ||
        x.a.uci.length - y.a.uci.length || x.a.eco.localeCompare(y.a.eco) || x.a.name.localeCompare(y.a.name),
    );
  } else {
    trovate.sort((x, y) => giocate(y.a) - giocate(x.a));
  }
  return trovate.map((t) => t.a);
}

export interface Gruppo {
  /** La linea più corta con quel nome. */
  apertura: Opening;
  /** Le altre linee con lo stesso nome (italiano e originale), dalla più corta. */
  altre: Opening[];
}

/** Una riga sola per nome, nel posto della prima voce trovata con quel nome. */
export function raggruppa(aperture: readonly Opening[]): Gruppo[] {
  const perNome = new Map<string, Opening[]>();
  for (const a of aperture) {
    const chiave = `${a.nameIt ?? ''}\n${a.name}`;
    const g = perNome.get(chiave);
    if (g) g.push(a);
    else perNome.set(chiave, [a]);
  }
  return [...perNome.values()].map((g) => {
    const [apertura, ...altre] = [...g].sort((a, b) => a.uci.length - b.uci.length);
    return { apertura: apertura!, altre };
  });
}

export const FEN_INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export interface MossaGiocata {
  uci: string;
  san: string;
  /** Posizione dopo la mossa. */
  fen: string;
}

/** Le mosse dall'inizio, una alla volta. Si ferma alla prima mossa illegale (dati rovinati: non si inventa il seguito). */
export function giocaMosse(uci: readonly string[]): MossaGiocata[] {
  const partita = caricaPosizione(FEN_INIZIALE);
  const out: MossaGiocata[] = [];
  for (const m of uci) {
    try {
      const fatta = partita.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
      out.push({ uci: m, san: fatta.san, fen: partita.fen() });
    } catch {
      break;
    }
  }
  return out;
}
