// Sessione di allenamento con dati FINTI e piccoli (alberi e valutazioni inventati per la prova, non contenuti).
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it, vi } from 'vitest';
import { applicaUci, positionKey } from '../core/chess';
import { verifyFact } from '../core/explain';
import type { ExplainData } from '../core/explain';
import type { Evaluation, Explanation, Fact, PositionRecord, RefutationSet, RepertoireTree, TreeNode } from '../core/model/types';
import { INITIAL_FEN } from '../core/repertoire';
import { DatiError } from '../data';
import type { EsitoAnalisi } from '../engine';
import { exportBackup, importBackup, openStorage } from '../storage';
import type { Storage } from '../storage';
import { allineaSchede, creaSessione, preparaPiano } from './index';
import type { OpzioniSessione, SessioneAllenamento, StatoSessione } from './index';

const fen = (...m: string[]) => m.reduce((f, u) => applicaUci(f, u), INITIAL_FEN);
const key = (...m: string[]) => positionKey(fen(...m));
const id = (...m: string[]) => `w:${key(...m)}`;

/** Bianco: e4; contro e5 (70%) Cf3, Cc6, Ac4; contro c5 (30%) Cf3. */
function albero(mia = 'g1f3'): RepertoireTree {
  const nodes: TreeNode[] = [];
  const nodo = (mosse: string[], reach: number, parent: number | undefined, extra: Partial<TreeNode>) => {
    nodes.push({ key: key(...mosse), ply: mosse.length, reach, ...(parent !== undefined ? { parent, via: mosse.at(-1)! } : {}), ...extra });
    return nodes.length - 1;
  };
  const my = (uci: string) => ({ my: { uci, rule: 'migliore' as const } });
  const opp = (...v: [string, number][]) => ({ opp: v.map(([uci, freq]) => ({ uci, freq, games: 100, cls: 'solida' as const })) });
  const r = nodo([], 1, undefined, my('e2e4'));
  const a = nodo(['e2e4'], 1, r, opp(['e7e5', 0.7], ['c7c5', 0.3]));
  const e5 = nodo(['e2e4', 'e7e5'], 0.7, a, my(mia));
  const c5 = nodo(['e2e4', 'c7c5'], 0.3, a, my('g1f3'));
  const nf3 = nodo(['e2e4', 'e7e5', mia], 0.7, e5, opp(['b8c6', 1]));
  nodo(['e2e4', 'e7e5', mia, 'b8c6'], 0.7, nf3, my('f1c4'));
  nodo(['e2e4', 'c7c5', 'g1f3'], 0.3, c5, { leaf: 'copertura' });
  return { id: 'finto', color: 'w', level: 2, key: 'Finta', params: {}, nodes, metrics: { solidityCp: 0, popularity: 1, theoryLoad: 4, coverage5: 0, S: 1, T: 0 } };
}
const ROOT = id(), E5 = id('e2e4', 'e7e5'), C5 = id('e2e4', 'c7c5'), DEEP = id('e2e4', 'e7e5', 'g1f3', 'b8c6');

const valutazione = (pvs: Evaluation['pvs'], depth = 20): Evaluation => ({ src: 'finto', depth, multipv: pvs.length, pvs });
/** Posizione dopo e4 e5: g1f3 (mia), b1c3 entro tolleranza, d2d4 fuori. */
const posE5: PositionRecord = {
  key: key('e2e4', 'e7e5'),
  eval: valutazione([{ moves: ['g1f3'], cp: 30 }, { moves: ['b1c3'], cp: 10 }, { moves: ['d2d4'], cp: -40 }]),
};
/** Dopo l'errore Aa6: il Nero cattura l'alfiere. */
const dopoAa6 = (depth = 20) => valutazione([{ moves: ['b7a6', 'd2d3', 'd7d6'], cp: -350 }], depth);
const ERRORE = 'f1a6';

interface Finti { records?: PositionRecord[]; conf?: RefutationSet[]; confRotte?: boolean }
const fintiDati = (f: Finti = {}): OpzioniSessione['dati'] => ({
  posizione: async (k) => (f.records ?? [posE5]).find((r) => r.key === k) ?? null,
  confutazioni: async (k) => {
    if (f.confRotte) throw new DatiError('rovinato', 'conf', 'finto');
    return f.conf?.find((r) => r.key === k) ?? null;
  },
});
const fintoMotore = (esito: (fen: string) => EsitoAnalisi | Promise<EsitoAnalisi>) => ({ analizza: vi.fn(async (f: string) => esito(f)), annulla: vi.fn() });

let factory = new IDBFactory();
let orologio = new Date('2026-03-10T09:00:00Z');
const now = () => orologio;
const avanza = (ms: number) => { orologio = new Date(orologio.getTime() + ms); };
const apri = () => openStorage({ factory, now });
async function nuovo(): Promise<Storage> {
  factory = new IDBFactory();
  orologio = new Date('2026-03-10T09:00:00Z');
  return apri();
}

