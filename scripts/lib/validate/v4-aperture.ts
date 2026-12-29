// V4: aperture (SPEC 6, V4). Ogni riga di `public/data/openings.json.gz` ha mosse legali che portano alla chiave salvata
// (controllo spostato qui da V3), un nome coerente con la famiglia, e, se ha un nome italiano, quello del glossario.
// Il confronto con l'archivio `chess-openings` è fatto da V10 sul glossario; qui il nome è quello del file pubblicato.
import { positionKey } from '../../../src/core/chess';
import { keyLineOf } from '../../../src/core/repertoire';
import type { Opening } from '../../../src/core/model';
import { accorcia, type Contesto, type Controllo, type EsitoControllo, type Scarto } from './tipi';
import { POSIZIONE_INIZIALE, sequenza } from './legalita';
import { leggiGlossario } from './glossario';
import { idVoce, tipoDi, vociDi } from './file-tipi';
import { indiceDi } from './indice';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/**
 * Mosse di un'apertura dalla posizione iniziale: legali, e la posizione raggiunta ha la chiave salvata. Motivi (vuoto = ok).
 * Nota: un `uci` vuoto è rifiutato da V1 (schema di `validateOpening`, `uci` con almeno una mossa), non da qui.
 */
export function controllaApertura(v: Obj): string[] {
  const uci = lista(v['uci']);
  const r = sequenza(POSIZIONE_INIZIALE, uci);
  if (!r.ok) return [r.motivo];
  const chiave = positionKey(r.fen);
  return chiave === v['key'] ? [] : [`la chiave salvata non coincide con la posizione raggiunta dalle mosse (${accorcia(chiave, 60)})`];
}

/**
 * Chiave di un albero (il nome della famiglia o della variante di primo livello, come in `chess-openings`): deve esistere
 * tra le aperture pubblicate, con la stessa regola di `keyLineOf` (usata da V5 e da `data:repertori`). Motivi (vuoto = ok).
 */
export function controllaChiaveAlbero(key: unknown, aperture: readonly Opening[], apertureLette: boolean): string[] {
  if (typeof key !== 'string' || key.trim() === '') return ['chiave dell\'albero mancante o vuota'];
  if (!apertureLette) return ['archivio delle aperture non leggibile: la chiave non si può verificare'];
  if (keyLineOf(aperture, key) === undefined) {
    return [`la chiave "${accorcia(key, 60)}" non è una famiglia né una variante di primo livello delle aperture pubblicate`];
  }
  return [];
}

/**
 * Popolarità per fascia (`pop`, V1-025): ricalcolata dalle statistiche pubblicate in `pos/`, dove quella posizione e quella
 * iniziale le hanno (sotto le soglie di scaricamento `pos/` non ne pubblica e il numero non si ricontrolla). Motivi (vuoto = ok).
 */
export function controllaPopolarita(v: Obj, su: number, posizioni: ReadonlyMap<string, { stats?: Partial<Record<number, { games: number }>> }>): string[] {
  const pop = v['pop'];
  if (!Array.isArray(pop)) return [];
  const radice = posizioni.get(positionKey(POSIZIONE_INIZIALE));
  const qui = typeof v['key'] === 'string' ? posizioni.get(v['key']) : undefined;
  return pop.flatMap((x, i) => {
    const tutte = radice?.stats?.[i + 1]?.games;
    const sue = qui?.stats?.[i + 1]?.games;
    if (tutte === undefined || sue === undefined || tutte <= 0) return [];
    const attesa = Math.round((sue / tutte) * su);
    return x === attesa ? [] : [`popolarità del livello ${i + 1}: ${String(x)}, dalle statistiche pubblicate risulta ${attesa}`];
  });
}

/**
 * Quante fasce (`pop`) risultano dal ricalcolo sulle statistiche di `pos/` e di quante fasce si è potuto ricalcolare.
 * Come `popolarita.ts`: il numero arrotondato su 10.000 è 0 quando la fascia è sotto lo 0,005%, e la pipeline lo omette
 * (`pop` e `popTot` assenti). Quindi un'apertura senza `pop` è falsa solo se il ricalcolo dà più di 0 in almeno una fascia.
 */
