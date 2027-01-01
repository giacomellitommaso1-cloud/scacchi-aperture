import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import type { Evaluation, ImportedGame } from '../core/model';
import type { EsitoAnalisi, OpzioniAnalisi } from '../engine';
import { positionKey } from '../core/chess';
import { validateMistake } from '../core/model';
import { openStorage } from '../storage';
import { creaEsercizi, erroriDaProporre, erroriDiOggi, giudicaRisposta, posizioneEsercizio, registraRisposta } from './errori';
import type { GameAnalysis } from './tipi';

const uci = (san: string): string[] => {
  const g = new Chess();
  return san.split(' ').map((s) => {
    const m = g.move(s);
    return `${m.from}${m.to}${m.promotion ?? ''}`;
  });
};
const fenDi = (san: string): string => {
  const g = new Chess();
  for (const s of san.split(' ')) g.move(s);
  return g.fen();
};
const ev = (cp: number, mossa: string, depth = 18, src = 'sf-lite'): Evaluation => ({ src, depth, multipv: 1, pvs: [{ moves: [mossa], cp }] });

/** Il Bianco lascia quattro pezzi: Aa6 (ply 2), Dxg6 (6), Cxe5 (10), Cd5 (14). */
const MOSSE = uci('e4 e5 Ba6 Nxa6 Qh5 g6 Qxg6 hxg6 Nf3 Bg7 Nxe5 Bxe5 Nc3 c6 Nd5 cxd5');
interface Errore { ply: number; dopo: number; migliore: string }
const ERRORI: Errore[] = [
  { ply: 2, dopo: -400, migliore: 'g1f3' },
  { ply: 6, dopo: -900, migliore: 'h5e2' },
  { ply: 10, dopo: -500, migliore: 'h2h3' },
  { ply: 14, dopo: -600, migliore: 'h2h3' },
];
const PARTITA = { id: 'pgn:prova', moves: MOSSE, result: '0-1', myColor: 'w' } as const;

const analisi = (errori: Errore[] = ERRORI, o: { depth?: number; pass?: 1 | 2 } = {}): GameAnalysis => ({
  gameId: PARTITA.id, formatVersion: 1, engine: 'sf-lite', analyzedAt: '2026-12-01T10:00:00.000Z', complete: false,
  positions: errori.flatMap((e) => [
    { ply: e.ply, pass: o.pass ?? 2, eval: ev(0, e.migliore, o.depth) },
    { ply: e.ply + 1, pass: o.pass ?? 2, eval: ev(e.dopo, MOSSE[e.ply + 1]!, o.depth) },
  ]),
});

const ORA = new Date('2026-12-10T10:00:00.000Z');
const TZ = 'Europe/Rome';
const RUN = '11111111-1111-4111-8111-111111111111';
const RUN2 = '22222222-2222-4222-8222-222222222222';

async function archivio() {
  const s = await openStorage({ factory: new IDBFactory() });
  const partita: ImportedGame = {
    ...PARTITA, moves: [...MOSSE], source: 'pgn', createdAt: ORA.toISOString(), updatedAt: ORA.toISOString(), deleted: false,
  };
  await s.games.put(partita);
  return s;
}
const proposti = () => erroriDaProporre(PARTITA, analisi(), []);

