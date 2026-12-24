// data:frequenze (SPEC 4.2, 4.3 A): frequenze delle posizioni di C1 (7.983 di chess-openings) per i 5 livelli,
// dall'Opening Explorer di Lichess, con potatura per campione piccolo. Una richiesta alla volta, cache su disco,
// ripartenza dalla cache e dai checkpoint per livello.
// Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/data-frequenze.ts [--livelli=2,3] [--limite=N] [--senza-potatura] [--solo-cache] [--pausa=MS]
// Modalità --pendenti [--elenco=FILE] (V1-071): scarica le frequenze che gli alberi chiedono (`frequenzeDaScaricare` di
// `.cache/grafo/pendenti.json.gz`, scritto da `data:grafo`), con la stessa richiesta, cache e checkpoint; vedi `main` sotto.
// Il token (LICHESS_TOKEN, o file .env) non viene mai scritto né stampato.
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import type { Level, LevelStats, Opening } from '../src/core/model';
import { FORMAT_VERSION } from '../src/core/model';
import { EXPLORER_PROGRESS_EVERY, EXPLORER_SUMMARY_EVERY, LEVELS } from '../src/core/params';
import { ClientHttp, HOST_TOKEN } from './lib/http';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import {
  CARTELLA_CHECKPOINT, CARTELLA_INDICE, FonteExplorer, costruisciCheckpoint, costruisciFile, costruisciGrafoC1, espandi, fileCheckpoint, fileIndice, leggiFileFrequenze,
  leggiJson, leggiOpzioniFrequenze, migraCacheVecchia, scriviFileFrequenze, visitaLivello,
} from './lib/frequenze';
import type { EsitoVisita } from './lib/frequenze';
import { jsonStabile, oscura, scriviSicuro } from './lib/segreti';
import { ErroreTokenMancante, RADICE, leggiToken, richiediToken } from './lib/token';
import { acquisisciBlocco } from './lib/blocco-frequenze';
import { sorveglia } from './lib/sentinella';
import { FILE_PENDENTI_GRAFO, leggiElencoPendenti, scaricaPendenti, separaOpzioniPendenti } from './lib/frequenze-pendenti';

const FEN_INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const FILE_APERTURE = join(RADICE, 'public', 'data', 'openings.json.gz');
const FILE_POSIZIONI = join(RADICE, '.cache', 'aperture', 'posizioni.json');
const FILE_STATISTICHE = join(CARTELLA_INDICE, 'statistiche.json');
const FILE_CORSA = join(RADICE, 'reports', 'data', 'frequenze-corsa.json');
const FILE_RIEPILOGO = join(RADICE, 'reports', 'data', 'frequenze.json');
const CACHE_EXPLORER = join(RADICE, '.cache', 'http', HOST_TOKEN);

interface Cumulate { corse: number; richiesteRete: number; risposte429: number; secondiAttesa429: number; secondiTotali: number }
const cumulateVuote: Cumulate = { corse: 0, richiesteRete: 0, risposte429: 0, secondiAttesa429: 0, secondiTotali: 0 };
const arrotonda = (x: number, d = 1): number => Math.round(x * 10 ** d) / 10 ** d;
const ora = (s: number): string => (s >= 3600 ? `${arrotonda(s / 3600)} h` : s >= 60 ? `${Math.round(s / 60)} min` : `${Math.round(s)} s`);

async function pendenti(opz: ReturnType<typeof leggiOpzioniFrequenze>, elenco: string): Promise<number> {
  // Prima di tutto: nessuna altra corsa insieme (file di blocco + ricerca della corsa lunga già avviata, che non lo crea).
  const rilascia = acquisisciBlocco({ cercaAltri: true });
  try {
    return await pendentiConBlocco(opz, elenco);
  } finally {
    rilascia();
  }
}

