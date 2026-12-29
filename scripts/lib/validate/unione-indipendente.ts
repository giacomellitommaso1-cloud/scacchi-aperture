// Ricontrollo indipendente dell'albero unico (SPEC_UNICA 1.3, 1.4, 2 e 5), usato da V5.
// NON importa `unisciAlberi`, `costruisciIndice`, `popolaritaSommata` né `conFrequenzeTutti`: le regole sono riscritte qui
// dalla specifica. Se il file pubblicato e questo ricalcolo non coincidono, lo dice V5. Costruiscono i dati solo i file
// `scripts/data-*.ts` e `scripts/lib/*` della pipeline; qui non c'è nessuna copia del loro codice.
import { applicaUci, positionKey } from '../../../src/core/chess';
import type { Color, Level, PositionRecord, RepertoireTree, TreeNode } from '../../../src/core/model';

type Obj = Record<string, unknown>;

/** Fasce che SPEC_UNICA 1.3 richiede per le aperture che non erano tra le 12 più giocate. Copia di `FASCE_EXTRA`: la sincronia è in test. */
export const FASCE_ATTESE: readonly { nome: string; colore: Color; fasce: readonly Level[] }[] = [
  { nome: "Queen's Pawn Game: Accelerated London System", colore: 'w', fasce: [4, 5] },
  { nome: "Bishop's Opening", colore: 'w', fasce: [5] },
  { nome: "Queen's Gambit", colore: 'w', fasce: [1] },
  { nome: 'Ruy Lopez', colore: 'w', fasce: [1] },
  { nome: "King's Indian Defense", colore: 'w', fasce: [2] },
];

/** Posizione iniziale in FEN, per la popolarità e per il colore di chi muove. */
const FEN_INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const LIVELLI: readonly Level[] = [1, 2, 3, 4, 5];
const EPS = 1e-12;

/** Id senza la cifra della fascia: «w2-italian-game» → «w-italian-game». Regola scritta qui (SPEC_UNICA 1.4). */
export const idSenzaFasciaIndip = (id: string): string => id.replace(/^([wb])[1-5]-/, '$1-');

/** Fasce attese di un albero: quelle dei file per fascia, quelle del file delle fasce extra, e quelle di FASCE_ATTESE. */
export function fasceAttese(key: string | undefined, colore: Color, fornite: readonly Level[]): Level[] {
  const extra = FASCE_ATTESE.filter((a) => a.nome === key && a.colore === colore).flatMap((a) => a.fasce);
  return [...new Set([...fornite, ...extra])].sort((a, b) => a - b);
}

/** Conteggi di una posizione per il filtro «tutti»: ogni fascia presente, sommata. `undefined` se la mossa non c'è. */
export function frequenzaTuttiIndip(record: Pick<PositionRecord, 'stats'> | undefined, uci: string): number | undefined {
  let totale = 0, mossa = 0, trovata = false;
  for (const l of LIVELLI) {
    const s = record?.stats?.[l];
    if (!s) continue;
    totale += s.games;
    for (const m of s.moves) if (m.uci === uci) { mossa += m.games; trovata = true; }
  }
  return trovata && totale > 0 ? mossa / totale : undefined;
}

/** Posizioni (chiavi) toccate da una linea, senza la iniziale: l'ultima è la posizione della chiave. */
export function posizioniLinea(linea: readonly string[]): string[] {
  let fen = FEN_INIZIALE;
  return linea.map((uci) => { fen = applicaUci(fen, uci); return positionKey(fen); });
}

/**
 * Popolarità: prodotto, lungo la linea, della quota di ogni mia mossa sulle partite di tutte le fasce che hanno la posizione.
 * `undefined` se una mia mossa non ha partite. Regola di SPEC_UNICA 3 (`pop` unico), riscritta qui.
 */
export function popolaritaIndip(colore: Color, linea: readonly string[], posizioni: ReadonlyMap<string, Pick<PositionRecord, 'stats'>>): number | undefined {
  let fen = FEN_INIZIALE;
  let p = 1;
  let mie = 0;
  for (const uci of linea) {
    const key = positionKey(fen);
    const muove = fen.split(' ')[1];
    let partite = 0, totale = 0;
    for (const l of LIVELLI) {
      const s = posizioni.get(key)?.stats?.[l];
      if (!s) continue;
      totale += s.games;
      partite += s.moves.find((m) => m.uci === uci)?.games ?? 0;
    }
    if (muove === colore) {
      mie++;
      if (!(totale > 0)) return undefined;
      p *= partite / totale;
    }
    fen = applicaUci(fen, uci);
  }
  return mie > 0 ? p : undefined;
}

