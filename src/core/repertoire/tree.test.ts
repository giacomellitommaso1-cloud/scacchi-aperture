// DATI DI PROVA SINTETICI: frequenze e valutazioni inventate solo per provare le regole dell'albero (non sono dati scacchistici reali).
import { describe, expect, it } from 'vitest';
import { applicaUci, caricaPosizione, positionKey } from '../chess';
import { validateRepertoireTree } from '../model';
import type { Evaluation, LevelStats } from '../model';
import { buildTree, keyLineOf, partiteMossa } from './tree';
import type { BuildTreeResult, TreeDataProvider } from './tree';

const INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const chiave = (uci: string[]): string => positionKey(uci.reduce((f, u) => applicaUci(f, u), INIZIO));
const stat = (games: number, mosse: [string, number][]): LevelStats => ({
  src: 'sintetico', games, white: games, draws: 0, black: 0,
  moves: mosse.map(([uci, g]) => ({ uci, games: g, white: g, draws: 0, black: 0 })), otherGames: games - mosse.reduce((a, [, g]) => a + g, 0),
});
const ev = (linee: [string, number][], depth = 20): Evaluation => ({ src: 'sintetico', depth, multipv: linee.length, pvs: linee.map(([m, cp]) => ({ moves: [m], cp })) });

interface Scenario { stats: Map<string, LevelStats>; evals: Map<string, Evaluation>; nomi: Map<string, string[]> }
const fornitore = (s: Scenario, asincrono = false): TreeDataProvider => {
  const st = (k: string): LevelStats => s.stats.get(k) ?? stat(0, []);
  return asincrono
    ? { stats: async (k) => st(k), valutazione: async (k) => s.evals.get(k), nomi: async (k) => s.nomi.get(k) ?? [] }
    : { stats: (k) => st(k), valutazione: (k) => s.evals.get(k), nomi: (k) => s.nomi.get(k) ?? [] };
};
const pend = (e: BuildTreeResult, k: string): number | undefined => e.pendenti.valutazioni.find(([x]) => x === k)?.[1];

// ---- Stile Londra (Bianco): chiave "London System" = 1.d4 d5 2.Bf4 ----------------------------------
const LINEA_LONDRA = ['d2d4', 'd7d5', 'c1f4'];
const londra = (rootEval: [string, number][] = [['e2e4', 30], ['d2d4', 25], ['g1f3', 0]]): Scenario => ({
  stats: new Map([
    [chiave([]), stat(10000, [['e2e4', 5000], ['d2d4', 3500]])],
    [chiave(['d2d4']), stat(1000, [['d7d5', 700], ['g8f6', 250]])],
    [chiave(['d2d4', 'd7d5']), stat(700, [['c1f4', 140], ['g1f3', 300]])],
  ]),
  evals: new Map([
    [chiave([]), ev(rootEval)],
    [chiave(['d2d4']), ev([['d7d5', 25]])],
    [chiave(['d2d4', 'd7d5']), ev([['g1f3', 25], ['c1f4', 20], ['c2c4', 10]])],
    [chiave(['d2d4', 'g8f6']), ev([['g1f3', 30], ['c2c4', 28], ['c1f4', 20]])],
    [chiave(['d2d4', 'd7d5', 'c1f4']), ev([['g8f6', 20]])],
    [chiave(['d2d4', 'g8f6', 'g1f3']), ev([['d7d5', 30]])],
  ]),
  nomi: new Map([[chiave(['d2d4']), ["Queen's Pawn Game"]], [chiave(LINEA_LONDRA), ['London System']]]),
});
const opzLondra = { color: 'w' as const, level: 2 as const, key: 'London System', keyLine: LINEA_LONDRA };

