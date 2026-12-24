// Fuori repertorio con dati FINTI (frequenze e valutazioni inventate per la prova, non contenuti).
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { applicaUci, positionKey } from '../core/chess';
import type { Evaluation, PositionRecord, RepertoireTree } from '../core/model/types';
import { OUT_OF_BOOK_MAX_MY_MOVES } from '../core/params';
import { INITIAL_FEN } from '../core/repertoire';
import type { EsitoAnalisi } from '../engine';
import { openStorage } from '../storage';
import { creaFuoriRepertorio, creaSessione, preparaPiano, principiDellaPosizione, scegliUscita } from './index';
import type { FuoriRepertorio, OpzioniFuori, PrincipioCalcolato, StatoFuori } from './index';

const fen = (...m: string[]) => m.reduce((f, u) => applicaUci(f, u), INITIAL_FEN);
const key = (...m: string[]) => positionKey(fen(...m));

/** Bianco: e4; contro e5 (preparata) Cf3. `d7d5` e `c7c6` sono giocate ma non preparate (30% in tutto). */
const albero: RepertoireTree = {
  id: 'finto', color: 'w', level: 2, params: {},
  nodes: [
    { key: key(), ply: 0, reach: 1, my: { uci: 'e2e4', rule: 'migliore' } },
    {
      key: key('e2e4'), ply: 1, reach: 1, parent: 0, via: 'e2e4', opp: [{ uci: 'e7e5', freq: 0.7, games: 100, cls: 'solida' }],
      excluded: [{ uci: 'd7d5', freq: 0.2, reason: 'rara' }, { uci: 'c7c6', freq: 0.1, reason: 'rara' }],
    },
    { key: key('e2e4', 'e7e5'), ply: 2, reach: 0.7, parent: 1, via: 'e7e5', my: { uci: 'g1f3', rule: 'migliore' } },
  ],
  metrics: { solidityCp: 0, popularity: 1, theoryLoad: 2, coverage5: 0, S: 1, T: 0 },
};
const valutazione = (mossa: string, depth = 20, cp = 50): Evaluation => ({ src: 'finto', depth, multipv: 1, pvs: [{ moves: [mossa], cp }] });
const motore = (esito: (fen: string) => EsitoAnalisi) => ({ analizza: vi.fn(async (f: string) => esito(f)), annulla: vi.fn() });
/** Motore finto: il Bianco propone d2d4, il Nero risponde a7a6. */
const fintoMotore = (depth = 12) => motore((f) => ({ tipo: 'ok', evaluation: valutazione(f.includes(' w ') ? 'd2d4' : 'a7a6', depth) }));
const dati = (records: PositionRecord[] = []): OpzioniFuori['dati'] => ({ posizione: async (k) => records.find((r) => r.key === k) ?? null });
const USCITA = ['e2e4', 'd7d5'];
const crea = (extra: Partial<OpzioniFuori> = {}): FuoriRepertorio =>
  creaFuoriRepertorio({ mosse: USCITA, colore: 'w', level: 2, dati: dati(), motore: fintoMotore(), rnd: () => 0, ...extra });
function toccaATe(f: FuoriRepertorio) {
  const s = f.stato();
  if (s.fase !== 'tocca-a-te') throw new Error(s.fase);
  return s;
}
const fine = (f: FuoriRepertorio) => {
  const s = f.stato();
  if (s.fase !== 'fine') throw new Error(s.fase);
  return s;
};