/** Un'unione calcolata qui: stessa forma di `AlberoUnito`, più gli errori trovati nei dati di partenza. */
export interface UnioneAttesa {
  id: string;
  color: Color;
  key?: string;
  label?: string;
  firstMove?: string;
  bands: Level[];
  params: Obj;
  nodes: Obj[];
  metrics: { solidityCp: number; positions: number[] };
  errori: string[];
}

/** Percorso di un nodo dalla radice: la lista delle mosse «via». Niente cicli: il padre deve venire prima del figlio. */
function percorsoDi(t: RepertoireTree, errori: string[]): (string[] | undefined)[] {
  const out: (string[] | undefined)[] = [];
  t.nodes.forEach((n, i) => {
    if (n.parent === undefined) { out[i] = []; return; }
    if (!(n.parent < i) || out[n.parent] === undefined) { errori.push(`nodo ${i}: padre ${n.parent} non prima del figlio`); return; }
    out[i] = [...out[n.parent]!, n.via ?? ''];
  });
  return out;
}

/**
 * L'unione delle fasce di una stessa apertura, con regole proprie. Le posizioni si riconoscono dal percorso delle mosse «via»;
 * ordine dei nodi: profondità, giro, `reach` decrescente, percorso. Un conflitto (due posizioni nello stesso percorso, due mie
 * mosse diverse) è un errore, non una scelta in silenzio.
 */
