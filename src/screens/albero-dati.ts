// Albero delle linee (V1-042): ricalcolo con le scelte dell'utente, mosse che si possono offrire, stato delle schede e forma a rami.
// L'albero si costruisce solo con `buildTree` di core/repertoire (SPEC 3.6.5) sui dati pubblicati. Regola n.1: se un dato manca
// il ramo non si offre e non si applica; qui non c'è nessun testo né giudizio scacchistico.
import { positionKey, uciToSan, applicaUci } from '../core/chess';
import type { Card, Color, Opening, RepertoireTree, Review, TreeNode } from '../core/model/types';
import { buildTree, candidatesWithinTolerance, INITIAL_FEN, keyLineOf, partiteMossa } from '../core/repertoire';
import type { BuildTreeResult, TreeDataProvider } from '../core/repertoire';
import type { Dati } from '../data';

export type Scelte = readonly { key: string; uci: string }[];

export interface Limiti {
  /** Tolleranza dell'utente in centesimi di pedone. */
  tolleranzaCp: number;
  /** Profondità massima scelta in Avanzate. */
  maxMosse: number;
}

/** Il ricalcolo gira sul thread principale: ogni pochi millisecondi lascia spazio a tocchi e disegno. */
let ultimoRespiro = 0;
async function respira(): Promise<void> {
  if (performance.now() - ultimoRespiro < 12) return;
  await new Promise((fatto) => setTimeout(fatto));
  ultimoRespiro = performance.now();
}

async function fornitore(albero: RepertoireTree, dati: Dati): Promise<TreeDataProvider> {
  const aperture = await dati.aperture();
  const nomi = new Map<string, string[]>();
  for (const o of aperture) nomi.set(o.key, [...(nomi.get(o.key) ?? []), o.name]);
  // I secchi delle posizioni già note si chiedono insieme: la costruzione poi li trova in memoria.
  await Promise.all(albero.nodes.map((n) => dati.posizione(n.key)));
  return {
    stats: async (key) => { await respira(); return (await dati.posizione(key))?.stats?.[albero.level] ?? null; },
    valutazione: async (key) => { await respira(); return (await dati.posizione(key))?.eval; },
    nomi: (key) => nomi.get(key) ?? [],
  };
}

/** Le mie posizioni sulle mosse di partenza dell'apertura (`keyLineOf`): lì la mossa non si cambia. */
export function chiaviApertura(albero: RepertoireTree, aperture: readonly Opening[]): Set<string> {
  const linea = albero.key === undefined ? undefined : keyLineOf(aperture, albero.key, albero.color, albero.firstMove);
  const chiavi = new Set<string>();
  let f = INITIAL_FEN;
  for (const [i, uci] of (linea ?? []).entries()) {
    if ((i % 2 === 0) === (albero.color === 'w')) chiavi.add(positionKey(f));
    f = applicaUci(f, uci);
  }
  return chiavi;
}

/** La mia mossa di un nodo, se si può cambiare: dopo un errore dell'avversario la mossa è fissa (SPEC 3.6.3, regola 1). */
const libera = (n: TreeNode): boolean => !!n.my && n.my.rule !== 'punizione';

/**
 * L'albero ricostruito dai dati. Le mie mosse dell'albero pubblicato entrano come scelte fisse, con quelle dell'utente sopra:
 * la tolleranza più larga serve ad accettare le sue scelte, non a cambiare altre mosse. Senza scelte ridà gli stessi nodi.
 * `null` se le mosse di partenza dell'apertura non si trovano.
 */
