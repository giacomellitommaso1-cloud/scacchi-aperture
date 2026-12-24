// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import { caricaPosizione } from '../core/chess';
import type { CourseFile, CourseProgress, Lesson } from '../core/model';
import { validateCourseProgress } from '../core/model';
import { openStorage } from '../storage';
import { avanza, cosaSiCerca, daContinuare, giudicaMossa, passoIniziale, posizioneDelConcetto, salvaProgresso, successiva } from '.';
import type { Esempio } from '.';

const CARTELLA = resolve(__dirname, '../../data/manual/corso');
const lezioni: Lesson[] = readdirSync(CARTELLA)
  .filter((f) => f.endsWith('.json'))
  .flatMap((f) => (JSON.parse(readFileSync(join(CARTELLA, f), 'utf8')) as CourseFile).lessons);
const esempi = lezioni.flatMap((l) => l.steps.flatMap((s, i) => (s.type === 'esempio' ? [{ id: `${l.id} passo ${i + 1}`, s }] : [])));
const uci = (m: { from: string; to: string; promotion?: string }): string => m.from + m.to + (m.promotion ?? '');
const lezione = (id: string): Lesson => lezioni.find((l) => l.id === id)!;
const esempio = (id: string, i: number): Esempio => lezione(id).steps[i] as Esempio;

describe('corso: esempio interattivo', () => {
  it('con le lezioni vere: ogni mossa di expect è giusta, avoid è segnalata, tutte le altre legali sono «Riprova»', () => {
    expect(esempi.length).toBeGreaterThan(30);
    for (const { id, s } of esempi) {
      for (const m of caricaPosizione(s.fen).moves({ verbose: true })) {
        const atteso = s.expect.includes(uci(m)) ? 'giusta' : s.avoid?.includes(uci(m)) ? 'evita' : 'riprova';
        expect(giudicaMossa(s, uci(m)).tipo, `${id} ${uci(m)}`).toBe(atteso);
      }
      for (const m of s.expect) expect(giudicaMossa(s, m).tipo, `${id} ${m}`).toBe('giusta');
      expect(cosaSiCerca(s)).not.toContain('nella domanda');
      expect(cosaSiCerca(s).toLowerCase()).not.toContain('sbagliata');
    }
  });
  it('promozione: conta il pezzo scelto', () => {
    const e = esempio('finali-04-opposizione', 6);
    const q = giudicaMossa(e, 'e7e8q');
    expect(q.tipo).toBe('giusta');
    expect(q.tipo === 'giusta' && caricaPosizione(q.fen).isCheckmate()).toBe(true);
    expect(giudicaMossa(e, 'e7e8r').tipo).toBe('giusta');
    expect(giudicaMossa(e, 'e7e8n').tipo).toBe('riprova');
    expect(giudicaMossa(e, 'e7e8').tipo).not.toBe('giusta');
  });
  it('arrocco: vale anche scritto come re sulla torre', () => {
    const e = esempio('basi-arrocco', 1);
    expect(giudicaMossa(e, 'e1h1')).toMatchObject({ tipo: 'giusta', uci: 'e1g1' });
  });
  it('mossa vincente ma non chiesta: «Riprova» dice che cosa si cerca', () => {
    const e = esempio('finali-04-opposizione', 1);
    expect(giudicaMossa(e, 'e4d4').tipo).toBe('riprova');
    expect(cosaSiCerca(e)).toBe('Cerca una mossa del pedone in e2.');
  });
});

