// DATI DI PROVA SINTETICI: chiavi, metriche e alberi inventati solo per verificare le regole di scelta
// (non sono dati scacchistici reali).
import { describe, expect, it } from 'vitest';
import type { TreeNode } from '../model/types';
import type { MetricResult, TreeMetricsResult } from './metrics';
import {
  NO_CLASSIC_MESSAGE, NO_SYSTEM_MESSAGE, checkEligibility, classifyGroup, groupId, median, prosCons, selectGroup, selectProposals, sharedMoveShare, trapList,
} from './proposals';
import type { KeyCandidate } from './proposals';

const m = (value: number | undefined): MetricResult => (value === undefined ? { available: false, reason: 'prova' } : { available: true, value, evidence: [] });
interface V { sol?: number; pop?: number; load?: number; cov?: number; S?: number; T?: number }
const metrics = (v: V): TreeMetricsResult => ({
  solidity: m('sol' in v ? v.sol : -5), popularity: m('pop' in v ? v.pop : 0.1), theoryLoad: m('load' in v ? v.load : 50),
  coverage5: m('cov' in v ? v.cov : 0.5), S: m('S' in v ? v.S : 0.3), T: m('T' in v ? v.T : 0.2),
});
const cand = (name: string, v: V, extra: Partial<KeyCandidate> = {}): KeyCandidate => ({
  treeId: `t-${name}`, name, color: 'w', level: 2, keyLine: [], metrics: metrics(v), keyGames: 1000, ...extra,
});

describe('idoneità', () => {
  const el = (v: V, keyGames: number | null = 1000) => checkEligibility({ metrics: metrics(v), ...(keyGames !== null ? { keyGames } : {}) });
  it('soglie inclusive: solidità -60, popolarità 1%, 50 partite', () => {
    expect(el({ sol: -60, pop: 0.01 }, 50)).toEqual({ eligible: true, reasons: [] });
    expect(el({ sol: -61 })).toEqual({ eligible: false, reasons: ['solidita'] });
    expect(el({ pop: 0.0099 })).toEqual({ eligible: false, reasons: ['popolarita'] });
    expect(el({}, 49)).toEqual({ eligible: false, reasons: ['campione'] });
  });
  it('popolarità 1% anche con i decimali di un prodotto (0,1 · 0,1)', () => {
    expect(el({ pop: 0.1 * 0.1 }).eligible).toBe(true);
  });
  it('dato mancante: non idonea, con il motivo', () => {
    expect(el({ sol: undefined }).reasons).toEqual(['dati-mancanti']);
    expect(el({ pop: undefined }).eligible).toBe(false);
    expect(el({}, null)).toEqual({ eligible: false, reasons: ['dati-mancanti'] });
  });
  it('più motivi insieme', () => {
    expect(el({ sol: -100, pop: 0.001 }, 10).reasons).toEqual(['solidita', 'popolarita', 'campione']);
  });
});

describe('mediana e gruppi', () => {
  it('mediana con numero dispari e pari di valori', () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 2, 3])).toBe(2.5);
    expect(median([])).toBeUndefined();
  });
  it('il gruppo è colore, livello e prima mossa (solo Nero)', () => {
    expect(groupId({ color: 'w', level: 2 })).toBe('w:2:-');
    expect(groupId({ color: 'b', level: 3, firstMove: 'e2e4' })).toBe('b:3:e2e4');
  });
});