async function pendentiConBlocco(opz: ReturnType<typeof leggiOpzioniFrequenze>, elenco: string): Promise<number> {
  if (!opz.soloCache) richiediToken(); // senza token ci si ferma subito, senza richieste
  let fermare = false;
  const segnale = (): void => {
    if (fermare) process.exit(130);
    fermare = true;
    console.log('Interruzione richiesta: finisco la richiesta in corso e salvo (un secondo segnale esce subito).');
  };
  process.on('SIGINT', segnale);
  process.on('SIGTERM', segnale);
  const lista = leggiElencoPendenti(elenco);
  const livelli = opz.livelli.filter((l) => lista[l] !== undefined);
  console.log(`Pendenti da ${elenco.replace(`${RADICE}/`, '')}: ${livelli.map((l) => `L${l} ${lista[l]!.length}`).join(', ') || 'nessuno'}${opz.soloCache ? ' (solo cache: nessuna richiesta)' : ''}`);
  const client = new ClientHttp({
    soloCache: opz.soloCache, pausaMs: opz.pausaMs, log: (m) => console.log(`  [avviso] ${oscura(m)}`),
    attendi: async (ms) => {
      sentinella.segno(ms);
      await new Promise<void>((ok) => setTimeout(ok, ms));
    },
  });
  const sentinella = sorveglia(client);
  const migrate = migraCacheVecchia(client, CACHE_EXPLORER);
  if (migrate > 0) console.log(`Cache: ${migrate} risposte vecchie copiate sotto l'indirizzo attuale (nessuna richiesta rifatta)`);
  const esito = await scaricaPendenti({ client, elenco: lista, livelli, limiteRete: opz.limite, fermare: () => fermare, log: (m) => console.log(m) });
  const somma = (f: (r: (typeof esito.livelli)[number]) => number): number => esito.livelli.reduce((a, r) => a + f(r), 0);
  for (const r of esito.livelli) {
    console.log(`Livello ${r.livello}: ${r.pendenti} pendenti, ${r.giaInCache} già in cache, ${r.scaricate} scaricate (${r.soloInCheckpointFiltrato} erano solo nel checkpoint filtrato), ${r.nonOttenibiliSenzaPartite} non ottenibili (0 partite o risposta 404), ${r.restanti} ancora da scaricare; checkpoint ${r.checkpoint}`);
  }
  console.log(`Totale: ${somma((r) => r.pendenti)} pendenti, ${somma((r) => r.giaInCache)} già in cache, ${somma((r) => r.scaricate)} scaricate, ${somma((r) => r.nonOttenibiliSenzaPartite)} non ottenibili (0 partite), ${somma((r) => r.restanti)} ancora da scaricare${esito.motivoStop ? ` (stop: ${esito.motivoStop})` : ''}.`);
  const pieni = somma((r) => r.conElencoPieno);
  if (pieni > 0) console.log(`Nota: ${pieni} risposte scaricate hanno l'elenco pieno (20 mosse): una mossa oltre la ventesima non è nella risposta; se manca dopo data:grafo resta «non nota» e non è ottenibile da qui.`);
  console.log('Poi rilancia npm run data:grafo e npm run data:repertori per vedere cosa resta.');
  return 0;
}

