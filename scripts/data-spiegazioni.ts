// data:spiegazioni (V1-023, SPEC 4.2): posizioni del lotto (public/data/pos/<hh>.json.gz) con le spiegazioni automatiche.
// Legge i file già pubblicati (aperture, alberi, piani), le frequenze (checkpoint, supplemento, cache) e le valutazioni del
// checkpoint. Non fa richieste. Stessi dati, stessi byte. Riepilogo: reports/data/spiegazioni.json.
// I testi del coach (data/manual/spiegazioni/) che passano i controlli sostituiscono quelli automatici.
// Uso: npx tsx scripts/data-spiegazioni.ts [--calcola=N] [--accetta-calo]   (N: calcola con Stockfish le valutazioni mancanti delle mosse giocate almeno N volte)
//      (dopo data:repertori --pubblica e data:piani --pubblica)
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { applicaUci, positionKey, uciToSan } from '../src/core/chess';
import { FASCIA_UTENTE, loadLexicon } from '../src/core/explain';
import type { ExplainData } from '../src/core/explain';
import { FORMAT_VERSION, bucketOf, registryFrom, validatePositionBucket } from '../src/core/model';
import type { Level, LevelStats, PositionRecord } from '../src/core/model';
import { MIN_GAMES_MOVE, MIN_GAMES_POSITION } from '../src/core/params';
import { INITIAL_FEN, usableEval } from '../src/core/repertoire';
import { fonteTeamText, leggiFontiNote } from './lib/bundle';
import { controllaCalo } from './lib/calo';
import { leggiAlberiPerFascia, leggiAperture, leggiPiani, leggiPosizioni, leggiPrincipi } from './lib/dati-pubblicati';
import { fattiFuoriPosto, leggiSpiegazioniCoach, pubblicaCoach } from './lib/spiegazioni-coach';
import { registraFonte, scriviRiepilogo } from './lib/fonti';
import { nomiPerPosizione } from './lib/grafo';
import { calcolaMancanti } from './lib/motore-mancanti';
import { QUOTA_MOSSA_MOSTRATA, figliMostrati, ridotta, statisticheC1 } from './lib/posizioni';
import { ClientHttp } from './lib/http';
import { creaFornitoreLivello } from './lib/repertori';
import type { FornitoreLivello } from './lib/repertori';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { aperturePerPosizione, chiaviDellAlbero, mosseDellAlbero, record, spiegaMossa } from './lib/spiegazioni';
import { RADICE } from './lib/token';
import { aggiungiFonte, leggiFileValutazioni, scriviFileValutazioni, valutazioniVuote } from './lib/valutazioni';

const PUBBLICI = join(RADICE, 'public', 'data');
const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const argv = process.argv.slice(2);
for (const a of argv) if (!/^--calcola=\d+$/.test(a) && a !== '--accetta-calo') throw new Error(`Opzione sconosciuta: ${a}`);
const calcolaArg = argv.find((a) => a.startsWith('--calcola='));
const calcolaDa = calcolaArg === undefined ? undefined : Number(calcolaArg.slice('--calcola='.length));
const accettaCalo = argv.includes('--accetta-calo');

