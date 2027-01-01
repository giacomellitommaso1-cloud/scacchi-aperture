// Albero delle linee (V1-042): ricalcolo con le scelte dell'utente, mosse che si possono offrire, stato delle schede e forma a rami.
// L'albero si costruisce solo con `buildTree` di core/repertoire (SPEC 3.6.5) sui dati pubblicati. Regola n.1: se un dato manca
// il ramo non si offre e non si applica; qui non c'è nessun testo né giudizio scacchistico.
import { posizioneImparata } from '../core/srs/linee';
import { positionKey, uciToSan, applicaUci } from '../core/chess';
import type { AlberoUnito, Card, Color, Level, NodoUnito, Opening, RepertoireTree, Review, TreeNode } from '../core/model/types';
import { buildTree, candidatesWithinTolerance, conFreqTutti, INITIAL_FEN, keyLineOf, partiteMossa, unisciAlberi } from '../core/repertoire';
import type { BuildTreeResult, TreeDataProvider } from '../core/repertoire';
import { statisticheDi } from '../core/statistiche-fasce';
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
  // Fette sotto i 50 ms: ogni pausa del browser costa almeno 4 ms, a fette più corte pesava per un quarto del ricalcolo.
  if (performance.now() - ultimoRespiro < 40) return;
  await new Promise((fatto) => setTimeout(fatto));
  ultimoRespiro = performance.now();
}

/** I dati di `buildTree`, uno per fascia. */
export type Fornitori = (fascia: Level) => TreeDataProvider;

async function fornitori(albero: AlberoUnito, dati: Dati): Promise<Fornitori> {
  const aperture = await dati.aperture();
  const nomi = new Map<string, string[]>();
  for (const o of aperture) nomi.set(o.key, [...(nomi.get(o.key) ?? []), o.name]);
  // I secchi delle posizioni già note si chiedono insieme: la costruzione poi li trova in memoria.
  await Promise.all(albero.nodes.map((n) => dati.posizione(n.key)));
  return (fascia) => ({
    stats: async (key) => { await respira(); return (await dati.posizione(key))?.stats?.[fascia] ?? null; },
    valutazione: async (key) => { await respira(); return (await dati.posizione(key))?.eval; },
    nomi: (key) => nomi.get(key) ?? [],
  });
}