export function fasceRicalcolate(v: Obj, su: number, posizioni: ReadonlyMap<string, { stats?: Partial<Record<number, { games: number }>> }>): { ricalcolate: number; conPopolarita: number[] } {
  const radice = posizioni.get(positionKey(POSIZIONE_INIZIALE));
  const qui = typeof v['key'] === 'string' ? posizioni.get(v['key']) : undefined;
  const conPopolarita: number[] = [];
  let ricalcolate = 0;
  for (let l = 1; l <= 5; l++) {
    const tutte = radice?.stats?.[l]?.games;
    const sue = qui?.stats?.[l]?.games;
    if (tutte === undefined || sue === undefined || tutte <= 0) continue;
    ricalcolate++;
    const attesa = Math.round((sue / tutte) * su);
    if (attesa > 0) conPopolarita.push(l);
  }
  return { ricalcolate, conPopolarita };
}

/**
 * Popolarità unica (`popTot`, SPEC_UNICA 3): sulle partite sommate delle cinque fasce. Con tutte le statistiche in `pos/` si
 * ricalcola esatta; altrimenti deve stare tra la più bassa e la più alta delle fasce (è la loro media pesata). Motivi (vuoto = ok).
 */
export function controllaPopolaritaUnica(v: Obj, su: number, posizioni: ReadonlyMap<string, { stats?: Partial<Record<number, { games: number }>> }>): string[] {
  const pop = v['pop'], tot = v['popTot'];
  if (!Array.isArray(pop)) return tot === undefined ? [] : ['popolarità unica senza quella per fascia'];
  if (typeof tot !== 'number' || !Number.isInteger(tot)) return ['popolarità unica (popTot) mancante'];
  const radice = posizioni.get(positionKey(POSIZIONE_INIZIALE));
  const qui = typeof v['key'] === 'string' ? posizioni.get(v['key']) : undefined;
  const fasce = [1, 2, 3, 4, 5].map((l) => [qui?.stats?.[l]?.games, radice?.stats?.[l]?.games] as const);
  if (fasce.every(([a, b]) => a !== undefined && b !== undefined)) {
    const attesa = Math.round((fasce.reduce((n, [a]) => n + a!, 0) / fasce.reduce((n, [, b]) => n + b!, 0)) * su);
    return tot === attesa ? [] : [`popolarità unica: ${tot}, dalla somma delle fasce risulta ${attesa}`];
  }
  const numeri = pop.map(Number);
  return tot >= Math.min(...numeri) - 1 && tot <= Math.max(...numeri) + 1 ? [] : [`popolarità unica ${tot} fuori dai valori delle fasce (${numeri.join(', ')})`];
}

/** Nome, famiglia e nome italiano di un'apertura. Motivi (vuoto = ok). */
export function controllaNomi(v: Obj, italiano: ReadonlyMap<string, string>): string[] {
  const out: string[] = [];
  const nome = v['name'];
  const famiglia = v['family'];
  if (typeof nome !== 'string' || nome.trim() === '') out.push('nome mancante');
  if (typeof famiglia !== 'string' || famiglia.trim() === '') out.push('famiglia mancante');
  else if (typeof nome === 'string' && nome !== famiglia && !nome.startsWith(`${famiglia}: `)) {
    out.push(`il nome non inizia con la famiglia "${accorcia(famiglia, 40)}"`);
  }
  if (v['nameIt'] !== undefined) {
    const it = v['nameIt'];
    if (typeof it !== 'string') out.push('nome italiano non testuale');
    else if (typeof nome !== 'string') out.push('nome italiano presente ma il nome inglese manca');
    else {
      const attesa = italiano.get(nome);
      if (attesa === undefined) out.push(`nome italiano presente ma "${accorcia(nome, 60)}" non è nel glossario`);
      else if (attesa !== it) out.push(`nome italiano "${accorcia(it, 60)}" diverso da quello del glossario ("${accorcia(attesa, 60)}")`);
    }
  }
  return out;
}

