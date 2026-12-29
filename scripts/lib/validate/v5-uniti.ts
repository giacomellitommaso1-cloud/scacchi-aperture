// V5, alberi uniti (SPEC_UNICA 5): ogni `rep/<id>.json.gz` si ricostruisce fascia per fascia con `buildTree` dai soli dati
// pubblicati, si unisce con `unisciAlberi` e si confronta nodo per nodo; indice e proposte si ricalcolano con la regola della
// sezione 2. In più: una sola mia mossa per posizione, `giro` mai decrescente lungo una linea, accordo con i file per fascia.
// `freqTutti` (V2-019) si ricalcola dalle statistiche di `pos/`.
import type { AlberoUnito, Level, LevelStats, RepertoireTree } from '../../../src/core/model';
import { FORMAT_VERSION } from '../../../src/core/model';
import { costruisciIndice, idSenzaFascia, keyLineOf, popolaritaSommata, unisciAlberi, voceUnita } from '../../../src/core/repertoire';
import type { VoceUnita } from '../../../src/core/repertoire';
import { conFrequenzeTutti } from '../pesi';
import { jsonStabile } from '../segreti';
import { tipoDi } from './file-tipi';
import type { Indice } from './indice';
import { ricostruisciAlbero } from './ricostruzione';
import type { Contesto } from './tipi';
import { accorcia } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const forma = (v: unknown): string => (v === undefined ? 'assente' : jsonStabile(v).trim());

/** Differenze tra l'albero del file e quello ricalcolato. */
function differenze(file: AlberoUnito, giusto: AlberoUnito): string[] {
  const out: string[] = [];
  const f = file as unknown as Obj, g = giusto as unknown as Obj;
  for (const c of [...new Set([...Object.keys(f), ...Object.keys(g)])].sort()) {
    if (c !== 'nodes' && forma(f[c]) !== forma(g[c])) out.push(`${c} diverso da quello ricalcolato (${accorcia(forma(f[c]), 60)} invece di ${accorcia(forma(g[c]), 60)})`);
  }
  if (file.nodes.length !== giusto.nodes.length) out.push(`numero di nodi diverso (nel file ${file.nodes.length}, ricalcolati ${giusto.nodes.length})`);
  else {
    file.nodes.forEach((n, i) => {
      if (forma(n) !== forma(giusto.nodes[i])) out.push(`nodo ${i} diverso da quello ricalcolato`);
    });
  }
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

export async function controllaUniti(ctx: Contesto, idx: Indice, scarto: (file: string, id: string, motivo: string) => void): Promise<number> {
  const diFascia: { file: string; tree: Obj; livello: number }[] = [];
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
  if (!indice && uniti.length === 0) return 0;
  if (!indice) {
    scarto('public/data/rep/index.json.gz', 'index', 'alberi uniti senza indice');
    return 0;
  }

  // Ogni albero dei file per fascia sta nell'albero unito della sua apertura, con quella fascia.
  const perId = new Map(uniti.map((u) => [u.tree.id, u.tree] as const));
  for (const d of diFascia) {
    const id = idSenzaFascia(String(d.tree['id']));
    if (!perId.get(id)?.bands.includes(d.livello as Level)) scarto(d.file, String(d.tree['id']), `manca la fascia ${d.livello} nell'albero unito ${id}`);
  }

  const voci: VoceUnita[] = [];
  const nomiIt = new Map(idx.elencoAperture.flatMap((a) => (a.nameIt ? [[a.name, a.nameIt] as const] : [])));
  for (const u of uniti) {
    const t = u.tree;
    const ko = (motivo: string): void => scarto(u.file, t.id, motivo);
    if (!u.file.endsWith(`/${t.id}.json.gz`)) ko('il nome del file non è l\'id dell\'albero');
    for (const m of coerenzaAlbero(t).slice(0, 3)) ko(m);
    const linea = typeof t.key === 'string' ? keyLineOf(idx.elencoAperture, t.key, t.color, t.firstMove) : undefined;
    if (!linea) { ko('chiave non nelle aperture pubblicate: albero non ricostruibile'); continue; }
    try {
      const perFascia: RepertoireTree[] = [];
      for (const level of t.bands) {
        const e = await ricostruisciAlbero({ color: t.color, level, key: t.key!, keyLine: linea, ...(t.firstMove !== undefined ? { firstMove: t.firstMove } : {}) }, idx);
        if (e.stato !== 'completo' || !e.tree) throw new Error(`fascia ${level}: albero non completo nei dati pubblicati (${e.stato})`);
        perFascia.push(e.tree);
      }
      const giusto = unisciAlberi(perFascia);
      const popularity = popolaritaSommata(t.color, linea, (k, l): LevelStats | undefined => idx.posizioni.get(k)?.stats?.[l]);
      if (popularity === undefined) throw new Error('popolarità non calcolabile dai dati pubblicati');
      giusto.metrics = { ...giusto.metrics, popularity };
      const motivi = differenze(t, conFrequenzeTutti(giusto, idx.posizioni));
      if (motivi.length > 0) ko(motivi.slice(0, 3).join('; '));
      voci.push(voceUnita(giusto, String(u.src), linea, nomiIt.get(giusto.key!)));
    } catch (e) {
      ko(`ricostruzione non possibile: ${(e as Error).message}`);
    }
  }
  for (const c of conflittiTraColori(uniti.map((u) => u.tree)).slice(0, 10)) scarto('public/data/rep/', c.id, c.motivo);

  if (voci.length === uniti.length) {
    const giusto = costruisciIndice(voci, FORMAT_VERSION);
    for (const campo of ['trees', 'proposals'] as const) {
      const letti = lista(indice.valore[campo]).filter(isObj);
      const attesi = giusto[campo] as unknown as Obj[];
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
