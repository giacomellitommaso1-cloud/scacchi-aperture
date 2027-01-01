// Il metodo di SPEC_MEMORIA (V2-001) con alberi FINTI (mosse legali inventate per la prova, non contenuti).
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../core/chess';
import type { RepertoireTree, TreeNode } from '../core/model/types';
import { validateProfile } from '../core/model/user';
import { INITIAL_FEN } from '../core/repertoire';
import { componiTappe, createFsrsScheduler, lineeDi, programmaOggi, riservaPuzzle } from '../core/srs';
import { openStorage } from '../storage';
import type { Storage } from '../storage';
import { calcolaProposta, creaProvaIniziale, creaSessione, indicizza, nomiLinee, preparaPiano, programmaDaMinuti } from './index';
import type { OpzioniSessione, SessioneAllenamento, StatoSessione } from './index';

const fen = (m: readonly string[]) => m.reduce((f, u) => applicaUci(f, u), INITIAL_FEN);
const key = (...m: string[]) => positionKey(fen(m));
const id = (...m: string[]) => `w:${key(...m)}`;

/** Un albero da un elenco di linee (mosse UCI alternate dalla prima del Bianco); `freq` dell'avversario per linea. */
function albero(nome: string, linee: [string, number][], color: 'w' | 'b' = 'w'): RepertoireTree {
  const nodes: TreeNode[] = [{ key: key(), ply: 0, reach: 1 }];
  for (const [testo, reach] of linee) {
    const mosse = testo.split(' ');
    let cur = 0;
    mosse.forEach((uci, i) => {
      const mia = i % 2 === (color === 'w' ? 0 : 1);
      if (mia) nodes[cur]!.my = { uci, rule: 'migliore' };
      else if (!nodes[cur]!.opp?.some((o) => o.uci === uci)) nodes[cur]!.opp = [...(nodes[cur]!.opp ?? []), { uci, freq: reach, games: 100, cls: 'solida' }];
      let figlio = nodes.findIndex((n) => n.parent === cur && n.via === uci);
      if (figlio < 0) {
        figlio = nodes.push({ key: key(...mosse.slice(0, i + 1)), ply: i + 1, reach, parent: cur, via: uci }) - 1;
      }
      cur = figlio;
    });
  }
  return { id: nome, color, level: 2, key: nome, params: {}, nodes, metrics: { solidityCp: 0, popularity: 1, theoryLoad: 4, coverage5: 0, S: 1, T: 0 } };
}
// Due linee che condividono le prime due mie mosse.
const A = 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3';
const B = 'e2e4 e7e5 g1f3 d7d6 d2d4';
const DUE = albero('due', [[A, 0.7], [B, 0.3]]);
const P1 = id(), P2 = id('e2e4', 'e7e5'), A3 = id(...A.split(' ').slice(0, 4)), A4 = id(...A.split(' ').slice(0, 6)), B3 = id(...B.split(' ').slice(0, 4));

let factory = new IDBFactory();
let orologio = new Date('2026-03-10T09:00:00Z');
const now = () => orologio;
const avanza = (ms: number) => { orologio = new Date(orologio.getTime() + ms); };
async function nuovo(): Promise<Storage> {
  factory = new IDBFactory();
  orologio = new Date('2026-03-10T09:00:00Z');
  return openStorage({ factory, now });
}
/** Schede già studiate il 1 marzo (scadute). */
async function studiate(storage: Storage, ids: string[], alberi = [DUE]) {
  const s = createFsrsScheduler();
  const t = new Date('2026-03-01T09:00:00Z');
  const indice = indicizza(alberi);
  for (const c of ids) {
    const { card, log } = s.review(s.newCard(c, indice.get(c)!.uci, t), 'good', t);
    await storage.recordReview(card, { cardId: c, ts: t.toISOString(), rating: 3, answerUci: card.uci, correct: true, hintUsed: false, ms: 1000, log });
  }
}
/** Come sopra ma non in scadenza. */
async function sapute(storage: Storage, ids: string[], alberi = [DUE]) {
  await studiate(storage, ids, alberi);
  for (const c of ids) await storage.cards.put({ ...(await storage.cards.get(c))!, due: '2026-05-01T00:00:00Z' });
}

const dati: OpzioniSessione['dati'] = { posizione: async () => null, confutazioni: async () => null };
interface Extra extends Partial<OpzioniSessione> { dailyNew?: number }
async function sessione(storage: Storage, extra: Extra = {}): Promise<SessioneAllenamento> {
  const alberi = extra.alberi ?? [DUE];
  const oggi = await preparaPiano({ storage, alberi, now: now(), timeZone: 'Europe/Rome', dailyNew: extra.dailyNew ?? 10 });
  return creaSessione({ storage, oggi, modo: 'piano', dati, motore: null, now, seme: 1, timeZone: 'Europe/Rome', ...extra, alberi });
}

const attesa = (s: Extract<StatoSessione, { fase: 'domanda' }>, alberi = [DUE]) => indicizza(alberi).get(s.passo.cardId)!.uci;
const sigla = new Map([[P1, 'P1'], [P2, 'P2'], [A3, 'A3'], [A4, 'A4'], [B3, 'B3']]);
const nome = (c: string) => sigla.get(c) ?? c;

