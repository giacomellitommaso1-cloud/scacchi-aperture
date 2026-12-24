// Insieme delle posizioni da analizzare (V1-017, SPEC 4.4): C1 linee di chess-openings, C2 nodi degli alberi delle chiavi
// candidate, C3 un passo fuori dalle linee, C4 posizioni dopo le mosse della fascia nelle mie posizioni (confutazioni).
// Gli alberi si costruiscono solo con `buildTree` di `core/repertoire` (V1-066): qui non c'è una costruzione propria.
// Questo modulo non fa richieste e non inventa dati: una frequenza o una valutazione che manca ferma l'albero in quel punto
// e finisce nell'elenco dei dati mancanti.
import { applicaUci, positionKey } from '../../src/core/chess';
import type { Color, Level, LevelStats, Opening } from '../../src/core/model';
import { FIRST_MOVE_MIN_SHARE, FIRST_STEP_SHARE, GRAPH_CAP_POSITIONS, IDENTITY_MAX_KEYS, IDENTITY_MY_MOVES, KEYS_PER_GROUP } from '../../src/core/params';
import { atLeast, moveFreq, partiteMossa } from '../../src/core/repertoire';
import type { MiaPosizione, TreeDataProvider, VoceC4 } from '../../src/core/repertoire';
import { gzipSync } from 'node:zlib';
import type { GrafoC1 } from './frequenze';
import { jsonStabile } from './segreti';

export const GRUPPI = ['C1', 'C2', 'C3', 'C4'] as const;
export type Gruppo = (typeof GRUPPI)[number];
export const LIVELLI_TUTTI: readonly Level[] = [1, 2, 3, 4, 5];
const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
export { partiteMossa };
export type { MiaPosizione, VoceC4 };

// ---- Chiavi candidate (SPEC 3.6.4) --------------------------------------------------------------
export interface ChiaveCandidata {
  /** Nome della famiglia o della variante di primo livello (testo prima della prima virgola). */
  nome: string;
  color: Color;
  /** Prima mossa del Bianco (UCI): serve per i gruppi del Nero. */
  primaMossa: string;
  /** Linea più corta (parità: ordine alfabetico delle mosse UCI) tra le aperture del nome. */
  linea: string[];
}

/**
 * Famiglie e varianti di primo livello: per ogni nome la linea più corta, se finisce con una mossa del mio colore. Poi (V1-073):
 * - in più, per il Nero, i nomi della mia sola risposta alla prima mossa (`King's Pawn Game` per 1.e4 e5), anche se la linea più
 *   corta del nome è del Bianco;
 * - un nome deve descrivere una scelta mia: resta solo se la sua famiglia nasce da una mossa del mio colore, oppure se la linea
 *   non contiene nessuna scelta dell'avversario oltre a quella del gruppo (Bianco: 1 mossa; Nero: 2).
 */
export function chiaviCandidate(aperture: readonly Opening[]): ChiaveCandidata[] {
  const corta = (m: Map<string, string[]>, id: string, uci: string[]): void => {
    const corrente = m.get(id);
    if (corrente === undefined || uci.length < corrente.length || (uci.length === corrente.length && uci.join(' ') < corrente.join(' '))) m.set(id, uci);
  };
  const membri = new Map<string, string[]>();
  const famiglie = new Map<string, string[]>();
  const risposte = new Map<string, string[]>();
  const famigliaDi = new Map<string, string>();
  for (const o of aperture) {
    if (o.uci.length === 0) continue;
    corta(famiglie, o.family, o.uci);
    for (const nome of new Set([o.family, o.name.split(',')[0]!])) {
      famigliaDi.set(nome, o.family);
      corta(membri, nome, o.uci);
      if (o.uci.length === 2) corta(risposte, `${nome}|${o.uci[0]!}`, o.uci);
    }
  }
  const voci = [...membri].map(([nome, linea]) => ({ nome, linea }));
  for (const [id, linea] of risposte) {
    const nome = id.slice(0, id.lastIndexOf('|'));
    if (membri.get(nome)!.length % 2 === 1) voci.push({ nome, linea });
  }
  return voci
    .map(({ nome, linea }) => ({ nome, color: linea.length % 2 === 1 ? ('w' as const) : ('b' as const), primaMossa: linea[0]!, linea }))
    .filter((c) => c.linea.length <= (c.color === 'w' ? 1 : 2) || (famiglie.get(famigliaDi.get(c.nome)!)!.length % 2 === 1) === (c.color === 'w'))
    .sort((a, b) => ordina(a.nome, b.nome) || ordina(a.color, b.color) || ordina(a.primaMossa, b.primaMossa));
}

