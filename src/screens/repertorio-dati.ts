// Repertorio scelto dall'utente (V1-041): quali alberi, come si sceglie e si toglie, come si allineano le schede di ripasso.
// Nessun testo scacchistico: nomi, mosse e numeri vengono dagli alberi e da `openings.json.gz`.
import { positionKey } from '../core/chess';
import type { Color, Opening, RepertoireRecord, RepertoireTree } from '../core/model/types';
import { keyLineOf } from '../core/repertoire';
import type { Dati } from '../data';
import type { Storage } from '../storage';
import { impostazioni } from '../app/impostazioni';
import { alberoEffettivo, conScelta, daRicalcolare, diverse, scelteRaggiungibili, type Effettivo, type Limiti, type Motivo, type Scelte } from './albero-dati';
import { mosseDi } from './esplora-comune';
import { FEN_INIZIALE } from './esplora-ricerca';

/** Un repertorio salvato con il suo albero; `albero: null` = non c'è più nei dati. */
export interface Scelto {
  record: RepertoireRecord;
  /** L'albero che si studia: con le scelte dell'utente già applicate. */
  albero: RepertoireTree | null;
  /** Quello pubblicato, se le scelte o la profondità lo cambiano (o dovrebbero cambiarlo). */
  consigliato?: RepertoireTree;
  /** Scelte o profondità non applicabili (si vede l'albero consigliato): le schede di quel colore non si toccano. */
  motivo?: Motivo;
  /** La profondità di Avanzate ha accorciato le linee. */
  ridotta?: true;
}

export const AVVISI: Record<Motivo, string> = {
  mosse: 'Le mosse che hai cambiato non si possono applicare con i dati e le impostazioni di ora: vedi quelle consigliate.',
  profondita: 'La profondità ridotta non si può applicare con i dati di ora: vedi le linee intere.',
  dati: 'Non riesco a leggere i file delle linee: vedi quelle consigliate. Riprova più tardi.',
};

/** Vero se l'utente ha mosse diverse da quelle consigliate (applicate o no). */
export const haMosseCambiate = (s: Scelto): boolean => {
  const base = s.consigliato ?? s.albero;
  return base ? diverse(base, s.record.choices).length > 0 : s.record.choices.length > 0;
};

/** Ciò che i numeri pubblicati non descrivono più; `null` se le linee di studio sono quelle consigliate. */
export function notaConsigliate(s: Scelto): string | null {
  if (s.motivo) return null;
  if (haMosseCambiate(s)) return 'Hai cambiato delle mosse: indicatori, pro e contro e «Obiettivo e piani» si riferiscono a quelle consigliate.';
  return s.ridotta ? 'Profondità ridotta: indicatori, pro e contro e «Obiettivo e piani» si riferiscono alle linee intere.' : null;
}

const limiti = (): Limiti => ({ tolleranzaCp: impostazioni.value.tolleranzaCp, maxMosse: impostazioni.value.maxMosse });

/** Si sceglie un solo repertorio per casella: uno con il Bianco, uno con il Nero per ogni prima mossa del Bianco. */
export const casella = (a: RepertoireTree): string => (a.color === 'w' ? 'w' : `b:${a.firstMove ?? ''}`);

export async function leggiScelti(storage: Storage, dati: Dati): Promise<Scelto[]> {
  return risolvi(await storage.repertoires.list(), dati, storage);
}

/** Da aumentare se cambia il modo di ricalcolare: le linee salvate prima non valgono più. */
const VERSIONE_RICALCOLO = 1;

/**
 * Il ricalcolo costa (centinaia di millisecondi su un telefono): il risultato riuscito resta sul dispositivo (`treeCache`,
 * fuori dal backup) finché non cambiano dati, mosse scelte o impostazioni. Se l'archivio non risponde si ricalcola.
 */
async function effettivo(record: RepertoireRecord, albero: RepertoireTree, dati: Dati, storage: Storage | undefined): Promise<Effettivo> {
  const l = limiti();
  if (!storage || !daRicalcolare(albero, record.choices, l)) return alberoEffettivo(albero, record.choices, l, dati);
  const versione = (await dati.manifest?.())?.dataVersion;
  const firma = JSON.stringify([VERSIONE_RICALCOLO, versione, albero.id, record.choices, l]);
  const salvato = await storage.treeCache.get(record.id).catch(() => undefined);
  if (salvato?.['firma'] === firma) {
    return { albero: { ...albero, nodes: salvato['nodes'] as RepertoireTree['nodes'] }, ...(salvato['ridotta'] ? { ridotta: true as const } : {}) };
  }
  const e = await alberoEffettivo(albero, record.choices, l, dati);
  if (!e.motivo && versione !== undefined) {
    await storage.treeCache.put({ repertoireId: record.id, firma, nodes: e.albero.nodes, ridotta: !!e.ridotta }).catch(() => undefined);
  }
  return e;
}

