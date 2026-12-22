// data:frequenze --pendenti (V1-071): scarica le frequenze che gli alberi chiedono e che mancano (elenco `frequenzeDaScaricare` di
// `data:grafo`, per livello). Stessa richiesta (`urlExplorer`), stessa cache, stesso checkpoint della corsa normale: si usa la stessa
// `FonteExplorer`, ma SENZA il checkpoint come fonte. Così una posizione che oggi c'è solo in un checkpoint filtrato («filtrata» in
// `data:grafo`: mosse tolte, l'assenza di una mossa non vuol dire zero) viene richiesta di nuovo all'explorer, senza filtro (V1-066).
import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import type { Level, LevelStats } from '../../src/core/model';
import { EXPLORER_MOVES_REQUESTED } from '../../src/core/params';
import { CARTELLA_CHECKPOINT, ErroreLimite, FonteExplorer, cacheValida, costruisciCheckpoint, espandi, fenDaChiave, fileCheckpoint, leggiFileFrequenze, scriviFileFrequenze, urlExplorer } from './frequenze';
import type { ClientHttp } from './http';
import { RADICE } from './token';
import { join } from 'node:path';

export const FILE_PENDENTI_GRAFO = join(RADICE, '.cache', 'grafo', 'pendenti.json.gz');

/** Elenco delle chiavi da scaricare per livello (ordine di file conservato, doppioni tolti). File assente = errore chiaro. */
export function leggiElencoPendenti(percorso: string): Partial<Record<Level, string[]>> {
  if (!existsSync(percorso)) throw new Error(`Elenco dei pendenti non trovato: ${percorso}. Lancia prima npm run data:grafo.`);
  let f: { tipo?: unknown; formatVersion?: unknown; frequenzeDaScaricare?: unknown };
  try {
    f = JSON.parse(gunzipSync(readFileSync(percorso)).toString('utf8')) as typeof f;
  } catch {
    throw new Error(`file ${percorso} rovinato o illeggibile: rilancia data:grafo`);
  }
  if (f.tipo !== 'grafo-pendenti' || f.formatVersion !== 1) throw new Error(`${percorso}: non è un file di pendenti del grafo`);
  const elenco = f.frequenzeDaScaricare;
  if (elenco === null || typeof elenco !== 'object' || Array.isArray(elenco)) throw new Error(`${percorso}: manca \`frequenzeDaScaricare\``);
  const out: Partial<Record<Level, string[]>> = {};
  for (const [l, chiavi] of Object.entries(elenco as Record<string, unknown>)) {
    const livello = Number(l);
    if (![1, 2, 3, 4, 5].includes(livello) || !Array.isArray(chiavi) || chiavi.some((k) => typeof k !== 'string')) throw new Error(`${percorso}: voce non valida per il livello "${l}"`);
    out[livello as Level] = [...new Set(chiavi as string[])];
  }
  return out;
}

/** Separa le opzioni della modalità pendenti da quelle della corsa normale (che restano a `leggiOpzioniFrequenze`, invariata). */
export function separaOpzioniPendenti(argv: readonly string[]): { pendenti: boolean; elenco?: string; resto: string[] } {
  const resto: string[] = [];
  let pendenti = false;
  let elenco: string | undefined;
  for (const a of argv) {
    if (a === '--pendenti') pendenti = true;
    else if (a.startsWith('--elenco=')) elenco = a.slice('--elenco='.length);
    else resto.push(a);
  }
  if (elenco !== undefined && !pendenti) throw new Error('--elenco=FILE si usa solo con --pendenti');
  if (elenco === '') throw new Error('--elenco: serve un percorso');
  return { pendenti, ...(elenco !== undefined ? { elenco } : {}), resto };
}

export interface RiepilogoPendentiLivello {
  livello: Level;
  pendenti: number;
  /** Già in cache (risposta valida, 200 o 404) prima della corsa: nessuna richiesta. */
  giaInCache: number;
  /** Quelle che erano solo nel checkpoint (filtrato) e non in cache: richieste senza filtro. */
  soloInCheckpointFiltrato: number;
  scaricate: number;
  /** Non ottenibili: risposta 404 o con 0 partite (in cache o scaricata). */
  nonOttenibiliSenzaPartite: number;
  /** Scaricate con l'elenco pieno (20 mosse): le mosse oltre la ventesima non sono nella risposta. Solo informativo. */
  conElencoPieno: number;
  /** Ancora da scaricare (limite, interruzione o --solo-cache). */
  restanti: number;
  /** Chiavi con partite ora disponibili in cache. */
  conPartite: number;
  checkpoint: 'non-scritto' | 'aggiornato' | 'assente-non-creato';
}

export interface OpzioniPendenti {
  client: ClientHttp;
  elenco: Partial<Record<Level, readonly string[]>>;
  livelli: readonly Level[];
  limiteRete?: number;
  fermare?: () => boolean;
  /** Cartella dei checkpoint (predefinita data/checkpoint). Si aggiorna solo un checkpoint che esiste già. */
  cartellaCheckpoint?: string;
  /** Con --solo-cache non si scrive niente. */
  scriviCheckpoint?: boolean;
  log?: (m: string) => void;
  /** Ogni N richieste in rete si scrive il checkpoint (predefinito 1000, come la corsa normale). */
  ogniRichieste?: number;
}

export interface EsitoPendenti {
  livelli: RiepilogoPendentiLivello[];
  rete: number;
  motivoStop?: 'limite' | 'interrotto';
}