describe('identità lungo la linea della chiave', () => {
  it('gioca 1.d4 anche se il nome dopo 1.d4 non contiene la chiave e 1.e4 è la migliore', async () => {
    const e = await buildTree(opzLondra, fornitore(londra()));
    expect(e.nodes[0]!.my).toEqual({ uci: 'd2d4', rule: 'identita' });
    const dopoD5 = e.nodes.find((n) => n.key === chiave(['d2d4', 'd7d5']))!;
    expect(dopoD5.my).toEqual({ uci: 'c1f4', rule: 'identita' }); // la migliore sarebbe g1f3
    expect(e.stato).toBe('completo');
    expect(e.pendenti).toEqual({ valutazioni: [], frequenze: [] });
  });
  it('fuori dalla linea vale «il nome contiene la chiave», poi la migliore', async () => {
    const s = londra();
    s.nomi.set(chiave(['d2d4', 'g8f6', 'c1f4']), ['London System: Prova']);
    const e = await buildTree(opzLondra, fornitore(s));
    const dopoNf6 = e.nodes.find((n) => n.key === chiave(['d2d4', 'g8f6']))!;
    expect(dopoNf6.my).toEqual({ uci: 'c1f4', rule: 'identita' }); // candidata (perdita 10) con il nome della chiave
    const s2 = londra();
    const e2 = await buildTree(opzLondra, fornitore(s2));
    expect(e2.nodes.find((n) => n.key === chiave(['d2d4', 'g8f6']))!.my).toEqual({ uci: 'g1f3', rule: 'migliore' });
  });
  it('metriche calcolate dai dati: solidità, popolarità, carico di teoria', async () => {
    const e = await buildTree(opzLondra, fornitore(londra()));
    expect(e.tree?.metrics.solidityCp).toBe(20 - 30);
    expect(e.tree?.metrics.popularity).toBeCloseTo((3500 / 10000) * (140 / 700), 12);
    expect(e.tree?.metrics.theoryLoad).toBe(e.nodes.filter((n) => n.my).length);
    expect(e.tree?.metrics.theoryLoad).toBe(3);
  });
  it('la scelta dell\'utente viene prima dell\'identità', async () => {
    const e = await buildTree({ ...opzLondra, userChoices: { [chiave([])]: 'g1f3' } }, fornitore(londra()));
    expect(e.nodes[0]!.my).toEqual({ uci: 'g1f3', rule: 'scelta' });
    expect(e.stato).toBe('non-idonea');
    expect(e.nonIdonea?.motivo).toBe('mossa-non-scelta');
  });
  it('la punizione vince sulla linea della chiave: la chiave non è raggiunta (mossa-non-scelta)', async () => {
    const s = londra();
    // 1...d5 è un errore (perdita grande rispetto a 1...Nf6) e dopo di esso la migliore (g1f3) supera la mossa della chiave (c1f4), ancora entro tolleranza.
    s.evals.set(chiave(['d2d4']), ev([['g8f6', 25], ['d7d5', 90]]));
    s.evals.set(chiave(['d2d4', 'd7d5']), ev([['g1f3', 120], ['c1f4', 110], ['c2c4', 100]]));
    const e = await buildTree(opzLondra, fornitore(s));
    const dopoD5 = e.nodes.find((n) => n.key === chiave(['d2d4', 'd7d5']))!;
    expect(dopoD5.my).toEqual({ uci: 'g1f3', rule: 'punizione' });
    expect(e.stato).toBe('non-idonea');
    expect(e.nonIdonea).toEqual({ motivo: 'mossa-non-scelta', ply: 2, uci: 'c1f4' });
    expect(e.tree).toBeUndefined();
  });
  it('trasposizione verso la posizione della chiave: fuori dalla linea vale la regola del nome, e la chiave non è raggiunta', async () => {
    // 1.d4 (scelta dell'utente) Nf6 2.Nf3 arriva alla posizione di 1.Nf3 Nf6 2.d4, ma il cammino non è la linea della chiave.
    const trasp: Scenario = {
      stats: new Map([
        [chiave([]), stat(10000, [['g1f3', 5000], ['d2d4', 3000]])],
        [chiave(['d2d4']), stat(3000, [['g8f6', 2000]])],
      ]),
      evals: new Map([
        [chiave([]), ev([['g1f3', 25], ['d2d4', 20], ['c2c4', 10]])],
        [chiave(['d2d4']), ev([['g8f6', 20], ['d7d5', 22]])],
        [chiave(['d2d4', 'g8f6']), ev([['g1f3', 20], ['c2c4', 15], ['c1f4', 10]])],
        [chiave(['d2d4', 'g8f6', 'g1f3']), ev([['d7d5', 20]])],
      ]),
      nomi: new Map([[chiave(['g1f3', 'g8f6', 'd2d4']), ['Prova Sistema']]]),
    };
    const e = await buildTree(
      { color: 'w', level: 2, key: 'Prova Sistema', keyLine: ['g1f3', 'g8f6', 'd2d4'], userChoices: { [chiave([])]: 'd2d4' } },
      fornitore(trasp),
    );
    const dopoNf6 = e.nodes.find((n) => n.key === chiave(['d2d4', 'g8f6']))!;
    expect(dopoNf6.my).toEqual({ uci: 'g1f3', rule: 'identita' }); // regola del nome (fuori dalla linea), non la linea della chiave
    expect(e.nodes.find((n) => n.key === chiave(['d2d4', 'g8f6', 'g1f3']))).toBeDefined(); // la posizione della chiave è nell'albero, ma per un altro cammino
    expect(e.stato).toBe('non-idonea'); // la linea della chiave dalla radice non è seguita: la trasposizione non conta come raggiunta
    expect(e.nonIdonea).toMatchObject({ motivo: 'mossa-non-scelta', ply: 0, uci: 'g1f3' });
  });
});