/** Identità di una chiave (V1-073): le mie prime `IDENTITY_MY_MOVES` mosse, come insieme (le trasposizioni coincidono). */
export function identitaChiave(c: Pick<ChiaveCandidata, 'color' | 'linea'>): string {
  return c.linea.filter((_, i) => (i % 2 === 0) === (c.color === 'w')).slice(0, IDENTITY_MY_MOVES[c.color]).sort(ordina).join(' ');
}

export interface GruppoChiavi { color: Color; level: Level; primaMossa?: string }
export interface ChiaveScelta { nome: string; popolarita: number; linea: readonly string[] }
/** Chiavi scelte per (colore, livello, prima mossa), per popolarità decrescente poi nome. */
export interface SceltaChiavi {
  gruppo: GruppoChiavi;
  /** Una per identità: la rappresentante, con le riserve della stessa identità in ordine (si provano se l'albero non è idoneo). */
  chiavi: (ChiaveScelta & { riserve: ChiaveScelta[] })[]; candidateConDati: number;
  /** Chiavi con dati tolte perché hanno le mie stesse prime mosse di una rappresentante (`invece`). */
  tolte: { nome: string; invece: string }[];
  /** Linee con un dato che manca o non si può conoscere. */
  senzaDati: number;
  /** Linee con una mia mossa mai giocata alla fascia (popolarità 0): dato noto, a parte. */
  maiGiocate: number;
}

interface VoceScelta { nome: string; popolarita: number; linea: string[]; identita: string }

/**
 * Le voci raccolte per identità, in ordine di popolarità (parità: linea più corta, poi nome): la prima di ogni gruppo è la
 * rappresentante. La popolarità si arrotonda perché i prodotti uguali restino pari.
 */
function perIdentita(voci: readonly VoceScelta[]): VoceScelta[][] {
  const p = (v: VoceScelta): number => Math.round(v.popolarita * 1e9);
  const gruppi = new Map<string, VoceScelta[]>();
  for (const v of [...voci].sort((a, b) => p(b) - p(a) || a.linea.length - b.linea.length || ordina(a.nome, b.nome))) {
    const g = gruppi.get(v.identita);
    if (g) g.push(v);
    else gruppi.set(v.identita, [v]);
  }
  return [...gruppi.values()];
}
const chiaveScelta = ({ nome, popolarita, linea }: VoceScelta): ChiaveScelta => ({ nome, popolarita, linea });

/** Popolarità alla fascia: prodotto delle frequenze delle MIE mosse lungo la linea; `undefined` se un dato manca o non è noto, 0 se una mossa non è mai stata giocata. */
export async function popolaritaLinea(
  c: ChiaveCandidata, fenIniziale: string, stats: TreeDataProvider['stats'], filtrata: (key: string) => boolean = () => false,
): Promise<number | undefined> {
  let fen = fenIniziale;
  let p = 1;
  for (const [i, uci] of c.linea.entries()) {
    const mia = (c.color === 'w') === (i % 2 === 0);
    if (mia) {
      const s = await stats(positionKey(fen), fen);
      if (!s || s.games <= 0) return undefined;
      const g = partiteMossa(s, uci, filtrata(positionKey(fen)));
      if (g === undefined) return undefined; // non si sa (checkpoint filtrato o oltre le 20 mosse chieste)
      p *= moveFreq(g, s.games);
    }
    fen = applicaUci(fen, uci);
  }
  return p;
}

/**
 * Per un livello: i gruppi (bianco; nero per ogni prima mossa del Bianco con >= 10% delle partite alla radice); in ogni gruppo una
 * sola chiave per identità delle mie mosse (la più popolare; parità: linea più corta, poi nome), poi le prime `KEYS_PER_GROUP`
 * per popolarità. Le altre chiavi della stessa identità restano come riserve (al più `IDENTITY_MAX_KEYS` chiavi in tutto).
 * Le chiavi senza dati sulla linea restano fuori e sono contate.
 */