/** `presentando`: lascia vedere le presentazioni; altrimenti i test le superano subito con `avanti()`. */
type Extra = Partial<OpzioniSessione> & { alberi?: RepertoireTree[]; dailyNew?: number; presentando?: boolean };
function senzaPresentazioni(s: SessioneAllenamento): SessioneAllenamento {
  const passa = () => { if (s.stato().fase === 'presentazione') s.avanti(); };
  passa();
  return {
    ...s,
    avanti: () => { s.avanti(); passa(); },
    salta: () => { s.salta(); passa(); },
    ancora: () => { s.ancora(); passa(); },
  };
}
async function sessione(storage: Storage, extra: Extra = {}): Promise<SessioneAllenamento> {
  const alberi = extra.alberi ?? [albero()];
  const timeZone = extra.timeZone ?? 'Europe/Rome';
  const oggi = await preparaPiano({ storage, alberi, now: now(), timeZone, ...(extra.dailyNew !== undefined ? { dailyNew: extra.dailyNew } : {}) });
  const s = creaSessione({ storage, oggi, modo: 'piano', dati: fintiDati(), motore: null, now, seme: 1, ...extra, alberi, timeZone });
  return extra.presentando ? s : senzaPresentazioni(s);
}

function domanda(s: SessioneAllenamento) {
  const st = s.stato();
  if (st.fase !== 'domanda') throw new Error(`fase ${st.fase}`);
  return st;
}
function in_<F extends StatoSessione['fase']>(s: SessioneAllenamento, f: F) {
  const st = s.stato();
  expect(st.fase).toBe(f);
  return st as Extract<StatoSessione, { fase: F }>;
}
const GIUSTE: Record<string, string> = { [ROOT]: 'e2e4', [E5]: 'g1f3', [C5]: 'g1f3', [DEEP]: 'f1c4' };
/** Risponde giusto alla domanda corrente e va avanti. */
async function giusta(s: SessioneAllenamento) {
  const c = domanda(s).passo.cardId;
  avanza(1000);
  await s.rispondi(GIUSTE[c]!);
  expect(s.stato().fase).toBe('giusta');
  s.avanti();
  return c;
}
/** Porta la sessione alla posizione dopo e4 e5. */
async function finoA(s: SessioneAllenamento, card: string) {
  while (domanda(s).passo.cardId !== card) await giusta(s);
}

describe('linea e mosse dell’avversario', () => {
  it('impara: parte dalla radice, continua la linea, poi riparte; alla fine riepilogo', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { modo: 'impara', presentando: true });
    const passi = [];
    while (s.stato().fase !== 'fine') {
      // La linea si legge dalla presentazione: la domanda che segue ripristina la scacchiera.
      const { passo } = in_(s, 'presentazione');
      s.avanti();
      // La posizione mostrata è quella che si ottiene giocando `mosse` da `fenPartenza`, ed è quella della scheda.
      expect(passo.mosse.reduce((f, m) => applicaUci(f, m), passo.fenPartenza)).toBe(passo.fen);
      expect(`w:${positionKey(passo.fen)}`).toBe(passo.cardId);
      expect(passo.nuova).toBe(true);
      passi.push(passo);
      await giusta(s);
    }
    expect(passi.map((p) => p.cardId).sort()).toEqual([ROOT, E5, C5, DEEP].sort());
    expect(passi[0]!.cardId).toBe(ROOT);
    expect(passi[0]!.mosse).toEqual([]);
    expect(passi[1]!.continua).toBe(true);
    expect(passi[1]!.mosse).toHaveLength(1); // solo la mossa dell'avversario: la mia è già sulla scacchiera
    expect(passi.some((p) => !p.continua && p.mosse.length > 1)).toBe(true); // nuova linea: l'app gioca fino alla posizione
    const fine = in_(s, 'fine');
    expect(fine.motivo).toBe('completata');
    expect(fine.puoAncora).toBe(false);
    expect(fine.riepilogo).toMatchObject({ posizioni: 4, totale: 4, giusteAlPrimoColpo: 4, daRivedere: 0, errori: [] });
    expect((await storage.cards.list()).length).toBe(4);
    expect((await storage.reviews.list()).every((r) => r.rating === 3 && r.correct)).toBe(true);
  });

  it('con lo stesso seme le stesse mosse; al variare del seme seguono le frequenze', async () => {
    const storage = await nuovo();
    const secondo = async (seme: number) => {
      const oggi = await preparaPiano({ storage, alberi: [albero()], now: now(), timeZone: 'UTC' });
      // Solo le due posizioni dopo la mossa dell'avversario: la scelta tra e5 e c5 è casuale.
      const solo = { ...oggi, piano: { ...oggi.piano, news: [E5, C5] } };
      const s = senzaPresentazioni(creaSessione({ storage, alberi: [albero()], oggi: solo, modo: 'impara', dati: fintiDati(), motore: null, timeZone: 'UTC', now, seme }));
      return domanda(s).passo.mosse[1]!;
    };
    expect(await secondo(5)).toBe(await secondo(5));
    let e5 = 0;
    for (let i = 0; i < 400; i++) if (await secondo(i * 7919 + 1) === 'e7e5') e5++;
    expect(e5 / 400).toBeGreaterThan(0.6);
    expect(e5 / 400).toBeLessThan(0.8);
  });
});

