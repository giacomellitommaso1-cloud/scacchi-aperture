// data:piani (V1-022 parte 2, SPEC 3.7 e 4.3 A): conteggi dei Maestri (`/masters`) per le chiavi d'apertura e fatti «obiettivo e piani».
// Chiavi: quelle di data:repertori (stesse scelte e stessi alberi, letti da cache e checkpoint senza rete), tranne gli alberi non idonei,
// più le posizioni degli esempi del corso che citano i Maestri.
// Per ogni chiave chiede a /masters, con `moves=20&topGames=0`, solo le posizioni che servono ai fatti (una richiesta alla volta, cache su
// disco, su 429 attesa di almeno 60 s, si riparte dalla cache). Solo conteggi: mai partite. Il token (LICHESS_TOKEN o .env) non si stampa.
// Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/data-piani.ts [--livelli=2] [--limite=N] [--solo-cache] [--pausa=MS] [--pubblica [--accetta-calo]]
//        [--solo-completi] [--famiglie] [--valutazioni=CARTELLA] [--calcola]
// --calcola: le valutazioni mancanti delle schede (posizione della chiave e fine della linea) si calcolano con Stockfish in locale
// (stessi parametri della pipeline, 3 linee) e si salvano in data/checkpoint/valutazioni.json.gz. Non usa la rete.
// Scrive: data/riferimento/masters-piani.json.gz (conteggi usati, con fonte) e reports/data/piani.json (riepilogo).
// public/data/piani.json.gz esce SOLO con --pubblica (e registra la fonte `lichess-masters`). Dove mancano i dati: «Scheda non ancora disponibile».
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { positionKey } from '../src/core/chess';
import { loadLexicon } from '../src/core/explain';
import type { Level, Opening } from '../src/core/model';
import { registryFrom } from '../src/core/model';
import { PARAMETRI_PIANI } from '../src/core/plans';
import type { PosizioneMaestri } from '../src/core/plans';
import { INITIAL_FEN } from '../src/core/repertoire';
import { acquisisciBlocco } from './lib/blocco-frequenze';
import { fonteTeamText } from './lib/bundle';
import { leggiFonti, registraFonte, scriviRiepilogo } from './lib/fonti';
import { ErroreLimite, sha256 } from './lib/frequenze';
import { LIVELLI_TUTTI, chiaviCandidate, leggiValutazioniNote, nomiPerPosizione } from './lib/grafo';
import { ClientHttp } from './lib/http';
import {
  FILE_MASTERS_PIANI, FILE_PIANI, FonteMasters, ID_FONTE_MASTERS, SCHEDA_NON_DISPONIBILE, attesaInterrompibile, calcolaChiave, chiaviPerPiani, codiceUscitaErrore,
  costruisciFileMasters, costruisciFilePiani, costruisciScheda, decidiPubblicazione, erroriFormatoPiani, escludiIdDoppi, fonteMasters, leggiFileMasters, posizioniDelCorso, schedePubblicate, scriviMastersGz, vociDaValutare,
} from './lib/piani';
import type { EsitoChiaveFile } from './lib/piani';
import type { PlanRecord } from '../src/core/model';
import { costruisciAlberiLivello, creaFornitoreLivello, richiediSupplemento } from './lib/repertori';
import type { EsitoChiave } from './lib/repertori';
import { jsonStabile, oscura, scriviSicuro } from './lib/segreti';
import { calcolaMancanti } from './lib/motore-mancanti';
import { ID_FONTE, leggiFileValutazioni, scriviFileValutazioni } from './lib/valutazioni';
import { RADICE, richiediToken } from './lib/token';

/** Stima della SPEC (4.3 A) per le richieste a /masters: circa 40 posizioni per chiave. Non è una misura. */
const STIMA_POSIZIONI_PER_CHIAVE = 40;
const arrotonda = (x: number, d = 1): number => Math.round(x * 10 ** d) / 10 ** d;
const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

