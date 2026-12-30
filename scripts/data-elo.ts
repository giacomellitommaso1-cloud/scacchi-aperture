// data:elo (SPEC_HUB 4.2, H10): campione di partite vere per «Indovina l'Elo» dall'archivio mensile di database.lichess.org (CC0).
//  - Si leggono fette dell'archivio con richieste parziali (`Range`), una alla volta, al massimo ELO.scaricoMaxBytes in tutto.
//  - Ogni fetta resta in .cache/elo/ (fuori da git): rilanciando non si riscarica; con --solo-cache non si usa la rete.
//  - Scrive public/data/giochi/elo.json.gz (nessun nome, link o identificativo), reports/data/elo.json e la fonte `lichess-games`.
//  - Con --uscita <cartella> il file e la sua fonte (fonte.json) vanno lì: public/data e il registro delle fonti non si toccano.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { BUDGET_HUB, ELO } from '../src/core/params';
import { FORMAT_VERSION } from '../src/core/model';
import type { SourceRef } from '../src/core/model';
import { dataDellaVersione } from './lib/bundle';
import { filtra, FILTRI, MOTIVI, NUMERO_FASCE, nomeFascia, partiteIntere, riassunto, scegli } from './lib/elo';
import type { Candidata, FileElo, Motivo } from './lib/elo';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import { ClientHttp } from './lib/http';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';
import { frameInteri } from './lib/zstd';

const ID_FONTE = 'lichess-games';
const URL_ARCHIVIO = `https://database.lichess.org/standard/lichess_db_standard_rated_${ELO.mese}.pgn.zst`;
const CACHE = join(RADICE, '.cache', 'elo', ELO.mese);
const STATO = join(CACHE, 'stato.json');
const soloCache = process.argv.includes('--solo-cache');
const iUscita = process.argv.indexOf('--uscita');
const altrove = iUscita >= 0 ? process.argv[iUscita + 1] : undefined;
if (iUscita >= 0 && (altrove === undefined || altrove.startsWith('--'))) throw new Error('--uscita vuole una cartella');
const client = new ClientHttp({ soloCache, log: (m) => console.log(m), inattivitaMs: 60_000 });

interface Stato {
  dimensione: number;
  etag: string;
  scaricataIl: string;
  /** Byte ricevuti dalla rete in tutte le esecuzioni, compresi i tentativi interrotti. */
  byteScaricati: number;
}
const salvaStato = (s: Stato): void => writeFileSync(STATO, `${JSON.stringify(s, null, 1)}\n`);

/** Scarica `bytes=da-a` contando i byte ricevuti; rifiuta una risposta che non sia la parte chiesta. */
async function parte(da: number, a: number, conta: (n: number) => void, etag?: string): Promise<{ dati: Buffer; intestazioni: Headers }> {
  return client.flusso(
    URL_ARCHIVIO,
    async (corpo, intestazioni, stato) => {
      if (stato !== 206) throw new Error(`Il server ha risposto ${stato} invece di 206: l'archivio è cambiato o non accetta richieste parziali`);
      const pezzi: Uint8Array[] = [];
      for await (const c of corpo) {
        pezzi.push(c);
        conta(c.length);
      }
      const dati = Buffer.concat(pezzi);
      if (dati.length !== a - da + 1) throw new Error(`Fetta incompleta: ${dati.length} byte invece di ${a - da + 1}. Rilanciare.`);
      return { dati, intestazioni };
    },
    { range: da, rangeFine: a, ...(etag ? { ifRange: etag } : {}) },
  );
}

async function apriStato(): Promise<Stato> {
  mkdirSync(CACHE, { recursive: true });
  if (existsSync(STATO)) return JSON.parse(readFileSync(STATO, 'utf8')) as Stato;
  let ricevuti = 0;
  const { intestazioni } = await parte(0, 0, (n) => { ricevuti += n; });
  const dimensione = Number(intestazioni.get('content-range')?.split('/')[1]);
  const etag = intestazioni.get('etag') ?? '';
  if (!(dimensione > 0) || etag === '') throw new Error('Il server non ha dato dimensione o ETag dell\'archivio');
  const s: Stato = { dimensione, etag, scaricataIl: new Date().toISOString(), byteScaricati: ricevuti };
  salvaStato(s);
  return s;
}

/** Inizio della fetta `i`: le prime `ELO.fette` sono al centro di parti uguali, le riserve a metà strada tra quelle. */
function inizio(i: number, dimensione: number): number {
  const posto = i < ELO.fette ? i + 0.5 : i - ELO.fette + 1;
  return Math.floor((dimensione * posto) / ELO.fette - ELO.fettaBytes / 2);
}

async function fetta(i: number, s: Stato): Promise<{ dati: Buffer; da: number }> {
  const da = inizio(i, s.dimensione);
  const file = join(CACHE, `fetta-${da}.bin`);
  if (existsSync(file) && statSync(file).size === ELO.fettaBytes) return { dati: readFileSync(file), da };
  if (s.byteScaricati + ELO.fettaBytes > ELO.scaricoMaxBytes) throw new Error(`Limite di ${ELO.scaricoMaxBytes} byte scaricati raggiunto`);
  console.log(`fetta ${i + 1}: scarico ${ELO.fettaBytes / 1e6} MB da ${da}`);
  try {
    const { dati } = await parte(da, da + ELO.fettaBytes - 1, (n) => { s.byteScaricati += n; }, s.etag);
    writeFileSync(`${file}.part`, dati);
    renameSync(`${file}.part`, file);
    return { dati, da };
  } finally {
    salvaStato(s);
  }
}