export async function scaricaPendenti(o: OpzioniPendenti): Promise<EsitoPendenti> {
  const log = o.log ?? (() => undefined);
  const cartella = o.cartellaCheckpoint ?? CARTELLA_CHECKPOINT;
  const scrivi = (o.scriviCheckpoint ?? true) && !o.client.soloCache;
  const ogni = o.ogniRichieste ?? 1000;
  const livelli: RiepilogoPendentiLivello[] = [];
  let rete = 0;
  let motivoStop: 'limite' | 'interrotto' | undefined;

  // Tutti i checkpoint si leggono PRIMA di qualsiasi richiesta: uno rovinato o con parametri diversi ferma la modalità subito.
  const letti = new Map<Level, { precedente: Map<string, LevelStats>; completoPrec: boolean; dataCheckpoint: string }>();
  for (const l of o.livelli) {
    if (o.elenco[l] === undefined) continue;
    const p = fileCheckpoint(l, cartella);
    if (!existsSync(p)) continue;
    const f = leggiFileFrequenze(p, l);
    letti.set(l, { precedente: new Map(Object.entries(f.entries).map(([k, v]) => [k, espandi(v, f.src)])), completoPrec: f.completo, dataCheckpoint: f.fonte.retrievedAt });
  }

  // Il limite vale su tutta la corsa: la fonte di ogni livello riceve quello che resta.
  for (const l of o.livelli) {
    const chiavi = o.elenco[l];
    if (chiavi === undefined) continue;
    const percorso = fileCheckpoint(l, cartella);
    const lettoCp = letti.get(l);
    const precedente = lettoCp?.precedente;
    const completoPrec = lettoCp?.completoPrec ?? false;
    const dataCheckpoint = lettoCp?.dataCheckpoint;
    // La fonte NON riceve il checkpoint: cache o rete, mai la copia filtrata.
    const fonte = new FonteExplorer({
      client: o.client, ...(dataCheckpoint ? { dataCheckpoint: { [l]: dataCheckpoint } } : {}),
      ...(o.limiteRete !== undefined ? { limiteRete: Math.max(0, o.limiteRete - rete) } : {}), ...(o.fermare ? { fermare: o.fermare } : {}),
    });
    const r: RiepilogoPendentiLivello = { livello: l, pendenti: chiavi.length, giaInCache: 0, soloInCheckpointFiltrato: 0, scaricate: 0, nonOttenibiliSenzaPartite: 0, conElencoPieno: 0, restanti: 0, conPartite: 0, checkpoint: 'non-scritto' };
    let ultimoCheckpoint = 0;
    // Quelle che oggi esistono solo nel checkpoint (filtrato): si chiedono di nuovo all'explorer, senza filtro.
    r.soloInCheckpointFiltrato = chiavi.filter((k) => precedente?.has(k) === true && !cacheValida(o.client, urlExplorer(k, l))).length;
    const salva = (): void => {
      if (!scrivi) return;
      if (precedente === undefined) { r.checkpoint = 'assente-non-creato'; return; } // la cache basta; un checkpoint parziale nuovo si lascia alla corsa normale
      // Una risposta con 0 partite (o 404) non sostituisce la vecchia voce filtrata: nel checkpoint entrano solo le risposte con partite.
      const conPartite = new Map([...fonte.visteConDati(l)].filter(([, v]) => v.games > 0));
      if (conPartite.size === 0) return;
      scriviFileFrequenze(percorso, costruisciCheckpoint(l, { source: (x) => fonte.source(x), visteConDati: () => conPartite }, precedente, completoPrec));
      r.checkpoint = 'aggiornato';
    };
    for (const [i, k] of chiavi.entries()) {
      const inCache = cacheValida(o.client, urlExplorer(k, l));
      let s: LevelStats | null;
      try {
        s = await fonte.stats(k, fenDaChiave(k), l);
      } catch (e) {
        if (!(e instanceof ErroreLimite)) { try { salva(); } catch { /* conta l'errore originale */ } throw e; }
        motivoStop = e.motivo;
        r.restanti = chiavi.length - i;
        break;
      }
      if (!inCache && o.client.soloCache) { r.restanti++; continue; } // --solo-cache e cache assente: non è una risposta
      if (inCache) {
        r.giaInCache++;
      } else {
        r.scaricate++;
        rete++;
        if (s !== null && s.moves.length >= EXPLORER_MOVES_REQUESTED) r.conElencoPieno++;
      }
      if (s === null || s.games === 0) r.nonOttenibiliSenzaPartite++;
      else r.conPartite++;
      if (!inCache && fonte.contatori.rete - ultimoCheckpoint >= ogni) { ultimoCheckpoint = fonte.contatori.rete; salva(); log(`  L${l}: ${i + 1}/${chiavi.length}, ${fonte.contatori.rete} richieste in rete`); }
    }
    salva();
    livelli.push(r);
    if (motivoStop) {
      // Livelli non toccati: tutto resta da scaricare (si contano solo, nessuna richiesta).
      for (const l2 of o.livelli.slice(o.livelli.indexOf(l) + 1)) {
        const c2 = o.elenco[l2];
        if (c2 !== undefined) livelli.push({ livello: l2, pendenti: c2.length, giaInCache: 0, soloInCheckpointFiltrato: 0, scaricate: 0, nonOttenibiliSenzaPartite: 0, conElencoPieno: 0, restanti: c2.length, conPartite: 0, checkpoint: 'non-scritto' });
      }
      break;
    }
  }
  return { livelli, rete, ...(motivoStop ? { motivoStop } : {}) };
}
