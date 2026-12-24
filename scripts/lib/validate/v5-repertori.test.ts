// Test di V5 (repertori): alberi costruiti con `buildTree` sui dati di prova (inventati: nessun dato reale), poi un difetto alla volta.
// Nel file la `key` dell'albero è il nome dell'apertura (come in chess-openings), non una posizione.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import type { Evaluation, LevelStats, PositionRecord } from '../../../src/core/model';
import { SYSTEM_INDEX_MIN } from '../../../src/core/params';
import { NO_CLASSIC_MESSAGE, keyLineOf, myMovesOf, selectProposals } from '../../../src/core/repertoire';
import type { KeyCandidate } from '../../../src/core/repertoire';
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
const E4C5 = dopo(E4, 'c7c5'); // bianco al tratto: fine della linea della chiave "Sicilian Defense"
const E4C5G = dopo(E4C5, 'g1f3'); // nero al tratto
const E4C5GD = dopo(E4C5G, 'd7d6'); // bianco al tratto
const E4E5GC = dopo(E4E5G, 'b8c6'); // bianco al tratto
const E4E5FN = dopo(E4E5F, 'g8f6'); // bianco al tratto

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
  rec(E4, ev([['e7e5', -20], ['c7c5', -25], ['e7e6', -30]]), { 2: st(1000, [['e7e5', 500], ['c7c5', 500]]) }),
  rec(E4E5, ev([['g1f3', 20], ['f1c4', 10], ['b1c3', 5]]), { 2: st(1000, [['g1f3', 500], ['f1c4', 300]]) }),
  rec(E4C5, ev([['g1f3', 25], ['b1c3', 15], ['c2c3', 10]]), { 2: st(1000, [['g1f3', 600]]) }),
  rec(E4C5G, ev([['d7d6', -20], ['b8c6', -22], ['e7e6', -24]]), { 2: st(1000, []) }),
  rec(E4E5GC, ev([['f1c4', 10]]), { 2: st(1000, []) }),
  rec(E4E5FN, ev([['d2d3', 5]]), { 2: st(1000, []) }),
  rec(E4C5GD, ev([['d2d4', 30]]), { 2: st(1000, []) }),
  rec(E4E5G, ev([['b8c6', -10], ['g8f6', -15], ['d7d6', -20]]), { 2: st(1000, []) }),
  rec(E4E5F, ev([['g8f6', -5], ['c7c6', -20], ['b8c6', -25]]), { 2: st(1000, []) }),
];
const OPENINGS = [
  { id: 'OP1', eco: 'B00', name: "King's Pawn", family: "King's Pawn", uci: ['e2e4'], key: E4, firstMove: 'e2e4', src: 'S1' },
  { id: 'OP2', eco: 'C20', name: "King's Pawn Game", family: "King's Pawn Game", uci: ['e2e4', 'e7e5'], key: E4E5, firstMove: 'e2e4', src: 'S1' },
];
OPENINGS.push(
  { id: 'OP3', eco: 'C40', name: "King's Knight", family: "King's Knight", uci: ['e2e4', 'e7e5', 'g1f3'], key: E4E5G, firstMove: 'e2e4', src: 'S1' },
  { id: 'OP4', eco: 'C23', name: "Bishop's Opening", family: "Bishop's Opening", uci: ['e2e4', 'e7e5', 'f1c4'], key: E4E5F, firstMove: 'e2e4', src: 'S1' },
  { id: 'OP5', eco: 'B20', name: 'Sicilian Defense', family: 'Sicilian Defense', uci: ['e2e4', 'c7c5'], key: E4C5, firstMove: 'e2e4', src: 'S1' },
);
/** Due chiavi per colore, abbastanza diverse. `CHIAVE_GENERICA` sta sulla linea di entrambe le chiavi del Bianco. */
const CHIAVE_BIANCO = "King's Knight";
const CHIAVE_BIANCO_2 = "Bishop's Opening";
const CHIAVE_GENERICA = "King's Pawn";
const CHIAVE_NERO = "King's Pawn Game";
const CHIAVE_NERO_2 = 'Sicilian Defense';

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

/** Proposta coerente con l'indice S dell'albero. */
function proposta(t: Obj, id: string): Obj {
  return { id, treeId: t['id'], category: t['metrics'].S >= SYSTEM_INDEX_MIN ? 'sistema' : 'classica-tattica', pros: [], cons: [] };
}

