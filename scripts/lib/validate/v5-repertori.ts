// V5: repertori (SPEC 6, V5). Ogni albero in `public/data/rep/<livello>.json.gz` si ricostruisce con `buildTree` di
// `core/repertoire` (V1-066) dai soli dati pubblicati (posizioni e aperture, tramite l'adattatore `ricostruzione.ts`), e si
// confronta con il file: id, colore, livello, chiave, prima mossa, parametri, nodo per nodo, metriche.
// Le proposte: la categoria segue l'indice S (SPEC 3.6.4); il minimo vale per colore e per prima mossa del Bianco (SPEC 3.6.5).
// L'elenco delle proposte si ricalcola con `selectProposals` dagli alberi ricostruiti: una proposta che la scelta non dà (copia,
// chiave sulla stessa linea di un'altra, repertorio troppo uguale) o una scelta che manca nel file è uno scarto (V1-073).
// La chiave dell'albero è verificata da V4 (famiglia o variante di primo livello nelle aperture pubblicate).
import { applicaUci, positionKey } from '../../../src/core/chess';
import { keyLineOf, myMovesOf, selectProposals } from '../../../src/core/repertoire';
import type { BuildTreeResult, KeyCandidate } from '../../../src/core/repertoire';
import type { Level, RepertoireTree } from '../../../src/core/model';
import { MIN_PROPOSALS_PER_COLOR_LEVEL, SYSTEM_INDEX_MIN } from '../../../src/core/params';
import { jsonStabile } from '../segreti';
import { idVoce, tipoDi } from './file-tipi';
import { indiceDi } from './indice';
import type { Indice } from './indice';
import { controllaUniti } from './v5-uniti';
import { CHIAVE_INIZIALE, ricostruisciAlbero } from './ricostruzione';
import type { Contesto, ControlloAsincrono, EsitoControllo, Scarto } from './tipi';
import { accorcia } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
/** Forma intera di un valore, per confrontarlo (mai troncata). */
const forma = (v: unknown): string => (v === undefined ? 'assente' : jsonStabile(v).trim());
/** Testo breve di un valore, per i messaggi. */
const etichetta = (v: unknown): string => accorcia(forma(v), 80);

/** Campi dell'albero che `buildTree` produce (l'id è quello di `idAlbero`, che il file deve rispettare). */
const CAMPI_ALBERO = ['id', 'color', 'level', 'key', 'label', 'firstMove', 'params'] as const;
const METRICHE = ['solidityCp', 'popularity', 'theoryLoad', 'coverage5', 'S', 'T'] as const;

function riassumi(motivi: string[]): string {
  const primi = motivi.slice(0, 3).join('; ');
  return motivi.length > 3 ? `${primi}; e altri ${motivi.length - 3}` : primi;
}

/** Prima mossa del Bianco della linea della chiave (dalle aperture pubblicate); `undefined` se la chiave non si ricava. */
export function primaMossaBianco(albero: Obj, idx: Indice): string | undefined {
  const chiave = albero['key'];
  if (typeof chiave !== 'string') return undefined;
  const colore = albero['color'] === 'w' || albero['color'] === 'b' ? albero['color'] : undefined;
  const primaMossa = typeof albero['firstMove'] === 'string' ? albero['firstMove'] : undefined;
  return keyLineOf(idx.elencoAperture, chiave, colore, primaMossa)?.[0];
}

/** Motivo per cui `buildTree` non ha dato un albero completo (vuoto non ce n'è: chiamata solo se lo stato non è `completo`). */
function motivoStato(r: BuildTreeResult): string {
  if (r.stato === 'non-idonea') return `chiave non raggiunta (${r.nonIdonea?.motivo ?? 'motivo non noto'})`;
  if (r.stato === 'incompleto') return `dati pubblicati mancanti (${r.pendenti.valutazioni.length} valutazioni, ${r.pendenti.frequenze.length} posizioni senza frequenze)`;
  if (r.stato === 'non-calcolabile') return `metriche non calcolabili (${(r.nonCalcolabile ?? []).map((m) => m.metrica).join(', ')})`;
  return r.stato;
}