export function unioneAttesa(alberi: readonly RepertoireTree[]): UnioneAttesa {
  const errori: string[] = [];
  const ordinati = [...alberi].sort((a, b) => a.level - b.level);
  const primo = ordinati[0];
  if (!primo) return { id: '', color: 'w', bands: [], params: {}, nodes: [], metrics: { solidityCp: 0, positions: [] }, errori: ['nessun albero da unire'] };
  const id = idSenzaFasciaIndip(primo.id);
  const bands = ordinati.map((a) => a.level);
  if (new Set(bands).size !== bands.length) errori.push(`fascia ripetuta in ${id}`);
  for (const a of ordinati) {
    if (idSenzaFasciaIndip(a.id) !== id || a.color !== primo.color || a.key !== primo.key || a.firstMove !== primo.firstMove) {
      errori.push(`"${a.id}" non è la stessa apertura di "${primo.id}"`);
    }
  }

  interface Presenza { livello: Level; nodo: TreeNode; foglia: boolean }
  interface Posto { percorso: string[]; presenze: Presenza[] }
  const posti = new Map<string, Posto>();
  // La mia mossa di ogni posizione (per chiave, anche per trasposizione): due mosse diverse tra fasce sono un conflitto.
  const mie = new Map<string, { uci: string; livello: Level }>();
  for (const t of ordinati) {
    const percorsi = percorsoDi(t, errori);
    const conFigli = new Set(t.nodes.map((n) => n.parent).filter((x): x is number => x !== undefined));
    t.nodes.forEach((n, i) => {
      const p = percorsi[i];
      if (!p) return;
      const k = JSON.stringify(p);
      let posto = posti.get(k);
      if (!posto) posti.set(k, (posto = { percorso: p, presenze: [] }));
      else if (posto.presenze[0]!.nodo.key !== n.key) errori.push(`percorso ${p.join(' ') || '(radice)'} con due posizioni diverse`);
      posto.presenze.push({ livello: t.level, nodo: n, foglia: !conFigli.has(i) });
      if (!n.my) return;
      const gia = mie.get(n.key);
      if (!gia) mie.set(n.key, { uci: n.my.uci, livello: t.level });
      else if (gia.uci !== n.my.uci) {
        errori.push(`conflitto sulla mia mossa in «${n.key}»: ${gia.uci} (fascia ${gia.livello}) e ${n.my.uci} (fascia ${t.level})`);
      }
    });
  }

  // Ordine: profondità, giro, reach decrescente (del giro), percorso. Il giro è la fascia più bassa del posto.
  const elenco = [...posti.values()].sort((a, b) => {
    const pa = a.presenze[0]!, pb = b.presenze[0]!;
    return a.percorso.length - b.percorso.length || pa.livello - pb.livello || pb.nodo.reach - pa.nodo.reach
      || (a.percorso.join(' ') < b.percorso.join(' ') ? -1 : a.percorso.join(' ') > b.percorso.join(' ') ? 1 : 0);
  });
  const indiceDi = new Map(elenco.map((p, i) => [JSON.stringify(p.percorso), i] as const));

  const nodes: Obj[] = elenco.map((posto) => {
    const primoP = posto.presenze[0]!;
    const fine = posto.presenze.filter((x) => x.foglia);
    const mia = posto.presenze.find((x) => x.nodo.my);
    // Mosse dell'avversario: la prima fascia che le elenca (`da`), senza ripetizioni.
    const opp: Obj[] = [];
    const visti = new Set<string>();
    for (const x of posto.presenze) for (const m of x.nodo.opp ?? []) {
      if (!visti.has(m.uci)) { visti.add(m.uci); opp.push({ ...m, da: x.livello }); }
    }
    const esclusi: Obj[] = [];
    const visti2 = new Set<string>();
    for (const x of posto.presenze) for (const m of x.nodo.excluded ?? []) {
      if (m.reason === 'campione-piccolo' || visti.has(m.uci) || visti2.has(m.uci)) continue;
      visti2.add(m.uci); esclusi.push({ ...m, da: x.livello });
    }
    const foglia = [...fine].reverse().find((x) => x.nodo.leaf)?.nodo.leaf;
    const nodo: Obj = {
      key: primoP.nodo.key, ply: primoP.nodo.ply, reach: primoP.nodo.reach, giro: primoP.livello,
      fasce: posto.presenze.map((x) => x.livello),
    };
    if (posto.percorso.length > 0) {
      const padre = indiceDi.get(JSON.stringify(posto.percorso.slice(0, -1)));
      if (padre === undefined) errori.push(`percorso ${posto.percorso.join(' ')} senza il suo padre`);
      else nodo['parent'] = padre;
      nodo['via'] = posto.percorso[posto.percorso.length - 1];
    }
    if (primoP.nodo.main) nodo['main'] = true;
    if (mia) nodo['my'] = mia.nodo.my;
    if (opp.length) nodo['opp'] = opp;
    if (esclusi.length) nodo['excluded'] = esclusi;
    if (fine.length) { nodo['fine'] = fine.map((x) => x.livello); nodo['reachFine'] = fine[0]!.nodo.reach; }
    if (foglia !== undefined) nodo['leaf'] = foglia;
    return nodo;
  });

  // Metriche: la solidità è quella della fascia più bassa; le posizioni con mia mossa fino a ogni giro.
  const solidita = ordinati[0]!.metrics.solidityCp;
  const giroDi = (n: Obj): number => n['giro'] as number;
  const positions = LIVELLI.map((g) => new Set(nodes.filter((n) => n['my'] !== undefined && giroDi(n) <= g).map((n) => n['key'] as string)).size);
  const params: Obj = Object.fromEntries(ordinati.map((a) => [String(a.level), a.params]));
  const label = ordinati.find((a) => a.label !== undefined)?.label;
  return {
    id, color: primo.color, bands,
    ...(primo.key !== undefined ? { key: primo.key } : {}),
    ...(label !== undefined ? { label } : {}),
    ...(primo.firstMove !== undefined ? { firstMove: primo.firstMove } : {}),
    params, nodes, metrics: { solidityCp: solidita, positions }, errori,
  };
}

/** Confronto nodo per nodo tra l'unione attesa e quella del file. Motivi (vuoto = coincidono). Chi scrive il file ha la stessa forma. */
export function confrontaUnione(file: Obj, attesa: UnioneAttesa): string[] {
  const motivi: string[] = [];
  // `freqTutti` è un campo a parte (controllaFreqTutti): qui si confronta l'unione vera e propria.
  const nodiFile = (Array.isArray(file['nodes']) ? (file['nodes'] as Obj[]) : []).map(senzaFreqTutti);
  if (nodiFile.length !== attesa.nodes.length) {
    motivi.push(`numero di nodi diverso (nel file ${nodiFile.length}, ricalcolati ${attesa.nodes.length})`);
  } else {
    nodiFile.forEach((n, i) => {
      if (JSON.stringify(sortKeys(n)) !== JSON.stringify(sortKeys(attesa.nodes[i]!))) motivi.push(`nodo ${i} diverso da quello ricalcolato`);
    });
  }
  return motivi;
}

/** Il nodo del file senza `freqTutti` nelle sue mosse (il campo si controlla a parte). */
function senzaFreqTutti(n: Obj): Obj {
  const togli = (x: unknown): unknown => (Array.isArray(x) ? x.map((m) => { const { freqTutti: _f, ...resto } = m as Obj; return resto; }) : x);
  const out: Obj = { ...n };
  if (out['opp'] !== undefined) out['opp'] = togli(out['opp']);
  if (out['excluded'] !== undefined) out['excluded'] = togli(out['excluded']);
  return out;
}

