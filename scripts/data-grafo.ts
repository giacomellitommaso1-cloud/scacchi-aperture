// data:grafo (V1-017, SPEC 4.4): insieme delle posizioni da analizzare, gruppi C1-C4, con tetto e riduzione documentata.
// Non fa richieste: legge solo le risposte già salvate dell'explorer (cache e checkpoint) e le valutazioni già note.
// Dove un dato manca l'albero si ferma e il dato finisce nei "pendenti" (da scaricare / valutare, poi si rilancia: a ondate).
// Uso: npx tsx scripts/data-grafo.ts [--livelli=2,3] [--uscita=CARTELLA] [--valutazioni=CARTELLA] [--tetto=N]
// Uscita predefinita: .cache/grafo/ (non nel repertorio). Riepilogo: reports/data/grafo.json.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import type { LevelStats, Opening } from '../src/core/model';
import { FINESTRA, GRAPH_CAP_POSITIONS, KEYS_PER_GROUP, MIN_EVAL_DEPTH, MIN_PVS_MY_POSITION, WRONG_MOVE_MIN_FREQ } from '../src/core/params';
import { buildTree, sideToMove } from '../src/core/repertoire';
import type { TreeDataProvider } from '../src/core/repertoire';
import { applicaMadre, leggiGrezze } from './lib/conteggio';
import type { Grezze, PerLivello } from './lib/conteggio';
import { scriviRiepilogo } from './lib/fonti';
import { FonteExplorer, costruisciGrafoC1, espandi, fileCheckpoint, idFonteLivello, leggiFileFrequenze, sha256 } from './lib/frequenze';
import {
  GRUPPI, LIVELLI_TUTTI, aggiungiAllInsieme, applicaTetto, calcolaC3, chiaviCandidate, costruisciFileGrafo, leggiValutazioniNote, nomiPerPosizione, quotaC4, scegliChiavi, sommaQuote,
} from './lib/grafo';
import type { Insieme, MiaPosizione, QuotaC4, VoceC4 } from './lib/grafo';
import { ClientHttp } from './lib/http';
import { scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';

const FEN_INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const arrotonda = (x: number, d = 6): number => Math.round(x * 10 ** d) / 10 ** d;
const ordina = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  for (const a of argv) if (!/^--(livelli|uscita|valutazioni|tetto)=/.test(a)) throw new Error(`Opzione sconosciuta: ${a}`);
  const val = (n: string): string | undefined => argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
  const richiesti = (val('livelli') ?? '1,2,3,4,5').split(',').map(Number);
  if (richiesti.some((x) => ![1, 2, 3, 4, 5].includes(x)) || new Set(richiesti).size !== richiesti.length) throw new Error('--livelli: servono livelli da 1 a 5 senza ripetizioni');
  const uscita = val('uscita') ?? join(RADICE, '.cache', 'grafo');
  const cartellaEval = val('valutazioni') ?? join(RADICE, '.cache', 'valutazioni');
  const tetto = val('tetto') === undefined ? GRAPH_CAP_POSITIONS : Number(val('tetto'));
  if (!Number.isInteger(tetto) || tetto < 1) throw new Error('--tetto: serve un intero positivo');

  const aperture = (JSON.parse(gunzipSync(readFileSync(join(RADICE, 'public', 'data', 'openings.json.gz'))).toString('utf8')) as { openings: Opening[] }).openings;
  const grafoC1 = costruisciGrafoC1(aperture.map((o) => o.uci), FEN_INIZIALE);
  const nomi = nomiPerPosizione(aperture);
  const candidate = chiaviCandidate(aperture);
  const lineaDi = new Map(candidate.map((c) => [c.nome, c.linea]));
  // Valutazioni di data:valutazioni: checkpoint nel repository (se si usa la cartella predefinita) e cache (anche i figli trovati nell'archivio).
  const evals = leggiValutazioniNote(cartellaEval, val('valutazioni') === undefined ? join(RADICE, 'data', 'checkpoint', 'valutazioni.json.gz') : undefined);
  const client = new ClientHttp({ soloCache: true });

  // ---- Livelli con dati: C1 (per C3) e fonte delle frequenze --------------------------------------
  const grezze: PerLivello<Grezze> = {};
  for (const l of LIVELLI_TUTTI.filter((x) => richiesti.includes(x))) {
    const g = await leggiGrezze(grafoC1, l, client);
    if (g.dati.get(grafoC1.radice)?.games) grezze[l] = g; // livello senza la radice scaricata: saltato
  }
  const livelli = LIVELLI_TUTTI.filter((l) => grezze[l] !== undefined);
  const saltati = LIVELLI_TUTTI.filter((l) => richiesti.includes(l) && !livelli.includes(l));
  if (livelli.length === 0) throw new Error('Nessun livello con le frequenze della posizione iniziale');
  const mappe: PerLivello<ReadonlyMap<string, LevelStats>> = {};
  for (const l of livelli) mappe[l] = grezze[l]!.dati;
  const madre = applicaMadre(grafoC1, mappe);

  const ins: Insieme = new Map();
  for (const n of grafoC1.nodi.values()) aggiungiAllInsieme(ins, n.key, n.fen, 'C1', MIN_PVS_MY_POSITION);

  const c3 = calcolaC3(grafoC1, madre.tenute);
  for (const v of c3.values()) aggiungiAllInsieme(ins, v.key, v.fen, 'C3', MIN_PVS_MY_POSITION, v.peso);

  // ---- C2 e C4: alberi delle chiavi candidate, livello per livello ---------------------------------
  const perLivello: Record<string, unknown> = {};
  const pendFrequenze: Record<string, string[]> = {};
  const pendEval = new Map<string, number>();
  const c2PerLivello: Record<number, Set<string>> = {};
  const c4PerLivello: Record<number, VoceC4[]> = {};
  const miePerLivello: Record<number, MiaPosizione[]> = {};
  const idFonti = new Set<string>(['chess-openings']);
  for (const l of livelli) {
    idFonti.add(idFonteLivello(l));
    const pCheck = fileCheckpoint(l);
    const checkpoint = new Map<string, LevelStats>();
    let dataCheckpoint: string | undefined;
    if (existsSync(pCheck)) {
      const f = leggiFileFrequenze(pCheck, l);
      for (const [k, v] of Object.entries(f.entries)) checkpoint.set(k, espandi(v, f.src));
      dataCheckpoint = f.fonte.retrievedAt;
    }
    const fonte = new FonteExplorer({ client, checkpoint: { [l]: checkpoint }, ...(dataCheckpoint ? { dataCheckpoint: { [l]: dataCheckpoint } } : {}) });
    const mancanti = new Set<string>();
    const daCheckpoint = new Set<string>(); // frequenze prese da un checkpoint (può avere mosse tolte): l'assenza di una mossa non vuol dire zero
    const stats: TreeDataProvider['stats'] = async (key, fen) => {
      const prima = fonte.contatori.assenti, primaCheck = fonte.contatori.checkpoint;
      const s = await fonte.stats(key, fen, l);
      if (fonte.contatori.assenti > prima) mancanti.add(key);
      if (fonte.contatori.checkpoint > primaCheck) daCheckpoint.add(key);
      return s;
    };
    const filtrata = (k: string): boolean => daCheckpoint.has(k);
    const dati: TreeDataProvider = { stats, valutazione: (k) => evals.get(k), nomi: (k) => nomi.get(k) ?? [], filtrata };

    const scelte = await scegliChiavi(candidate, l, FEN_INIZIALE, stats, filtrata);
    let alberi = 0, nodiTot = 0, appoggioTot = 0, senzaMossa = 0, nonIdonee = 0;
    const foglie: Record<string, number> = {};
    const c2 = new Set<string>();
    const pendFreqAlberi = new Set<string>(); // frequenze richieste dagli alberi (incluse quelle «non note» da checkpoint filtrato)
    const c4L: VoceC4[] = [];
    const mieL: MiaPosizione[] = [];
    for (const sc of scelte) {
      for (const ch of sc.chiavi) {
        const linea = lineaDi.get(ch.nome);
        if (!linea) throw new Error(`Chiave senza linea: ${ch.nome}`);
        const e = await buildTree({ color: sc.gruppo.color, level: l, key: ch.nome, keyLine: linea, ...(sc.gruppo.primaMossa ? { firstMove: sc.gruppo.primaMossa } : {}) }, dati);
        alberi++;
        // Un albero non idoneo non si pubblica: le sue posizioni non entrano in C2, C4, nelle mie posizioni né nei pendenti (DECISIONS V1-066).
        if (e.stato === 'non-idonea') { nonIdonee++; continue; }
        nodiTot += e.nodes.length;
        senzaMossa += e.mieSenzaMossa;
        for (const [i, n] of e.nodes.entries()) {
          if (n.leaf) foglie[n.leaf] = (foglie[n.leaf] ?? 0) + 1;
          c2.add(n.key);
          aggiungiAllInsieme(ins, n.key, e.fens[i]!, 'C2', sideToMove(n.key) === sc.gruppo.color ? MIN_PVS_MY_POSITION : 1);
        }
        for (const [k, f] of e.appoggio) { c2.add(k); appoggioTot++; aggiungiAllInsieme(ins, k, f, 'C2', 1); }
        mieL.push(...e.mie);
        for (const k of e.pendenti.frequenze) pendFreqAlberi.add(k);
        for (const [k, linee] of e.pendenti.valutazioni) pendEval.set(k, Math.max(pendEval.get(k) ?? 0, linee));
        for (const v of e.c4) { c4L.push(v); aggiungiAllInsieme(ins, v.key, v.fen, 'C4', 1, v.reach * v.freq); }
      }
    }
    c2PerLivello[l] = c2;
    c4PerLivello[l] = c4L;
    miePerLivello[l] = mieL;
    pendFrequenze[l] = [...new Set([...mancanti, ...pendFreqAlberi])].sort(ordina);
    perLivello[l] = {
      chiaviScelte: scelte.map((s) => ({ colore: s.gruppo.color, primaMossa: s.gruppo.primaMossa ?? null, chiavi: s.chiavi.map((c) => ({ nome: c.nome, popolarita: arrotonda(c.popolarita) })), candidateConDati: s.candidateConDati, senzaDati: s.senzaDati, maiGiocate: s.maiGiocate })),
      alberi, alberiNonIdonei: nonIdonee, nodiAlberi: nodiTot, posizioniDiAppoggioViste: appoggioTot, c2Distinte: c2.size,
      foglie: Object.fromEntries(Object.entries(foglie).sort(([a], [b]) => ordina(a, b))),
      mieSenzaMossaPerMancanzaDiValutazione: senzaMossa, c4Voci: c4L.length, frequenzeMancanti: pendFrequenze[l]!.length,
    };
    console.log(`Livello ${l}: ${alberi} alberi, ${nodiTot} nodi, C4 ${c4L.length}, frequenze mancanti ${mancanti.size}`);
  }

  // ---- Tetto e conteggi ------------------------------------------------------------------------------
  const prima = ins.size;
  const quotaPrima: Record<string, QuotaC4> = {};
  const presentiPrima = new Set(ins.keys());
  for (const l of livelli) quotaPrima[l] = quotaC4(c4PerLivello[l]!, miePerLivello[l]!, presentiPrima);
  const riduzioni = applicaTetto(ins, tetto);
  const presenti = new Set(ins.keys());
  const conteggi: Record<string, number> = { totale: ins.size };
  for (const g of GRUPPI) conteggi[g] = [...ins.values()].filter((v) => v.gruppi.has(g)).length;
  conteggi['soloC4'] = [...ins.values()].filter((v) => v.gruppi.size === 1 && v.gruppi.has('C4')).length;
  const perGruppoELivello: Record<string, Record<string, number>> = {};
  for (const l of livelli) {
    perGruppoELivello[l] = {
      C2: [...c2PerLivello[l]!].filter((k) => presenti.has(k)).length,
      C4: new Set(c4PerLivello[l]!.map((v) => v.key).filter((k) => presenti.has(k))).size,
    };
  }
  const quota: Record<string, QuotaC4> = {};
  for (const l of livelli) quota[l] = quotaC4(c4PerLivello[l]!, miePerLivello[l]!, presenti);
  const quotaTutti = sommaQuote(livelli.map((l) => quota[l]!));
  const quotaTuttiPrima = sommaQuote(livelli.map((l) => quotaPrima[l]!));

  // ---- File di uscita (stessi dati, stessi byte) ---------------------------------------------------------
  const parametri = { tetto, soglieC3: 'share 0,1 e 50 partite', wrongMoveMinFreq: WRONG_MOVE_MIN_FREQ, chiaviPerGruppo: KEYS_PER_GROUP, minDepth: MIN_EVAL_DEPTH, finestra: FINESTRA, livelli };
  const { posizioni: bPos, pendenti: bPend, pendValutazioni } = costruisciFileGrafo(ins, parametri, pendFrequenze, pendEval);
  scriviSicuro(join(uscita, 'posizioni.json.gz'), bPos.buf, { controllo: bPos.testo });
  scriviSicuro(join(uscita, 'pendenti.json.gz'), bPend.buf, { controllo: bPend.testo });

  scriviRiepilogo({
    passo: 'grafo', fonti: [...idFonti],
    dati: {
      stato: 'PROVA parziale: livelli con frequenze scaricate, valutazioni ancora assenti (V1-018): gli alberi si fermano dove manca una valutazione',
      livelliElaborati: livelli, livelliSaltati: saltati, tetto, valutazioniNote: evals.size,
      regole: 'C1 = posizioni delle linee di chess-openings; C2 = nodi degli alberi delle chiavi candidate (famiglie e varianti di primo livello, 12 per colore/livello/prima mossa per popolarita) con codice di core/repertoire, piu le posizioni P+m valutate per decidere; C3 = figli di C1 con mossa >= 10% e >= 50 partite (SPEC 4.4); C4 = posizioni dopo OGNI mossa della fascia diversa dalla mia con >= 1% e >= 10 partite nelle mie posizioni degli alberi (SPEC 3.10, nessun massimo per posizione). Tetto: prima si tolgono le posizioni solo C3 (peso piu basso), poi quelle solo C3/C4 per peso C4',
      conteggi, perGruppoELivello, riduzioni: { prima, dopo: ins.size, passi: riduzioni }, perLivello,
      quotaC4: { perLivello: quota, tutti: quotaTutti, primaDelTetto: { perLivello: quotaPrima, tutti: quotaTuttiPrima }, nota: 'denominatore su tutte le mie posizioni; le P con partite non note (checkpoint filtrato o nessuna frequenza) restano fuori e sono in posizioniSenzaDato' },
      pendenti: {
        frequenzeDaScaricare: Object.fromEntries(Object.entries(pendFrequenze).map(([l, k]) => [l, k.length])),
        valutazioniPerGliAlberi: pendValutazioni.length,
        file: 'pendenti.json.gz in .cache/grafo (elenco chiavi)',
      },
      uscita: { cartella: '.cache/grafo (prova, non in public/data)', posizioni: { byte: bPos.buf.length, sha256: sha256(bPos.buf) }, pendenti: { byte: bPend.buf.length, sha256: sha256(bPend.buf) } },
    },
  });
  console.log(`Insieme: ${JSON.stringify(conteggi)}; riduzioni: ${JSON.stringify(riduzioni)}`);
}
main().catch((e: unknown) => { console.error(`ERRORE: ${e instanceof Error ? e.message : String(e)}`); process.exit(1); });