describe('errori da proporre', () => {
  it('al massimo 3, dal calo più grande, con motivo concreto', () => {
    const p = proposti();
    expect(p.map((e) => e.ply)).toEqual([6, 14, 10]);
    expect(p.every((e) => e.spiegazione.disponibile)).toBe(true);
    expect(p[0]).toMatchObject({ gameId: PARTITA.id, playedUci: 'h5g6', before: { depth: 18 }, after: { depth: 18 } });
    expect(p[0]!.id).toBe(`w:${p[0]!.fen.split(' ').slice(0, 4).join(' ')}`);
  });

  it('senza motivo è un esercizio lo stesso, ma dopo quelli con il motivo', () => {
    // Al ply 0 il calo è il più grande, ma nessun fatto lo spiega: e4 non perde materiale.
    const conVuoto: Errore[] = [{ ply: 0, dopo: -900, migliore: 'd2d4' }, ...ERRORI.slice(0, 2)];
    const p = erroriDaProporre(PARTITA, analisi(conVuoto), []);
    expect(p.map((e) => [e.ply, e.spiegazione.disponibile])).toEqual([[6, true], [2, true], [0, false]]);
    // Con quattro candidati resta fuori quello senza motivo, anche se cala di più.
    expect(erroriDaProporre(PARTITA, analisi([conVuoto[0]!, ...ERRORI.slice(0, 3)]), []).map((e) => e.ply)).toEqual([6, 10, 2]);
  });

  it('dato mancante o non certo: niente esercizio', () => {
    expect(erroriDaProporre(PARTITA, undefined, [])).toEqual([]);
    expect(erroriDaProporre(PARTITA, analisi(ERRORI, { depth: 17 }), [])).toEqual([]);
    expect(erroriDaProporre(PARTITA, analisi(ERRORI, { pass: 1 }), []).length).toBe(3); // profondità 18 già nella prima passata
    const senzaDopo = analisi();
    senzaDopo.positions = senzaDopo.positions.filter((p) => p.ply % 4 !== 3);
    expect(erroriDaProporre(PARTITA, senzaDopo, [])).toEqual([]);
    expect(erroriDaProporre({ ...PARTITA, id: 'pgn:altra' }, analisi(), [])).toEqual([]);
  });

  it('solo «Errore grave» e solo le mie mosse', () => {
    expect(erroriDaProporre(PARTITA, analisi([{ ply: 2, dopo: -130, migliore: 'g1f3' }]), [])).toEqual([]);
    expect(erroriDaProporre({ ...PARTITA, myColor: 'b' }, analisi(), [])).toEqual([]);
  });

  it('con il Nero', () => {
    const moves = uci('e4 e5 Nf3 Qh4 Nxh4');
    const partita = { id: 'pgn:nero', moves, result: '1-0', myColor: 'b' } as const;
    const a: GameAnalysis = {
      ...analisi(), gameId: partita.id,
      positions: [{ ply: 3, pass: 2, eval: ev(0, 'b8c6') }, { ply: 4, pass: 2, eval: ev(900, 'f3h4') }],
    };
    const p = erroriDaProporre(partita, a, []);
    expect(p).toHaveLength(1);
    expect(p[0]!.id.startsWith('b:')).toBe(true);
    expect(posizioneEsercizio(p[0]!)).toMatchObject({ colore: 'b', attesa: 'b8c6' });
  });
});