describe('corso: percorso e progressi', () => {
  const base = { createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z', deleted: false };
  it('il passo concetto mostra la posizione dopo la mossa giocata, o la prima di expect', () => {
    const passi = lezione('piani-01-spinta-centro').steps;
    expect(posizioneDelConcetto(passi, 0, () => undefined)).toBeNull();
    // Il testo parla di d4: si mostra d4 qualunque mossa giusta sia stata giocata, e il cambio si dice solo se serve.
    expect(posizioneDelConcetto(passi, 2, () => 'd2d4')).toMatchObject({ mossa: 'd2d4' });
    expect(posizioneDelConcetto(passi, 2, () => 'd2d4')!.cambio).toBeUndefined();
    expect(posizioneDelConcetto(passi, 2, () => 'd2d3')).toMatchObject({ mossa: 'd2d4', cambio: 'altra-mossa' });
    expect(posizioneDelConcetto(passi, 2, () => undefined)).toMatchObject({ mossa: 'd2d4' });
    expect(posizioneDelConcetto(passi, 2, () => undefined)!.cambio).toBeUndefined();
    const senza = passi.map((s) => (s.type === 'concetto' ? { type: s.type, text: s.text } : s));
    expect(posizioneDelConcetto(senza, 2, () => 'd2d4')!.mossa).toBe('d2d4');
    expect(posizioneDelConcetto(senza, 2, () => undefined)!.mossa).toBe('d2d3');
  });
  it('con «prima» il concetto mostra la posizione di partenza dell’esempio', () => {
    for (const [id, i] of [['principi-04-stesso-pezzo', 2], ['basi-stallo', 2]] as const) {
      const l = lezione(id);
      const e = l.steps[i - 1] as Esempio;
      const p = posizioneDelConcetto(l.steps, i, () => e.expect[0])!;
      expect(p, id).toMatchObject({ fen: e.fen, cambio: 'partenza' });
      expect(p.mossa).toBeUndefined();
    }
  });
  it('ogni «mostra» delle lezioni vere porta a una posizione', () => {
    for (const l of lezioni) l.steps.forEach((s, i) => {
      if (s.type === 'concetto' && s.mostra !== undefined) expect(posizioneDelConcetto(l.steps, i, () => undefined), `${l.id} passo ${i + 1}`).not.toBeNull();
    });
  });
  it('si riprende dal passo salvato; una lezione completata si rilegge dall’inizio e resta completata', () => {
    const l = lezione('basi-promozione');
    const a = avanza(undefined, { lessonId: l.id, step: 1 });
    expect(passoIniziale(l, { ...base, ...a })).toBe(1);
    const fine = avanza({ ...base, ...a }, { lessonId: l.id, step: 1, completa: true });
    expect(fine.state).toBe('completata');
    const dopo = avanza({ ...base, ...fine }, { lessonId: l.id, step: 0 });
    expect(dopo).toMatchObject({ state: 'completata', completedAt: fine.completedAt, step: 0 });
    expect(passoIniziale(l, { ...base, ...dopo })).toBe(0);
    expect(validateCourseProgress({ ...base, ...dopo, done: 3 })).toEqual([]);
    expect(validateCourseProgress({ ...base, ...dopo, step: -1 })).not.toEqual([]);
  });
  it('salva nell’archivio', async () => {
    const st = await openStorage({ factory: new IDBFactory() });
    await salvaProgresso(st, avanza(undefined, { lessonId: 'x', step: 2, done: 1 }));
    expect(await st.courseProgress.get('x')).toMatchObject({ state: 'in-corso', step: 2, done: 1 });
  });
  it('«Continua» e lezione successiva seguono moduli e ordine', () => {
    expect(daContinuare(lezioni, new Map())!.id).toBe('basi-torre-alfiere');
    const a = new Map<string, CourseProgress>([['tattica-forchetta', { ...base, lessonId: 'tattica-forchetta', state: 'in-corso' }]]);
    const inCorso = lezioni.find((l) => l.module === 'tattica' && l.order === 2)!;
    a.set(inCorso.id, { ...base, lessonId: inCorso.id, state: 'in-corso' });
    expect(daContinuare(lezioni, a)!.id).toBe(inCorso.id);
    expect(successiva(lezioni, 'basi-promozione')!.module).toBe('tattica');
  });
});
