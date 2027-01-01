// Linee e tappe (SPEC_MEMORIA 1, SPEC_UNICA 1.5). Funzioni pure: una «linea» va dalla radice a una fine di un albero scelto; le
// sue «posizioni» sono i nodi in cui tocca a me. Una «tappa» sono le prossime posizioni senza scheda di una sola linea.
// Vale sia per l'albero di una fascia (la linea finisce alle foglie, giro 1) sia per l'albero unico (finisce in ogni `fine`).
import type { AlberoUnito, Card, Level, Opening, RepertoireTree } from '../model/types';

export type AlberoLinee = RepertoireTree | AlberoUnito;

export interface PosizioneLinea {
  cardId: string;
  nodo: number;
  uci: string;
  reach: number;
  /** Numero della mia mossa nella linea (da 1). */
  mossa: number;
}
export interface Linea<A extends AlberoLinee = RepertoireTree> {
  /** Stabile: albero + mosse UCI. */
  id: string;
  albero: A;
  foglia: number;
  mosse: string[];
  /** La prima fascia il cui albero contiene la linea (1 negli alberi di una sola fascia). */
  giro: Level;
  /** `reach` dell'ultimo nodo nella fascia del giro. */
  reach: number;
  posizioni: PosizioneLinea[];
  /** Il posto nell'ordine di studio del suo albero (da 0). */
  posto: number;
  /** Con `posizioneChiave`: la linea non passa dall'apertura scelta, è un'altra risposta dell'avversario. */
  altra?: true;
}
export interface Tappa<A extends AlberoLinee = RepertoireTree> { linea: Linea<A>; posizioni: PosizioneLinea[] }

const unito = (a: AlberoLinee): a is AlberoUnito => 'bands' in a;

/** Per frequenza: giro, poi `reach` nella fascia del giro (decrescente), poi id. */
const perFrequenza = (a: Linea<AlberoLinee>, b: Linea<AlberoLinee>): number =>
  a.giro - b.giro || b.reach - a.reach || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
/** L'ordine di studio: nello stesso albero il posto, tra alberi diversi la frequenza. */
export const ordineLinee = (a: Linea<AlberoLinee>, b: Linea<AlberoLinee>): number =>
  (a.albero === b.albero ? a.posto - b.posto : perFrequenza(a, b));

/**
 * La posizione che dà il nome all'apertura, dall'elenco delle aperture: la riga più corta con il nome dell'albero, che
 * finisce con una mossa mia e sta nell'albero. `undefined` = i dati non la danno.
 */
export function posizioneChiave(
  albero: Pick<AlberoUnito, 'key' | 'color' | 'nodes'>, aperture: readonly Pick<Opening, 'name' | 'key' | 'uci'>[],
): string | undefined {
  const mie = albero.color === 'w' ? 1 : 0;
  const nodi = new Set(albero.nodes.map((n) => n.key));
  return aperture.filter((a) => a.name === albero.key && a.uci.length % 2 === mie && nodi.has(a.key))
    .sort((a, b) => a.uci.length - b.uci.length)[0]?.key;
}

/** Le mosse (UCI) dall'inizio alla posizione chiave; `undefined` se l'albero non ne ha una. */
export function stradaChiave(albero: AlberoLinee): string[] | undefined {
  const chiave = unito(albero) ? albero.posizioneChiave : undefined;
  let i: number | undefined = albero.nodes.findIndex((n) => n.key === chiave);
  if (chiave === undefined || i < 0) return undefined;
  const mosse: string[] = [];
  for (; albero.nodes[i]!.parent !== undefined; i = albero.nodes[i]!.parent!) mosse.push(albero.nodes[i]!.via!);
  return mosse.reverse();
}

/**
 * L'ordine di studio di un albero: prima tutte le linee dell'apertura scelta del loro primo giro, poi si alterna una linea di
 * un'altra risposta dell'avversario e una dell'apertura, ognuna delle due file per frequenza. Senza `altra` è la frequenza.
 */
function numera<A extends AlberoLinee>(linee: Linea<A>[]): void {
  const ordinate = [...linee].sort(perFrequenza);
  const apertura = ordinate.filter((l) => !l.altra);
  const altre = ordinate.filter((l) => l.altra);
  const primo = apertura.filter((l) => l.giro === apertura[0]!.giro);
  const resto = apertura.slice(primo.length);
  const fila = [...primo];
  for (let i = 0; i < Math.max(altre.length, resto.length); i++) fila.push(...altre.slice(i, i + 1), ...resto.slice(i, i + 1));
  fila.forEach((l, i) => { l.posto = i; });
}