describe('creazione degli esercizi', () => {
  it('doppioni: la stessa posizione non si ripete e i progressi non si azzerano', async () => {
    const s = await archivio();
    const creati = await creaEsercizi(s, proposti(), { now: ORA });
    expect(creati).toHaveLength(3);
    await registraRisposta(s, { id: creati[0]!.id, esito: 'giusta', run: RUN, ms: 3000, now: ORA });
    const prima = await s.mistakes.list();
    expect(await creaEsercizi(s, proposti(), { now: ORA })).toEqual([]);
    expect(await s.mistakes.list()).toEqual(prima);
    expect(erroriDaProporre(PARTITA, analisi(), prima)).toEqual([]); // tetto per partita già raggiunto
    // Un'altra partita con la stessa posizione non la ripropone.
    const altra = erroriDaProporre({ ...PARTITA, id: 'pgn:due' }, { ...analisi(), gameId: 'pgn:due' }, prima);
    expect(altra.map((e) => e.ply)).toEqual([2]);
  });

  it('il tetto si ricontrolla anche al salvataggio; partita eliminata = nulla', async () => {
    const s = await archivio();
    const tutti = [ERRORI.slice(0, 2), ERRORI.slice(2)].flatMap((x) => erroriDaProporre(PARTITA, analisi(x), []));
    expect(tutti).toHaveLength(4);
    expect(await creaEsercizi(s, tutti)).toHaveLength(3);
    await s.games.delete(PARTITA.id);
    expect(await creaEsercizi(s, tutti)).toEqual([]);
    expect(await s.mistakes.list()).toEqual([]);
  });

  it('due salvataggi insieme: tetto di 3 rispettato e nessun doppione', async () => {
    const s = await archivio();
    const [a, b] = [ERRORI.slice(0, 2), ERRORI.slice(2)].map((x) => erroriDaProporre(PARTITA, analisi(x), []));
    const creati = (await Promise.all([creaEsercizi(s, a!), creaEsercizi(s, b!)])).flat();
    expect(creati).toHaveLength(3);
    expect(await s.mistakes.list()).toHaveLength(3);

    const t = await archivio();
    const doppi = (await Promise.all([creaEsercizi(t, proposti()), creaEsercizi(t, proposti())])).flat();
    expect(doppi.map((m) => m.id).sort()).toEqual(proposti().map((e) => e.id).sort());
  });

  it('partita eliminata durante il salvataggio: non resta nessun esercizio', async () => {
    const s = await archivio();
    await Promise.all([creaEsercizi(s, proposti()), s.games.delete(PARTITA.id)]);
    expect(await s.mistakes.list({ includeDeleted: true })).toEqual([]);
  });

  it('cards e reviews restano invariati, anche dopo le risposte', async () => {
    const s = await archivio();
    const scheda = {
      id: proposti()[0]!.id, uci: 'h5e2', due: ORA.toISOString(), stability: 1, difficulty: 5, elapsed_days: 0, scheduled_days: 1,
      reps: 1, lapses: 0, state: 2 as const, suspended: false,
    };
    await s.cards.put(scheda);
    const cards = await s.cards.list();
    const [m] = await creaEsercizi(s, proposti(), { now: ORA });
    await registraRisposta(s, { id: m!.id, esito: 'sbagliata', run: RUN, ms: 10, now: ORA });
    expect(await s.cards.list()).toEqual(cards);
    expect(await s.reviews.count()).toBe(0);
  });
});

/** Motore finto: una valutazione per posizione analizzata, nell'ordine delle chiamate. */
function finto(...esiti: (Evaluation | 'no')[]) {
  const chiamate: { fen: string; o: OpzioniAnalisi }[] = [];
  return {
    chiamate,
    async analizza(fen: string, o: OpzioniAnalisi = {}): Promise<EsitoAnalisi> {
      chiamate.push({ fen, o });
      const e = esiti.shift();
      return !e || e === 'no' ? { tipo: 'non-disponibile', motivo: 'profondita-insufficiente' } : { tipo: 'ok', evaluation: e };
    },
    annulla() {},
  };
}

