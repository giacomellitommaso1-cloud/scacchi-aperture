import { registraTentativo } from './serie';
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { openStorage } from '../storage';
import type { Puzzle, PuzzleAttempt } from '../core/model';
import { creaLettore } from './lettore';
import { prossimoDaRivedere, prossimoPuzzle } from './scelta';
import { creaSessione } from './sessione';
import { statoProva } from './prova';
import { daRivedere, faseDaiTemi, punteggioAttuale, storiaPunteggio } from './storia';
import type { IndicePuzzle } from './tipi';

const puzzle = (id: string, extra: Partial<Puzzle> = {}): Puzzle => ({
  // Dopo g1f1 il Bianco muove: a7a8q (promozione), Nero risponde, poi Ta1-h1 o simile.
  id, fen: '4k3/P7/8/8/8/8/8/R5K1 b - - 0 1', moves: ['e8e7', 'a7a8q', 'e7f6', 'a8f8'], rating: 1000, rd: 80,
  popularity: 90, plays: 500, themes: ['endgame', 'promotion'], openingTags: [], families: [], rowHash: '0'.repeat(40), src: 'lichess-puzzles-generale', ...extra,
});
/** Matto in 1: dopo a7a6 il Bianco dà matto con Td8 (o Te8). */
const matto = puzzle('matto', { fen: '6k1/p4ppp/8/8/8/8/8/3RR1K1 b - - 0 1', moves: ['a7a6', 'd1d8'], themes: ['endgame', 'mate', 'mateIn1'] });

let n = 0;
const apri = () => openStorage({ factory: new IDBFactory(), name: `p${n++}` });

function lettoreFinto(puzzles: Puzzle[]) {
  const letti: string[] = [];
  const bands = [...new Set(puzzles.map((p) => Math.floor(p.rating / 100) * 100))].sort((a, b) => a - b)
    .map((rating) => ({ rating, file: `g-${rating}`, count: 1 }));
  const temi: Record<string, number> = {};
  for (const p of puzzles) for (const t of p.themes) temi[t] = 1;
  const indice: IndicePuzzle = { formatVersion: 1, src: 'x', families: [], themes: [], general: { src: 'x', count: puzzles.length, bands, themes: temi } };
  return {
    letti,
    indice: async () => indice,
    file: async (nome: string) => {
      letti.push(nome);
      return { formatVersion: 1, puzzles: puzzles.filter((p) => `g-${Math.floor(p.rating / 100) * 100}` === nome) };
    },
  };
}
const tentativo = (i: number, extra: Partial<PuzzleAttempt> = {}): PuzzleAttempt => ({
  id: `t${String(i).padStart(3, '0')}`, puzzleId: `p${i}`, ts: new Date(Date.UTC(2026, 0, 1, 0, 0, i)).toISOString(),
  solved: true, firstTry: true, ms: 1, createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z', deleted: false, ...extra,
});
const conScore = { score: { r: 1000, rd: 80, vol: 0.06 } };