/** Una mossa legale che non è quella attesa. */
const SBAGLIATE = ['a2a3', 'h2h3', 'a2a4'];
function sbagliata(s: Extract<StatoSessione, { fase: 'domanda' }>): string {
  return SBAGLIATE.find((u) => { try { applicaUci(s.passo.fen, u); return true; } catch { return false; } })!;
}

/** Un passo: risponde (giusto, salvo `sbaglia`) o va avanti. Restituisce «momento:posizione» delle domande. */
async function passo(s: SessioneAllenamento, sbaglia: (p: Extract<StatoSessione, { fase: 'domanda' }>) => boolean = () => false, alberi = [DUE]): Promise<string | null> {
  const st = s.stato();
  if (st.fase === 'fine') return null;
  if (st.fase !== 'domanda') {
    const voce = st.fase === 'presentazione' ? `presentazione:${nome(st.passo.cardId)}` : '';
    s.avanti();
    return voce;
  }
  expect(st.passo.mosse.reduce((f, m) => applicaUci(f, m), st.passo.fenPartenza)).toBe(st.passo.fen);
  expect(`${st.passo.color}:${positionKey(st.passo.fen)}`).toBe(st.passo.cardId);
  const voce = `${st.passo.momento}:${nome(st.passo.cardId)}`;
  avanza(1000);
  await s.rispondi(sbaglia(st) ? sbagliata(st) : attesa(st, alberi));
  return voce;
}
async function gioca(s: SessioneAllenamento, sbaglia?: Parameters<typeof passo>[1], alberi = [DUE], limite = 300): Promise<string[]> {
  const out: string[] = [];
  for (let i = 0; i < limite; i++) {
    const v = await passo(s, sbaglia, alberi);
    if (v === null) return out;
    if (v) out.push(v);
  }
  throw new Error('giro infinito');
}
const fineDi = (s: SessioneAllenamento) => {
  const st = s.stato();
  if (st.fase !== 'fine') throw new Error(st.fase);
  return st;
};
const voti = async (storage: Storage, c: string) => (await storage.reviews.list({ cardId: c })).map((r) => r.rating);

describe('tempo speso oggi', () => {
  it('ciò che si sapeva già non conta il giorno in cui nasce la scheda; il ripasso del giorno dopo sì', async () => {
    const storage = await nuovo();
    const s = createFsrsScheduler();
    const voto = async (c: string, t: Date, log: Record<string, number>) => {
      const r = s.review(s.newCard(c, indicizza([DUE]).get(c)!.uci, t), 'good', t);
      // Non in scadenza: nel piano resta solo il tempo già speso.
      await storage.recordReview({ ...r.card, due: '2026-05-01T00:00:00Z' }, { cardId: c, ts: t.toISOString(), rating: 3, answerUci: r.card.uci, correct: true, hintUsed: false, ms: 1000, log: { ...r.log, ...log } });
    };
    const piano = () => preparaPiano({ storage, alberi: [DUE], now: now(), timeZone: 'Europe/Rome', minutes: 2, dailyNew: 10 });
    for (const c of [P1, P2, A3, A4]) await voto(c, now(), { partenza: 1 });
    expect((await piano()).piano.news).toEqual([B3]);
    avanza(86_400_000);
    for (const c of [P1, P2, A3, A4]) await voto(c, now(), {});
    // Quattro ripassi fatti oggi: nei 2 minuti la mossa nuova non sta più.
    expect((await piano()).piano.news).toEqual([]);
  });
});

it('programma di oggi col tetto di 5 minuti, primo giorno: 3 novità anche tenendo il tempo dei puzzle', async () => {
  const oggi = await preparaPiano({ storage: await nuovo(), alberi: [DUE], now: now(), timeZone: 'UTC', minutes: 5, riservaSecondi: riservaPuzzle(5) });
  expect(oggi.piano.news).toHaveLength(3);
  expect(programmaOggi({ ripassi: 0, novita: oggi.piano.news.length, minuti: 5 }).puzzle).toBe(2);
});