/** File completo e valido: due alberi del Bianco e due del Nero, una proposta ciascuno. Gli alberi 0 e 1 sono Bianco e Nero. */
async function fileBuono(): Promise<{ trees: Obj[]; props: Obj[] }> {
  const tw = await alberoBuono('w', CHIAVE_BIANCO);
  const tb = await alberoBuono('b', CHIAVE_NERO, 'e2e4');
  const tw2 = await alberoBuono('w', CHIAVE_BIANCO_2);
  const tb2 = await alberoBuono('b', CHIAVE_NERO_2, 'e2e4');
  // Nel gruppo del Nero manca una «classica e tattica»: quella proposta è un ripiego e il file lo dice (V1-077).
  const p3 = { ...proposta(tb, 'P3'), fallback: { message: NO_CLASSIC_MESSAGE, keyClass: 'sistema' } };
  return { trees: [tw, tb, tw2, tb2], props: [proposta(tw, 'P1'), proposta(tw2, 'P2'), p3, proposta(tb2, 'P4')] };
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
    expect(r.controllati).toBe(8); // 4 alberi + 4 proposte
  });

  it('ripiego tolto o inventato: scarto', async () => {
    const f = await fileBuono();
    delete f.props[2]!['fallback'];
    f.props[0]!['fallback'] = { message: NO_CLASSIC_MESSAGE, keyClass: 'altra' };
    const r = await esegui(f.trees, f.props);
    expect(motivi(r).filter((m) => m.startsWith('segno di ripiego diverso'))).toHaveLength(2);
  });

  it('un ripiego «altra» non può dirsi «classica e tattica», e «altra» vale solo per lui', async () => {
    const f = await fileBuono();
    f.props[2]!['fallback'] = { message: NO_CLASSIC_MESSAGE, keyClass: 'altra' }; // categoria rimasta quella di prima
    f.props[0]!['category'] = 'altra'; // senza ripiego
    const r = await esegui(f.trees, f.props);
    expect(motivi(r).filter((m) => m.includes('vale per i soli ripieghi'))).toHaveLength(2);
  });

  it('gli alberi di prova sono completi e hanno le chiavi attese (la fixture è valida)', async () => {
    const tw = await alberoBuono('w', CHIAVE_BIANCO);
    const tb = await alberoBuono('b', CHIAVE_NERO, 'e2e4');
    expect(tw['id']).toBe('w2-king-s-knight');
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

describe('V5: proposte ricalcolate con selectProposals (V1-073)', () => {
  it('coppia copiata (due proposte sullo stesso albero): scarto', async () => {
    const f = await fileBuono();
    const copia = { ...f.props[0]!, id: 'P1-copia' };
    const r = await esegui(f.trees, [f.props[0]!, copia, f.props[2]!, f.props[3]!]);
    expect(motivi(r).some((m) => /due proposte sullo stesso albero \(w2-king-s-knight\)/.test(m))).toBe(true);
  });

  it('chiave generica proposta accanto a quella che ne è la continuazione (stesso repertorio): scarto', async () => {
    const f = await fileBuono();
    const generica = await alberoBuono('w', CHIAVE_GENERICA);
    const r = await esegui([...f.trees, generica], [f.props[0]!, proposta(generica, 'P9'), f.props[2]!, f.props[3]!]);
    expect(motivi(r).some((m) => /la scelta ricalcolata non dà \(w2-king-s-pawn\)/.test(m))).toBe(true);
    // il conteggio per colore da solo non se ne accorgerebbe
    expect(motivi(r).some((m) => /proposte per il colore/.test(m))).toBe(false);
  });

  it('proposta attesa mancante dal file (con almeno un pro o un contro): scarto «assente dal file»', async () => {
    const f = await fileBuono();
    // La fixture è valida per questo caso solo se la proposta tolta ha almeno un pro o un contro.
    const idx = indiceDi(ctxDati());
    const candidate = await Promise.all([CHIAVE_BIANCO, CHIAVE_BIANCO_2].map(async (nome): Promise<KeyCandidate> => {
      const linea = keyLineOf(idx.elencoAperture, nome)!;
      const r = await ricostruisciAlbero({ color: 'w', level: 2, key: nome, keyLine: linea }, idx);
      const fine = linea.reduce((k, u) => dopo(k, u), CHIAVE_INIZIALE);
      return { treeId: r.tree!.id, name: nome, keyLine: linea, color: 'w', level: 2, metrics: r.metrics!, keyGames: idx.posizioni.get(fine)!.stats![2]!.games, myMoves: myMovesOf(r.tree!.nodes) };
    }));
    const attesa = selectProposals(candidate)[0]!.proposals.find((p) => p.treeId === 'w2-king-s-knight')!;
    expect(attesa.pros.length + attesa.cons.length).toBeGreaterThan(0);
    const r = await esegui(f.trees, f.props.slice(1));
    expect(motivi(r)).toContain('proposta della scelta ricalcolata assente dal file (w2-king-s-knight)');
  });

  it('la generica presente solo come albero non dà scarti', async () => {
    const f = await fileBuono();
    const generica = await alberoBuono('w', CHIAVE_GENERICA);
    expect((await esegui([...f.trees, generica], f.props)).scarti).toEqual([]);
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