describe('voti, suggerimento, salta', () => {
  it('suggerimento in due passi: voto Hard', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    s.suggerimento();
    expect(domanda(s).suggerimento).toEqual({ da: 'e2' });
    s.suggerimento();
    s.suggerimento();
    expect(domanda(s).suggerimento).toEqual({ da: 'e2', a: 'e4' });
    avanza(4200);
    await s.rispondi('e2e4');
    expect(in_(s, 'giusta').voto).toBe('hard');
    expect((await storage.reviews.list())[0]).toMatchObject({ rating: 2, hintUsed: true, correct: true, ms: 4200 });
  });

  it('riepilogo: ogni posizione in una sola voce, anche quella giusta con un aiuto', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    s.suggerimento();
    await s.rispondi('e2e4');
    s.avanti();
    s.fermati();
    expect(in_(s, 'fine').riepilogo).toMatchObject({ posizioni: 1, giusteAlPrimoColpo: 0, daRivedere: 1, saltate: 0 });
  });

  it('riepilogo: una posizione sbagliata e poi saltata è solo «da rivedere», non anche «saltata»', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    await s.rispondi('d2d4');
    s.avanti();
    await finoA(s, ROOT);
    s.salta();
    while (s.stato().fase !== 'fine') await giusta(s);
    expect(in_(s, 'fine').riepilogo).toMatchObject({ posizioni: 4, giusteAlPrimoColpo: 3, daRivedere: 1, saltate: 0 });
  });

  it('salta: nessun voto, la posizione resta per la prossima volta', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    s.salta();
    expect(domanda(s).passo.cardId).not.toBe(ROOT);
    expect(domanda(s).progresso).toEqual({ fatte: 1, totale: 4 });
    while (s.stato().fase !== 'fine') await giusta(s);
    expect(in_(s, 'fine').riepilogo).toMatchObject({ saltate: 1, posizioni: 3 });
    expect((await storage.cards.list()).map((c) => c.id)).not.toContain(ROOT);
    expect(domanda(await sessione(storage)).passo.cardId).toBe(ROOT);
  });

  it('mossa illegale ignorata; doppio tocco: un solo ripasso', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    await s.rispondi('e2e5');
    await s.rispondi('ciao');
    expect(s.stato().fase).toBe('domanda');
    await Promise.all([s.rispondi('e2e4'), s.rispondi('d2d4')]);
    expect(await storage.reviews.count()).toBe(1);
    expect(s.stato().fase).toBe('giusta');
  });

  it('«Fermati qui» mentre si salva: la risposta data resta salvata', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    const risposta = s.rispondi('e2e4');
    s.fermati();
    await risposta;
    expect(s.stato().fase).toBe('fine');
    expect(await storage.reviews.count()).toBe(1);
  });

  it('salvataggio fallito: avviso, nessun avanzamento, si può ripetere', async () => {
    const storage = await nuovo();
    const vero = storage.recordReview;
    const spia = vi.spyOn(storage, 'recordReview').mockRejectedValueOnce(Object.assign(new Error('Spazio esaurito'), { name: 'StorageError' }));
    const s = await sessione(storage);
    await s.rispondi('e2e4');
    expect(domanda(s).avviso).toBe('Spazio esaurito');
    expect(await storage.reviews.count()).toBe(0);
    spia.mockImplementation(vero);
    await s.rispondi('e2e4');
    expect(s.stato().fase).toBe('giusta');
    expect(await storage.reviews.count()).toBe(1);
  });
});

describe('salvataggio fallito dopo «Fermati qui»', () => {
  it('l’avviso compare anche in fase «fine»', async () => {
    const storage = await nuovo();
    vi.spyOn(storage, 'recordReview').mockRejectedValueOnce(Object.assign(new Error('Spazio esaurito'), { name: 'StorageError' }));
    const s = await sessione(storage);
    const risposta = s.rispondi('e2e4');
    s.fermati();
    await risposta;
    expect(in_(s, 'fine')).toMatchObject({ motivo: 'fermata', avviso: 'Spazio esaurito' });
  });
});

