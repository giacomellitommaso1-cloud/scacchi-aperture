// Repertorio scelto dall'utente (V1-041): quali alberi, come si sceglie e si toglie, come si allineano le schede di ripasso.
// Nessun testo scacchistico: nomi, mosse e numeri vengono dagli alberi e da `openings.json.gz`.
import { posizioneChiave, posizioneImparata } from '../core/srs/linee';
import { positionKey, uciToSan } from '../core/chess';
import type { AlberoUnito, Card, Color, IndiceRepertori, Level, Opening, RepertoireRecord, Review } from '../core/model/types';
import { keyLineOf } from '../core/repertoire';
import type { Dati } from '../data';
import type { Storage } from '../storage';
import { idScheda, indicizza, percorso } from '../trainer/indice';
import { impostazioni } from '../app/impostazioni';
import { linguaAttiva, testo } from '../testi';
import { descriviSan } from '../ui/notazione';
import { alberoEffettivo, conScelta, daRicostruire, diverse, scelteRaggiungibili, senzaPosizioni, type Effettivo, type Limiti, type Motivo, type Scelte } from './albero-dati';
import { mosseDi } from './esplora-comune';
import { FEN_INIZIALE } from './esplora-ricerca';

/** Un repertorio salvato con il suo albero; `albero: null` = non c'è più nei dati. */
export interface Scelto {
  record: RepertoireRecord;
  /** L'albero che si studia: con le scelte dell'utente già applicate. */
  albero: AlberoUnito | null;
  /** Quello pubblicato, se le scelte o la profondità lo cambiano (o dovrebbero cambiarlo). */
  consigliato?: AlberoUnito;
  /** Scelte non applicabili, tutte o in parte (lì si vede la consigliata): le schede di quel colore non si toccano. */
  motivo?: Motivo;
  /** La profondità di Avanzate ha accorciato le linee. */
  ridotta?: true;
  /** La posizione che dà il nome all'apertura (`posizioneChiave`): la porta `studio` sugli alberi da allenare. */
  chiave?: string;
  /** La mossa di ogni scheda salvata (id → UCI): serve a dire quando quella da giocare non è più la stessa. */
  imparate?: ReadonlyMap<string, string>;
}

export const AVVISI: Record<Motivo, string> = {
  get mosse() { return testo('rep.avvisoMosse'); },
  get dati() { return testo('rep.avvisoDati'); },
};

/** Vero se l'utente ha mosse diverse da quelle consigliate (applicate o no). */
export const haMosseCambiate = (s: Scelto): boolean => {
  const base = s.consigliato ?? s.albero;
  return base ? diverse(base, s.record.choices).length > 0 : s.record.choices.length > 0;
};

/** Ciò che i numeri pubblicati non descrivono più; `null` se le linee di studio sono quelle consigliate. */
export function notaConsigliate(s: Scelto): string | null {
  if (s.motivo) return null;
  if (haMosseCambiate(s)) return testo('rep.notaMosse');
  return s.ridotta ? testo('rep.notaProfondita') : null;
}

const limiti = (): Limiti => ({ tolleranzaCp: impostazioni.value.tolleranzaCp, maxMosse: impostazioni.value.maxMosse });

/** Si sceglie un solo repertorio per casella: uno con il Bianco, uno con il Nero per ogni prima mossa del Bianco. */
export const casella = (a: Pick<AlberoUnito, 'color' | 'firstMove'>): string => (a.color === 'w' ? 'w' : `b:${a.firstMove ?? ''}`);

export async function leggiScelti(storage: Storage, dati: Dati): Promise<Scelto[]> {
  return risolvi(await storage.repertoires.list(), dati, storage);
}

/** Da aumentare se cambia il modo di ricalcolare: le linee salvate prima non valgono più. */
const VERSIONE_RICALCOLO = 5;

/**
 * Il ricalcolo costa (centinaia di millisecondi su un telefono): il risultato riuscito resta sul dispositivo (`treeCache`,
 * fuori dal backup) finché non cambiano dati, mosse scelte o impostazioni. Se l'archivio non risponde si ricalcola.
 */