/** Aggancia a ogni record il suo albero. Qui si leggono solo i file `rep/`: un errore è dei dati, non dell'archivio. */
export async function risolvi(record: readonly RepertoireRecord[], dati: Dati, storage?: Storage): Promise<Scelto[]> {
  return Promise.all(record.map(async (r) => {
    const file = await dati.repertorio(r.level);
    // `proposalId` è l'id della proposta, oppure `tree:<id albero>` per un repertorio che non è tra le proposte.
    const id = file?.proposals.find((p) => p.id === r.proposalId)?.treeId ?? r.proposalId?.replace(/^(prop|tree):/, '');
    const albero = file?.trees.find((t) => t.id === id && t.color === r.color) ?? null;
    if (!albero) return { record: r, albero };
    // Il ricalcolo legge le posizioni: se non si leggono si mostra l'albero pubblicato e lo si dice.
    const e: Effettivo = await effettivo(r, albero, dati, storage).catch(() => ({ albero, motivo: 'dati' as const }));
    return {
      record: r, ...e,
      ...(e.albero !== albero || 'motivo' in e || diverse(albero, r.choices).length > 0 ? { consigliato: albero } : {}),
    };
  }));
}

/** Salva le mosse di un repertorio (le scelte sulle mosse di partenza restano sempre) e allinea le schede. */
async function salvaScelte(storage: Storage, dati: Dati, record: RepertoireRecord, scelte: Scelte, base: RepertoireTree | null): Promise<Scelto[]> {
  const chiave = base ? scelteChiave(base, await dati.aperture()) : [];
  await storage.repertoires.put({
    id: record.id, color: record.color, level: record.level, dataVersion: record.dataVersion,
    ...(record.proposalId !== undefined ? { proposalId: record.proposalId } : {}),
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
export const lineaDiPartenza = (albero: RepertoireTree, aperture: readonly Opening[]): string[] | undefined =>
  (albero.key === undefined ? undefined : keyLineOf(aperture, albero.key, albero.color, albero.firstMove));

/** La mia ultima mossa sulla linea dell'apertura che dà il nome all'albero, se l'albero la prevede. */
export function scelteChiave(albero: RepertoireTree, aperture: readonly Opening[]): { key: string; uci: string }[] {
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
  const per: Partial<Record<Color, RepertoireTree[]>> = {};
  for (const color of ['w', 'b'] as const) {
    const suoi = scelti.filter((s) => s.record.color === color);
    if (suoi.every((s) => s.albero && !s.motivo)) per[color] = suoi.map((s) => s.albero!);
  }
  // Il ripasso (con il suo pianificatore) si carica solo quando si salva una scelta: l'elenco non ne ha bisogno.
  const { allineaSchede } = await import('../trainer/piano');
  await allineaSchede(storage, per);
}

/** I repertori che `albero` sostituirebbe. */
export const sostituiti = (scelti: readonly Scelto[], albero: RepertoireTree): Scelto[] =>
  scelti.filter((s) => s.record.color === albero.color && (s.albero ? casella(s.albero) === casella(albero) : albero.color === 'w'));

export interface Scelta {
  albero: RepertoireTree;
  proposalId?: string;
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
    level: s.albero.level,
    proposalId: s.proposalId ?? `tree:${s.albero.id}`,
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
export function nomeAlbero(albero: RepertoireTree, aperture: readonly Opening[]): { nome: string; originale?: string } {
  const chiave = albero.key ?? '';
  const it = albero.label ?? aperture.find((a) => a.name === chiave && a.nameIt)?.nameIt;
  return it && it !== chiave ? { nome: it, originale: chiave } : { nome: chiave };
}

/**
 * L'albero che corrisponde davvero a un'apertura: quello con il suo nome, oppure quello della famiglia o variante
 * di cui è una linea, se ne contiene la posizione. `undefined` = nessuno (e non si offre «Aggiungi al repertorio»).
 */
export function alberoPerApertura(alberi: readonly RepertoireTree[], apertura: Opening): RepertoireTree | undefined {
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
export function alberiPerPosizione(alberi: readonly RepertoireTree[], posizione: PosizioneVista, candidate: readonly Opening[]): RepertoireTree[] {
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

/** Le proposte di ripiego dopo quelle piene; per il resto l'ordine dei dati non cambia. */
export function principaliPrima<T extends { proposta: { fallback?: unknown } }>(proposte: readonly T[]): T[] {
  return [...proposte].sort((a, b) => Number(!!a.proposta.fallback) - Number(!!b.proposta.fallback));
}