describe('linee e tappe', () => {
  it('le linee vanno dalla radice alle foglie; la tappa è di una sola linea, in ordine', async () => {
    const linee = lineeDi([DUE]);
    expect(linee.map((l) => l.posizioni.map((p) => nome(p.cardId)))).toEqual([['P1', 'P2', 'A3', 'A4'], ['P1', 'P2', 'B3']]);
    expect(linee[0]!.id).toBe(`due:${A}`);
    const oggi = await preparaPiano({ storage: await nuovo(), alberi: [DUE], now: now(), timeZone: 'UTC', dailyNew: 5 });
    expect(oggi.tappe.map((t) => [t.cardIds.map(nome), t.da, t.a])).toEqual([[['P1', 'P2', 'A3', 'A4'], 1, 4], [['B3'], 3, 3]]);
    expect(oggi.piano.news.map(nome)).toEqual(['P1', 'P2', 'A3', 'A4', 'B3']);
  });

  it('la tappa è tagliata dalle nuove rimaste oggi; il resto resta fuori', async () => {
    const oggi = await preparaPiano({ storage: await nuovo(), alberi: [DUE], now: now(), timeZone: 'UTC', dailyNew: 2 });
    expect(oggi.tappe.map((t) => t.cardIds.map(nome))).toEqual([['P1', 'P2']]);
    expect(oggi.tappeFuori.map((t) => t.cardIds.map(nome))).toEqual([['A3', 'A4'], ['B3']]);
  });

  it('una linea iniziata si finisce prima; altrimenti l’albero con la quota appresa più bassa', async () => {
    const altro = albero('altro', [['d2d4 d7d5 c2c4 e7e6 b1c3', 0.5]]);
    const storage = await nuovo();
    await sapute(storage, [B3]);
    const piano = async (alberi: RepertoireTree[]) => (await preparaPiano({ storage, alberi, now: now(), timeZone: 'UTC' })).tappe[0]!.lineaId;
    // B è iniziata (B3 è solo sua), anche se A ha reach più alto.
    expect(await piano([DUE])).toBe(`due:${B}`);
    const vuoto = await nuovo();
    await sapute(vuoto, [P1]); // posizione condivisa: non «inizia» nessuna linea; l'altro albero ha quota 0
    expect((await preparaPiano({ storage: vuoto, alberi: [DUE, altro], now: now(), timeZone: 'UTC' })).tappe[0]!.alberoId).toBe('altro');
  });

  it('trasposizione tra due alberi: la posizione comune si impara una volta sola', async () => {
    const x = albero('x', [['g1f3 d7d5 d2d4 g8f6 c2c4', 0.6]]);
    const y = albero('y', [['d2d4 d7d5 g1f3 g8f6 c2c4', 0.5]]);
    const storage = await nuovo();
    const oggi = await preparaPiano({ storage, alberi: [x, y], now: now(), timeZone: 'UTC', dailyNew: 30 });
    expect(new Set(oggi.piano.news).size).toBe(oggi.piano.news.length);
    expect(oggi.piano.news).toHaveLength(indicizza([x, y]).size);
    const s = await sessione(storage, { alberi: [x, y], dailyNew: 30 });
    await gioca(s, undefined, [x, y]);
    expect(await storage.reviews.count()).toBe(oggi.piano.news.length);
    expect(fineDi(s).riepilogo.lineeImparate).toHaveLength(2);
  });

  it('mosse diverse nella stessa posizione: la linea non chiede la mossa dell’altro albero, ma il seguito si impara', async () => {
    const x = albero('x', [['e2e4 e7e5 g1f3', 0.6]]);
    const y = albero('y', [['e2e4 e7e5 b1c3 b8c6 f1c4', 0.5]]);
    const linee = lineeDi([x, y], (c) => indicizza([x, y]).get(c)?.uci);
    expect(linee[1]!.posizioni.map((p) => p.uci)).toEqual(['e2e4', 'f1c4']);
    const storage = await nuovo();
    const s = await sessione(storage, { alberi: [x, y], dailyNew: 30 });
    await gioca(s, undefined, [x, y]);
    expect(await storage.cards.list()).toHaveLength(indicizza([x, y]).size);
  });

  it('le presenze nelle linee si contano una volta sola per tutte le tappe', () => {
    let letture = 0;
    const linee = Array.from({ length: 50 }, (_, i) => ({
      id: `l${i}`, albero: DUE, foglia: 0, mosse: [], giro: 1 as const, reach: 1, posto: i,
      get posizioni() { letture++; return [{ cardId: `c${i}`, nodo: 0, uci: 'e2e4', reach: 1, mossa: 1 }]; },
    }));
    expect(componiTappe(linee, new Set())).toHaveLength(50);
    // Circa 3.900 con il conteggio unico; ricontando a ogni tappa sono circa 6.500.
    expect(letture).toBeLessThan(4500);
  });

  it('nomi delle linee dai dati; a parità di nome la mossa che le distingue', () => {
    const apertura = { id: '1', eco: 'C00', name: 'Finta', nameIt: 'Partita finta', family: 'Finta', uci: ['e2e4'], key: key('e2e4'), firstMove: 'e2e4', src: 'finto' };
    const nomi = [...nomiLinee(lineeDi([DUE]), [apertura]).values()];
    expect(nomi).toEqual([
      { nome: 'Partita finta', originale: 'Finta', distintiva: { indice: 3, uci: 'b8c6' } },
      { nome: 'Partita finta', originale: 'Finta', distintiva: { indice: 3, uci: 'd7d6' } },
    ]);
  });
});