/** Chiavi in ordine, ricorsivamente (per confrontare senza dipendere dall'ordine di scrittura). */
export function sortKeys(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v !== null && typeof v === 'object') return Object.fromEntries(Object.keys(v as Obj).sort().map((k) => [k, sortKeys((v as Obj)[k])]));
  return v;
}

/** Frequenza di una mossa nelle mosse dell'avversario: il campo `freqTutti` dei nodi, ricontrollato con i dati di `pos/`. */
export function controllaFreqTutti(file: Obj, posizioni: ReadonlyMap<string, Pick<PositionRecord, 'stats'>>): string[] {
  const motivi: string[] = [];
  const nodi = Array.isArray(file['nodes']) ? (file['nodes'] as Obj[]) : [];
  nodi.forEach((n, i) => {
    const key = typeof n['key'] === 'string' ? n['key'] : '';
    for (const campo of ['opp', 'excluded'] as const) {
      for (const m of (Array.isArray(n[campo]) ? (n[campo] as Obj[]) : [])) {
        const uci = String(m['uci']);
        const atteso = frequenzaTuttiIndip(posizioni.get(key), uci);
        const dato = m['freqTutti'];
        if (atteso === undefined) {
          if (dato !== undefined) motivi.push(`nodo ${i} ${uci}: freqTutti ${String(dato)} senza partite nelle fasce pubblicate`);
        } else if (typeof dato !== 'number' || Math.abs(dato - atteso) > EPS) {
          motivi.push(`nodo ${i} ${uci}: freqTutti ${String(dato)}, dalle fasce pubblicate risulta ${atteso}`);
        }
      }
    }
  });
  return motivi;
}

/** Le mie posizioni di un albero unito (ply > 1): per il calcolo delle proposte. */
interface MiaMossa { pos: string; uci: string; reach: number }
export interface VoceAttesa {
  id: string; src: string; color: Color; key: string; nameIt?: string; label?: string; firstMove?: string; bands: Level[];
  metrics: { solidityCp: number; popularity: number; positions: number[] }; keyLine: string[]; mie: MiaMossa[];
}

/** Il «generico» del bianco: un'altra apertura dello stesso colore passa dalla posizione della sua chiave (SPEC_UNICA 2). */
function generica(v: VoceAttesa, tutte: readonly VoceAttesa[]): boolean {
  const mia = posizioniLinea(v.keyLine).at(-1);
  return tutte.some((o) => o.id !== v.id && o.color === v.color && posizioniLinea(o.keyLine).includes(mia!));
}

/** Quota di mosse uguali tra due repertori: reach del minimo sulle posizioni in comune con la stessa mossa, sul totale del più piccolo. */
function quotaUguale(a: readonly MiaMossa[], b: readonly MiaMossa[]): number | undefined {
  const perPos = (ms: readonly MiaMossa[]): Map<string, { uci: string; reach: number }> => {
    const m = new Map<string, { uci: string; reach: number }>();
    for (const x of ms) m.set(x.pos, { uci: x.uci, reach: (m.get(x.pos)?.reach ?? 0) + x.reach });
    return m;
  };
  const ma = perPos(a), mb = perPos(b);
  const somma = (m: Map<string, { reach: number }>): number => [...m.values()].reduce((t, x) => t + x.reach, 0);
  let uguali = 0;
  for (const [pos, x] of ma) {
    const y = mb.get(pos);
    if (y && x.uci === y.uci) uguali += Math.min(x.reach, y.reach);
  }
  const totale = Math.min(somma(ma), somma(mb));
  return totale > 0 ? uguali / totale : undefined;
}

const PROPOSTE_FASCE_MIN = 4;
const SOLIDITA_MIN = -60;
const QUOTA_SIMILE = 0.5;
/** Differenze che fanno dire «pro» o «contro» (SPEC_UNICA 2 e tabella delle metriche): soglie di `params`. */
const SOGLIE = { solidity: 30, popularity: 0.05, positions: 10 } as const;

const cmpId = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/**
 * Indice e proposte ricalcolati da zero (SPEC_UNICA 2). Le regole: candidate con almeno 4 fasce, solidità >= −60, non generiche;
 * per gruppo: la più giocata, poi la più giocata non simile (per il bianco, con altra prima mossa), poi la più corta fino al giro 3
 * non simile. «Simile»: quota di mosse uguali oltre 0,5.
 */