describe('errore', () => {
  it('registra subito, poi analizza col motore; spiegazione solo con fatti verificati', async () => {
    const storage = await nuovo();
    const motore = fintoMotore(() => ({ tipo: 'ok', evaluation: dopoAa6() }));
    const s = await sessione(storage, { motore });
    await finoA(s, E5);
    const stati: StatoSessione[] = [];
    s.iscrivi((x) => stati.push(x));
    avanza(1000);
    await s.rispondi(ERRORE);
    expect(stati[0]).toMatchObject({ fase: 'errore', confutazione: { stato: 'in-arrivo' }, mossaGiusta: 'g1f3' });
    expect((await storage.reviews.list()).at(-1)).toMatchObject({ rating: 1, correct: false, answerUci: ERRORE, cardId: E5 });
    await s.attendiConfutazione();
    const c = in_(s, 'errore').confutazione;
    if (c.stato !== 'pronta') throw new Error(c.stato);
    expect(motore.analizza).toHaveBeenCalledWith(c.fenDopo);
    expect(c.linea).toEqual(['b7a6', 'd2d3', 'd7d6']);
    const tipi = c.spiegazione!.facts.map((f) => f.type);
    expect(tipi).toContain('materiale');
    for (const t of tipi) expect(['materiale', 'matto', 'valutazione', 'statico', 'effetto', 'migliore']).toContain(t);
  });

  /** Errore dopo e4 e5 con un motore che si ferma alla profondità indicata. */
  async function dalVivo(depth: number) {
    const s = await sessione(await nuovo(), { motore: fintoMotore(() => ({ tipo: 'ok', evaluation: dopoAa6(depth) })) });
    await finoA(s, E5);
    await s.rispondi(ERRORE);
    await s.attendiConfutazione();
    return in_(s, 'errore').confutazione;
  }

  it('dal vivo a profondità 12: linea, materiale e valutazione; solo fatti ammessi', async () => {
    const c = await dalVivo(12);
    if (c.stato !== 'pronta') throw new Error(c.stato);
    expect(c.linea).toEqual(['b7a6', 'd2d3', 'd7d6']);
    const tipi = c.spiegazione!.facts.map((f) => f.type);
    expect(tipi).toContain('materiale');
    expect(tipi).toContain('valutazione');
    for (const t of tipi) expect(['materiale', 'matto', 'valutazione', 'statico', 'effetto', 'migliore']).toContain(t);
  });

  it('dal vivo a profondità 9: nulla', async () => {
    expect(await dalVivo(9)).toEqual({ stato: 'non-disponibile', testo: 'Analisi non disponibile' });
  });

  it('verificatore: la profondità 10-17 vale solo con `dalVivo`, e solo per i fatti dal vivo', () => {
    const q = key('e2e4', 'e7e5', ERRORE);
    const dati = (depth: number, extra: Partial<ExplainData> = {}): ExplainData => ({
      position: (k) => (k === q ? { key: q, eval: dopoAa6(depth) } : undefined), ...extra,
    });
    const materiale: Fact = { type: 'materiale', base: q, line: ['b7a6', 'd2d3', 'd7d6'], side: 'b', points: 3 };
    expect(verifyFact(materiale, dati(12))).toMatchObject({ ok: false });
    expect(verifyFact(materiale, dati(12, { dalVivo: false }))).toMatchObject({ ok: false });
    expect(verifyFact(materiale, dati(12, { minDepth: 10 }))).toMatchObject({ ok: false });
    expect(verifyFact(materiale, dati(12, { dalVivo: true }))).toEqual({ ok: true });
    expect(verifyFact(materiale, dati(9, { dalVivo: true }))).toMatchObject({ ok: false });
    expect(verifyFact(materiale, dati(12, { dalVivo: true, minDepth: 14 }))).toMatchObject({ ok: false });
    const migliore: Fact = { type: 'migliore', pos: q, uci: 'b7a6' };
    expect(verifyFact(migliore, dati(20))).toEqual({ ok: true });
    expect(verifyFact(migliore, dati(20, { dalVivo: true }))).toMatchObject({ ok: false });
  });

  it('doppio tocco su una mossa sbagliata: un solo ripasso e un solo errore', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    domanda(s);
    await Promise.all([s.rispondi('d2d4'), s.rispondi('h2h3')]);
    expect(await storage.reviews.count()).toBe(1);
    s.fermati();
    expect(in_(s, 'fine').riepilogo.errori).toEqual([{ cardId: ROOT, giocata: 'd2d4', giusta: 'e2e4', volte: 1 }]);
  });

  it('chiusura durante l’analisi: l’errore è già salvato e torna alla ripresa', async () => {
    const storage = await nuovo();
    let risolvi!: (e: EsitoAnalisi) => void;
    const motore = fintoMotore(() => new Promise<EsitoAnalisi>((ok) => { risolvi = ok; }));
    const s = await sessione(storage, { motore });
    await finoA(s, E5);
    await s.rispondi(ERRORE);
    await vi.waitFor(() => expect(motore.analizza).toHaveBeenCalled());
    s.chiudi();
    storage.close();
    risolvi({ tipo: 'ok', evaluation: dopoAa6() });
    const dopo = await apri();
    expect((await dopo.reviews.list({ cardId: E5 })).map((r) => r.rating)).toEqual([1]);
    const s2 = await sessione(dopo);
    while (s2.stato().fase !== 'fine') {
      if (domanda(s2).passo.cardId === E5) break;
      await giusta(s2);
    }
    expect(domanda(s2).passo).toMatchObject({ cardId: E5, riproposta: true });
  });

  it.each([
    ['lettura fallita', async (): Promise<never> => { throw new DatiError('rovinato', 'pos', 'finto'); }],
    ['dati che non arrivano', () => new Promise<never>(() => undefined)],
  ])('%s: la risposta si salva, non è un errore e non c’è confutazione', async (_n, posizione) => {
    const storage = await nuovo();
    const motore = fintoMotore(() => ({ tipo: 'ok', evaluation: dopoAa6() }));
    const s = await sessione(storage, { motore, attesaDatiMs: 20, dati: { ...fintiDati(), posizione } });
    domanda(s);
    await s.rispondi('d2d4');
    expect(in_(s, 'non-giudicata')).toMatchObject({ mossaGiocata: 'd2d4', mossaGiusta: 'e2e4' });
    expect(motore.analizza).not.toHaveBeenCalled();
    expect((await storage.reviews.list())[0]).toMatchObject({ rating: 1, correct: false, log: { nonGiudicata: 1 } });
    s.fermati();
    expect(in_(s, 'fine').riepilogo).toMatchObject({ daRivedere: 1, errori: [] });
  });

  it('dopo un errore o un’alternativa la scacchiera si ripristina, con la stessa linea', async () => {
    for (const [mossa, fase] of [['b1c3', 'alternativa'], ['d2d4', 'errore']] as const) {
      const s = await sessione(await nuovo(), { modo: 'impara' });
      await finoA(s, E5);
      // Si sbaglia a metà linea: la posizione seguente continuerebbe da qui.
      await s.rispondi(mossa);
      expect(s.stato().fase).toBe(fase);
      s.avanti();
      const p = domanda(s).passo;
      expect(p.cardId).toBe(DEEP);
      expect(p.continua).toBe(false);
      expect(p.mosse).toHaveLength(1);
      expect(p.mosse.reduce((f, m) => applicaUci(f, m), p.fenPartenza)).toBe(p.fen);
    }
  });

  it('dopo un errore la scacchiera si ripristina già nella presentazione successiva', async () => {
    const s = await sessione(await nuovo(), { modo: 'impara', presentando: true });
    s.avanti();
    while (domanda(s).passo.cardId !== E5) { await giusta(s); s.avanti(); }
    await s.rispondi('d2d4');
    s.avanti();
    expect(in_(s, 'presentazione').passo).toMatchObject({ cardId: DEEP, continua: false });
  });

  it('confutazione precalcolata: il motore non si usa', async () => {
    const storage = await nuovo();
    const motore = fintoMotore(() => ({ tipo: 'non-disponibile', motivo: 'errore' }));
    const conf = [{ key: key('e2e4', 'e7e5'), byMove: { [ERRORE]: dopoAa6() } }];
    const s = await sessione(storage, { motore, dati: fintiDati({ conf }) });
    await finoA(s, E5);
    await s.rispondi(ERRORE);
    await s.attendiConfutazione();
    const c = in_(s, 'errore').confutazione;
    if (c.stato !== 'pronta') throw new Error(c.stato);
    expect(motore.analizza).not.toHaveBeenCalled();
    expect(c.spiegazione!.facts.map((f) => f.type)).toContain('perdita');
  });

  it.each([
    ['nessun motore', null],
    ['motore non disponibile', fintoMotore(() => ({ tipo: 'non-disponibile', motivo: 'tempo-scaduto' }))],
    ['motore che lancia', fintoMotore(() => { throw new Error('boom'); })],
  ])('%s: messaggio onesto e nessun contenuto', async (_n, motore) => {
    const storage = await nuovo();
    const s = await sessione(storage, { motore, dati: fintiDati({ confRotte: true }) });
    await finoA(s, E5);
    await s.rispondi(ERRORE);
    await s.attendiConfutazione();
    expect(in_(s, 'errore').confutazione).toEqual({ stato: 'non-disponibile', testo: 'Analisi non disponibile' });
    s.avanti();
    expect(['domanda', 'fine']).toContain(s.stato().fase);
  });

  it('avanti mentre il motore lavora: analisi annullata, il risultato in ritardo si scarta', async () => {
    const storage = await nuovo();
    let risolvi!: (e: EsitoAnalisi) => void;
    const motore = fintoMotore(() => new Promise<EsitoAnalisi>((ok) => { risolvi = ok; }));
    const s = await sessione(storage, { motore });
    await finoA(s, E5);
    await s.rispondi(ERRORE);
    await vi.waitFor(() => expect(motore.analizza).toHaveBeenCalled());
    s.avanti();
    expect(motore.annulla).toHaveBeenCalled();
    const dopo = s.stato();
    risolvi({ tipo: 'ok', evaluation: dopoAa6() });
    await s.attendiConfutazione();
    expect(s.stato()).toBe(dopo);
  });

  it('la posizione sbagliata torna dopo 3 altre; rifatta bene vale Hard; il riepilogo la conta', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    await s.rispondi('d2d4'); // errore alla prima posizione (nessuna valutazione: non è un'alternativa)
    s.avanti();
    const dopo: string[] = [];
    while (s.stato().fase !== 'fine') {
      const p = domanda(s).passo;
      dopo.push(p.cardId);
      expect(p.riproposta).toBe(p.cardId === ROOT);
      await giusta(s);
    }
    expect(dopo).toHaveLength(4);
    expect(dopo[3]).toBe(ROOT);
    const r = (await storage.reviews.list({ cardId: ROOT })).map((x) => x.rating);
    expect(r.sort()).toEqual([1, 2]);
    expect(in_(s, 'fine').riepilogo).toMatchObject({ giusteAlPrimoColpo: 3, daRivedere: 1, errori: [{ cardId: ROOT, giocata: 'd2d4', giusta: 'e2e4', volte: 1 }] });
  });

  it('se non ci sono altre posizioni torna subito', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 1 });
    await s.rispondi('d2d4');
    s.avanti();
    expect(domanda(s).passo).toMatchObject({ cardId: ROOT, riproposta: true });
  });
});

