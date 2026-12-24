// data:repertori (V1-022, SPEC 4.2 e 3.6.4-3.6.5): alberi delle chiavi candidate, metriche e proposte, da dati già salvati.
// Gli alberi si costruiscono SOLO con `buildTree` di `core/repertoire` (V1-066). Questo modulo non fa richieste: legge frequenze
// (cache e checkpoint, con lo stesso lettore di `data:grafo`) e valutazioni già note; dove un dato manca l'albero resta
// incompleto e il dato è un pendente. Niente riempitivi: un albero senza tutte le metriche non entra nel file.
import { existsSync, readFileSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import type { Color, Evaluation, Explanation, Level, LevelStats, Proposal, RepertoireFile, RepertoireTree, SourceRef } from '../../src/core/model';
import { FORMAT_VERSION, registryFrom, validateRepertoireFile } from '../../src/core/model';
import { positionKey, applicaUci } from '../../src/core/chess';
import { factsFromProCon, generaSpiegazione } from '../../src/core/explain';
import type { ExplainData, Lexicon } from '../../src/core/explain';
import { SYSTEM_INDEX_MIN, MIN_PROPOSALS_PER_COLOR_LEVEL } from '../../src/core/params';
import { atLeast, buildTree, idAlbero, myMovesOf, selectProposals } from '../../src/core/repertoire';
import type { BuildTreeResult, GroupSelection, KeyCandidate, TreeDataProvider } from '../../src/core/repertoire';
import { FonteExplorer, compatta, espandi, fileCheckpoint, idFonteLivello, leggiFileFrequenze } from './frequenze';
import type { VoceCompatta } from './frequenze';
import { jsonStabile } from './segreti';
import { RADICE } from './token';
import type { ClientHttp } from './http';
import { scegliChiavi } from './grafo';
import type { ChiaveCandidata, GruppoChiavi, SceltaChiavi } from './grafo';

const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const arrotonda = (x: number, d = 6): number => Math.round(x * 10 ** d) / 10 ** d;

// ---- Fornitore dei dati di un livello (lo stesso lettore di data:grafo) -------------------------------------------
export interface FornitoreLivello {
  level: Level;
  dati: TreeDataProvider;
  stats: TreeDataProvider['stats'];
  filtrata: (key: string) => boolean;
  /** Posizioni chieste e assenti da cache e checkpoint. */
  mancanti: Set<string>;
  fonte: FonteExplorer;
  /** Data del checkpoint (se c'è). */
  dataCheckpoint?: string;
  /** Statistiche date finora, per chiave, e quelle del solo checkpoint (per il supplemento). */
  usate: Map<string, LevelStats>;
  checkpoint: ReadonlyMap<string, LevelStats>;
}

// ---- Supplemento delle frequenze usate dagli alberi (nel repository) ----------------------------------------------------
// Gli alberi leggono la cache dell'explorer (risposte intere) prima del checkpoint (mosse tagliate, senza le posizioni a zero
// partite). Perché da un clone pulito si ottengano gli stessi alberi, `data:repertori --pubblica` salva qui le sole posizioni
// in cui i dati usati differiscono dal checkpoint. Sono conteggi interi: non contano come «filtrati».
export const fileSupplemento = (level: Level): string => join(RADICE, 'data', 'riferimento', `frequenze-alberi-l${level}.json.gz`);

// Protezione di ciò che è già pubblicato: senza il supplemento, o con frequenze o valutazioni parziali, un giro successivo può produrre
// meno alberi e meno proposte senza nessun errore. `accettaCalo` è la scelta esplicita di chi cambia le regole (opzione --accetta-calo).
export const fileRepertorioPubblicato = (level: Level): string => join(RADICE, 'public', 'data', 'rep', `${level}.json.gz`);

/** Errore se il livello è già pubblicato e il suo supplemento delle frequenze non c'è. */
export function richiediSupplemento(level: Level, accettaCalo: boolean, pubblicato: string = fileRepertorioPubblicato(level), supplemento: string = fileSupplemento(level)): void {
  if (accettaCalo || !existsSync(pubblicato) || existsSync(supplemento)) return;
  throw new Error(`Livello ${level} già pubblicato ma manca data/riferimento/frequenze-alberi-l${level}.json.gz: senza, gli alberi cambiano. Ripristinalo con git, oppure usa data:repertori --accetta-calo`);
}

/** Errore se il file nuovo ha meno alberi completi o meno proposte di quello pubblicato. */
export function controllaCalo(level: Level, nuovo: Pick<RepertoireFile, 'trees' | 'proposals'>, accettaCalo: boolean, pubblicato: string = fileRepertorioPubblicato(level)): void {
  if (accettaCalo || !existsSync(pubblicato)) return;
  const prima = JSON.parse(gunzipSync(readFileSync(pubblicato)).toString('utf8')) as RepertoireFile;
  if (nuovo.trees.length >= prima.trees.length && nuovo.proposals.length >= prima.proposals.length) return;
  throw new Error(`Livello ${level}: alberi completi ${nuovo.trees.length} (pubblicati ${prima.trees.length}), proposte ${nuovo.proposals.length} (pubblicate ${prima.proposals.length}). Niente è stato scritto. Se il calo è voluto usa --accetta-calo`);
}

export function leggiSupplemento(level: Level, percorso: string = fileSupplemento(level)): Map<string, LevelStats> {
  const out = new Map<string, LevelStats>();
  if (!existsSync(percorso)) return out;
  const f = JSON.parse(gunzipSync(readFileSync(percorso)).toString('utf8')) as { tipo?: string; livello?: number; entries?: Record<string, VoceCompatta> };
  if (f.tipo !== 'frequenze-alberi' || f.livello !== level || f.entries === undefined) throw new Error(`${percorso}: non è il supplemento delle frequenze del livello ${level}`);
  for (const [k, v] of Object.entries(f.entries)) out.set(k, espandi(v, idFonteLivello(level)));
  return out;
}

/** File del supplemento (stessi dati, stessi byte) dalle statistiche usate: solo quelle diverse dal checkpoint. */
export function costruisciSupplemento(level: Level, usate: ReadonlyMap<string, LevelStats>, checkpoint: ReadonlyMap<string, LevelStats>): { testo: string; buf: Buffer; posizioni: number } {
  const entries: Record<string, VoceCompatta> = {};
  for (const k of [...usate.keys()].sort(ordina)) {
    const s = compatta(usate.get(k)!);
    const c = checkpoint.get(k);
    if (c === undefined || jsonStabile(compatta(c)) !== jsonStabile(s)) entries[k] = s;
  }
  const testo = jsonStabile({ formatVersion: FORMAT_VERSION, tipo: 'frequenze-alberi', livello: level, src: idFonteLivello(level), entries });
  return { testo, buf: gzipSync(Buffer.from(testo), { level: 9 }), posizioni: Object.keys(entries).length };
}

/**
 * Frequenze di un livello da cache (risposte dell'explorer già salvate) e checkpoint `data/checkpoint/frequenze-l<N>.json.gz`;
 * valutazioni e nomi dai dati ricevuti. Nessuna richiesta in rete (il client deve essere `soloCache`).
 */
export function creaFornitoreLivello(
  level: Level, client: ClientHttp, valutazioni: ReadonlyMap<string, Evaluation>, nomi: ReadonlyMap<string, readonly string[]>,
  fileCheck: string = fileCheckpoint(level), fileSuppl: string = fileSupplemento(level),
): FornitoreLivello {
  if (!client.soloCache) throw new Error('data:repertori non fa richieste: serve un client in modalità solo-cache');
  const checkpoint = new Map<string, LevelStats>();
  let dataCheckpoint: string | undefined;
  if (existsSync(fileCheck)) {
    const f = leggiFileFrequenze(fileCheck, level);
    for (const [k, v] of Object.entries(f.entries)) checkpoint.set(k, espandi(v, f.src));
    dataCheckpoint = f.fonte.retrievedAt;
  }
  const supplemento = leggiSupplemento(level, fileSuppl);
  const fonte = new FonteExplorer({ client, checkpoint: { [level]: new Map([...checkpoint, ...supplemento]) }, ...(dataCheckpoint ? { dataCheckpoint: { [level]: dataCheckpoint } } : {}) });
  const mancanti = new Set<string>();
  const usate = new Map<string, LevelStats>();
  const daCheckpoint = new Set<string>(); // frequenze prese da un checkpoint (può avere mosse tolte): l'assenza di una mossa non vuol dire zero
  const stats: TreeDataProvider['stats'] = async (key, fen) => {
    const prima = fonte.contatori.assenti;
    const primaCheck = fonte.contatori.checkpoint;
    const s = await fonte.stats(key, fen, level);
    if (fonte.contatori.assenti > prima) mancanti.add(key);
    if (fonte.contatori.checkpoint > primaCheck && !supplemento.has(key)) daCheckpoint.add(key);
    if (s !== null) usate.set(key, s);
    return s;
  };
  const filtrata = (k: string): boolean => daCheckpoint.has(k);
  const dati: TreeDataProvider = { stats, valutazione: (k) => valutazioni.get(k), nomi: (k) => nomi.get(k) ?? [], filtrata };
  return { level, dati, stats, filtrata, mancanti, fonte, usate, checkpoint, ...(dataCheckpoint !== undefined ? { dataCheckpoint } : {}) };
}

// ---- Alberi di un livello -------------------------------------------------------------------------------------------
export interface EsitoChiave {
  id: string;
  gruppo: GruppoChiavi;
  nome: string;
  popolarita: number;
  /** Mosse (UCI) della linea della chiave. */
  linea: readonly string[];
  esito: BuildTreeResult;
  /** Partite nella posizione della chiave al livello (se note). */
  keyGames?: number;
}

/** Un'identità la cui rappresentante non è idonea: le chiavi provate in ordine, con l'esito, e quella usata (`null`: nessuna). */
export interface VoceRiserva {
  colore: Color; primaMossa: string | null; rappresentante: string; usata: string | null;
  provate: { nome: string; stato: BuildTreeResult['stato']; motivo: string | null }[];
}
export interface AlberiLivello { level: Level; scelte: SceltaChiavi[]; alberi: EsitoChiave[]; riserve: VoceRiserva[] }

/**
 * Sceglie le chiavi (KEYS_PER_GROUP più popolari per colore e prima mossa, `scegliChiavi`) PRIMA di costruire gli alberi,
 * poi costruisce ogni albero con `buildTree`. Se la rappresentante di un'identità è `non-idonea` si prova la riserva successiva
 * (V1-073); con `incompleto` ci si ferma e si aspettano i dati. Se nessuna è idonea resta l'albero della rappresentante.
 * Se due alberi avessero lo stesso id è un errore (i file non lo ammettono).
 */
export async function costruisciAlberiLivello(o: {
  level: Level; candidate: readonly ChiaveCandidata[]; fenIniziale: string; fornitore: Pick<FornitoreLivello, 'dati' | 'stats' | 'filtrata'>;
}): Promise<AlberiLivello> {
  const scelte = await scegliChiavi(o.candidate, o.level, o.fenIniziale, o.fornitore.stats, o.fornitore.filtrata);
  const alberi: EsitoChiave[] = [];
  const riserve: VoceRiserva[] = [];
  const visti = new Set<string>();
  for (const sc of scelte) {
    for (const rappresentante of sc.chiavi) {
      const firstMove = sc.gruppo.primaMossa;
      const provate: EsitoChiave[] = [];
      for (const ch of [rappresentante, ...rappresentante.riserve]) {
        const id = idAlbero(sc.gruppo.color, o.level, ch.nome, firstMove);
        if (visti.has(id)) throw new Error(`Due alberi con lo stesso id: ${id}`);
        visti.add(id);
        const esito = await buildTree({ id, color: sc.gruppo.color, level: o.level, key: ch.nome, keyLine: ch.linea, ...(firstMove ? { firstMove } : {}) }, o.fornitore.dati);
        provate.push({ id, gruppo: sc.gruppo, nome: ch.nome, popolarita: ch.popolarita, linea: ch.linea, esito });
        if (esito.stato !== 'non-idonea') break;
      }
      const ultima = provate.at(-1)!;
      const voce = ultima.esito.stato === 'non-idonea' ? provate[0]! : ultima;
      if (voce.esito.tree !== undefined) {
        const fen = voce.linea.reduce((f, u) => applicaUci(f, u), o.fenIniziale);
        const s = await o.fornitore.stats(positionKey(fen), fen);
        if (s !== null && s !== undefined) voce.keyGames = s.games;
      }
      alberi.push(voce);
      if (provate[0]!.esito.stato === 'non-idonea') {
        riserve.push({
          colore: sc.gruppo.color, primaMossa: firstMove ?? null, rappresentante: rappresentante.nome,
          usata: ultima.esito.stato === 'non-idonea' ? null : ultima.nome,
          provate: provate.map((p) => ({ nome: p.nome, stato: p.esito.stato, motivo: motivoStato(p.esito) })),
        });
      }
    }
  }
  return { level: o.level, scelte, alberi, riserve };
}

// ---- Proposte ---------------------------------------------------------------------------------------------------------
/** Chiavi con albero completo (tutte le metriche, nessun pendente): sono le sole candidate alle proposte. */
export function candidateProposte(alberi: readonly EsitoChiave[]): KeyCandidate[] {
  const out: KeyCandidate[] = [];
  for (const a of alberi) {
    if (a.esito.stato !== 'completo' || a.esito.tree === undefined || a.esito.metrics === undefined) continue;
    out.push({
      treeId: a.id, name: a.nome, keyLine: a.linea, color: a.gruppo.color, level: a.gruppo.level, ...(a.gruppo.primaMossa ? { firstMove: a.gruppo.primaMossa } : {}),
      metrics: a.esito.metrics, ...(a.keyGames !== undefined ? { keyGames: a.keyGames } : {}),
      myMoves: myMovesOf(a.esito.tree.nodes),
    });
  }
  return out;
}

export interface OpzioniProCon {
  lessico: Lexicon;
  /** Fonte (registro) cui si collegano i pro e i contro: i dati sono le metriche degli alberi. */
  src: string;
  /** Posizione di riferimento delle spiegazioni di pro e contro (la posizione iniziale). */
  pos: string;
  /** Nomi italiani delle chiavi (nome inglese → italiano); senza voce resta il nome inglese. */
  nomiIt?: ReadonlyMap<string, string>;
}

export interface ProposteLivello {
  /** Proposte pubblicabili: il formato (SPEC 3.6.5, validatore del modello) vuole almeno uno tra pro e contro non vuoto. */
  proposals: Proposal[];
  /** Proposte scelte ma senza nessun pro e nessun contro (nessun testo dai modelli di frase): non entrano nel file, mai un testo inventato. */
  senzaProOContro: { id: string; treeId: string; pros: number; cons: number }[];
  selezioni: GroupSelection[];
  /** Pro e contro che i modelli di frase non hanno prodotto (nessun testo: mai un riempitivo), con il motivo. */
  proConScartati: { treeId: string; tipo: 'pro' | 'contro'; motivo: string }[];
}

/**
 * Proposte per ogni gruppo (colore, livello, prima mossa) dalle SOLE chiavi con albero completo, secondo `selectProposals` (SPEC 3.6.4).
 * La categoria scritta nel file è quella vera della chiave (S >= 0,6 sistema, altrimenti classica e tattica: regola di V5): un
 * riempitivo (manca un tipo nel gruppo) non si spaccia per il tipo mancante. Pro e contro: modelli di frase con le due metriche.
 */
export function costruisciProposte(alberi: readonly EsitoChiave[], o: OpzioniProCon): ProposteLivello {
  const candidate = candidateProposte(alberi);
  const selezioni = selectProposals(candidate);
  const alberoPerId = new Map<string, RepertoireTree>();
  for (const a of alberi) if (a.esito.tree) alberoPerId.set(a.id, a.esito.tree);
  const dati: ExplainData = { position: () => undefined, tree: (id) => alberoPerId.get(id), nameIt: (n) => o.nomiIt?.get(n) };
  const proposals: Proposal[] = [];
  const senzaProOContro: ProposteLivello['senzaProOContro'] = [];
  const scartati: ProposteLivello['proConScartati'] = [];
  for (const sel of selezioni) {
    for (const d of sel.proposals) {
      const albero = alberoPerId.get(d.treeId)!;
      // Un ripiego che non è né sistema né classica e tattica lo dice anche nella categoria: mai un'etichetta non vera.
      const categoria = d.fallback?.keyClass === 'altra' ? 'altra' : atLeast(albero.metrics.S, SYSTEM_INDEX_MIN) ? 'sistema' : 'classica-tattica';
      const genera = (tipo: 'pro' | 'contro', elenco: typeof d.pros): Explanation[] => {
        const out: Explanation[] = [];
        for (const pc of elenco) {
          const [mia, altra] = factsFromProCon(pc);
          if (mia === undefined || altra === undefined) { scartati.push({ treeId: d.treeId, tipo, motivo: 'fatti della metrica incompleti' }); continue; }
          const r = generaSpiegazione(tipo, { metriche: { mia, altra, etichettaAltra: alberoPerId.get(pc.other.treeId)?.label ?? o.nomiIt?.get(pc.other.label) ?? pc.other.label } }, { pos: o.pos, data: dati, lexicon: o.lessico, src: [o.src] });
          if (r.ok) out.push(r.spiegazione);
          else scartati.push({ treeId: d.treeId, tipo, motivo: r.motivo });
        }
        return out;
      };
      const p: Proposal = { id: d.id, treeId: d.treeId, category: categoria, pros: genera('pro', d.pros), cons: genera('contro', d.cons) };
      const fb = d.fallback;
      if (fb !== undefined) {
        if (fb.keyClass !== 'sistema' && fb.keyClass !== 'classica-tattica' && fb.keyClass !== 'altra') throw new Error(`Proposta ${d.id}: ripiego di classe ${fb.keyClass}`);
        p.fallback = { message: fb.message, keyClass: fb.keyClass };
      }
      if (p.pros.length === 0 && p.cons.length === 0) senzaProOContro.push({ id: p.id, treeId: p.treeId, pros: p.pros.length, cons: p.cons.length });
      else proposals.push(p);
    }
  }
  return { proposals, senzaProOContro, selezioni, proConScartati: scartati };
}

// ---- Criterio di accettazione: almeno 2 proposte per colore e livello (Nero: per ogni prima mossa principale del Bianco) ----
export interface VoceCriterio { colore: Color; primaMossa: string | null; proposte: number; alberiCompleti: number; chiaviScelte: number; soddisfatto: boolean }
export interface CriterioProposte { soddisfatto: boolean; voci: VoceCriterio[]; motivi: string[] }

export function criterioProposte(scelte: readonly SceltaChiavi[], alberi: readonly EsitoChiave[], proposals: readonly Proposal[]): CriterioProposte {
  const gruppoDi = new Map(alberi.map((a) => [a.id, a.gruppo] as const));
  const voci: VoceCriterio[] = scelte.map((s) => {
    const mie = proposals.filter((p) => {
      const g = gruppoDi.get(p.treeId);
      return g !== undefined && g.color === s.gruppo.color && (g.primaMossa ?? null) === (s.gruppo.primaMossa ?? null);
    }).length;
    const completi = alberi.filter((a) => a.gruppo.color === s.gruppo.color && (a.gruppo.primaMossa ?? null) === (s.gruppo.primaMossa ?? null) && a.esito.stato === 'completo').length;
    return { colore: s.gruppo.color, primaMossa: s.gruppo.primaMossa ?? null, proposte: mie, alberiCompleti: completi, chiaviScelte: s.chiavi.length, soddisfatto: mie >= MIN_PROPOSALS_PER_COLOR_LEVEL };
  });
  voci.sort((a, b) => ordina(a.colore + (a.primaMossa ?? ''), b.colore + (b.primaMossa ?? '')));
  const motivi: string[] = [];
  for (const colore of ['w', 'b'] as const) {
    const n = voci.filter((v) => v.colore === colore).reduce((t, v) => t + v.proposte, 0);
    if (n < MIN_PROPOSALS_PER_COLOR_LEVEL) motivi.push(`colore ${colore}: ${n} proposte, il minimo è ${MIN_PROPOSALS_PER_COLOR_LEVEL}`);
  }
  for (const v of voci) {
    if (v.colore === 'b' && !v.soddisfatto) motivi.push(`Nero dopo ${v.primaMossa}: ${v.proposte} proposte (alberi completi ${v.alberiCompleti} su ${v.chiaviScelte} chiavi), il minimo è ${MIN_PROPOSALS_PER_COLOR_LEVEL}`);
  }
  return { soddisfatto: motivi.length === 0, voci, motivi };
}

// ---- Statistiche (SPEC 3.6.2: le stime sostituite da numeri veri) ---------------------------------------------------------
export interface MediaAlberi { alberi: number; caricoTeoriaMedio: number | null; lineaPrincipaleMedia: number | null }
/** Carico di teoria = nodi con una mia mossa; linea principale = mie mosse sui nodi `main` (SPEC 3.6.2, punto 4). */
export function mediaAlberi(alberi: readonly { nodes: readonly { my?: unknown; main?: true }[] }[]): MediaAlberi {
  if (alberi.length === 0) return { alberi: 0, caricoTeoriaMedio: null, lineaPrincipaleMedia: null };
  let carico = 0;
  let principale = 0;
  for (const a of alberi) {
    carico += a.nodes.filter((n) => n.my !== undefined).length;
    principale += a.nodes.filter((n) => n.main === true && n.my !== undefined).length;
  }
  return { alberi: alberi.length, caricoTeoriaMedio: arrotonda(carico / alberi.length, 2), lineaPrincipaleMedia: arrotonda(principale / alberi.length, 2) };
}

/** Stime di SPEC 3.6.2 (modello sintetico, «ora»): servono solo al confronto con i numeri veri. */
export const STIMA_SPEC_362: Readonly<Record<number, { caricoTeoria: number; lineaPrincipale: number }>> = {
  1: { caricoTeoria: 18, lineaPrincipale: 8.6 }, 2: { caricoTeoria: 37, lineaPrincipale: 9.9 }, 3: { caricoTeoria: 78, lineaPrincipale: 10.1 },
  4: { caricoTeoria: 166, lineaPrincipale: 11.1 }, 5: { caricoTeoria: 360, lineaPrincipale: 12.6 },
};

// ---- Riepilogo e file ------------------------------------------------------------------------------------------------------
export interface VoceAlbero {
  id: string; colore: Color; primaMossa: string | null; chiave: string; popolaritaChiave: number;
  stato: BuildTreeResult['stato']; motivo: string | null; nodi: number;
  pendenti: { valutazioni: number; frequenze: number };
}

const motivoStato = (e: BuildTreeResult): string | null => {
  if (e.stato === 'non-idonea') return e.nonIdonea ? `${e.nonIdonea.motivo} (mossa ${e.nonIdonea.uci}, semimossa ${e.nonIdonea.ply + 1})` : 'non idonea';
  if (e.stato === 'non-calcolabile') return (e.nonCalcolabile ?? []).map((n) => `${n.metrica}: ${n.motivo}`).join('; ');
  if (e.stato === 'incompleto') {
    const parti: string[] = [];
    if (e.pendenti.valutazioni.length > 0) parti.push(`${e.pendenti.valutazioni.length} valutazioni da ottenere`);
    if (e.pendenti.frequenze.length > 0) parti.push(`${e.pendenti.frequenze.length} frequenze da scaricare`);
    return parti.join(', ');
  }
  return null;
};

export function vociAlberi(alberi: readonly EsitoChiave[]): VoceAlbero[] {
  return alberi.map((a) => ({
    id: a.id, colore: a.gruppo.color, primaMossa: a.gruppo.primaMossa ?? null, chiave: a.nome, popolaritaChiave: arrotonda(a.popolarita), stato: a.esito.stato,
    motivo: motivoStato(a.esito), nodi: a.esito.nodes.length,
    pendenti: { valutazioni: a.esito.pendenti.valutazioni.length, frequenze: a.esito.pendenti.frequenze.length },
  })).sort((x, y) => ordina(x.id, y.id));
}

/** Pendenti dei soli alberi che si pubblicheranno (completi o incompleti: non i non idonei né i non calcolabili). */
export function pendentiAlberi(alberi: readonly EsitoChiave[]): { valutazioni: Map<string, number>; frequenze: Set<string> } {
  const valutazioni = new Map<string, number>();
  const frequenze = new Set<string>();
  for (const a of alberi) {
    if (a.esito.stato !== 'incompleto') continue;
    for (const [k, linee] of a.esito.pendenti.valutazioni) valutazioni.set(k, Math.max(valutazioni.get(k) ?? 0, linee));
    for (const k of a.esito.pendenti.frequenze) frequenze.add(k);
  }
  return { valutazioni, frequenze };
}

/** File del livello (SPEC 3.6.5): solo alberi completi, ordinati per id; le proposte seguono l'ordine degli alberi. */
export function costruisciFileRepertorio(level: Level, alberi: readonly EsitoChiave[], proposals: readonly Proposal[]): RepertoireFile {
  const trees = alberi.filter((a) => a.esito.stato === 'completo' && a.esito.tree !== undefined).map((a) => a.esito.tree!).sort((a, b) => ordina(a.id, b.id));
  return { formatVersion: FORMAT_VERSION, level, trees, proposals: [...proposals].sort((a, b) => ordina(a.id, b.id)) };
}

/** Errori di formato del file (validatore del modello) con il registro delle fonti dato. */
export function erroriFormato(file: RepertoireFile, fonti: readonly SourceRef[]): { path: string; reason: string }[] {
  return validateRepertoireFile(file, { sources: registryFrom(fonti) }).map((e) => ({ path: e.path, reason: e.reason }));
}

/** Fonte `derived` del file dei repertori: dati in ingresso e parametri, per Regola n.1. */
export function fonteRepertori(level: Level, o: {
  retrievedAt: string; frequenze: string; valutazioni: readonly string[]; alberi: number; completi: number; parametri: Record<string, number>;
}): SourceRef {
  return {
    id: `repertori-l${level}`, kind: 'derived', url: 'scripts/data-repertori.ts', retrievedAt: o.retrievedAt, version: 'data:repertori formato 1',
    license: 'derivato dai dati citati in params (le licenze sono quelle delle fonti)',
    params: {
      livello: level, aperture: 'chess-openings', frequenze: o.frequenze, valutazioni: [...o.valutazioni].sort(ordina), alberi: o.alberi, alberiCompleti: o.completi,
      nota: 'alberi e alberiCompleti contano anche gli alberi non pubblicati (nel file entrano solo i completi)',
      ...o.parametri,
    },
  };
}

// ---- Riepilogo di un livello (reports/data/repertori.json) --------------------------------------------------------------------
export interface DatiRiepilogo {
  al: AlberiLivello;
  prop: ProposteLivello;
  criterio: CriterioProposte;
  erroriFormato: { path: string; reason: string }[];
  fonteFrequenze: SourceRef;
  fonteDerivata: SourceRef;
  /** Valutazioni usate dai nodi degli alberi che si pubblicano: per fonte, con profondità minima e massima. */
  valutazioniUsate: Record<string, { posizioni: number; profonditaMin: number; profonditaMax: number }>;
  file: { percorso: string; byte: number; sha256: string } | null;
}

const conta = (xs: readonly string[]): Record<string, number> => {
  const o: Record<string, number> = {};
  for (const x of [...xs].sort(ordina)) o[x] = (o[x] ?? 0) + 1;
  return o;
};

/** Valutazioni (fonte, profondità) delle posizioni dei nodi degli alberi completi o incompleti. */
export function valutazioniUsateDa(alberi: readonly EsitoChiave[], valutazioni: ReadonlyMap<string, Evaluation>): DatiRiepilogo['valutazioniUsate'] {
  const chiavi = new Set<string>();
  for (const a of alberi) if (a.esito.stato === 'completo' || a.esito.stato === 'incompleto') for (const n of a.esito.nodes) chiavi.add(n.key);
  const out: DatiRiepilogo['valutazioniUsate'] = {};
  for (const k of [...chiavi].sort(ordina)) {
    const e = valutazioni.get(k);
    if (!e) continue;
    const v = out[e.src] ?? { posizioni: 0, profonditaMin: e.depth, profonditaMax: e.depth };
    v.posizioni++;
    v.profonditaMin = Math.min(v.profonditaMin, e.depth);
    v.profonditaMax = Math.max(v.profonditaMax, e.depth);
    out[e.src] = v;
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => ordina(a, b)));
}

