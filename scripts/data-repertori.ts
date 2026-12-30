// data:repertori (V1-022 parte 1, SPEC 4.2): alberi delle chiavi candidate, metriche e proposte, per livello.
// Non fa richieste: legge frequenze (cache dell'explorer e checkpoint, con lo stesso lettore di data:grafo) e valutazioni già note.
// Gli alberi si costruiscono solo con `buildTree` di core/repertoire. Dove un dato manca l'albero resta incompleto, con il motivo:
// nel file entrano solo gli alberi completi (tutte le metriche, nessun pendente). Niente riempitivi.
// --pubblica vale solo con tutti i livelli: con meno, rep/<id>, indice e alberi extra resterebbero quelli vecchi.
// Uso: npx tsx scripts/data-repertori.ts [--livelli=2,3] [--uscita=CARTELLA] [--valutazioni=CARTELLA] [--pubblica [--accetta-calo]]
// Con --pubblica: errore, senza scrivere niente, se manca il supplemento di un livello già pubblicato o se alberi completi o proposte
// calano rispetto al pubblicato; --accetta-calo lo consente.
// Uscita predefinita: .cache/repertori/<livello>.json.gz (prova). Con --pubblica: public/data/rep/ e registro delle fonti.
// Riepilogo: reports/data/repertori.json solo con --pubblica (deterministico; in prova va in <uscita>/repertori.json);
// i tempi stanno in reports/repertori-tempi.json (fuori da git).
// Con --livelli parziale il riepilogo unisce i nuovi livelli a quelli già presenti.
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import type { Level, Opening, RepertoireTree, SourceRef } from '../src/core/model';
import { registryFrom } from '../src/core/model';
import { loadLexicon } from '../src/core/explain';
import { positionKey } from '../src/core/chess';
import { FINESTRA, IDENTITY_MAX_KEYS, IDENTITY_MY_MOVES, KEYS_PER_GROUP, MIN_EVAL_DEPTH, PROPOSALS_MAX_SHARED_MOVES } from '../src/core/params';
import { INITIAL_FEN } from '../src/core/repertoire';
import { fonteTeamText } from './lib/bundle';
import { CARTELLA_RIEPILOGHI, leggiFonti, registraFonte, scriviRiepilogo } from './lib/fonti';
import { sha256 } from './lib/frequenze';
import { FILE_ALBERI_EXTRA, costruisciAlberiExtra, costruisciFileAlberiExtra } from './lib/fasce-extra';
import { controllaCaloUniti, costruisciUniti, fileUniti, scriviUniti } from './lib/repertori-uniti';
import type { AlberoDiFascia } from './lib/repertori-uniti';
import { LIVELLI_TUTTI, chiaviCandidate, leggiValutazioniNote, nomiPerPosizione } from './lib/grafo';
import { ClientHttp } from './lib/http';
import {
  controllaCalo, controllaUscita, costruisciAlberiLivello, costruisciFileRepertorio, costruisciProposte, costruisciSupplemento, creaFornitoreLivello, criterioProposte, erroriFormato, fileSupplemento, fonteRepertori, percorsoRelativo,
  richiediSupplemento, riepilogoLivello, unisciRiepilogo, valutazioniUsateDa,
} from './lib/repertori';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';

