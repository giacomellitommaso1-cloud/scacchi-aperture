// Test di V5 (repertori): alberi costruiti con `buildTree` sui dati di prova (inventati: nessun dato reale), poi un difetto alla volta.
// Nel file la `key` dell'albero è il nome dell'apertura (come in chess-openings), non una posizione.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import type { Evaluation, LevelStats, PositionRecord } from '../../../src/core/model';
import { SYSTEM_INDEX_MIN } from '../../../src/core/params';
import { keyLineOf } from '../../../src/core/repertoire';
import { ctxProva } from './contesto-prova';
import { confrontaAlbero, v5Repertori } from './v5-repertori';
import { indiceDi } from './indice';
import { CHIAVE_INIZIALE, ricostruisciAlbero } from './ricostruzione';

type Obj = Record<string, any>;
const dopo = (key: string, uci: string): string => positionKey(applicaUci(`${key} 0 1`, uci));

const E4 = dopo(CHIAVE_INIZIALE, 'e2e4'); // nero al tratto
const E4E5 = dopo(E4, 'e7e5'); // bianco al tratto: fine della linea della chiave "King's Pawn Game"
const E4E5G = dopo(E4E5, 'g1f3'); // nero al tratto
const E4E5F = dopo(E4E5, 'f1c4'); // nero al tratto

const ev = (mosse: [string, number][]): Evaluation => ({
  src: 'S3', depth: 20, multipv: mosse.length, pvs: mosse.map(([uci, cp]) => ({ moves: [uci], cp })),
});
const st = (games: number, mosse: [string, number][]): LevelStats => ({
  src: 'S2', games, white: 0, draws: 0, black: 0, otherGames: 0,
  moves: mosse.map(([uci, g]) => ({ uci, games: g, white: 0, draws: 0, black: 0 })),
});
const rec = (key: string, eval_?: Evaluation, stats?: Record<number, LevelStats>): PositionRecord => {
  const r: Obj = { key };
  if (eval_) r['eval'] = eval_;
  if (stats) r['stats'] = stats;
  return r as PositionRecord;
};

/** Dati di prova: la linea 1.e4 è quella di tutti gli alberi; 1.e4 e5 è la fine della linea della chiave del Nero. */
const POSIZIONI: PositionRecord[] = [
  rec(CHIAVE_INIZIALE, ev([['e2e4', 20], ['d2d4', 15], ['g1f3', 10]]), { 2: st(1000, [['e2e4', 600], ['d2d4', 400]]) }),
  rec(E4, ev([['e7e5', -20], ['c7c5', -25], ['e7e6', -30]]), { 2: st(1000, [['e7e5', 1000]]) }),
  rec(E4E5, ev([['g1f3', 20], ['f1c4', 10], ['b1c3', 5]]), { 2: st(1000, []) }),
  rec(E4E5G, ev([['b8c6', -10], ['g8f6', -15]]), { 2: st(1000, []) }),
  rec(E4E5F, ev([['g8f6', -5], ['c7c6', -20]]), { 2: st(1000, []) }),
];
const OPENINGS = [
  { id: 'OP1', eco: 'B00', name: "King's Pawn", family: "King's Pawn", uci: ['e2e4'], key: E4, firstMove: 'e2e4', src: 'S1' },
  { id: 'OP2', eco: 'C20', name: "King's Pawn Game", family: "King's Pawn Game", uci: ['e2e4', 'e7e5'], key: E4E5, firstMove: 'e2e4', src: 'S1' },
];
const CHIAVE_BIANCO = "King's Pawn";
const CHIAVE_NERO = "King's Pawn Game";

/** Contesto di prova con le posizioni e le aperture (nessun albero: serve solo per ricostruirli). */
const ctxDati = (rep?: Record<string, unknown>) => ctxProva({
  'public/data/pos/00.json.gz': { records: POSIZIONI },
  'public/data/openings.json.gz': { openings: OPENINGS },
  ...(rep ? { 'public/data/rep/2.json.gz': rep } : {}),
});

