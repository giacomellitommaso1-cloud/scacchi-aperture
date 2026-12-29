// Partite finte (le valutazioni sono inventate per la logica): i dati veri li prepara `data:maestri`.
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import type { ExtraAnswer, GuessGame, PvLine } from '../core/model/types';
import { openStorage } from '../storage';
import { partitaAMeta, partiteGiocate, prossimaPartita } from './catalogo';
import type { VoceMaestri } from './catalogo';
import { creaLettoreMaestri } from './lettore';
import { creaIndovina } from './partita';

const ev = (...pvs: PvLine[]) => ({ src: 'x', depth: 20, multipv: 5, pvs });
const partita = (id: string, extra: Partial<GuessGame> = {}): GuessGame => ({
  id, src: 's', url: `https://lichess.org/broadcast/x/${id}`, whiteElo: 2600, blackElo: 2550, event: 'Torneo', date: '2026.01.01',
  opening: 'o', winner: 'w', moves: ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6', 'h5f7'],
  questions: [
    { ply: 4, eval: ev({ moves: ['d1h5'], cp: 30 }, { moves: ['g1f3'], cp: 25 }, { moves: ['a2a3'], cp: -40 }) },
    { ply: 6, eval: ev({ moves: ['h5f7'], mate: 1 }, { moves: ['h5e5'], cp: 100 }) },
  ],
  ...extra,
});
const voce = (id: string, family = 'Italian Game'): VoceMaestri => ({
  id, file: 'g-0', url: 'u', whiteElo: 2600, blackElo: 2550, event: 'T', date: 'd', opening: 'o', winner: 'w', family, questions: 2, plies: [4, 6],
});
let n = 0;
const apri = () => openStorage({ factory: new IDBFactory(), name: `m${n++}` });

describe('partita', () => {
  it('domande, esiti, salvataggio e riepilogo', async () => {
    const s = await apri();
    const p = (await creaIndovina({ partita: partita('a'), storage: s }))!;
    expect(p.stato()).toMatchObject({ fase: 'domanda', numero: 1, totale: 2, ply: 4, lato: 'w', mosse: ['e2e4', 'e7e5', 'f1c4', 'b8c6'] });
    expect(await p.rispondi('e1e8')).toBeNull();
    const [a, b] = await Promise.all([p.rispondi('a2a3'), p.rispondi('a2a3')]);
    expect(b).toBeNull();
    expect(a).toMatchObject({ fase: 'esito', risultato: 'sbagliata', giocata: 'a2a3', partita: 'd1h5', righe: { tua: { cp: -40 }, partita: { cp: 30 } } });
    expect(p.avanti()).toMatchObject({ fase: 'domanda', numero: 2, ply: 6 });
    expect(await p.mostra()).toMatchObject({ fase: 'esito', risultato: 'mostrata', partita: 'h5f7' });
    const fine = p.avanti();
    expect(fine.fase === 'finita' && fine.riepilogo).toMatchObject({ totale: 2, buone: 0, uguali: 0, senzaAnalisi: 0, vincitore: 'w', daRivedere: [{ ply: 4 }] });
    const r = await s.answers.list({ kind: 'maestri' });
    expect(r).toMatchObject([{ ref: 'a', item: '4', answerUci: 'a2a3', result: 'sbagliata' }, { item: '6', result: 'mostrata' }]);
    expect(r[1]).not.toHaveProperty('answerUci');
  });
  it('ripresa dalla prima senza risposta, con gli esiti salvati', async () => {
    const s = await apri();
    const a = (await creaIndovina({ partita: partita('a'), storage: s }))!;
    await a.rispondi('g1f3');
    const aMeta = partitaAMeta(await s.answers.list(), [voce('a')])!;
    expect(aMeta).toEqual({ id: 'a', run: a.run });
    const b = (await creaIndovina({ partita: partita('a'), storage: s, run: aMeta.run }))!;
    expect(b.stato()).toMatchObject({ fase: 'domanda', numero: 2 });
    await b.rispondi('h5f7');
    const fine = b.avanti();
    expect(fine.fase === 'finita' && fine.riepilogo).toMatchObject({ totale: 2, buone: 2, uguali: 1 });
    expect(partitaAMeta(await s.answers.list(), [voce('a')])).toBeNull();
    expect(partiteGiocate(await s.answers.list(), [voce('a')]).get('a')).toEqual({ totale: 2, buone: 2, uguali: 1 });
  });
  it('ripresa con una risposta salvata non più legale: niente righe, si continua', async () => {
    // Un archivio finto: la risposta arriva com'è da un backup alterato.
    const salvata: ExtraAnswer =
      { id: 'x', deviceId: 'd', ts: new Date(1).toISOString(), kind: 'maestri', run: 'r', ref: 'a', item: '4', answerUci: 'e1e8', result: 'sbagliata', ms: 1 };
    const storage = { answers: { list: async () => [salvata], add: async () => salvata } };
    const p = (await creaIndovina({ partita: partita('a'), storage, run: 'r' }))!;
    expect(p.stato()).toMatchObject({ fase: 'domanda', numero: 2 });
    await p.mostra();
    const fine = p.avanti();
    const sbagliata = fine.fase === 'finita' ? fine.riepilogo.daRivedere[0]! : undefined;
    expect(sbagliata).toMatchObject({ ply: 4, risultato: 'sbagliata', partita: 'd1h5' });
    expect(sbagliata).not.toHaveProperty('righe');
    expect(sbagliata).not.toHaveProperty('giocata');
  });
  it('salvataggio fallito: avviso, si continua', async () => {
    const storage = { answers: { list: async () => [], add: async (): Promise<ExtraAnswer> => { throw new Error('pieno'); } } };
    const p = (await creaIndovina({ partita: partita('a'), storage }))!;
    expect(await p.rispondi('d1h5')).toMatchObject({ fase: 'esito', risultato: 'giusta', avviso: 'Risposta non salvata.' });
  });
  it('partita che non sta in piedi: null', async () => {
    const s = await apri();
    for (const extra of [{ winner: 'b' as const }, { questions: [] }, { moves: ['e2e5'] }]) {
      expect(await creaIndovina({ partita: partita('a', extra), storage: s })).toBeNull();
    }
  });
});