describe('classificazione', () => {
  const cls = (cs: KeyCandidate[]) => Object.fromEntries(classifyGroup(cs).map((c) => [c.name, c.cls]));
  it('sistema se S >= 0,6 (inclusivo), anche con 0,3 · 2 che in decimali sfiora 0,6', () => {
    expect(cls([cand('A', { S: 0.6 }), cand('B', { S: 0.3 * 2 }), cand('C', { S: 0.59, T: 0 }), cand('D', { S: 0.1, T: 0.5 })]))
      .toMatchObject({ A: 'sistema', B: 'sistema' });
  });
  it('classica e tattica: S < 0,6 e T >= mediana di T tra le idonee (inclusivo)', () => {
    // T idonee: 0.1 (A, sistema), 0.2 (B), 0.4 (C), 0.6 (D): mediana 0,3
    const r = cls([cand('A', { S: 0.9, T: 0.1 }), cand('B', { S: 0.2, T: 0.2 }), cand('C', { S: 0.2, T: 0.4 }), cand('D', { S: 0.2, T: 0.6 })]);
    expect(r).toEqual({ A: 'sistema', B: 'altra', C: 'classica-tattica', D: 'classica-tattica' });
  });
  it('T uguale alla mediana è classica e tattica', () => {
    const r = cls([cand('A', { S: 0.2, T: 0.1 }), cand('B', { S: 0.2, T: 0.2 }), cand('C', { S: 0.2, T: 0.3 })]);
    expect(r).toEqual({ A: 'altra', B: 'classica-tattica', C: 'classica-tattica' });
  });
  it('la mediana usa solo le idonee: una non idonea con T enorme non la sposta', () => {
    const r = cls([cand('A', { S: 0.2, T: 0.2 }), cand('B', { S: 0.2, T: 0.3 }), cand('X', { S: 0.2, T: 0.99, sol: -200 })]);
    expect(r).toEqual({ A: 'altra', B: 'classica-tattica', X: 'non-idonea' });
  });
  it('S o T non disponibili: non classificabile, mai una stima', () => {
    expect(cls([cand('A', { S: undefined }), cand('B', { S: 0.2, T: undefined }), cand('C', { S: 0.2, T: 0.3 })]))
      .toEqual({ A: 'non-classificabile', B: 'non-classificabile', C: 'classica-tattica' });
  });
});