export const v4Aperture: Controllo = {
  id: 'V4',
  nome: 'Aperture',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const scarto = (file: string, id: string, tipo: string, motivo: string): void => {
      scarti.push({ file, id, tipo, motivo });
    };
    const glossario = leggiGlossario(ctx);
    const italiano = new Map((glossario?.voci ?? []).map((v) => [v.en, v.it] as const));
    // Popolarità (V2-020 a.4): se `pos/` ha le statistiche della posizione iniziale per le cinque fasce e quelle dell'apertura,
    // `pop` e `popTot` devono esserci. Dove non si può ricontrollare (manca la scala, o `pos/` non ha l'apertura) si conta e si avvisa.
    const posizioni = indiceDi(ctx).posizioni;
    const radice = posizioni.get(positionKey(POSIZIONE_INIZIALE))?.stats;
    const radiceCompleta = [1, 2, 3, 4, 5].every((l) => (radice?.[l as 1]?.games ?? 0) > 0);
    let nonRicontrollate = 0;

    for (const rel of ctx.file) {
      if (tipoDi(rel)?.nome !== 'aperture') continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      const voci = vociDi(tipoDi(rel)!, l.valore).filter(isObj);
      const scala = isObj(l.valore) && isObj(l.valore['popularity']) ? Number(l.valore['popularity']['per']) : undefined;
      voci.forEach((voce, i) => {
        controllati++;
        const id = idVoce(voce, i);
        const legalita = controllaApertura(voce);
        if (legalita.length > 0) scarto(rel, id, 'legalita', legalita.slice(0, 3).join('; '));
        const nomi = controllaNomi(voce, italiano);
        if (nomi.length > 0) scarto(rel, id, 'nome', nomi.slice(0, 3).join('; '));
        const popolarita: string[] = scala === undefined ? (voce['pop'] === undefined && voce['popTot'] === undefined ? [] : ['popolarità senza scala e fonti nel file'])
          : [...controllaPopolarita(voce, scala, posizioni), ...controllaPopolaritaUnica(voce, scala, posizioni)];
        const chiave = typeof voce['key'] === 'string' ? voce['key'] : undefined;
        const posDati = chiave !== undefined && [1, 2, 3, 4, 5].some((l) => posizioni.get(chiave)?.stats?.[l as 1] !== undefined);
        // Senza `pop`/`popTot` è falso solo se il ricalcolo da `pos/` dà più di 0 in almeno una fascia (V2-020 a).
        if (radiceCompleta && posDati && scala !== undefined && (voce['pop'] === undefined || voce['popTot'] === undefined)) {
          const ric = fasceRicalcolate(voce, scala, posizioni);
          if (ric.conPopolarita.length > 0) {
            popolarita.push(`popolarità mancante (${voce['pop'] === undefined ? 'pop' : 'popTot'}): pos/ dà più di 0 nelle fasce ${ric.conPopolarita.join(', ')}`);
          }
        }
        if (!(radiceCompleta && posDati && scala !== undefined)) nonRicontrollate++;
        if (popolarita.length > 0) scarto(rel, id, 'popolarita', popolarita.slice(0, 3).join('; '));
      });
    }

    // Chiavi degli alberi dei repertori: ogni chiave è una famiglia o una variante di primo livello delle aperture pubblicate.
    // V5 ricostruisce l'albero con la stessa chiave: qui si dice perché un albero con chiave ignota non si può verificare.
    const idx = indiceDi(ctx);
    for (const rel of ctx.file) {
      const tipo = tipoDi(rel);
      if (tipo?.nome !== 'repertorio' && tipo?.nome !== 'repertorio-albero') continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      const alberi = vociDi(tipo, l.valore).filter(isObj);
      alberi.forEach((albero, i) => {
        controllati++;
        const motivi = controllaChiaveAlbero(albero['key'], idx.elencoAperture, idx.apertureLette);
        if (motivi.length > 0) scarto(rel, idVoce(albero, i), 'chiave-apertura', motivi.join('; '));
      });
    }
    if (nonRicontrollate > 0) avvisi.push(`popolarità non ricontrollata per ${nonRicontrollate} aperture (pos/ senza le statistiche della posizione iniziale per tutte le fasce, o senza quella dell'apertura)`);
    return { id: 'V4', nome: 'Aperture', controllati, scarti, avvisi };
  },
};