describe('sessione con punteggio', () => {
  it('risolto con promozione: un solo tentativo, punteggio prima/dopo, temi nascosti fino alla fine', async () => {
    const st = await apri();
    const s = (await creaSessione(st, puzzle('promo'), { conPunteggio: true }))!;
    expect(s.vista()).toMatchObject({ temi: null, rating: null, riuscito: null, variazione: null });
    expect((await s.gioca('a7a8q')).tipo).toBe('giusta');
    expect(await st.puzzleAttempts.list()).toHaveLength(0);
    expect((await s.gioca('a8f8')).tipo).toBe('risolto');
    const v = s.vista();
    expect(v.temi).toEqual(['endgame', 'promotion']);
    expect(v.riuscito).toBe(true);
    expect(v.variazione!.prima).toBe(1000);
    expect(v.variazione!.delta).toBeGreaterThan(0);
    expect(v.variazione!.provvisorio).toBe(true);
    const t = await st.puzzleAttempts.list();
    expect(t).toHaveLength(1);
    expect(t[0]).toMatchObject({ solved: true, firstTry: true, puzzleRating: 1000, themes: ['endgame', 'promotion'] });
    expect(Math.round(t[0]!.score!.r)).toBe(v.variazione!.dopo);
  });
  it('promozione sbagliata: punti tolti subito, poi risolvere non li ridà', async () => {
    const st = await apri();
    const s = (await creaSessione(st, puzzle('promo'), { conPunteggio: true }))!;
    expect((await s.gioca('a7a8n')).tipo).toBe('sbagliata');
    expect(s.vista().variazione!.delta).toBeLessThan(0);
    expect(s.vista().temi).toBeNull();
    await s.gioca('a7a8q');
    expect((await s.gioca('a8f8')).tipo).toBe('risolto');
    const t = await st.puzzleAttempts.list();
    expect(t).toHaveLength(1);
    expect(t[0]!.solved).toBe(false);
    expect(daRivedere(t)).toHaveLength(1);
  });
  it('scacco matto: vale anche un altro matto', async () => {
    const st = await apri();
    const s = (await creaSessione(st, matto, { conPunteggio: true }))!;
    expect((await s.gioca('e1e8')).tipo).toBe('risolto');
    expect(s.vista().riuscito).toBe(true);
  });
  it('aiuto e soluzione contano come errore, una volta sola', async () => {
    const st = await apri();
    const s = (await creaSessione(st, puzzle('promo'), { conPunteggio: true }))!;
    expect(await s.aiuto()).toBe('a7');
    expect((await s.soluzione()).mosse).toEqual(['a7a8q', 'e7f6', 'a8f8']);
    expect(s.vista()).toMatchObject({ esito: 'fallito', riuscito: false });
    expect(await st.puzzleAttempts.list()).toHaveLength(1);
  });
  it('doppio tocco: un solo salvataggio; uscire a metà non salva nulla', async () => {
    const st = await apri();
    const a = (await creaSessione(st, puzzle('promo'), { conPunteggio: true }))!;
    await a.gioca('a7a8q'); // e poi si ricarica
    expect(await st.puzzleAttempts.list()).toHaveLength(0);
    const b = (await creaSessione(st, matto, { conPunteggio: true }))!;
    await Promise.all([b.gioca('d1d8'), b.aiuto(), b.soluzione()]);
    expect(await st.puzzleAttempts.list()).toHaveLength(1);
  });
  it('già tentato, o senza punteggio: nessuna variazione', async () => {
    const st = await apri();
    await st.puzzleAttempts.put({ id: crypto.randomUUID(), puzzleId: 'matto', ts: '2026-01-01T00:00:00.000Z', solved: false, firstTry: false, ms: 1 });
    for (const o of [{ conPunteggio: true }, { conPunteggio: false }]) {
      const s = (await creaSessione(st, matto, o))!;
      await s.gioca('d1d8');
      expect(s.vista().variazione).toBeNull();
    }
    expect(punteggioAttuale(await st.puzzleAttempts.list())).toMatchObject({ r: 1000, rd: 200, giocati: 0 });
  });
  it('parte da puzzleStart e la storia si ricostruisce, anche con l’orologio indietro', async () => {
    const st = await apri();
    await st.profile.put({ puzzleStart: 1600 });
    let ora = Date.UTC(2026, 5, 1);
    for (const id of ['aaa', 'bbb']) {
      const s = (await creaSessione(st, puzzle(id, { rating: 1600 }), { conPunteggio: true, now: () => new Date(ora) }))!;
      await s.gioca('a7a8q');
      await s.gioca('a8f8');
      ora -= 86_400_000;
    }
    const storia = storiaPunteggio(await st.puzzleAttempts.list(), 1600);
    expect(storia).toHaveLength(2);
    expect(storia[0]!.punteggio - storia[0]!.variazione).toBe(1600);
    expect(storia[1]!.punteggio).toBeGreaterThan(storia[0]!.punteggio);
  });
});