describe('scelta delle proposte', () => {
  const names = (g: ReturnType<typeof selectGroup>) => g.proposals.map((p) => [p.category, p.name, p.fallback?.message]);
  it('sistema: carico di teoria minimo; classica e tattica: popolarità maggiore', () => {
    const g = selectGroup([
      cand('S-grande', { S: 0.8, load: 60, pop: 0.3 }),
      cand('S-piccolo', { S: 0.7, load: 20, pop: 0.05 }),
      cand('C-diffusa', { S: 0.2, T: 0.5, pop: 0.4 }),
      cand('C-rara', { S: 0.2, T: 0.6, pop: 0.1 }),
    ]);
    expect(names(g)).toEqual([['sistema', 'S-piccolo', undefined], ['classica-tattica', 'C-diffusa', undefined]]);
    expect(g.shortfall).toBe(false);
  });
  it('parità del sistema: popolarità maggiore, poi nome', () => {
    const base = { S: 0.8, load: 30 };
    expect(selectGroup([cand('B', { ...base, pop: 0.1 }), cand('A', { ...base, pop: 0.2 }), cand('X', { S: 0.1, T: 0.9 })]).proposals[0]!.name).toBe('A');
    expect(selectGroup([cand('B', { ...base }), cand('A', { ...base }), cand('X', { S: 0.1, T: 0.9 })]).proposals[0]!.name).toBe('A');
    // l'ordine di arrivo non conta
    expect(selectGroup([cand('A', { ...base }), cand('B', { ...base }), cand('X', { S: 0.1, T: 0.9 })]).proposals[0]!.name).toBe('A');
  });
  it('parità del sistema con popolarità che differisce solo per i decimali: conta il nome', () => {
    const g = selectGroup([cand('B', { S: 0.8, load: 30, pop: 0.1 * 3 }), cand('A', { S: 0.8, load: 30, pop: 0.3 }), cand('X', { S: 0.1, T: 0.9 })]);
    expect(g.proposals[0]!.name).toBe('A');
  });
  it('parità della classica: solidità maggiore, poi nome', () => {
    const base = { S: 0.2, T: 0.5, pop: 0.2 };
    const pick = (cs: KeyCandidate[]) => selectGroup([cand('S1', { S: 0.9 }), ...cs]).proposals.find((p) => p.category === 'classica-tattica')!.name;
    expect(pick([cand('B', { ...base, sol: -5 }), cand('A', { ...base, sol: -20 })])).toBe('B');
    expect(pick([cand('B', { ...base }), cand('A', { ...base })])).toBe('A');
    expect(pick([cand('A', { ...base }), cand('B', { ...base })])).toBe('A');
  });
  it('senza nome uguale: ultima parità sull\'identificativo dell\'albero', () => {
    const g = selectGroup([cand('A', { S: 0.9 }, { treeId: 'z' }), cand('A', { S: 0.9 }, { treeId: 'b' }), cand('C', { S: 0.1, T: 1 })]);
    expect(g.proposals[0]!.treeId).toBe('b');
  });
  it('le non idonee non si propongono mai', () => {
    const g = selectGroup([cand('S-ruvida', { S: 0.9, load: 1, sol: -70 }), cand('S-ok', { S: 0.9, load: 90 }), cand('C', { S: 0.1, T: 0.5 })]);
    expect(g.proposals.map((p) => p.name)).toEqual(['S-ok', 'C']);
  });
  it('nessun sistema nei dati: si propone la migliore idonea rimasta e la scheda lo dice', () => {
    const g = selectGroup([
      cand('C1', { S: 0.2, T: 0.9, pop: 0.3 }), cand('C2', { S: 0.2, T: 0.8, pop: 0.2 }), cand('C3', { S: 0.2, T: 0.1, pop: 0.25 }),
    ]);
    expect(names(g)).toEqual([['sistema', 'C3', NO_SYSTEM_MESSAGE], ['classica-tattica', 'C1', undefined]]);
    expect(NO_SYSTEM_MESSAGE).toBe('nessun sistema adatto trovato nei dati');
    expect(g.proposals[0]!.fallback?.keyClass).toBe('altra');
  });
  it('nessuna classica e tattica: stesso trattamento, con il suo messaggio', () => {
    const g = selectGroup([cand('S1', { S: 0.9, load: 10, pop: 0.2 }), cand('S2', { S: 0.8, load: 40, pop: 0.3 })]);
    expect(names(g)).toEqual([['sistema', 'S1', undefined], ['classica-tattica', 'S2', NO_CLASSIC_MESSAGE]]);
  });
  it('né sistema né classica: due proposte riempitive, la prima nella casella del sistema', () => {
    const g = selectGroup([cand('A', { S: 0.2, T: 0.1, pop: 0.2 }), cand('B', { S: 0.2, T: 0.1, pop: 0.3 })]);
    // T uguale alla mediana per entrambe: sono classiche; quindi una è davvero classica. Verifichiamo con T diverso.
    expect(g.proposals).toHaveLength(2);
    const h = selectGroup([cand('A', { S: undefined, pop: 0.2 }), cand('B', { S: undefined, pop: 0.3 })]);
    expect(names(h)).toEqual([['sistema', 'B', NO_SYSTEM_MESSAGE], ['classica-tattica', 'A', NO_CLASSIC_MESSAGE]]);
  });
  it('una sola chiave idonea: una proposta e segnalazione di scarsità; nessuna: nessuna proposta', () => {
    const g = selectGroup([cand('A', { S: 0.9 }), cand('B', { S: 0.9, sol: -99 })]);
    expect(g.proposals).toHaveLength(1);
    expect(g.shortfall).toBe(true);
    const z = selectGroup([cand('B', { sol: -99 })]);
    expect(z.proposals).toEqual([]);
    expect(z.shortfall).toBe(true);
  });
  it('gruppi separati per colore, livello e prima mossa; ordine dei gruppi stabile', () => {
    const cs = [
      cand('N2', { S: 0.9 }, { color: 'b', firstMove: 'd2d4' }), cand('N1', { S: 0.9 }, { color: 'b', firstMove: 'e2e4' }),
      cand('N1c', { S: 0.1, T: 0.5 }, { color: 'b', firstMove: 'e2e4' }), cand('B1', { S: 0.9 }, { level: 1 }),
    ];
    const r = selectProposals(cs);
    expect(r.map((g) => g.groupId)).toEqual(['b:2:d2d4', 'b:2:e2e4', 'w:1:-']);
    expect(r[1]!.proposals.map((p) => p.name)).toEqual(['N1', 'N1c']);
    expect(r[1]).toMatchObject({ color: 'b', level: 2, firstMove: 'e2e4' });
    // stesso risultato se l'ordine di ingresso cambia
    expect(selectProposals([...cs].reverse())).toEqual(r);
  });
  it('un riempitivo ha sempre `fallback`; senza `fallback` la classe vera coincide con la casella', () => {
    const gruppi = [
      selectGroup([cand('C1', { S: 0.2, T: 0.9, pop: 0.3 }), cand('C2', { S: 0.2, T: 0.8, pop: 0.2 }), cand('C3', { S: 0.2, T: 0.1, pop: 0.25 })]),
      selectGroup([cand('S1', { S: 0.9, load: 10 }), cand('S2', { S: 0.8, load: 40 })]),
      selectGroup([cand('A', { S: undefined, pop: 0.2 }), cand('B', { S: undefined, pop: 0.3 })]),
      selectGroup([cand('S1', { S: 0.9 }), cand('C', { S: 0.1, T: 0.5 })]),
    ];
    let fill = 0;
    for (const g of gruppi) {
      for (const p of g.proposals) {
        if (p.fallback) {
          fill++;
          expect(p.fallback.keyClass).not.toBe(p.category);
          expect(p.fallback.message).toBe(p.category === 'sistema' ? NO_SYSTEM_MESSAGE : NO_CLASSIC_MESSAGE);
          // pro e contro non dicono mai a quale casella appartiene
          const testo = [...p.pros, ...p.cons].map((x) => x.text.toLowerCase()).join(' ');
          expect(testo).not.toMatch(/sistema|classic|tattic/);
        } else {
          expect(p.keyClass).toBe(p.category);
        }
      }
    }
    expect(fill).toBe(4);
  });
  it('parità tra decimali che differiscono per meno di 1e-12: stesso esito in ogni ordine di ingresso', () => {
    const base = { S: 0.8, load: 30 };
    const cs = [cand('C', { ...base, pop: 0.3 + 5e-13 }), cand('A', { ...base, pop: 0.3 }), cand('B', { ...base, pop: 0.1 * 3 }), cand('X', { S: 0.1, T: 0.9 })];
    const orders = [[0, 1, 2, 3], [3, 2, 1, 0], [1, 3, 0, 2], [2, 0, 3, 1], [0, 2, 1, 3], [1, 2, 3, 0]];
    for (const o of orders) expect(selectGroup(o.map((i) => cs[i]!)).proposals[0]!.name).toBe('A');
    expect(selectProposals([...cs].reverse())).toEqual(selectProposals(cs));
  });
  it('gruppo vuoto: errore esplicito', () => {
    expect(() => selectGroup([])).toThrow();
  });
});

