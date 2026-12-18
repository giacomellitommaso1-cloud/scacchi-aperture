// Insieme delle posizioni da analizzare (V1-017, SPEC 4.4): C1 linee di chess-openings, C2 nodi degli alberi delle chiavi
// candidate, C3 un passo fuori dalle linee, C4 posizioni dopo le mosse della fascia nelle mie posizioni (confutazioni).
// Gli alberi si costruiscono con lo stesso codice di `core/repertoire`. Questo modulo non fa richieste e non inventa dati:
// una frequenza o una valutazione che manca ferma l'albero in quel punto e finisce nell'elenco dei dati mancanti.
import { applicaUci, caricaPosizione, positionKey } from '../../src/core/chess';
import type { Color, Evaluation, Level, LevelStats, Opening } from '../../src/core/model';
import {
  EXPLORER_MOVES_REQUESTED, FIRST_MOVE_MIN_SHARE, FIRST_STEP_SHARE, GRAPH_CAP_POSITIONS, KEYS_PER_GROUP, MIN_EVAL_DEPTH, MIN_PVS_MY_POSITION, WRONG_MOVE_MIN_FREQ,
} from '../../src/core/params';
import {
  atLeast, chooseMyMove, moveFreq, opponentErrorKind, oppRulesForLevel, selectOpponentMoves, sideToMove, usableEval,
} from '../../src/core/repertoire';
import type { AfterData, LeafReason } from '../../src/core/repertoire';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import type { GrafoC1 } from './frequenze';
import { jsonStabile } from './segreti';

export const GRUPPI = ['C1', 'C2', 'C3', 'C4'] as const;
export type Gruppo = (typeof GRUPPI)[number];
export const LIVELLI_TUTTI: readonly Level[] = [1, 2, 3, 4, 5];
const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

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

/** Famiglie e varianti di primo livello la cui linea più corta finisce con una mossa del mio colore. */
export function chiaviCandidate(aperture: readonly Opening[]): ChiaveCandidata[] {
  const membri = new Map<string, string[]>();
  const aggiungi = (nome: string, uci: string[]): void => {
    const corrente = membri.get(nome);
    if (corrente === undefined || uci.length < corrente.length || (uci.length === corrente.length && uci.join(' ') < corrente.join(' '))) membri.set(nome, uci);
  };
  for (const o of aperture) {
    aggiungi(o.family, o.uci);
    aggiungi(o.name.split(',')[0]!, o.uci);
  }
  return [...membri].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).filter(([, l]) => l.length > 0)
    .map(([nome, linea]) => ({ nome, color: linea.length % 2 === 1 ? ('w' as const) : ('b' as const), primaMossa: linea[0]!, linea }));
}

/**
 * Partite di una mossa in una posizione, o `undefined` se non si sa. Mossa elencata: le sue partite. Non elencata:
 * zero solo se `otherGames` è 0 (tutte le partite sono nelle mosse elencate) oppure se la risposta è grezza dell'explorer
 * e ha meno di 20 mosse (elenco completo). Da un checkpoint filtrato o con 20 mosse l'assenza vuol dire «non nota».
 * `filtrata` = la risposta può avere mosse tolte (checkpoint).
 */
export function partiteMossa(s: LevelStats, uci: string, filtrata: boolean): number | undefined {
  const m = s.moves.find((x) => x.uci === uci);
  if (m) return m.games;
  if (s.otherGames === 0) return 0;
  if (!filtrata && s.moves.length < EXPLORER_MOVES_REQUESTED) return 0;
  return undefined;
}

export interface GruppoChiavi { color: Color; level: Level; primaMossa?: string }
/** Chiavi scelte per (colore, livello, prima mossa), per popolarità decrescente poi nome. */
export interface SceltaChiavi {
  gruppo: GruppoChiavi; chiavi: { nome: string; popolarita: number }[]; candidateConDati: number;
  /** Linee con un dato che manca o non si può conoscere. */
  senzaDati: number;
  /** Linee con una mia mossa mai giocata alla fascia (popolarità 0): dato noto, a parte. */
  maiGiocate: number;
}