async function main(): Promise<number> {
  const modo = separaOpzioniPendenti(process.argv.slice(2));
  if (modo.pendenti && modo.resto.includes('--senza-potatura')) throw new Error('--senza-potatura non si usa con --pendenti (non c\'è visita degli alberi da potare): toglila.');
  const opz = leggiOpzioniFrequenze(modo.resto);
  if (modo.pendenti) return pendenti(opz, modo.elenco ? resolve(modo.elenco) : FILE_PENDENTI_GRAFO);
  if (!opz.soloCache) richiediToken(); // senza token ci si ferma subito, senza richieste
  acquisisciBlocco(); // si toglie da solo all'uscita (anche con segnali o errori)
  const inizio = Date.now();

  // Segnali: si finisce la richiesta in corso, si scrivono indici e riepilogo, poi si esce (la cache resta).
  let fermare = false;
  const segnale = (): void => {
    if (fermare) process.exit(130);
    fermare = true;
    console.log('Interruzione richiesta: finisco la richiesta in corso e salvo (un secondo segnale esce subito).');
  };
  process.on('SIGINT', segnale);
  process.on('SIGTERM', segnale);

  // ---- Posizioni di C1: grafo delle linee di chess-openings ------------------------------------
  const aperture = (JSON.parse(gunzipSync(readFileSync(FILE_APERTURE)).toString('utf8')) as { openings: Opening[] }).openings;
  const grafo = costruisciGrafoC1(aperture.map((o) => o.uci), FEN_INIZIALE);
  const attese = (JSON.parse(readFileSync(FILE_POSIZIONI, 'utf8')) as { keys: string[] }).keys;
  const chiaviGrafo = [...grafo.nodi.keys()].sort();
  if (chiaviGrafo.length !== attese.length || chiaviGrafo.some((k, i) => k !== attese[i])) {
    throw new Error(`Le posizioni delle linee (${chiaviGrafo.length}) non coincidono con ${FILE_POSIZIONI} (${attese.length}): rilancia data:aperture`);
  }
  console.log(`C1: ${grafo.nodi.size} posizioni da ${aperture.length} linee; livelli ${opz.livelli.join(', ')}; potatura ${opz.potatura ? 'sì' : 'no'}${opz.limite ? `; limite ${opz.limite} richieste in rete` : ''}`);

  // ---- Client, cache e checkpoint --------------------------------------------------------------
  const risposte429: string[] = [];
  const attesa = { conteggio: 0, ms: 0 };
  let è429 = false;
  const client = new ClientHttp({
    soloCache: opz.soloCache,
    pausaMs: opz.pausaMs,
    log: (m) => {
      è429 = m.includes('risposta 429'); // l'attesa che segue è dovuta a un 429 solo se l'avviso lo dice
      if (è429) risposte429.push(m);
      console.log(`  [avviso] ${oscura(m)}`);
    },
    attendi: async (ms) => {
      const era429 = è429;
      è429 = false;
      const t = Date.now();
      sentinella.segno(ms); // attesa voluta: non conta come blocco
      await new Promise<void>((ok) => setTimeout(ok, ms));
      if (era429) {
        attesa.conteggio++;
        attesa.ms += Date.now() - t;
      }
    },
  });
  const sentinella = sorveglia(client);
  const migrate = migraCacheVecchia(client, CACHE_EXPLORER);
  if (migrate > 0) console.log(`Cache: ${migrate} risposte vecchie copiate sotto l'indirizzo attuale (nessuna richiesta rifatta)`);

  const checkpointCompleto: Partial<Record<Level, boolean>> = {};
  const checkpoint: Partial<Record<Level, Map<string, LevelStats>>> = {};
  const dataCheckpoint: Partial<Record<Level, string>> = {};
  for (const l of opz.livelli) {
    const p = fileCheckpoint(l);
    if (!existsSync(p)) continue;
    const f = leggiFileFrequenze(p, l);
    checkpoint[l] = new Map(Object.entries(f.entries).map(([k, v]) => [k, espandi(v, f.src)]));
    dataCheckpoint[l] = f.fonte.retrievedAt;
    checkpointCompleto[l] = f.completo;
    console.log(`Checkpoint livello ${l}: ${f.posizioni} posizioni${f.completo ? '' : ' (non completo)'}`);
  }
  const fonte = new FonteExplorer({ client, checkpoint, dataCheckpoint, limiteRete: opz.limite, fermare: () => fermare });

  // ---- Statistiche cumulate e riepilogo della corsa --------------------------------------------
  const base: Cumulate = existsSync(FILE_STATISTICHE) ? { ...cumulateVuote, ...leggiJson<Cumulate>(FILE_STATISTICHE) } : cumulateVuote;
  const esiti: Partial<Record<Level, EsitoVisita & { potatura: boolean; partiteRadice: number | null }>> = {};
  const richiesteLivello: number[] = []; // richieste complete dei livelli finiti, per la stima dei livelli seguenti
  let livelloCorrente: Level | undefined;
  let inCodaCorrente = 0;

  const correnti = (): Cumulate => {
    const sec = (Date.now() - inizio) / 1000;
    return {
      corse: base.corse + 1, richiesteRete: base.richiesteRete + fonte.contatori.rete, risposte429: base.risposte429 + risposte429.length,
      secondiAttesa429: arrotonda(base.secondiAttesa429 + attesa.ms / 1000), secondiTotali: arrotonda(base.secondiTotali + sec),
    };
  };
  const stimaRimanente = (): { richieste: number | null; secondi: number | null } => {
    // Solo da numeri misurati: coda attuale + media delle richieste dei livelli già finiti per quelli ancora da fare.
    if (livelloCorrente === undefined || fonte.contatori.rete === 0) return { richieste: null, secondi: null };
    const aFare = opz.livelli.length - opz.livelli.indexOf(livelloCorrente) - 1;
    const media = richiesteLivello.length > 0 ? richiesteLivello.reduce((a, b) => a + b, 0) / richiesteLivello.length : undefined;
    if (aFare > 0 && media === undefined) return { richieste: inCodaCorrente, secondi: null };
    const richieste = Math.round(inCodaCorrente + aFare * (media ?? 0));
    const secPerRichiesta = ((Date.now() - inizio) / 1000) / fonte.contatori.rete;
    return { richieste, secondi: Math.round(richieste * secPerRichiesta) };
  };
  const scriviCorsa = (stato: string): void => {
    const c = correnti();
    const sec = (Date.now() - inizio) / 1000;
    const rim = stimaRimanente();
    scriviSicuro(FILE_STATISTICHE, jsonStabile(c));
    scriviSicuro(FILE_CORSA, jsonStabile({
      formatVersion: FORMAT_VERSION, passo: 'frequenze-corsa', stato, aggiornatoIl: new Date().toISOString(),
      parametri: { livelli: opz.livelli, potatura: opz.potatura, limite: opz.limite ?? null, soloCache: opz.soloCache, pausaMs: opz.pausaMs ?? 'predefinita di params.ts', nodeVersione: process.version },
      questaCorsa: {
        richiesteInRete: fonte.contatori.rete, richiesteDaCache: fonte.contatori.cache, richiesteDaCheckpoint: fonte.contatori.checkpoint, risposte429: risposte429.length,
        secondiAttesa429: arrotonda(attesa.ms / 1000), secondiTotali: arrotonda(sec),
        richiesteAllOra: fonte.contatori.rete > 0 ? Math.round((fonte.contatori.rete / sec) * 3600) : null,
        livelloInCorso: livelloCorrente ?? null, posizioniInCodaAlLivello: inCodaCorrente,
      },
      stimaRimanente: { richieste: rim.richieste, secondi: rim.secondi, nota: 'coda del livello in corso più la media delle richieste dei livelli già finiti per quelli ancora da fare; la coda cresce mentre si scende negli alberi, quindi la stima è un minimo finché il livello non è finito' },
      cumulate: c,
    }));
  };

  // ---- Livelli ----------------------------------------------------------------------------------
  let ultimoRiepilogo = 0;
  let ultimoAvanzamento = 0;
  let ultimoCheckpoint = 0;
  const risultatoIndici: Record<number, { byte: number; sha256: string }> = {};
  const risultatoCheckpoint: Record<number, { file: string; byte: number; sha256: string } | null> = {};
  for (const l of opz.livelli) {
    livelloCorrente = l;
    console.log(`Livello ${l} (fasce ${LEVELS[l].ratings.join(', ')}): inizio`);
    const salvaIndice = (completo: boolean): void => {
      const dati = fonte.visteConDati(l);
      if (dati.size === 0) return;
      const f = fonte.source(l);
      registraFonte(f);
      risultatoIndici[l] = scriviFileFrequenze(fileIndice(l), costruisciFile(l, f, dati, completo));
    };
    // Checkpoint parziale (completo=false): scritto ogni EXPLORER_SUMMARY_EVERY richieste in rete e a ogni stop, così
    // una cache persa a metà livello non fa perdere le richieste già fatte. Un checkpoint già completo non si declassa.
    const salvaCheckpoint = (completo: boolean): { byte: number; sha256: string } | undefined => {
      if (checkpointCompleto[l] === true && !completo) return undefined;
      if (fonte.visteConDati(l).size === 0 && !completo) return undefined;
      const r = scriviFileFrequenze(fileCheckpoint(l), costruisciCheckpoint(l, fonte, checkpoint[l], completo));
      if (!completo) console.log(`  [checkpoint parziale] L${l}: scritto data/checkpoint/frequenze-l${l}.json.gz (${fonte.visteConDati(l).size} nuove posizioni, ${r.byte} byte): da committare`);
      return r;
    };
    let esito: EsitoVisita;
    try {
      esito = await visitaLivello(grafo, fonte, l, {
      potatura: opz.potatura,
      dopoOgni: (_k, chieste, inCoda) => {
        inCodaCorrente = inCoda;
        const rete = fonte.contatori.rete;
        if (rete - ultimoAvanzamento >= EXPLORER_PROGRESS_EVERY) {
          ultimoAvanzamento = rete;
          const sec = (Date.now() - inizio) / 1000;
          const rim = stimaRimanente();
          console.log(`  L${l}: ${chieste} posizioni, in coda ${inCoda}; rete ${rete}, 429: ${risposte429.length}, ${arrotonda(rete / sec * 3600, 0)} richieste/h${rim.secondi !== null ? `; restano almeno ${ora(rim.secondi)}` : ''}`);
        }
        if (rete - ultimoRiepilogo >= EXPLORER_SUMMARY_EVERY) {
          ultimoRiepilogo = rete;
          scriviCorsa('in-corso');
        }
        if (rete - ultimoCheckpoint >= EXPLORER_SUMMARY_EVERY) {
          ultimoCheckpoint = rete;
          salvaCheckpoint(false);
        }
      },
      });
    } catch (e) {
      // Errore a metà livello (rete, token...): si salva quello che c'è e si ferma; la cache resta.
      // Prima il checkpoint (nel repository); ogni scrittura per conto suo: un errore non salta le altre.
      for (const salva of [() => salvaCheckpoint(false), () => salvaIndice(false), () => scriviCorsa('errore')]) {
        try { salva(); } catch { /* l'errore originale conta di più */ }
      }
      throw e;
    }
    const radice = fonte.visteConDati(l).get(grafo.radice);
    esiti[l] = { ...esito, potatura: opz.potatura, partiteRadice: radice ? radice.games : null };
    salvaIndice(esito.completo);
    if (esito.completo) {
      const r = salvaCheckpoint(true)!;
      risultatoCheckpoint[l] = { file: `data/checkpoint/frequenze-l${l}.json.gz`, ...r };
    } else salvaCheckpoint(false);
    console.log(`Livello ${l}: ${esito.chieste} posizioni chieste (${esito.conDati} con partite, ${esito.senzaPartite} senza), ${esito.nonChieste} non chieste${esito.completo ? '' : `; INCOMPLETO (${esito.motivoStop})`}`);
    if (esito.completo) richiesteLivello.push(esito.chieste);
    scriviCorsa('in-corso');
    if (!esito.completo) break;
  }
  livelloCorrente = undefined;

  // ---- Riepilogo deterministico (si unisce a quello delle esecuzioni precedenti) ----------------
  const precedente = existsSync(FILE_RIEPILOGO) ? leggiJson<{ dati?: { livelli?: Record<string, unknown> } }>(FILE_RIEPILOGO).dati?.livelli ?? {} : {};
  const livelli: Record<string, unknown> = { ...precedente };
  for (const l of opz.livelli) {
    const e = esiti[l];
    if (!e) continue;
    livelli[String(l)] = {
      ...e, ratings: [...LEVELS[l].ratings], indice: risultatoIndici[l] ?? null,
      checkpoint: risultatoCheckpoint[l] ?? (precedente[String(l)] as { checkpoint?: unknown } | undefined)?.checkpoint ?? null,
    };
  }
  const idFonti = Object.keys(livelli).map((l) => `explorer-l${l}`);
  if (Object.keys(esiti).length > 0) {
    scriviRiepilogo({
      passo: 'frequenze', fonti: idFonti,
      dati: {
        gruppo: 'C1', posizioniC1: grafo.nodi.size, righeAperture: aperture.length,
        regole: 'una richiesta per (posizione, livello); potatura per campione piccolo (SPEC 4.3): un figlio si chiede solo se la mossa nel padre ha almeno minGamesMove partite',
        livelli,
      },
    });
  }
  scriviCorsa(Object.values(esiti).every((e) => e?.completo) && Object.keys(esiti).length === opz.livelli.length ? 'finita' : 'incompleta');

  const c = correnti();
  console.log(`Fatto in ${ora((Date.now() - inizio) / 1000)}: ${fonte.contatori.rete} richieste in rete, ${fonte.contatori.cache} dalla cache, ${fonte.contatori.checkpoint} dal checkpoint, ${risposte429.length} risposte 429 (${arrotonda(attesa.ms / 1000)} s di attesa).`);
  console.log(`Cumulato: ${c.richiesteRete} richieste in rete, ${c.risposte429} risposte 429, ${ora(c.secondiTotali)}.`);
  console.log(`Riepilogo: reports/data/frequenze.json e frequenze-corsa.json; checkpoint in ${CARTELLA_CHECKPOINT.replace(`${RADICE}/`, '')}`);
  return 0;
}

main().then((code) => process.exit(code)).catch((e: unknown) => {
  const m = e instanceof Error ? e.message : String(e);
  console.error(`ERRORE: ${oscura(m, leggiToken())}`);
  console.error(e instanceof ErroreTokenMancante ? '' : 'La cache è conservata: rilancia lo stesso comando per ripartire.');
  process.exit(1);
});