// Qui le linee sono mosse legali vere (servono le posizioni); metriche e nomi delle chiavi restano inventati.
describe('chiavi sulla stessa linea (V1-073)', () => {
  const corta = ['e2e4'];
  const media = ['e2e4', 'e7e5', 'g1f3'];
  const lunga = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4'];
  const altra = ['e2e4', 'e7e5', 'g1f3', 'g8f6', 'b1c3'];
  const k = (name: string, keyLine: string[], pop: number, v: V = {}) => cand(name, { pop, ...v }, { keyLine });
  const nomi = (g: ReturnType<typeof selectGroup>) => g.proposals.map((p) => p.name);

  it('due chiavi una dentro l\'altra non si propongono insieme: resta la più specifica anche se meno popolare', () => {
    const g = selectGroup([k('Corta', corta, 0.7), k('Media', media, 0.4), k('Lunga', lunga, 0.2), k('Donna', ['d2d4'], 0.1)]);
    expect(nomi(g).sort()).toEqual(['Donna', 'Lunga']);
    expect(g.generic).toEqual([{ treeId: 't-Corta', name: 'Corta', coveredBy: 't-Lunga' }, { treeId: 't-Media', name: 'Media', coveredBy: 't-Lunga' }]);
  });
  it('solo chiavi annidate: una proposta, si dichiara e non si riempie', () => {
    const g = selectGroup([k('Corta', corta, 0.7), k('Media', media, 0.4)]);
    expect(nomi(g)).toEqual(['Media']);
    expect(g.shortfall).toBe(true);
  });
  it('una chiave più specifica ma non idonea non scarta quella generica', () => {
    const g = selectGroup([k('Corta', corta, 0.7), k('Lunga', lunga, 0.2, { sol: -90 }), k('Donna', ['d2d4'], 0.1)]);
    expect(nomi(g).sort()).toEqual(['Corta', 'Donna']);
  });
  it('trasposizione (stessa posizione): ne resta una sola', () => {
    const g = selectGroup([k('B', ['d2d4', 'g8f6', 'c2c4'], 0.3), k('A', ['c2c4', 'g8f6', 'd2d4'], 0.2)]);
    expect(nomi(g)).toEqual(['A']);
  });
  it('tra continuazioni diverse si preferisce una prima mossa diversa, se c\'è', () => {
    const g = selectGroup([k('Italiana', lunga, 0.5), k('Cavalli', altra, 0.4), k('Donna', ['d2d4'], 0.1)]);
    expect(nomi(g).sort()).toEqual(['Donna', 'Italiana']);
  });
  it('senza un\'altra prima mossa vanno bene due continuazioni diverse', () => {
    const g = selectGroup([k('Italiana', lunga, 0.5), k('Cavalli', altra, 0.4)]);
    expect(nomi(g).sort()).toEqual(['Cavalli', 'Italiana']);
    expect(g.shortfall).toBe(false);
  });
});