describe('presentazione delle posizioni nuove', () => {
  const spiegazione = { pos: key(), move: 'e2e4' } as unknown as Explanation; // finta: conta solo che arrivi
  const conSpiegazione = () => fintiDati({ records: [{ key: key(), explanations: { e2e4: spiegazione } }, posE5] });

  it.each(['impara', 'piano'] as const)('%s: prima si presenta, poi si chiede, e quel tentativo è il primo', async (modo) => {
    const storage = await nuovo();
    const s = await sessione(storage, { modo, dati: conSpiegazione(), presentando: true });
    expect(in_(s, 'presentazione')).toMatchObject({ mossaGiusta: 'e2e4', passo: { cardId: ROOT, nuova: true } });
    await vi.waitFor(() => expect(in_(s, 'presentazione').spiegazione).toEqual({ tipo: 'ok', spiegazione }));
    await s.rispondi('e2e4');
    s.suggerimento();
    expect(s.stato().fase).toBe('presentazione');
    expect(await storage.reviews.count()).toBe(0);
    avanza(60_000);
    s.avanti();
    expect(in_(s, 'domanda').passo).toMatchObject({ cardId: ROOT, continua: false });
    avanza(2000);
    await s.rispondi('e2e4');
    expect(in_(s, 'giusta').voto).toBe('good');
    expect((await storage.reviews.list())[0]).toMatchObject({ rating: 3, ms: 2000 });
  });

  it('salta dalla presentazione: posizione successiva, nessuna scheda, nessun ripasso', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { modo: 'impara', presentando: true });
    expect(in_(s, 'presentazione').passo.cardId).toBe(ROOT);
    s.salta();
    const dopo = in_(s, 'presentazione');
    expect(dopo.passo.cardId).not.toBe(ROOT);
    expect(dopo.progresso).toEqual({ fatte: 1, totale: 4 });
    expect(await storage.cards.list()).toEqual([]);
    expect(await storage.reviews.count()).toBe(0);
  });

  it('dopo la presentazione la scacchiera si ripristina anche se la linea continua', async () => {
    const s = await sessione(await nuovo(), { modo: 'impara', presentando: true });
    s.avanti();
    await giusta(s);
    expect(in_(s, 'presentazione').passo.continua).toBe(true);
    s.avanti();
    expect(domanda(s).passo.continua).toBe(false);
  });

  it('dati che tardano: la spiegazione è dichiarata mancante, poi si aggiorna quando arrivano', async () => {
    let arriva!: (r: PositionRecord) => void;
    const posizione = () => new Promise<PositionRecord>((ok) => { arriva = ok; });
    const s = await sessione(await nuovo(), { modo: 'impara', presentando: true, attesaDatiMs: 20, dati: { ...fintiDati(), posizione } });
    expect(in_(s, 'presentazione').spiegazione).toEqual({ tipo: 'in-arrivo' });
    await vi.waitFor(() => expect(in_(s, 'presentazione').spiegazione).toEqual({ tipo: 'non-disponibile', testo: 'Analisi non disponibile' }));
    arriva({ key: key(), explanations: { e2e4: spiegazione } });
    await vi.waitFor(() => expect(in_(s, 'presentazione').spiegazione).toEqual({ tipo: 'ok', spiegazione }));
  });

  it('ricarica durante la presentazione: nulla di perso, nulla di registrato', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { modo: 'impara', presentando: true });
    in_(s, 'presentazione');
    s.chiudi();
    storage.close();
    const dopo = await apri();
    expect(await dopo.cards.list()).toEqual([]);
    expect(await dopo.reviews.count()).toBe(0);
    expect(in_(await sessione(dopo, { modo: 'impara', presentando: true }), 'presentazione').passo.cardId).toBe(ROOT);
  });

  it('una nuova sbagliata torna senza presentazione; «ripassa» non presenta mai', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { modo: 'impara', dailyNew: 1, presentando: true });
    s.avanti();
    await s.rispondi('d2d4');
    s.avanti();
    expect(in_(s, 'domanda').passo.riproposta).toBe(true);
    orologio = new Date('2026-03-12T09:00:00Z');
    in_(await sessione(storage, { modo: 'ripassa', presentando: true }), 'domanda');
  });
});