describe('risposta', () => {
  const esercizio = () => proposti()[0]!; // ply 6: atteso h5e2, giocato h5g6

  it('prima scelta e mossa della partita: senza motore', async () => {
    const motore = finto();
    expect(await giudicaRisposta({ esercizio: esercizio(), uci: 'h5e2', motore })).toEqual({ esito: 'giusta' });
    expect(await giudicaRisposta({ esercizio: esercizio(), uci: 'h5g6', motore })).toMatchObject({ esito: 'sbagliata', dopo: { depth: 18 } });
    expect(await giudicaRisposta({ esercizio: esercizio(), uci: 'h5h1', motore })).toEqual({ esito: 'illegale' });
    expect(motore.chiamate).toEqual([]);
  });

  it('buona alternativa: calo sotto 0,1, analizzata a profondità 18', async () => {
    const motore = finto(ev(-30, 'a7a6'));
    expect(await giudicaRisposta({ esercizio: esercizio(), uci: 'h5f3', motore })).toEqual({ esito: 'alternativa' });
    expect(motore.chiamate).toHaveLength(1);
    expect(motore.chiamate[0]!.o).toMatchObject({ minDepth: 18, maxDepth: 18, movetimeMs: 8000 });
  });

  it('calo da 0,1 in su: sbagliata', async () => {
    expect(await giudicaRisposta({ esercizio: esercizio(), uci: 'h5f3', motore: finto(ev(-60, 'a7a6')) })).toMatchObject({ esito: 'sbagliata' });
  });

  it('stallo: deciso sulla scacchiera, anche senza motore', async () => {
    const before: Evaluation = { src: 'sf-lite', depth: 18, multipv: 1, pvs: [{ moves: ['g2g7'], mate: 1 }] };
    const stallo = { id: 'w:7k/8/5K2/8/8/8/6Q1/8 w - -', playedUci: 'g2a2', before, after: ev(0, 'h8h7') };
    expect(await giudicaRisposta({ esercizio: stallo, uci: 'g2g6', motore: null })).toEqual({ esito: 'sbagliata', prima: before });
  });

  it('motore diverso: si rianalizza anche la posizione prima', async () => {
    const motore = finto(ev(-300, 'a7a6', 20, 'sf-full'), ev(-310, 'h5e2', 20, 'sf-full'));
    expect(await giudicaRisposta({ esercizio: esercizio(), uci: 'h5f3', motore })).toEqual({ esito: 'alternativa' });
    expect(motore.chiamate).toHaveLength(2);
  });

  it('senza profondità 18, senza motore o annullata: nessun giudizio', async () => {
    const x = { esercizio: esercizio(), uci: 'h5f3' };
    expect(await giudicaRisposta({ ...x, motore: finto('no') })).toEqual({ esito: 'non-giudicata' });
    expect(await giudicaRisposta({ ...x, motore: finto(ev(0, 'a7a6', 17)) })).toEqual({ esito: 'non-giudicata' });
    expect(await giudicaRisposta({ ...x, motore: finto(ev(0, 'a7a6', 18, 'sf-full'), 'no') })).toEqual({ esito: 'non-giudicata' });
    expect(await giudicaRisposta({ ...x, motore: null })).toEqual({ esito: 'non-giudicata' });
    expect(await giudicaRisposta({ ...x, motore: finto(), ferma: AbortSignal.abort() })).toEqual({ esito: 'annullata' });
  });
});

describe('risposta: Nero, matti e annullamento', () => {
  // Dopo 1. e4 e5 2. Nf3: tocca al Nero. Punteggi dal lato del Bianco.
  const nero = {
    id: `b:${positionKey(fenDi('e4 e5 Nf3'))}`, playedUci: 'd8h4', before: ev(0, 'b8c6'), after: ev(900, 'f3h4'),
  };
  const matto = (mate: number, mossa: string): Evaluation => ({ src: 'sf-lite', depth: 18, multipv: 1, pvs: [{ moves: [mossa], mate }] });

  it('con il Nero il calo si conta dal suo lato', async () => {
    const x = { esercizio: nero, uci: 'g8f6' };
    expect(await giudicaRisposta({ ...x, motore: finto(ev(30, 'f3e5')) })).toEqual({ esito: 'alternativa' });
    expect(await giudicaRisposta({ ...x, motore: finto(ev(-200, 'f3e5')) })).toEqual({ esito: 'alternativa' });
    expect(await giudicaRisposta({ ...x, motore: finto(ev(60, 'f3e5')) })).toMatchObject({ esito: 'sbagliata', dopo: { depth: 18 } });
    expect(await giudicaRisposta({ ...x, uci: 'b8c6', motore: null })).toEqual({ esito: 'giusta' });
    expect(await giudicaRisposta({ ...x, uci: 'd8h4', motore: null })).toMatchObject({ esito: 'sbagliata' });
  });

  it('matto concesso: errore con entrambi i colori', async () => {
    expect(await giudicaRisposta({ esercizio: nero, uci: 'g8f6', motore: finto(matto(3, 'f3e5')) })).toMatchObject({ esito: 'sbagliata' });
    const bianco = proposti()[0]!;
    expect(await giudicaRisposta({ esercizio: bianco, uci: 'h5f3', motore: finto(matto(-3, 'a7a6')) })).toMatchObject({ esito: 'sbagliata' });
  });

  it('matto mancato: «Va bene anche questa» solo se il matto resta, anche se il calo è piccolo', async () => {
    const bianco = { ...proposti()[0]!, before: matto(2, 'h5e2') };
    const x = { esercizio: bianco, uci: 'h5f3' };
    expect(await giudicaRisposta({ ...x, motore: finto(matto(4, 'a7a6')) })).toEqual({ esito: 'alternativa' });
    // Calo sotto 0,1 in entrambi i casi, ma in partita sono «errore grave» (+600) e «imprecisione» (+1500).
    expect(await giudicaRisposta({ ...x, motore: finto(ev(700, 'a7a6')) })).toMatchObject({ esito: 'sbagliata' });
    expect(await giudicaRisposta({ ...x, motore: finto(ev(1500, 'a7a6')) })).toMatchObject({ esito: 'sbagliata' });
    // Il Nero che aveva matto e non l'ha più.
    const perNero = { ...nero, before: matto(-2, 'b8c6') };
    expect(await giudicaRisposta({ esercizio: perNero, uci: 'g8f6', motore: finto(ev(-700, 'f3e5')) })).toMatchObject({ esito: 'sbagliata' });
    expect(await giudicaRisposta({ esercizio: perNero, uci: 'g8f6', motore: finto(matto(-5, 'f3e5')) })).toEqual({ esito: 'alternativa' });
  });

  it('una mossa che dà scacco matto va bene senza motore', async () => {
    const fen = fenDi('f3 e5 g4');
    const esercizio = { id: `b:${positionKey(fen)}`, playedUci: 'b8c6', before: ev(-900, 'd7d5'), after: ev(0, 'd2d4') };
    expect(await giudicaRisposta({ esercizio, uci: 'd8h4', motore: null })).toEqual({ esito: 'alternativa' });
  });

  it('annullata a motore già avviato: si ferma il motore, nessun giudizio', async () => {
    const ferma = new AbortController();
    let annullati = 0;
    let finisci!: (e: EsitoAnalisi) => void;
    const motore = {
      analizza: () => new Promise<EsitoAnalisi>((ok) => { finisci = ok; }),
      annulla: () => { annullati++; finisci({ tipo: 'ok', evaluation: ev(0, 'f3e5') }); },
    };
    const esito = giudicaRisposta({ esercizio: nero, uci: 'g8f6', motore, ferma: ferma.signal });
    ferma.abort();
    expect(await esito).toEqual({ esito: 'annullata' });
    expect(annullati).toBe(1);
  });
});