describe('pro e contro', () => {
  const info = (id: string, v: V, category: 'sistema' | 'classica-tattica' = 'sistema') => ({ treeId: id, label: id, category, metrics: metrics(v) });
  it('carico di teoria: "[N] posizioni da imparare" contro "[M]", con i valori e il riferimento ai dati', () => {
    const r = prosCons(info('A', { load: 25 }), [info('B', { load: 90 })]);
    expect(r.pros).toHaveLength(1);
    expect(r.cons).toEqual([]);
    expect(r.pros[0]).toMatchObject({ type: 'pro', metric: 'theoryLoad', text: '25 posizioni da imparare, contro 90 di B', value: 25, other: { treeId: 'B', value: 90 } });
    expect(r.pros[0]!.evidence).toEqual([
      { kind: 'metrica', treeId: 'A', metric: 'theoryLoad', value: 25 },
      { kind: 'metrica', treeId: 'B', metric: 'theoryLoad', value: 90 },
    ]);
    const inv = prosCons(info('B', { load: 90 }), [info('A', { load: 25 })]);
    expect(inv.cons[0]).toMatchObject({ type: 'con', metric: 'theoryLoad', text: '90 posizioni da imparare, contro 25 di A' });
  });
  it('differenza sotto la soglia: nessun pro né contro', () => {
    expect(prosCons(info('A', { load: 25 }), [info('B', { load: 30 })])).toEqual({ pros: [], cons: [] });
  });
  it('solidità e popolarità: la frase dice quanto spesso si scelgono le mosse, non quante partite', () => {
    const r = prosCons(info('A', { sol: -5, pop: 0.03 }), [info('B', { sol: -40, pop: 0.3 })]);
    expect(r.pros.map((p) => p.metric)).toEqual(['solidity']);
    expect(r.cons.map((p) => p.metric)).toEqual(['popularity']);
    expect(r.cons[0]!.text).toBe('I giocatori della fascia scelgono le tue mosse di partenza con frequenza 3%, contro 30% di B');
  });
  it('soglie di PROS_CONS_MIN_DIFF: inclusive; sotto, niente', () => {
    const base = { sol: -5, pop: 0.1, load: 50, cov: 0.5, S: 0.3, T: 0.2 };
    // -0,07 contro -0,19 pedoni, 9 posizioni, 4 punti di copertura, 12 di S: tutto trascurabile.
    expect(prosCons(info('A', { ...base, sol: -7, load: 41, cov: 0.54, S: 0.42 }), [info('B', { ...base, sol: -19 })])).toEqual({ pros: [], cons: [] });
    const r = prosCons(info('A', { sol: 0, pop: 0.15, load: 40, cov: 0.55, S: 0.15, T: 0.25 }), [info('B', { ...base, sol: -30 })]);
    expect(r.pros.map((p) => p.metric)).toEqual(['solidity', 'popularity', 'theoryLoad', 'coverage5', 'T']);
    expect(r.cons.map((p) => p.metric)).toEqual(['S']);
  });
  it('metrica non disponibile in una delle due: non si dice nulla', () => {
    expect(prosCons(info('A', { load: undefined }), [info('B', { load: 90 })])).toEqual({ pros: [], cons: [] });
    expect(prosCons(info('A', { load: 25 }), [info('B', { load: undefined })])).toEqual({ pros: [], cons: [] });
  });
  it('le frasi non usano parole vietate né giudizi senza dato', () => {
    const r = prosCons(info('A', { sol: -5, pop: 0.3, load: 10, cov: 0.9, S: 0.9, T: 0.9 }), [info('B', { sol: -70, pop: 0.01, load: 300, cov: 0.1, S: 0.1, T: 0.1 })]);
    expect(r.pros).toHaveLength(6);
    const testo = r.pros.map((p) => p.text).join(' ').toLowerCase();
    for (const w of ['lichess', 'stockfish', 'explorer', 'database', 'errore', 'vince', 'migliore']) expect(testo).not.toContain(w);
  });
  it('selectGroup collega pro e contro alle altre proposte del gruppo', () => {
    const g = selectGroup([cand('S1', { S: 0.9, load: 20, pop: 0.2 }), cand('C1', { S: 0.2, T: 0.5, pop: 0.05, load: 150 })]);
    const [s, c] = g.proposals;
    expect(s!.pros.map((p) => p.metric)).toEqual(expect.arrayContaining(['popularity', 'theoryLoad', 'S']));
    expect(c!.cons.map((p) => p.metric)).toEqual(expect.arrayContaining(['popularity', 'theoryLoad', 'S']));
    expect(s!.pros[0]!.other.treeId).toBe('t-C1');
    // ogni pro e contro cita i suoi due valori
    for (const pc of [...s!.pros, ...c!.cons]) expect(pc.evidence.filter((e) => e.kind === 'metrica')).toHaveLength(2);
  });
  it('evidence include anche i dati dell\'altra proposta', () => {
    const ev = { kind: 'metrica', treeId: 'dato', metric: 'theoryLoad', value: 1 } as const;
    const a = info('A', { load: 25 });
    const b = info('B', { load: 90 });
    a.metrics.theoryLoad = { available: true, value: 25, evidence: [{ ...ev, treeId: 'dato-A' }] };
    b.metrics.theoryLoad = { available: true, value: 90, evidence: [{ ...ev, treeId: 'dato-B' }] };
    const ids = prosCons(a, [b]).pros[0]!.evidence.map((e) => ('treeId' in e ? e.treeId : ''));
    expect(ids).toEqual(['A', 'B', 'dato-A', 'dato-B']);
  });
  it('risultato deterministico anche se cambia l\'ordine delle altre proposte', () => {
    const o = [info('B', { load: 90 }), info('C', { load: 300 })];
    expect(prosCons(info('A', { load: 25 }), o)).toEqual(prosCons(info('A', { load: 25 }), [...o].reverse()));
  });
});