/**
 * Tutte le linee degli alberi, nell'ordine di alberi e nodi. `attesa` dà la mossa della scheda di una posizione: dove un
 * albero ne ha un'altra (due alberi dello stesso colore) la posizione non si chiede in quella linea. Di due linee con le stesse
 * posizioni resta quella con il giro più basso (poi `reach` più alto). Negli alberi di una sola fascia una linea che è
 * l'inizio di un'altra non è una linea a sé; nell'albero unico sì, perché ha una sua `fine`.
 */
export function lineeDi<A extends AlberoLinee = RepertoireTree>(
  alberi: readonly A[], attesa?: (cardId: string) => string | undefined,
): Linea<A>[] {
  const perPosizioni = new Map<string, Linea<A>>();
  for (const albero of alberi) {
    const conFigli = new Set(albero.nodes.map((n) => n.parent));
    /** I nodi dove finisce una linea, con giro e `reach` della fascia in cui finisce (la più bassa). */
    const fini: { foglia: number; giro: Level; reach: number }[] = [];
    if (unito(albero)) {
      albero.nodes.forEach((n, foglia) => { if (n.fine?.length) fini.push({ foglia, giro: n.fine[0]!, reach: n.reachFine! }); });
    } else {
      albero.nodes.forEach((n, foglia) => { if (!conFigli.has(foglia)) fini.push({ foglia, giro: 1, reach: n.reach }); });
    }
    const chiave = unito(albero) ? albero.posizioneChiave : undefined;
    const strada = stradaChiave(albero);
    for (const { foglia, giro, reach } of fini) {
      const catena: number[] = [];
      for (let i: number | undefined = foglia; i !== undefined; i = albero.nodes[i]!.parent) catena.push(i);
      catena.reverse();
      const posizioni: PosizioneLinea[] = [];
      let mossa = 0;
      for (const i of catena) {
        const x = albero.nodes[i]!;
        if (!x.my) continue;
        mossa++;
        const cardId = `${albero.color}:${x.key}`;
        if (attesa && attesa(cardId) !== x.my.uci) continue;
        posizioni.push({ cardId, nodo: i, uci: x.my.uci, reach: x.reach, mossa });
      }
      if (posizioni.length === 0) continue;
      const mosse = catena.slice(1).map((i) => albero.nodes[i]!.via!);
      // Un'altra risposta: non passa dalla posizione chiave e non è nemmeno un tratto della strada che ci porta.
      const altra = strada !== undefined && !catena.some((i) => albero.nodes[i]!.key === chiave) && mosse.some((m, i) => strada[i] !== m);
      const k = posizioni.map((p) => p.cardId).join('|');
      const gia = perPosizioni.get(k);
      if (!gia || giro < gia.giro || (giro === gia.giro && reach > gia.reach)) {
        perPosizioni.set(k, { id: `${albero.id}:${mosse.join(' ')}`, albero, foglia, mosse, giro, reach, posizioni, posto: 0, ...(altra ? { altra: true as const } : {}) });
      }
    }
  }
  const inizi = new Set<string>();
  for (const k of perPosizioni.keys()) {
    const p = k.split('|');
    for (let i = 1; i < p.length; i++) inizi.add(p.slice(0, i).join('|'));
  }
  const linee = [...perPosizioni].filter(([k, l]) => unito(l.albero) || !inizi.has(k)).map(([, l]) => l);
  for (const albero of alberi) {
    const sue = linee.filter((l) => l.albero === albero);
    if (sue.length > 0) numera(sue);
  }
  return linee;
}

/**
 * La sola definizione di «imparata» per una mia posizione (DECISIONS, V1-033): ha la scheda con la mossa del repertorio,
 * la scheda è in ripasso (`state` 2) e l'ultima risposta (`rating`) non è `Again`. La usano albero, elenco delle linee,
 * traguardi e statistiche.
 */
export function posizioneImparata(c: Card | undefined, uci: string, ultimoVoto: number | undefined): boolean {
  return !!c && !c.deleted && c.uci === uci && c.state === 2 && ultimoVoto !== 1;
}

/** Una linea è imparata quando lo è ogni sua posizione: `studiate` = schede in ripasso, `inErrore` = ultima risposta `Again`. */
export function lineaImparata(l: Linea<AlberoLinee>, studiate: ReadonlySet<string>, inErrore: ReadonlySet<string>): boolean {
  return l.posizioni.every((p) => studiate.has(p.cardId) && !inErrore.has(p.cardId));
}