describe('ripasso degli esercizi', () => {
  async function conUno() {
    const s = await archivio();
    const [m] = await creaEsercizi(s, proposti(), { now: ORA });
    return { s, m: m! };
  }

  it('il voto sposta la scadenza e si registra in answers', async () => {
    const { s, m } = await conUno();
    const dopo = (await registraRisposta(s, { id: m.id, esito: 'alternativa', uci: 'h5f3', run: RUN, ms: 1234.6, now: ORA }))!;
    expect(dopo.reps).toBe(1);
    expect(Date.parse(dopo.due)).toBeGreaterThanOrEqual(ORA.getTime() + 86_400_000);
    expect(await s.answers.list()).toMatchObject([{ kind: 'errori', ref: PARTITA.id, item: m.id, result: 'equivalente', answerUci: 'h5f3', ms: 1235 }]);
  });

  it('vale solo la prima risposta della sessione; la sessione dopo vota di nuovo', async () => {
    const { s, m } = await conUno();
    const uno = await registraRisposta(s, { id: m.id, esito: 'sbagliata', run: RUN, ms: 1, now: ORA });
    const due = await registraRisposta(s, { id: m.id, esito: 'giusta', run: RUN, ms: 1, now: ORA });
    expect(due).toEqual(uno);
    const tre = await registraRisposta(s, { id: m.id, esito: 'giusta', run: RUN2, ms: 1, now: new Date(uno!.due) });
    expect(tre!.reps).toBe(2);
  });

  it('orologio indietro non perde nulla; esercizio eliminato non si ricrea', async () => {
    const { s, m } = await conUno();
    const uno = await registraRisposta(s, { id: m.id, esito: 'giusta', run: RUN, ms: 1, now: ORA });
    const due = await registraRisposta(s, { id: m.id, esito: 'giusta', run: RUN2, ms: 1, now: new Date('2026-12-01T00:00:00Z') });
    // Il ripasso precedente risulta nel futuro: si conta da adesso, i conteggi restano e la data torna quella vera (V2-033).
    expect(due).toMatchObject({ reps: uno!.reps + 1, last_review: '2026-12-01T00:00:00.000Z' });
    expect(due!.stability).toBeGreaterThanOrEqual(uno!.stability);
    await s.games.delete(PARTITA.id);
    expect(await registraRisposta(s, { id: m.id, esito: 'giusta', run: RUN, ms: 1 })).toBeUndefined();
    expect(await s.mistakes.list()).toEqual([]);
  });

  it('se la risposta non si salva, non si salva nemmeno il progresso', async () => {
    let fisso = false;
    let n = 0;
    const s = await openStorage({
      factory: new IDBFactory(),
      // Dopo la prima risposta l'id si ripete: la seconda `add` in `answers` fallisce.
      newId: () => `00000000-0000-4000-8000-${String(fisso ? 999 : ++n).padStart(12, '0')}`,
    });
    await s.games.put({
      ...PARTITA, moves: [...MOSSE], source: 'pgn', createdAt: ORA.toISOString(), updatedAt: ORA.toISOString(), deleted: false,
    });
    const [m] = await creaEsercizi(s, proposti(), { now: ORA });
    fisso = true;
    const uno = (await registraRisposta(s, { id: m!.id, esito: 'giusta', run: RUN, ms: 1, now: ORA }))!;
    const x = { id: m!.id, esito: 'giusta' as const, run: RUN2, ms: 1, now: new Date(uno.due) };
    await expect(registraRisposta(s, x)).rejects.toThrow();
    expect(await s.mistakes.get(m!.id)).toEqual(uno);
    expect(await s.answers.count()).toBe(1);
    fisso = false;
    expect((await registraRisposta(s, x))!.reps).toBe(2); // il nuovo tentativo vota una volta sola
  });

  it('risposta non valida: non si scrive nulla', async () => {
    const { s, m } = await conUno();
    await expect(registraRisposta(s, { id: m.id, esito: 'giusta', run: 'non-un-uuid', ms: 1, now: ORA })).rejects.toThrow();
    expect(await s.mistakes.get(m.id)).toEqual(m);
    expect(await s.answers.count()).toBe(0);
  });

  it('doppio tocco: una sola risposta e un solo voto', async () => {
    const { s, m } = await conUno();
    const x = { id: m.id, run: RUN, ms: 1, now: ORA };
    const [uno, due] = await Promise.all([
      registraRisposta(s, { ...x, esito: 'sbagliata' }), registraRisposta(s, { ...x, esito: 'giusta' }),
    ]);
    expect(await s.answers.count()).toBe(1);
    expect(due).toEqual(uno);
    expect(await s.mistakes.get(m.id)).toEqual(uno);
  });

  it('partita eliminata mentre si salva la risposta: niente esercizio ricreato, niente riferimento', async () => {
    const { s, m } = await conUno();
    await Promise.all([registraRisposta(s, { id: m.id, esito: 'giusta', run: RUN, ms: 1, now: ORA }), s.games.delete(PARTITA.id)]);
    expect(await s.mistakes.list({ includeDeleted: true })).toEqual([]);
    expect((await s.answers.list()).filter((a) => a.ref !== undefined)).toEqual([]);
  });

  it('coda di oggi: al massimo 5, contando i fatti oggi, sul giorno locale', async () => {
    const { m } = await conUno();
    // Otto identificativi diversi per la stessa posizione (gli spazi in coda non la cambiano).
    const tanti = Array.from({ length: 8 }, (_, i) => ({ ...m, id: `${m.id}${' '.repeat(i)}`, due: ORA.toISOString() }));
    expect(erroriDiOggi(tanti, [], ORA, TZ)).toHaveLength(5);
    const fatto = (item: string, ts: string) => ({ id: item, ts, kind: 'errori' as const, run: RUN, item, result: 'giusta' as const, ms: 1, deviceId: RUN });
    const oggi = [fatto(tanti[0]!.id, ORA.toISOString()), fatto(tanti[1]!.id, ORA.toISOString())];
    expect(erroriDiOggi(tanti, oggi, ORA, TZ).map((x) => x.id)).toEqual(tanti.slice(2, 5).map((x) => x.id));
    // 23:30 di ieri a Roma = 22:30 UTC: non conta per oggi.
    expect(erroriDiOggi(tanti, [fatto(tanti[0]!.id, '2026-12-09T22:30:00.000Z')], ORA, TZ)).toHaveLength(5);
    // In scadenza stasera sì, domani no (mezzanotte di Roma = 23:00 UTC).
    const due = (d: string) => erroriDiOggi([{ ...m, due: d }], [], ORA, TZ).length;
    expect(due('2026-12-10T22:59:00.000Z')).toBe(1);
    expect(due('2026-12-10T23:00:00.000Z')).toBe(0);
    // Ripassato con l'orologio avanti (V2-033): scadenza lontana, ma è da rifare adesso.
    const avanti = { ...m, due: '2027-06-01T00:00:00.000Z', last_review: '2027-05-01T00:00:00.000Z' };
    expect(erroriDiOggi([avanti], [], ORA, TZ)).toEqual([avanti]);
    expect(erroriDiOggi([{ ...m, due: ORA.toISOString(), deleted: true }], [], ORA, TZ)).toEqual([]);
    expect(erroriDiOggi([{ ...m, due: ORA.toISOString(), suspended: true }], [], ORA, TZ)).toEqual([]);
  });
});