describe('trappole', () => {
  const nodes: TreeNode[] = [
    { key: 'k1 w - -', ply: 1, reach: 0.5, opp: [
      { uci: 'a7a6', freq: 0.2, games: 9, cls: 'errore-utile', why: ['trappola'] },
      { uci: 'b7b6', freq: 0.1, games: 9, cls: 'errore-utile', why: ['vantaggio'] },
      { uci: 'c7c6', freq: 0.5, games: 9, cls: 'solida' },
    ] },
    { key: 'k0 w - -', ply: 3, reach: 0.4, opp: [{ uci: 'd7d6', freq: 0.25, games: 9, cls: 'errore-utile', why: ['tattica', 'vantaggio'] }] },
    { key: 'k2 w - -', ply: 3, reach: 0.4, opp: [{ uci: 'd7d5', freq: 0.25, games: 9, cls: 'errore-utile', why: ['trappola'] }] },
  ];
  it('solo tattica o trappola, per reach decrescente (parità: posizione, poi mossa)', () => {
    const t = trapList(nodes);
    expect(t.map((x) => [x.pos, x.uci, x.why])).toEqual([
      ['k0 w - -', 'd7d6', ['tattica', 'vantaggio']], // 0,1
      ['k2 w - -', 'd7d5', ['trappola']], // 0,1 (parità: posizione)
      ['k1 w - -', 'a7a6', ['trappola']], // 0,5 · 0,2 = 0,1 (parità tollerante: posizione)
    ].sort((a, b) => (a[0]! < b[0]! ? -1 : 1)));
    expect(t.every((x) => Math.abs(x.reach - 0.1) < 1e-12)).toBe(true);
  });
  it('reach decrescente e limite', () => {
    const n: TreeNode[] = [
      { key: 'p1', ply: 1, reach: 0.2, opp: [{ uci: 'a7a6', freq: 0.5, games: 9, cls: 'errore-utile', why: ['trappola'] }] },
      { key: 'p2', ply: 1, reach: 0.9, opp: [{ uci: 'a7a6', freq: 0.5, games: 9, cls: 'errore-utile', why: ['trappola'] }] },
    ];
    expect(trapList(n).map((x) => x.pos)).toEqual(['p2', 'p1']);
    expect(trapList(n, 1).map((x) => x.pos)).toEqual(['p2']);
    expect(trapList(n, 0)).toEqual([]);
    expect(trapList([])).toEqual([]);
  });
});