/** Ciò che non cambia mentre si scelgono le linee: si calcola una volta sola. */
export interface DatiLinee {
  /** In quante linee sta ogni posizione. */
  presenze: ReadonlyMap<string, number>;
  /** Per linea (id), quante altre linee la continuano (cominciano con tutte le sue posizioni). */
  estensioni: ReadonlyMap<string, number>;
  /** Per linea (id), le lunghezze (in posizioni) delle linee che ne sono l'inizio. */
  inizi: ReadonlyMap<string, readonly number[]>;
  /** Per albero e giro, le posizioni che in quell'albero compaiono per la prima volta in quel giro. */
  delGiro: ReadonlyMap<AlberoLinee, ReadonlyMap<Level, readonly string[]>>;
}
export function datiLinee(linee: readonly Linea<AlberoLinee>[]): DatiLinee {
  const presenze = new Map<string, number>();
  const chiavi = new Map(linee.map((l) => [l.posizioni.map((p) => p.cardId).join('|'), l.id]));
  const estensioni = new Map<string, number>();
  const inizi = new Map<string, number[]>();
  const primoGiro = new Map<AlberoLinee, Map<string, Level>>();
  for (const l of linee) {
    let g = primoGiro.get(l.albero);
    if (!g) primoGiro.set(l.albero, (g = new Map()));
    const inizio: string[] = [];
    for (const p of l.posizioni) {
      presenze.set(p.cardId, (presenze.get(p.cardId) ?? 0) + 1);
      g.set(p.cardId, Math.min(l.giro, g.get(p.cardId) ?? l.giro) as Level);
      inizio.push(p.cardId);
      const piuCorta = inizio.length < l.posizioni.length ? chiavi.get(inizio.join('|')) : undefined;
      if (piuCorta === undefined) continue;
      estensioni.set(piuCorta, (estensioni.get(piuCorta) ?? 0) + 1);
      const v = inizi.get(l.id);
      if (v) v.push(inizio.length);
      else inizi.set(l.id, [inizio.length]);
    }
  }
  const delGiro = new Map<AlberoLinee, Map<Level, string[]>>();
  for (const [albero, posizioni] of primoGiro) {
    const perGiro = new Map<Level, string[]>();
    for (const [id, giro] of posizioni) {
      const v = perGiro.get(giro);
      if (v) v.push(id);
      else perGiro.set(giro, [id]);
    }
    delGiro.set(albero, perGiro);
  }
  return { presenze, estensioni, inizi, delGiro };
}

/**
 * La linea da continuare: quella già iniziata (non finita, con una posizione sua e studiata), la più recente. «Sua» = sta
 * solo in questa linea, nei suoi inizi e nelle linee che la continuano, e in nessuna linea già finita. Altrimenti la prossima: di
 * ogni albero la prima aperta nel suo ordine (`posto`); si prende il giro più basso; tra gli alberi che hanno la prossima in quel
 * giro, quello con la quota più bassa di posizioni studiate nel giro (pari: il primo dato).
 * `quando` = istante dell'ultima risposta di una posizione.
 */
export function scegliLinea<A extends AlberoLinee = RepertoireTree>(
  linee: readonly Linea<A>[], studiate: ReadonlySet<string>, quando: (cardId: string) => number = () => 0,
  dati: DatiLinee = datiLinee(linee),
): Linea<A> | undefined {
  const aperte: Linea<A>[] = [];
  /** Le posizioni delle linee già finite: averle studiate non fa iniziare un'altra linea. */
  const finite = new Set<string>();
  for (const l of linee) {
    const posizioni = l.posizioni;
    if (posizioni.some((p) => !studiate.has(p.cardId))) aperte.push(l);
    else for (const p of posizioni) finite.add(p.cardId);
  }
  if (aperte.length === 0) return undefined;

  let iniziata: Linea<A> | undefined;
  let recente = -Infinity;
  for (const l of aperte) {
    const avanti = dati.estensioni.get(l.id) ?? 0;
    const indietro = dati.inizi.get(l.id) ?? [];
    const proprie = l.posizioni.filter((p, i) => studiate.has(p.cardId) && !finite.has(p.cardId)
      && dati.presenze.get(p.cardId) === 1 + avanti + indietro.filter((lunga) => lunga > i).length);
    if (proprie.length === 0) continue;
    const t = Math.max(...proprie.map((p) => quando(p.cardId)));
    if (t > recente || (t === recente && ordineLinee(l, iniziata!) < 0)) { iniziata = l; recente = t; }
  }
  if (iniziata) return iniziata;

  /** La prossima di ogni albero, nell'ordine degli alberi dati. */
  const prossime = new Map<A, Linea<A>>();
  for (const l of linee) if (!prossime.has(l.albero)) prossime.set(l.albero, l);
  for (const a of prossime.keys()) {
    const sue = aperte.filter((l) => l.albero === a);
    if (sue.length === 0) prossime.delete(a);
    else prossime.set(a, sue.reduce((x, y) => (ordineLinee(y, x) < 0 ? y : x)));
  }
  const giro = Math.min(...[...prossime.values()].map((l) => l.giro)) as Level;
  const quota = (albero: A): number => {
    const ids = dati.delGiro.get(albero)!.get(giro) ?? [];
    return ids.length > 0 ? ids.filter((id) => studiate.has(id)).length / ids.length : 0;
  };
  let scelta: Linea<A> | undefined;
  let minima = Infinity;
  for (const l of prossime.values()) {
    if (l.giro !== giro) continue;
    const q = quota(l.albero);
    if (q < minima) { scelta = l; minima = q; }
  }
  return scelta;
}