async function main(): Promise<void> {
  const aperture = leggiAperture(PUBBLICI);
  const nomi = aperturePerPosizione(aperture);
  const storia = new Map<string, string[]>();
  for (const o of aperture) if (!storia.has(o.key)) storia.set(o.key, o.uci); // come il validatore: la prima del file
  const valutazioni = leggiFileValutazioni(join(RADICE, 'data', 'checkpoint', 'valutazioni.json.gz'));
  const repertori = leggiAlberiPerFascia(PUBBLICI);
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
  for (const { level, trees } of repertori) {
    for (const albero of trees) {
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
  for (const { level, trees } of repertori) {
    for (const t of trees) for (const m of mosseDellAlbero(t)) await metti(positionKey(applicaUci(`${m.pos} 0 1`, m.uci)), level);
  }

  // Esplora (V1-025): le linee con nome e un passo fuori, con le statistiche di ogni livello. Le posizioni degli alberi
  // tengono le loro statistiche complete (V5 ci ricostruisce gli alberi): qui si aggiungono solo i livelli che mancano.
  const c1 = await statisticheC1(aperture, client);
  const aggiungiStats = (k: string): void => {
    for (const [l, m] of c1.perLivello) {
      const s = m.get(k);
      if (s && stats.get(k)?.[l] === undefined) stats.set(k, { ...(stats.get(k) ?? {}), [l]: s });
    }
  };
  for (const k of [...c1.c1, ...c1.c3]) chiavi.add(k);
  for (const k of chiavi) aggiungiStats(k);

  const perChiave = (k: string): PositionRecord => {
    const s = stats.get(k) ?? {};
    return record(k, Object.fromEntries(Object.entries(s).sort(([a], [b]) => ordina(a, b))), valutazioni.evals, nomi);
  };
  const records = new Map<string, PositionRecord>([...chiavi].sort(ordina).map((k) => [k, perChiave(k)] as const)
    .filter(([k, r]) => r.stats !== undefined || r.eval !== undefined || k === positionKey(INITIAL_FEN)));

  // La valutazione della posizione che segue ogni mossa mostrata (almeno il 5%): checkpoint, poi le analisi già in
  // data/checkpoint/valutazioni-mosse.json.gz, quelle delle confutazioni, la cache dei figli dell'archivio.
  const fileMosse = join(RADICE, 'data', 'checkpoint', 'valutazioni-mosse.json.gz');
  const mosse = existsSync(fileMosse) ? leggiFileValutazioni(fileMosse) : valutazioniVuote();
  const altre = [join(RADICE, 'data', 'checkpoint', 'valutazioni-conf.json.gz'), join(RADICE, '.cache', 'valutazioni', 'archivio-figli.json.gz')]
    .filter((p) => existsSync(p)).map((p) => leggiFileValutazioni(p));
  const senzaFiglio = new Set<string>();
  let copiate = 0;
  const figli = new Set([...records.values()].flatMap(figliMostrati));
  for (const k of [...figli].sort(ordina)) {
    if (records.get(k)?.eval) continue;
    let e = valutazioni.evals.get(k) ?? mosse.evals.get(k);
    if (!usableEval(e)) {
      const da = altre.find((v) => usableEval(v.evals.get(k)));
      e = da?.evals.get(k);
      if (da && e) {
        mosse.evals.set(k, e);
        aggiungiFonte(mosse.fonti, da.fonti[e.src]!);
        copiate++;
      }
    }
    if (!usableEval(e)) { senzaFiglio.add(k); continue; }
    if (valutazioni.evals.get(k) !== e) aggiungiFonte(valutazioni.fonti, mosse.fonti[e.src]!);
    aggiungiStats(k);
    const gia = records.get(k);
    if (gia) gia.eval = ridotta(e);
    else records.set(k, { ...perChiave(k), eval: ridotta(e) });
  }
  // Le mosse che la schermata mostrerebbe con «n/d»: percentuale mostrata, almeno il 5%, nessuna valutazione né nella
  // posizione che segue né tra le linee di quella di partenza.
  const senzaValore = (): Map<string, number> => {
    const out = new Map<string, number>();
    for (const r of records.values()) {
      for (const s of Object.values(r.stats ?? {})) {
        for (const m of s.moves) {
          if (s.games < MIN_GAMES_POSITION || m.games < MIN_GAMES_MOVE || m.games < s.games * QUOTA_MOSSA_MOSTRATA) continue;
          if (r.eval?.pvs.some((x) => x.moves[0] === m.uci)) continue;
          const q = positionKey(applicaUci(`${r.key} 0 1`, m.uci));
          if (!records.get(q)?.eval) out.set(q, Math.max(out.get(q) ?? 0, m.games));
        }
      }
    }
    return out;
  };
  if (calcolaDa !== undefined) {
    const voci = [...senzaValore()].filter(([, n]) => n >= calcolaDa).sort(([a, x], [b, y]) => y - x || ordina(a, b))
      .map(([chiave]) => ({ chiave, gruppi: ['C4'], linee: 1, pesoC4: null }));
    console.log(`Valutazioni di mosse da calcolare (almeno ${calcolaDa} partite): ${voci.length}`);
    if (voci.length > 0) {
      mosse.fonti['stockfish-pipeline'] ??= valutazioni.fonti['stockfish-pipeline']!;
      await calcolaMancanti(mosse, fileMosse, voci);
      for (const { chiave } of voci) {
        const e = mosse.evals.get(chiave);
        if (!usableEval(e)) continue;
        aggiungiFonte(valutazioni.fonti, mosse.fonti[e.src]!);
        aggiungiStats(chiave);
        records.set(chiave, { ...(records.get(chiave) ?? perChiave(chiave)), eval: ridotta(e) });
      }
    }
  }
  if (copiate > 0 || calcolaDa !== undefined) scriviFileValutazioni(fileMosse, mosse);
  const scoperte = senzaValore();

  // Fonti dei dati pubblicati: dai file del repository (checkpoint), non dall'orologio.
  for (const f of c1.fonti) registraFonte(f);
  for (const f of fornitori.values()) registraFonte(f.fonte.source(f.level));
  const usate = new Set([...records.values()].flatMap((r) => (r.eval ? [r.eval.src] : [])));
  for (const id of [...usate].sort(ordina)) registraFonte(valutazioni.fonti[id]!);

  // Spiegazioni: una per (posizione, mossa).
  const testi = fonteTeamText();
  const registro = [...leggiFontiNote().sources.filter((s) => s.id !== testi.id), testi];
  const lessico = loadLexicon(JSON.parse(readFileSync(join(RADICE, 'data', 'manual', 'lessico-giudizi.json'), 'utf8')), { sources: registryFrom(registro) });
  const alberiPerId = new Map(repertori.flatMap((r) => r.trees).map((t) => [t.id, t] as const));
  const apertureId = new Map(aperture.map((o) => [o.id, o] as const));
  const nomiIt = new Map(aperture.flatMap((a) => (a.nameIt ? [[a.name, a.nameIt] as const] : [])));
  const principi = new Map(leggiPrincipi(join(RADICE, 'data', 'manual', 'principi.json')).map((p) => [p.id, p] as const));
  const data: ExplainData = { principle: (id) => principi.get(id), nameIt: (n) => nomiIt.get(n), position: (k) => records.get(k), tree: (id) => alberiPerId.get(id), opening: (id) => apertureId.get(id), history: (k) => storia.get(k) };
  const daSpiegare = new Map<string, { pos: string; uci: string; level: Level }>();
  // SPEC_UNICA 3: la fascia dei numeri è quella del giro, cioè la più bassa il cui albero ha la mossa (`giro`, `da`).
  for (const { level, trees } of [...repertori].sort((a, b) => a.level - b.level || Number(a.extra) - Number(b.extra))) {
    for (const t of trees) for (const m of mosseDellAlbero(t)) if (!daSpiegare.has(`${m.pos}|${m.uci}`)) daSpiegare.set(`${m.pos}|${m.uci}`, { ...m, level });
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

  const coach = pubblicaCoach(leggiSpiegazioniCoach(join(RADICE, 'data', 'manual', 'spiegazioni')), records, data, lessico, { sources: registryFrom(registro) },
    (pos, uci) => daSpiegare.get(`${pos}|${uci}`)?.level);
  for (const c of coach.cadute) console.log(`Testo del coach caduto, resta l'automatico: ${c.file}#${c.n} (${c.mossa}): ${c.motivo}`);

  // L'elenco per chi riscrive: ogni testo del coach caduto perché la frequenza di una fascia non vale nella somma, o perché
  // nomina il livello. Si rifà a ogni esecuzione dai dati (reports/data/coach-da-riscrivere.json).
  const voci = leggiSpiegazioniCoach(join(RADICE, 'data', 'manual', 'spiegazioni'));
  const daRiscrivere = coach.cadute.flatMap((c) => {
    const x = voci.find((v) => v.file === c.file && v.n === c.n)!.x;
    const fatti = fattiFuoriPosto(x, data);
    const nominaLivello = FASCIA_UTENTE.test(`${x.base} ${x.deep}`);
    if (fatti.length === 0 && !nominaLivello) return [];
    return [{ file: `data/manual/spiegazioni/${c.file}`, n: c.n, pos: x.pos, mossa: c.mossa, san: uciToSan(`${x.pos} 0 1`, c.mossa), nominaLivello, fatti: fatti.map((f) => ({ ...f, san: uciToSan(`${f.pos} 0 1`, f.uci) })), base: x.base, deep: x.deep }];
  });
  scriviRiepilogo({
    passo: 'coach-da-riscrivere',
    fonti: [...new Set([...fornitori.values()].map((f) => f.fonte.source(f.level).id))],
    dati: { testi: daRiscrivere.length, fattiDiFrequenza: daRiscrivere.reduce((n, v) => n + v.fatti.length, 0), elenco: daRiscrivere },
  });

  const conSpiegazioni = (m: Iterable<PositionRecord>): number => [...m].reduce((n, r) => n + Object.keys(r.explanations ?? {}).length, 0);
  controllaCalo('spiegazioni', conSpiegazioni(leggiPosizioni(PUBBLICI).values()), conSpiegazioni(records.values()), accettaCalo);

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
      esplora: {
        livelliConStatistiche: [...c1.perLivello.keys()], posizioniLineeConNome: c1.c1.length, unPassoFuori: c1.c3.length,
        posizioniDopoLeMosseMostrate: figli.size, senzaValutazione: senzaFiglio.size,
        // Mosse di almeno il 5% che la schermata mostrerebbe con «n/d», dalle più giocate.
        mosseSenzaValore: scoperte.size,
        primeSenzaValore: [...scoperte].sort(([a, x], [b, y]) => y - x || ordina(a, b)).slice(0, 50).map(([pos, partite]) => ({ pos, partite })),
        nomiItalianiScoperti: aperture.filter((a) => a.nameIt).flatMap((a) => {
          const r = records.get(a.key);
          const senza = [...c1.perLivello.keys()].filter((l) => !r?.stats?.[l]);
          return !r?.eval || senza.length > 0 ? [{ nome: a.nameIt!, senzaValutazione: !r?.eval, livelliSenzaStatistiche: senza }] : [];
        }),
      },
      secchi: nuovi.size, byte, secchioMassimo: maxByte,
      mosseDaSpiegare: totale, spiegazioni: disponibili, analisiNonDisponibile: assenti.length,
      quotaDisponibili: totale > 0 ? Math.round((disponibili / totale) * 10000) / 10000 : null,
      coach,
      perTipo: Object.fromEntries(Object.entries(conta).sort(([a], [b]) => ordina(a, b))),
      conFattoMateriale: conMateriale,
      frasiRifiutateDallaVerifica: frasiRifiutate,
      motiviNonDisponibile: motivi, nonDisponibili: assenti,
      pianiConSpiegazione: piani.length,
      nonFatte: ['minacce (nessuna analisi «threat»)'],
    },
  });
  console.log(`Posizioni ${records.size} in ${nuovi.size} secchi (${byte} byte); spiegazioni ${disponibili} su ${totale} mosse (${assenti.length} analisi non disponibile); testi del coach ${coach.pubblicate}, caduti ${coach.cadute.length}`);
}
main().catch((e: unknown) => { console.error(`ERRORE: ${e instanceof Error ? e.message : String(e)}`); process.exit(1); });
