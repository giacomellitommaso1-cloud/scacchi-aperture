// data:spiegazioni (V1-023, SPEC 4.2): posizioni del lotto (public/data/pos/<hh>.json.gz) con le spiegazioni automatiche.
// Legge i file già pubblicati (aperture, alberi, piani), le frequenze (checkpoint, supplemento, cache) e le valutazioni del
// checkpoint. Non fa richieste. Stessi dati, stessi byte. Riepilogo: reports/data/spiegazioni.json.
// Uso: npx tsx scripts/data-spiegazioni.ts   (dopo data:repertori --pubblica e data:piani --pubblica)
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { applicaUci, positionKey } from '../src/core/chess';
import { loadLexicon } from '../src/core/explain';
import type { ExplainData } from '../src/core/explain';
import { FORMAT_VERSION, bucketOf, registryFrom, validatePositionBucket } from '../src/core/model';
import type { Level, LevelStats, PositionRecord } from '../src/core/model';
import { INITIAL_FEN } from '../src/core/repertoire';
import { fonteTeamText, leggiFontiNote } from './lib/bundle';
import { leggiAperture, leggiPiani, leggiRepertori } from './lib/dati-pubblicati';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import { nomiPerPosizione } from './lib/grafo';
import { ClientHttp } from './lib/http';
import { creaFornitoreLivello } from './lib/repertori';
import type { FornitoreLivello } from './lib/repertori';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { aperturePerPosizione, chiaviDellAlbero, mosseDellAlbero, record, spiegaMossa } from './lib/spiegazioni';
import { RADICE } from './lib/token';
import { leggiFileValutazioni } from './lib/valutazioni';

const PUBBLICI = join(RADICE, 'public', 'data');
const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