describe('buona mossa fuori repertorio', () => {
  it('messaggio dedicato, nessuna confutazione, non è tra gli errori; la scheda torna (Again, SPEC 3.10.4)', async () => {
    const storage = await nuovo();
    const motore = fintoMotore(() => ({ tipo: 'ok', evaluation: dopoAa6() }));
    const s = await sessione(storage, { motore });
    await finoA(s, E5);
    await s.rispondi('b1c3');
    expect(in_(s, 'alternativa')).toMatchObject({ mossaGiocata: 'b1c3', mossaGiusta: 'g1f3', testo: 'Buona mossa, ma nel tuo repertorio giochi [[l:P:g1f3]]' });
    // La schermata («Riprova») non deve chiamare errore una mossa buona: l'elenco non comprende quella attesa.
    expect(in_(s, 'alternativa').buone).toContain('b1c3');
    expect(in_(s, 'alternativa').buone).not.toContain('g1f3');
    expect(motore.analizza).not.toHaveBeenCalled();
    expect((await storage.reviews.list({ cardId: E5 }))[0]).toMatchObject({ rating: 1, correct: false, log: { alternativa: 1 } });
    s.avanti();
    while (s.stato().fase !== 'fine') await giusta(s);
    expect(in_(s, 'fine').riepilogo.errori).toEqual([]);
  });

  it('oltre la tolleranza scelta è un errore', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { toleranceCp: 10 });
    await finoA(s, E5);
    await s.rispondi('b1c3');
    expect(s.stato().fase).toBe('errore');
  });
});