describe('chiave non idonea', () => {
  it('mossa della chiave fuori tolleranza: non idonea, contata, senza metriche', async () => {
    const e = await buildTree(opzLondra, fornitore(londra([['e2e4', 80], ['d2d4', 20], ['g1f3', 10]])));
    expect(e.nodes[0]!.my).toEqual({ uci: 'e2e4', rule: 'migliore' });
    expect(e.stato).toBe('non-idonea');
    expect(e.nonIdonea).toEqual({ motivo: 'mossa-fuori-tolleranza', ply: 0, uci: 'd2d4' });
    expect(e.tree).toBeUndefined();
    expect(e.metrics).toBeUndefined();
  });
  it('mossa dell\'avversario della chiave non inclusa (rara): non idonea', async () => {
    const s = londra();
    s.stats.set(chiave(['d2d4']), stat(1000, [['g8f6', 800], ['d7d5', 20]])); // d5: 2% < 7%
    const e = await buildTree(opzLondra, fornitore(s));
    expect(e.stato).toBe('non-idonea');
    expect(e.nonIdonea?.motivo).toBe('mossa-avversario-non-inclusa');
    expect(e.nonIdonea).toMatchObject({ ply: 1, uci: 'd7d5' });
  });
  it('una linea di chiave che non finisce con una mia mossa è un errore del chiamante', async () => {
    await expect(buildTree({ ...opzLondra, keyLine: ['d2d4', 'd7d5'] }, fornitore(londra()))).rejects.toThrow(/mio colore/);
    await expect(buildTree({ color: 'w', level: 2, key: 'X' }, fornitore(londra()))).rejects.toThrow(/insieme/);
  });
});

