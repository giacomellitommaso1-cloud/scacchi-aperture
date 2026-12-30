// V5, alberi uniti (SPEC_UNICA 5): ogni `rep/<id>.json.gz` si verifica con codice proprio (`unione-indipendente.ts`), non con
// `unisciAlberi`, `costruisciIndice` o `popolaritaSommata` del codice che produce i file.
//  - Fasce attese: quelle dei file per fascia `rep/1…5`, quelle del file `data/riferimento/alberi-fasce-extra.json.gz`, e quelle
//    che SPEC_UNICA 1.3 richiede (FASCE_ATTESE). Il campo `bands` deve essere esattamente questo insieme.
//  - Ogni fascia attesa si ricostruisce con `buildTree` dai soli dati pubblicati e deve coincidere con l'albero del suo file.
//  - L'unione delle fasce si ricalcola da zero: `bands`, `fasce`, `giro`, `da` (mosse dell'avversario), `fine`, `reachFine`,
//    nodo per nodo; la popolarità si ricalcola dalle statistiche di `pos/`; `freqTutti` si ricontrolla con i dati di `pos/`.
//  - L'indice (`rep/index.json.gz`) e le proposte si ricalcolano dagli alberi così ricostruiti (SPEC_UNICA 2).
//  - `seq` delle gare (SPEC_HUB 6.1), scritto da `data:bundle` sopra l'indice: resta fuori dal confronto e si ricalcola a parte.
// In più: una sola mia mossa per posizione, `giro` mai decrescente lungo una linea, conflitti tra colori.
import type { AlberoUnito, IndiceRepertori, Level, RepertoireTree } from '../../../src/core/model';
import { keyLineOf } from '../../../src/core/repertoire';
import { seqDi } from '../bundle';
import { jsonStabile } from '../segreti';
import { tipoDi } from './file-tipi';
import type { Indice } from './indice';
import { ricostruisciAlbero } from './ricostruzione';
import type { Contesto } from './tipi';
import { accorcia } from './tipi';
import {
  FASCE_ATTESE, confrontaUnione, controllaFreqTutti, fasceAttese, idSenzaFasciaIndip, indiceAtteso, mieMosse, popolaritaIndip, unioneAttesa,
} from './unione-indipendente';
import type { VoceAttesa } from './unione-indipendente';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const forma = (v: unknown): string => (v === undefined ? 'assente' : jsonStabile(v).trim());
/** Un valore su una riga sola, per i messaggi (il confronto usa `forma`). */
const riga = (v: unknown): string => (v === undefined ? 'assente' : JSON.stringify(v));

/** File delle fasce extra (SPEC_UNICA 1.3): gli alberi che non stanno nei file `rep/1…5`. */
export const FILE_FASCE_EXTRA = 'data/riferimento/alberi-fasce-extra.json.gz';

/** Campi dell'albero unito fuori dai nodi: si confrontano uno per uno. */
const CAMPI_TOP = ['id', 'color', 'key', 'label', 'firstMove', 'bands', 'params', 'metrics'] as const;

/** Differenze tra l'albero unito del file e quello ricalcolato, fuori dai nodi. Motivi (vuoto = uguali). */
function differenzeTop(file: Obj, giusto: Obj): string[] {
  const out: string[] = [];
  for (const c of CAMPI_TOP) {
    if (forma(file[c]) !== forma(giusto[c])) out.push(`${c} diverso da quello ricalcolato (${accorcia(riga(file[c]), 60)} invece di ${accorcia(riga(giusto[c]), 60)})`);
  }
  for (const c of Object.keys(file)) if (c !== 'nodes' && !(CAMPI_TOP as readonly string[]).includes(c)) out.push(`campo «${c}» che il ricalcolo non produce`);
  return out;
}

