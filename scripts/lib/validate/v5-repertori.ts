// V5: repertori (SPEC 6, V5). Ogni albero in `public/data/rep/<livello>.json.gz` si ricostruisce con `core/repertoire`
// dai soli dati pubblicati (posizioni, aperture), e si confronta con il file: nodo per nodo (per percorso di mosse),
// poi le metriche e le proposte. Parametri: quelli predefiniti del file pubblicato (tolleranza 30, mosse 20).
import { MAX_MOVES, MIN_PROPOSALS_PER_COLOR_LEVEL, SYSTEM_INDEX_MIN, TOLERANCE_CP } from '../../../src/core/params';
import type { Level } from '../../../src/core/model';
import { motivoChiave } from './legalita';
import { idVoce, tipoDi } from './file-tipi';
import { indiceDi } from './indice';
import { ricostruisci } from './ricostruzione';
import type { Ricostruito } from './ricostruzione';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { accorcia } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const etichetta = (percorso: string): string => (percorso === '' ? 'radice' : `"${accorcia(percorso, 60)}"`);

function riassumi(motivi: string[]): string {
  const primi = motivi.slice(0, 3).join('; ');
  return motivi.length > 3 ? `${primi}; e altri ${motivi.length - 3}` : primi;
}

/** Prima mossa del Bianco che porta alla chiave dell'albero, dalle aperture pubblicate; `undefined` se non si ricava. */
export function primaMossaBianco(albero: Obj, idx: ReturnType<typeof indiceDi>): string | undefined {
  const chiave = albero['key'];
  if (typeof chiave !== 'string') return undefined;
  return idx.storia.get(chiave)?.[0];
}

/**
 * Percorso di ogni nodo del file (le mosse dalla radice). Il padre deve precedere il figlio, ogni figlio ha `via`,
 * e nessun percorso si ripete: altrimenti il file non si può confrontare.
 */
export function percorsiDi(nodi: Obj[]): { percorsi: string[]; errore?: string } {
  if (nodi.length === 0) return { percorsi: [], errore: 'albero senza nodi' };
  const out: string[] = [];
  for (const [i, n] of nodi.entries()) {
    if (i === 0) {
      if (n['parent'] !== undefined) return { percorsi: [], errore: 'il primo nodo ha un padre' };
      out.push('');
      continue;
    }
    const p = n['parent'];
    if (typeof p !== 'number' || !Number.isInteger(p) || p < 0 || p >= i) return { percorsi: [], errore: `nodo ${i}: padre non valido` };
    if (typeof n['via'] !== 'string') return { percorsi: [], errore: `nodo ${i}: mossa "via" mancante` };
    const padre = out[p] ?? '';
    out.push(padre === '' ? n['via'] : `${padre} ${n['via']}`);
  }
  if (new Set(out).size !== out.length) return { percorsi: [], errore: 'due nodi con la stessa sequenza di mosse' };
  return { percorsi: out };
}

/** Forma confrontabile di un nodo (file o ricalcolo): campi nell'ordine della SPEC, arrotondati a 9 decimali. */
function forma(n: Obj): Obj {
  const r9 = (x: unknown): unknown => (typeof x === 'number' ? Math.round(x * 1e9) / 1e9 : x);
  const opp = lista(n['opp']).filter(isObj)
    .map((o) => ({ uci: o['uci'], freq: r9(o['freq']), games: o['games'], cls: o['cls'], why: lista(o['why']).map(String).sort(), ext: o['ext'] === true }))
    .sort((a, b) => (a.uci as string) < (b.uci as string) ? -1 : (a.uci as string) > (b.uci as string) ? 1 : 0);
  const exc = lista(n['excluded']).filter(isObj)
    .map((x) => ({ uci: x['uci'], freq: r9(x['freq']), reason: x['reason'] }))
    .sort((a, b) => (a.uci as string) < (b.uci as string) ? -1 : (a.uci as string) > (b.uci as string) ? 1 : 0);
  return {
    key: n['key'], ply: n['ply'], reach: r9(n['reach']), main: n['main'] === true,
    my: isObj(n['my']) ? { uci: n['my']['uci'], rule: n['my']['rule'] } : undefined,
    opp: opp.length > 0 ? opp : undefined,
    excluded: exc.length > 0 ? exc : undefined,
    leaf: n['leaf'],
  };
}

