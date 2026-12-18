// Test di V5 (repertori): alberi sintetici costruiti con `ricostruisci`, poi un difetto alla volta.
// Ogni dato è inventato per il test (posizioni, valutazioni, partite): nessun dato reale.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import type { Evaluation, LevelStats, PositionRecord } from '../../../src/core/model';
import { SYSTEM_INDEX_MIN } from '../../../src/core/params';
import { ctxProva } from './contesto-prova';
import { percorsiDi, v5Repertori } from './v5-repertori';
import { CHIAVE_INIZIALE, ricostruisci } from './ricostruzione';
import type { IngressoAlbero } from './ricostruzione';

type Obj = Record<string, any>;
const dopo = (key: string, uci: string): string => positionKey(applicaUci(`${key} 0 1`, uci));

const E4 = dopo(CHIAVE_INIZIALE, 'e2e4'); // radice dell'albero: nero al tratto
const E4E5 = dopo(E4, 'e7e5'); // bianco al tratto: radice dell'albero del Nero (la sua mossa e7e5 è nella linea)
const E4E5G = dopo(E4E5, 'g1f3'); // nero al tratto dopo 2.Nf3
const E4E5F = dopo(E4E5, 'f1c4'); // nero al tratto dopo 2.Bc4
const E4C5 = dopo(E4, 'c7c5'); // bianco al tratto, senza analisi nei dati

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

const POSIZIONI: PositionRecord[] = [
  rec(CHIAVE_INIZIALE, ev([['e2e4', 20], ['d2d4', 15], ['g1f3', 10]]), { 2: st(1000, [['e2e4', 600], ['d2d4', 400]]) }),
  rec(E4, ev([['e7e5', -20], ['c7c5', -25], ['e7e6', -30]]), { 2: st(1000, [['e7e5', 600], ['c7c5', 300], ['e7e6', 40]]) }),
  rec(E4E5, ev([['g1f3', 20], ['f1c4', 10]]), { 2: st(900, [['g1f3', 600], ['f1c4', 300]]) }),
  rec(E4E5G, ev([['b8c6', -10], ['g8f6', -15]])),
  rec(E4E5F, ev([['g8f6', -5], ['c7c6', -20]])),
];
const OPENINGS = [
  { id: 'OP1', eco: 'B00', name: "King's Pawn", family: "King's Pawn", uci: ['e2e4'], key: E4, firstMove: 'e2e4', src: 'S1' },
  { id: 'OP2', eco: 'C20', name: "King's Pawn Game", family: "King's Pawn Game", uci: ['e2e4', 'e7e5'], key: E4E5, firstMove: 'e2e4', src: 'S1' },
];

function ingresso(scelte = new Map<string, string>(), colore: 'w' | 'b' = 'w', key = E4): IngressoAlbero {
  return {
    color: colore, level: 2, key, maxMoves: 20, toleranceCp: 30,
    posizioni: new Map(POSIZIONI.map((p) => [p.key, p])), storia: new Map([[E4, ['e2e4']], [E4E5, ['e2e4', 'e7e5']]]), scelte,
  };
}

/** Albero valido del colore dato: quello che la ricostruzione produce dai dati di prova. */
function alberoBuono(scelte?: Map<string, string>, colore: 'w' | 'b' = 'w', id = 'T1', key = E4): Obj {
  const r = ricostruisci(ingresso(scelte, colore, key));
  if (!r.metriche) throw new Error('metriche di prova non calcolabili');
  return { id, color: colore, level: 2, key, firstMove: 'e2e4', params: { toleranceCp: 30, maxMoves: 20 }, nodes: r.nodi, metrics: r.metriche };
}
/** Albero del Nero: radice dopo 1.e4 e5 (il Bianco al tratto), con la sua mossa e7e5 nella linea della chiave. */
const alberoNero = (scelte?: Map<string, string>): Obj => alberoBuono(scelte, 'b', 'T2', E4E5);

/** Proposte coerenti con l'indice S dell'albero (per il minimo: due per albero, due alberi = due per colore). */
function proposte(t: Obj, ids: string[] = ['P1', 'P2']): Obj[] {
  const categoria = t['metrics'].S >= SYSTEM_INDEX_MIN ? 'sistema' : 'classica-tattica';
  return ids.map((id) => ({ id, treeId: t['id'], category: categoria, pros: [], cons: [] }));
}

/** File completo e valido: un albero del Bianco (T1, due proposte P1-P2) e uno del Nero (T2, due proposte P3-P4). */
function fileBuono(tw: Obj = alberoBuono(), tb: Obj = alberoNero()): { trees: Obj[]; props: Obj[] } {
  return { trees: [tw, tb], props: [...proposte(tw), ...proposte(tb, ['P3', 'P4'])] };
}

