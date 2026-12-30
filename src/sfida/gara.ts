// Le gare sulle aperture (SPEC_HUB 6.3): che cosa serve prima e attorno a `creaSfida`.
import type { AlberoUnito, IndiceRepertori, Run } from '../core/model/types';
import { DATI_UTENTE, GARE } from '../core/params';
import { fnv1a32 } from '../core/model/bucket';
import type { Dati } from '../data';
import type { Storage } from '../storage';
import { codiceApertura, domandeDisponibili, sequenza } from './sequenza';
import { creaSfida } from './sfida';
import type { BozzaGara, OpzioniSfida, RunNuovo, Sfida } from './sfida';

/** Le proposte «Per cominciare»: si usano quando non si è scelto niente. */
export function aperturePredefinite(indice: Pick<IndiceRepertori, 'proposals'>): string[] {
  return indice.proposals.filter((p) => p.order === 1).map((p) => p.treeId).slice(0, GARE.apertureConsigliate);
}

/** `Run.cat`: "errore:0k3-7ab", "tempo:3:0k3", "tempo:3:puzzle", "tempo:3:mie". */
export function categoria(regola: 'errore' | 'tempo', minuti: number, contenuto: readonly string[] | 'puzzle' | 'mie'): string {
  const testa = regola === 'errore' ? 'errore:' : `tempo:${minuti}:`;
  if (typeof contenuto === 'string') return testa + contenuto;
  const codici = contenuto.map(codiceApertura).sort().join('-');
  // Con tantissime aperture i codici non ci stanno: se ne prende l'impronta.
  return testa.length + codici.length <= DATI_UTENTE.testoRunMax ? testa + codici : `${testa}*${fnv1a32(codici).toString(16)}`;
}

export interface GaraPronta {
  alberi: AlberoUnito[];
  seq: string | undefined;
  /** Quante posizioni diverse può chiedere. 0 = non si gioca. */
  domande: number;
}
/**
 * Gli alberi pubblicati delle aperture scelte (nessuna = «Per cominciare»). Un'apertura che nei dati non c'è si salta.
 * `null` = i repertori non sono preparati. Un file illeggibile lancia `DatiError`, come `Dati`.
 */
export async function preparaGara(dati: Pick<Dati, 'indiceRepertori' | 'albero'>, aperture: readonly string[] = []): Promise<GaraPronta | null> {
  const indice = await dati.indiceRepertori();
  if (!indice) return null;
  const ids = aperture.length > 0 ? aperture : aperturePredefinite(indice);
  const alberi = (await Promise.all([...new Set(ids)].map((id) => dati.albero(id)))).flatMap((a) => (a ? [a] : []));
  return { alberi, seq: indice.seq, domande: domandeDisponibili(alberi) };
}

/** Lo stesso invito: stesse aperture, regola, durata (`cat`) e seme. */
export const stessoDuello = (a: Pick<Run, 'game' | 'cat' | 'seed'>, b: Pick<Run, 'game' | 'cat' | 'seed'>): boolean =>
  a.game === 'duello' && b.game === 'duello' && a.cat === b.cat && a.seed === b.seed;