async function main(): Promise<void> {
  const inizio = Date.now();
  const argv = process.argv.slice(2);
  for (const a of argv) if (!/^--(livelli|uscita|valutazioni)=/.test(a) && a !== '--pubblica' && a !== '--accetta-calo') throw new Error(`Opzione sconosciuta: ${a}`);
  const val = (n: string): string | undefined => argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
  const pubblica = argv.includes('--pubblica');
  const accettaCalo = argv.includes('--accetta-calo');
  if (accettaCalo && !pubblica) throw new Error('--accetta-calo vale solo con --pubblica');
  const richiesti = (val('livelli') ?? '1,2,3,4,5').split(',').map(Number);
  if (richiesti.some((x) => ![1, 2, 3, 4, 5].includes(x)) || new Set(richiesti).size !== richiesti.length) throw new Error('--livelli: servono livelli da 1 a 5 senza ripetizioni');
  if (pubblica && richiesti.length !== LIVELLI_TUTTI.length) throw new Error('--pubblica vuole tutti i livelli: con --livelli parziale rep/<id>, indice e alberi extra resterebbero vecchi (per una prova: senza --pubblica)');
  if (pubblica && val('uscita') !== undefined) throw new Error('--pubblica e --uscita non vanno insieme');
  if (val('uscita') !== undefined) controllaUscita(val('uscita')!, RADICE);
  const uscita = pubblica ? join(RADICE, 'public', 'data', 'rep') : val('uscita') ?? join(RADICE, '.cache', 'repertori');
  const cartellaEval = val('valutazioni') ?? join(RADICE, '.cache', 'valutazioni');

  const aperture = (JSON.parse(gunzipSync(readFileSync(join(RADICE, 'public', 'data', 'openings.json.gz'))).toString('utf8')) as { openings: Opening[] }).openings;
  const nomi = nomiPerPosizione(aperture);
  const candidate = chiaviCandidate(aperture);
  const evals = leggiValutazioniNote(cartellaEval, val('valutazioni') === undefined ? join(RADICE, 'data', 'checkpoint', 'valutazioni.json.gz') : undefined);
  const client = new ClientHttp({ soloCache: true });
  const fontiRegistro = leggiFonti().sources;
  const fonteTesti = fonteTeamText();
  const lessico = loadLexicon(JSON.parse(readFileSync(join(RADICE, 'data', 'manual', 'lessico-giudizi.json'), 'utf8')), { sources: registryFrom([...fontiRegistro.filter((s) => s.id !== fonteTesti.id), fonteTesti]) });
  const posIniziale = positionKey(INITIAL_FEN);

  const livelliOut: Record<string, unknown> = {};
  const tempi: Record<string, number> = {};
  const saltati: { livello: Level; motivo: string }[] = [];
  const idFonti = new Set<string>(['chess-openings']);
  const fontiDaRegistrare: SourceRef[] = [];
  const scritture: (() => void)[] = []; // si eseguono solo se tutti i livelli passano i controlli
  // Per l'albero unico: gli alberi completi di ogni fascia (file per fascia e fasce completate) e i lettori delle frequenze.
  const diFascia: AlberoDiFascia[] = [];
  const extraPerLivello: { level: Level; trees: RepertoireTree[] }[] = [];
  const extraNonPronti: { id: string; stato: string }[] = [];
  const fornitori = new Map<Level, ReturnType<typeof creaFornitoreLivello>>();
  // Un livello già pubblicato che si salta resterebbe quello vecchio senza avviso.
  const salta = (livello: Level, motivo: string): void => {
    if (pubblica) controllaCalo(livello, { trees: [], proposals: [] }, accettaCalo);
    saltati.push({ livello, motivo });
  };

  for (const l of LIVELLI_TUTTI.filter((x) => richiesti.includes(x))) {
    const t0 = Date.now();
    if (pubblica) richiediSupplemento(l, accettaCalo);
    const fornitore = creaFornitoreLivello(l, client, evals, nomi);
    // Senza checkpoint non c'è una data di scaricamento nei dati: usare l'orologio renderebbe il riepilogo diverso a ogni giro.
    if (fornitore.dataCheckpoint === undefined) { salta(l, 'nessun checkpoint delle frequenze: data di scaricamento non ricavabile dai dati (niente orologio)'); continue; }
    const radice = await fornitore.stats(positionKey(INITIAL_FEN), INITIAL_FEN);
    if (!radice || radice.games === 0) { salta(l, 'frequenze della posizione iniziale non scaricate'); continue; }
    const al = await costruisciAlberiLivello({ level: l, candidate, fenIniziale: INITIAL_FEN, fornitore });
    const fonteFreq = fornitore.fonte.source(l);
    // Dati di partenza fissi: stessa data del checkpoint delle frequenze (nessun orologio), così il file è identico a ogni giro.
    const usate = valutazioniUsateDa(al.alberi, evals);
    const idValutazioni = Object.keys(usate);
    const completi = al.alberi.filter((a) => a.esito.stato === 'completo').length;
    const derivata = fonteRepertori(l, {
      retrievedAt: fonteFreq.retrievedAt, frequenze: fonteFreq.id, valutazioni: idValutazioni, alberi: al.alberi.length, completi,
      parametri: { chiaviPerGruppo: KEYS_PER_GROUP, mieMosseIdentitaBianco: IDENTITY_MY_MOVES.w, mieMosseIdentitaNero: IDENTITY_MY_MOVES.b, maxChiaviPerIdentita: IDENTITY_MAX_KEYS, maxMosseUgualiTraProposte: PROPOSALS_MAX_SHARED_MOVES, minProfonditaValutazione: MIN_EVAL_DEPTH, finestraDa: Number(FINESTRA.since.replace('-', '')), finestraA: Number(FINESTRA.until.replace('-', '')) },
    });
    const nomiIt = new Map(aperture.flatMap((a) => (a.nameIt ? [[a.name, a.nameIt] as const] : [])));
    const prop = costruisciProposte(al.alberi, { lessico, src: derivata.id, pos: posIniziale, nomiIt });
    const file = costruisciFileRepertorio(l, al.alberi, prop.proposals);
    const registro = [...fontiRegistro.filter((s) => s.id !== derivata.id && s.id !== fonteFreq.id && s.id !== fonteTesti.id), derivata, fonteFreq, fonteTesti];
    const errori = erroriFormato(file, registro);
    if (errori.length > 0) throw new Error(`File dei repertori del livello ${l} non valido: ${errori.slice(0, 5).map((e) => `${e.path}: ${e.reason}`).join('; ')}`);
    const testo = jsonStabile(file);
    const buf = gzipSync(Buffer.from(testo), { level: 9 });
    const percorso = join(uscita, `${l}.json.gz`);
    // Con --pubblica un file senza alberi non entra in public/: non serve all'app e darebbe l'impressione di un livello pronto.
    const scrivi = !pubblica || file.trees.length > 0;
    if (pubblica) controllaCalo(l, file, accettaCalo);
    // Fasce completate (SPEC_UNICA 1.3): non entrano in questo file né nelle sue proposte. Prima del supplemento: anche le
    // loro frequenze si salvano nel repository.
    const extra = await costruisciAlberiExtra({ level: l, candidate, fenIniziale: INITIAL_FEN, fornitore, gia: al.alberi });
    const pronti = extra.flatMap((a) => (a.esito.stato === 'completo' && a.esito.tree ? [a.esito.tree] : []));
    for (const a of extra) if (a.esito.stato !== 'completo') extraNonPronti.push({ id: a.id, stato: a.esito.stato });
    extraPerLivello.push({ level: l, trees: pronti });
    for (const tree of [...file.trees, ...pronti]) diFascia.push({ level: l, tree });
    fornitori.set(l, fornitore);
    scritture.push(() => {
      // Si costruisce qui: anche la popolarità sommata (più sotto) chiede posizioni, che devono entrare nel supplemento.
      const sup = pubblica ? costruisciSupplemento(l, fornitore.usate, fornitore.checkpoint) : undefined;
      if (scrivi) scriviSicuro(percorso, buf, { controllo: testo });
      else rmSync(percorso, { force: true }); // calo accettato fino a zero alberi: il file vecchio non resta
      if (sup) {
        scriviSicuro(fileSupplemento(l), sup.buf, { controllo: sup.testo });
        console.log(`Livello ${l}: supplemento delle frequenze con ${sup.posizioni} posizioni`);
      }
    });
    const criterio = criterioProposte(al.scelte, al.alberi, prop.proposals);
    const stato = !pubblica ? 'PROVA: non pubblicato; gli alberi incompleti non entrano nel file'
      : scrivi ? 'pubblicato in public/data/rep' : 'non pubblicato: nessun albero completo';
    livelliOut[l] = {
      stato,
      ...riepilogoLivello({
        al, prop, criterio, erroriFormato: errori, fonteFrequenze: fonteFreq, fonteDerivata: derivata, valutazioniUsate: usate,
        file: scrivi ? { percorso: percorsoRelativo(RADICE, percorso), byte: buf.length, sha256: sha256(buf) } : null,
      }),
    };
    idFonti.add(fonteFreq.id);
    for (const id of idValutazioni) idFonti.add(id);
    if (file.trees.length > 0 || prop.proposals.length > 0) { idFonti.add(derivata.id); fontiDaRegistrare.push(derivata); }
    tempi[l] = Date.now() - t0;
    console.log(`Livello ${l}: ${al.alberi.length} alberi (${completi} completi), ${prop.proposals.length} proposte, criterio 2 proposte: ${criterio.soddisfatto ? 'ok' : 'NO'} (${tempi[l]} ms)`);
    for (const m of criterio.motivi.slice(0, 4)) console.log(`  - ${m}`);
  }
  if (Object.keys(livelliOut).length === 0) throw new Error('Nessun livello con le frequenze della posizione iniziale');
  // Albero unico (SPEC_UNICA 5): solo con tutte e cinque le fasce, o mancherebbero dei pezzi.
  let uniti: Record<string, unknown> | undefined;
  if (fornitori.size === LIVELLI_TUTTI.length) {
    const u = await costruisciUniti({
      alberi: diFascia, aperture,
      statistiche: (k, fen, l) => Promise.resolve(fornitori.get(l)!.dati.stats(k, fen)),
      fontiFrequenze: new Map([...fornitori].map(([l, f]) => [l, f.fonte.source(l)] as const)),
      fontiValutazioni: (chiavi) => [...new Set(chiavi.flatMap((k) => evals.get(k)?.src ?? []))].sort(),
    });
    const file = fileUniti(u, [...fontiRegistro, ...u.fonti]);
    const cartella = uscita;
    if (pubblica) controllaCaloUniti(cartella, u.indice, accettaCalo);
    const extraFile = costruisciFileAlberiExtra(extraPerLivello);
    scritture.push(() => {
      scriviUniti(cartella, file);
      if (pubblica) scriviSicuro(FILE_ALBERI_EXTRA, extraFile.buf, { controllo: extraFile.testo });
    });
    fontiDaRegistrare.push(...u.fonti, ...[...fornitori].map(([l, f]) => f.fonte.source(l)));
    uniti = {
      alberi: u.indice.trees.map((t) => ({ id: t.id, fasce: t.bands, proposto: u.indice.proposals.some((p) => p.treeId === t.id), elencato: t.listed, solidita: t.metrics.solidityCp, popolarita: t.metrics.popularity, posizioni: t.metrics.positions })),
      proposte: u.indice.proposals.map((p) => ({ gruppo: p.group, posto: p.order, albero: p.treeId })),
      fasceExtraNonPronte: extraNonPronti,
      byte: file.reduce((n, f) => n + f.buf.length, 0), massimo: Math.max(...file.map((f) => f.buf.length)),
    };
    console.log(`Alberi uniti: ${u.alberi.length}, proposte ${u.indice.proposals.map((p) => p.treeId).join(', ')}; fasce extra non pronte: ${extraNonPronti.map((x) => `${x.id} (${x.stato})`).join(', ') || 'nessuna'}`);
  }
  for (const scrittura of scritture) scrittura();
  if (pubblica) for (const f of fontiDaRegistrare) registraFonte(f);

  // Una prova non tocca il riepilogo del repository, che descrive solo ciò che è pubblicato.
  const cartellaRiepilogo = pubblica ? CARTELLA_RIEPILOGHI : uscita;
  const fileRiepilogo = join(cartellaRiepilogo, 'repertori.json');
  const precedente: unknown = existsSync(fileRiepilogo) ? JSON.parse(readFileSync(fileRiepilogo, 'utf8')) : undefined;
  const unito = unisciRiepilogo(precedente, {
    fonti: [...idFonti],
    dati: {
      livelliElaborati: Object.keys(livelliOut).map(Number), livelliSaltati: saltati, // niente conteggi della cache locale: il file deve uscire uguale anche da un clone
      regole: 'chiavi candidate scelte prima degli alberi (una per identita delle mie mosse, con riserve se il suo albero non e idoneo, poi le KEYS_PER_GROUP piu popolari per colore e prima mossa); alberi con buildTree; nel file solo alberi completi; proposte con selectProposals sulle sole chiavi complete; pro e contro dai modelli di frase',
      livelli: livelliOut,
      ...(uniti ? { uniti } : {}),
    },
  });
  scriviRiepilogo({ passo: 'repertori', fonti: unito.fonti, dati: unito.dati }, cartellaRiepilogo);
  scriviSicuro(join(RADICE, 'reports', 'repertori-tempi.json'), jsonStabile({ nota: 'durate in millisecondi dell\'ultima esecuzione (variano a ogni giro: per questo sono fuori da repertori.json)', perLivello: tempi, totale: Date.now() - inizio }), { rigido: true });
  console.log(`Fatto in ${Date.now() - inizio} ms`);
}
main().catch((e: unknown) => { console.error(`ERRORE: ${e instanceof Error ? e.message : String(e)}`); process.exit(1); });