interface Opzioni {
  livelli: Level[]; limite?: number; pausaMs?: number; soloCache: boolean; pubblica: boolean; accettaCalo: boolean; soloCompleti: boolean; famiglie: boolean; calcola: boolean; valutazioni?: string;
}
function leggiOpzioni(argv: readonly string[]): Opzioni {
  const noti = new Set(['--solo-cache', '--pubblica', '--accetta-calo', '--solo-completi', '--famiglie', '--calcola']);
  for (const a of argv) if (!noti.has(a) && !/^--(livelli|limite|pausa|valutazioni)=/.test(a)) throw new Error(`Opzione sconosciuta: ${a}`);
  const val = (n: string): string | undefined => argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
  const intPos = (n: string): number | undefined => {
    const v = val(n);
    if (v === undefined) return undefined;
    const x = Number(v);
    if (!Number.isInteger(x) || x <= 0) throw new Error(`--${n}: serve un intero positivo, trovato "${v}"`);
    return x;
  };
  if (argv.includes('--accetta-calo') && !argv.includes('--pubblica')) throw new Error('--accetta-calo vale solo con --pubblica');
  const richiesti = (val('livelli') ?? '1,2,3,4,5').split(',').map(Number);
  if (richiesti.some((x) => ![1, 2, 3, 4, 5].includes(x)) || new Set(richiesti).size !== richiesti.length) throw new Error('--livelli: servono livelli da 1 a 5 senza ripetizioni');
  const limite = intPos('limite');
  const pausaMs = intPos('pausa');
  const valutazioni = val('valutazioni');
  return {
    livelli: LIVELLI_TUTTI.filter((l) => richiesti.includes(l)), ...(limite !== undefined ? { limite } : {}), ...(pausaMs !== undefined ? { pausaMs } : {}),
    soloCache: argv.includes('--solo-cache'), pubblica: argv.includes('--pubblica'), accettaCalo: argv.includes('--accetta-calo'), soloCompleti: argv.includes('--solo-completi'), famiglie: argv.includes('--famiglie'), calcola: argv.includes('--calcola'),
    ...(valutazioni !== undefined ? { valutazioni } : {}),
  };
}

async function main(): Promise<number> {
  const inizio = Date.now();
  const opz = leggiOpzioni(process.argv.slice(2));
  if (!opz.soloCache) richiediToken(); // senza token ci si ferma subito, senza richieste (SPEC 4.1)
  // Una richiesta alla volta in tutto il progetto: non insieme a data:frequenze (blocco `.cache/frequenze.lock`). Senza rete non serve.
  const rilascia = opz.soloCache ? () => undefined : acquisisciBlocco({ cercaAltri: true, chi: 'data:piani' });
  try {
    return await esegui(opz, inizio);
  } finally {
    rilascia();
  }
}

