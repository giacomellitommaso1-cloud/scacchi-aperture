// data:valutazioni (V1-018, SPEC 4.5): valutazioni di tutte le posizioni dell'insieme di `data:grafo`, in ordine di priorità:
//   1. archivio delle valutazioni di Lichess (CC0), letto in streaming, mai salvato: si tengono solo le chiavi dell'insieme
//      (e i loro figli, per le ondate successive);
//   2. cloud eval di Lichess, al massimo 500 posizioni per esecuzione (--senza-cloud lo salta);
//   3. Stockfish 19.0.2 in Node (pool di processi).
// Ripartibile: il checkpoint `data/checkpoint/valutazioni.json.gz` (nel repository) e la cache `.cache/valutazioni/` si rileggono
// all'avvio; ciò che c'è già non si richiede e non si ricalcola.
// Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/data-valutazioni.ts [opzioni]
//   --prova                      scrive solo in .cache/valutazioni-prova/ (checkpoint, cache e riepilogo reali intatti)
//   --limite-righe=N | --limite-byte=N   ferma la lettura dell'archivio (solo con --prova)
//   --senza-archivio | --senza-cloud | --senza-stockfish | --solo-cache (nessuna rete)
//   --senza-figli                nell'archivio cerca solo le posizioni dell'insieme, non i loro figli
//   --max-cloud=N (<= 500)  --max-stockfish=N  --pool=N (predefinito 3: un core resta libero)
//   --ogni-minuti=N              checkpoint periodico durante la lettura dell'archivio (predefinito 5)
//   --ritenta-fallite            riprova anche le posizioni e le minacce che Stockfish non aveva portato alla profondità minima
//   --solo-pendenti              solo le posizioni che servono agli alberi (da pendenti.json.gz)
//   --gruppi=C2,C4               solo le posizioni di questi gruppi
//   --minacce=FILE               elenco JSON di chiavi di cui calcolare `threat` (SPEC 4.5.4)
//   --insieme=FILE --pendenti=FILE --checkpoint=FILE --cache=CARTELLA   percorsi diversi dai predefiniti
// Ctrl+C / SIGTERM: si finisce il lavoro in corso (o si chiude la lettura dell'archivio, che allora non vale come passaggio),
// si salva e si esce; un secondo segnale esce subito.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { CLOUD_EVAL_MULTIPV, MIN_EVAL_DEPTH, MIN_PVS_MY_POSITION, PIPELINE_ENGINE } from '../src/core/params';
import type { Evaluation, SourceRef } from '../src/core/model';
import { CARTELLA_RIEPILOGHI, registraFonte, scriviRiepilogo } from './lib/fonti';
import { leggiArchivio, improntaChiavi } from './lib/archivio-ripartibile';
import { ClientHttp } from './lib/http';
import { PoolStockfish, parametriFonteMotore } from './lib/stockfish';
import {
  ID_FONTE, URL_ARCHIVIO, FonteCloud, FiltroArchivio, applicaPassaggioArchivio, assicuraFonti, chiaviFiglie, daValutare, figliDi, fonteCloudAggiornata,
  leggiFileValutazioni, leggiInsieme, leggiPendenti, limiteCloud, ordinaLavoro, promuoviFigli, riepilogoValutazioni,
  scriviFileValutazioni, stadioCloud, stadioMinacce, stadioStockfish, valutazioniVuote,
} from './lib/valutazioni';
import type { FabbricheFonti, IdentitaArchivio, LetturaParziale, MotorePool, Valutazioni, VoceInsieme } from './lib/valutazioni';
import { RADICE } from './lib/token';

const NOMI_OPZIONI = ['prova', 'limite-righe', 'limite-byte', 'senza-archivio', 'senza-cloud', 'senza-stockfish', 'solo-cache', 'senza-figli', 'max-cloud', 'max-stockfish', 'pool', 'solo-pendenti', 'ritenta-fallite', 'gruppi', 'minacce', 'insieme', 'pendenti', 'checkpoint', 'cache', 'ogni-minuti'];
const argv = process.argv.slice(2);
for (const a of argv) {
  const nome = /^--([a-z-]+)(=.*)?$/.exec(a)?.[1];
  if (!nome || !NOMI_OPZIONI.includes(nome)) throw new Error(`Opzione sconosciuta: ${a}`);
}
const bandiera = (n: string): boolean => argv.includes(`--${n}`);
const valore = (n: string): string | undefined => argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const intero = (n: string, min: number, max = Infinity): number | undefined => {
  const t = valore(n);
  if (t === undefined) return undefined;
  const x = Number(t);
  if (!Number.isInteger(x) || x < min || x > max) throw new Error(`--${n}: serve un intero tra ${min} e ${max}`);
  return x;
};