/** Controlli sul file così com'è: una mia mossa per posizione, `giro` mai decrescente lungo una linea. */
export function coerenzaAlbero(t: AlberoUnito): string[] {
  const out: string[] = [];
  const mie = new Map<string, string>();
  t.nodes.forEach((n, i) => {
    if (n.parent !== undefined && (t.nodes[n.parent]?.giro ?? 6) > n.giro) out.push(`nodo ${i}: giro ${n.giro} minore di quello del padre`);
    if (!n.my) return;
    const gia = mie.get(n.key);
    if (gia !== undefined && gia !== n.my.uci) out.push(`nodo ${i}: due mie mosse diverse nella stessa posizione (${gia} e ${n.my.uci})`);
    mie.set(n.key, n.my.uci);
  });
  return out;
}

/** Posizioni comuni a un albero contro 1.e4 e uno contro 1.d4 con mie mosse diverse (mai tra alternative alla stessa mossa). */
export function conflittiTraColori(alberi: readonly AlberoUnito[]): { id: string; motivo: string }[] {
  const e4 = new Map<string, { uci: string; id: string }>();
  for (const t of alberi.filter((a) => a.color === 'b' && a.firstMove === 'e2e4')) {
    for (const n of t.nodes) if (n.my) e4.set(n.key, { uci: n.my.uci, id: t.id });
  }
  return alberi.filter((a) => a.color === 'b' && a.firstMove === 'd2d4').flatMap((t) => t.nodes.flatMap((n) => {
    const o = n.my ? e4.get(n.key) : undefined;
    return o && o.uci !== n.my!.uci ? [{ id: t.id, motivo: `mossa ${n.my!.uci} diversa da quella di ${o.id} (${o.uci}) in ${n.key}` }] : [];
  }));
}

/** Un albero per fascia, come sta nei file (`rep/N` o le fasce extra), con il file da citare negli scarti. */
interface AlberoDiFascia { file: string; tree: Obj; livello: number }