/** Scelte dell'utente nel file (regola 2 di SPEC 3.6.3): per chiave di posizione, la mossa scelta. */
function sceltePerChiave(nodi: Obj[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const n of nodi) {
    const m = n['my'];
    if (typeof n['key'] === 'string' && isObj(m) && m['rule'] === 'scelta' && typeof m['uci'] === 'string') out[n['key']] = m['uci'];
  }
  return out;
}

/**
 * Confronto dell'albero del file con quello ricostruito da `buildTree`: campi dell'albero, nodo per nodo (stesso ordine),
 * metriche. Motivi (vuoto = uguale). Il confronto è sul JSON stabile: stesso input, stessa risposta.
 */
export function confrontaAlbero(file: Obj, ricostruito: RepertoireTree): string[] {
  const motivi: string[] = [];
  const r = ricostruito as unknown as Obj;
  for (const c of CAMPI_ALBERO) {
    if (forma(file[c]) !== forma(r[c])) motivi.push(`${c} diverso (nel file ${etichetta(file[c])}, ricalcolato ${etichetta(r[c])})`);
  }
  const nodiFile = lista(file['nodes']).filter(isObj);
  if (nodiFile.length !== ricostruito.nodes.length) {
    motivi.push(`numero di nodi diverso (nel file ${nodiFile.length}, ricalcolati ${ricostruito.nodes.length})`);
  } else {
    nodiFile.forEach((n, i) => {
      const rn = ricostruito.nodes[i] as unknown as Obj;
      const campi = [...new Set([...Object.keys(n), ...Object.keys(rn)])].sort();
      const diversi = campi.filter((c) => forma(n[c]) !== forma(rn[c]));
      if (diversi.length > 0) motivi.push(`nodo ${i}: ${diversi.join(', ')} diverso da quello ricalcolato`);
    });
  }
  const mf = isObj(file['metrics']) ? file['metrics'] : {};
  const rm = ricostruito.metrics as unknown as Obj;
  for (const c of [...new Set([...METRICHE, ...Object.keys(mf)])].sort()) {
    if (forma(mf[c]) !== forma(rm[c])) motivi.push(`metrica ${c}: nel file ${etichetta(mf[c])}, ricalcolata ${etichetta(rm[c])}`);
  }
  return motivi;
}

/** La chiave ricostruita, come candidata alle proposte (stessi campi che usa `data:repertori`, tutti dai dati pubblicati). */
function candidataDi(esito: BuildTreeResult, chiave: string, linea: readonly string[], idx: Indice): KeyCandidate | undefined {
  const t = esito.tree;
  if (t === undefined || esito.metrics === undefined) return undefined;
  const fine = linea.reduce((f, u) => applicaUci(f, u), `${CHIAVE_INIZIALE} 0 1`);
  const partite = idx.posizioni.get(positionKey(fine))?.stats?.[t.level]?.games;
  return {
    treeId: t.id, name: chiave, keyLine: linea, color: t.color, level: t.level, ...(t.firstMove !== undefined ? { firstMove: t.firstMove } : {}),
    metrics: esito.metrics, ...(partite !== undefined ? { keyGames: partite } : {}), myMoves: myMovesOf(t.nodes),
  };
}

/**
 * Differenze tra le proposte del file e quelle che `selectProposals` dà sulle candidate: per albero proposto. Una scelta senza
 * pro né contro può mancare nel file (il formato vuole almeno un testo). La categoria si controlla a parte.
 */
function confrontaProposte(proposte: readonly Obj[], candidate: readonly KeyCandidate[]): { id: string; motivo: string }[] {
  const scelte = selectProposals(candidate).flatMap((s) => s.proposals);
  const attese = new Set(scelte.map((p) => p.treeId));
  const viste = new Set<string>();
  const out: { id: string; motivo: string }[] = [];
  proposte.forEach((pr, i) => {
    const albero = String(pr['treeId']);
    if (!attese.has(albero)) out.push({ id: idVoce(pr, i), motivo: `proposta che la scelta ricalcolata non dà (${albero}): doppione o repertorio troppo uguale a un altro` });
    else if (viste.has(albero)) out.push({ id: idVoce(pr, i), motivo: `due proposte sullo stesso albero (${albero})` });
    viste.add(albero);
    const scelta = scelte.find((p) => p.treeId === albero);
    if (scelta) {
      const atteso = scelta.fallback ? { message: scelta.fallback.message, keyClass: scelta.fallback.keyClass } : null;
      const letto = isObj(pr['fallback']) ? { message: pr['fallback']['message'], keyClass: pr['fallback']['keyClass'] } : null;
      if (JSON.stringify(atteso) !== JSON.stringify(letto)) out.push({ id: idVoce(pr, i), motivo: `segno di ripiego diverso da quello ricalcolato: nel file ${JSON.stringify(letto)}, atteso ${JSON.stringify(atteso)}` });
    }
  });
  for (const p of scelte) {
    if (!viste.has(p.treeId) && p.pros.length + p.cons.length > 0) out.push({ id: p.id, motivo: `proposta della scelta ricalcolata assente dal file (${p.treeId})` });
  }
  return out;
}