describe('ricarica a metà sessione', () => {
  it('niente va perso: le giuste non tornano, le sbagliate tornano e rifatte valgono Hard', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    await giusta(s); // radice
    const sbagliata = domanda(s).passo.cardId;
    avanza(1000);
    await s.rispondi('h2h3');
    const salvate = await storage.cards.list();
    storage.close(); // la pagina si chiude senza `fermati`

    const dopo = await apri();
    expect(await dopo.cards.list()).toEqual(salvate);
    const s2 = await sessione(dopo);
    const viste: string[] = [];
    while (s2.stato().fase === 'domanda') viste.push(await giusta(s2));
    expect(viste).not.toContain(ROOT);
    expect(viste).toContain(sbagliata);
    expect(viste).toHaveLength(3);
    expect((await dopo.reviews.list({ cardId: sbagliata })).map((r) => r.rating).sort()).toEqual([1, 2]);
    expect((await preparaPiano({ storage: dopo, alberi: [albero()], now: now(), timeZone: 'Europe/Rome' })).daRiproporre).toEqual({ ripassi: [], nuove: [] });
  });

  it('le nuove già iniziate oggi contano nel limite giornaliero', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 2 });
    await giusta(s);
    const oggi = await preparaPiano({ storage, alberi: [albero()], now: now(), timeZone: 'Europe/Rome', dailyNew: 2 });
    expect(oggi.piano.news).toHaveLength(1);
  });
});

