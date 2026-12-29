// V8: piani (SPEC 6, V8; SPEC 3.7). Per ogni scheda "Obiettivo e piani" (`public/data/piani.json.gz`):
//  - i fatti (linea più giocata, spinte di pedone, arrocco, case dei pezzi leggeri, struttura dei pedoni) si RICALCOLANO con
//    `calcolaFattiPiano` (core/plans) dal file dei conteggi dei Maestri `data/riferimento/masters-piani.json.gz`, con
//    `fornitoreDaFile` (lo stesso lettore di data:piani). La struttura dei pedoni viene da `strutturaPedoni` (V1-067), dentro i fatti.
//    Un fatto che non si ricalcola, o che non coincide con quello della scheda, è uno scarto. L'arrocco è `null` se e solo se
//    non è calcolabile (scheda parziale); `castlingReach` è la quota coperta dai nodi dell'orizzonte, presente solo con l'arrocco;
//  - la spiegazione e l'`id` si RIGENERANO con `costruisciScheda` + `escludiIdDoppi` (le stesse funzioni di data:piani) da conteggi,
//    valutazioni pubblicate, nomi del file dei conteggi e lessico: `explanation.pos` è `key`, la linea `[[l:P:…]]` è `mainLine`;
//  - la fonte è `lichess-masters`; la data del registro delle fonti è quella del file dei conteggi;
//  - le valutazioni della posizione della chiave e della fine della linea coincidono con quelle dei dati pubblicati;
//  - la linea più giocata e le mosse citate si ricontrollano con codice proprio (`piani-indipendente.ts`, V2-020 a.5).
// Se il file dei conteggi manca: in modalità severa ogni scheda è uno scarto; con `--locale` è un avviso (esito non definitivo).
import { loadLexicon } from '../../../src/core/explain';
import type { Lexicon } from '../../../src/core/explain';
import type { EsitoFattiPiano, FattiPiano } from '../../../src/core/plans';
import { PARAMETRI_PIANI, calcolaFattiPiano } from '../../../src/core/plans';
import type { Evaluation, PlanRecord, PositionRecord } from '../../../src/core/model';
import { controllaFileMasters, costruisciScheda, escludiIdDoppi, fornitoreDaFile, idBasePiano, ID_FONTE_MASTERS } from '../piani';
import type { FileMastersPiani } from '../piani';
import { jsonStabile } from '../segreti';
import { chiaveValida, fenDaChiave } from './legalita';
import { controllaPianoIndipendente } from './piani-indipendente';
import { tipoDi } from './file-tipi';
import { indiceDi } from './indice';
import { LESSICO_FILE } from './v6-spiegazioni';
import type { Indice } from './indice';
import type { Contesto, ControlloAsincrono, EsitoControllo, Scarto } from './tipi';
import { accorcia } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** File dei conteggi dei Maestri: nel repository, mai in `public/`. Da qui si ricalcolano i fatti. */
export const RIFERIMENTO_PIANI = 'data/riferimento/masters-piani.json.gz';

/** Forma confrontabile di una valutazione: fonte, profondità, multipv e linee. */
function formaValutazione(e: Obj): string {
  return JSON.stringify({ src: e['src'], depth: e['depth'], multipv: e['multipv'], pvs: e['pvs'] });
}

/** Confronto di una valutazione del piano con quella dei dati pubblicati. Motivi (vuoto = uguale). */
export function confrontaValutazione(rec: PositionRecord | undefined, valutazione: Obj, etichetta: string): string[] {
  if (!rec) return [`${etichetta}: posizione assente dai dati, non confermata`];
  const dati = rec.eval as Evaluation | undefined;
  if (!dati) return [`${etichetta}: nessuna valutazione nei dati, non confermata`];
  if (formaValutazione(dati as unknown as Obj) !== formaValutazione(valutazione)) return [`${etichetta} diversa da quella dei dati pubblicati`];
  return [];
}

export type LetturaRiferimento =
  | { ok: true; file: FileMastersPiani }
  | { ok: false; assente: boolean; motivo: string };