/** Motivi per cui un albero non torna con i dati pubblicati (vuoto = corretto). */
export async function verificaAlbero(albero: Obj, livello: number, idx: Indice): Promise<string[]> {
  return (await esaminaAlbero(albero, livello, idx)).motivi;
}

async function esaminaAlbero(albero: Obj, livello: number, idx: Indice): Promise<{ motivi: string[]; candidata?: KeyCandidate }> {
  const motivi: string[] = [];
  const colore = albero['color'];
  if (colore !== 'w' && colore !== 'b') return { motivi: ['colore non valido'] };
  if (albero['level'] !== livello) motivi.push("livello dell'albero diverso da quello del file");
  const chiave = albero['key'];
  if (typeof chiave !== 'string') return { motivi: [...motivi, 'albero senza chiave: non si ricostruisce'] };
  if (!idx.apertureLette) return { motivi: [...motivi, 'archivio delle aperture non leggibile: albero non ricostruibile'] };
  const firstMove = typeof albero['firstMove'] === 'string' ? albero['firstMove'] : undefined;
  const linea = keyLineOf(idx.elencoAperture, chiave, colore, firstMove) ?? keyLineOf(idx.elencoAperture, chiave, colore);
  if (linea === undefined) return { motivi: [...motivi, `chiave "${accorcia(chiave, 60)}" non nelle aperture pubblicate: albero non ricostruibile`] };
  const scelte = sceltePerChiave(lista(albero['nodes']).filter(isObj));
  let esito: BuildTreeResult;
  try {
    esito = await ricostruisciAlbero({
      color: colore, level: livello as Level, key: chiave, keyLine: linea,
      ...(firstMove !== undefined ? { firstMove } : {}),
      ...(Object.keys(scelte).length > 0 ? { userChoices: scelte } : {}),
    }, idx);
  } catch (e) {
    return { motivi: [...motivi, `ricostruzione non possibile: ${(e as Error).message}`] };
  }
  if (esito.stato !== 'completo' || esito.tree === undefined) return { motivi: [...motivi, `albero non completo nei dati pubblicati: ${motivoStato(esito)}`] };
  const candidata = candidataDi(esito, chiave, linea, idx);
  return { motivi: [...motivi, ...confrontaAlbero(albero, esito.tree)], ...(candidata ? { candidata } : {}) };
}