/** Nome della riserva usata al posto di una rappresentante (`undefined`: nessuna). */
function riservaUsata(al: AlberiLivello, gruppo: GruppoChiavi, rappresentante: string): string | undefined {
  return al.riserve.find((r) => r.colore === gruppo.color && r.primaMossa === (gruppo.primaMossa ?? null) && r.rappresentante === rappresentante)?.usata ?? undefined;
}

/** Riepilogo del livello: solo numeri e testi dei dati, senza date di esecuzione né durate (stessi input, stessi byte). */
export function riepilogoLivello(d: DatiRiepilogo): Record<string, unknown> {
  const { al, prop, criterio } = d;
  const stati = conta(al.alberi.map((a) => a.esito.stato));
  const perGruppo = al.scelte.map((s) => {
    const mie = al.alberi.filter((a) => a.gruppo.color === s.gruppo.color && (a.gruppo.primaMossa ?? null) === (s.gruppo.primaMossa ?? null));
    return {
      colore: s.gruppo.color, primaMossa: s.gruppo.primaMossa ?? null, candidateConDati: s.candidateConDati, candidateSenzaDati: s.senzaDati, candidateMaiGiocate: s.maiGiocate,
      chiaviScelte: s.chiavi.length, stati: conta(mie.map((a) => a.esito.stato)),
    };
  });
  const pend = pendentiAlberi(al.alberi);
  const completi = al.alberi.filter((a) => a.esito.stato === 'completo' && a.esito.tree !== undefined).map((a) => a.esito.tree!);
  const parziali = al.alberi.filter((a) => a.esito.stato === 'incompleto').map((a) => ({ nodes: a.esito.nodes }));
  const stima = STIMA_SPEC_362[al.level];
  const fatte = prop.selezioni.flatMap((s) => s.proposals);
  return {
    livello: al.level,
    fonteFrequenze: { id: d.fonteFrequenze.id, retrievedAt: d.fonteFrequenze.retrievedAt, version: d.fonteFrequenze.version, params: d.fonteFrequenze.params },
    fonteDerivata: { id: d.fonteDerivata.id, retrievedAt: d.fonteDerivata.retrievedAt, params: d.fonteDerivata.params },
    valutazioniUsate: d.valutazioniUsate,
    chiaviScelte: al.scelte.map((s) => ({
      colore: s.gruppo.color, primaMossa: s.gruppo.primaMossa ?? null,
      chiavi: s.chiavi.map((c) => {
        // Con una riserva usata si scrive la chiave dell'albero (nome e popolarità suoi) e al posto di quale sta.
        const usata = c.riserve.find((r) => r.nome === riservaUsata(al, s.gruppo, c.nome));
        return usata === undefined
          ? { nome: c.nome, popolarita: arrotonda(c.popolarita) }
          : { nome: usata.nome, popolarita: arrotonda(usata.popolarita), riservaDi: c.nome };
      }),
    })),
    chiaviTolte: {
      nota: 'chiavi con dati non scelte perché hanno le mie stesse prime mosse della chiave «invece» (identità); le riserve usate non sono qui ma tra le chiavi scelte',
      gruppi: al.scelte.map((s) => {
        const usate = new Set(s.chiavi.map((c) => riservaUsata(al, s.gruppo, c.nome)));
        return { colore: s.gruppo.color, primaMossa: s.gruppo.primaMossa ?? null, elenco: s.tolte.filter((t) => !usate.has(t.nome)) };
      }),
    },
    riserve: { nota: 'identità la cui chiave più popolare non ha un albero idoneo: chiavi provate in ordine e chiave usata (null: nessuna)', elenco: al.riserve },
    alberi: { totale: al.alberi.length, completi: stati['completo'] ?? 0, incompleti: stati['incompleto'] ?? 0, nonIdonei: stati['non-idonea'] ?? 0, nonCalcolabili: stati['non-calcolabile'] ?? 0 },
    perGruppo,
    elenco: vociAlberi(al.alberi),
    pendenti: { valutazioni: pend.valutazioni.size, frequenze: pend.frequenze.size, nota: 'chiavi distinte dei soli alberi incompleti (non i non idonei né i non calcolabili)' },
    proposte: {
      totale: prop.proposals.length,
      sistema: prop.proposals.filter((p) => p.category === 'sistema').length,
      classicaTattica: prop.proposals.filter((p) => p.category === 'classica-tattica').length,
      riempitivi: fatte.filter((x) => x.fallback !== undefined).length,
      criterioMinimoDue: { soddisfatto: criterio.soddisfatto, voci: criterio.voci, motivi: criterio.motivi },
      chiaviGeneriche: {
        nota: 'chiavi idonee non proposte perché la loro posizione sta sulla linea di una chiave più specifica (o viceversa)',
        elenco: prop.selezioni.flatMap((s) => s.generic.map((g) => ({ albero: g.treeId, chiavePiuSpecifica: g.coveredBy }))),
      },
      chiaviSimili: {
        nota: 'chiavi idonee scartate perché troppo uguali a una proposta scelta (quota pesata con reach delle mie mosse uguali, sul repertorio più piccolo)',
        elenco: prop.selezioni.flatMap((s) => s.similar.map((x) => ({ albero: x.treeId, simileA: x.sameAs, quotaMosseUguali: arrotonda(x.share) }))),
      },
      conProConScartati: prop.proConScartati.length,
      proConScartati: prop.proConScartati.slice(0, 20),
      scelteSenzaProESenzaContro: { nota: 'scelte da selectProposals ma non pubblicabili: il formato vuole almeno uno tra pro e contro non vuoto', proposte: [...prop.senzaProOContro].sort((a, b) => ordina(a.id, b.id)) },
    },
    formato: { errori: d.erroriFormato.length, primi: d.erroriFormato.slice(0, 10) },
    stimeSpec362: {
      nota: 'carico di teoria = mie posizioni per albero; linea principale = mie mosse sulla linea principale; solo alberi completi (parziali = incompleti, con i dati che hanno oggi)',
      stimaSpec: { caricoTeoria: stima?.caricoTeoria ?? null, lineaPrincipale: stima?.lineaPrincipale ?? null },
      alberiCompleti: mediaAlberi(completi),
      alberiIncompletiParziali: mediaAlberi(parziali),
    },
    file: d.file,
  };
}