async function effettivo(record: RepertoireRecord, albero: AlberoUnito, dati: Dati, storage: Storage | undefined): Promise<Effettivo> {
  const l = limiti();
  // La sola profondità ridotta è un taglio immediato: non si salva.
  if (!storage || !daRicostruire(albero, record.choices)) return alberoEffettivo(albero, record.choices, l, dati);
  const versione = (await dati.manifest?.())?.dataVersion;
  const firma = JSON.stringify([VERSIONE_RICALCOLO, versione, albero.id, record.choices, l]);
  const salvato = await storage.treeCache.get(record.id).catch(() => undefined);
  if (salvato?.['firma'] === firma) {
    // Nessuna mossa applicabile: vale l'albero pubblicato.
    if (salvato['pubblicato']) return { albero, motivo: 'mosse' };
    return {
      albero: { ...albero, nodes: salvato['nodes'] as AlberoUnito['nodes'] },
      ...(salvato['parziale'] ? { motivo: 'mosse' as const } : {}), ...(salvato['ridotta'] ? { ridotta: true as const } : {}),
    };
  }
  const e = await alberoEffettivo(albero, record.choices, l, dati);
  // Anche il «non si applica» si ricorda: senza, ogni schermata rifaceva il calcolo (centinaia di file) a ogni apertura.
  // Un file che non si legge dà `dati`, che non si salva mai.
  if (e.motivo !== 'dati' && versione !== undefined) {
    await storage.treeCache.put(e.albero === albero
      ? { repertoireId: record.id, firma, pubblicato: true }
      : { repertoireId: record.id, firma, nodes: e.albero.nodes, ridotta: !!e.ridotta, parziale: e.motivo === 'mosse' }).catch(() => undefined);
  }
  return e;
}

/** Aggancia a ogni record il suo albero. Qui si leggono solo i file `rep/`: un errore è dei dati, non dell'archivio. */
export async function risolvi(record: readonly RepertoireRecord[], dati: Dati, storage?: Storage): Promise<Scelto[]> {
  // Senza le schede si perde solo l'avviso: le linee si leggono lo stesso.
  const carte = storage ? await (async () => storage.cards.list())().catch(() => []) : [];
  const imparate = new Map(carte.map((c) => [c.id, c.uci]));
  // Per l'ordine di studio (prima l'apertura scelta); senza l'elenco si va per frequenza.
  const aperture = await (async () => dati.aperture())().catch(() => []);
  return Promise.all(record.map(async (r) => {
    const trovato = r.treeId === undefined ? null : await dati.albero(r.treeId);
    const albero = trovato?.color === r.color ? trovato : null;
    if (!albero) return { record: r, albero };
    // Il ricalcolo legge le posizioni: se non si leggono si mostra l'albero pubblicato e lo si dice.
    const e: Effettivo = await effettivo(r, albero, dati, storage).catch(() => ({ albero, motivo: 'dati' as const }));
    const chiave = posizioneChiave(e.albero, aperture);
    return {
      record: r, ...e, imparate, ...(chiave !== undefined ? { chiave } : {}),
      ...(e.albero !== albero || 'motivo' in e || diverse(albero, r.choices).length > 0 ? { consigliato: albero } : {}),
    };
  }));
}

export interface Studio {
  alberi: AlberoUnito[];
  /** La frase da mostrare ovunque si contano o si allenano queste linee. */
  avviso?: string;
}

/**
 * Gli alberi di `miei` da allenare: il filtro unico di Oggi, Statistiche, Allenamento e Repertorio. La mossa scelta
 * dall'utente in un repertorio (applicata o no) vale in tutti quelli dello stesso colore: dove un albero ne dà un'altra la
 * posizione non si insegna, così la scheda non viene sovrascritta. Non si impone la mossa scelta: in quell'albero non ci
 * sono le linee che la seguono. Con due scelte diverse per la stessa posizione non si insegna in nessuno.
 */