/** Tutte le posizioni senza scheda, nell'ordine di studio: una tappa (cioè una linea) dopo l'altra. */
export function componiTappe<A extends AlberoLinee = RepertoireTree>(
  linee: readonly Linea<A>[], studiate: ReadonlySet<string>, quando?: (cardId: string) => number,
): Tappa<A>[] {
  const gia = new Set(studiate);
  const out: Tappa<A>[] = [];
  const dati = datiLinee(linee);
  for (let l = scegliLinea(linee, gia, quando, dati); l; l = scegliLinea(linee, gia, quando, dati)) {
    const posizioni: PosizioneLinea[] = [];
    for (const p of l.posizioni) if (!gia.has(p.cardId)) { gia.add(p.cardId); posizioni.push(p); }
    out.push({ linea: l, posizioni });
  }
  return out;
}

/** Divide le tappe: le prime `max` posizioni sono di oggi, il resto resta fuori (una tappa può essere spezzata). */
export function tagliaTappe<A extends AlberoLinee = RepertoireTree>(
  tappe: readonly Tappa<A>[], max: number,
): { scelte: Tappa<A>[]; resto: Tappa<A>[] } {
  const scelte: Tappa<A>[] = [], resto: Tappa<A>[] = [];
  let posto = Math.max(0, max);
  for (const t of tappe) {
    const n = Math.min(posto, t.posizioni.length);
    if (n > 0) scelte.push({ linea: t.linea, posizioni: t.posizioni.slice(0, n) });
    if (n < t.posizioni.length) resto.push({ linea: t.linea, posizioni: t.posizioni.slice(n) });
    posto -= n;
  }
  return { scelte, resto };
}

/**
 * «Da dove parti» (SPEC_MEMORIA 5.2): la prossima posizione della prova iniziale, o `undefined` se è finita. Stesso ordine dello
 * studio: un giro dopo l'altro e, nel giro, linea per linea alternando gli alberi (in ognuno per `posto`); al primo errore
 * la linea si interrompe. `esiti`: posizione -> risposta giusta.
 */
export function prossimaDomandaProva<A extends AlberoLinee = RepertoireTree>(
  linee: readonly Linea<A>[], esiti: ReadonlyMap<string, boolean>, max: number,
): { linea: Linea<A>; posizione: PosizioneLinea } | undefined {
  if (esiti.size >= max) return undefined;
  for (const giro of [...new Set(linee.map((l) => l.giro))].sort((a, b) => a - b)) {
    const perAlbero = new Map<A, Linea<A>[]>();
    for (const l of linee) {
      // La mappa tiene l'ordine in cui sono dati gli alberi, anche per chi in questo giro non ha linee.
      const v = perAlbero.get(l.albero) ?? [];
      perAlbero.set(l.albero, v);
      if (l.giro === giro) v.push(l);
    }
    const code = [...perAlbero.values()].map((v) => v.sort(ordineLinee));
    for (let i = 0; code.some((c) => i < c.length); i++) {
      for (const c of code) {
        const linea = c[i];
        if (!linea) continue;
        for (const posizione of linea.posizioni) {
          const e = esiti.get(posizione.cardId);
          if (e === undefined) return { linea, posizione };
          if (!e) break;
        }
      }
    }
  }
  return undefined;
}