/** Esegue V5 su un file di repertorio (livello 2) con le posizioni e le aperture di prova. */
function esegui(trees: Obj[], props?: Obj[]) {
  const file = { formatVersion: 1, level: 2, trees, proposals: props ?? [] };
  return v5Repertori.esegui(ctxProva({
    'public/data/pos/00.json.gz': { records: POSIZIONI },
    'public/data/openings.json.gz': { openings: OPENINGS },
    'public/data/rep/2.json.gz': file,
  }));
}
const motivi = (r: ReturnType<typeof esegui>): string[] => r.scarti.map((s) => s.motivo);

describe('V5: albero valido', () => {
  it('la ricostruzione dei dati di prova produce alberi con metriche e nessuno scarto', () => {
    const f = fileBuono();
    const r = esegui(f.trees, f.props);
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(6); // 2 alberi + 4 proposte
  });

  it('una scelta dell\'utente candidata è accettata (regola 2)', () => {
    const scelte = new Map([['e7e5', 'f1c4']]); // nodo della mia mossa dopo 1.e4 e5
    const f = fileBuono(alberoBuono(scelte));
    expect(esegui(f.trees, f.props).scarti).toEqual([]);
  });
});

describe('V5: difetti per ogni parte della ricostruzione', () => {
  /** Un solo difetto: si modifica l'albero del Bianco (T1); il resto del file è valido. */
  function con(modifica: (t: Obj) => void): ReturnType<typeof esegui> {
    const tw = alberoBuono();
    modifica(tw);
    const f = fileBuono(tw);
    return esegui(f.trees, f.props);
  }
  const nodoMia = (t: Obj): Obj => t['nodes'].find((n: Obj) => n['my'] !== undefined);

  it('regola della mia mossa sbagliata (punizione al posto di migliore): scarto', () => {
    const r = con((t) => {
      nodoMia(t)['my']['rule'] = 'punizione';
    });
    expect(motivi(r).some((m) => /my diverso/.test(m))).toBe(true);
  });

  it('reach sbagliato su un nodo: scarto', () => {
    const r = con((t) => {
      t['nodes'][1]['reach'] = 0.5;
    });
    expect(motivi(r).some((m) => /reach diverso/.test(m))).toBe(true);
  });

  it('mossa dell\'avversario tolta dall\'elenco del nodo (il figlio resta nel file): scarto dell\'elenco', () => {
    const r = con((t) => {
      t['nodes'][0]['opp'] = t['nodes'][0]['opp'].filter((o: Obj) => o['uci'] !== 'e7e5');
    });
    expect(motivi(r).some((m) => /opp diverso/.test(m))).toBe(true);
  });

  it('mossa esclusa inventata: scarto', () => {
    const r = con((t) => {
      t['nodes'][0]['excluded'] = [...(t['nodes'][0]['excluded'] ?? []), { uci: 'h7h5', freq: 0.01, reason: 'rara' }];
    });
    expect(motivi(r).some((m) => /excluded diverso/.test(m))).toBe(true);
  });

  it('foglia con il motivo sbagliato: scarto', () => {
    const r = con((t) => {
      const foglia = t['nodes'].find((n: Obj) => n['leaf'] === 'dati-insufficienti');
      foglia['leaf'] = 'copertura';
    });
    expect(motivi(r).some((m) => /leaf diverso/.test(m))).toBe(true);
  });

  it('nodo tolto dal file: scarto di nodo mancante', () => {
    const r = con((t) => {
      t['nodes'].pop();
    });
    expect(motivi(r).some((m) => /mancante nel file/.test(m))).toBe(true);
  });

  it('metrica sbagliata: scarto con il nome della metrica', () => {
    const r = con((t) => {
      t['metrics']['solidityCp'] += 5;
    });
    expect(motivi(r).some((m) => /metrica solidityCp/.test(m))).toBe(true);
  });

  it('tolleranza diversa dal predefinito del file pubblicato: scarto', () => {
    const r = con((t) => {
      t['params']['toleranceCp'] = 40;
    });
    expect(motivi(r).some((m) => /tolleranza 40/.test(m))).toBe(true);
  });

  it('albero senza chiave: scarto (la ricostruzione richiede la chiave)', () => {
    const r = con((t) => {
      delete t['key'];
    });
    expect(motivi(r).some((m) => /senza chiave/.test(m))).toBe(true);
  });

  it('chiave non normalizzata: scarto', () => {
    const r = con((t) => {
      t['key'] = 'non-una-chiave';
    });
    expect(motivi(r).some((m) => /chiave/.test(m))).toBe(true);
  });

  it('livello del file diverso dal nome del file: scarto', () => {
    const f = fileBuono();
    const file = { formatVersion: 1, level: 3, trees: f.trees, proposals: f.props };
    const r = v5Repertori.esegui(ctxProva({ 'public/data/pos/00.json.gz': { records: POSIZIONI }, 'public/data/openings.json.gz': { openings: OPENINGS }, 'public/data/rep/2.json.gz': file }));
    expect(motivi(r).some((m) => /diverso da quello nel nome/.test(m))).toBe(true);
  });
});