/** Albero come lo pubblicherebbe `data:repertori`: ricostruito con `buildTree` sui dati di prova (JSON, come nel file). */
async function alberoBuono(colore: 'w' | 'b', key: string, firstMove?: string): Promise<Obj> {
  const idx = indiceDi(ctxDati());
  const linea = keyLineOf(idx.elencoAperture, key);
  if (linea === undefined) throw new Error(`chiave di prova senza linea: ${key}`);
  const r = await ricostruisciAlbero({ color: colore, level: 2, key, keyLine: linea, ...(firstMove !== undefined ? { firstMove } : {}) }, idx);
  if (r.stato !== 'completo' || r.tree === undefined) throw new Error(`albero di prova non completo: ${r.stato}`);
  return JSON.parse(JSON.stringify(r.tree)) as Obj;
}

/** Proposte coerenti con l'indice S dell'albero (per il minimo: due per albero). */
function proposte(t: Obj, ids: string[] = ['P1', 'P2']): Obj[] {
  const categoria = t['metrics'].S >= SYSTEM_INDEX_MIN ? 'sistema' : 'classica-tattica';
  return ids.map((id) => ({ id, treeId: t['id'], category: categoria, pros: [], cons: [] }));
}

/** File completo e valido: un albero del Bianco (T1, due proposte) e uno del Nero (T2, due proposte). */
async function fileBuono(): Promise<{ trees: Obj[]; props: Obj[] }> {
  const tw = await alberoBuono('w', CHIAVE_BIANCO);
  const tb = await alberoBuono('b', CHIAVE_NERO, 'e2e4');
  return { trees: [tw, tb], props: [...proposte(tw), ...proposte(tb, ['P3', 'P4'])] };
}

/** Esegue V5 su un file di repertorio (livello 2) con le posizioni e le aperture di prova. */
function esegui(trees: Obj[], props: Obj[] = []) {
  return v5Repertori.esegui(ctxDati({ formatVersion: 1, level: 2, trees, proposals: props }));
}
const motivi = (r: { scarti: { motivo: string }[] }): string[] => r.scarti.map((s) => s.motivo);

describe('V5: alberi validi (ricostruzione con buildTree)', () => {
  it('gli alberi ricostruiti dai dati di prova non hanno scarti', async () => {
    const f = await fileBuono();
    const r = await esegui(f.trees, f.props);
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(6); // 2 alberi + 4 proposte
  });

  it('i due alberi di prova sono completi e hanno le chiavi attese (la fixture è valida)', async () => {
    const tw = await alberoBuono('w', CHIAVE_BIANCO);
    const tb = await alberoBuono('b', CHIAVE_NERO, 'e2e4');
    expect(tw['id']).toBe('w2-king-s-pawn');
    expect(tb['id']).toBe('b2-king-s-pawn-game-e2e4');
    expect(tb['firstMove']).toBe('e2e4');
  });
});