export function studio(scelti: readonly Scelto[], miei: readonly Scelto[] = scelti): Studio {
  const mosse: Record<Color, Map<string, Set<string>>> = { w: new Map(), b: new Map() };
  for (const s of scelti) {
    const base = s.consigliato ?? s.albero;
    for (const c of base ? diverse(base, s.record.choices) : s.record.choices) {
      const per = mosse[s.record.color];
      per.set(c.key, (per.get(c.key) ?? new Set()).add(c.uci));
    }
  }
  const senza = (albero: AlberoUnito, ferma: (key: string, uci: string) => boolean): AlberoUnito =>
    senzaPosizioni(albero, new Set(albero.nodes.flatMap((n) => (n.my && ferma(n.key, n.my.uci) ? [n.key] : []))));
  const filtrati = new Map(scelti.flatMap((s) => (s.albero ? [[s.record.id, senza(s.albero, (key, uci) => {
    const scelta = mosse[s.record.color].get(key);
    return !!scelta && (scelta.size > 1 || !scelta.has(uci));
  })] as const] : [])));
  // Due mosse consigliate diverse: vale la stessa anche allenando un repertorio solo.
  const tutti = indicizza([...filtrati.values()]);
  const alberi = miei.flatMap((s) => {
    const a = filtrati.get(s.record.id);
    return a ? [senza(a, (key, uci) => (tutti.get(idScheda(a.color, key))?.uci ?? uci) !== uci)] : [];
  });
  const motivo = miei.find((s) => s.motivo)?.motivo;
  const ridotti = alberi.some((a) => a !== miei.find((s) => s.albero?.id === a.id)?.albero);
  const avviso = [motivo ? AVVISI[motivo] : ridotti ? testo('rep.avvisoAltro') : undefined, avvisoCambiate(miei, alberi, mosse)]
    .filter(Boolean).join(' ');
  const conChiave = alberi.map((a) => {
    const chiave = miei.find((s) => s.albero?.id === a.id)?.chiave;
    return chiave === undefined ? a : { ...a, posizioneChiave: chiave };
  });
  return { alberi: conChiave, ...(avviso ? { avviso } : {}) };
}

/**
 * Posizioni con una scheda la cui mossa non è più quella da giocare (dati nuovi, per esempio dopo l'aggiornamento
 * dalla versione 1): lo studio la farà ripartire da nuova, quindi prima si dice. Le mosse cambiate dall'utente non contano.
 */