/** Legge e controlla il file dei conteggi. Assente e rovinato sono due casi diversi. */
export function leggiRiferimento(ctx: Contesto): LetturaRiferimento {
  if (!ctx.esiste(RIFERIMENTO_PIANI)) return { ok: false, assente: true, motivo: 'file assente' };
  const l = ctx.leggiJson(RIFERIMENTO_PIANI);
  if (!l.ok) return { ok: false, assente: false, motivo: l.motivo };
  const errori = controllaFileMasters(l.valore);
  if (errori.length > 0) return { ok: false, assente: false, motivo: errori.slice(0, 3).join('; ') };
  return { ok: true, file: l.valore as FileMastersPiani };
}

/** Fonte e data: `lichess-masters` nel piano, e lo stesso registro e la stessa data del file dei conteggi. Motivi (vuoto = ok). */
export function controllaFonte(pl: Obj, rif: FileMastersPiani, registro: Contesto['registro']): string[] {
  const motivi: string[] = [];
  const src = pl['src'];
  if (!Array.isArray(src) || !src.includes(ID_FONTE_MASTERS)) motivi.push(`fonte ${ID_FONTE_MASTERS} assente dal piano`);
  const reg = registro[ID_FONTE_MASTERS];
  if (reg === undefined) motivi.push(`fonte ${ID_FONTE_MASTERS} assente dal registro: data non verificabile`);
  else {
    if (reg.kind !== ID_FONTE_MASTERS) motivi.push(`tipo della fonte ${ID_FONTE_MASTERS} sbagliato nel registro ("${accorcia(reg.kind, 30)}")`);
    if (reg.retrievedAt !== rif.fonte.retrievedAt) {
      motivi.push(`data della fonte ${ID_FONTE_MASTERS} diversa (registro ${accorcia(reg.retrievedAt, 30)}, file dei conteggi ${accorcia(rif.fonte.retrievedAt, 30)})`);
    }
  }
  return motivi;
}

/**
 * Confronto dei fatti della scheda con quelli ricalcolati: linea, spinte, arrocco, case dei pezzi leggeri e struttura dei pedoni.
 * Il confronto è sul JSON intero (nessun troncamento). Motivi (vuoto = coincidono).
 */
export function confrontaFatti(pl: Obj, fatti: FattiPiano): string[] {
  const motivi: string[] = [];
  const attesi: [string, unknown, string][] = [
    ['mainLine', fatti.mainLine, 'linea più giocata'],
    ['pawnPushes', fatti.pawnPushes, 'spinte di pedone'],
    ['pieceSquares', fatti.pieceSquares, 'case dei pezzi leggeri'],
  ];
  for (const [campo, atteso, nome] of attesi) {
    if (jsonStabile(pl[campo]) !== jsonStabile(atteso)) motivi.push(`${nome} diversa da quella ricalcolata dai conteggi dei Maestri`);
  }
  // Arrocco: `null` (dato non disponibile) solo se davvero non è calcolabile; se lo è, le quote devono coincidere.
  if (fatti.castling === null) {
    if (pl['castling'] !== null) motivi.push('arrocco presente ma non calcolabile dai conteggi dei Maestri (deve essere null)');
  } else if (pl['castling'] === null) motivi.push('arrocco segnato non disponibile ma calcolabile dai conteggi dei Maestri');
  else if (jsonStabile(pl['castling']) !== jsonStabile(fatti.castling)) motivi.push('arrocco diversa da quella ricalcolata dai conteggi dei Maestri');
  const coperte = fatti.castling === null ? undefined : fatti.castlingHorizon.reach;
  if (pl['castlingReach'] !== coperte) motivi.push(`castlingReach ${String(pl['castlingReach'])} diverso da quello ricalcolato (${String(coperte)})`);
  const s = fatti.structure;
  const strutturaAttesa = { centralPawns: s.centralPawns, openFiles: s.openFiles, halfOpenFiles: s.halfOpenFiles, isolated: s.isolated, doubled: s.doubled, passed: s.passed };
  if (jsonStabile(pl['structure']) !== jsonStabile(strutturaAttesa)) motivi.push('struttura dei pedoni diversa da quella ricalcolata (V1-067)');
  return motivi;
}