/** Confronto di un nodo: elenco dei campi diversi (vuoto = uguale). */
function differenze(file: Obj, calcolato: Obj): string[] {
  const a = forma(file);
  const b = forma(calcolato);
  const out: string[] = [];
  for (const campo of ['key', 'ply', 'reach', 'main', 'my', 'opp', 'excluded', 'leaf'] as const) {
    const x = JSON.stringify(a[campo]);
    const y = JSON.stringify(b[campo]);
    if (x !== y) out.push(`${campo} diverso (nel file ${accorcia(x ?? 'assente', 80)}, ricalcolato ${accorcia(y ?? 'assente', 80)})`);
  }
  return out;
}

/** Motivi per cui un albero non torna con i dati pubblicati (vuoto = corretto). */
function verificaAlbero(albero: Obj, livello: number, idx: ReturnType<typeof indiceDi>): string[] {
  const motivi: string[] = [];
  const colore = albero['color'];
  if (colore !== 'w' && colore !== 'b') return ['colore non valido'];
  if (albero['level'] !== livello) motivi.push('livello dell\'albero diverso da quello del file');
  const p = isObj(albero['params']) ? albero['params'] : {};
  if (p['toleranceCp'] !== TOLERANCE_CP.default) motivi.push(`tolleranza ${String(p['toleranceCp'])} diversa da quella predefinita del file pubblicato (${TOLERANCE_CP.default})`);
  if (p['maxMoves'] !== MAX_MOVES.default) motivi.push(`mosse massime ${String(p['maxMoves'])} diverse da quelle predefinite del file pubblicato (${MAX_MOVES.default})`);
  if (typeof albero['key'] !== 'string') return [...motivi, 'albero senza chiave: la ricostruzione e le metriche richiedono la chiave'];
  const mk = motivoChiave(albero['key']);
  if (mk !== undefined) return [...motivi, mk];

  const nodiFile = lista(albero['nodes']).filter(isObj);
  const { percorsi, errore } = percorsiDi(nodiFile);
  if (errore !== undefined) return [...motivi, errore];

  // Scelte dell'utente (regola 2) come stanno nel file: la scelta non si ricava dai dati.
  const scelte = new Map<string, string>();
  nodiFile.forEach((n, i) => {
    const m = n['my'];
    if (isObj(m) && m['rule'] === 'scelta' && typeof m['uci'] === 'string') scelte.set(percorsi[i]!, m['uci']);
  });

  const r: Ricostruito = ricostruisci({
    color: colore, level: livello as Level, key: albero['key'], maxMoves: MAX_MOVES.default, toleranceCp: TOLERANCE_CP.default,
    posizioni: idx.posizioni, storia: idx.storia, scelte,
  });
  motivi.push(...r.errori);

  const perPercorso = new Map<string, Obj>();
  nodiFile.forEach((n, i) => perPercorso.set(percorsi[i]!, n));
  const calcolati = new Map<string, Obj>();
  r.percorsi.forEach((pc, i) => calcolati.set(pc, r.nodi[i] as unknown as Obj));
  for (const pc of calcolati.keys()) if (!perPercorso.has(pc)) motivi.push(`nodo ${etichetta(pc)} mancante nel file`);
  for (const pc of perPercorso.keys()) if (!calcolati.has(pc)) motivi.push(`nodo ${etichetta(pc)} non previsto dai dati`);
  for (const [pc, nFile] of perPercorso) {
    const nCalc = calcolati.get(pc);
    if (!nCalc) continue;
    for (const d of differenze(nFile, nCalc)) motivi.push(`nodo ${etichetta(pc)}: ${d}`);
  }

  // Metriche (3.6.4): ricalcolate con core/repertoire sull'albero ricostruito.
  if (!r.metriche) {
    motivi.push('metriche non calcolabili con i dati pubblicati');
  } else {
    const mf = isObj(albero['metrics']) ? albero['metrics'] : {};
    for (const c of ['solidityCp', 'popularity', 'theoryLoad', 'coverage5', 'S', 'T'] as const) {
      const attesa = r.metriche[c];
      const trovata = mf[c];
      if (typeof trovata !== 'number' || Math.abs(trovata - attesa) > 1e-6) motivi.push(`metrica ${c}: nel file ${String(trovata)}, ricalcolata ${attesa}`);
    }
  }
  return motivi;
}

