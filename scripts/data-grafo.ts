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
import { sideToMove, usableEval } from '../src/core/repertoire';
import { costruisciAlberiExtra } from './lib/fasce-extra';
import { applicaMadre, leggiGrezze } from './lib/conteggio';
import type { Grezze, PerLivello } from './lib/conteggio';
import { scriviRiepilogo } from './lib/fonti';
import { costruisciGrafoC1, idFonteLivello, sha256 } from './lib/frequenze';
import {
  GRUPPI, LIVELLI_TUTTI, aggiungiAllInsieme, applicaTetto, calcolaC3, chiaviCandidate, costruisciFileGrafo, leggiValutazioniNote, nomiPerPosizione, quotaC4, sommaQuote,
} from './lib/grafo';
import type { Insieme, MiaPosizione, QuotaC4, VoceC4 } from './lib/grafo';
import { ClientHttp } from './lib/http';
import { FILE_MASTERS_PIANI, leggiFileMasters, posizioniDeiPiani } from './lib/piani';
import { costruisciAlberiLivello, creaFornitoreLivello, pendentiAlberi, percorsoRelativo } from './lib/repertori';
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
    // Stesso lettore di `data:repertori` (scripts/lib/repertori.ts): cache dell'explorer e checkpoint, senza rete.
    const { dati, stats, filtrata, mancanti } = creaFornitoreLivello(l, client, evals, nomi);

    // Stesse scelte e stessi alberi di `data:repertori` (costruisciAlberiLivello: stesso id, stesso buildTree) e stesso conteggio dei pendenti.
    const al = await costruisciAlberiLivello({ level: l, candidate, fenIniziale: FEN_INIZIALE, fornitore: { dati, stats, filtrata } });
    const scelte = al.scelte;
    // Fasce completate (SPEC_UNICA 1.3): stessi dati e stessi controlli degli altri alberi.
    al.alberi.push(...await costruisciAlberiExtra({ level: l, candidate, fenIniziale: FEN_INIZIALE, fornitore: { dati, stats }, gia: al.alberi }));
    let alberi = 0, nodiTot = 0, appoggioTot = 0, senzaMossa = 0, nonIdonee = 0, nonCalcolabili = 0;
    const foglie: Record<string, number> = {};
    const c2 = new Set<string>();
    const c4L: VoceC4[] = [];
    const mieL: MiaPosizione[] = [];
    for (const { gruppo, esito: e } of al.alberi) {
      alberi++;
      // Un albero non idoneo (o con una metrica che non si calcola nemmeno con tutti i dati) non si pubblica: le sue posizioni non
      // entrano in C2, C4, nelle mie posizioni né nei pendenti (DECISIONS V1-066, V1-022).
      if (e.stato === 'non-idonea') { nonIdonee++; continue; }
      if (e.stato === 'non-calcolabile') { nonCalcolabili++; continue; }
      nodiTot += e.nodes.length;
      senzaMossa += e.mieSenzaMossa;
      for (const [i, n] of e.nodes.entries()) {
        if (n.leaf) foglie[n.leaf] = (foglie[n.leaf] ?? 0) + 1;
        c2.add(n.key);
        aggiungiAllInsieme(ins, n.key, e.fens[i]!, 'C2', sideToMove(n.key) === gruppo.color ? MIN_PVS_MY_POSITION : 1);
      }
      for (const [k, f] of e.appoggio) { c2.add(k); appoggioTot++; aggiungiAllInsieme(ins, k, f, 'C2', 1); }
      mieL.push(...e.mie);
      for (const v of e.c4) { c4L.push(v); aggiungiAllInsieme(ins, v.key, v.fen, 'C4', 1, v.reach * v.freq); }
    }
    // Solo i pendenti degli alberi che si pubblicano (stessa funzione di data:repertori): non quelli di `scegliChiavi` né degli alberi non idonei (V1-022).
    const pend = pendentiAlberi(al.alberi);
    for (const [k, linee] of pend.valutazioni) pendEval.set(k, Math.max(pendEval.get(k) ?? 0, linee));
    c2PerLivello[l] = c2;
    c4PerLivello[l] = c4L;
    miePerLivello[l] = mieL;
    pendFrequenze[l] = [...pend.frequenze].sort(ordina);
    perLivello[l] = {
      chiaviScelte: scelte.map((s) => ({ colore: s.gruppo.color, primaMossa: s.gruppo.primaMossa ?? null, chiavi: s.chiavi.map((c) => ({ nome: c.nome, popolarita: arrotonda(c.popolarita) })), candidateConDati: s.candidateConDati, senzaDati: s.senzaDati, maiGiocate: s.maiGiocate })),
      alberi, alberiNonIdonei: nonIdonee, alberiNonCalcolabili: nonCalcolabili, nodiAlberi: nodiTot, posizioniDiAppoggioViste: appoggioTot, c2Distinte: c2.size,
      foglie: Object.fromEntries(Object.entries(foglie).sort(([a], [b]) => ordina(a, b))),
      mieSenzaMossaPerMancanzaDiValutazione: senzaMossa, c4Voci: c4L.length, frequenzeMancanti: pendFrequenze[l]!.length,
    };
    console.log(`Livello ${l}: ${alberi} alberi, ${nodiTot} nodi, C4 ${c4L.length}, frequenze da scaricare per gli alberi ${pendFrequenze[l]!.length} (assenti in cache e checkpoint, in tutto: ${mancanti.size})`);
  }

  // ---- Posizioni delle schede «obiettivo e piani»: chiave e fine della linea più giocata dei Maestri (V1-023) --------------
  // Le schede chiedono le valutazioni di queste due posizioni; senza conteggi salvati (data:piani mai lanciato) non si aggiunge niente.
  let pianiPosizioni = 0;
  if (existsSync(FILE_MASTERS_PIANI)) {
    for (const p of await posizioniDeiPiani(leggiFileMasters(FILE_MASTERS_PIANI))) {
      pianiPosizioni++;
      aggiungiAllInsieme(ins, p.key, p.fen, 'C2', 1);
      if (!usableEval(evals.get(p.key))) pendEval.set(p.key, Math.max(pendEval.get(p.key) ?? 0, 1));
    }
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
      stato: `livelli ${livelli.join(', ')}: ${pendEval.size} valutazioni da ottenere per alberi e schede (dove manca una valutazione l'albero si ferma)`,
      livelliElaborati: livelli, livelliSaltati: saltati, tetto, valutazioniNote: evals.size, posizioniDeiPiani: pianiPosizioni,
      regole: 'C1 = posizioni delle linee di chess-openings; C2 = nodi degli alberi delle chiavi candidate (famiglie e varianti di primo livello, una per identita delle mie mosse, poi 12 per colore/livello/prima mossa per popolarita) con codice di core/repertoire, piu le posizioni P+m valutate per decidere; C3 = figli di C1 con mossa >= 10% e >= 50 partite (SPEC 4.4); C4 = posizioni dopo OGNI mossa della fascia diversa dalla mia con >= 1% e >= 10 partite nelle mie posizioni degli alberi (SPEC 3.10, nessun massimo per posizione). Tetto: prima si tolgono le posizioni solo C3 (peso piu basso), poi quelle solo C3/C4 per peso C4',
      conteggi, perGruppoELivello, riduzioni: { prima, dopo: ins.size, passi: riduzioni }, perLivello,
      quotaC4: { perLivello: quota, tutti: quotaTutti, primaDelTetto: { perLivello: quotaPrima, tutti: quotaTuttiPrima }, nota: 'denominatore su tutte le mie posizioni; le P con partite non note (checkpoint filtrato o nessuna frequenza) restano fuori e sono in posizioniSenzaDato' },
      pendenti: {
        frequenzeDaScaricare: Object.fromEntries(Object.entries(pendFrequenze).map(([l, k]) => [l, k.length])),
        valutazioniPerGliAlberi: pendValutazioni.length,
        file: `pendenti.json.gz in ${percorsoRelativo(RADICE, uscita)} (elenco chiavi)`,
      },
      uscita: { cartella: `${percorsoRelativo(RADICE, uscita)} (dati di lavoro, non in public/data)`, posizioni: { byte: bPos.buf.length, sha256: sha256(bPos.buf) }, pendenti: { byte: bPend.buf.length, sha256: sha256(bPend.buf) } },
    },
  });
  console.log(`Insieme: ${JSON.stringify(conteggi)}; riduzioni: ${JSON.stringify(riduzioni)}`);
}
main().catch((e: unknown) => { console.error(`ERRORE: ${e instanceof Error ? e.message : String(e)}`); process.exit(1); });