describe('scelta dell’uscita', () => {
  it('con la probabilità delle mosse non preparate, pesata sulle frequenze', () => {
    const dopoE4 = fen('e2e4');
    const rnd = (...v: number[]) => () => v.shift()!;
    expect(scegliUscita(albero, dopoE4, rnd(0.29, 0.5))).toBe('d7d5');
    expect(scegliUscita(albero, dopoE4, rnd(0.29, 0.9))).toBe('c7c6');
    expect(scegliUscita(albero, dopoE4, rnd(0.31))).toBeNull();
    expect(scegliUscita(albero, dopoE4, rnd(0.5), true)).toBe('d7d5');
  });
  it('le mosse con campione troppo piccolo non contano (foglie con dati insufficienti)', () => {
    const conEscluse = (excluded: NonNullable<RepertoireTree['nodes'][number]['excluded']>): RepertoireTree =>
      ({ ...albero, nodes: albero.nodes.map((n, i) => (i === 1 ? { ...n, excluded } : n)) });
    const piccole = conEscluse([{ uci: 'd7d5', freq: 0.6, reason: 'campione-piccolo' }, { uci: 'c7c6', freq: 0.4, reason: 'campione-piccolo' }]);
    expect(scegliUscita(piccole, fen('e2e4'), () => 0)).toBeNull();
    expect(scegliUscita(piccole, fen('e2e4'), () => 0, true)).toBeNull();
    const miste = conEscluse([{ uci: 'd7d5', freq: 0.6, reason: 'campione-piccolo' }, { uci: 'c7c6', freq: 0.1, reason: 'rara' }]);
    expect(scegliUscita(miste, fen('e2e4'), () => 0)).toBe('c7c6');
    expect(scegliUscita(miste, fen('e2e4'), () => 0.2)).toBeNull();
  });
  it('nessuna mossa esclusa nei dati: nessuna uscita', () => {
    expect(scegliUscita(albero, fen(), () => 0, true)).toBeNull();
  });
});

describe('controlli dei principi', () => {
  const trova = <C extends PrincipioCalcolato['check']>(v: PrincipioCalcolato[], c: C) =>
    v.find((p) => p.check === c) as Extract<PrincipioCalcolato, { check: C }>;

  it('un controllo per principio, per il mio lato, con il testo del file', () => {
    const v = principiDellaPosizione(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'g8f6', 'e1g1'], 'w');
    expect(v.map((p) => p.check).sort()).toEqual(['centro', 'donnaPresto', 'pezziIndifesi', 'sicurezzaRe', 'stessoPezzo', 'sviluppo', 'torriCollegate']);
    expect(v.every((p) => p.testo.length > 0 && p.stato === 'bozza')).toBe(true);
    expect(trova(v, 'sviluppo').sviluppati).toBe(2);
    expect(trova(v, 'sicurezzaRe')).toMatchObject({ haArroccato: true, postoArrocco: 'corto', suCasaIniziale: false });
    expect(trova(v, 'centro').pedoni).toEqual(['e4']);
  });
  it('usa la storia e il lato giusto', () => {
    const mosse = ['e2e4', 'd7d5', 'e4d5', 'd8d5'];
    expect(trova(principiDellaPosizione(mosse, 'b'), 'donnaPresto').presto).toBe(true);
    expect(trova(principiDellaPosizione(mosse, 'w'), 'donnaPresto').presto).toBe(false);
  });
  it('sotto scacco i pezzi indifesi non si stabiliscono', () => {
    expect(trova(principiDellaPosizione(['e2e4', 'd7d6', 'f1b5'], 'b'), 'pezziIndifesi').case).toBeNull();
  });
});