function avvisoCambiate(miei: readonly Scelto[], alberi: readonly AlberoUnito[], scelte: Record<Color, ReadonlyMap<string, unknown>>): string | undefined {
  const imparate = miei.find((s) => s.imparate)?.imparate;
  if (!imparate) return undefined;
  const viste = new Set<string>();
  let prima: { albero: AlberoUnito; nodo: number; vecchia: string; nuova: string } | undefined;
  for (const albero of alberi) {
    albero.nodes.forEach((n, nodo) => {
      if (!n.my || scelte[albero.color].has(n.key)) return;
      const id = idScheda(albero.color, n.key);
      const vecchia = imparate.get(id);
      if (vecchia === undefined || vecchia === n.my.uci || viste.has(id)) return;
      viste.add(id);
      prima ??= { albero, nodo, vecchia, nuova: n.my.uci };
    });
  }
  if (!prima) return undefined;
  const linea = percorso(prima.albero, prima.nodo);
  const giocate = mosseDi(linea);
  const fen = giocate.at(-1)?.fen ?? FEN_INIZIALE;
  const nome = (uci: string): string => {
    try { return descriviSan(uciToSan(fen, uci)); } catch { return uci; }
  };
  const frase = testo('rep.avvisoCambiata', {
    linea: giocate.map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.${m.san}` : m.san)).join(' ') || '-',
    vecchia: nome(prima.vecchia), nuova: nome(prima.nuova),
  });
  return viste.size > 1 ? `${frase} ${testo('rep.avvisoCambiataAltre', { n: viste.size - 1 })}` : frase;
}

export const daStudiare = (scelti: readonly Scelto[], miei: readonly Scelto[] = scelti): AlberoUnito[] => studio(scelti, miei).alberi;

/**
 * Il prossimo traguardo (SPEC_UNICA 2): le mie posizioni fino al primo giro non ancora imparato tutto, e quante di quelle
 * lo sono (`posizioneImparata`).
 * `totale` 0 = in questo albero non c'è nulla da allenare.
 */
export function traguardo(albero: Pick<AlberoUnito, 'color' | 'nodes'>, schede: readonly Card[], ripassi: readonly Review[]): { fatte: number; totale: number } {
  const ultima = new Map<string, number>(ripassi.map((r) => [r.cardId, r.rating])); // in ordine di data
  const carte = new Map(schede.filter((c) => !c.deleted).map((c) => [c.id, c]));
  const mie = new Map<string, { giro: Level; fatta: boolean }>();
  for (const n of albero.nodes) {
    if (!n.my) continue;
    const id = idScheda(albero.color, n.key);
    const giro = mie.get(id)?.giro;
    mie.set(id, { giro: giro !== undefined && giro < n.giro ? giro : n.giro, fatta: posizioneImparata(carte.get(id), n.my.uci, ultima.get(id)) });
  }
  let meta = { fatte: 0, totale: 0 };
  for (const giro of [1, 2, 3, 4, 5]) {
    const fino = [...mie.values()].filter((p) => p.giro <= giro);
    meta = { fatte: fino.filter((p) => p.fatta).length, totale: fino.length };
    if (meta.fatte < meta.totale) break;
  }
  return meta;
}

/** Tutti gli alberi dell'elenco (circa 0,6 MB in tutto): serve solo a sapere quali contengono una posizione. */
export async function tuttiGliAlberi(dati: Dati, indice: IndiceRepertori): Promise<AlberoUnito[]> {
  return (await Promise.all(indice.trees.map((t) => dati.albero(t.id)))).flatMap((a) => (a ? [a] : []));
}

/** Salva le mosse di un repertorio (le scelte sulle mosse di partenza restano sempre) e allinea le schede. */
async function salvaScelte(storage: Storage, dati: Dati, record: RepertoireRecord, scelte: Scelte, base: AlberoUnito | null): Promise<Scelto[]> {
  const chiave = base ? scelteChiave(base, await dati.aperture()) : [];
  await storage.repertoires.put({
    id: record.id, color: record.color, dataVersion: record.dataVersion,
    ...(record.treeId !== undefined ? { treeId: record.treeId } : {}),
    choices: [...scelte.filter((c) => !chiave.some((k) => k.key === c.key)), ...chiave],
  });
  const scelti = await leggiScelti(storage, dati);
  await allinea(storage, scelti);
  return scelti;
}

/** Salva «Cambia mossa» (`uci: null` = torna alla consigliata): i progressi delle posizioni comuni restano. */
export async function cambiaMossa(storage: Storage, dati: Dati, record: RepertoireRecord, key: string, uci: string | null): Promise<Scelto[]> {
  const [s] = await risolvi([record], dati, storage);
  const base = s!.consigliato ?? s!.albero;
  let scelte: Scelte = conScelta(record.choices, key, uci);
  // Le mosse cambiate più avanti che non si raggiungono più si tolgono.
  if (base) scelte = await scelteRaggiungibili(base, scelte, limiti(), dati);
  return salvaScelte(storage, dati, record, scelte, base);
}

/** Toglie tutte le mosse cambiate: restano quelle consigliate. */
export async function ripristinaConsigliate(storage: Storage, dati: Dati, s: Scelto): Promise<Scelto[]> {
  const base = s.consigliato ?? s.albero!;
  const via = new Set(diverse(base, s.record.choices).map((c) => c.key));
  return salvaScelte(storage, dati, s.record, s.record.choices.filter((c) => !via.has(c.key)), base);
}

/** Le mosse di partenza dell'albero: la linea della chiave su cui sono calcolate le metriche (SPEC 3.6.4). */
export const lineaDiPartenza = (albero: Pick<AlberoUnito, 'key' | 'color' | 'firstMove'>, aperture: readonly Opening[]): string[] | undefined =>
  (albero.key === undefined ? undefined : keyLineOf(aperture, albero.key, albero.color, albero.firstMove));

/** La mia ultima mossa sulla linea dell'apertura che dà il nome all'albero, se l'albero la prevede. */
export function scelteChiave(albero: AlberoUnito, aperture: readonly Opening[]): { key: string; uci: string }[] {
  const linea = lineaDiPartenza(albero, aperture);
  if (!linea) return [];
  const mosse = mosseDi(linea);
  for (let i = mosse.length - 1; i >= 0; i--) {
    if ((i % 2 === 0) !== (albero.color === 'w')) continue;
    const key = positionKey(i > 0 ? mosse[i - 1]!.fen : FEN_INIZIALE);
    return albero.nodes.some((n) => n.key === key && n.my?.uci === mosse[i]!.uci) ? [{ key, uci: mosse[i]!.uci }] : [];
  }
  return [];
}

/** Sospende o riattiva le schede di ripasso. Un colore con un albero non più nei dati, o con scelte non applicabili, non si tocca. */
export async function allinea(storage: Storage, scelti: readonly Scelto[]): Promise<void> {
  const per: Partial<Record<Color, AlberoUnito[]>> = {};
  for (const color of ['w', 'b'] as const) {
    const suoi = scelti.filter((s) => s.record.color === color);
    if (suoi.every((s) => s.albero && !s.motivo)) per[color] = suoi.map((s) => s.albero!);
  }
  // Il ripasso (con il suo pianificatore) si carica solo quando si salva una scelta: l'elenco non ne ha bisogno.
  const { allineaSchede } = await import('../trainer/piano');
  await allineaSchede(storage, per);
}

/** I repertori che `albero` sostituirebbe. */
export const sostituiti = (scelti: readonly Scelto[], albero: Pick<AlberoUnito, 'color' | 'firstMove'>): Scelto[] =>
  scelti.filter((s) => s.record.color === albero.color && (s.albero ? casella(s.albero) === casella(albero) : albero.color === 'w'));

export interface Scelta {
  albero: AlberoUnito;
  dataVersion: string;
  aperture: readonly Opening[];
}

/** Salva la scelta (al posto di quella della stessa casella) e allinea le schede. I progressi restano. */
export async function scegli(storage: Storage, dati: Dati, s: Scelta): Promise<Scelto[]> {
  const vecchi = sostituiti(await leggiScelti(storage, dati), s.albero);
  const [primo, ...altri] = vecchi;
  await storage.repertoires.put({
    id: primo?.record.id ?? crypto.randomUUID(),
    color: s.albero.color,
    treeId: s.albero.id,
    choices: scelteChiave(s.albero, s.aperture),
    dataVersion: s.dataVersion,
  });
  for (const v of altri) await storage.repertoires.softDelete(v.record.id);
  const scelti = await leggiScelti(storage, dati);
  await allinea(storage, scelti);
  return scelti;
}

export async function togli(storage: Storage, dati: Dati, id: string): Promise<Scelto[]> {
  await storage.repertoires.softDelete(id);
  const scelti = await leggiScelti(storage, dati);
  await allinea(storage, scelti);
  return scelti;
}

/**
 * Nome dell'albero: l'etichetta dei dati se c'è (le chiavi generiche del Nero: la stessa che citano pro e contro), altrimenti
 * quello italiano dell'apertura con lo stesso nome; l'originale accanto se diverso.
 */
export function nomeAlbero(albero: Pick<AlberoUnito, 'key' | 'label'>, aperture: readonly Opening[]): { nome: string; originale?: string } {
  const chiave = albero.key ?? '';
  if (linguaAttiva.value === 'en') return { nome: chiave }; // in inglese il nome originale (DESIGN_V3 5)
  const it = albero.label ?? aperture.find((a) => a.name === chiave && a.nameIt)?.nameIt;
  return it && it !== chiave ? { nome: it, originale: chiave } : { nome: chiave };
}

/**
 * L'albero che corrisponde davvero a un'apertura: quello con il suo nome, oppure quello della famiglia o variante
 * di cui è una linea, se ne contiene la posizione. `undefined` = nessuno (e non si offre «Aggiungi al repertorio»).
 */
export function alberoPerApertura(alberi: readonly AlberoUnito[], apertura: Opening): AlberoUnito | undefined {
  const esatto = alberi.find((t) => t.key === apertura.name);
  if (esatto) return esatto;
  return alberi
    .filter((t) => t.key && (apertura.name.startsWith(`${t.key}:`) || apertura.name.startsWith(`${t.key},`)) && t.nodes.some((n) => n.key === apertura.key))
    .sort((a, b) => b.key!.length - a.key!.length)[0];
}

/** La posizione che si sta guardando. */
export interface PosizioneVista { key: string; turno: Color; iniziale: boolean }

/**
 * I repertori a cui appartiene davvero la posizione mostrata: l'albero la contiene. Al massimo uno per colore, prima quello di chi
 * ha la mossa (è «la tua risposta»). Con più alberi dello stesso colore vale solo quello dell'apertura che si sta guardando:
 * senza, non si sceglie a caso. Nella posizione iniziale, comune a tutti, nessuno.
 */
export function alberiPerPosizione(alberi: readonly AlberoUnito[], posizione: PosizioneVista, candidate: readonly Opening[]): AlberoUnito[] {
  if (posizione.iniziale) return [];
  const colori: Color[] = posizione.turno === 'w' ? ['w', 'b'] : ['b', 'w'];
  return colori.flatMap((colore) => {
    const suoi = alberi.filter((t) => t.color === colore && t.nodes.some((n) => n.key === posizione.key));
    for (const a of candidate) {
      const trovato = alberoPerApertura(suoi, a);
      if (trovato) return [trovato];
    }
    return suoi.length === 1 ? suoi : [];
  });
}