describe('catalogo', () => {
  const r = (run: string, ref: string, item: string, ts: number): ExtraAnswer =>
    ({ id: `${run}${item}`, deviceId: 'd', kind: 'maestri', run, ref, item, result: 'giusta', ms: 1, ts: new Date(ts).toISOString() });
  const voci = [voce('a', 'Sicilian Defense'), voce('b'), voce('c')];
  it('una sola partita a metà, l’ultima; proposta prima tra le mie aperture', () => {
    const risposte = [r('r1', 'b', '4', 1), r('r2', 'c', '4', 2), r('r2', 'c', '6', 3)];
    expect(partitaAMeta(risposte, voci)).toBeNull();
    expect(partitaAMeta([...risposte, r('r3', 'b', '4', 4)], voci)).toEqual({ id: 'b', run: 'r3' });
    expect(partitaAMeta([r('r4', 'tolta', '4', 5)], voci)).toBeNull();
    expect(prossimaPartita(voci, risposte, new Set(['Italian Game']))?.id).toBe('b');
    expect(prossimaPartita(voci, risposte)?.id).toBe('a');
    expect(prossimaPartita([voce('c')], risposte)).toBeNull();
  });
  it('domande cambiate nei dati ripubblicati: finita solo se ci sono le semimosse chieste oggi', () => {
    const vecchie = [r('r1', 'a', '4', 1), r('r1', 'a', '6', 2)];
    const nuova = [{ ...voce('a'), plies: [6, 8] }];
    expect(partiteGiocate(vecchie, nuova).size).toBe(0);
    expect(partitaAMeta(vecchie, nuova)).toEqual({ id: 'a', run: 'r1' });
    expect(prossimaPartita(nuova, vecchie)?.id).toBe('a');
    // Finita: le risposte a domande che non ci sono più non si contano.
    expect(partiteGiocate([...vecchie, r('r1', 'a', '8', 3)], nuova).get('a')).toEqual({ totale: 2, buone: 2, uguali: 2 });
  });
});

describe('lettore', () => {
  const file: Record<string, unknown> = {
    'manifest.json': { formatVersion: 1, dataVersion: '1', files: [{ path: 'maestri/index.json.gz' }, { path: 'maestri/g-0.json.gz' }] },
    'maestri/index.json.gz': { formatVersion: 1, license: 'CC-BY-SA-4.0', games: [voce('a')] },
    'maestri/g-0.json.gz': { formatVersion: 1, games: [partita('a')] },
  };
  const finto = (f: Record<string, unknown>) =>
    ({ base: '/', fetch: (async (u: string) => (f[u.slice(1)] ? new Response(JSON.stringify(f[u.slice(1)])) : new Response('', { status: 404 }))) as unknown as typeof fetch });
  it('indice e partita; non preparati o tolti = null', async () => {
    const l = creaLettoreMaestri(finto(file));
    expect((await l.indice())?.games).toHaveLength(1);
    expect((await l.partita('a'))?.moves).toHaveLength(7);
    expect(await l.partita('z')).toBeNull();
    expect(await l.catalogo()).toMatchObject([{ id: 'a', plies: [4, 6] }]);
    const vuoto = creaLettoreMaestri(finto({ 'manifest.json': { formatVersion: 1, dataVersion: '1', files: [] } }));
    expect(await vuoto.indice()).toBeNull();
    expect(await vuoto.partita('a')).toBeNull();
    expect(await vuoto.catalogo()).toBeNull();
  });
});
