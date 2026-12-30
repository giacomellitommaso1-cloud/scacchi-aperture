// data:confutazioni (V1-076, SPEC 3.10.1 e 4.2): le confutazioni precalcolate in public/data/conf/<hh>.json.gz.
// Legge gli alberi e le posizioni pubblicati, le analisi del checkpoint, quelle proprie (data/checkpoint/valutazioni-conf.json.gz)
// e, se c'è, la cache dei figli dell'archivio (copiando nel file proprio ciò che usa, così si rifà anche senza cache).
// Con --calcola le analisi che mancano si calcolano con Stockfish (un processo, nodi fissi: stessi risultati). Nessuna richiesta.
// Uso: npx tsx scripts/data-confutazioni.ts [--calcola] [--max=N] [--accetta-calo]     (dopo data:spiegazioni, prima di data:bundle)
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { loadLexicon, spiegaConfutazione } from '../src/core/explain';
import { FORMAT_VERSION, bucketOf, registryFrom, validateRefutationBucket } from '../src/core/model';
import type { Evaluation, Level, PositionRecord, RefutationSet, SourceRef } from '../src/core/model';
import { MIN_EVAL_DEPTH } from '../src/core/params';
import { usableEval } from '../src/core/repertoire';
import { leggiFontiNote } from './lib/bundle';
import { controllaCalo } from './lib/calo';
import { altreFasce, analisiDopo, dopo, entroTolleranza, mieScelte, mosseDiverse, perConf, perditaDaSalvare, perditaDi, sopraSoglia } from './lib/confutazioni';
import type { MiaScelta } from './lib/confutazioni';
import { leggiAlberiPerFascia } from './lib/dati-pubblicati';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { calcolaMancanti } from './lib/motore-mancanti';
import { RADICE } from './lib/token';
import { aggiungiFonte, leggiFileValutazioni, scriviFileValutazioni, valutazioniVuote } from './lib/valutazioni';
import type { VoceInsieme } from './lib/valutazioni';