describe('date, fusi e dati che cambiano', () => {
  const piano = (storage: Storage, timeZone: string, alberi = [albero()]) => preparaPiano({ storage, alberi, now: now(), timeZone });

  it('«oggi» segue la mezzanotte del fuso: l’errore di ieri è un ripasso normale, al primo tentativo', async () => {
    const storage = await nuovo();
    orologio = new Date('2026-03-10T22:30:00Z'); // 23:30 a Roma, 15:30 a Los Angeles
    const s = await sessione(storage);
    await s.rispondi('d2d4');
    orologio = new Date('2026-03-10T23:30:00Z'); // a Roma è già il giorno dopo
    expect((await piano(storage, 'America/Los_Angeles')).daRiproporre.nuove).toEqual([ROOT]);
    expect((await piano(storage, 'Europe/Rome')).daRiproporre).toEqual({ ripassi: [], nuove: [] });
    orologio = new Date('2026-03-12T09:00:00Z');
    const oggi = await piano(storage, 'Europe/Rome');
    expect(oggi.piano.reviews).toEqual([ROOT]);
    const s2 = await sessione(storage, { modo: 'ripassa' });
    await s2.rispondi('e2e4');
    expect(in_(s2, 'giusta').voto).toBe('good');
  });

  it('orologio tornato indietro: la risposta si salva comunque', async () => {
    const storage = await nuovo();
    await giusta(await sessione(storage));
    const scheda = (await storage.cards.get(ROOT))!;
    orologio = new Date('2026-03-01T09:00:00Z');
    const oggi = await piano(storage, 'UTC');
    const s = creaSessione({ storage, alberi: [albero()], oggi: { ...oggi, piano: { reviews: [ROOT], news: [], overflowReviews: [], overflowNews: [] } }, modo: 'ripassa', dati: fintiDati(), motore: null, timeZone: 'UTC', now });
    await s.rispondi('e2e4');
    expect(s.stato()).toMatchObject({ fase: 'giusta' });
    expect((await storage.cards.get(ROOT))!.reps).toBe(scheda.reps + 1);
  });

  it('mossa attesa cambiata: riparte da nuova; posizione uscita: sospesa e poi riattivata, senza perdere la storia', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    while (s.stato().fase !== 'fine') await giusta(s);
    const cambiato = albero('b1c3');
    const oggi = await piano(storage, 'UTC', [cambiato]);
    expect(oggi.piano.news).toContain(E5); // nuova perché la mossa è un'altra
    const prima = await storage.cards.get(DEEP); // la posizione dopo Cf3 non esiste più nel nuovo albero
    expect(await allineaSchede(storage, { w: [cambiato] })).toBe(1);
    expect((await storage.cards.get(DEEP))!).toMatchObject({ suspended: true, reps: prima!.reps, due: prima!.due });
    expect(await allineaSchede(storage, {})).toBe(0); // nessun albero caricato: non si tocca nulla
    expect(await allineaSchede(storage, { w: [albero()] })).toBe(1);
    expect((await storage.cards.get(DEEP))!.suspended).toBe(false);
  });
});

describe('mezzanotte, orologio indietro, «Fermati qui»', () => {
  it('sbagliata prima di mezzanotte e rifatta dopo, nella stessa sessione: Hard', async () => {
    const storage = await nuovo();
    orologio = new Date('2026-03-10T22:59:00Z'); // 23:59 a Roma
    const s = await sessione(storage, { dailyNew: 1 });
    domanda(s);
    await s.rispondi('d2d4');
    s.avanti();
    avanza(120_000);
    await s.rispondi('e2e4');
    expect(in_(s, 'giusta').voto).toBe('hard');
  });

  it('orologio indietro: date sempre crescenti e backup ancora importabile', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 1 });
    domanda(s);
    await s.rispondi('d2d4');
    s.avanti();
    orologio = new Date('2026-03-01T09:00:00Z');
    await s.rispondi('e2e4');
    expect(in_(s, 'giusta').voto).toBe('hard');
    const r = await storage.reviews.list({ cardId: ROOT });
    expect(r.map((x) => x.rating)).toEqual([1, 2]);
    expect(Date.parse(r[1]!.ts)).toBeGreaterThan(Date.parse(r[0]!.ts));

    const { text } = await exportBackup(storage, { now: now(), app: { version: '1', dataVersion: 'finto' }, timeZone: 'UTC' });
    const altro = await nuovo();
    await importBackup(altro, text, { now: now() });
    expect(await altro.reviews.count()).toBe(2);
    expect(await altro.cards.list()).toHaveLength(1);
  });

  it('«Fermati qui» mentre si salva un errore: il riepilogo è riemesso con la risposta', async () => {
    const storage = await nuovo();
    const s = await sessione(storage);
    domanda(s);
    const stati: StatoSessione[] = [];
    s.iscrivi((x) => stati.push(x));
    const risposta = s.rispondi('d2d4');
    s.fermati();
    await risposta;
    expect(stati.map((x) => x.fase)).toEqual(['fine', 'fine']);
    expect(in_(s, 'fine')).toMatchObject({ motivo: 'fermata', riepilogo: { posizioni: 1, daRivedere: 1, errori: [{ giocata: 'd2d4' }] } });
  });
});

describe('fine, ancora, vuota', () => {
  it('«Fermati qui» e poi «Ancora 5 minuti» riprende e aggiunge le posizioni fuori dal tetto', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 1 });
    s.fermati();
    expect(in_(s, 'fine')).toMatchObject({ motivo: 'fermata', puoAncora: true });
    s.ancora();
    expect(domanda(s).progresso.totale).toBe(4);
    while (s.stato().fase !== 'fine') await giusta(s);
    expect(in_(s, 'fine').puoAncora).toBe(false);
  });

  it('niente da fare: fase «fine», motivo «vuota»', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { modo: 'ripassa' });
    expect(in_(s, 'fine')).toMatchObject({ motivo: 'vuota', puoAncora: false });
  });
});