async function esegui(opz: Opzioni, inizio: number): Promise<number> {
  let fermare = false;
  const segnale = (): void => {
    if (fermare) process.exit(130);
    fermare = true;
    console.log("Interruzione richiesta: finisco la richiesta in corso (o interrompo l'attesa dopo un 429) e salvo; un secondo segnale esce subito.");
  };
  process.on('SIGINT', segnale);
  process.on('SIGTERM', segnale);

  const aperture = (JSON.parse(gunzipSync(readFileSync(join(RADICE, 'public', 'data', 'openings.json.gz'))).toString('utf8')) as { openings: Opening[] }).openings;
  const nomi = nomiPerPosizione(aperture);
  const candidate = chiaviCandidate(aperture);
  const cartellaEval = opz.valutazioni ?? join(RADICE, '.cache', 'valutazioni');
  const evals = leggiValutazioniNote(cartellaEval, opz.valutazioni === undefined ? join(RADICE, 'data', 'checkpoint', 'valutazioni.json.gz') : undefined);

  // ---- Chiavi: stesse scelte e stessi alberi di data:repertori (frequenze da cache e checkpoint, mai rete) -----------------------
  const clienteLettura = new ClientHttp({ soloCache: true });
  const alberi = new Map<Level, EsitoChiave[]>();
  const saltati: { livello: Level; motivo: string }[] = [];
  for (const l of opz.livelli) {
    if (opz.pubblica) richiediSupplemento(l, false);
    const fornitore = creaFornitoreLivello(l, clienteLettura, evals, nomi);
    const radice = await fornitore.stats(positionKey(INITIAL_FEN), INITIAL_FEN);
    if (!radice || radice.games === 0) { saltati.push({ livello: l, motivo: 'frequenze della posizione iniziale non scaricate' }); continue; }
    alberi.set(l, (await costruisciAlberiLivello({ level: l, candidate, fenIniziale: INITIAL_FEN, fornitore })).alberi);
  }
  if (alberi.size === 0) throw new Error('Nessun livello con le frequenze della posizione iniziale: lancia prima data:frequenze');
  const famiglie = opz.famiglie ? new Set(aperture.map((o) => o.family)) : undefined;
  const cartellaCorso = join(RADICE, 'data', 'manual', 'corso');
  const corso = posizioniDelCorso(readdirSync(cartellaCorso).filter((n) => n.endsWith('.json')).sort().map((n) => JSON.parse(readFileSync(join(cartellaCorso, n), 'utf8')) as unknown), nomi);
  const chiavi = chiaviPerPiani({ alberi, candidate, fenIniziale: INITIAL_FEN, corso, soloCompleti: opz.soloCompleti, ...(famiglie ? { famiglie } : {}) });
  console.log(`Chiavi per i piani: ${chiavi.length} (livelli ${[...alberi.keys()].join(', ')}${opz.soloCompleti ? ', solo alberi completi' : ', alberi completi e incompleti'}${opz.famiglie ? ', più le famiglie' : ''})${opz.soloCache ? '; solo cache: nessuna richiesta' : ''}`);

  // ---- Conteggi dei Maestri e fatti ---------------------------------------------------------------------------------------
  const client = new ClientHttp({ soloCache: opz.soloCache, attendi: attesaInterrompibile(() => fermare), ...(opz.pausaMs !== undefined ? { pausaMs: opz.pausaMs } : {}), log: (m) => console.log(`  [avviso] ${oscura(m)}`) });
  const riserva = opz.soloCache && existsSync(FILE_MASTERS_PIANI) ? leggiFileMasters(FILE_MASTERS_PIANI) : undefined;
  const fonte = new FonteMasters({ client, ...(riserva ? { riserva } : {}), ...(opz.limite !== undefined ? { limiteRete: opz.limite } : {}), fermare: () => fermare });
  const esiti: Awaited<ReturnType<typeof calcolaChiave>>[] = [];
  let stop: 'limite' | 'interrotto' | undefined;
  for (const [i, c] of chiavi.entries()) {
    try {
      esiti.push(await calcolaChiave(c, fonte.stats));
    } catch (e) {
      if (!(e instanceof ErroreLimite)) throw e;
      stop = e.motivo;
      break;
    }
    if ((i + 1) % 25 === 0) console.log(`  ${i + 1}/${chiavi.length} chiavi, ${fonte.contatori.rete} richieste in rete`);
  }
  const conta = (s: string): number => esiti.filter((e) => e.esito.stato === s).length;
  const completi = esiti.filter((e) => e.esito.stato === 'completo');
  const incompleti = esiti.filter((e) => e.esito.stato === 'incompleto');

  // ---- File dei conteggi (data/riferimento): solo posizioni usate dalle chiavi concluse -----------------------------------------
  const concluse: { key: string; nomi: string[]; esito: EsitoChiaveFile }[] = [];
  const posizioni = new Map<string, PosizioneMaestri | null>();
  for (const e of esiti) {
    if (e.esito.stato === 'incompleto') continue;
    concluse.push({ key: e.chiave.key, nomi: e.chiave.nomi, esito: e.esito.stato === 'completo' ? 'completo' : 'poche-partite' });
    for (const k of e.esito.stato === 'completo' ? e.esito.fatti.posizioni : [e.chiave.key]) {
      const v = fonte.vista(k);
      if (v !== undefined) posizioni.set(k, v);
    }
  }
  let fileMasters: { percorso: string; byte: number; sha256: string } | null = null;
  if (concluse.length > 0 && fonte.retrievedAt !== undefined) {
    const prec = existsSync(FILE_MASTERS_PIANI) ? leggiFileMasters(FILE_MASTERS_PIANI) : undefined;
    const f = costruisciFileMasters({ chiavi: concluse, posizioni, retrievedAt: fonte.retrievedAt }, prec);
    const { testo, buf } = scriviMastersGz(f);
    scriviSicuro(FILE_MASTERS_PIANI, buf, { controllo: testo });
    fileMasters = { percorso: 'data/riferimento/masters-piani.json.gz', byte: buf.length, sha256: sha256(buf) };
  }

  // ---- Valutazioni mancanti delle schede (--calcola) -----------------------------------------------------------------------------
  const checkpointEval = join(RADICE, 'data', 'checkpoint', 'valutazioni.json.gz');
  if (opz.calcola) {
    const v = leggiFileValutazioni(checkpointEval);
    const voci = vociDaValutare(completi, evals);
    console.log(`Valutazioni delle schede da calcolare con Stockfish: ${voci.length}`);
    if (voci.length > 0) {
      if (!v.fonti[ID_FONTE.stockfish]) throw new Error(`Nel checkpoint manca la fonte ${ID_FONTE.stockfish}: lancia prima data:valutazioni`);
      await calcolaMancanti(v, checkpointEval, voci);
      scriviFileValutazioni(checkpointEval, v);
      for (const { chiave } of voci) {
        const e = v.evals.get(chiave);
        if (e) evals.set(chiave, e);
      }
    }
  }

  // ---- Schede (solo per l'app con --pubblica) ---------------------------------------------------------------------------------------
  const fonteTesti = fonteTeamText();
  // Le fonti delle valutazioni stanno nel checkpoint del repository: da un clone pulito il registro di lavoro non le ha ancora.
  const fontiEval = existsSync(checkpointEval) ? Object.values(leggiFileValutazioni(checkpointEval).fonti) : [];
  const note = new Set(fontiEval.map((f) => f.id));
  const registroBase = [...leggiFonti().sources.filter((s) => s.id !== fonteTesti.id && s.id !== ID_FONTE_MASTERS && !note.has(s.id)), ...fontiEval];
  const lessico = loadLexicon(JSON.parse(readFileSync(join(RADICE, 'data', 'manual', 'lessico-giudizi.json'), 'utf8')), { sources: registryFrom([...registroBase, fonteTesti]) });
  const pianiCandidati: PlanRecord[] = [];
  const motiviScheda: Record<string, number> = {};
  const perChiave = new Map<string, string>();
  for (const e of esiti) {
    if (e.esito.stato === 'incompleto') { perChiave.set(e.chiave.key, `${SCHEDA_NON_DISPONIBILE}: conteggi dei Maestri ancora da scaricare`); continue; }
    if (e.esito.stato === 'non-disponibile') { perChiave.set(e.chiave.key, `${SCHEDA_NON_DISPONIBILE}: ${e.esito.partite} partite dei Maestri, il minimo è ${PARAMETRI_PIANI.minGamesPosition}`); motiviScheda['poche-partite'] = (motiviScheda['poche-partite'] ?? 0) + 1; continue; }
    const r = costruisciScheda(e.chiave, e.esito.fatti, evals, lessico);
    if (r.ok) { pianiCandidati.push(r.piano); perChiave.set(e.chiave.key, 'ok'); continue; }
    const m = r.motivo.split(':')[0]!;
    motiviScheda[m] = (motiviScheda[m] ?? 0) + 1;
    perChiave.set(e.chiave.key, `${SCHEDA_NON_DISPONIBILE}: ${r.motivo}`);
  }
  const { piani, scartati: idDoppi } = escludiIdDoppi(pianiCandidati);
  for (const d of idDoppi) { motiviScheda['id-doppio'] = (motiviScheda['id-doppio'] ?? 0) + 1; perChiave.set(d.key, `${SCHEDA_NON_DISPONIBILE}: ${d.motivo}`); }
  let filePiani: { percorso: string; byte: number; sha256: string; schede: number } | null = null;
  const decisione = decidiPubblicazione({ pubblica: opz.pubblica, incomplete: incompleti.length, stop, calcolate: esiti.length, chiavi: chiavi.length, schede: piani.length, haConteggi: existsSync(FILE_MASTERS_PIANI) && fonte.retrievedAt !== undefined, pubblicate: opz.pubblica ? schedePubblicate() : 0, accettaCalo: opz.accettaCalo });
  if (decisione.azione === 'rifiuta') console.log(`ATTENZIONE: ${decisione.messaggio}`);
  if (decisione.azione === 'scrivi') {
    const fm = fonteMasters(leggiFileMasters(FILE_MASTERS_PIANI).fonte.retrievedAt);
    const file = costruisciFilePiani(piani);
    const errori = erroriFormatoPiani(file, [...registroBase, fm, fonteTesti]);
    if (errori.length > 0) throw new Error(`File dei piani non valido: ${errori.slice(0, 5).map((x) => `${x.path}: ${x.reason}`).join('; ')}`);
    const testo = jsonStabile(file);
    const buf = gzipSync(Buffer.from(testo), { level: 9 });
    scriviSicuro(FILE_PIANI, buf, { controllo: testo });
    registraFonte(fm);
    const usate = new Set(piani.flatMap((x) => [x.evalKey.src, x.evalEnd.src]));
    for (const f of fontiEval) if (usate.has(f.id)) registraFonte(f);
    filePiani = { percorso: 'public/data/piani.json.gz', byte: buf.length, sha256: sha256(buf), schede: piani.length };
  }

  // ---- Riepilogo ------------------------------------------------------------------------------------------------------------------
  const castlingNull = completi.filter((e) => e.esito.stato === 'completo' && e.esito.fatti.castling === null).length;
  const mancanti = fonte.assenti.size;
  scriviRiepilogo({
    passo: 'piani', fonti: [ID_FONTE_MASTERS, 'chess-openings'],
    dati: {
      stato: decisione.azione === 'rifiuta' ? `PUBBLICAZIONE RIFIUTATA: ${decisione.messaggio}` : opz.pubblica ? 'schede pubblicate in public/data/piani.json.gz (solo le complete)' : 'PROVA: i conteggi sono in data/riferimento; public/data/piani.json.gz non si scrive senza --pubblica',
      livelliElaborati: [...alberi.keys()], livelliSaltati: saltati, parametri: { ...PARAMETRI_PIANI, moves: 20, topGames: 0 },
      chiavi: { totale: chiavi.length, calcolate: esiti.length, completi: conta('completo'), poche_partite: conta('non-disponibile'), incomplete: incompleti.length, arroccoNonCalcolabile: castlingNull },
      richieste: { rete: fonte.contatori.rete, cache: fonte.contatori.cache, assenti: mancanti, nota: 'cresce con la cache: dipende da quanto è già stato scaricato' },
      schede: { pubblicabili: piani.length, nonDisponibili: Object.fromEntries(Object.entries(motiviScheda).sort(([a], [b]) => ordina(a, b))) },
      elenco: chiavi.map((c) => ({ key: c.key, nomi: c.nomi, livelli: c.livelli, scheda: perChiave.get(c.key) ?? 'non calcolata (interruzione)' })),
      file: { masters: fileMasters, piani: filePiani },
    },
  });

  console.log(`Chiavi calcolate ${esiti.length}/${chiavi.length}: ${conta('completo')} complete, ${conta('non-disponibile')} con meno di ${PARAMETRI_PIANI.minGamesPosition} partite dei Maestri, ${incompleti.length} con conteggi ancora da scaricare${stop ? ` (stop: ${stop})` : ''}.`);
  console.log(`Richieste a /masters: ${fonte.contatori.rete} in rete, ${fonte.contatori.cache} dalla cache${opz.soloCache ? `, ${mancanti} posizioni assenti dalla cache` : ''}.`);
  const daFare = chiavi.length - completi.length - conta('non-disponibile');
  if (daFare > 0) {
    const senzaRadice = chiavi.length - esiti.length;
    console.log(`Chiavi ancora da completare: ${daFare}. Posizioni mancanti già incontrate: ${mancanti} (minimo certo di richieste${senzaRadice > 0 ? `, più ${senzaRadice} chiavi non ancora toccate` : ''}); di norma servono più richieste, perché ogni risposta nuova apre altre posizioni.`);
    console.log(`Stima della SPEC (non una misura): circa ${STIMA_POSIZIONI_PER_CHIAVE} posizioni per chiave, molte in comune: fino a circa ${daFare * STIMA_POSIZIONI_PER_CHIAVE} richieste, meno con la cache già piena.`);
  }
  if (completi.length > 0) console.log(`Schede: ${piani.length} pubblicabili su ${completi.length} complete${filePiani ? ' (scritte)' : opz.pubblica ? '' : ' (senza --pubblica non si scrive il file dell\'app)'}; arrocco non calcolabile in ${castlingNull} chiavi.`);
  console.log(`Fatto in ${arrotonda((Date.now() - inizio) / 1000)} s`);
  return decisione.azione === 'rifiuta' ? 3 : 0;
}

main().then((c) => process.exit(c), (e: unknown) => {
  console.error(`ERRORE: ${oscura(e instanceof Error ? e.message : String(e))}`);
  process.exit(codiceUscitaErrore(e));
});