describe('imparare una tappa', () => {
  it('presentazione e prova, richiamo dalla mossa 1, richiamo finale: il voto nasce solo lì', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 3 });
    const prima: string[] = [];
    while (!prima.includes('finale:P1')) {
      expect(await storage.reviews.count()).toBe(0);
      const st = s.stato();
      if (st.fase === 'domanda' && st.passo.momento === 'finale') break;
      const v = await passo(s);
      if (v) prima.push(v);
    }
    expect(prima).toEqual([
      'presentazione:P1', 'prova:P1', 'presentazione:P2', 'prova:P2', 'presentazione:A3', 'prova:A3',
      'richiamo:P1', 'richiamo:P2', 'richiamo:A3',
    ]);
    expect(await gioca(s)).toEqual(['finale:P1', 'finale:P2', 'finale:A3']);
    expect((await storage.reviews.list()).map((r) => r.rating)).toEqual([3, 3, 3]);
    expect(fineDi(s).riepilogo).toMatchObject({ posizioni: 3, totale: 3, giusteAlPrimoColpo: 3, errori: [], lineeImparate: [] });
  });

  it('gli stati dicono la sezione, il giro e la linea; la prova non salva e non dà voto', async () => {
    const s = await sessione(await nuovo(), { dailyNew: 1 });
    expect(s.stato()).toMatchObject({ fase: 'presentazione', passo: { momento: 'presentazione', sezione: 'impara', lineaId: `due:${A}` } });
    s.avanti();
    expect(s.stato()).toMatchObject({ fase: 'domanda', passo: { momento: 'prova', nuova: true } });
    await s.rispondi('e2e4');
    expect(s.stato()).toMatchObject({ fase: 'giusta' });
    expect('voto' in s.stato()).toBe(false);
    s.avanti();
    expect(s.stato()).toMatchObject({ passo: { momento: 'richiamo', sezione: 'ripeti', giro: 1 } });
  });

  it('prova sbagliata: si rigioca finché riesce (o si salta)', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 1 });
    s.avanti();
    await s.rispondi('a2a3');
    expect(s.stato().fase).toBe('errore');
    s.avanti();
    expect(s.stato()).toMatchObject({ fase: 'domanda', passo: { momento: 'prova' } });
    s.salta();
    expect(fineDi(s).riepilogo).toMatchObject({ saltate: 1, posizioni: 0 });
    expect(await storage.reviews.count()).toBe(0);
  });

  it('richiamo sbagliato: prova, si continua e il giro si ripete; riuscita al secondo giro = Hard', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 2 });
    let errori = 0;
    const viste = await gioca(s, (p) => p.passo.momento === 'richiamo' && nome(p.passo.cardId) === 'P1' && errori++ === 0);
    expect(viste.slice(4)).toEqual(['richiamo:P1', 'prova:P1', 'richiamo:P2', 'richiamo:P1', 'richiamo:P2', 'finale:P1', 'finale:P2']);
    expect(await voti(storage, P1)).toEqual([2]);
    expect(await voti(storage, P2)).toEqual([3]);
  });

  it('dopo tre giri di richiamo si va avanti comunque', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 1 });
    const viste = await gioca(s, (p) => p.passo.momento === 'richiamo');
    expect(viste.filter((v) => v === 'richiamo:P1')).toHaveLength(3);
    expect(await voti(storage, P1)).toEqual([2]);
  });

  it('con il suggerimento nel richiamo non è riuscita senza aiuto', async () => {
    const s = await sessione(await nuovo(), { dailyNew: 1 });
    s.avanti();
    await s.rispondi('e2e4');
    s.avanti();
    s.suggerimento();
    await s.rispondi('e2e4');
    s.avanti();
    expect(s.stato()).toMatchObject({ passo: { momento: 'richiamo', giro: 2 } });
  });

  it('richiamo: il tratto già giocato bene lo scorre l’app, le nuove della tappa no; la prova finale è intera', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1, P2]);
    const s = await sessione(storage, { dailyNew: 2 });
    let errori = 0;
    const viste = await gioca(s, (p) => p.passo.momento === 'richiamo' && nome(p.passo.cardId) === 'A3' && errori++ === 0);
    expect(viste).toEqual([
      'passaggio:P1', 'passaggio:P2', 'presentazione:A3', 'prova:A3', 'presentazione:A4', 'prova:A4',
      'richiamo:A3', 'prova:A3', 'richiamo:A4', 'richiamo:A3', 'richiamo:A4',
      'passaggio:P1', 'passaggio:P2', 'finale:A3', 'finale:A4',
    ]);
  });

  it('finale sbagliata: Again, nuova prova a fine sessione (dopo le altre tappe), poi Hard', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 5 });
    let fatto = false;
    const viste = await gioca(s, (p) => {
      if (fatto || p.passo.momento !== 'finale' || nome(p.passo.cardId) !== 'P2') return false;
      return (fatto = true);
    });
    expect(viste.at(-1)).toBe('ripasso:P2');
    expect(viste.indexOf('finale:B3')).toBeGreaterThan(0);
    expect(await voti(storage, P2)).toEqual([1, 2]);
    expect(fineDi(s).riepilogo).toMatchObject({ posizioni: 5, daRivedere: 1, errori: [{ cardId: P2 }] });
  });

  it('il primo ripasso è al più tardi il giorno dopo (mezzanotte locale), anche a ridosso della mezzanotte', async () => {
    for (const [quando, domani] of [['2026-03-10T09:00:00Z', '2026-03-10T23:00:00.000Z'], ['2026-03-10T22:59:00Z', '2026-03-10T23:00:00.000Z']] as const) {
      const storage = await nuovo();
      orologio = new Date(quando);
      const s = await sessione(storage, { dailyNew: 1 });
      orologio = new Date(quando);
      s.avanti();
      await s.rispondi('e2e4');
      s.avanti();
      await s.rispondi('e2e4');
      s.avanti();
      await s.rispondi('e2e4');
      const scheda = (await storage.cards.get(P1))!;
      expect(scheda.due).toBe(domani);
      expect(scheda.stability).toBeGreaterThan(1);
      const oggi = await preparaPiano({ storage, alberi: [DUE], now: new Date('2026-03-10T23:00:00Z'), timeZone: 'Europe/Rome' });
      expect(oggi.piano.reviews).toEqual([P1]);
    }
  });

  it('fermandosi prima del richiamo finale, e ricaricando, la tappa riparte da capo', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 2 });
    for (let i = 0; i < 6; i++) await passo(s);
    s.chiudi();
    expect(await storage.cards.list()).toEqual([]);
    expect((await sessione(storage, { dailyNew: 2 })).stato()).toMatchObject({ fase: 'presentazione', passo: { cardId: P1 } });
  });

  it('ricaricando a metà del richiamo finale le votate restano, le altre ripartono', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 4 });
    while ((await storage.reviews.count()) < 2) await passo(s);
    s.chiudi();
    const s2 = await sessione(storage, { dailyNew: 4 });
    expect(s2.stato()).toMatchObject({ fase: 'domanda', passo: { momento: 'passaggio', cardId: P1 } });
    const viste = await gioca(s2);
    expect(viste.filter((v) => v.startsWith('presentazione'))).toEqual(['presentazione:A3', 'presentazione:A4']);
    expect(await storage.reviews.count()).toBe(4);
  });

  it('linea imparata: lo dice alla risposta che la completa', async () => {
    const s = await sessione(await nuovo(), { dailyNew: 4 });
    let detta: string | undefined;
    while (s.stato().fase !== 'fine') {
      const st = s.stato();
      if (st.fase === 'giusta' && st.lineaImparata) detta = st.lineaImparata;
      await passo(s);
    }
    expect(detta).toBe(`due:${A}`);
    expect(fineDi(s).riepilogo.lineeImparate).toEqual([`due:${A}`]);
  });

  it('salta la nuova dalla presentazione: nessuna scheda e nessun richiamo a vuoto', async () => {
    const storage = await nuovo();
    const s = await sessione(storage, { dailyNew: 1 });
    s.salta();
    expect(fineDi(s).motivo).toBe('completata');
    expect(await storage.reviews.count()).toBe(0);
  });

  it('intermezzo: fino a 5 ripassi tenuti da parte stanno tra richiamo e finale; gli altri prima', async () => {
    const altro = albero('altro', [['e2e4 c7c5 b1c3 b8c6 g2g3 g7g6 f1g2 f8g7 d2d3 d7d6 f2f4 e7e6 g1f3 g8e7 e1g1', 0.5]]);
    const alberi = [DUE, altro];
    const mie = [...indicizza([altro]).keys()].filter((c) => c !== P1); // 7 posizioni in scadenza
    const storage = await nuovo();
    await studiate(storage, mie, alberi);
    const s = await sessione(storage, { alberi, dailyNew: 1, ripassi: 'posizione' });
    const viste = await gioca(s, undefined, alberi);
    const i = viste.indexOf('presentazione:P1'), r = viste.indexOf('richiamo:P1'), f = viste.indexOf('finale:P1');
    const ripassi = (v: string[]) => v.filter((x) => x.startsWith('ripasso:')).length;
    expect([ripassi(viste.slice(0, i)), ripassi(viste.slice(r, f)), ripassi(viste.slice(f))]).toEqual([2, 5, 0]);
  });
});