async function main(): Promise<void> {
  const aperture = leggiAperture(PUBBLICI);
  const nomi = aperturePerPosizione(aperture);
  const storia = new Map<string, string[]>();
  for (const o of aperture) if (!storia.has(o.key)) storia.set(o.key, o.uci); // come il validatore: la prima del file
  const valutazioni = leggiFileValutazioni(join(RADICE, 'data', 'checkpoint', 'valutazioni.json.gz'));
  const repertori = leggiRepertori(PUBBLICI);
  if (repertori.length === 0) throw new Error('Nessun albero in public/data/rep: lancia prima data:repertori --pubblica');
  const piani = leggiPiani(PUBBLICI);

  const client = new ClientHttp({ soloCache: true });
  const nomiStringhe = nomiPerPosizione(aperture);
  const fornitori = new Map<Level, FornitoreLivello>(repertori.map((r) => [r.level, creaFornitoreLivello(r.level, client, valutazioni.evals, nomiStringhe)]));
  const stats = new Map<string, Partial<Record<Level, LevelStats>>>();
  const chiavi = new Set<string>();
  const metti = async (key: string, level: Level): Promise<void> => {
    chiavi.add(key);
    const s = await fornitori.get(level)!.stats(key, `${key} 0 1`);
    if (s) stats.set(key, { ...(stats.get(key) ?? {}), [level]: s });
  };
  for (const { level, file } of repertori) {
    for (const albero of file.trees) {
      const c = await chiaviDellAlbero(albero, aperture, fornitori.get(level)!.dati);
      for (const k of c.stats) await metti(k, level);
      for (const k of c.valutazioni) chiavi.add(k);
    }
  }
  // Schede «obiettivo e piani»: la posizione della chiave e tutte quelle della linea più giocata.
  for (const p of piani) {
    let fen = `${p.key} 0 1`;
    for (const u of ['', ...p.mainLine]) {
      if (u !== '') fen = applicaUci(fen, u);
      for (const l of fornitori.keys()) await metti(positionKey(fen), l);
    }
  }
  chiavi.add(positionKey(INITIAL_FEN));
  // La posizione dopo ogni mossa spiegata: le frequenze servono per «la risposta più giocata» (solo checkpoint e cache).
  for (const { level, file } of repertori) {
    for (const t of file.trees) for (const m of mosseDellAlbero(t)) await metti(positionKey(applicaUci(`${m.pos} 0 1`, m.uci)), level);
  }

  const records = new Map<string, PositionRecord>([...chiavi].sort(ordina).map((k) => {
    const s = stats.get(k) ?? {};
    return [k, record(k, Object.fromEntries(Object.entries(s).sort(([a], [b]) => ordina(a, b))), valutazioni.evals, nomi)] as const;
  }));

  // Fonti dei dati pubblicati: dai file del repository (checkpoint), non dall'orologio.
  for (const f of fornitori.values()) registraFonte(f.fonte.source(f.level));
  const usate = new Set([...records.values()].flatMap((r) => (r.eval ? [r.eval.src] : [])));
  for (const id of [...usate].sort(ordina)) registraFonte(valutazioni.fonti[id]!);

  // Spiegazioni: una per (posizione, mossa). Con più livelli nel lotto la frequenza viene dal livello 2 se c'è, poi dal più basso.
  const testi = fonteTeamText();
  const registro = [...leggiFontiNote().sources.filter((s) => s.id !== testi.id), testi];
  const lessico = loadLexicon(JSON.parse(readFileSync(join(RADICE, 'data', 'manual', 'lessico-giudizi.json'), 'utf8')), { sources: registryFrom(registro) });
  const alberiPerId = new Map(repertori.flatMap((r) => r.file.trees).map((t) => [t.id, t] as const));
  const apertureId = new Map(aperture.map((o) => [o.id, o] as const));
  const nomiIt = new Map(aperture.flatMap((a) => (a.nameIt ? [[a.name, a.nameIt] as const] : [])));
  const data: ExplainData = { nameIt: (n) => nomiIt.get(n), position: (k) => records.get(k), tree: (id) => alberiPerId.get(id), opening: (id) => apertureId.get(id), history: (k) => storia.get(k) };
  const daSpiegare = new Map<string, { pos: string; uci: string; level: Level }>();
  for (const { level, file } of [...repertori].sort((a, b) => Number(b.level === 2) - Number(a.level === 2) || a.level - b.level)) {
    for (const t of file.trees) for (const m of mosseDellAlbero(t)) if (!daSpiegare.has(`${m.pos}|${m.uci}`)) daSpiegare.set(`${m.pos}|${m.uci}`, { ...m, level });
  }
  const conta: Record<string, number> = {};
  const motivi: Record<string, number> = {};
  const assenti: { pos: string; uci: string; motivo: string }[] = [];
  let conMateriale = 0;
  let frasiRifiutate = 0;
  for (const id of [...daSpiegare.keys()].sort(ordina)) {
    const m = daSpiegare.get(id)!;
    const r = spiegaMossa(m.pos, m.uci, { data, nomi, level: m.level }, lessico);
    if (!r.ok) {
      const tipo = r.motivo.split(':')[0]!.split(' (')[0]!;
      motivi[tipo] = (motivi[tipo] ?? 0) + 1;
      assenti.push({ pos: m.pos, uci: m.uci, motivo: r.motivo });
      continue;
    }
    frasiRifiutate += r.frasiRifiutate;
    conta[r.spiegazione.type] = (conta[r.spiegazione.type] ?? 0) + 1;
    if (r.spiegazione.facts.some((f) => f.type === 'materiale')) conMateriale++;
    const rec = records.get(m.pos)!;
    rec.explanations = { ...(rec.explanations ?? {}), [m.uci]: r.spiegazione };
  }

  // Secchi: scrittura dei nuovi e rimozione di quelli che non servono più.
  const secchi = new Map<string, PositionRecord[]>();
  for (const r of records.values()) secchi.set(bucketOf(r.key), [...(secchi.get(bucketOf(r.key)) ?? []), r]);
  const cartella = join(PUBBLICI, 'pos');
  const sctx = { sources: registryFrom(registro) };
  const nuovi = new Set<string>();
  let byte = 0, maxByte = 0;
  for (const bucket of [...secchi.keys()].sort(ordina)) {
    const file = { formatVersion: FORMAT_VERSION, bucket, records: secchi.get(bucket)!.sort((a, b) => ordina(a.key, b.key)) };
    const errori = validatePositionBucket(file, sctx);
    if (errori.length > 0) throw new Error(`Secchio ${bucket} non valido: ${errori.slice(0, 3).map((e) => `${e.path}: ${e.reason}`).join('; ')}`);
    const testo = jsonStabile(file);
    const buf = gzipSync(Buffer.from(testo), { level: 9 });
    scriviSicuro(join(cartella, `${bucket}.json.gz`), buf, { controllo: testo });
    nuovi.add(`${bucket}.json.gz`);
    byte += buf.length;
    maxByte = Math.max(maxByte, buf.length);
  }
  if (existsSync(cartella)) for (const n of readdirSync(cartella)) if (!nuovi.has(n)) rmSync(join(cartella, n));

  const totale = daSpiegare.size;
  const disponibili = totale - assenti.length;
  scriviRiepilogo({
    passo: 'spiegazioni',
    fonti: [...new Set([...usate, ...[...fornitori.values()].map((f) => f.fonte.source(f.level).id), 'chess-openings'])],
    dati: {
      posizioni: records.size,
      conStatistiche: [...records.values()].filter((r) => r.stats).length,
      conValutazione: [...records.values()].filter((r) => r.eval).length,
      secchi: nuovi.size, byte, secchioMassimo: maxByte,
      mosseDaSpiegare: totale, spiegazioni: disponibili, analisiNonDisponibile: assenti.length,
      quotaDisponibili: totale > 0 ? Math.round((disponibili / totale) * 10000) / 10000 : null,
      perTipo: Object.fromEntries(Object.entries(conta).sort(([a], [b]) => ordina(a, b))),
      conFattoMateriale: conMateriale,
      frasiRifiutateDallaVerifica: frasiRifiutate,
      motiviNonDisponibile: motivi, nonDisponibili: assenti,
      pianiConSpiegazione: piani.length,
      nonFatte: ['minacce (nessuna analisi «threat»)', 'confutazioni in conf/ (fuori dal lotto ridotto)'],
    },
  });
  console.log(`Posizioni ${records.size} in ${nuovi.size} secchi (${byte} byte); spiegazioni ${disponibili} su ${totale} mosse (${assenti.length} analisi non disponibile)`);
}
main().catch((e: unknown) => { console.error(`ERRORE: ${e instanceof Error ? e.message : String(e)}`); process.exit(1); });