/**
 * La scheda attesa per `chiave`, come la pubblicherebbe data:piani: si ricostruiscono tutte le chiavi concluse con lo stesso
 * `id` di partenza, così il suffisso dei doppioni torna uguale.
 */
export async function schedaAttesa(
  chiave: string, rif: FileMastersPiani, idx: Indice, lessico: Lexicon, fornitore: ReturnType<typeof fornitoreDaFile>,
): Promise<{ ok: true; piano: PlanRecord } | { ok: false; motivo: string }> {
  const voce = rif.chiavi.find((c) => c.key === chiave);
  if (!voce || voce.nomi.length === 0) return { ok: false, motivo: 'la chiave non è nel file dei conteggi: id non verificabile' };
  const base = idBasePiano(voce.nomi);
  const candidate: PlanRecord[] = [];
  let motivo = 'id condiviso con altre chiavi: la scheda non si pubblica';
  for (const c of rif.chiavi) {
    if (c.nomi.length === 0 || idBasePiano(c.nomi) !== base) continue;
    const e = await calcolaFattiPiano(fenDaChiave(c.key), fornitore);
    if (e.stato !== 'completo') continue;
    const valutazioni = new Map<string, Evaluation>();
    for (const k of [c.key, e.fatti.mainLineEnd]) {
      const v = idx.posizioni.get(k)?.eval as Evaluation | undefined;
      if (v) valutazioni.set(k, v);
    }
    const r = costruisciScheda({ key: c.key, fen: fenDaChiave(c.key), nomi: c.nomi, livelli: [] }, e.fatti, valutazioni, lessico);
    if (r.ok) candidate.push(r.piano);
    else if (c.key === chiave) motivo = r.motivo;
  }
  const piano = escludiIdDoppi(candidate).piani.find((p) => p.key === chiave);
  return piano ? { ok: true, piano } : { ok: false, motivo };
}

/** Spiegazione e `id` della scheda contro quelli rigenerati. Motivi (vuoto = coincidono). */
export function confrontaTesto(pl: Obj, attesa: PlanRecord): string[] {
  const motivi: string[] = [];
  if (pl['id'] !== attesa.id) motivi.push(`id «${accorcia(String(pl['id']), 80)}» diverso da quello rigenerato «${attesa.id}»`);
  const x = isObj(pl['explanation']) ? pl['explanation'] : {};
  if (x['pos'] !== pl['key']) motivi.push('explanation.pos non è la posizione della chiave');
  const testi = `${String(x['base'])} ${String(x['deep'])}`;
  for (const [, mosse] of testi.matchAll(/\[\[l:P:([^\]]+)\]\]/g)) {
    if (mosse !== lista(pl['mainLine']).join(' ')) { motivi.push('la linea [[l:P:…]] del testo non è la linea più giocata'); break; }
  }
  if (jsonStabile(x) !== jsonStabile(attesa.explanation)) motivi.push('spiegazione diversa da quella rigenerata dai dati');
  return motivi;
}