// ---- Uscita e riepilogo (data:repertori) -----------------------------------------------------------------------------------------
/** Rifiuta una cartella di uscita dentro `public/` (lì si scrive solo con --pubblica). */
export function controllaUscita(uscita: string, radice: string): void {
  const rel = relative(resolve(radice, 'public'), resolve(radice, uscita));
  if (rel === '' || (rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel))) {
    throw new Error(`--uscita "${uscita}" è dentro public/: lì si scrive solo con --pubblica. Scegli un'altra cartella (predefinita: .cache/repertori)`);
  }
}

/** Percorso del file scritto, relativo alla radice del progetto (con / come separatore). */
export const percorsoRelativo = (radice: string, assoluto: string): string => relative(radice, assoluto).split(sep).join('/');

export interface DatiRiepilogoPasso { fonti: string[]; dati: Record<string, unknown> }

/** Unisce il riepilogo di questa corsa a quello già scritto: i livelli non rielaborati restano com'erano. */
export function unisciRiepilogo(precedente: unknown, nuovo: DatiRiepilogoPasso): DatiRiepilogoPasso {
  const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
  const prec = isObj(precedente) && isObj(precedente['dati']) ? precedente['dati'] : {};
  const livPrec = isObj(prec['livelli']) ? prec['livelli'] : {};
  const livNuovi = isObj(nuovo.dati['livelli']) ? nuovo.dati['livelli'] : {};
  const livelli: Record<string, unknown> = { ...livPrec, ...livNuovi };
  const elaborati = Object.keys(livelli).map(Number).sort((a, b) => a - b);
  const saltatiNuovi = (Array.isArray(nuovo.dati['livelliSaltati']) ? nuovo.dati['livelliSaltati'] : []) as { livello: number }[];
  const saltatiPrec = (Array.isArray(prec['livelliSaltati']) ? prec['livelliSaltati'] : []) as { livello: number }[];
  const toccati = new Set<number>([...saltatiNuovi.map((x) => x.livello), ...Object.keys(livNuovi).map(Number)]);
  const saltati = [...saltatiPrec.filter((x) => !toccati.has(x.livello) && !elaborati.includes(x.livello)), ...saltatiNuovi].sort((a, b) => a.livello - b.livello);
  const fontiPrec = isObj(precedente) && Array.isArray(precedente['fonti']) ? (precedente['fonti'] as string[]) : [];
  return { fonti: [...new Set([...fontiPrec, ...nuovo.fonti])].sort(ordina), dati: { ...nuovo.dati, livelliElaborati: elaborati, livelliSaltati: saltati, livelli } };
}