export async function ricalcola(
  albero: RepertoireTree, scelte: Scelte, limiti: Limiti, dati: Dati, f?: TreeDataProvider,
): Promise<BuildTreeResult | null> {
  const aperture = await dati.aperture();
  const linea = albero.key === undefined ? undefined : keyLineOf(aperture, albero.key, albero.color, albero.firstMove);
  if (albero.key !== undefined && !linea) return null;
  const provider = f ?? await fornitore(albero, dati);
  const apertura = chiaviApertura(albero, aperture);
  const pubblicate = new Map(albero.nodes.filter(libera).map((n) => [n.key, n.my!]));
  const mie = new Map(scelte.filter((s) => !apertura.has(s.key)).map((s) => [s.key, s.uci]));
  const fisse = new Map([...[...pubblicate].map(([k, m]) => [k, m.uci] as const), ...mie]);
  const pubblicata = albero.params['toleranceCp'] ?? limiti.tolleranzaCp;
  for (;;) {
    const esito = await buildTree({
      id: albero.id, color: albero.color, level: albero.level,
      ...(linea ? { key: albero.key!, keyLine: linea } : {}),
      ...(albero.color === 'b' && albero.firstMove !== undefined ? { firstMove: albero.firstMove } : {}),
      maxMoves: Math.min(limiti.maxMosse, albero.params['maxMoves'] ?? limiti.maxMosse),
      toleranceCp: Math.max(limiti.tolleranzaCp, pubblicata),
      userChoices: Object.fromEntries(fisse),
    }, provider);
    // Posizioni nuove: anche lì vale la tolleranza pubblicata. Se il nome dell'apertura ha fatto scegliere una mossa oltre
    // quella soglia, si gioca la migliore (con la soglia pubblicata sarebbe successo questo) e si ricostruisce.
    let ancora = false;
    for (const n of esito.nodes) {
      if (n.my?.rule !== 'identita' || fisse.has(n.key)) continue;
      const e = (await provider.valutazione(n.key))!;
      const entro = candidatesWithinTolerance(e, albero.color, pubblicata);
      if (entro.some((c) => c.uci === n.my!.uci)) continue;
      fisse.set(n.key, entro[0]!.uci);
      ancora = true;
    }
    if (ancora) continue;
    // «scelta» resta solo sulle mosse davvero cambiate dall'utente.
    for (const n of esito.nodes) {
      if (n.my?.rule !== 'scelta') continue;
      const p = pubblicate.get(n.key);
      if (p?.uci === n.my.uci) n.my = { ...n.my, rule: p.rule };
      else if (!mie.has(n.key)) n.my = { ...n.my, rule: 'migliore' };
    }
    return esito;
  }
}

/** Vero se non manca nessun dato: nessun pendente e nessuna linea ferma per analisi assente. */
const completo = (r: BuildTreeResult): boolean =>
  r.pendenti.valutazioni.length === 0 && r.pendenti.frequenze.length === 0 && r.nodes.every((n) => n.leaf !== 'analisi-non-disponibile');

/** La mossa consigliata dall'albero pubblicato in una posizione, se c'è (le mosse dopo un errore dell'avversario non contano). */
export const consigliata = (albero: RepertoireTree, key: string): string | undefined =>
  albero.nodes.find((n) => n.key === key && libera(n))?.my!.uci;

/** Le scelte che cambiano qualcosa rispetto all'albero pubblicato. */
export const diverse = (albero: RepertoireTree, scelte: Scelte): { key: string; uci: string }[] =>
  scelte.filter((s) => consigliata(albero, s.key) !== s.uci);

/** Perché ciò che l'utente ha chiesto non si vede: le sue mosse, la profondità ridotta, i file che non si leggono. */
export type Motivo = 'mosse' | 'profondita' | 'dati';

export interface Effettivo {
  albero: RepertoireTree;
  /** Con un motivo `albero` è quello pubblicato. */
  motivo?: Motivo;
  /** La profondità di Avanzate ha davvero accorciato le linee. */
  ridotta?: true;
}

/** Vero se l'albero da studiare non è quello pubblicato così com'è. */
export const daRicalcolare = (albero: RepertoireTree, scelte: Scelte, limiti: Limiti): boolean =>
  diverse(albero, scelte).length > 0 || limiti.maxMosse < (albero.params['maxMoves'] ?? limiti.maxMosse);

const fatti = new WeakMap<RepertoireTree, Map<string, Promise<Effettivo>>>();