export interface OpzioniGara extends Pick<OpzioniSfida, 'dati' | 'bozza' | 'orologio' | 'now' | 'attesaDatiMs'> {
  /** `runs.list` serve solo al duello. */
  storage: OpzioniSfida['storage'] & { runs?: Partial<Pick<Storage['runs'], 'list'>> };
  /**
   * Gara di un duello (`avviaDuello`). `rival` = punti di chi ha invitato, solo se si possono confrontare. `giaGiocato` = si
   * rigioca: non si salva un altro `Run`.
   */
  duello?: { rival?: number; giaGiocato?: boolean };
  regola: 'errore' | 'tempo';
  /** 1, 3, 5 o 0 (senza limite); con `errore` non conta. */
  minuti: number;
  pronta: Pick<GaraPronta, 'alberi' | 'seq'>;
  /** UUID della partita. */
  run: string;
  /** Il seme di un invito; assente = nuovo, ricavato da `run`. */
  seme?: string;
}
export function avviaGara(o: OpzioniGara): Sfida {
  const seme = o.seme ?? o.run.replace(/-/g, '').slice(0, 8);
  const minuti = o.regola === 'errore' ? 0 : o.minuti;
  const partita = {
    cat: categoria(o.regola, minuti, o.pronta.alberi.map((a) => a.id)), seed: seme, seq: o.pronta.seq,
    ...(o.duello ? { game: 'duello' as const, ...(o.duello.rival !== undefined ? { rival: o.duello.rival } : {}) } : {}),
  };
  const runs = o.storage.runs;
  // Un duello conta una volta sola, anche se è stato aperto due volte prima di finirlo.
  const storage = o.duello && runs?.list
    ? { answers: o.storage.answers, runs: { add: async (r: RunNuovo) => (await runs.list!()).find((x) => stessoDuello(x, r)) ?? runs.add(r) } }
    : o.storage;
  return creaSfida({
    carte: sequenza(o.pronta.alberi, seme), minuti, regola: o.regola, kind: 'gara', run: o.run,
    ...(o.duello?.giaGiocato ? {} : { partita }), storage, dati: o.dati,
    ...(o.bozza ? { bozza: o.bozza } : {}), ...(o.orologio ? { orologio: o.orologio } : {}), ...(o.now ? { now: o.now } : {}),
    ...(o.attesaDatiMs !== undefined ? { attesaDatiMs: o.attesaDatiMs } : {}),
  });
}

const CHIAVE_BOZZA = 'gara-in-corso';
/** Le bozze in un deposito come `localStorage`, passato da chi chiama. Se è pieno o vietato si va avanti senza. */
export function bozzaIn(deposito: Pick<globalThis.Storage, 'getItem' | 'setItem' | 'removeItem'>): BozzaGara {
  const tutte = (): RunNuovo[] => {
    try {
      const v = JSON.parse(deposito.getItem(CHIAVE_BOZZA) ?? '[]') as RunNuovo | RunNuovo[] | null;
      // La prima forma teneva un record solo.
      return (Array.isArray(v) ? v : [v]).filter((r): r is RunNuovo => typeof r?.id === 'string');
    } catch {
      return [];
    }
  };
  const scrivi = (bozze: RunNuovo[]): void => {
    if (bozze.length === 0) deposito.removeItem(CHIAVE_BOZZA);
    else deposito.setItem(CHIAVE_BOZZA, JSON.stringify(bozze));
  };
  return {
    leggi: () => tutte()[0] ?? null,
    tutte,
    salva(run) {
      const bozze = tutte();
      const i = bozze.findIndex((r) => r.id === run.id);
      if (i < 0) bozze.push(run);
      else bozze[i] = run;
      try { scrivi(bozze); } catch { /* senza bozza */ }
    },
    togli(id) {
      try { scrivi(tutte().filter((r) => r.id !== id)); } catch { /* resta: il `Run` c'è già */ }
    },
  };
}

/**
 * Da chiamare all'avvio della Palestra: salva il `Run` delle gare rimaste in bozza (app chiusa a metà, scrittura fallita).
 * Restituisce l'ultimo record salvato ora, altrimenti `null`. Ciò che non si riesce a scrivere resta per la prossima volta.
 */
export async function recuperaGara(archivio: { runs: Pick<Storage['runs'], 'add' | 'list'> }, bozza: BozzaGara): Promise<Run | null> {
  let ultimo: Run | null = null;
  for (const run of bozza.tutte()) {
    try {
      if (!(await archivio.runs.list()).some((r) => r.id === run.id || stessoDuello(r, run))) ultimo = await archivio.runs.add(run);
      bozza.togli(run.id);
    } catch {
      // resta in bozza
    }
  }
  return ultimo;
}