/** Le mie posizioni sulle mosse di partenza dell'apertura (`keyLineOf`): lì la mossa non si cambia. */
export function chiaviApertura(albero: Pick<AlberoUnito, 'key' | 'color' | 'firstMove'>, aperture: readonly Opening[]): Set<string> {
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
const libera = (n: TreeNode | NodoUnito): boolean => !!n.my && n.my.rule !== 'punizione';

/** La profondità con cui le linee sono pubblicate: la più alta tra le fasce. */
const profonditaPubblicata = (albero: AlberoUnito, altrimenti: number): number =>
  Math.max(0, ...albero.bands.map((l) => albero.params[l]?.['maxMoves'] ?? altrimenti));

/** Vero se non manca nessun dato: nessun pendente e nessuna linea ferma per analisi assente. */
const completo = (r: BuildTreeResult): boolean =>
  r.pendenti.valutazioni.length === 0 && r.pendenti.frequenze.length === 0 && r.nodes.every((n) => n.leaf !== 'analisi-non-disponibile');

/**
 * L'albero di una fascia come sta in quello unico, senza ricalcolarlo. Vale solo per una fascia che non passa dalle posizioni
 * cambiate: ciò che l'unione non conserva (i numeri di una fascia più alta di quella che li dà) lì non serve.
 */
function proietta(albero: AlberoUnito, fascia: Level): RepertoireTree {
  const posto = new Map<number, number>();
  const nodes: TreeNode[] = [];
  const figli = new Map<number, Set<string>>();
  albero.nodes.forEach((n) => {
    if (n.parent !== undefined && n.fasce.includes(fascia)) figli.set(n.parent, (figli.get(n.parent) ?? new Set()).add(n.via!));
  });
  albero.nodes.forEach((n, i) => {
    if (!n.fasce.includes(fascia)) return;
    posto.set(i, nodes.length);
    const opp = n.opp?.filter((m) => figli.get(i)?.has(m.uci)).map(({ da: _da, ...m }) => m);
    const excluded = n.excluded?.map(({ da: _da, ...m }) => m);
    nodes.push({
      key: n.key, ply: n.ply, reach: n.fine?.[0] === fascia ? n.reachFine! : n.reach,
      ...(n.parent !== undefined ? { parent: posto.get(n.parent)!, via: n.via! } : {}),
      ...(n.main ? { main: true as const } : {}),
      ...(n.my ? { my: n.my } : {}),
      ...(opp?.length ? { opp } : {}),
      ...(excluded?.length ? { excluded } : {}),
      ...(n.fine?.includes(fascia) && n.leaf ? { leaf: n.leaf } : {}),
    });
  });
  return albero1(albero, fascia, nodes);
}

/** L'albero di una fascia nella forma che `unisciAlberi` si aspetta. */
const albero1 = (albero: AlberoUnito, fascia: Level, nodes: TreeNode[]): RepertoireTree => ({
  id: albero.id, color: albero.color, level: fascia,
  ...(albero.key !== undefined ? { key: albero.key } : {}),
  ...(albero.label !== undefined ? { label: albero.label } : {}),
  ...(albero.firstMove !== undefined ? { firstMove: albero.firstMove } : {}),
  params: albero.params[fascia] ?? {}, nodes,
  // Le metriche non si ricalcolano: restano quelle pubblicate dell'albero unico.
  metrics: { solidityCp: albero.metrics.solidityCp, popularity: albero.metrics.popularity, theoryLoad: 0, coverage5: 0, S: 0, T: 0 },
});

export interface Ricalcolo {
  nodes: NodoUnito[];
  bands: Level[];
  /** Falso se manca qualche dato; con mosse cambiate, se manca in tutte le fasce che ne hanno la posizione. */
  completo: boolean;
  /** Falso se una mossa chiesta non è applicata in nessuna fascia con i dati completi. */
  rispettate: boolean;
  /** Le mie posizioni di tutti gli alberi costruiti, anche di quelli scartati perché senza dati. */
  raggiunte: ReadonlySet<string>;
  /** Le mosse chieste che nessuna fascia applica: in `nodes` lì c'è la consigliata. */
  mancate: ReadonlySet<string>;
  /** Vero se qualche fascia non ha i dati sotto una mossa cambiata: ciò che ci sta dietro non si conosce. */
  parziale: boolean;
}

/**
 * Senza ciò che sta sotto le posizioni cambiate, con la mossa dell'utente al loro posto: è quanto resta di una fascia che in
 * quei rami non ha i dati. Il resto dell'albero è quello pubblicato.
 */
function pota(albero: RepertoireTree, mie: ReadonlyMap<string, string>): RepertoireTree {
  const posto = new Map<number, number>();
  const cambiati = new Set<number>();
  const nodes: TreeNode[] = [];
  albero.nodes.forEach((n, i) => {
    if (n.parent !== undefined && (!posto.has(n.parent) || cambiati.has(n.parent))) return;
    const x: TreeNode = n.parent === undefined ? { ...n } : { ...n, parent: posto.get(n.parent)! };
    const uci = libera(n) ? mie.get(n.key) : undefined;
    if (uci !== undefined) {
      cambiati.add(i);
      x.my = { uci, rule: 'scelta' };
      delete x.opp;
      delete x.excluded;
      delete x.leaf;
    }
    posto.set(i, nodes.length);
    nodes.push(x);
  });
  return { ...albero, nodes };
}

/**
 * L'albero ricostruito dai dati, con le linee intere. Si ricalcolano solo le fasce che passano da una posizione cambiata (senza
 * scelte: tutte), poi si riuniscono. Le mie mosse dell'albero pubblicato entrano come scelte fisse, con quelle dell'utente
 * sopra: la tolleranza più larga serve ad accettare le sue scelte, non a cambiare altre mosse.
 * Una mossa cambiata vale se la si può applicare in almeno una fascia che ne ha la posizione. Una fascia senza tutti i dati
 * applica le mosse che può (dalla meno profonda) e sotto le altre si ferma. Le mosse che nessuna fascia applica sono in
 * `mancate`: l'albero è quello che risulta dalle altre; se non ne resta nessuna `nodes` è vuoto.
 * `null` se le mosse di partenza dell'apertura non si trovano o le fasce ricalcolate non si possono riunire.
 */
export function ricalcola(
  albero: AlberoUnito, scelte: Scelte, limiti: Limiti, dati: Dati, f?: Fornitori,
): Promise<Ricalcolo | null> {
  // Lo stesso ricalcolo serve all'elenco delle mosse offerte, al controllo delle scelte più avanti e all'albero che si vede:
  // si fa una volta. Contano solo le scelte diverse dall'albero pubblicato, in qualunque ordine.
  let perDati = ricalcoli.get(dati);
  if (!perDati) ricalcoli.set(dati, (perDati = new WeakMap()));
  let memo = perDati.get(albero);
  if (!memo) perDati.set(albero, (memo = new Map()));
  const chiave = JSON.stringify([
    diverse(albero, scelte).map((s) => `${s.key}|${s.uci}`).sort(), limiti.tolleranzaCp, limiti.maxMosse,
  ]);
  let r = memo.get(chiave);
  if (!r) {
    r = calcola(albero, scelte, limiti, dati, f);
    memo.set(chiave, r);
    void r.catch(() => memo.delete(chiave));
  }
  return r;
}

const ricalcoli = new WeakMap<Dati, WeakMap<AlberoUnito, Map<string, Promise<Ricalcolo | null>>>>();

async function calcola(
  albero: AlberoUnito, scelte: Scelte, limiti: Limiti, dati: Dati, f?: Fornitori,
): Promise<Ricalcolo | null> {
  const aperture = await dati.aperture();
  const linea = albero.key === undefined ? undefined : keyLineOf(aperture, albero.key, albero.color, albero.firstMove);
  if (albero.key !== undefined && !linea) return null;
  const provider = f ?? await fornitori(albero, dati);
  const apertura = chiaviApertura(albero, aperture);
  const pubblicate = new Map(albero.nodes.filter(libera).map((n) => [n.key, n.my!]));
  const mie = new Map(scelte.filter((s) => !apertura.has(s.key)).map((s) => [s.key, s.uci]));
  const cambiate = new Set(diverse(albero, scelte).map((s) => s.key));
  const toccate = cambiate.size === 0 ? albero.bands
    : albero.bands.filter((l) => albero.nodes.some((n) => cambiate.has(n.key) && n.fasce.includes(l)));
  /** Le mosse cambiate dalla meno profonda: una più avanti può esistere solo grazie a quella prima. */
  const semimossa = (k: string): number => albero.nodes.find((n) => n.key === k)?.ply ?? Number.MAX_SAFE_INTEGER;
  const inOrdine = [...cambiate].sort((a, b) => semimossa(a) - semimossa(b) || (a < b ? -1 : 1));

  let tutto = true;
  const alberi: RepertoireTree[] = [];
  /** Le mosse cambiate applicate da almeno una fascia, e per ogni altra le fasce che non hanno i dati. */
  const applicate = new Set<string>();
  const lacune = new Map<string, Set<Level>>();
  const raggiunte = new Set<string>();
  for (const fascia of albero.bands) {
    if (!toccate.includes(fascia)) { alberi.push(proietta(albero, fascia)); continue; }
    const params = albero.params[fascia] ?? {};
    const pubblicata = params['toleranceCp'] ?? limiti.tolleranzaCp;
    const dellaFascia = provider(fascia);
    /** L'albero della fascia con le sole mosse cambiate `quali`. */
    const costruisci = async (quali: ReadonlySet<string>): Promise<BuildTreeResult> => {
      const scelteDellUtente = new Map([...mie].filter(([k]) => !cambiate.has(k) || quali.has(k)));
      const fisse = new Map([...[...pubblicate].map(([k, m]) => [k, m.uci] as const), ...scelteDellUtente]);
      for (;;) {
        const esito = await buildTree({
          id: albero.id, color: albero.color, level: fascia,
          ...(linea ? { key: albero.key!, keyLine: linea } : {}),
          ...(albero.color === 'b' && albero.firstMove !== undefined ? { firstMove: albero.firstMove } : {}),
          maxMoves: params['maxMoves'] ?? limiti.maxMosse,
          toleranceCp: Math.max(limiti.tolleranzaCp, pubblicata),
          userChoices: Object.fromEntries(fisse),
        }, dellaFascia);
        // Posizioni nuove: anche lì vale la tolleranza pubblicata. Se il nome dell'apertura ha fatto scegliere una mossa oltre
        // quella soglia, si gioca la migliore (con la soglia pubblicata sarebbe successo questo) e si ricostruisce.
        let ancora = false;
        for (const n of esito.nodes) {
          if (n.my?.rule !== 'identita' || fisse.has(n.key)) continue;
          const e = (await dellaFascia.valutazione(n.key))!;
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
          else if (!scelteDellUtente.has(n.key)) n.my = { ...n.my, rule: 'migliore' };
        }
        for (const n of esito.nodes) if (libera(n)) raggiunte.add(n.key);
        return esito;
      }
    };
    const presente = (e: BuildTreeResult, k: string): boolean => e.nodes.some((n) => n.key === k && libera(n));
    const rispetta = (e: BuildTreeResult, quali: ReadonlySet<string>): boolean =>
      completo(e) && e.nodes.every((n) => !quali.has(n.key) || !libera(n) || n.my!.uci === mie.get(n.key));

    const intera = await costruisci(cambiate);
    if (cambiate.size === 0) {
      tutto &&= completo(intera);
      alberi.push(albero1(albero, fascia, intera.nodes));
      continue;
    }
    if (rispetta(intera, cambiate)) {
      for (const k of cambiate) if (presente(intera, k)) applicate.add(k);
      alberi.push(albero1(albero, fascia, intera.nodes));
      continue;
    }
    // Mancano dati sotto qualcuna: si aggiungono una alla volta, finché ne entra un'altra.
    const prese = new Set<string>();
    let migliore: BuildTreeResult | undefined;
    for (let ancora = cambiate.size > 1; ancora;) {
      ancora = false;
      for (const k of inOrdine) {
        if (prese.has(k)) continue;
        const con = new Set([...prese, k]);
        const e = await costruisci(con);
        if (!presente(e, k) || !rispetta(e, con)) continue;
        prese.add(k);
        migliore = e;
        ancora = true;
      }
    }
    const fuori = new Map([...mie].filter(([k]) => cambiate.has(k) && !prese.has(k)));
    for (const k of fuori.keys()) lacune.set(k, (lacune.get(k) ?? new Set<Level>()).add(fascia));
    for (const k of prese) applicate.add(k);
    // Sotto le mosse che questa fascia non regge resta solo la mossa dell'utente.
    alberi.push(pota(migliore ? albero1(albero, fascia, migliore.nodes) : proietta(albero, fascia), fuori));
  }

  const mancate = new Set([...cambiate].filter((k) => !applicate.has(k)));
  const parziale = lacune.size > 0;
  if (mancate.size > 0) {
    const vuoto: Ricalcolo = { nodes: [], bands: [], completo: false, rispettate: false, raggiunte, mancate, parziale };
    if (applicate.size === 0) return vuoto;
    // Le mosse che nessuna fascia applica tornano alla consigliata: il resto si applica lo stesso.
    const resto = await ricalcola(albero, scelte.filter((s) => !mancate.has(s.key)), limiti, dati, provider);
    if (!resto) return null;
    return {
      ...resto, rispettate: false, raggiunte: new Set([...raggiunte, ...resto.raggiunte]),
      mancate: new Set([...mancate, ...resto.mancate]), parziale: parziale || resto.parziale,
    };
  }
  try {
    const uniti = unisciAlberi(alberi);
    const { bands } = uniti;
    // Le fasce ricalcolate non hanno `freqTutti`: si rifà dalle posizioni, già in memoria per la costruzione.
    const nodes = await Promise.all(uniti.nodes.map(async (n) => (
      n.opp || n.excluded ? conFreqTutti(n, await dati.posizione(n.key).catch(() => null)) : n)));
    // Nella posizione cambiata una fascia senza dati non «finisce»: non ne nasce una linea corta.
    const conFigli = new Set(nodes.map((n) => n.parent));
    for (const [i, n] of nodes.entries()) {
      const senza = lacune.get(n.key);
      if (!senza || !n.fine?.some((l) => senza.has(l))) continue;
      const fine = n.fine.filter((l) => !senza.has(l));
      if (fine.length) {
        n.reachFine = alberi.find((a) => a.level === fine[0])!.nodes.find((x) => x.key === n.key)!.reach;
        n.fine = fine;
      } else if (conFigli.has(i)) {
        delete n.fine;
        delete n.reachFine;
      }
      // Senza figli una fine deve restare, o nessuna linea arriva qui.
    }
    return { nodes, bands, completo: tutto, rispettate: true, raggiunte, mancate, parziale };
  } catch {
    // Due fasce darebbero mosse diverse: non si sceglie in silenzio (SPEC_UNICA 1.4).
    return null;
  }
}

/** Profondità ridotta: senza ricalcolare si tolgono le mosse oltre la mia N-esima (SPEC_UNICA 5). */
export function taglia(albero: AlberoUnito, maxMosse: number): AlberoUnito {
  const mie: number[] = [];
  const posto = new Map<number, number>();
  const conFigliTolti = new Set<number>();
  albero.nodes.forEach((n, i) => {
    mie[i] = n.parent === undefined ? 0 : mie[n.parent]! + (albero.nodes[n.parent]!.my?.uci === n.via ? 1 : 0);
    const tocca = (albero.color === 'w') === (n.ply % 2 === 0);
    if ((n.parent === undefined || posto.has(n.parent)) && !(tocca && mie[i]! >= maxMosse)) posto.set(i, posto.size);
    else if (n.parent !== undefined) conFigliTolti.add(n.parent);
  });
  if (posto.size === albero.nodes.length) return albero;
  const nodes: NodoUnito[] = [];
  albero.nodes.forEach((n, i) => {
    if (!posto.has(i)) return;
    let x: NodoUnito = n.parent === undefined ? { ...n } : { ...n, parent: posto.get(n.parent)! };
    if (conFigliTolti.has(i)) {
      const { opp: _opp, ...resto } = x;
      x = { ...resto, leaf: 'profondita', fine: n.fasce, reachFine: n.fine?.length ? n.reachFine! : n.reach };
    }
    nodes.push(x);
  });
  return { ...albero, nodes };
}

/**
 * L'albero senza le posizioni `chiavi` e ciò che ne segue: sono quelle con una mossa cambiata che non si riesce ad applicare.
 * Non si insegnano, così le loro schede non vengono mai sovrascritte; le linee finiscono un passo prima.
 */
export function senzaPosizioni(albero: AlberoUnito, chiavi: ReadonlySet<string>): AlberoUnito {
  if (!albero.nodes.some((n) => n.my && chiavi.has(n.key))) return albero;
  const posto = new Map<number, number>();
  const ferme = new Set<number>();
  const nodes: NodoUnito[] = [];
  albero.nodes.forEach((n, i) => {
    if (n.parent !== undefined && (!posto.has(n.parent) || ferme.has(n.parent))) return;
    let x: NodoUnito = n.parent === undefined ? { ...n } : { ...n, parent: posto.get(n.parent)! };
    if (n.my && chiavi.has(n.key)) {
      ferme.add(i);
      const { my: _my, opp: _opp, excluded: _excluded, leaf: _leaf, ...resto } = x;
      x = { ...resto, fine: n.fasce, reachFine: n.reach };
    }
    posto.set(i, nodes.length);
    nodes.push(x);
  });
  return { ...albero, nodes };
}

/** La mossa consigliata dall'albero pubblicato in una posizione, se c'è (le mosse dopo un errore dell'avversario non contano). */
export const consigliata = (albero: AlberoUnito, key: string): string | undefined =>
  albero.nodes.find((n) => n.key === key && libera(n))?.my!.uci;

/** Le scelte che cambiano qualcosa rispetto all'albero pubblicato. */
export const diverse = (albero: AlberoUnito, scelte: Scelte): { key: string; uci: string }[] =>
  scelte.filter((s) => consigliata(albero, s.key) !== s.uci);

/** Perché ciò che l'utente ha chiesto non si vede: le sue mosse, oppure i file che non si leggono. */
export type Motivo = 'mosse' | 'dati';

export interface Effettivo {
  albero: AlberoUnito;
  /** Con `dati` `albero` è quello pubblicato; con `mosse` ha le sole mosse che si riescono ad applicare. */
  motivo?: Motivo;
  /** La profondità di Avanzate ha davvero accorciato le linee. */
  ridotta?: true;
}

/** Vero se l'albero da studiare non è quello pubblicato così com'è. */
export const daRicalcolare = (albero: AlberoUnito, scelte: Scelte, limiti: Limiti): boolean =>
  diverse(albero, scelte).length > 0 || limiti.maxMosse < profonditaPubblicata(albero, limiti.maxMosse);

/** Vero se serve costruire di nuovo le linee (lento): la sola profondità ridotta si taglia e basta. */
export const daRicostruire = (albero: AlberoUnito, scelte: Scelte): boolean => diverse(albero, scelte).length > 0;

const fatti = new WeakMap<AlberoUnito, Map<string, Promise<Effettivo>>>();

/** L'albero che l'utente studia davvero: quello pubblicato, oppure ricalcolato con le sue scelte e la sua profondità. */
export function alberoEffettivo(albero: AlberoUnito, scelte: Scelte, limiti: Limiti, dati: Dati): Promise<Effettivo> {
  if (!daRicalcolare(albero, scelte, limiti)) return Promise.resolve({ albero });
  const chiave = JSON.stringify([scelte, limiti]);
  let memo = fatti.get(albero);
  if (!memo) fatti.set(albero, (memo = new Map()));
  let r = memo.get(chiave);
  if (!r) {
    r = (async (): Promise<Effettivo> => {
      let intero = albero;
      let motivo: Motivo | undefined;
      // Le scelte si controllano sulle linee intere: oltre la profondità ridotta non sono sbagliate, solo non si vedono.
      if (daRicostruire(albero, scelte)) {
        const esito = await ricalcola(albero, scelte, limiti, dati);
        if (!esito || esito.nodes.length === 0 || !esito.completo) return { albero, motivo: 'mosse' };
        if (!esito.rispettate) motivo = 'mosse';
        intero = { ...albero, nodes: esito.nodes, bands: esito.bands };
      }
      const corto = taglia(intero, limiti.maxMosse);
      return { albero: corto, ...(motivo ? { motivo } : {}), ...(corto !== intero ? { ridotta: true as const } : {}) };
    })();
    memo.set(chiave, r);
    void r.catch(() => memo.delete(chiave));
  }
  return r;
}

/** Senza le scelte la cui posizione non si raggiunge più (mossa a monte cambiata). Se mancano dati non si tocca nulla. */
export async function scelteRaggiungibili(albero: AlberoUnito, scelte: Scelte, limiti: Limiti, dati: Dati): Promise<Scelte> {
  const cambi = diverse(albero, scelte);
  if (cambi.length === 0) return scelte;
  const esito = await ricalcola(albero, scelte, limiti, dati);
  // Con una fascia senza dati non si sa che cosa c'è dietro: nessuna scelta si toglie.
  if (!esito || !esito.completo || esito.parziale) return scelte;
  const via = new Set(cambi.filter((c) => !esito.raggiunte.has(c.key)).map((c) => c.key));
  return scelte.filter((s) => !via.has(s.key));
}

/** Scelte dell'utente con quella di `key` sostituita (`null` = si torna alla consigliata). */
export const conScelta = (scelte: Scelte, key: string, uci: string | null): { key: string; uci: string }[] =>
  [...scelte.filter((s) => s.key !== key), ...(uci === null ? [] : [{ key, uci }])];

export interface Opzione {
  uci: string;
  san: string;
  /** Quota delle partite in cui si gioca questa mossa, da 0 a 1. */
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
  /** Le fasce le cui partite entrano nelle percentuali. */
  fasce: Level[];
}

/** Le mosse con cui si può davvero sostituire la mia nella posizione del nodo `nodo` di `ora` (albero effettivo). */
export async function alternativeAlla(
  base: AlberoUnito, ora: AlberoUnito, nodo: number, fen: string, scelte: Scelte, limiti: Limiti, dati: Dati,
): Promise<Alternative> {
  const n = ora.nodes[nodo]!;
  const punizione = n.my?.rule === 'punizione';
  const apertura = chiaviApertura(base, await dati.aperture()).has(n.key);
  const vuoto = { offerte: [], senzaDati: 0, punizione, apertura, fasce: [] };
  if (!n.my || punizione || apertura) return vuoto;
  const record = await dati.posizione(n.key);
  // Quanto si gioca: su tutte le partite delle fasce che hanno la posizione.
  const somma = statisticheDi(record, 'tutti');
  if (!record?.eval || !somma || somma.games <= 0) return vuoto;
  const stats = { ...somma, src: somma.src.join(' ') };
  const candidate = candidatesWithinTolerance(record.eval, base.color, limiti.tolleranzaCp).filter((c) => c.uci !== n.my!.uci);
  const segue = (nodes: readonly TreeNode[], i: number): boolean => nodes.some((x) => x.parent === i);
  const prima = ora.nodes.findIndex((x) => x.parent === nodo);
  const oraSegue = prima >= 0 && segue(ora.nodes, prima);
  const provider = await fornitori(base, dati);
  // Le mosse già cambiate che ora non si applicano: non devono impedire di cambiarne un'altra.
  const gia = diverse(base, scelte).length ? (await ricalcola(base, scelte, limiti, dati, provider))?.mancate : undefined;
  const offerte: Opzione[] = [];
  let senzaDati = 0;
  for (const c of candidate) {
    const games = partiteMossa(stats, c.uci, false);
    // Sulle linee intere, come poi controlla `alberoEffettivo`.
    const esito = games === undefined ? null : await ricalcola(base, conScelta(scelte, n.key, c.uci), limiti, dati, provider);
    // La mossa offerta deve entrare, e nessun'altra che si raggiunge ancora deve smettere di valere.
    const entra = esito && !esito.mancate.has(n.key) && [...esito.mancate].every((k) => gia?.has(k) || !esito.raggiunte.has(k));
    const qui = entra ? esito.nodes.findIndex((x) => x.key === n.key && libera(x) && x.my!.uci === c.uci) : -1;
    const figlio = qui < 0 ? -1 : esito!.nodes.findIndex((x) => x.parent === qui);
    // Mai un ramo vuoto: se la linea di ora continua, anche quella nuova deve continuare.
    if (figlio < 0 || (oraSegue && !segue(esito!.nodes, figlio))) { senzaDati++; continue; }
    const pv = record.eval.pvs.find((p) => p.moves[0] === c.uci)!;
    offerte.push({
      uci: c.uci, san: uciToSan(fen, c.uci), freq: games! / stats.games,
      valutazione: { ...(pv.cp !== undefined ? { cp: pv.cp } : {}), ...(pv.mate !== undefined ? { mate: pv.mate } : {}) },
      consigliata: consigliata(base, n.key) === c.uci,
    });
  }
  return { offerte, senzaDati, punizione, apertura, fasce: somma.fasce };
}

// ---- Stato delle schede -----------------------------------------------------------------------

export type StatoNodo = 'nuova' | 'studio' | 'imparata';

/** Imparata: `posizioneImparata`. Con un'altra mossa attesa è nuova. */
export function statiSchede(schede: readonly Card[], ripassi: readonly Review[]): (color: Color, key: string, uci: string) => StatoNodo {
  const carte = new Map(schede.filter((c) => !c.deleted).map((c) => [c.id, c]));
  const ultima = new Map<string, Review>();
  for (const r of ripassi) if (!ultima.has(r.cardId) || r.ts >= ultima.get(r.cardId)!.ts) ultima.set(r.cardId, r);
  return (color, key, uci) => {
    const c = carte.get(`${color}:${key}`);
    if (!c || c.uci !== uci || (c.state === 0 && c.reps === 0)) return 'nuova';
    return posizioneImparata(c, uci, ultima.get(c.id)?.rating) ? 'imparata' : 'studio';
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