/** L'albero che l'utente studia davvero: quello pubblicato, oppure ricalcolato con le sue scelte e la sua profondità. */
export function alberoEffettivo(albero: RepertoireTree, scelte: Scelte, limiti: Limiti, dati: Dati): Promise<Effettivo> {
  const cambi = diverse(albero, scelte);
  const intera = albero.params['maxMoves'] ?? limiti.maxMosse;
  if (!daRicalcolare(albero, scelte, limiti)) return Promise.resolve({ albero });
  const chiave = JSON.stringify([scelte, limiti]);
  let memo = fatti.get(albero);
  if (!memo) fatti.set(albero, (memo = new Map()));
  let r = memo.get(chiave);
  if (!r) {
    r = (async (): Promise<Effettivo> => {
      const f = await fornitore(albero, dati);
      let interi = albero.nodes;
      // Le scelte si controllano sulle linee intere: oltre la profondità ridotta non sono sbagliate, solo non si vedono.
      if (cambi.length > 0) {
        const esito = await ricalcola(albero, scelte, { ...limiti, maxMosse: intera }, dati, f);
        const ignorata = !esito || !completo(esito) || cambi.some((c) => {
          const qui = esito.nodes.filter((n) => n.key === c.key && libera(n));
          return qui.length === 0 || qui.some((n) => n.my!.uci !== c.uci);
        });
        if (ignorata) return { albero, motivo: 'mosse' };
        interi = esito.nodes;
        if (limiti.maxMosse >= intera) return { albero: { ...albero, nodes: interi } };
      }
      const corto = await ricalcola(albero, scelte, limiti, dati, f);
      if (!corto || !completo(corto)) return { albero, motivo: 'profondita' };
      return { albero: { ...albero, nodes: corto.nodes }, ...(corto.nodes.length < interi.length ? { ridotta: true as const } : {}) };
    })();
    memo.set(chiave, r);
    void r.catch(() => memo.delete(chiave));
  }
  return r;
}

/** Senza le scelte la cui posizione non si raggiunge più (mossa a monte cambiata). Se mancano dati non si tocca nulla. */
export async function scelteRaggiungibili(albero: RepertoireTree, scelte: Scelte, limiti: Limiti, dati: Dati): Promise<Scelte> {
  const cambi = diverse(albero, scelte);
  if (cambi.length === 0) return scelte;
  const esito = await ricalcola(albero, scelte, { ...limiti, maxMosse: albero.params['maxMoves'] ?? limiti.maxMosse }, dati);
  if (!esito || !completo(esito)) return scelte;
  const via = new Set(cambi.filter((c) => !esito.nodes.some((n) => n.key === c.key && libera(n))).map((c) => c.key));
  return scelte.filter((s) => !via.has(s.key));
}

/** Scelte dell'utente con quella di `key` sostituita (`null` = si torna alla consigliata). */
export const conScelta = (scelte: Scelte, key: string, uci: string | null): { key: string; uci: string }[] =>
  [...scelte.filter((s) => s.key !== key), ...(uci === null ? [] : [{ key, uci }])];

export interface Opzione {
  uci: string;
  san: string;
  /** Quota delle partite della fascia in cui si gioca questa mossa, da 0 a 1. */
  freq: number;
  /** Valutazione della linea del motore, dal punto di vista del Bianco. */
  valutazione: { cp?: number; mate?: number };
  consigliata: boolean;
}

export interface Alternative {
  offerte: Opzione[];
  /** Mosse entro la tolleranza che non si possono offrire perché mancano i dati delle linee che seguono. */
  senzaDati: number;
  /** La posizione segue un errore dell'avversario: si gioca sempre la mossa più forte (SPEC 3.6.3, regola 1). */
  punizione: boolean;
  /** La mossa fa parte delle mosse di partenza dell'apertura: non si cambia. */
  apertura: boolean;
}