export async function scegliChiavi(
  candidate: readonly ChiaveCandidata[], level: Level, fenIniziale: string, stats: TreeDataProvider['stats'],
  filtrata: (key: string) => boolean = () => false,
): Promise<SceltaChiavi[]> {
  const radice = await stats(positionKey(fenIniziale), fenIniziale);
  const prime = new Set<string>();
  if (radice && radice.games > 0) for (const m of radice.moves) if (atLeast(m.games / radice.games, FIRST_MOVE_MIN_SHARE)) prime.add(m.uci);
  const gruppi = new Map<string, { gruppo: GruppoChiavi; voci: VoceScelta[]; senzaDati: number; maiGiocate: number }>();
  const prendi = (g: GruppoChiavi): { gruppo: GruppoChiavi; voci: VoceScelta[]; senzaDati: number; maiGiocate: number } => {
    const id = `${g.color}|${g.primaMossa ?? ''}`;
    if (!gruppi.has(id)) gruppi.set(id, { gruppo: g, voci: [], senzaDati: 0, maiGiocate: 0 });
    return gruppi.get(id)!;
  };
  for (const c of candidate) {
    if (c.color === 'b' && !prime.has(c.primaMossa)) continue; // le altre prime mosse si coprono senza chiave (SPEC 3.6.4)
    const g = prendi(c.color === 'w' ? { color: 'w', level } : { color: 'b', level, primaMossa: c.primaMossa });
    const p = await popolaritaLinea(c, fenIniziale, stats, filtrata);
    if (p === undefined) g.senzaDati++;
    else if (p <= 0) g.maiGiocate++;
    else g.voci.push({ nome: c.nome, popolarita: p, linea: c.linea, identita: identitaChiave(c) });
  }
  return [...gruppi.values()]
    .sort((a, b) => ordina(a.gruppo.color + (a.gruppo.primaMossa ?? ''), b.gruppo.color + (b.gruppo.primaMossa ?? '')))
    .map((g) => {
      const identita = perIdentita(g.voci);
      return {
        gruppo: g.gruppo, senzaDati: g.senzaDati, maiGiocate: g.maiGiocate, candidateConDati: g.voci.length,
        chiavi: identita.slice(0, KEYS_PER_GROUP).map(([prima, ...altre]) => ({ ...chiaveScelta(prima!), riserve: altre.slice(0, IDENTITY_MAX_KEYS - 1).map(chiaveScelta) })),
        tolte: identita.flatMap(([prima, ...altre]) => altre.map((v) => ({ nome: v.nome, invece: prima!.nome }))).sort((a, b) => ordina(a.nome, b.nome)),
      };
    });
}

// ---- Nomi delle aperture per posizione (regola "identità", SPEC 3.6.3) --------------------------
export function nomiPerPosizione(aperture: readonly Opening[]): Map<string, string[]> {
  const m = new Map<string, string[]>();
  for (const o of aperture) {
    const l = m.get(o.key) ?? [];
    l.push(o.name);
    m.set(o.key, l);
  }
  return m;
}

// ---- C3: un passo fuori dalle linee -------------------------------------------------------------
export interface VoceC3 { key: string; fen: string; peso: number }
/** Figli di C1 raggiunti con mosse giocate in >= 10% delle partite di un livello e con >= 50 partite, non già in C1. */
export function calcolaC3(grafo: GrafoC1, tenute: Partial<Record<Level, ReadonlyMap<string, LevelStats>>>): Map<string, VoceC3> {
  const out = new Map<string, VoceC3>();
  for (const l of LIVELLI_TUTTI) {
    const t = tenute[l];
    if (!t) continue;
    for (const [k, s] of [...t].sort(([a], [b]) => ordina(a, b))) {
      const nodo = grafo.nodi.get(k);
      if (!nodo || s.games <= 0) continue;
      for (const m of s.moves) {
        if (m.games < FIRST_STEP_SHARE.c3MinGames || !atLeast(m.games / s.games, FIRST_STEP_SHARE.c3MinShare)) continue;
        const fen = applicaUci(nodo.fen, m.uci);
        const kf = positionKey(fen);
        if (grafo.nodi.has(kf)) continue;
        const prima = out.get(kf);
        if (!prima) out.set(kf, { key: kf, fen, peso: m.games });
        else if (m.games > prima.peso) prima.peso = m.games;
      }
    }
  }
  return out;
}