describe('dati mancanti', () => {
  it('senza valutazione: foglia analisi-non-disponibile e pendente, mai uno zero', async () => {
    const s = londra();
    s.evals.delete(chiave([]));
    const e = await buildTree(opzLondra, fornitore(s));
    expect(e.nodes).toHaveLength(1);
    expect(e.nodes[0]!.leaf).toBe('analisi-non-disponibile');
    expect(e.nodes[0]!.my).toBeUndefined();
    expect(pend(e, chiave([]))).toBe(3);
    expect(e.stato).toBe('incompleto'); // non «non idonea»: il dato manca
    expect(e.tree).toBeUndefined();
    expect(e.metrics).toBeUndefined();
  });
  it('analisi con meno linee del necessario nella mia posizione: foglia e pendente da 3 linee', async () => {
    const s = londra();
    s.evals.set(chiave(['d2d4', 'g8f6']), ev([['g1f3', 30]])); // basta per giudicare la mossa dell'avversario, non per scegliere la mia
    const e = await buildTree(opzLondra, fornitore(s));
    const n = e.nodes.find((x) => x.key === chiave(['d2d4', 'g8f6']))!;
    expect(n.leaf).toBe('analisi-non-disponibile');
    expect(pend(e, n.key)).toBe(3);
    expect(e.stato).toBe('incompleto');
    expect(e.mieSenzaMossa).toBe(1);
    expect(e.tree?.nodes.find((x) => x.key === n.key)?.leaf).toBe('analisi-non-disponibile');
  });
  it('valutazione mancante in una mia posizione sulla linea della chiave: incompleto, non «non idonea»', async () => {
    const s = londra();
    s.evals.delete(chiave(['d2d4', 'd7d5']));
    const e = await buildTree(opzLondra, fornitore(s));
    expect(pend(e, chiave(['d2d4', 'd7d5']))).toBe(3);
    expect(e.nodes.find((x) => x.key === chiave(['d2d4', 'd7d5']))!.leaf).toBe('analisi-non-disponibile');
    expect(e.stato).toBe('incompleto');
    expect(e.nonIdonea).toBeUndefined();
  });
  it('valutazione troppo poco profonda = come mancante', async () => {
    const s = londra();
    s.evals.set(chiave([]), ev([['e2e4', 30], ['d2d4', 25], ['g1f3', 0]], 12));
    const e = await buildTree(opzLondra, fornitore(s));
    expect(e.nodes[0]!.leaf).toBe('analisi-non-disponibile');
  });
  it('frequenze assenti (null): pendenti delle frequenze, nessuna mossa inventata', async () => {
    const f = fornitore(londra());
    const senza: TreeDataProvider = { ...f, stats: (k, fen) => (k === chiave(['d2d4']) ? null : f.stats(k, fen)) };
    const e = await buildTree(opzLondra, senza);
    expect(e.pendenti.frequenze).toContain(chiave(['d2d4']));
    expect(e.nodes.find((n) => n.key === chiave(['d2d4']))!.leaf).toBe('dati-insufficienti');
    expect(e.stato).toBe('incompleto');
  });
  it('mossa della chiave «non nota» (checkpoint filtrato): posizione tra i pendenti, incompleto, nessun albero', async () => {
    const s = londra();
    const p2 = chiave(['d2d4', 'd7d5']);
    s.stats.set(p2, stat(700, [['g1f3', 300]])); // c1f4 non elencata e otherGames > 0
    const f = fornitore(s);
    const e = await buildTree(opzLondra, { ...f, filtrata: (k) => k === p2 });
    expect(e.nonIdonea).toBeUndefined();
    expect(e.nodes.find((n) => n.key === p2)!.my).toEqual({ uci: 'c1f4', rule: 'identita' });
    expect(e.pendenti.frequenze).toContain(p2);
    expect(e.stato).toBe('incompleto');
    expect(e.tree).toBeUndefined();
    // la stessa risposta, non filtrata e con meno di 20 mosse, dice zero partite: la mossa è nota e il pendente non c'è
    const noto = await buildTree(opzLondra, f);
    expect(noto.pendenti.frequenze).not.toContain(p2);
    expect(noto.tree?.metrics.popularity).toBe(0);
  });
});