const PUBBLICI = join(RADICE, 'public', 'data');
const PRINCIPALE = join(RADICE, 'data', 'checkpoint', 'valutazioni.json.gz');
const PROPRIE = join(RADICE, 'data', 'checkpoint', 'valutazioni-conf.json.gz');
const FIGLI = join(RADICE, '.cache', 'valutazioni', 'archivio-figli.json.gz');
const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const quota = (a: number, b: number): number | null => (b > 0 ? Math.round((a / b) * 10000) / 10000 : null);

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  for (const a of argv) if (a !== '--calcola' && a !== '--accetta-calo' && !/^--max=\d+$/.test(a)) throw new Error(`Opzione sconosciuta: ${a}`);
  const calcola = argv.includes('--calcola');
  const max = argv.find((a) => a.startsWith('--max='))?.slice(6);

  const alberi = leggiAlberiPerFascia(PUBBLICI).flatMap((r) => r.trees);
  if (alberi.length === 0) throw new Error('Nessun albero in public/data/rep: lancia prima data:repertori --pubblica');
  const record = new Map<string, PositionRecord>();
  const cartellaPos = join(PUBBLICI, 'pos');
  for (const n of readdirSync(cartellaPos).sort(ordina)) {
    const f = JSON.parse(gunzipSync(readFileSync(join(cartellaPos, n))).toString('utf8')) as { records: PositionRecord[] };
    for (const r of f.records) record.set(r.key, r);
  }
  const scelte = mieScelte(alberi);
  const extra = altreFasce(scelte, record);

  const principale = leggiFileValutazioni(PRINCIPALE);
  const proprie = existsSync(PROPRIE) ? leggiFileValutazioni(PROPRIE) : valutazioniVuote();
  const figli = existsSync(FIGLI) ? leggiFileValutazioni(FIGLI) : valutazioniVuote();

  // ---- 1. Le posizioni che servono: dopo ogni mossa sopra soglia in una mia posizione. ----
  const servono = new Map<string, number>(); // chiave Q -> peso (quota della mossa)
  for (const s of [...scelte, ...extra]) {
    for (const w of mosseDiverse(record.get(s.p), s)) {
      if (!sopraSoglia(w)) continue;
      const q = dopo(s.p, w.uci);
      servono.set(q, Math.max(servono.get(q) ?? 0, w.partite / w.totale));
    }
  }
  const nota = (q: string): Evaluation | undefined => {
    for (const v of [principale, proprie]) if (usableEval(v.evals.get(q), MIN_EVAL_DEPTH)) return v.evals.get(q);
    return undefined;
  };
  let copiate = 0;
  for (const q of [...servono.keys()].sort(ordina)) {
    const e = figli.evals.get(q);
    if (nota(q) || !usableEval(e, MIN_EVAL_DEPTH)) continue;
    proprie.evals.set(q, e);
    aggiungiFonte(proprie.fonti, figli.fonti[e.src]!);
    copiate++;
  }
  const mancanti: VoceInsieme[] = [...servono].filter(([q]) => !nota(q))
    .sort(([a, x], [b, y]) => y - x || ordina(a, b))
    .map(([chiave, peso]) => ({ chiave, gruppi: ['C4'], linee: 1, pesoC4: peso }));
  console.log(`Alberi ${alberi.length}, mie scelte ${scelte.length}, posizioni dopo l'errore ${servono.size}; dall'archivio (cache) ${copiate}; senza analisi ${mancanti.length}`);
  if (copiate > 0) scriviFileValutazioni(PROPRIE, proprie);

  if (calcola && mancanti.length > 0) {
    // La stessa fonte del motore della pipeline, se c'è già: stessi parametri.
    proprie.fonti['stockfish-pipeline'] ??= principale.fonti['stockfish-pipeline']!;
    await calcolaMancanti(proprie, PROPRIE, mancanti, max === undefined ? undefined : Number(max));
  }

  // ---- 2. I file conf/ e la misura. ----
  const fontiNote = new Map<string, SourceRef>(leggiFontiNote().sources.map((s) => [s.id, s]));
  const registro = registryFrom([...Object.values(proprie.fonti), ...Object.values(principale.fonti), ...fontiNote.values()]);
  const lessico = loadLexicon(JSON.parse(readFileSync(join(RADICE, 'data', 'manual', 'lessico-giudizi.json'), 'utf8')), { sources: registro });
  const insiemi = new Map<string, Map<string, Evaluation>>();
  const usate = new Set<string>();

  interface Conto {
    miePosizioni: Set<string>; salvate: number; piccole: number; senzaSpiegazione: number; senzaAnalisi: number; partiteAltre: number; partiteCoperte: number;
    prime5: { totale: number; conSpiegazione: number; conMateriale: number; dalVivo: number; errori: number };
  }
  const perLivello = new Map<Level, Conto>();
  const conto = (l: Level): Conto => perLivello.get(l) ?? perLivello.set(l, {
    miePosizioni: new Set(), salvate: 0, piccole: 0, senzaSpiegazione: 0, senzaAnalisi: 0, partiteAltre: 0, partiteCoperte: 0,
    prime5: { totale: 0, conSpiegazione: 0, conMateriale: 0, dalVivo: 0, errori: 0 },
  }).get(l)!;
  const contate = new Set<string>();
  const nonRiuscite: { pos: string; uci: string; motivo: string }[] = [];

  // Stessa regola di `validate` (V14): entra solo ciò la cui spiegazione si genera.
  const salva = (s: MiaScelta, uci: string, e: Evaluation): boolean => {
    const rec = record.get(s.p);
    if (!spiegaConfutazione({ p: s.p, uci, level: s.level, giusta: s.mia, valutazioneQ: perConf(e), ...(rec ? { recordP: rec } : {}) }, lessico).ok) return false;
    usate.add(e.src);
    const m = insiemi.get(s.p) ?? insiemi.set(s.p, new Map()).get(s.p)!;
    m.set(uci, perConf(e));
    return true;
  };

  for (const s of scelte) {
    const rec = record.get(s.p);
    const c = conto(s.level);
    c.miePosizioni.add(s.p);
    const diverse = mosseDiverse(rec, s);
    for (const w of diverse) {
      const q = dopo(s.p, w.uci);
      const e = analisiDopo(s.p, w.uci, rec?.eval, nota(q));
      const id = `${s.level}|${s.p}|${w.uci}`;
      if (!sopraSoglia(w) || contate.has(id)) continue;
      contate.add(id);
      c.partiteAltre += w.partite;
      if (e === null) { c.senzaSpiegazione++; continue; }
      if (!e) { c.senzaAnalisi++; continue; }
      if (!perditaDaSalvare(perditaDi(s.p, w.uci, rec?.eval, e))) { c.piccole++; continue; }
      if (!salva(s, w.uci, e)) { c.senzaSpiegazione++; continue; }
      c.salvate++;
      c.partiteCoperte += w.partite;
    }
  }

  // Le altre fasce già pubblicate: si aggiunge solo ciò che manca. Non entrano nei conti per fascia degli alberi.
  const primaDelleAltre = [...insiemi.values()].reduce((n, m) => n + m.size, 0);
  for (const s of extra) {
    const rec = record.get(s.p);
    for (const w of mosseDiverse(rec, s)) {
      if (!sopraSoglia(w) || insiemi.get(s.p)?.has(w.uci)) continue;
      const e = analisiDopo(s.p, w.uci, rec?.eval, nota(dopo(s.p, w.uci)));
      if (e && perditaDaSalvare(perditaDi(s.p, w.uci, rec?.eval, e))) salva(s, w.uci, e);
    }
  }
  const daAltreFasce = [...insiemi.values()].reduce((n, m) => n + m.size, 0) - primaDelleAltre;

  for (const s of scelte) {
    const rec = record.get(s.p);
    const c = conto(s.level);
    const diverse = mosseDiverse(rec, s);
    // Le 5 mosse sbagliate più giocate (fuori dalla tolleranza): c'è una spiegazione senza il motore del telefono?
    for (const w of diverse.filter((x) => !entroTolleranza(rec, s.colore, x.uci)).slice(0, 5)) {
      const q = dopo(s.p, w.uci);
      const e = insiemi.get(s.p)?.get(w.uci) ?? (usableEval(record.get(q)?.eval, MIN_EVAL_DEPTH) ? record.get(q)!.eval : undefined);
      c.prime5.totale++;
      if (!e) { c.prime5.dalVivo++; continue; }
      const r = spiegaConfutazione({ p: s.p, uci: w.uci, level: s.level, giusta: s.mia, valutazioneQ: e, ...(rec ? { recordP: rec } : {}) }, lessico);
      if (!r.ok) { c.prime5.errori++; nonRiuscite.push({ pos: s.p, uci: w.uci, motivo: r.motivo }); continue; }
      c.prime5.conSpiegazione++;
      if (r.spiegazione.facts.some((f) => f.type === 'materiale')) c.prime5.conMateriale++;
    }
  }

  // ---- 3. Secchi. ----
  const secchi = new Map<string, RefutationSet[]>();
  for (const [p, m] of [...insiemi].sort(([a], [b]) => ordina(a, b))) {
    const b = bucketOf(p);
    secchi.set(b, [...(secchi.get(b) ?? []), { key: p, byMove: Object.fromEntries([...m].sort(([a], [z]) => ordina(a, z))) }]);
  }
  const cartella = join(PUBBLICI, 'conf');
  const nuovi = new Set<string>();
  const vecchie = existsSync(cartella) ? readdirSync(cartella).reduce((n, f) => n + (JSON.parse(gunzipSync(readFileSync(join(cartella, f))).toString('utf8')) as { sets: RefutationSet[] })
    .sets.reduce((t, x) => t + Object.keys(x.byMove).length, 0), 0) : 0;
  controllaCalo('confutazioni', vecchie, [...insiemi.values()].reduce((n, m) => n + m.size, 0), argv.includes('--accetta-calo'));
  let byte = 0, maxByte = 0;
  for (const bucket of [...secchi.keys()].sort(ordina)) {
    const file = { formatVersion: FORMAT_VERSION, bucket, sets: secchi.get(bucket)! };
    const errori = validateRefutationBucket(file, { sources: registro });
    if (errori.length > 0) throw new Error(`Secchio conf ${bucket} non valido: ${errori.slice(0, 3).map((e) => `${e.path}: ${e.reason}`).join('; ')}`);
    const testo = jsonStabile(file);
    const buf = gzipSync(Buffer.from(testo), { level: 9 });
    scriviSicuro(join(cartella, `${bucket}.json.gz`), buf, { controllo: testo });
    nuovi.add(`${bucket}.json.gz`);
    byte += buf.length;
    maxByte = Math.max(maxByte, buf.length);
  }
  if (existsSync(cartella)) for (const n of readdirSync(cartella)) if (!nuovi.has(n)) rmSync(join(cartella, n));
  // Fonti dei dati pubblicati: la voce già nota (stessa di pos/), altrimenti quella del file proprio.
  for (const id of [...usate].sort(ordina)) registraFonte(fontiNote.get(id) ?? principale.fonti[id] ?? proprie.fonti[id]!);

  const fonti: Record<string, number> = {};
  for (const m of insiemi.values()) for (const e of m.values()) fonti[e.src] = (fonti[e.src] ?? 0) + 1;
  const livelli = [...perLivello].sort(([a], [b]) => a - b).map(([level, c]) => [level, {
    miePosizioni: c.miePosizioni.size, confutazioni: c.salvate, perditaPiccolaNonSalvata: c.piccole, senzaSpiegazioneNonSalvata: c.senzaSpiegazione, senzaAnalisi: c.senzaAnalisi,
    partiteConAltreMosseSopraSoglia: c.partiteAltre, partiteCoperte: c.partiteCoperte, quotaPartiteCoperte: quota(c.partiteCoperte, c.partiteAltre),
    cinqueMossePiuGiocate: { ...c.prime5, quotaConSpiegazionePronta: quota(c.prime5.conSpiegazione, c.prime5.totale) },
  }]);
  scriviRiepilogo({
    passo: 'confutazioni', fonti: [...usate, 'chess-openings'].sort(ordina),
    dati: {
      regole: 'in ogni mia posizione degli alberi pubblicati, ogni mossa diversa dalla mia giocata in almeno 1% e 10 partite che perde piu di 10 centesimi; una linea del motore, profondita >= 18; anche nelle altre fasce pubblicate della stessa posizione',
      posizioni: insiemi.size, confutazioni: [...insiemi.values()].reduce((n, m) => n + m.size, 0), perFonte: fonti,
      daAltreFasce, secchi: nuovi.size, byte, secchioMassimo: maxByte, perLivello: Object.fromEntries(livelli), spiegazioniNonRiuscite: nonRiuscite,
    },
  });
  console.log(`conf/: ${insiemi.size} posizioni in ${nuovi.size} secchi (${byte} byte, massimo ${maxByte}); ${JSON.stringify(Object.fromEntries(livelli))}`);
}
main().catch((e: unknown) => { console.error(`ERRORE: ${e instanceof Error ? e.message : String(e)}`); process.exit(1); });
