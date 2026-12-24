// Conteggio delle frequenze (V1-014, SPEC 4.2-4.3): dalle risposte salvate dell'explorer (cache e checkpoint di
// V1-013) ai `LevelStats` per posizione e livello. Non fa richieste: una posizione non scaricata resta MANCANTE.
import { existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import type { Level, LevelStats, SourceRef } from '../../src/core/model';
import { MIN_GAMES_MOVE, STORED_MOVES } from '../../src/core/params';
import { ErroreCacheAssente } from './http';
import type { ClientHttp } from './http';
import {
  ErroreRisposta, costruisciFile, espandi, fenDaChiave, figlioAmmesso, fileCheckpoint, fonteLivello, idFonteLivello, leggiFileFrequenze, sha256, statsDaRisposta, urlExplorer,
} from './frequenze';
import type { FileFrequenze, GrafoC1 } from './frequenze';
import { scriviSicuro } from './segreti';

export const LIVELLI: readonly Level[] = [1, 2, 3, 4, 5];

// ---- Mosse salvate (storedMovesPerLevel, SPEC 3.3) ----------------------------------------------
/**
 * Tiene le mosse con >= minPercent% delle partite della posizione e >= minGames partite (al più `max`); il resto va in `otherGames`.
 * Le mosse in `obbligate` (quelle che portano a una posizione tenuta) si tengono sempre, con i conteggi reali, anche oltre il limite.
 */
export function mosseSalvate(s: LevelStats, obbligate: ReadonlySet<string> = new Set()): LevelStats {
  const normali = new Set(s.moves
    .filter((m) => m.games >= STORED_MOVES.minGames && m.games * 100 >= STORED_MOVES.minPercent * s.games)
    .slice(0, STORED_MOVES.max).map((m) => m.uci));
  const moves = s.moves.filter((m) => normali.has(m.uci) || obbligate.has(m.uci));
  return { ...s, moves, otherGames: s.games - moves.reduce((a, m) => a + m.games, 0) };
}

// ---- Sequenza "madre" (SPEC 4.3, passo 3, adattata all'explorer) --------------------------------
export type PerLivello<T> = Partial<Record<Level, T>>;
export interface EsitoMadre {
  tenute: PerLivello<Map<string, LevelStats>>;
  /** Posizioni con dati ma senza una madre con abbastanza partite (o con madre assente). */
  scartate: PerLivello<string[]>;
}

/**
 * Una posizione di un livello si tiene se è la radice, oppure se ha un padre TENUTO allo stesso livello e la mossa che la
 * raggiunge, nella risposta del padre allo STESSO livello, passa `figlioAmmesso` (>= MIN_GAMES_MOVE partite, oppure mossa non
 * elencata ma 20ª mossa >= MIN_GAMES_MOVE). Gli altri livelli non contano (SPEC 4.3, opzione A).
 * Calcolo a punto fisso: nessun ordine di visita, quindi nessuna dipendenza dai giri nel grafo.
 */
export function applicaMadre(grafo: GrafoC1, grezze: PerLivello<ReadonlyMap<string, LevelStats>>, minGames: number = MIN_GAMES_MOVE): EsitoMadre {
  const padri = new Map<string, { padre: string; uci: string }[]>();
  for (const n of grafo.nodi.values()) for (const f of n.figli) (padri.get(f.key) ?? padri.set(f.key, []).get(f.key)!).push({ padre: n.key, uci: f.uci });
  const livelli = LIVELLI.filter((l) => grezze[l] !== undefined);
  const tenute: PerLivello<Map<string, LevelStats>> = {};
  for (const l of livelli) tenute[l] = new Map();
  for (let cambiato = true; cambiato; ) {
    cambiato = false;
    for (const l of livelli) {
      for (const [k, s] of grezze[l]!) {
        if (tenute[l]!.has(k)) continue;
        let ok = k === grafo.radice;
        for (const { padre, uci } of ok ? [] : padri.get(k) ?? []) {
          const sp = tenute[l]!.get(padre);
          if (!sp) continue;
          if (figlioAmmesso(sp, uci, minGames)) { ok = true; break; }
        }
        if (ok) { tenute[l]!.set(k, s); cambiato = true; }
      }
    }
  }
  const scartate: PerLivello<string[]> = {};
  for (const l of livelli) scartate[l] = [...grezze[l]!.keys()].filter((k) => !tenute[l]!.has(k)).sort();
  return { tenute, scartate };
}

// ---- Lettura delle risposte salvate -------------------------------------------------------------
export interface Grezze {
  livello: Level;
  /** Risposte con partite, per chiave (cache prima, poi checkpoint, come in `FonteExplorer`); una sola voce per chiave. */
  dati: Map<string, LevelStats>;
  /** Posizioni con risposta 200 e 0 partite: zero vero. */
  senzaPartite: string[];
  /** Posizioni con risposta 404: MANCANTI (nessuna fonte dice che 404 significhi "zero partite"), da richiedere di nuovo. */
  risposte404: string[];
  /** Posizioni del grafo senza alcuna risposta salvata. */
  mancanti: string[];
  daCache: number;
  daCheckpoint: number;
  /** Chiavi del checkpoint che non sono nel grafo di C1 (non usate). */
  fuoriGrafo: number;
  /** Data minima di scaricamento tra le risposte usate. */
  scaricatoIl: string | null;
  checkpointCompleto: boolean | null;
}

/** Legge, senza rete, tutto ciò che c'è per un livello. Una risposta illegale o incoerente lancia un errore (nessun salto in silenzio). */
export async function leggiGrezze(grafo: GrafoC1, level: Level, client: ClientHttp, cartellaCheckpoint?: string): Promise<Grezze> {
  const src = idFonteLivello(level);
  const pCheck = fileCheckpoint(level, cartellaCheckpoint);
  let file: FileFrequenze | undefined;
  if (existsSync(pCheck)) file = leggiFileFrequenze(pCheck, level);
  const dati = new Map<string, LevelStats>();
  const senzaPartite: string[] = [], mancanti: string[] = [], risposte404: string[] = [];
  let daCache = 0, daCheckpoint = 0, data: string | null = file?.fonte.retrievedAt ?? null;
  for (const k of [...grafo.nodi.keys()].sort()) {
    const delCheck = file?.entries[k] ? espandi(file.entries[k]!, file.src) : undefined;
    let r: Awaited<ReturnType<ClientHttp['get']>> | undefined;
    try {
      r = await client.get(urlExplorer(k, level));
    } catch (e) {
      if (!(e instanceof ErroreCacheAssente)) throw e;
    }
    let s: LevelStats | undefined;
    let e404 = false;
    if (r) {
      daCache++;
      if (data === null || r.scaricataIl < data) data = r.scaricataIl;
      e404 = r.stato === 404;
      s = e404 ? undefined : statsDaRisposta(r.corpo, fenDaChiave(k), src);
      if (delCheck && e404) throw new ErroreRisposta(`cache (404) e checkpoint non coincidono per "${k}" al livello ${level}`);
      if (delCheck && JSON.stringify(delCheck) !== JSON.stringify(s)) throw new ErroreRisposta(`cache e checkpoint non coincidono per "${k}" al livello ${level}`);
    } else if (delCheck) {
      daCheckpoint++;
      s = delCheck;
    }
    if (e404) risposte404.push(k);
    else if (s === undefined) mancanti.push(k);
    else if (s.games === 0) senzaPartite.push(k);
    else dati.set(k, s);
  }
  const fuoriGrafo = file ? Object.keys(file.entries).filter((k) => !grafo.nodi.has(k)).length : 0;
  return { livello: level, dati, senzaPartite, risposte404, mancanti, daCache, daCheckpoint, fuoriGrafo, scaricatoIl: data, checkpointCompleto: file?.completo ?? null };
}

// ---- Uscita -------------------------------------------------------------------------------------
/** Come `FileFrequenze` ma con `tipo: 'conteggio'` (il lettore di V1-013 non lo scambia per un suo checkpoint). */
export type FileConteggio = Omit<FileFrequenze, 'tipo'> & { tipo: 'conteggio' };
export interface ConteggioLivello {
  fonte: SourceRef;
  file: FileConteggio;
  numeri: {
    nelGrafo: number; conDati: number; senzaPartite: number; risposte404: number; mancanti: number; scartateMadre: number; tenute: number;
    daCache: number; daCheckpoint: number; fuoriGrafo: number; partiteRadice: number | null;
    mosseViste: number; mosseSalvate: number; partiteInAltre: number;
  };
}

/** Dal grezzo al file del livello: mosse salvate, solo posizioni tenute dalla regola della madre, chiavi ordinate. */
export function costruisciConteggio(grafo: GrafoC1, g: Grezze, tenute: ReadonlyMap<string, LevelStats>, scartateMadre: number): ConteggioLivello {
  // Le mosse che portano a una posizione tenuta si salvano sempre (anche < 1% o oltre 20), se elencate nella risposta del padre.
  // Un figlio ammesso tramite la 20ª mossa non elencata (`figlioAmmesso`) non ha la sua mossa in `s.moves`: le sue partite restano in `otherGames`.
  const salvate = new Map([...tenute].map(([k, s]) => {
    const figli = new Set((grafo.nodi.get(k)?.figli ?? []).filter((f) => tenute.has(f.key)).map((f) => f.uci));
    return [k, mosseSalvate(s, figli)] as const;
  }));
  for (const [k, s] of salvate) {
    const somma = s.moves.reduce((a, m) => a + m.games, 0);
    if (somma + s.otherGames !== s.games) throw new Error(`Incoerenza nella posizione "${k}": ${somma} + ${s.otherGames} <> ${s.games}`);
  }
  const fonte = fonteLivello(g.livello, g.scaricatoIl ?? new Date(0).toISOString());
  const file: FileConteggio = { ...costruisciFile(g.livello, fonte, salvate, g.mancanti.length === 0 && g.risposte404.length === 0 && g.checkpointCompleto !== false), tipo: 'conteggio' };
  const vals = [...tenute.values()], sv = [...salvate.values()];
  return {
    fonte, file,
    numeri: {
      nelGrafo: grafo.nodi.size, conDati: g.dati.size, senzaPartite: g.senzaPartite.length, risposte404: g.risposte404.length, mancanti: g.mancanti.length, scartateMadre: scartateMadre, tenute: tenute.size,
      daCache: g.daCache, daCheckpoint: g.daCheckpoint, fuoriGrafo: g.fuoriGrafo, partiteRadice: tenute.get(grafo.radice)?.games ?? null,
      mosseViste: vals.reduce((a, s) => a + s.moves.length, 0), mosseSalvate: sv.reduce((a, s) => a + s.moves.length, 0),
      partiteInAltre: sv.reduce((a, s) => a + s.otherGames, 0),
    },
  };
}

/** Scrive il file (JSON, gzip 9, stessa regola di V1-013): stessi dati, stessi byte. */
export function scriviConteggio(percorso: string, file: FileConteggio): { byte: number; sha256: string } {
  const testo = JSON.stringify(file);
  const gz = gzipSync(Buffer.from(testo), { level: 9 });
  scriviSicuro(percorso, gz, { controllo: testo });
  return { byte: gz.length, sha256: sha256(gz) };
}