describe('stati senza ambiguità: da scaricare, non conoscibile, non calcolabile', () => {
  const p2 = chiave(['d2d4', 'd7d5']);
  const venti = (): [string, number][] => {
    const mosse = caricaPosizione(`${p2} 0 1`).moves({ verbose: true }).map((m) => `${m.from}${m.to}${m.promotion ?? ''}`).filter((u) => u !== 'c1f4');
    return mosse.slice(0, 20).map((u, i) => [u, 30 - i]);
  };
  it('solidità non calcolabile con la chiave raggiunta: incompleto, la valutazione della chiave è un pendente, nessun albero', async () => {
    const s = londra();
    s.evals.delete(chiave(LINEA_LONDRA));
    const e = await buildTree(opzLondra, fornitore(s));
    expect(e.nonIdonea).toBeUndefined();
    expect(e.nodes.find((n) => n.key === chiave(LINEA_LONDRA))).toBeDefined(); // la chiave è raggiunta
    expect(e.metrics?.solidity).toEqual({ available: false, reason: 'valutazione della posizione della chiave non disponibile' });
    expect(e.metrics?.popularity.available).toBe(true);
    expect(pend(e, chiave(LINEA_LONDRA))).toBe(1);
    expect(e.stato).toBe('incompleto');
    expect(e.nonCalcolabile).toBeUndefined();
    expect(e.tree).toBeUndefined();
  });
  it('mossa della chiave non nemmeno nella risposta senza filtro (20 mosse elencate): non idonea, non un pendente', async () => {
    const s = londra();
    s.stats.set(p2, stat(700, venti())); // 20 mosse elencate, c1f4 no, otherGames > 0
    const e = await buildTree(opzLondra, fornitore(s));
    expect(e.stato).toBe('non-idonea');
    expect(e.nonIdonea).toEqual({ motivo: 'frequenza-non-nota', ply: 2, uci: 'c1f4' });
    expect(e.pendenti.frequenze).not.toContain(p2);
    expect(e.tree).toBeUndefined();
    // Se la stessa risposta viene da un checkpoint filtrato resta da scaricare: dopo lo scaricamento senza filtro il caso sopra la chiude.
    const f = fornitore(s);
    const filtrato = await buildTree(opzLondra, { ...f, filtrata: (k) => k === p2 });
    expect(filtrato.stato).toBe('incompleto');
    expect(filtrato.pendenti.frequenze).toContain(p2);
  });
  it('posizione senza partite nella risposta senza filtro: la mossa della chiave non ha una frequenza, non idonea', async () => {
    const s = londra();
    s.stats.set(p2, stat(0, []));
    const e = await buildTree(opzLondra, fornitore(s));
    expect(e.stato).toBe('non-idonea');
    expect(e.nonIdonea).toEqual({ motivo: 'frequenza-non-nota', ply: 2, uci: 'c1f4' });
    expect(e.pendenti.frequenze).not.toContain(p2);
  });
  it('popolarità incoerente (più partite della mossa che della posizione) senza pendenti: non-calcolabile con la ragione, mai incompleto vuoto', async () => {
    const s = londra();
    s.stats.set(p2, stat(100, [['c1f4', 140], ['g1f3', 20]]));
    const e = await buildTree(opzLondra, fornitore(s));
    expect(e.pendenti).toEqual({ valutazioni: [], frequenze: [] });
    expect(e.stato).toBe('non-calcolabile');
    expect(e.nonCalcolabile).toEqual([{ metrica: 'popularity', motivo: 'frequenza della mossa c1f4 non disponibile' }]);
    expect(e.tree).toBeUndefined();
    expect(e.metrics?.popularity.available).toBe(false);
  });
  it('con pendenti e una metrica incoerente resta incompleto (i dati possono ancora cambiare l\'albero)', async () => {
    const s = londra();
    s.stats.set(p2, stat(100, [['c1f4', 140], ['g1f3', 20]]));
    s.evals.delete(chiave(LINEA_LONDRA));
    const e = await buildTree(opzLondra, fornitore(s));
    expect(e.stato).toBe('incompleto');
    expect(e.pendenti.valutazioni.length).toBeGreaterThan(0);
  });
});