/** Popolarità alla fascia: prodotto delle frequenze delle MIE mosse lungo la linea; `undefined` se un dato manca o non è noto, 0 se una mossa non è mai stata giocata. */
export async function popolaritaLinea(
  c: ChiaveCandidata, fenIniziale: string, stats: (key: string, fen: string) => Promise<LevelStats | null>, filtrata: (key: string) => boolean = () => false,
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
 * Per un livello: i gruppi (bianco; nero per ogni prima mossa del Bianco con >= 10% delle partite alla radice) e le prime
 * `KEYS_PER_GROUP` chiavi per popolarità. Le chiavi senza dati sulla linea restano fuori e sono contate.
 */
export async function scegliChiavi(
  candidate: readonly ChiaveCandidata[], level: Level, fenIniziale: string, stats: (key: string, fen: string) => Promise<LevelStats | null>,
  filtrata: (key: string) => boolean = () => false,
): Promise<SceltaChiavi[]> {
  const radice = await stats(positionKey(fenIniziale), fenIniziale);
  const prime = new Set<string>();
  if (radice && radice.games > 0) for (const m of radice.moves) if (atLeast(m.games / radice.games, FIRST_MOVE_MIN_SHARE)) prime.add(m.uci);
  const gruppi = new Map<string, { gruppo: GruppoChiavi; voci: { nome: string; popolarita: number }[]; senzaDati: number; maiGiocate: number }>();
  const prendi = (g: GruppoChiavi): { gruppo: GruppoChiavi; voci: { nome: string; popolarita: number }[]; senzaDati: number; maiGiocate: number } => {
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
    else g.voci.push({ nome: c.nome, popolarita: p });
  }
  return [...gruppi.values()]
    .sort((a, b) => ordina(a.gruppo.color + (a.gruppo.primaMossa ?? ''), b.gruppo.color + (b.gruppo.primaMossa ?? '')))
    .map((g) => ({
      gruppo: g.gruppo, senzaDati: g.senzaDati, maiGiocate: g.maiGiocate, candidateConDati: g.voci.length,
      chiavi: g.voci.sort((a, b) => b.popolarita - a.popolarita || (a.nome < b.nome ? -1 : a.nome > b.nome ? 1 : 0)).slice(0, KEYS_PER_GROUP),
    }));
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

// ---- Albero (stessa logica di core/repertoire) --------------------------------------------------
export interface DatiAlbero {
  /** Frequenze della posizione al livello dell'albero; `null` se non ci sono (o non sono state scaricate). */
  stats(key: string, fen: string): Promise<LevelStats | null>;
  /** Valutazione nota della posizione, con fonte e profondità. */
  valutazione(key: string): Evaluation | undefined;
  nomi(key: string): readonly string[];
  /** Vero se le frequenze della posizione vengono da un checkpoint filtrato (mosse rare tolte): l'assenza di una mossa non vuol dire zero. Predefinito: falso (risposta grezza). */
  filtrata?(key: string): boolean;
}
export interface OpzioniAlbero { color: Color; level: Level; chiave?: string; primaMossa?: string; maxMoves?: number }

export interface NodoGrafo {
  key: string; fen: string; ply: number; reach: number; onMain: boolean; mie: number;
  parent?: number; via?: string; my?: string; leaf?: LeafReason; mancaDato?: true;
}
/** Una mia posizione `padre` dove la fascia gioca la mossa `w` diversa dalla mia `mia` (soglia `wrongMoveMinFreq`). */
export interface VoceC4 {
  padre: string; mia: string; w: string; key: string; fen: string; reach: number; freq: number; games: number;
}
/** Una mia posizione con la mia mossa scelta e le sue statistiche; `null` = dato non noto (denominatore della quota C4, SPEC 3.10). */
export interface MiaPosizione { padre: string; mia: string; partitePadre: number | null; partiteMia: number | null }
export interface EsitoAlbero {
  nodi: NodoGrafo[];
  /** Posizioni `P+m` valutate per decidere (non sono nodi dell'albero se la mossa non entra). */
  appoggio: Map<string, string>;
  c4: VoceC4[];
  /** Tutte le mie posizioni con una mossa scelta, anche senza mosse sopra soglia. */
  mie: MiaPosizione[];
  mieSenzaMossa: number;
  /** Valutazioni che servono e mancano (o sono troppo poco profonde): chiave -> linee richieste. */
  richieste: Map<string, number>;
}

export async function costruisciAlbero(o: OpzioniAlbero, fenIniziale: string, dati: DatiAlbero): Promise<EsitoAlbero> {
  const rules = oppRulesForLevel(o.level, o.maxMoves);
  const nodi: NodoGrafo[] = [{ key: positionKey(fenIniziale), fen: fenIniziale, ply: 0, reach: 1, onMain: true, mie: 0 }];
  const appoggio = new Map<string, string>();
  const c4: VoceC4[] = [];
  const mie: MiaPosizione[] = [];
  const richieste = new Map<string, number>();
  let mieSenzaMossa = 0;
  const chiedi = (key: string, linee: number): void => { richieste.set(key, Math.max(richieste.get(key) ?? 0, linee)); };

  for (let i = 0; i < nodi.length; i++) {
    const n = nodi[i]!;
    if (sideToMove(n.key) === o.color) {
      // ---- tocca a me
      const legali = caricaPosizione(n.fen).moves().length;
      if (legali === 0) { n.leaf = 'copertura'; continue; }
      const e = dati.valutazione(n.key);
      if (!usableEval(e, MIN_EVAL_DEPTH) || e.pvs.length < Math.min(MIN_PVS_MY_POSITION, legali)) {
        chiedi(n.key, Math.min(MIN_PVS_MY_POSITION, legali));
        n.leaf = 'analisi-non-disponibile'; n.mancaDato = true; mieSenzaMossa++;
        continue;
      }
      const errore = n.parent === undefined ? 'no' : opponentErrorKind(dati.valutazione(nodi[n.parent]!.key), e, n.via!, o.color);
      const scelta = chooseMyMove({ myColor: o.color, evalP: e, opponentError: errore, ...(o.chiave ? { identityKey: o.chiave, namesAfter: (u: string) => dati.nomi(positionKey(applicaUci(n.fen, u))) } : {}) });
      if (!scelta.ok) { n.leaf = scelta.leaf; n.mancaDato = true; mieSenzaMossa++; continue; }
      n.my = scelta.uci;
      const fen = applicaUci(n.fen, scelta.uci);
      nodi.push({ key: positionKey(fen), fen, ply: n.ply + 1, reach: n.reach, onMain: n.onMain, mie: n.mie + 1, parent: i, via: scelta.uci });
      // ---- C4: ogni mossa frequente della fascia diversa dalla mia
      const s = await dati.stats(n.key, n.fen);
      const mia = s && s.games > 0 ? partiteMossa(s, scelta.uci, dati.filtrata?.(n.key) ?? false) : undefined;
      mie.push({ padre: n.key, mia: scelta.uci, partitePadre: s && s.games > 0 ? s.games : null, partiteMia: mia ?? null });
      if (s && s.games > 0) {
        for (const m of s.moves.slice().sort((a, b) => b.games - a.games || ordina(a.uci, b.uci))) {
          if (m.uci === scelta.uci || m.games < WRONG_MOVE_MIN_FREQ.games || !atLeast(m.games * 100 / s.games, WRONG_MOVE_MIN_FREQ.percent)) continue;
          const f = applicaUci(n.fen, m.uci);
          c4.push({ padre: n.key, mia: scelta.uci, w: m.uci, key: positionKey(f), fen: f, reach: n.reach, freq: moveFreq(m.games, s.games), games: m.games });
        }
      }
      continue;
    }
    // ---- tocca all'avversario
    const s = await dati.stats(n.key, n.fen);
    const evalP = dati.valutazione(n.key);
    if (!usableEval(evalP, MIN_EVAL_DEPTH)) chiedi(n.key, 1);
    const after: Record<string, AfterData> = {};
    if (s && s.games >= rules.minGamesPosition) {
      for (const m of s.moves) {
        const freq = moveFreq(m.games, s.games);
        const coperta = atLeast(freq, rules.freqMin) && atLeast(n.reach * freq, rules.coverageMin);
        if (m.games < rules.minGamesMove || !(coperta || n.onMain)) continue;
        const f = applicaUci(n.fen, m.uci);
        const k = positionKey(f);
        appoggio.set(k, f);
        const ev = dati.valutazione(k);
        if (!usableEval(ev, MIN_EVAL_DEPTH)) chiedi(k, 1);
        const sf = await dati.stats(k, f);
        const piu = sf && sf.games > 0 ? sf.moves.slice().sort((a, b) => b.games - a.games || ordina(a.uci, b.uci))[0] : undefined;
        after[m.uci] = { ...(ev ? { eval: ev } : {}), ...(piu ? { mostPlayedUci: piu.uci } : {}) };
      }
    }
    const sel = selectOpponentMoves({
      fen: n.fen, myColor: o.color, reach: n.reach, stats: s ? { games: s.games, moves: s.moves } : undefined, evalP, after,
      onMainLine: n.onMain, myMovesPlayed: n.mie, rules,
    });
    let incluse = sel.included;
    let principale = sel.mainUci;
    if (n.ply === 0 && o.primaMossa !== undefined && sel.leaf === undefined) {
      incluse = incluse.filter((m) => m.uci === o.primaMossa); // albero del gruppo "prima mossa del Bianco"
      principale = incluse.length > 0 ? o.primaMossa : undefined;
      if (incluse.length === 0) n.leaf = 'copertura';
    }
    if (sel.leaf) { n.leaf = sel.leaf; if (sel.leaf === 'analisi-non-disponibile') n.mancaDato = true; }
    for (const m of incluse) {
      const f = applicaUci(n.fen, m.uci);
      nodi.push({ key: positionKey(f), fen: f, ply: n.ply + 1, reach: n.reach * m.freq, onMain: n.onMain && m.uci === principale, mie: n.mie, parent: i, via: m.uci });
    }
  }
  return { nodi, appoggio, c4, mie, mieSenzaMossa, richieste };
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
  /** Denominatore: Σ (partite(P) − partite(P, mia mossa)) sulle mie posizioni con dati noti. */
  partiteAltreMosse: number;
  /** Numeratore: Σ partite(P, w) delle confutazioni presenti nell'insieme. */
  partiteCoperte: number;
  quota: number | null;
  /** Coppie (P, mia mossa) distinte entrate nel denominatore. */
  posizioniConDati: number;
  /** Coppie distinte fuori dalla quota perché le partite di P o della mia mossa non sono note. */
  posizioniSenzaDato: number;
}
/**
 * SPEC 3.10 per UN livello: Σ partite(P,w) delle confutazioni nell'insieme / Σ_P (partite(P) − partite(P, mia mossa)) su TUTTE le mie
 * posizioni (anche senza mosse sopra soglia), per coppie (P, mia mossa) distinte. Le chiavi non contengono il livello: per più livelli
 * si calcola un livello alla volta e si sommano con `sommaQuote`. Una P con partite non note resta fuori da numeratore e denominatore.
 */
export function quotaC4(voci: readonly VoceC4[], mie: readonly MiaPosizione[], presenti: ReadonlySet<string>): QuotaC4 {
  const note = new Set<string>();
  const ignote = new Set<string>();
  let altre = 0;
  for (const p of mie) {
    const id = `${p.padre}|${p.mia}`;
    if (note.has(id) || ignote.has(id)) continue;
    if (p.partitePadre === null || p.partiteMia === null) { ignote.add(id); continue; }
    note.add(id);
    altre += p.partitePadre - p.partiteMia;
  }
  const viste = new Set<string>();
  let coperte = 0;
  for (const v of voci) {
    const id = `${v.padre}|${v.mia}|${v.w}`;
    if (viste.has(id) || !note.has(`${v.padre}|${v.mia}`) || !presenti.has(v.key)) continue;
    viste.add(id);
    coperte += v.games;
  }
  return { partiteAltreMosse: altre, partiteCoperte: coperte, quota: altre > 0 ? coperte / altre : null, posizioniConDati: note.size, posizioniSenzaDato: ignote.size };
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

// ---- Valutazioni già note (le produce V1-018; qui solo lettura) ---------------------------------
/**
 * Legge `*.json` di una cartella, ognuno `{ "evals": { "<chiave>": Evaluation } }`. Cartella assente = nessuna valutazione.
 * Una voce senza fonte o senza profondità lancia un errore (Regola n.1: niente valutazioni senza metadati).
 */
export function leggiValutazioniNote(cartella: string): Map<string, Evaluation> {
  const out = new Map<string, Evaluation>();
  if (!existsSync(cartella)) return out;
  for (const nome of readdirSync(cartella).filter((n) => n.endsWith('.json')).sort()) {
    const f = JSON.parse(readFileSync(join(cartella, nome), 'utf8')) as { evals?: Record<string, Evaluation> };
    for (const [k, e] of Object.entries(f.evals ?? {})) {
      if (typeof e?.src !== 'string' || !Number.isInteger(e.depth) || !Array.isArray(e.pvs)) throw new Error(`Valutazione senza fonte o profondità: "${k}" in ${nome}`);
      const prima = out.get(k);
      if (!prima || e.depth > prima.depth) out.set(k, e);
    }
  }
  return out;
}