/** Le mosse con cui si può davvero sostituire la mia nella posizione del nodo `nodo` di `ora` (albero effettivo). */
export async function alternativeAlla(
  base: RepertoireTree, ora: RepertoireTree, nodo: number, fen: string, scelte: Scelte, limiti: Limiti, dati: Dati,
): Promise<Alternative> {
  const n = ora.nodes[nodo]!;
  const punizione = n.my?.rule === 'punizione';
  const apertura = chiaviApertura(base, await dati.aperture()).has(n.key);
  const vuoto = { offerte: [], senzaDati: 0, punizione, apertura };
  if (!n.my || punizione || apertura) return vuoto;
  const record = await dati.posizione(n.key);
  const stats = record?.stats?.[base.level];
  if (!record?.eval || !stats || stats.games <= 0) return vuoto;
  const candidate = candidatesWithinTolerance(record.eval, base.color, limiti.tolleranzaCp).filter((c) => c.uci !== n.my!.uci);
  const prima = ora.nodes.find((x) => x.parent === nodo);
  const provider = await fornitore(base, dati);
  // Sulle linee intere, come poi controlla `alberoEffettivo`.
  const interi = { ...limiti, maxMosse: base.params['maxMoves'] ?? limiti.maxMosse };
  const offerte: Opzione[] = [];
  let senzaDati = 0;
  for (const c of candidate) {
    const games = partiteMossa(stats, c.uci, false);
    const esito = games === undefined ? null : await ricalcola(base, conScelta(scelte, n.key, c.uci), interi, dati, provider);
    const qui = esito && completo(esito) ? esito.nodes.findIndex((x) => x.key === n.key && libera(x) && x.my!.uci === c.uci) : -1;
    const figlio = qui < 0 ? undefined : esito!.nodes.find((x) => x.parent === qui);
    // Mai un ramo vuoto: se la linea di ora continua, anche quella nuova deve continuare.
    if (!figlio || (figlio.leaf && !prima?.leaf)) { senzaDati++; continue; }
    const pv = record.eval.pvs.find((p) => p.moves[0] === c.uci)!;
    offerte.push({
      uci: c.uci, san: uciToSan(fen, c.uci), freq: games! / stats.games,
      valutazione: { ...(pv.cp !== undefined ? { cp: pv.cp } : {}), ...(pv.mate !== undefined ? { mate: pv.mate } : {}) },
      consigliata: consigliata(base, n.key) === c.uci,
    });
  }
  return { offerte, senzaDati, punizione, apertura };
}

// ---- Stato delle schede -----------------------------------------------------------------------

export type StatoNodo = 'nuova' | 'studio' | 'imparata';

/** Come in Statistiche (SPEC 3.13): imparata = in ripasso e ultima risposta non sbagliata; con un'altra mossa attesa è nuova. */
export function statiSchede(schede: readonly Card[], ripassi: readonly Review[]): (color: Color, key: string, uci: string) => StatoNodo {
  const carte = new Map(schede.filter((c) => !c.deleted).map((c) => [c.id, c]));
  const ultima = new Map<string, Review>();
  for (const r of ripassi) if (!ultima.has(r.cardId) || r.ts >= ultima.get(r.cardId)!.ts) ultima.set(r.cardId, r);
  return (color, key, uci) => {
    const c = carte.get(`${color}:${key}`);
    if (!c || c.uci !== uci || (c.state === 0 && c.reps === 0)) return 'nuova';
    return c.state === 2 && ultima.get(c.id)?.rating !== 1 ? 'imparata' : 'studio';
  };
}

// ---- Forma a rami -----------------------------------------------------------------------------

export interface Voce {
  /** Indice del nodo: la voce è la mossa che porta a quel nodo. */
  i: number;
  /** Cammino di mosse dalla radice: resta lo stesso se l'albero si ricalcola. */
  id: string;
  figli: Voce[];
}

/**
 * Albero a rami per lo schermo: una sequenza senza scelte resta allo stesso rientro; dove l'avversario ha più risposte
 * ognuna è un ramo che si apre e si chiude. La linea principale viene per prima, poi le più frequenti.
 */
export function rami(nodes: readonly TreeNode[]): Voce[] {
  const figli: number[][] = nodes.map(() => []);
  nodes.forEach((n, i) => { if (n.parent !== undefined) figli[n.parent]!.push(i); });
  for (const f of figli) f.sort((a, b) => Number(!!nodes[b]!.main) - Number(!!nodes[a]!.main) || nodes[b]!.reach - nodes[a]!.reach || a - b);
  const id: string[] = [''];
  nodes.forEach((n, i) => { if (i > 0) id[i] = `${id[n.parent!]} ${n.via}`.trim(); });
  /** Ciò che viene dopo il nodo `i`. */
  const dopo = (i: number): Voce[] => {
    const voci: Voce[] = [];
    let n = i;
    while (figli[n]!.length === 1) {
      n = figli[n]![0]!;
      voci.push({ i: n, id: id[n]!, figli: [] });
    }
    for (const k of figli[n]!) voci.push({ i: k, id: id[k]!, figli: dopo(k) });
    return voci;
  };
  return dopo(0);
}