describe('alberi del Nero: firstMove', () => {
  const linea = ['d2d4', 'd7d5', 'c2c4', 'c7c6']; // Slav: la chiave finisce con una mossa del Nero
  const scenario = (): Scenario => ({
    stats: new Map([
      [chiave([]), stat(2000, [['e2e4', 1000], ['d2d4', 900]])],
      [chiave(['d2d4']), stat(900, [['d7d5', 400]])],
      [chiave(['d2d4', 'd7d5']), stat(800, [['c2c4', 400]])],
      [chiave(['d2d4', 'd7d5', 'c2c4']), stat(400, [['c7c6', 150]])],
    ]),
    evals: new Map([
      [chiave([]), ev([['d2d4', 25]])],
      [chiave(['d2d4']), ev([['d7d5', 20], ['g8f6', 25], ['e7e6', 30]])],
      [chiave(['d2d4', 'd7d5']), ev([['c2c4', 20]])],
      [chiave(['e2e4']), ev([['e7e5', -20], ['c7c5', -15], ['e7e6', -10]])],
      [chiave(['d2d4', 'd7d5', 'c2c4']), ev([['c7c6', 20], ['e7e6', 25], ['d5c4', 30]])],
      [chiave(linea), ev([['g1f3', 20]])],
    ]),
    nomi: new Map(),
  });
  it('alla radice l\'avversario gioca solo firstMove, e l\'albero arriva alla chiave', async () => {
    const e = await buildTree({ color: 'b', level: 2, key: 'Slav Defense', keyLine: linea, firstMove: 'd2d4' }, fornitore(scenario()));
    expect(e.nodes[0]!.opp?.map((m) => m.uci)).toEqual(['d2d4']);
    expect(e.nodes.filter((n) => n.ply === 1).map((n) => n.via)).toEqual(['d2d4']);
    expect(e.nodes.some((n) => n.key === chiave(['e2e4']))).toBe(false);
    expect(e.nodes[1]!.my).toEqual({ uci: 'd7d5', rule: 'identita' });
    expect(e.stato).toBe('completo');
    expect(e.tree?.firstMove).toBe('d2d4');
    expect(e.tree?.color).toBe('b');
    expect(e.tree?.metrics.solidityCp).toBe(-20 - -25); // punteggio per il Nero: chiave -20, partenza -25
  });
  it('firstMove assente dalle mosse della radice: foglia, nessuna mossa inventata', async () => {
    const e = await buildTree({ color: 'b', level: 2, key: 'Prova', keyLine: ['h2h3', 'd7d5'], firstMove: 'h2h3' }, fornitore(scenario()));
    expect(e.nodes).toHaveLength(1);
    expect(e.nodes[0]!.leaf).toBeDefined();
    expect(e.nodes[0]!.opp).toBeUndefined();
    expect(e.tree).toBeUndefined();
    expect(e.stato).toBe('non-idonea'); // la prima mossa è nota (elenco completo): non c'è niente da scaricare, la chiave non si raggiunge
    expect(e.nonIdonea).toEqual({ motivo: 'mossa-avversario-non-inclusa', ply: 0, uci: 'h2h3' });
  });
  it('firstMove diversa dalla prima mossa della linea della chiave: errore del chiamante', async () => {
    await expect(buildTree({ color: 'b', level: 2, key: 'Slav Defense', keyLine: linea, firstMove: 'e2e4' }, fornitore(scenario()))).rejects.toThrow(/firstMove/);
  });
  it('senza firstMove la radice ammette anche le altre prime mosse', async () => {
    const e = await buildTree({ color: 'b', level: 2 }, fornitore(scenario()));
    expect(e.nodes.filter((n) => n.ply === 1).map((n) => n.via).sort()).toEqual(['d2d4', 'e2e4']);
  });
});