export function indiceAtteso(voci: readonly VoceAttesa[]): { trees: Obj[]; proposals: Obj[] } {
  const ordinate = [...voci].sort((a, b) => cmpId(a.id, b.id));
  const trees = ordinate.map((v) => ({
    id: v.id, src: v.src, color: v.color, key: v.key, bands: v.bands, metrics: v.metrics,
    listed: !(v.color === 'w' && generica(v, ordinate)),
    ...(v.nameIt !== undefined ? { nameIt: v.nameIt } : {}), ...(v.label !== undefined ? { label: v.label } : {}),
    ...(v.firstMove !== undefined ? { firstMove: v.firstMove } : {}),
  }));
  const gruppoDi = (v: VoceAttesa): 'bianco' | 'e4' | 'd4' | undefined => (v.color === 'w' ? 'bianco' : v.keyLine[0] === 'e2e4' ? 'e4' : v.keyLine[0] === 'd2d4' ? 'd4' : undefined);
  const simile = (a: VoceAttesa, b: VoceAttesa): boolean => {
    const q = quotaUguale(a.mie, b.mie);
    return q !== undefined && q > QUOTA_SIMILE + EPS;
  };
  const piuGiocata = (a: VoceAttesa, b: VoceAttesa): number => b.metrics.popularity - a.metrics.popularity || cmpId(a.id, b.id);
  const piuCorta = (a: VoceAttesa, b: VoceAttesa): number => a.metrics.positions[2]! - b.metrics.positions[2]! || piuGiocata(a, b);
  const scegli = (g: 'bianco' | 'e4' | 'd4'): VoceAttesa[] => {
    const candidate = ordinate.filter((v) => gruppoDi(v) === g && v.bands.length >= PROPOSTE_FASCE_MIN
      && v.metrics.solidityCp >= SOLIDITA_MIN - EPS && !generica(v, ordinate));
    const scelte: VoceAttesa[] = [];
    const libere = (): VoceAttesa[] => candidate.filter((v) => !scelte.some((s) => s.id === v.id || simile(s, v)));
    const prima = [...libere()].sort(piuGiocata)[0];
    if (!prima) return scelte;
    scelte.push(prima);
    const seconda = libere().filter((v) => g !== 'bianco' || v.keyLine[0] !== prima.keyLine[0]).sort(piuGiocata)[0];
    if (seconda) scelte.push(seconda);
    const terza = [...libere()].sort(piuCorta)[0];
    if (terza) scelte.push(terza);
    return scelte;
  };
  const confronti = (mia: VoceAttesa, altre: readonly VoceAttesa[]): { pros: Obj[]; cons: Obj[] } => {
    const pros: Obj[] = [], cons: Obj[] = [];
    const misure = [
      { metric: 'solidity', alto: true, soglia: SOGLIE.solidity, v: (x: VoceAttesa) => x.metrics.solidityCp },
      { metric: 'popularity', alto: true, soglia: SOGLIE.popularity, v: (x: VoceAttesa) => x.metrics.popularity },
      { metric: 'positions', alto: false, soglia: SOGLIE.positions, v: (x: VoceAttesa) => x.metrics.positions[4]! },
    ] as const;
    for (const o of [...altre].sort((a, b) => cmpId(a.id, b.id))) {
      for (const m of misure) {
        const val = m.v(mia), altro = m.v(o);
        if (!(Math.abs(val - altro) >= m.soglia - EPS)) continue;
        (val > altro === m.alto ? pros : cons).push({ metric: m.metric, value: val, other: { treeId: o.id, value: altro } });
      }
    }
    return { pros, cons };
  };
  const proposals = (['bianco', 'e4', 'd4'] as const).flatMap((g) => {
    const scelte = scegli(g);
    return scelte.map((v, i) => ({ id: `prop:${v.id}`, treeId: v.id, group: g, order: i + 1, ...confronti(v, scelte.filter((x) => x !== v)) }));
  });
  return { trees, proposals };
}

/** Le mie mosse di un albero unito (come le vede la scheda): nodi con mia mossa a ply > 1. */
export function mieMosse(nodi: readonly Obj[]): MiaMossa[] {
  return nodi.flatMap((n) => (n['my'] && Number(n['ply']) > 1 ? [{ pos: String(n['key']), uci: String((n['my'] as Obj)['uci']), reach: Number(n['reach']) }] : []));
}