const prova = bandiera('prova');
const limiteRighe = intero('limite-righe', 1), limiteByte = intero('limite-byte', 1);
if ((limiteRighe !== undefined || limiteByte !== undefined) && !prova) throw new Error('--limite-righe e --limite-byte valgono solo con --prova (una lettura parziale non si registra come passaggio completo)');
const maxCloud = limiteCloud(intero('max-cloud', 0));
const ritenta = bandiera('ritenta-fallite');
const maxStockfish = intero('max-stockfish', 0);
const dimensionePool = intero('pool', 1, 4) ?? PIPELINE_ENGINE.pool;
const soloCache = bandiera('solo-cache');
const usaArchivio = !bandiera('senza-archivio') && !soloCache;
const usaCloud = !bandiera('senza-cloud') && !soloCache;
const usaStockfish = !bandiera('senza-stockfish');
if (!usaStockfish && valore('minacce') !== undefined) console.log('[avviso] --minacce ignorato: le minacce si calcolano con Stockfish, che --senza-stockfish esclude');
const conFigli = !bandiera('senza-figli');
const gruppiScelti = valore('gruppi')?.split(',');
if (gruppiScelti?.some((g) => !['C1', 'C2', 'C3', 'C4'].includes(g))) throw new Error('--gruppi: valori ammessi C1, C2, C3, C4');

const FILE_INSIEME = valore('insieme') ?? join(RADICE, '.cache', 'grafo', 'posizioni.json.gz');
const FILE_PENDENTI = valore('pendenti') ?? join(RADICE, '.cache', 'grafo', 'pendenti.json.gz');
const FILE_CHECKPOINT = valore('checkpoint') ?? join(RADICE, 'data', 'checkpoint', 'valutazioni.json.gz');
const CARTELLA_CACHE = valore('cache') ?? join(RADICE, '.cache', 'valutazioni');
const FILE_FIGLI = join(CARTELLA_CACHE, 'archivio-figli.json.gz');
const CARTELLA_PROVA = join(RADICE, '.cache', 'valutazioni-prova');
// In prova si legge dai file veri ma si scrive solo nella cartella di prova.
const USCITA_CHECKPOINT = prova ? join(CARTELLA_PROVA, 'valutazioni.json.gz') : FILE_CHECKPOINT;
const USCITA_FIGLI = prova ? join(CARTELLA_PROVA, 'archivio-figli.json.gz') : FILE_FIGLI;
const USCITA_RIEPILOGO = prova ? CARTELLA_PROVA : CARTELLA_RIEPILOGHI;

const adesso = (): string => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
const inizio = Date.now();
const secondi = (): string => `${((Date.now() - inizio) / 1000).toFixed(0)} s`;
let fermo = false;
for (const s of ['SIGINT', 'SIGTERM'] as const) {
  process.on(s, () => {
    if (fermo) {
      console.log(`\nSecondo segnale (${s}): esco subito. Il checkpoint è quello dell'ultimo salvataggio.`);
      process.exit(130);
    }
    fermo = true;
    console.log(`\nArresto richiesto (${s}): finisco il lavoro in corso e salvo il checkpoint (un secondo segnale esce subito)...`);
  });
}