describe('deviazione', () => {
  it('suggerimento del motore con valutazione a parole e profondità', async () => {
    const f = crea();
    expect(toccaATe(f)).toMatchObject({ numero: 1, massimo: 3, mosse: USCITA, fen: fen(...USCITA), suggerimento: { stato: 'in-arrivo' } });
    await f.attendiSuggerimento();
    expect(toccaATe(f).suggerimento).toEqual({ stato: 'pronto', uci: 'd2d4', valutazione: { lato: 'w', scala: 'leggero-vantaggio' }, depth: 12, src: 'finto' });
  });

  it('l’analisi salvata (profondità 18) vale senza motore', async () => {
    const f = crea({ motore: null, dati: dati([{ key: key(...USCITA), eval: valutazione('e4d5', 18, -400) }]) });
    await f.attendiSuggerimento();
    expect(toccaATe(f).suggerimento).toMatchObject({ uci: 'e4d5', valutazione: { lato: 'b', scala: 'vantaggio-decisivo' }, depth: 18 });
  });

  it.each([
    ['assente', null],
    ['troppo poco profondo', fintoMotore(9)],
    ['guasto', motore(() => { throw new Error('boom'); })],
    ['con una mossa illegale', motore(() => ({ tipo: 'ok', evaluation: valutazione('a1a8') }))],
  ])('motore %s: lo si dice, i principi restano', async (_n, m) => {
    const f = crea({ motore: m });
    await f.attendiSuggerimento();
    expect(toccaATe(f).suggerimento).toEqual({ stato: 'non-disponibile', testo: 'Analisi non disponibile' });
    expect(toccaATe(f).principi).toHaveLength(7);
  });

  it('al massimo N mie mosse, poi fine', async () => {
    const delNero = ['a7a6', 'h7h6'];
    const f = crea({ motore: motore((x) => ({ tipo: 'ok', evaluation: valutazione(x.includes(' w ') ? 'd2d4' : delNero.shift()!) })), rnd: () => 0 });
    // Il suggerimento interroga il motore solo quando tocca a me (Bianco): le mosse del Nero sono le sue risposte.
    await f.muovi('a2a3');
    await f.muovi('h2h3');
    expect(toccaATe(f).numero).toBe(OUT_OF_BOOK_MAX_MY_MOVES);
    await f.muovi('b2b3');
    expect(fine(f)).toMatchObject({ motivo: 'limite', mosse: [...USCITA, 'a2a3', 'a7a6', 'h2h3', 'h7h6', 'b2b3'] });
    await f.muovi('c2c3');
    expect(fine(f).motivo).toBe('limite');
  });

  it('l’avversario risponde con una mossa giocata alla fascia scelta', async () => {
    const q = [...USCITA, 'a2a3'];
    const stats = { 2: { src: 'finto', games: 10, white: 0, draws: 0, black: 0, otherGames: 0, moves: [{ uci: 'c8f5', games: 10, white: 0, draws: 0, black: 0 }] } };
    const f = crea({ dati: dati([{ key: key(...q), stats }]) });
    await f.muovi('a2a3');
    expect(toccaATe(f).mosse).toEqual([...q, 'c8f5']);
  });

  it('mossa illegale ignorata; senza mosse dell’avversario si chiude', async () => {
    const f = crea({ motore: null });
    await f.muovi('e1e8');
    expect(f.stato().fase).toBe('tocca-a-te');
    await f.muovi('a2a3');
    expect(fine(f).motivo).toBe('senza-mossa');
  });

  it('dati che non arrivano: non resta bloccata', async () => {
    const f = crea({ attesaDatiMs: 10, dati: { posizione: () => new Promise<never>(() => undefined) } });
    await f.muovi('a2a3');
    expect(toccaATe(f).numero).toBe(2);
  });

  it('un’analisi annullata che finisce tardi non fa dimenticare quella nuova', async () => {
    const attese: ((e: EsitoAnalisi) => void)[] = [];
    const m = { analizza: vi.fn(() => new Promise<EsitoAnalisi>((ok) => { attese.push(ok); })), annulla: vi.fn() };
    const stats = { 2: { src: 'finto', games: 10, white: 0, draws: 0, black: 0, otherGames: 0, moves: [{ uci: 'c8f5', games: 10, white: 0, draws: 0, black: 0 }] } };
    const f = crea({ motore: m, dati: dati([{ key: key(...USCITA, 'a2a3'), stats }]) });
    await vi.waitFor(() => expect(m.analizza).toHaveBeenCalledTimes(1));
    const vecchia = f.attendiSuggerimento();
    await f.muovi('a2a3');
    await vi.waitFor(() => expect(m.analizza).toHaveBeenCalledTimes(2));
    attese[0]!({ tipo: 'ok', evaluation: valutazione('d2d4') });
    await vecchia;
    f.fermati();
    expect(m.annulla).toHaveBeenCalledTimes(2);
  });

  it('fermati e risultati in ritardo', async () => {
    let risolvi!: (e: EsitoAnalisi) => void;
    const m = { analizza: vi.fn(() => new Promise<EsitoAnalisi>((ok) => { risolvi = ok; })), annulla: vi.fn() };
    const f = crea({ motore: m });
    await vi.waitFor(() => expect(m.analizza).toHaveBeenCalled());
    const stati: StatoFuori[] = [];
    f.iscrivi((s) => stati.push(s));
    f.fermati();
    expect(m.annulla).toHaveBeenCalled();
    risolvi({ tipo: 'ok', evaluation: valutazione('d2d4') });
    await f.attendiSuggerimento();
    expect(stati.map((s) => s.fase)).toEqual(['fine']);
  });
});