describe('orologio stato nel futuro e poi corretto', () => {
  it('i tentativi di dopo hanno data e giorno veri, contano per oggi e restano in ordine', async () => {
    const st = await apri();
    const gioca = async (id: string, quando: string, giusta = true) => {
      const s = (await creaSessione(st, puzzle(id), { conPunteggio: true, now: () => new Date(quando) }))!;
      if (!giusta) return void (await s.soluzione());
      await s.gioca('a7a8q');
      await s.gioca('a8f8');
    };
    await gioca('futuro', '2027-06-01T12:00:00Z');
    await gioca('aaa', '2026-06-01T12:00:00Z', false);
    await gioca('bbb', '2026-06-01T12:01:00Z');
    const tutti = await st.puzzleAttempts.list();
    const storia = storiaPunteggio(tutti);
    expect(storia.map((p) => [p.ts, p.risolto])).toEqual([
      ['2027-06-01T12:00:00.000Z', true], ['2026-06-01T12:00:00.000Z', false], ['2026-06-01T12:01:00.000Z', true],
    ]);
    expect(tutti.filter((t) => t.day === '2026-06-01')).toHaveLength(2);
    // Il punteggio di partenza di ognuno è quello del precedente nella storia, non quello del record «futuro».
    expect(storia[2]!.punteggio - storia[2]!.variazione).toBe(storia[1]!.punteggio);
    expect(punteggioAttuale(tutti).r).toBe(tutti.find((t) => t.puzzleId === 'bbb')!.score!.r);
    // Rifatto e risolto senza punteggio (serie): esce da quelli da rivedere.
    await registraTentativo(st, { puzzleId: 'aaa', solved: true, firstTry: true, ms: 1 }, new Date('2026-06-01T12:02:00Z'));
    expect(daRivedere(await st.puzzleAttempts.list())).toEqual([]);
  });
});