const stato = await apriStato();
const candidate: Candidata[] = [];
const scarti: Record<Motivo, number> = Object.fromEntries(MOTIVI.map((m) => [m, 0])) as Record<Motivo, number>;
const fette: { byte: string; blocchi: number; partite: number; sha256: string }[] = [];
let lette = 0;
let scelta = scegli([]);
const piene = (): boolean => {
  scelta = scegli(candidate);
  return scelta.partite.length === NUMERO_FASCE * ELO.perFascia;
};
for (let i = 0; i < ELO.fetteMax && (i < ELO.fette || !piene()); i++) {
  const { dati, da } = await fetta(i, stato);
  const blocchi = frameInteri(dati);
  if (blocchi.length === 0) throw new Error(`Nessun blocco intero nella fetta che comincia a ${da}`);
  const partite = partiteIntere(Buffer.concat(blocchi.map((b) => b.testo)).toString('utf8'));
  for (const testo of partite) {
    const esito = filtra(testo);
    if (typeof esito === 'string') scarti[esito]++;
    else candidate.push(esito);
  }
  lette += partite.length;
  fette.push({ byte: `${da}-${da + ELO.fettaBytes - 1}`, blocchi: blocchi.length, partite: partite.length, sha256: createHash('sha256').update(dati).digest('hex') });
  console.log(`fetta ${i + 1}: ${blocchi.length} blocchi, ${partite.length} partite, utilizzabili in tutto ${candidate.length}`);
}
if (!piene()) throw new Error('Una fascia non si è riempita con le fette previste: i filtri non si allentano');
scarti.illegale = scelta.illegali;

const file: FileElo = {
  formatVersion: FORMAT_VERSION,
  src: ID_FONTE,
  cadenza: ELO.cadenza,
  mese: ELO.mese,
  partite: scelta.partite.map(({ id, w, b, r, uci }) => ({ id, w, b, r, uci })),
};
const testo = jsonStabile(file);
const gz = gzipSync(Buffer.from(testo), { level: 9 });
if (gz.length > BUDGET_HUB.eloBytes) throw new Error(`elo.json.gz supera il limite (${gz.length} byte su ${BUDGET_HUB.eloBytes})`);

const fonte: SourceRef = {
  id: ID_FONTE,
  kind: 'lichess-games-archive',
  url: URL_ARCHIVIO,
  retrievedAt: dataDellaVersione(ID_FONTE, `etag ${stato.etag}`, stato.scaricataIl),
  version: `etag ${stato.etag}`,
  license: 'CC0-1.0',
  params: {
    mese: ELO.mese,
    cadenza: ELO.cadenza,
    seme: ELO.seme,
    intervalliByte: fette.map((f) => f.byte),
    filtri: [...FILTRI],
    partiteLette: lette,
    partiteUtilizzabili: candidate.length,
    partiteTenute: file.partite.length,
  },
};
if (altrove === undefined) registraFonte(fonte);
else scriviSicuro(join(resolve(altrove), 'fonte.json'), jsonStabile(fonte), { rigido: true });

const scelte = scelta.partite.map((p) => p.da);
/** Correlazione tra rating medio e numero di mosse nel campione: quanto la sola lunghezza fa indovinare. */
const correlazione = (() => {
  const x = scelte.map((c) => (c.w + c.b) / 2);
  const y = scelte.map((c) => c.san.length);
  const media = (v: number[]): number => v.reduce((a, b) => a + b, 0) / v.length;
  const [mx, my] = [media(x), media(y)];
  let xy = 0, xx = 0, yy = 0;
  x.forEach((v, i) => { xy += (v - mx) * (y[i]! - my); xx += (v - mx) ** 2; yy += (y[i]! - my) ** 2; });
  return Math.round((xy / Math.sqrt(xx * yy)) * 1000) / 1000;
})();

scriviRiepilogo({
  passo: 'elo',
  fonti: [ID_FONTE],
  dati: {
    // Fette usate da questa costruzione (i byte davvero scaricati, compresi i tentativi, stanno in .cache/elo/).
    byteLettiDallArchivio: fette.length * ELO.fettaBytes,
    dimensioneArchivio: stato.dimensione,
    fette,
    partiteLette: lette,
    utilizzabili: candidate.length,
    scarti,
    filtri: [...FILTRI],
    tenute: file.partite.length,
    byteFile: gz.length,
    correlazioneRatingMosse: correlazione,
    fasce: Array.from({ length: NUMERO_FASCE }, (_, i) => ({
      fascia: nomeFascia(i),
      campione: riassunto(scelte.filter((c) => c.fascia === i)),
      tutteLeUtilizzabili: riassunto(candidate.filter((c) => c.fascia === i)),
      giorniNelCampione: new Set(scelte.filter((c) => c.fascia === i).map((c) => c.giorno)).size,
    })),
  },
});

// Prima un file provvisorio fuori da public/data, poi la rinomina: chi legge la cartella non vede mai un file a metà.
const provvisorio = join(CACHE, 'elo.json.gz');
scriviSicuro(provvisorio, gz, { controllo: testo });
const uscita = altrove === undefined ? join(RADICE, 'public', 'data', 'giochi') : resolve(altrove);
mkdirSync(uscita, { recursive: true });
// Copia e rinomina dentro la cartella di arrivo, che può stare su un altro disco rispetto alla cache.
scriviSicuro(join(uscita, 'elo.json.gz'), readFileSync(provvisorio), { controllo: testo });
rmSync(provvisorio);
console.log(`elo: ${file.partite.length} partite, ${gz.length} byte; scaricati in tutto ${(stato.byteScaricati / 1e6).toFixed(1)} MB`);