describe('ripassare in contesto', () => {
  it('«tutta la linea»: dalla mossa 1 gioco le note fino a quella dovuta; giuste senza voto e senza fermarsi', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1, P2]);
    await studiate(storage, [A3, A4]);
    const s = await sessione(storage, { modo: 'ripassa' });
    expect(s.stato()).toMatchObject({ fase: 'domanda', passo: { momento: 'passaggio', cardId: P1, sezione: 'ripassi' } });
    await s.rispondi('e2e4');
    expect(s.stato()).toMatchObject({ fase: 'domanda', passo: { momento: 'passaggio', cardId: P2, continua: true, mosse: ['e7e5'] } });
    expect(await gioca(s)).toEqual(['passaggio:P2', 'ripasso:A3', 'ripasso:A4']);
    expect(await voti(storage, P1)).toEqual([3]);
    expect(await voti(storage, A3)).toEqual([3, 3]);
  });

  it('un ripasso tenuto per l’intermezzo e incontrato sulla strada è chiesto lì come ripasso, una volta sola', async () => {
    const lungo = albero('lungo', [['d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 h7h6 g5h4 b7b6', 0.5]]);
    const alberi = [lungo, DUE];
    const q = [...indicizza([lungo]).keys()];
    expect(q).toHaveLength(7);
    const storage = await nuovo();
    await studiate(storage, q, alberi);
    const oggi = await preparaPiano({ storage, alberi, now: now(), timeZone: 'UTC', dailyNew: 1 });
    // In coda subito le due più profonde; le prime cinque restano da parte per l'intermezzo.
    const reviews = [q[6]!, q[5]!, ...q.slice(0, 5)];
    const s = creaSessione({ storage, alberi, oggi: { ...oggi, piano: { ...oggi.piano, reviews } }, modo: 'piano', dati, motore: null, now, seme: 1, timeZone: 'UTC' });
    const viste = await gioca(s, undefined, alberi);
    expect(viste.slice(0, 7)).toEqual(q.map((c) => `ripasso:${nome(c)}`));
    expect(viste.filter((v) => q.some((c) => v === `passaggio:${nome(c)}`))).toEqual([]);
    for (const c of q) expect(await voti(storage, c)).toEqual([3, 3]);
  });

  it('un ripasso saltato non torna come passaggio', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1]);
    await studiate(storage, [P2, A3]);
    const s = await sessione(storage, { modo: 'ripassa' });
    await s.rispondi('e2e4');
    expect(s.stato()).toMatchObject({ passo: { momento: 'ripasso', cardId: P2 } });
    s.salta();
    expect(await gioca(s)).toEqual(['ripasso:A3']);
    expect(await voti(storage, P2)).toEqual([3]);
  });

  it('il tratto già giocato bene non si rifà', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1, P2]);
    await studiate(storage, [A3, B3]);
    const s = await sessione(storage, { modo: 'ripassa' });
    const viste = await gioca(s);
    expect(viste.filter((v) => v === 'passaggio:P1')).toHaveLength(1);
    expect(viste.filter((v) => v === 'passaggio:P2')).toHaveLength(1);
  });

  it('«solo la posizione»: come prima, senza passaggi', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1, P2]);
    await studiate(storage, [A3]);
    const s = await sessione(storage, { modo: 'ripassa', ripassi: 'posizione' });
    expect(await gioca(s)).toEqual(['ripasso:A3']);
  });

  it('passaggio sbagliato: Again una volta sola, torna nella sessione; nel riepilogo è un errore', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1, P2]);
    await studiate(storage, [A3, B3]);
    const s = await sessione(storage, { modo: 'ripassa' });
    const viste = await gioca(s, (p) => nome(p.passo.cardId) === 'P1' && p.passo.momento === 'passaggio');
    expect(viste.filter((v) => v === 'passaggio:P1')).toHaveLength(1);
    expect(viste).toContain('ripasso:P1');
    expect(await voti(storage, P1)).toEqual([3, 1, 2]);
    expect((await storage.reviews.list({ cardId: P1 }))[1]!.log).toMatchObject({ passaggio: 1 });
    expect(fineDi(s).riepilogo.errori).toMatchObject([{ cardId: P1, volte: 1 }]);
  });

  it('passaggio con buona alternativa o non giudicabile: nessun voto e si continua', async () => {
    for (const posizione of [
      async (k: string) => ({ key: k, eval: { src: 'finto', depth: 20, multipv: 2, pvs: [{ moves: ['e2e4'], cp: 30 }, { moves: ['a2a3'], cp: 25 }] } }),
      async (): Promise<never> => { throw new Error('rotto'); },
    ]) {
      const storage = await nuovo();
      await sapute(storage, [P1, P2]);
      await studiate(storage, [A3]);
      const s = await sessione(storage, { modo: 'ripassa', dati: { ...dati, posizione } });
      await s.rispondi('a2a3');
      expect(['alternativa', 'non-giudicata']).toContain(s.stato().fase);
      s.avanti();
      expect(s.stato()).toMatchObject({ fase: 'domanda', passo: { cardId: P2 } });
      expect(await voti(storage, P1)).toEqual([3]);
    }
  });

  it('salta su un passaggio: la mossa la gioca l’app, niente voto', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1, P2]);
    await studiate(storage, [A3]);
    const s = await sessione(storage, { modo: 'ripassa' });
    s.salta();
    s.salta();
    expect(s.stato()).toMatchObject({ fase: 'domanda', passo: { momento: 'ripasso', cardId: A3 } });
    expect(await storage.reviews.count()).toBe(3);
  });

  it('salvataggio fallito di una dimenticanza: si ripete, un voto solo', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1]);
    await studiate(storage, [P2]);
    const vero = storage.recordReview;
    let rotto = true;
    const s = await sessione({ ...storage, recordReview: async (...a) => { if (rotto) { rotto = false; throw new Error('x'); } return vero(...a); } }, { modo: 'ripassa' });
    await s.rispondi('a2a3');
    expect(s.stato()).toMatchObject({ fase: 'domanda', avviso: 'Risposta non salvata: riprova.' });
    await s.rispondi('a2a3');
    expect(await voti(storage, P1)).toEqual([3, 1]);
  });
});