export async function controllaUniti(ctx: Contesto, idx: Indice, scarto: (file: string, id: string, motivo: string) => void): Promise<number> {
  const diFascia: AlberoDiFascia[] = [];
  const uniti: { file: string; src: unknown; tree: AlberoUnito }[] = [];
  let indice: { file: string; valore: Obj } | undefined;
  for (const rel of ctx.file) {
    const nome = tipoDi(rel)?.nome;
    if (nome !== 'repertorio' && nome !== 'repertorio-albero' && nome !== 'repertorio-indice') continue;
    const l = ctx.leggiJson(rel);
    if (!l.ok || !isObj(l.valore)) continue; // già segnalato da V1
    if (nome === 'repertorio-indice') indice = { file: rel, valore: l.valore };
    else if (nome === 'repertorio-albero') {
      const t = l.valore['tree'];
      if (isObj(t) && Array.isArray(t['nodes']) && Array.isArray(t['bands'])) uniti.push({ file: rel, src: l.valore['src'], tree: t as unknown as AlberoUnito });
      else scarto(rel, rel, 'albero unito senza nodi o senza fasce');
    } else for (const t of lista(l.valore['trees']).filter(isObj)) diFascia.push({ file: rel, tree: t, livello: Number(l.valore['level']) });
  }

  // File delle fasce extra: se c'è, si legge tutto; se è rovinato, è uno scarto (non si ignora in silenzio).
  if (ctx.esiste(FILE_FASCE_EXTRA)) {
    const l = ctx.leggiJson(FILE_FASCE_EXTRA);
    if (!l.ok || !isObj(l.valore)) scarto(FILE_FASCE_EXTRA, 'fasce-extra', `file delle fasce extra non leggibile${l.ok ? '' : `: ${l.motivo}`}`);
    else {
      for (const lv of lista(l.valore['livelli']).filter(isObj)) {
        for (const t of lista(lv['trees']).filter(isObj)) diFascia.push({ file: FILE_FASCE_EXTRA, tree: t, livello: Number(lv['level']) });
      }
    }
  }

  if (!indice && uniti.length === 0) return 0;
  if (!indice) {
    scarto('public/data/rep/index.json.gz', 'index', 'alberi uniti senza indice');
    return 0;
  }

  // Gli alberi per fascia, per id senza fascia e per livello. Un livello presente due volte è uno scarto.
  const perStem = new Map<string, Map<Level, AlberoDiFascia>>();
  for (const d of diFascia) {
    const id = String(d.tree['id']);
    const stem = idSenzaFasciaIndip(id);
    const per = perStem.get(stem) ?? new Map<Level, AlberoDiFascia>();
    perStem.set(stem, per);
    if (Number(d.tree['level']) !== d.livello) scarto(d.file, id, `livello ${String(d.tree['level'])} dentro il livello ${d.livello} del file`);
    if (per.has(d.livello as Level)) scarto(d.file, id, `fascia ${d.livello} presente due volte per ${stem}`);
    else per.set(d.livello as Level, d);
  }
  // Ogni albero per fascia sta nell'albero unito della sua apertura, con quella fascia.
  const perId = new Map(uniti.map((u) => [u.tree.id, u.tree] as const));
  for (const d of diFascia) {
    const id = String(d.tree['id']);
    const stem = idSenzaFasciaIndip(id);
    if (!perId.get(stem)?.bands.includes(d.livello as Level)) scarto(d.file, id, `manca la fascia ${d.livello} nell'albero unito ${stem}`);
  }
  // SPEC_UNICA 1.3: le aperture con fasce attese devono esistere come albero unito.
  for (const a of FASCE_ATTESE) {
    if (!uniti.some((u) => u.tree.key === a.nome && u.tree.color === a.colore)) {
      scarto('public/data/rep/', a.nome, `apertura con le fasce attese (SPEC_UNICA 1.3) senza albero unito`);
    }
  }

  try {
    const seq = seqDi(indice.valore as unknown as IndiceRepertori, (p) => {
      const l = ctx.leggiJson(`public/data/${p}`);
      if (!l.ok) throw new Error(l.motivo);
      return l.valore;
    });
    if (indice.valore['seq'] !== seq) scarto(indice.file, 'seq', `seq ${riga(indice.valore['seq'])} invece di ${riga(seq)} ricalcolato dagli alberi pubblicati`);
  } catch (e) {
    scarto(indice.file, 'seq', `seq non ricalcolabile: ${(e as Error).message}`);
  }

  const voci: VoceAttesa[] = [];
  const nomiIt = new Map(idx.elencoAperture.flatMap((a) => (a.nameIt ? [[a.name, a.nameIt] as const] : [])));
  for (const u of uniti) {
    const t = u.tree;
    const ko = (motivo: string): void => scarto(u.file, t.id, motivo);
    if (!u.file.endsWith(`/${t.id}.json.gz`)) ko('il nome del file non è l\'id dell\'albero');
    for (const m of coerenzaAlbero(t).slice(0, 3)) ko(m);
    const linea = typeof t.key === 'string' ? keyLineOf(idx.elencoAperture, t.key, t.color, t.firstMove) : undefined;
    if (!linea) { ko('chiave non nelle aperture pubblicate: albero non ricostruibile'); continue; }

    // Fasce attese: quelle dei file per fascia, quelle delle extra e quelle di FASCE_ATTESE. `bands` deve coincidere.
    const per = perStem.get(t.id) ?? new Map<Level, AlberoDiFascia>();
    const attese = fasceAttese(t.key, t.color, [...per.keys()]);
    if (forma(t.bands) !== forma(attese)) ko(`fasce ${riga(t.bands)} diverse da quelle attese ${riga(attese)} (file per fascia, fasce extra, SPEC_UNICA 1.3)`);
    const senzaAlbero = attese.filter((l) => !per.has(l));
    if (senzaAlbero.length > 0) { ko(`fascia ${senzaAlbero.join(', ')} senza albero nei file per fascia e nel file delle fasce extra`); continue; }

    try {
      const perFascia: RepertoireTree[] = [];
      for (const level of attese) {
        const e = await ricostruisciAlbero({ color: t.color, level, key: t.key!, keyLine: linea, ...(t.firstMove !== undefined ? { firstMove: t.firstMove } : {}) }, idx);
        if (e.stato !== 'completo' || !e.tree) throw new Error(`fascia ${level}: albero non completo nei dati pubblicati (${e.stato})`);
        // L'albero del file per fascia deve essere quello che i dati pubblicati danno (vale anche per le fasce extra).
        const salvato = per.get(level)!.tree;
        if (jsonStabile(salvato) !== jsonStabile(e.tree)) ko(`albero della fascia ${level} (${per.get(level)!.file}) diverso da quello ricostruito dai dati pubblicati`);
        perFascia.push(e.tree);
      }
      const giusto = unioneAttesa(perFascia);
      if (giusto.errori.length > 0) throw new Error(giusto.errori.slice(0, 2).join('; '));
      const popularity = popolaritaIndip(t.color, linea, idx.posizioni);
      if (popularity === undefined) throw new Error('popolarità non calcolabile dai dati pubblicati');
      const albero: Obj = {
        id: giusto.id, color: giusto.color, bands: giusto.bands,
        ...(giusto.key !== undefined ? { key: giusto.key } : {}),
        ...(giusto.label !== undefined ? { label: giusto.label } : {}),
        ...(giusto.firstMove !== undefined ? { firstMove: giusto.firstMove } : {}),
        params: giusto.params, metrics: { ...giusto.metrics, popularity },
      };
      const motivi = [...differenzeTop(t as unknown as Obj, albero), ...confrontaUnione(t as unknown as Obj, { ...giusto, nodes: giusto.nodes }), ...controllaFreqTutti(t as unknown as Obj, idx.posizioni)];
      if (motivi.length > 0) ko(motivi.slice(0, 3).join('; ') + (motivi.length > 3 ? `; e altri ${motivi.length - 3}` : ''));
      voci.push({
        id: giusto.id, src: String(u.src), color: t.color, key: giusto.key!, bands: attese,
        ...(nomiIt.get(giusto.key!) !== undefined ? { nameIt: nomiIt.get(giusto.key!) } : {}),
        ...(giusto.label !== undefined ? { label: giusto.label } : {}),
        ...(giusto.firstMove !== undefined ? { firstMove: giusto.firstMove } : {}),
        metrics: { solidityCp: giusto.metrics.solidityCp, popularity, positions: giusto.metrics.positions }, keyLine: linea,
        mie: mieMosse(giusto.nodes),
      });
    } catch (e) {
      ko(`ricostruzione non possibile: ${(e as Error).message}`);
    }
  }
  for (const c of conflittiTraColori(uniti.map((u) => u.tree)).slice(0, 10)) scarto('public/data/rep/', c.id, c.motivo);

  if (voci.length === uniti.length) {
    const giusto = indiceAtteso(voci);
    for (const campo of ['trees', 'proposals'] as const) {
      const letti = lista(indice.valore[campo]).filter(isObj);
      const attesi = giusto[campo];
      const mappa = new Map(letti.map((x) => [String(x['id']), x] as const));
      for (const a of attesi) {
        const id = String(a['id']);
        if (!mappa.has(id)) scarto(indice.file, id, `voce ricalcolata assente dall'indice (${campo})`);
        else if (forma(mappa.get(id)) !== forma(a)) scarto(indice.file, id, `voce dell'indice diversa da quella ricalcolata (${campo})`);
      }
      const idAttesi = new Set(attesi.map((a) => String(a['id'])));
      for (const id of mappa.keys()) if (!idAttesi.has(id)) scarto(indice.file, id, `voce dell'indice che il ricalcolo non dà (${campo})`);
      if (forma(letti.map((x) => x['id'])) !== forma(attesi.map((x) => x['id']))) scarto(indice.file, campo, `ordine o numero delle voci diverso da quello ricalcolato (${campo})`);
    }
  }
  return uniti.length + lista(indice.valore['proposals']).length;
}