describe('V5: difetti rilevati dal confronto con buildTree', () => {
  /** Modifica l'albero del Bianco (T1) e lo esegue con il resto del file valido. */
  async function con(modifica: (t: Obj) => void) {
    const f = await fileBuono();
    modifica(f.trees[0]!);
    return esegui(f.trees, f.props);
  }

  it('regola della mia mossa diversa da quella ricalcolata: scarto del nodo', async () => {
    const r = await con((t) => { t['nodes'][0]['my']['rule'] = 'punizione'; });
    expect(motivi(r).some((m) => /nodo 0: my diverso/.test(m))).toBe(true);
  });

  it('reach sbagliato su un nodo: scarto del nodo', async () => {
    const r = await con((t) => { t['nodes'][1]['reach'] = 0.5; });
    expect(motivi(r).some((m) => /nodo 1: reach diverso/.test(m))).toBe(true);
  });

  it('mossa dell\'avversario con le frequenze cambiate: scarto (il confronto non tronca i valori lunghi)', async () => {
    const r = await con((t) => { t['nodes'][1]['opp'][0]['games'] = 1; });
    expect(motivi(r).some((m) => /nodo 1: opp diverso/.test(m))).toBe(true);
  });

  it('metrica alterata: scarto con la metrica e i due valori', async () => {
    const r = await con((t) => { t['metrics']['S'] = 0.123; });
    expect(motivi(r).some((m) => /metrica S: nel file 0\.123/.test(m))).toBe(true);
  });

  it('parametri dell\'albero diversi da quelli predefiniti: scarto', async () => {
    const r = await con((t) => { t['params']['toleranceCp'] = 25; });
    expect(motivi(r).some((m) => /params diverso/.test(m))).toBe(true);
  });

  it('nodo tolto dal file: scarto del numero di nodi', async () => {
    const r = await con((t) => { t['nodes'].pop(); });
    expect(motivi(r).some((m) => /numero di nodi diverso/.test(m))).toBe(true);
  });

  it('identificativo non coerente con colore, livello, chiave: scarto', async () => {
    const r = await con((t) => { t['id'] = 'w2-altro'; });
    expect(motivi(r).some((m) => /id diverso/.test(m))).toBe(true);
  });

  it('chiave che non è famiglia né variante di primo livello: scarto, l\'albero non si ricostruisce', async () => {
    const r = await con((t) => { t['key'] = 'Chiave inventata'; });
    expect(motivi(r).some((m) => /non nelle aperture pubblicate/.test(m))).toBe(true);
  });

  it('prima mossa del Nero diversa dalla linea della chiave: buildTree la rifiuta, scarto', async () => {
    const f = await fileBuono();
    f.trees[1]!['firstMove'] = 'd2d4';
    const r = await esegui(f.trees, f.props);
    expect(motivi(r).some((m) => /ricostruzione non possibile/.test(m))).toBe(true);
  });

  it('albero con dati pubblicati mancanti (posizione senza frequenze): scarto, non è completo', async () => {
    const f = await fileBuono();
    const senza = POSIZIONI.map((p) => (p.key === E4 ? rec(E4, p.eval) : p));
    const r = await v5Repertori.esegui(ctxProva({
      'public/data/pos/00.json.gz': { records: senza },
      'public/data/openings.json.gz': { openings: OPENINGS },
      'public/data/rep/2.json.gz': { formatVersion: 1, level: 2, trees: f.trees, proposals: f.props },
    }));
    expect(motivi(r).some((m) => /albero non completo nei dati pubblicati: dati pubblicati mancanti/.test(m))).toBe(true);
  });

  it('livello del file diverso da quello nel nome: scarto', async () => {
    const f = await fileBuono();
    const r = await v5Repertori.esegui(ctxDati({ formatVersion: 1, level: 3, trees: f.trees, proposals: f.props }));
    expect(motivi(r).some((m) => /livello del file/.test(m))).toBe(true);
  });
});

describe('V5: proposte (categoria, minimo per colore, nota (c))', () => {
  it('una proposta con categoria non ammessa non conta per il minimo del colore (V1-068 (c))', async () => {
    const f = await fileBuono();
    // Il Bianco ha due proposte: una con categoria «nuova» non ammessa. Resta una valida: il minimo di 2 non è raggiunto.
    f.props[0]!['category'] = 'nuova';
    const r = await esegui(f.trees, f.props);
    expect(motivi(r).some((m) => /categoria "nuova" non ammessa/.test(m))).toBe(true);
    expect(motivi(r).some((m) => /1 proposte per il colore w: il minimo è 2/.test(m))).toBe(true);
  });

  it('categoria non coerente con l\'indice S: scarto, ma la proposta conta', async () => {
    const f = await fileBuono();
    f.props[0]!['category'] = f.props[0]!['category'] === 'sistema' ? 'classica-tattica' : 'sistema';
    const r = await esegui(f.trees, f.props);
    expect(motivi(r).some((m) => /ma indice S/.test(m))).toBe(true);
    expect(motivi(r).some((m) => /proposte per il colore w/.test(m))).toBe(false);
  });

  it('proposta su un albero assente: scarto', async () => {
    const f = await fileBuono();
    f.props[0]!['treeId'] = 'inesistente';
    const r = await esegui(f.trees, f.props);
    expect(motivi(r).some((m) => /albero assente/.test(m))).toBe(true);
  });

  it('nessuna proposta per il Nero: scarto del minimo per colore', async () => {
    const f = await fileBuono();
    const r = await esegui(f.trees, f.props.slice(0, 2));
    expect(motivi(r).some((m) => /0 proposte per il colore b/.test(m))).toBe(true);
  });
});

describe('confrontaAlbero', () => {
  it('albero uguale a quello ricostruito: nessun motivo', async () => {
    const t = await alberoBuono('w', CHIAVE_BIANCO);
    const idx = indiceDi(ctxDati());
    const r = await ricostruisciAlbero({ color: 'w', level: 2, key: CHIAVE_BIANCO, keyLine: keyLineOf(idx.elencoAperture, CHIAVE_BIANCO)! }, idx);
    expect(confrontaAlbero(t, r.tree!)).toEqual([]);
  });
});