describe('due schede e dati rovinati', () => {
  it('lo stesso esercizio vale un voto al giorno, anche da due sessioni', async () => {
    const s = await archivio();
    const [m] = await creaEsercizi(s, proposti().slice(0, 1), { now: ORA });
    const una = await registraRisposta(s, { id: m!.id, esito: 'giusta', run: RUN, ms: 1, now: ORA });
    const altra = await registraRisposta(s, { id: m!.id, esito: 'sbagliata', run: RUN2, ms: 1, now: new Date(ORA.getTime() + 60_000) });
    expect(altra).toEqual(una);
    expect(await s.answers.list({ kind: 'errori' })).toHaveLength(1);
    // Il giorno dopo sì.
    await registraRisposta(s, { id: m!.id, esito: 'giusta', run: RUN2, ms: 1, now: new Date(ORA.getTime() + 86_400_000) });
    expect(await s.answers.list({ kind: 'errori' })).toHaveLength(2);
  });

  it('al massimo 5 esercizi al giorno, anche se un’altra scheda ne mostra altri', async () => {
    const s = await archivio();
    const [m] = await creaEsercizi(s, proposti().slice(0, 1), { now: ORA });
    for (let i = 0; i < 5; i++) await s.answers.add({ ts: ORA.toISOString(), kind: 'errori', run: RUN, ref: PARTITA.id, item: `altro-${i}`, result: 'giusta', ms: 1 });
    expect(await registraRisposta(s, { id: m!.id, esito: 'giusta', run: RUN2, ms: 1, now: ORA })).toEqual(m);
    expect(await s.answers.list({ kind: 'errori' })).toHaveLength(5);
  });

  it('senza mossa del motore o con mosse illegali: non si propone, e la risposta non resta appesa', async () => {
    const s = await archivio();
    const [m] = await creaEsercizi(s, proposti().slice(0, 1), { now: ORA });
    const rovinati = [
      { ...m!, before: { ...m!.before, pvs: [{ moves: [], cp: 0 }] } },
      { ...m!, before: { ...m!.before, pvs: [{ moves: ['a1a8'], cp: 0 }] } },
      { ...m!, playedUci: 'a1a8' },
    ];
    for (const r of rovinati) {
      expect(erroriDiOggi([r], [], ORA, TZ)).toEqual([]);
      await expect(giudicaRisposta({ esercizio: r, uci: 'g1f3', motore: null })).resolves.toEqual({ esito: 'non-giudicata' });
    }
    expect(validateMistake(rovinati[0]!).map((e) => e.path)).toContain('mistake.before.pvs[0].moves');
    expect(validateMistake(m!)).toEqual([]);
  });
});