describe('deviazione dentro la sessione', () => {
  beforeEach(() => localStorage.clear()); // il giorno della deviazione si ricorda lì

  async function sessione() {
    const storage = await openStorage({ factory: new IDBFactory() });
    const now = () => new Date('2026-03-10T09:00:00Z');
    const oggi = await preparaPiano({ storage, alberi: [albero], now: now(), timeZone: 'UTC' });
    const s = creaSessione({ storage, alberi: [albero], oggi, modo: 'impara', dati: { ...dati(), confutazioni: async () => null }, motore: null, timeZone: 'UTC', now, seme: 1 });
    s.avanti(); // presentazione della radice
    return { s, storage };
  }

  it('solo dopo una risposta giusta; non salva nulla e la sessione riprende con la scacchiera ripristinata', async () => {
    const { s, storage } = await sessione();
    expect(s.uscita({ sempre: true })).toBeNull();
    await s.rispondi('e2e4');
    const f = s.uscita({ sempre: true })!;
    expect(['d7d5', 'c7c6']).toContain(toccaATe(f).mosse[1]);
    expect(s.uscita({ sempre: true })).toBeNull();
    await f.muovi('a2a3');
    expect(await storage.reviews.count()).toBe(1);
    expect(await storage.cards.list()).toHaveLength(1);
    s.avanti();
    s.avanti(); // presentazione successiva
    expect(s.stato()).toMatchObject({ fase: 'domanda', progresso: { fatte: 1, totale: 2 } });
  });

  it('al massimo una deviazione per sessione, anche se quasi ogni mossa uscirebbe', async () => {
    // A ogni mia mossa l'avversario esce di sicuro (frequenza 1).
    const sempre: RepertoireTree = {
      ...albero,
      nodes: [
        albero.nodes[0]!,
        { ...albero.nodes[1]!, excluded: [{ uci: 'd7d5', freq: 1, reason: 'rara' }] },
        albero.nodes[2]!,
        { key: key('e2e4', 'e7e5', 'g1f3'), ply: 3, reach: 0.7, parent: 2, via: 'g1f3', excluded: [{ uci: 'd7d6', freq: 1, reason: 'rara' }] },
      ],
    };
    const storage = await openStorage({ factory: new IDBFactory() });
    const now = () => new Date('2026-03-10T09:00:00Z');
    const oggi = await preparaPiano({ storage, alberi: [sempre], now: now(), timeZone: 'UTC' });
    const s = creaSessione({ storage, alberi: [sempre], oggi, modo: 'impara', dati: { ...dati(), confutazioni: async () => null }, motore: null, timeZone: 'UTC', now, seme: 1 });
    s.avanti();
    await s.rispondi('e2e4');
    expect(s.uscita()).not.toBeNull();
    s.avanti(); // fuori dalla deviazione
    s.avanti(); // presentazione successiva
    await s.rispondi('g1f3');
    expect(s.stato().fase).toBe('giusta');
    expect(s.uscita()).toBeNull();
  });

  it('dopo una ricarica la deviazione di oggi si ricorda; domani si può uscire di nuovo', async () => {
    const sempre: RepertoireTree = { ...albero, nodes: albero.nodes.map((n, i) => (i === 1 ? { ...n, excluded: [{ uci: 'd7d5', freq: 1, reason: 'rara' as const }] } : n)) };
    const prima = async (giorno: string) => {
      const storage = await openStorage({ factory: new IDBFactory() });
      const now = () => new Date(`${giorno}T09:00:00Z`);
      const oggi = await preparaPiano({ storage, alberi: [sempre], now: now(), timeZone: 'UTC' });
      const s = creaSessione({ storage, alberi: [sempre], oggi, modo: 'impara', dati: { ...dati(), confutazioni: async () => null }, motore: null, timeZone: 'UTC', now, seme: 1 });
      s.avanti();
      await s.rispondi('e2e4');
      return s;
    };
    expect((await prima('2026-03-10')).uscita()).not.toBeNull();
    expect((await prima('2026-03-10')).uscita()).toBeNull(); // sessione nuova, come dopo la ricarica
    expect((await prima('2026-03-11')).uscita()).not.toBeNull();
  });

  it('il passo successivo non continua la scacchiera', async () => {
    const { s } = await sessione();
    await s.rispondi('e2e4');
    s.uscita({ sempre: true });
    s.avanti();
    expect(s.stato()).toMatchObject({ fase: 'presentazione', passo: { continua: false, mosse: ['e7e5'] } });
  });
});