describe('gioca l’apertura', () => {
  it('dalla mossa 1, solo rami studiati, fino alla prima posizione mai vista; 5 linee, nessun voto', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1, P2, A3]);
    const s = await sessione(storage, { modo: 'gioca' });
    expect(s.stato()).toMatchObject({ progresso: { fatte: 0, totale: 5 }, passo: { sezione: 'partita', momento: 'passaggio' } });
    const viste = await gioca(s);
    expect(viste).toEqual(Array(5).fill(['passaggio:P1', 'passaggio:P2', 'passaggio:A3']).flat());
    expect(await storage.reviews.count()).toBe(3);
    expect(fineDi(s).motivo).toBe('completata');
  });

  it('sbagliata: come un passaggio, e torna alla fine', async () => {
    const storage = await nuovo();
    await sapute(storage, [P1, P2]);
    const s = await sessione(storage, { modo: 'gioca' });
    let fatto = false;
    const viste = await gioca(s, (p) => { if (fatto || nome(p.passo.cardId) !== 'P2') return false; return (fatto = true); });
    expect(viste.at(-1)).toBe('ripasso:P2');
    expect(await voti(storage, P2)).toEqual([3, 1, 2]);
  });

  it('un ramo studiato solo sotto una mia posizione mai studiata non dà partite vuote', async () => {
    const nero = albero('nero', [['e2e4 c7c5 g1f3 d7d6', 0.9], ['d2d4 g8f6', 0.1]], 'b');
    const bid = (...m: string[]) => `b:${key(...m)}`;
    const sottoNonStudiata = bid('e2e4', 'c7c5', 'g1f3'), studiata = bid('d2d4');
    const storage = await nuovo();
    await sapute(storage, [sottoNonStudiata, studiata], [nero]);
    const s = await sessione(storage, { alberi: [nero], modo: 'gioca' });
    expect(await gioca(s, undefined, [nero])).toEqual(Array(5).fill(`passaggio:${studiata}`));
  });

  it('nulla di studiato: vuota', async () => {
    expect(fineDi(await sessione(await nuovo(), { modo: 'gioca' })).motivo).toBe('vuota');
  });
});