/** Motivi di una scheda (vuoto = corretta): fonte, fatti ricalcolati, valutazioni, spiegazione e id. */
export async function controllaPiano(
  pl: Obj, rif: FileMastersPiani, registro: Contesto['registro'], idx: Indice, lessico: Lexicon, fornitore: ReturnType<typeof fornitoreDaFile> = fornitoreDaFile(rif),
): Promise<string[]> {
  const chiave = pl['key'];
  if (typeof chiave !== 'string' || !chiaveValida(chiave)) return ['chiave della posizione mancante o non normalizzata'];
  const motivi = controllaFonte(pl, rif, registro);
  // Linea più giocata e mosse citate, con codice proprio (V2-020 a.5): prima del ricalcolo, che non ne dipende.
  motivi.push(...controllaPianoIndipendente(pl, rif));
  let esito: EsitoFattiPiano;
  try {
    esito = await calcolaFattiPiano(fenDaChiave(chiave), fornitore);
  } catch (e) {
    return [...motivi, `ricalcolo dei fatti non possibile: ${(e as Error).message}`];
  }
  if (esito.stato === 'non-disponibile') {
    return [...motivi, `fatti non ricalcolabili: ${esito.partite} partite dei Maestri, il minimo è ${PARAMETRI_PIANI.minGamesPosition}`];
  }
  if (esito.stato === 'incompleto') return [...motivi, `fatti non ricalcolabili: ${esito.mancanti.length} posizioni assenti dal file dei conteggi`];
  motivi.push(...confrontaFatti(pl, esito.fatti));
  if (isObj(pl['evalKey'])) motivi.push(...confrontaValutazione(idx.posizioni.get(chiave), pl['evalKey'], 'valutazione della posizione della chiave'));
  if (isObj(pl['evalEnd'])) motivi.push(...confrontaValutazione(idx.posizioni.get(esito.fatti.mainLineEnd), pl['evalEnd'], 'valutazione della fine della linea'));
  const attesa = await schedaAttesa(chiave, rif, idx, lessico, fornitore);
  if (attesa.ok) motivi.push(...confrontaTesto(pl, attesa.piano));
  else motivi.push(`spiegazione e id non rigenerabili: ${attesa.motivo}`);
  return motivi;
}

export const v8Piani: ControlloAsincrono = {
  id: 'V8',
  nome: 'Obiettivo e piani',
  async esegui(ctx: Contesto): Promise<EsitoControllo> {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const idx = indiceDi(ctx);

    // Tutti i piani, con il file in cui stanno (per il nome del file negli scarti).
    const piani: { rel: string; id: string; pl: Obj }[] = [];
    for (const rel of ctx.file) {
      if (tipoDi(rel)?.nome !== 'piani') continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      for (const [i, pl] of lista(isObj(l.valore) ? l.valore['plans'] : undefined).entries()) {
        controllati++;
        if (!isObj(pl)) {
          scarti.push({ file: rel, id: `#${i}`, tipo: 'piano', motivo: 'la scheda non è un oggetto' });
          continue;
        }
        piani.push({ rel, id: typeof pl['id'] === 'string' ? pl['id'] : `#${i}`, pl });
      }
    }
    if (piani.length === 0) return { id: 'V8', nome: 'Obiettivo e piani', controllati, scarti, avvisi };

    const rif = leggiRiferimento(ctx);
    if (!rif.ok) {
      if (rif.assente && ctx.locale) {
        avvisi.push(`file dei conteggi dei Maestri assente (${RIFERIMENTO_PIANI}): fatti dei piani non controllati (solo --locale)`);
      } else {
        const motivo = rif.assente ? 'file assente' : `file non valido (${rif.motivo})`;
        for (const p of piani) scarti.push({ file: p.rel, id: p.id, tipo: 'piano', motivo: `file dei conteggi dei Maestri ${motivo} (${RIFERIMENTO_PIANI}): i fatti non si possono ricalcolare` });
      }
      return { id: 'V8', nome: 'Obiettivo e piani', controllati, scarti, avvisi };
    }

    let lessico: Lexicon;
    try {
      const l = ctx.leggiJson(LESSICO_FILE);
      if (!l.ok) throw new Error(l.motivo);
      lessico = loadLexicon(l.valore, { sources: ctx.registro });
    } catch (e) {
      for (const p of piani) scarti.push({ file: p.rel, id: p.id, tipo: 'piano', motivo: accorcia(`lessico dei giudizi non leggibile: la spiegazione non si può rigenerare (${(e as Error).message})`, 400) });
      return { id: 'V8', nome: 'Obiettivo e piani', controllati, scarti, avvisi };
    }
    const fornitore = fornitoreDaFile(rif.file);
    for (const p of piani) {
      const motivi = await controllaPiano(p.pl, rif.file, ctx.registro, idx, lessico, fornitore);
      if (motivi.length > 0) scarti.push({ file: p.rel, id: p.id, tipo: 'piano', motivo: accorcia(motivi.slice(0, 3).join('; '), 400) });
    }
    return { id: 'V8', nome: 'Obiettivo e piani', controllati, scarti, avvisi };
  },
};