describe('scelta del prossimo puzzle', () => {
  const molti = Array.from({ length: 300 }, (_, i) => puzzle(`q${i}`, {
    rating: 900 + (i % 200),
    themes: [['opening', 'middlegame', 'endgame'][i % 3]!, ['fork', 'pin', 'skewer', 'mateIn1'][i % 4]!],
  }));

  it('stesso puzzle dopo una ricarica; si leggono poche fasce', async () => {
    const l = lettoreFinto([...molti, puzzle('lontano', { rating: 2500 })]);
    const a = await prossimoPuzzle(l, { tentativi: [], seme: 'd' });
    const b = await prossimoPuzzle(l, { tentativi: [], seme: 'd' });
    expect(a!.puzzle.id).toBe(b!.puzzle.id);
    expect(Math.abs(a!.puzzle.rating - 1000)).toBeLessThanOrEqual(200);
    expect(l.letti).not.toContain('g-2500');
    expect(new Set(l.letti).size).toBe(1);
  });
  it('mai due volte, fasi nelle quote, mai tre volte di fila lo stesso tema', async () => {
    const l = lettoreFinto(molti);
    const t: PuzzleAttempt[] = [];
    for (let i = 0; i < 100; i++) {
      const s = (await prossimoPuzzle(l, { tentativi: t, seme: 'd' }))!;
      expect(s.ripetuto).toBe(false);
      t.push(tentativo(i, { puzzleId: s.puzzle.id, themes: s.puzzle.themes, ...conScore }));
    }
    expect(new Set(t.map((x) => x.puzzleId)).size).toBe(100);
    const quante = (f: string) => t.filter((x) => faseDaiTemi(x.themes!) === f).length;
    expect([quante('apertura'), quante('mediogioco'), quante('finale')]).toEqual([25, 45, 30]);
    for (let i = 2; i < t.length; i++) {
      expect(t[i]!.themes!.filter((x) => !['opening', 'middlegame', 'endgame'].includes(x) && t[i - 1]!.themes!.includes(x) && t[i - 2]!.themes!.includes(x))).toEqual([]);
    }
  });
  it('si allarga se vicino non c’è nulla e ripete solo a raccolta finita', async () => {
    const l = lettoreFinto([puzzle('solo', { rating: 2500 })]);
    expect(await prossimoPuzzle(l, { tentativi: [], seme: 'd' })).toMatchObject({ puzzle: { id: 'solo' }, ripetuto: false });
    expect(await prossimoPuzzle(l, { tentativi: [tentativo(1, { puzzleId: 'solo' })], seme: 'd' })).toMatchObject({ ripetuto: true });
    expect(await prossimoPuzzle(l, { tentativi: [], seme: 'd', tema: 'inesistente' })).toBeNull();
  });
  it('il puzzle proposto non cambia se altre attività ne segnano altri come visti', async () => {
    const l = lettoreFinto(molti);
    for (const seme of ['a', 'b', 'c', 'd', 'e']) {
      const primo = (await prossimoPuzzle(l, { tentativi: [], seme }))!.puzzle.id;
      const giaVisti = new Set(molti.filter((p, i) => i % 2 === 0 && p.id !== primo).map((p) => p.id));
      expect((await prossimoPuzzle(l, { tentativi: [], seme, giaVisti }))!.puzzle.id).toBe(primo);
      const perTema = [...giaVisti].slice(0, 20).map((id, i) => tentativo(i, { puzzleId: id }));
      expect((await prossimoPuzzle(l, { tentativi: perTema, seme }))!.puzzle.id).toBe(primo);
    }
  });
  it('rivede anche i puzzle di «Dalle mie aperture», che stanno solo nei file delle famiglie', async () => {
    const l = lettoreFinto(molti);
    const indice = await l.indice();
    indice.families = [{ family: 'Sicilian Defense', id: 'sicilian_defense', file: 'f-sicilian_defense', count: 1, difficulty: {} }];
    const conFamiglie = { indice: l.indice, file: async (nome: string) => (nome === 'f-sicilian_defense' ? { formatVersion: 1, puzzles: [puzzle('fam')] } : l.file(nome)) };
    const t = [tentativo(1, { puzzleId: 'fam', solved: false, puzzleRating: 1000, themes: ['endgame'] })];
    expect((await prossimoDaRivedere(conFamiglie, t))?.id).toBe('fam');
  });
  it('rivedere i sbagliati: il più recente, finché non è risolto', async () => {
    const l = lettoreFinto(molti);
    const t = [tentativo(1, { puzzleId: 'q1', solved: false, puzzleRating: 901 }), tentativo(2, { puzzleId: 'q2', solved: false, puzzleRating: 902 }), tentativo(3, { puzzleId: 'v1', solved: false })];
    expect((await prossimoDaRivedere(l, t))!.id).toBe('q2');
    expect((await prossimoDaRivedere(l, [...t, tentativo(4, { puzzleId: 'q2' })]))!.id).toBe('q1');
    expect(await prossimoDaRivedere(l, t, new Set(['q1', 'q2']))).toBeNull();
  });
});

describe('prova iniziale', () => {
  it('sale e scende, e dopo 6 risposte propone la partenza', () => {
    expect(statoProva([])).toEqual({ finita: false, numero: 1, totale: 6, bersaglio: 1000 });
    expect(statoProva([true])).toMatchObject({ bersaglio: 1400 });
    expect(statoProva([true, false])).toMatchObject({ bersaglio: 1050 });
    expect(statoProva(Array(6).fill(true))).toEqual({ finita: true, partenza: 2500 });
    expect(statoProva(Array(6).fill(false))).toEqual({ finita: true, partenza: 400 });
  });
});

describe('raccolta vera', () => {
  const base = resolve(__dirname, '../../public/data/puzzles') + '/';
  const daDisco = (async (u: string) => new Response(readFileSync(u))) as unknown as typeof fetch;
  it('legge l’indice e una fascia e propone un puzzle vicino a 1000', async () => {
    const l = creaLettore({ base, fetch: daDisco });
    const s = (await prossimoPuzzle(l, { tentativi: [], seme: 'd' }))!;
    expect(Math.abs(s.puzzle.rating - 1000)).toBeLessThanOrEqual(200);
    expect((await creaSessione(await apri(), s.puzzle, { conPunteggio: true }))!.vista().temi).toBeNull();
  });
});