// Alberi piccoli finti: per ogni proposta solo le posizioni in cui muovo io (dalla seconda mossa), con mossa e reach.
describe('differenza minima tra proposte (V1-073)', () => {
  const mv = (...x: [string, string, number][]) => x.map(([pos, uci, reach]) => ({ pos, uci, reach }));
  const uguali = mv(['p1', 'g1f3', 0.6], ['p2', 'd2d4', 0.4]);
  it('mosse uguali pesate con il reach minore, sul totale del repertorio più piccolo', () => {
    const b = mv(['p1', 'g1f3', 0.2], ['p2', 'c2c3', 0.9], ['altro', 'e4e5', 1]);
    expect(sharedMoveShare(uguali, b)).toBeCloseTo(0.2, 12);
    expect(sharedMoveShare(b, uguali)).toBeCloseTo(0.2, 12);
    expect(sharedMoveShare(uguali, mv(['x', 'a2a3', 1]))).toBe(0);
    expect(sharedMoveShare(uguali, [])).toBeUndefined();
    expect(sharedMoveShare(undefined, uguali)).toBeUndefined();
  });
  it('una posizione ripetuta in un albero (trasposizione) somma i reach', () => {
    expect(sharedMoveShare(mv(['p1', 'g1f3', 0.2], ['p1', 'g1f3', 0.3], ['p2', 'd2d4', 0.5]), mv(['p1', 'g1f3', 0.5], ['p2', 'c2c3', 0.5]))).toBeCloseTo(0.5, 12);
  });
  const sys = cand('Sistema', { S: 0.8 }, { myMoves: uguali });
  it('la troppo simile non si propone: si prende la successiva e la si registra', () => {
    const g = selectGroup([
      sys,
      cand('Copia', { S: 0.2, T: 0.9, pop: 0.5 }, { myMoves: uguali }),
      cand('Diversa', { S: 0.2, T: 0.9, pop: 0.2 }, { myMoves: mv(['p1', 'b1c3', 0.6], ['p2', 'c2c3', 0.4]) }),
    ]);
    expect(g.proposals.map((p) => p.name)).toEqual(['Sistema', 'Diversa']);
    expect(g.similar).toEqual([{ treeId: 't-Copia', sameAs: 't-Sistema', share: 1 }]);
  });
  it('soglia inclusiva: metà delle mosse uguali va ancora bene', () => {
    const g = selectGroup([sys, cand('Meta', { S: 0.2 }, { myMoves: mv(['p1', 'g1f3', 0.4], ['p2', 'c2c3', 0.4]) })]);
    expect(g.proposals).toHaveLength(2);
  });
  it('solo copie: una proposta e scarsità dichiarata, mai un riempitivo uguale', () => {
    const g = selectGroup([sys, cand('Copia', { S: 0.2 }, { myMoves: uguali })]);
    expect(g.proposals.map((p) => p.name)).toEqual(['Sistema']);
    expect(g.shortfall).toBe(true);
  });
  it('se la prima scelta esclude tutte le altre ma esiste una coppia diversa, si trova', () => {
    const g = selectGroup([
      cand('Mista', { S: 0.8, load: 1 }, { myMoves: mv(['p1', 'g1f3', 1], ['p2', 'd2d4', 1]) }),
      cand('A', { S: 0.2, T: 0.5, pop: 0.3 }, { myMoves: mv(['p1', 'g1f3', 1]) }),
      cand('B', { S: 0.2, T: 0.5, pop: 0.2 }, { myMoves: mv(['p2', 'd2d4', 1]) }),
    ]);
    expect(g.proposals.map((p) => p.name)).toEqual(['B', 'A']);
  });
});