// ---- Unione, tetto, quota ----------------------------------------------------------------------
export interface Voce { fen: string; gruppi: Set<Gruppo>; linee: number; peso3: number; peso4: number }
export type Insieme = Map<string, Voce>;

export function aggiungiAllInsieme(ins: Insieme, key: string, fen: string, g: Gruppo, linee: number, peso = 0): void {
  const v = ins.get(key) ?? { fen, gruppi: new Set<Gruppo>(), linee: 0, peso3: 0, peso4: 0 };
  v.gruppi.add(g);
  v.linee = Math.max(v.linee, linee);
  if (g === 'C3') v.peso3 = Math.max(v.peso3, peso);
  if (g === 'C4') v.peso4 = Math.max(v.peso4, peso);
  ins.set(key, v);
}

export interface Riduzione { passo: 'C3' | 'C4'; rimosse: number }
/** Se l'insieme supera il tetto: prima si tolgono le posizioni solo di C3 (peso più basso), poi quelle solo di C3/C4 per peso C4. */
export function applicaTetto(ins: Insieme, tetto: number = GRAPH_CAP_POSITIONS): Riduzione[] {
  const riduzioni: Riduzione[] = [];
  const togli = (passo: 'C3' | 'C4', candidati: [string, Voce][], peso: (v: Voce) => number): void => {
    if (ins.size <= tetto) return;
    candidati.sort(([ka, a], [kb, b]) => peso(a) - peso(b) || ordina(ka, kb));
    let rimosse = 0;
    for (const [k] of candidati) {
      if (ins.size <= tetto) break;
      ins.delete(k);
      rimosse++;
    }
    riduzioni.push({ passo, rimosse });
  };
  togli('C3', [...ins].filter(([, v]) => v.gruppi.size === 1 && v.gruppi.has('C3')), (v) => v.peso3);
  togli('C4', [...ins].filter(([, v]) => !v.gruppi.has('C1') && !v.gruppi.has('C2')), (v) => v.peso4);
  if (ins.size > tetto) throw new Error(`Tetto di ${tetto} posizioni superato anche senza C3 e C4 (${ins.size}): servono meno chiavi candidate (decisione da comunicare all'utente)`);
  return riduzioni;
}

export interface QuotaC4 {
  /** Denominatore: Σ (partite(P) − partite delle mie mosse in P) sulle mie posizioni con dati noti, una P una volta sola. */
  partiteAltreMosse: number;
  /** Numeratore: Σ partite(P, w) delle confutazioni presenti nell'insieme, con w diversa da ogni mia mossa in P. */
  partiteCoperte: number;
  quota: number | null;
  /** Posizioni P distinte entrate nel denominatore. */
  posizioniConDati: number;
  /** Posizioni P distinte fuori dalla quota perché le partite di P o di una mia mossa non sono note. */
  posizioniSenzaDato: number;
}
/**
 * SPEC 3.10 per UN livello: Σ partite(P,w) delle confutazioni nell'insieme / Σ_P (partite(P) − partite delle mie mosse in P) su TUTTE
 * le mie posizioni (anche senza mosse sopra soglia). Una P conta UNA volta sola, anche se due alberi vi scelgono mosse diverse
 * (DECISIONS, V1-066): le «mie mosse» in P sono l'insieme di quelle scelte, e una confutazione `w` che è la mossa scelta da un altro
 * albero non conta. Le chiavi non contengono il livello: per più livelli si calcola un livello alla volta e si sommano con
 * `sommaQuote`. Una P con partite non note (sue o di una mia mossa) resta fuori da numeratore e denominatore.
 */