describe('formato di SPEC 3.6.5, ripetibilità', () => {
  it('l\'albero passa il validatore del modello', async () => {
    const e = await buildTree(opzLondra, fornitore(londra()));
    expect(e.tree).toBeDefined();
    expect(validateRepertoireTree(e.tree)).toEqual([]);
    const t = e.tree!;
    expect(t).toMatchObject({ id: 'w2-london-system', color: 'w', level: 2, key: 'London System' });
    expect(t.nodes[0]).toMatchObject({ key: chiave([]), ply: 0, reach: 1, main: true });
    expect(t.params).toMatchObject({ toleranceCp: 30, maxMoves: 20, minDepth: 18, minGamesPosition: 50 });
    const dopoD4 = t.nodes.find((n) => n.key === chiave(['d2d4']))!;
    expect(dopoD4.opp).toEqual([
      { uci: 'd7d5', freq: 0.7, games: 700, cls: 'solida' },
      { uci: 'g8f6', freq: 0.25, games: 250, cls: 'solida' },
    ]);
    expect(dopoD4.main).toBe(true);
    expect(t.nodes.find((n) => n.key === chiave(['d2d4', 'g8f6']))!.main).toBeUndefined();
    const foglia = t.nodes.find((n) => n.key === chiave(LINEA_LONDRA))!;
    expect(foglia.leaf).toBe('dati-insufficienti');
  });
  it('stessi dati, stesso risultato (anche con un fornitore asincrono)', async () => {
    const a = await buildTree(opzLondra, fornitore(londra()));
    const b = await buildTree(opzLondra, fornitore(londra()));
    // ritardi diversi a ogni chiamata (deterministici): l'ordine di arrivo delle Promise non cambia il risultato
    let n = 0;
    const base = fornitore(londra());
    const attesa = <T,>(v: T): Promise<T> => new Promise((r) => setTimeout(() => r(v), (n++ * 7) % 5));
    const lento: TreeDataProvider = {
      stats: (k, f) => attesa(base.stats(k, f) as LevelStats | null),
      valutazione: (k) => attesa(base.valutazione(k) as Evaluation | undefined),
      nomi: (k) => attesa(base.nomi(k) as readonly string[]),
    };
    const c = await buildTree(opzLondra, lento);
    expect(JSON.stringify(b)).toBe(JSON.stringify(a));
    expect(JSON.stringify(c)).toBe(JSON.stringify(a));
  });
  it('restituisce le voci C4 e le mie posizioni', async () => {
    const e = await buildTree(opzLondra, fornitore(londra()));
    const p2 = chiave(['d2d4', 'd7d5']);
    expect(e.mie.find((m) => m.padre === p2)).toEqual({ padre: p2, mia: 'c1f4', partitePadre: 700, partiteMia: 140 });
    expect(e.c4.filter((v) => v.padre === p2).map((v) => v.w)).toEqual(['g1f3']);
    expect(e.c4.find((v) => v.padre === p2)!.key).toBe(chiave(['d2d4', 'd7d5', 'g1f3']));
  });
});

describe('utilità', () => {
  it('keyLineOf: la linea più corta del nome o della famiglia', () => {
    const ap = [
      { name: 'London System', family: 'London System', uci: ['d2d4', 'd7d5', 'c1f4'] },
      { name: 'London System: Poisoned Pawn', family: 'London System', uci: ['d2d4', 'd7d5', 'c1f4', 'c7c5', 'e2e3', 'd8b6'] },
      { name: 'Slav Defense', family: 'Slav Defense', uci: ['d2d4', 'd7d5', 'c2c4', 'c7c6'] },
    ];
    expect(keyLineOf(ap, 'London System')).toEqual(['d2d4', 'd7d5', 'c1f4']);
    expect(keyLineOf(ap, 'Inesistente')).toBeUndefined();
  });
  it('keyLineOf con colore e prima mossa: un nome può avere una chiave del Bianco e una del Nero', () => {
    const ap = [
      { name: "King's Pawn Game", family: "King's Pawn Game", uci: ['e2e4'] },
      { name: "King's Pawn Game", family: "King's Pawn Game", uci: ['e2e4', 'e7e5'] },
    ];
    expect(keyLineOf(ap, "King's Pawn Game")).toEqual(['e2e4']);
    expect(keyLineOf(ap, "King's Pawn Game", 'b', 'e2e4')).toEqual(['e2e4', 'e7e5']);
    expect(keyLineOf(ap, "King's Pawn Game", 'b', 'd2d4')).toBeUndefined();
  });
  it('partiteMossa: non nota da un elenco che può avere mosse tolte', () => {
    const base = stat(100, [['e2e4', 60]]);
    expect(partiteMossa(base, 'e2e4', false)).toBe(60);
    expect(partiteMossa(base, 'd2d4', true)).toBeUndefined();
  });
});