describe('prova iniziale', () => {
  it('dall’inizio, la linea si interrompe all’errore; giuste = Good, primo ripasso secondo il posto della linea; non consuma le nuove di oggi', async () => {
    const storage = await nuovo();
    const p = creaProvaIniziale({ storage, alberi: [DUE], timeZone: 'Europe/Rome', now });
    expect(p.domanda()).toMatchObject({ cardId: P1, mosse: [], fatte: 0 });
    expect(await p.rispondi('e2e4')).toBe('giusta');
    expect(await p.rispondi('g1f3')).toBe('giusta');
    expect(await p.rispondi('a2a3')).toBe('sbagliata'); // A3: la linea A si ferma; B prosegue da B3
    expect(p.domanda()).toMatchObject({ cardId: B3 });
    await p.rispondi('d2d4');
    expect(p.domanda()).toBeNull();
    expect(await p.rispondi('d2d4')).toBeNull();
    expect(p.sapute()).toBe(3);
    // Le due della prima linea domani, quella della seconda dopodomani (mezzanotte di Roma).
    expect((await storage.cards.list()).map((c) => c.due).sort()).toEqual(['2026-03-10T23:00:00.000Z', '2026-03-10T23:00:00.000Z', '2026-03-11T23:00:00.000Z']);
    expect(await voti(storage, A3)).toEqual([]);
    const oggi = await preparaPiano({ storage, alberi: [DUE], now: now(), timeZone: 'Europe/Rome', dailyNew: 5 });
    expect(oggi.piano.news.map(nome)).toEqual(['A3', 'A4']);
  });

  it('una mossa illegale si distingue da un errore: stessa domanda, nessuna risposta contata', async () => {
    const storage = await nuovo();
    const p = creaProvaIniziale({ storage, alberi: [DUE], timeZone: 'UTC', now });
    expect(await p.rispondi('e2e5')).toBe('illegale');
    expect(await p.rispondi('ciao')).toBe('illegale');
    expect(p.domanda()).toMatchObject({ cardId: P1, fatte: 0 });
    expect(await p.rispondi('e2e4')).toBe('giusta');
  });

  it('al massimo le posizioni chieste; una seconda prova non richiede le schede già fatte', async () => {
    const storage = await nuovo();
    const p = creaProvaIniziale({ storage, alberi: [DUE], timeZone: 'UTC', now, max: 1 });
    await p.rispondi('e2e4');
    expect(p.domanda()).toBeNull();
    expect(creaProvaIniziale({ storage, alberi: [DUE], timeZone: 'UTC', now, studiate: [P1] }).domanda()).toMatchObject({ cardId: P2 });
  });
});

describe('proposta di programma', () => {
  it('conta i primi ripassi dei giorni dopo, non le nuove prove dello stesso giorno', async () => {
    // 21 posizioni: la prima mossa e, contro ognuna delle 20 risposte del Nero, d4.
    const risposte = ['a7a6', 'a7a5', 'b7b6', 'b7b5', 'c7c6', 'c7c5', 'd7d6', 'd7d5', 'e7e6', 'e7e5', 'f7f6', 'f7f5', 'g7g6', 'g7g5', 'h7h6', 'h7h5', 'b8a6', 'b8c6', 'g8f6', 'g8h6'];
    const largo = albero('largo', risposte.map((r) => [`e2e4 ${r} d2d4`, 0.05]));
    const posizioni = [...indicizza([largo]).values()];
    expect(posizioni).toHaveLength(21);
    const storage = await nuovo();
    const registra = async (ts: string, correct: boolean) => {
      const s = createFsrsScheduler();
      for (const p of posizioni) {
        const { card, log } = s.review(s.newCard(p.cardId, p.uci, new Date(ts)), 'good', new Date(ts));
        await storage.recordReview({ ...card, due: '2026-05-01T00:00:00Z' }, { cardId: p.cardId, ts, rating: correct ? 3 : 1, answerUci: p.uci, correct, hintUsed: false, ms: 1000, log });
      }
    };
    const proposta = () => calcolaProposta({ storage, alberi: [largo], now: new Date('2026-03-12T09:00:00Z'), timeZone: 'UTC', dailyNew: 3 });
    await registra('2026-03-10T09:00:00Z', true);
    await registra('2026-03-10T09:30:00Z', false); // nuova prova dello stesso giorno: non è ancora un primo ripasso
    expect(await proposta()).toBeNull();
    await registra('2026-03-11T09:00:00Z', true);
    expect(await proposta()).toMatchObject({ ricordate: 21, su: 21, attuali: 3, nuove: 5 });
  });
});