export function quotaC4(voci: readonly VoceC4[], mie: readonly MiaPosizione[], presenti: ReadonlySet<string>): QuotaC4 {
  const perPosizione = new Map<string, { partitePadre: number | null; mosse: Map<string, number | null> }>();
  for (const p of mie) {
    const v = perPosizione.get(p.padre) ?? { partitePadre: p.partitePadre, mosse: new Map<string, number | null>() };
    v.mosse.set(p.mia, p.partiteMia);
    perPosizione.set(p.padre, v);
  }
  const note = new Map<string, ReadonlySet<string>>();
  let ignote = 0;
  let altre = 0;
  for (const [padre, v] of [...perPosizione].sort(([a], [b]) => ordina(a, b))) {
    const giocate = [...v.mosse.values()];
    if (v.partitePadre === null || giocate.some((g) => g === null)) { ignote++; continue; }
    note.set(padre, new Set(v.mosse.keys()));
    altre += v.partitePadre - giocate.reduce<number>((t, g) => t + (g ?? 0), 0);
  }
  const viste = new Set<string>();
  let coperte = 0;
  for (const v of voci) {
    const id = `${v.padre}|${v.w}`;
    const mieMosse = note.get(v.padre);
    if (viste.has(id) || mieMosse === undefined || mieMosse.has(v.w) || !presenti.has(v.key)) continue;
    viste.add(id);
    coperte += v.games;
  }
  return { partiteAltreMosse: altre, partiteCoperte: coperte, quota: altre > 0 ? coperte / altre : null, posizioniConDati: note.size, posizioniSenzaDato: ignote };
}
/** Somma le quote dei singoli livelli (numeratori con numeratori, denominatori con denominatori). */
export function sommaQuote(quote: readonly QuotaC4[]): QuotaC4 {
  const t = quote.reduce((a, q) => ({
    partiteAltreMosse: a.partiteAltreMosse + q.partiteAltreMosse, partiteCoperte: a.partiteCoperte + q.partiteCoperte,
    posizioniConDati: a.posizioniConDati + q.posizioniConDati, posizioniSenzaDato: a.posizioniSenzaDato + q.posizioniSenzaDato,
  }), { partiteAltreMosse: 0, partiteCoperte: 0, posizioniConDati: 0, posizioniSenzaDato: 0 });
  return { ...t, quota: t.partiteAltreMosse > 0 ? t.partiteCoperte / t.partiteAltreMosse : null };
}

// ---- File di uscita (byte identici a parità di dati) -----------------------------------------------
export interface FileGrafo { buf: Buffer; testo: string }
const gz = (o: unknown): FileGrafo => { const testo = jsonStabile(o); return { buf: gzipSync(Buffer.from(testo), { level: 9 }), testo }; };
const arrotonda9 = (x: number): number => Math.round(x * 1e9) / 1e9;
/** Costruisce `posizioni.json.gz` e `pendenti.json.gz`: l'ordine di inserimento nelle mappe non cambia i byte. */
export function costruisciFileGrafo(
  ins: ReadonlyMap<string, Voce>, parametri: unknown, pendFrequenze: Record<string, string[]>, pendEval: ReadonlyMap<string, number>,
): { posizioni: FileGrafo; pendenti: FileGrafo; pendValutazioni: [string, number][] } {
  const righe = [...ins].sort(([a], [b]) => ordina(a, b)).map(([k, v]) => [k, [...v.gruppi].sort().join(','), v.linee, v.peso4 > 0 ? arrotonda9(v.peso4) : null]);
  const pendValutazioni = [...pendEval].filter(([k]) => ins.has(k)).sort(([a], [b]) => ordina(a, b));
  return {
    posizioni: gz({ formatVersion: 1, tipo: 'grafo-posizioni', colonne: ['chiave', 'gruppi', 'lineeRichieste', 'pesoC4'], parametri, posizioni: righe }),
    pendenti: gz({ formatVersion: 1, tipo: 'grafo-pendenti', frequenzeDaScaricare: pendFrequenze, valutazioniPerGliAlberi: pendValutazioni }),
    pendValutazioni,
  };
}

// ---- Valutazioni già note (le produce `data:valutazioni`, V1-018) ----------------------------------
// Formato fissato in `scripts/lib/valutazioni.ts` (file `tipo: "valutazioni"`, compatto, con fonti nel file): ogni valutazione è
// validata alla lettura (fonte nel registro, profondità >= 18). Cartella o checkpoint assenti = nessuna valutazione.
export { leggiValutazioniNote } from './valutazioni';