export const v5Repertori: Controllo = {
  id: 'V5',
  nome: 'Repertori (ricostruzione)',
  esegui(ctx: Contesto): EsitoControllo {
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
      alberi.forEach((albero, i) => {
        controllati++;
        const id = idVoce(albero, i);
        const motivi = verificaAlbero(albero, livello, idx);
        if (motivi.length > 0) scarto(rel, id, riassumi(motivi));
      });

      // Proposte: l'albero deve esistere, la categoria deve corrispondere all'indice S, e il minimo vale per colore (sotto).
      // Il minimo per colore vale sempre, anche se il file non ha alberi di quel colore.
      const perId = new Map(alberi.map((a) => [a['id'], a] as const));
      const perColore = new Map<string, number>([['w', 0], ['b', 0]]);
      // Per il Nero: prime mosse del Bianco previste dagli alberi del Nero (SPEC 3.6.5: minimo per ciascuna).
      const perPrimaMossa = new Map<string, number>();
      alberi.forEach((a, i) => {
        if (a['color'] !== 'b' || typeof a['key'] !== 'string') return;
        const pm = primaMossaBianco(a, idx);
        if (pm === undefined) scarto(rel, idVoce(a, i), 'prima mossa del Bianco non ricavabile: la chiave dell\'albero non è nelle aperture pubblicate');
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
        if (pr['category'] === 'sistema' && s < SYSTEM_INDEX_MIN) scarto(rel, id, `categoria "sistema" ma indice S ${s} sotto ${SYSTEM_INDEX_MIN}`);
        else if (pr['category'] === 'classica-tattica' && s >= SYSTEM_INDEX_MIN) scarto(rel, id, `categoria "classica-tattica" ma indice S ${s} da ${SYSTEM_INDEX_MIN} in su`);
        else if (pr['category'] !== 'sistema' && pr['category'] !== 'classica-tattica') scarto(rel, id, `categoria "${String(pr['category'])}" non ammessa`);
        const colore = String(albero['color']);
        perColore.set(colore, (perColore.get(colore) ?? 0) + 1);
        if (colore === 'b') {
          const pm = primaMossaBianco(albero, idx);
          if (pm !== undefined) perPrimaMossa.set(pm, (perPrimaMossa.get(pm) ?? 0) + 1);
        }
      });
      for (const colore of ['w', 'b'] as const) {
        const n = perColore.get(colore) ?? 0;
        if (n < MIN_PROPOSALS_PER_COLOR_LEVEL) scarto(rel, `colore ${colore}`, `${n} proposte per il colore ${colore}: il minimo è ${MIN_PROPOSALS_PER_COLOR_LEVEL}`);
      }
      for (const [pm, n] of perPrimaMossa) {
        if (n < MIN_PROPOSALS_PER_COLOR_LEVEL) scarto(rel, `colore b, prima mossa ${pm}`, `${n} proposte per il Nero dopo la prima mossa del Bianco ${pm}: il minimo è ${MIN_PROPOSALS_PER_COLOR_LEVEL}`);
      }
    }
    return { id: 'V5', nome: 'Repertori (ricostruzione)', controllati, scarti, avvisi };
  },
};