async function main(): Promise<void> {
  // ---- Lettura: insieme, pendenti, checkpoint e cache ----------------------------------------------------------------
  const tutte = leggiInsieme(FILE_INSIEME);
  const pendenti = leggiPendenti(FILE_PENDENTI);
  const v: Valutazioni = existsSync(FILE_CHECKPOINT) ? leggiFileValutazioni(FILE_CHECKPOINT) : valutazioniVuote();
  const figli: Valutazioni = existsSync(FILE_FIGLI) ? leggiFileValutazioni(FILE_FIGLI) : valutazioniVuote();
  console.log(`Insieme: ${tutte.length} posizioni; pendenti degli alberi: ${pendenti.size}; checkpoint: ${v.evals.size} valutazioni; figli in cache: ${figli.evals.size}`);
  let voci: VoceInsieme[] = tutte;
  if (gruppiScelti) voci = voci.filter((x) => x.gruppi.some((g) => gruppiScelti.includes(g)));
  if (bandiera('solo-pendenti')) voci = voci.filter((x) => pendenti.has(x.chiave));
  const lavoro = ordinaLavoro(voci, pendenti);
  const chiaviInsieme = new Set(tutte.map((x) => x.chiave));

  // Valutazioni trovate come figli in un passaggio precedente: ora sono dell'insieme (solo se bastano per quella posizione).
  const lineeInsieme = new Map(tutte.map((x) => [x.chiave, x.linee] as [string, number]));
  const promosse = promuoviFigli(v, figli, lineeInsieme);
  if (promosse > 0) { Object.assign(v.fonti, Object.fromEntries(Object.entries(figli.fonti).filter(([id]) => !v.fonti[id]))); console.log(`  ${promosse} valutazioni dei figli (cache) passate all'insieme`); }

  // Il registro delle fonti segue le valutazioni presenti: ogni scrittura (anche a metà di uno stadio) ha le fonti di tutte le sue valutazioni.
  let cloud: FonteCloud | undefined;
  const fabbriche: FabbricheFonti = {
    [ID_FONTE.cloud]: (es) => fonteCloudAggiornata(es, cloud ? [...cloud.date].filter(([k]) => v.evals.get(k)?.src === ID_FONTE.cloud).map(([, d]) => d) : [], CLOUD_EVAL_MULTIPV),
    [ID_FONTE.stockfish]: (es) => es ?? {
      id: ID_FONTE.stockfish, kind: 'stockfish-pipeline', url: 'https://www.npmjs.com/package/stockfish', retrievedAt: adesso(), version: '19.0.2 (variante full single-thread)', license: 'GPL-3.0-or-later (motore); le valutazioni sono calcolate dal team',
      params: { ...parametriFonteMotore(PIPELINE_ENGINE.nodes, PIPELINE_ENGINE.multipvMine), nodesRefutation: PIPELINE_ENGINE.refutationNodes, maxDoublings: PIPELINE_ENGINE.maxDoublings, threads: PIPELINE_ENGINE.threads, minDepth: MIN_EVAL_DEPTH },
    },
  };
  const salva = (): void => {
    assicuraFonti(v, fabbriche);
    const r = scriviFileValutazioni(USCITA_CHECKPOINT, v);
    console.log(`  [checkpoint] ${v.evals.size} valutazioni, ${(r.byte / 1e6).toFixed(1)} MB (${secondi()})`);
  };
  const client = new ClientHttp({ soloCache, log: (m) => console.log(`  [avviso] ${m}`) });
  const riepilogoEsecuzione: Record<string, unknown> = {};
  let letturaFallita = '';

  // ---- 1. Archivio -------------------------------------------------------------------------------------------------------
  if (usaArchivio) {
    const mancano = daValutare(lavoro, v);
    const figlie = figli.genitori.size > 0 ? chiaviFiglie(figli.genitori) : new Set<string>();
    const coperta = (k: string): boolean => v.cercate.has(k) || figlie.has(k);
    const daCercare = mancano.filter((x) => !coperta(x.chiave));
    console.log(`Archivio: mancano ${mancano.length} posizioni, di cui ${daCercare.length} mai cercate nell'archivio`);
    if (daCercare.length > 0) {
      const chiavi = new Set<string>();
      for (const k of chiaviInsieme) if (!coperta(k)) chiavi.add(k);
      if (conFigli) for (const k of chiaviInsieme) for (const f of figliDi(k)) if (!coperta(f)) chiavi.add(f);
      console.log(`  chiavi da cercare: ${chiavi.size} (${conFigli ? 'insieme e figli' : 'solo insieme'}); memoria ${(process.memoryUsage().heapUsed / 1e6).toFixed(0)} MB`);
      // Ripresa (V1-070): si riparte dall'ultimo frame completo solo se l'insieme di chiavi cercate è lo stesso di prima.
      const impronta = improntaChiavi(chiavi, `v1;minDepth=${MIN_EVAL_DEPTH};linee=${MIN_PVS_MY_POSITION};figli=${conFigli ? 1 : 0}`);
      let partenza = prova ? null : v.lettura; // in prova si parte sempre da 0: si scrive solo nella cartella di prova
      if (partenza && partenza.impronta !== impronta) {
        console.log(`  [avviso] l'insieme delle chiavi cercate è cambiato dall'interruzione (altro insieme, altri figli o altre soglie): la lettura salvata a ${partenza.offset} byte non vale, si riparte da 0. Le valutazioni già trovate restano.`);
        partenza = null;
      }
      v.lettura = null;
      const filtro = new FiltroArchivio(chiavi);
      const fonteArchivio = (id: IdentitaArchivio, byteLetti: number, righeLette: number, completo: boolean): SourceRef => ({
        id: ID_FONTE.archivio, kind: 'lichess-eval-archive', url: URL_ARCHIVIO, retrievedAt: adesso(), version: `etag ${id.etag}; last-modified ${id.lastModified}`, license: 'CC0-1.0',
        params: { etag: id.etag, lastModified: id.lastModified, byteArchivio: id.contentLength, byteLetti, righeLette, minDepth: MIN_EVAL_DEPTH, conFigli: conFigli ? 'si' : 'no', parziale: completo ? 'no' : 'si' },
      });
      // Mette nei dati le valutazioni trovate finora e scrive i file: prima i figli, poi il checkpoint con l'offset
      // (se si interrompe fra i due, l'offset salvato è più vecchio dei dati: si rilegge qualcosa, mai si perde).
      const salvaLettura = (p: LetturaParziale | null, motivo: string, id: IdentitaArchivio | null, byteLetti: number, righeLette: number): void => {
        const trovate = filtro.preleva();
        const app = applicaPassaggioArchivio({ v, figli, trovate, linee: lineeInsieme, daRegistrare: [], conFigli, completo: false, archivio: {} });
        v.lettura = p;
        if (id && (trovate.size > 0 || v.fonti[ID_FONTE.archivio])) {
          const f = fonteArchivio(id, byteLetti, righeLette, false);
          if (!v.fonti[ID_FONTE.archivio] || v.fonti[ID_FONTE.archivio]!.params?.['parziale'] === 'si') v.fonti[ID_FONTE.archivio] = f;
          if (!figli.fonti[ID_FONTE.archivio] || figli.fonti[ID_FONTE.archivio]!.params?.['parziale'] === 'si') figli.fonti[ID_FONTE.archivio] = f;
        }
        console.log(`  [salvataggio: ${motivo}] ${p ? `offset ${p.offset} (${(p.offset / 1e9).toFixed(2)} GB), ` : ''}${app.salvateInsieme} valutazioni dell'insieme e ${app.salvateFigli} dei figli aggiunte`);
        if (conFigli || figli.evals.size > 0) scriviFileValutazioni(USCITA_FIGLI, figli);
        salva();
      };
      const esitoLettura = await leggiArchivio({
        client, url: URL_ARCHIVIO, filtro, partenza, impronta, fermo: () => fermo,
        ...(limiteRighe !== undefined ? { maxRighe: limiteRighe } : {}), ...(limiteByte !== undefined ? { maxByteLetti: limiteByte } : {}),
        salva: (p, motivo) => salvaLettura(p, motivo, p.identita, p.offset, p.stat.righe),
        ogniMs: (intero('ogni-minuti', 1) ?? 5) * 60_000, log: (m) => console.log(m),
      });
      const { completo } = esitoLettura;
      const identita = esitoLettura.identita;
      const byteTotali = identita?.contentLength ?? 0;
      const durata = esitoLettura.tempi.totaleMs / 1000;
      const mbs = esitoLettura.byteLetti / 1e6 / Math.max(durata, 0.001);
      const stat = filtro.stat;
      console.log(`  letti ${(esitoLettura.byteLetti / 1e6).toFixed(0)} MB compressi (${(esitoLettura.byteDecompressi / 1e6).toFixed(0)} MB decompressi) in questa esecuzione, ${esitoLettura.righeLette} righe in ${durata.toFixed(0)} s: ${mbs.toFixed(2)} MB/s (${(esitoLettura.righeLette / Math.max(durata, 0.001)).toFixed(0)} righe/s); fine: ${esitoLettura.fine}; riprese ${esitoLettura.riprese}, ripartenze da capo ${esitoLettura.ripartenzeDaCapo}`);
      const t = esitoLettura.tempi;
      console.log(`  dove va il tempo: rete ${(t.reteMs / 1000).toFixed(0)} s, decompressione e righe ${(t.decompressioneMs / 1000).toFixed(0)} s, filtro delle righe che corrispondono (JSON.parse + chess.js) ${(t.filtroMs / 1000).toFixed(0)} s`);
      console.log(`  trovate ${stat.scelte} posizioni su ${chiavi.size} cercate; ${JSON.stringify(stat)}`);
      riepilogoEsecuzione['archivio'] = { completo, byteLetti: esitoLettura.byteLetti, righe: esitoLettura.righeLette, secondi: Math.round(durata), stat, chiaviCercate: chiavi.size, trovate: stat.scelte, riprese: esitoLettura.riprese, ripartenzeDaCapo: esitoLettura.ripartenzeDaCapo, tempiSecondi: { rete: Math.round(t.reteMs / 1000), decompressione: Math.round(t.decompressioneMs / 1000), filtro: Math.round(t.filtroMs / 1000) } };
      if (!completo) console.log(`  [avviso] lettura incompleta (${esitoLettura.fine}${esitoLettura.errore ? `: ${esitoLettura.errore}` : ''}, offset ${esitoLettura.offset}/${byteTotali} byte): le valutazioni trovate sono salvate insieme all'offset, ma il passaggio NON si registra (cercate, genitori); rilancia lo stesso comando per riprendere`);
      if (esitoLettura.fine === 'errore') letturaFallita = esitoLettura.errore ?? 'errore di lettura';
      if (completo && identita) {
        // Fine del passaggio: le ultime valutazioni, poi la copertura (cercate, genitori) e la voce di fonte definitiva.
        const trovate = filtro.preleva();
        const daRegistrare = [...chiaviInsieme].filter((k) => !coperta(k));
        const app = applicaPassaggioArchivio({
          v, figli, trovate, linee: lineeInsieme, daRegistrare, conFigli, completo: true,
          archivio: { etag: identita.etag, lastModified: identita.lastModified, byteArchivio: byteTotali, righeLette: stat.righe, chiaviCercate: chiavi.size, trovate: stat.scelte, conFigli, ...stat },
        });
        v.lettura = null;
        console.log(`  ultime ${app.salvateInsieme} valutazioni dell'insieme e ${app.salvateFigli} dei figli; passaggio ${app.registrato ? 'REGISTRATO (completo)' : 'NON registrato'}`);
        const fonte = fonteArchivio(identita, byteTotali, stat.righe, true);
        v.fonti[ID_FONTE.archivio] = fonte;
        figli.fonti[ID_FONTE.archivio] = fonte;
        riepilogoEsecuzione['archivio'] = { ...(riepilogoEsecuzione['archivio'] as object), ...app };
        salva();
        if (conFigli || figli.evals.size > 0) {
          const r = scriviFileValutazioni(USCITA_FIGLI, figli);
          console.log(`  [cache dei figli] ${figli.evals.size} valutazioni, ${(r.byte / 1e6).toFixed(1)} MB`);
        }
      }
    }
  }

  if (letturaFallita) {
    console.error(`ERRORE: lettura dell'archivio non finita (${letturaFallita}). Stato salvato nel checkpoint; cloud e Stockfish non si avviano. Rilancia lo stesso comando per riprendere.`);
    process.exit(1);
  }

  // ---- 2. Cloud eval ---------------------------------------------------------------------------------------------------------
  if (usaCloud && !fermo) {
    const mancano = daValutare(lavoro, v);
    console.log(`Cloud eval: mancano ${mancano.length} posizioni; al massimo ${maxCloud} in questa esecuzione`);
    cloud = new FonteCloud(client, CLOUD_EVAL_MULTIPV);
    const e = await stadioCloud({ voci: lavoro, v, cloud, max: maxCloud, salva, fermo: () => fermo, ogniN: 50, log: console.log });
    riepilogoEsecuzione['cloud'] = { ...e, statistiche: cloud.stat };
    console.log(`  cloud: ${JSON.stringify(e)}`);
    if (e.fermatoDaErrore) console.log(`  [avviso] cloud eval fermato: ${e.fermatoDaErrore}`);
  }

  // ---- 3. Stockfish in Node -------------------------------------------------------------------------------------------------------
  const serveMotore = (usaStockfish && !fermo) && (daValutare(lavoro, v).some((x) => ritenta || !v.fallite.has(x.chiave)) || valore('minacce') !== undefined);
  if (serveMotore) {
    const pool = new PoolStockfish({ dimensione: dimensionePool });
    const motore: MotorePool = {
      analizza: async (fen, o) => {
        const r = await pool.analizza(fen, o);
        return { evaluation: r.evaluation, sufficiente: r.sufficiente };
      },
    };
    try {
      const restanti = daValutare(lavoro, v).filter((x) => ritenta || !v.fallite.has(x.chiave));
      const n = maxStockfish === undefined ? restanti.length : Math.min(maxStockfish, restanti.length);
      console.log(`Stockfish: ${restanti.length} posizioni da calcolare (${n} in questa esecuzione), pool di ${dimensionePool} processi; stima ${(n * 3.1 / 3600 * (PIPELINE_ENGINE.pool / dimensionePool)).toFixed(1)} h`);
      const comuni = { v, salva, fermo: () => fermo, ogniN: 100, ogniMs: 300_000, log: console.log };
      const e = await stadioStockfish({ ...comuni, voci: lavoro, motore, concorrenza: dimensionePool, nodiNormali: PIPELINE_ENGINE.nodes, nodiConfutazione: PIPELINE_ENGINE.refutationNodes, raddoppi: PIPELINE_ENGINE.maxDoublings, ritenta, ...(maxStockfish !== undefined ? { max: maxStockfish } : {}) });
      riepilogoEsecuzione['stockfish'] = e;
      console.log(`  Stockfish: ${JSON.stringify(e)} (${secondi()})`);
      const fileMinacce = valore('minacce');
      if (fileMinacce && !fermo) {
        const grezzo = readFileSync(fileMinacce);
        const chiavi = JSON.parse((fileMinacce.endsWith('.gz') ? gunzipSync(grezzo) : grezzo).toString('utf8')) as string[];
        if (!Array.isArray(chiavi) || chiavi.some((k) => typeof k !== 'string')) throw new Error('--minacce: serve un elenco JSON di chiavi');
        const m = await stadioMinacce({ ...comuni, chiavi, motore, concorrenza: dimensionePool, nodi: PIPELINE_ENGINE.refutationNodes, raddoppi: PIPELINE_ENGINE.maxDoublings, ritenta });
        riepilogoEsecuzione['minacce'] = m;
        console.log(`  minacce: ${JSON.stringify(m)}`);
        if (m.fermatoDaErrore) console.log(`  [avviso] minacce fermate: ${m.fermatoDaErrore}`);
        salva();
      }
    } finally {
      await pool.chiudi();
    }
  }

  // ---- Salvataggio finale e riepilogo -----------------------------------------------------------------------------------------------
  salva();
  const dati = riepilogoValutazioni(tutte, v, pendenti);
  const fontiUsate = Object.keys(v.fonti).sort();
  const percorso = scriviRiepilogo({
    passo: 'valutazioni', fonti: fontiUsate,
    dati: {
      ...dati,
      regole: 'archivio (CC0, in streaming, mai salvato; chiavi dell\'insieme e dei loro figli) -> cloud eval (al massimo 500 posizioni per esecuzione) -> Stockfish in Node; profondita >= ' + String(MIN_EVAL_DEPTH) + '; almeno ' + String(MIN_PVS_MY_POSITION) + ' linee dove muovo io (o tutte le mosse legali); una linea per C4 e per le posizioni dell\'avversario',
      stato: prova ? 'PROVA (non riflette l\'esecuzione completa)' : 'checkpoint in data/checkpoint/valutazioni.json.gz',
    },
  }, USCITA_RIEPILOGO);
  console.log(`Riepilogo: ${percorso}`);
  console.log(`  ${JSON.stringify({ posizioni: dati['posizioni'], conValutazione: dati['conValutazione'], perFonte: Object.fromEntries(Object.entries(dati['perFonte'] as Record<string, { posizioni: number }>).map(([k, x]) => [k, x.posizioni])), senzaAnalisi: dati['senzaAnalisi'], motivi: dati['motiviSenzaAnalisi'] })}`);
  if (!prova) for (const id of fontiUsate) registraFonte(v.fonti[id]!);
  if (Object.keys(riepilogoEsecuzione).length > 0) console.log(`Questa esecuzione: ${JSON.stringify(riepilogoEsecuzione)}`);
  if (fermo) console.log('Interrotto su richiesta: rilancia lo stesso comando per riprendere.');
}
main().catch((e: unknown) => { console.error(`ERRORE: ${e instanceof Error ? e.message : String(e)}`); process.exit(1); });