export const v5Repertori: ControlloAsincrono = {
  id: 'V5',
  nome: 'Repertori (ricostruzione)',
  async esegui(ctx: Contesto): Promise<EsitoControllo> {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const scarto = (file: string, id: string, motivo: string): void => {
      scarti.push({ file, id, tipo: 'repertorio', motivo });
    };
    const idx = indiceDi(ctx);

    for (const rel of ctx.file) {
      if (tipoDi(rel)?.nome !== 'repertorio') continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      const file = isObj(l.valore) ? l.valore : {};
      const livello = Number(/\/(\d)\.json\.gz$/.exec(rel)?.[1]);
      if (file['level'] !== livello) scarto(rel, rel, `livello del file (${String(file['level'])}) diverso da quello nel nome (${livello})`);

      const alberi = lista(file['trees']).filter(isObj);
      const candidate: KeyCandidate[] = [];
      for (const [i, albero] of alberi.entries()) {
        controllati++;
        const { motivi, candidata } = await esaminaAlbero(albero, livello, idx);
        if (candidata) candidate.push(candidata);
        if (motivi.length > 0) scarto(rel, idVoce(albero, i), riassumi(motivi));
      }

      // Proposte: l'albero deve esistere e la categoria deve corrispondere all'indice S. Il minimo vale per colore e per
      // prima mossa del Bianco, anche se il file non ha alberi di quel colore.
      const perId = new Map(alberi.map((a) => [a['id'], a] as const));
      const perColore = new Map<string, number>([['w', 0], ['b', 0]]);
      const perPrimaMossa = new Map<string, number>();
      alberi.forEach((a, i) => {
        if (a['color'] !== 'b' || typeof a['key'] !== 'string') return;
        const pm = primaMossaBianco(a, idx);
        if (pm === undefined) scarto(rel, idVoce(a, i), "prima mossa del Bianco non ricavabile: la chiave dell'albero non è nelle aperture pubblicate");
        else perPrimaMossa.set(pm, perPrimaMossa.get(pm) ?? 0);
      });
      lista(file['proposals']).filter(isObj).forEach((pr, i) => {
        controllati++;
        const id = idVoce(pr, i);
        const albero = perId.get(pr['treeId']);
        if (!albero) {
          scarto(rel, id, `proposta su un albero assente (${String(pr['treeId'])})`);
          return;
        }
        const s = isObj(albero['metrics']) ? albero['metrics']['S'] : undefined;
        if (typeof s !== 'number') {
          scarto(rel, id, 'indice S dell\'albero assente: categoria non verificabile');
          return;
        }
        const categoria = pr['category'];
        // Una categoria non ammessa non conta per il minimo (nota di V1-068 (c)): la proposta non è valida.
        const classeRipiego = isObj(pr['fallback']) ? pr['fallback']['keyClass'] : undefined;
        if (categoria !== 'sistema' && categoria !== 'classica-tattica' && categoria !== 'altra') {
          scarto(rel, id, `categoria "${String(categoria)}" non ammessa`);
          return;
        }
        if ((categoria === 'altra') !== (classeRipiego === 'altra')) scarto(rel, id, `categoria "${categoria}" con ripiego di classe "${String(classeRipiego)}": "altra" vale per i soli ripieghi di classe "altra"`);
        else if (categoria === 'altra' && s >= SYSTEM_INDEX_MIN) scarto(rel, id, `categoria "altra" ma indice S ${s} da ${SYSTEM_INDEX_MIN} in su: è un sistema`);
        if (categoria === 'sistema' && s < SYSTEM_INDEX_MIN) scarto(rel, id, `categoria "sistema" ma indice S ${s} sotto ${SYSTEM_INDEX_MIN}`);
        else if (categoria === 'classica-tattica' && s >= SYSTEM_INDEX_MIN) scarto(rel, id, `categoria "classica-tattica" ma indice S ${s} da ${SYSTEM_INDEX_MIN} in su`);
        const colore = String(albero['color']);
        perColore.set(colore, (perColore.get(colore) ?? 0) + 1);
        if (colore === 'b') {
          const pm = primaMossaBianco(albero, idx);
          if (pm !== undefined) perPrimaMossa.set(pm, (perPrimaMossa.get(pm) ?? 0) + 1);
        }
      });
      // Con un albero non ricostruibile la scelta non si può rifare (quell'albero è già uno scarto).
      if (candidate.length === alberi.length) {
        for (const d of confrontaProposte(lista(file['proposals']).filter(isObj), candidate)) scarto(rel, d.id, d.motivo);
      }
      for (const colore of ['w', 'b'] as const) {
        const n = perColore.get(colore) ?? 0;
        if (n < MIN_PROPOSALS_PER_COLOR_LEVEL) scarto(rel, `colore ${colore}`, `${n} proposte per il colore ${colore}: il minimo è ${MIN_PROPOSALS_PER_COLOR_LEVEL}`);
      }
      for (const [pm, n] of perPrimaMossa) {
        if (n < MIN_PROPOSALS_PER_COLOR_LEVEL) scarto(rel, `colore b, prima mossa ${pm}`, `${n} proposte per il Nero dopo la prima mossa del Bianco ${pm}: il minimo è ${MIN_PROPOSALS_PER_COLOR_LEVEL}`);
      }
    }
    controllati += await controllaUniti(ctx, idx, scarto);
    return { id: 'V5', nome: 'Repertori (ricostruzione)', controllati, scarti, avvisi };
  },
};