describe('V5: proposte', () => {
  it('categoria che non corrisponde all\'indice S: scarto', () => {
    const f = fileBuono();
    const t = f.trees[0]!;
    const sbagliata = t['metrics'].S >= SYSTEM_INDEX_MIN ? 'classica-tattica' : 'sistema';
    const r = esegui(f.trees, [{ ...f.props[0]!, category: sbagliata }, f.props[1]!, ...f.props.slice(2)]);
    expect(r.scarti.some((s) => s.id === 'P1' && /categoria/.test(s.motivo))).toBe(true);
    expect(r.scarti).toHaveLength(1);
  });

  it('proposta su un albero assente: scarto', () => {
    const f = fileBuono();
    const r = esegui(f.trees, [{ id: 'P9', treeId: 'NON-C-E', category: 'sistema' }, ...f.props]);
    expect(r.scarti.some((s) => s.id === 'P9' && /albero assente/.test(s.motivo))).toBe(true);
    expect(r.scarti).toHaveLength(1);
  });

  it('meno di due proposte per il Bianco: scarto del colore w', () => {
    const f = fileBuono();
    const r = esegui(f.trees, [f.props[0]!, ...f.props.slice(2)]);
    expect(r.scarti.some((s) => s.id === 'colore w' && /minimo è 2/.test(s.motivo))).toBe(true);
    expect(r.scarti).toHaveLength(1);
  });

  it('meno di due proposte per il Nero: scarto del colore b', () => {
    const f = fileBuono();
    const r = esegui(f.trees, [...f.props.slice(0, 2), f.props[2]!]);
    expect(r.scarti.some((s) => s.id === 'colore b' && /minimo è 2/.test(s.motivo))).toBe(true);
  });

  it('file senza alberi: scarto per ciascuno dei due colori', () => {
    const r = esegui([], []);
    expect(r.scarti.map((s) => s.id)).toEqual(['colore w', 'colore b']);
  });

  it('file con alberi di un solo colore (solo del Bianco): scarto del colore b, non del w', () => {
    const f = fileBuono();
    const r = esegui([f.trees[0]!], f.props.slice(0, 2));
    expect(r.scarti.map((s) => s.id)).toEqual(['colore b']);
  });
});

describe('V5: prima mossa del Bianco per il Nero', () => {
  it('albero del Nero con una chiave che non è nelle aperture pubblicate: prima mossa non ricavabile, scarto', () => {
    const f = fileBuono();
    const orfano = { id: 'T3', color: 'b', level: 2, key: E4E5G, firstMove: 'g1f3', params: { toleranceCp: 30, maxMoves: 20 }, nodes: [], metrics: {} };
    const r = esegui([...f.trees, orfano], f.props);
    expect(r.scarti.some((s) => s.id === 'T3' && /prima mossa del Bianco non ricavabile/.test(s.motivo))).toBe(true);
  });
});

describe('V5: percorsi dei nodi', () => {
  it('il primo nodo è la radice, i figli portano la mossa "via"', () => {
    expect(percorsiDi([{ key: 'a' }, { key: 'b', parent: 0, via: 'e7e5' }, { key: 'c', parent: 1, via: 'g1f3' }])).toEqual({ percorsi: ['', 'e7e5', 'e7e5 g1f3'] });
  });

  it('padre che non precede il figlio, via mancante o percorsi uguali: errore', () => {
    expect(percorsiDi([{ key: 'a' }, { key: 'b', parent: 1, via: 'e7e5' }]).errore).toMatch(/padre non valido/);
    expect(percorsiDi([{ key: 'a' }, { key: 'b', parent: 0 }]).errore).toMatch(/via/);
    expect(percorsiDi([{ key: 'a' }, { key: 'b', parent: 0, via: 'e7e5' }, { key: 'c', parent: 0, via: 'e7e5' }]).errore).toMatch(/stessa sequenza/);
    expect(percorsiDi([]).errore).toMatch(/senza nodi/);
  });
});