describe('profilo (campi nuovi, facoltativi)', () => {
  const base = { id: 'profile', createdAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:00:00Z', deleted: false };
  it('un profilo della versione 1 resta valido; «ripassi» e data della proposta sono controllati', () => {
    expect(validateProfile({ ...base, plan: { dailyNew: 10, dailyReviews: 100 } })).toEqual([]);
    expect(validateProfile({ ...base, plan: { ripassi: 'linea', lastProposalAt: '2026-03-10T09:00:00Z' } })).toEqual([]);
    expect(validateProfile({ ...base, plan: { ripassi: 'tutto' } })).not.toEqual([]);
    expect(validateProfile({ ...base, plan: { lastProposalAt: 'ieri' } })).not.toEqual([]);
  });
});

describe('tetto di tempo nella sessione (SPEC_MEMORIA 10)', () => {
  const LUNGA = 'a2a3 a7a6 b2b3 b7b6 c2c3 c7c6 d2d3 d7d6 e2e3 e7e6 f2f3 f7f6 g2g3 g7g6 h2h3 h7h6 a3a4 a6a5 b3b4';
  const L = albero('lunga', [[LUNGA, 1]]);
  const mosse = LUNGA.split(' ');
  const ids = Array.from({ length: 10 }, (_, i) => id(...mosse.slice(0, 2 * i)));

  async function passaggi(stabilita: number): Promise<{ momento: string; i: number }[]> {
    const storage = await nuovo();
    await sapute(storage, ids, [L]);
    for (const [i, c] of ids.entries()) {
      await storage.cards.put({ ...(await storage.cards.get(c))!, stability: stabilita, ...(i === 9 ? { due: '2026-03-10T00:00:00Z' } : {}) });
    }
    const s = await sessione(storage, { alberi: [L] });
    const viste: { momento: string; i: number }[] = [];
    await gioca(s, (p) => { viste.push({ momento: p.passo.momento, i: ids.indexOf(p.passo.cardId) }); return false; }, [L]);
    return viste;
  }

  it('un tratto lungo e sicuro lo scorre l’app: restano le ultime 3 mosse prima della dovuta', async () => {
    expect(await passaggi(30)).toEqual([...[6, 7, 8].map((i) => ({ momento: 'passaggio', i })), { momento: 'ripasso', i: 9 }]);
  });
  it('se le mosse non sono ancora sicure si giocano tutte', async () => {
    expect((await passaggi(5)).map((v) => v.i)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });
  it('il piano predefinito ha un tetto di 10 minuti e conta i passaggi', async () => {
    const storage = await nuovo();
    await sapute(storage, ids, [L]);
    await storage.cards.put({ ...(await storage.cards.get(ids[9]!))!, due: '2026-03-10T00:00:00Z', stability: 5 });
    const oggi = await preparaPiano({ storage, alberi: [L], now: now(), timeZone: 'UTC' });
    expect(oggi.piano.seconds).toBe(20 + 9 * 3);
    expect(oggi.minuti).toBe(1);
    expect(oggi.sicure).toEqual([]);
  });
  it('il profilo accetta solo 5, 10, 20 o 30 minuti', () => {
    const p = (minutes: number) => validateProfile({ id: 'profile', createdAt: '2026-03-10T09:00:00Z', updatedAt: '2026-03-10T09:00:00Z', deleted: false, plan: { minutes } });
    expect([5, 10, 20, 30].flatMap(p)).toEqual([]);
    expect(p(15)).toHaveLength(1);
    expect(programmaDaMinuti(20)).toEqual({ minutes: 20, dailyNew: 8 });
  });
});

describe('prova iniziale lasciata a metà', () => {
  it('riprende dalle risposte date: gli errori non si richiedono', async () => {
    const storage = await nuovo();
    const p = creaProvaIniziale({ storage, alberi: [DUE], timeZone: 'Europe/Rome', now });
    await p.rispondi('e2e4');
    await p.rispondi('g1f3');
    p.nonSo();
    const dopo = p.domanda()!.cardId;
    const studiate = (await storage.cards.list()).map((c) => c.id);
    const q = creaProvaIniziale({ storage, alberi: [DUE], timeZone: 'Europe/Rome', now, studiate, ripresa: p.punto() });
    expect(q.domanda()).toMatchObject({ cardId: dopo, fatte: 3 });
    expect([q.sapute(), q.errori()]).toEqual([2, 1]);
  });
});
