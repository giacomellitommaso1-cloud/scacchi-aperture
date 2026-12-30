// Rilievi della revisione sulle spiegazioni (V1-075, V1-076, V1-077): ogni prova fallisce senza la sua correzione.
// DATI DI PROVA: valutazioni e metriche sono inventate; posizioni e mosse sono legali (chess.js).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { positionKey } from '../../src/core/chess';
import {
  analyzeText, effettiDellaMossa, fattiConfutazione, generaSpiegazione, loadLexicon, spiegaConfutazione,
} from '../../src/core/explain';
import type { ExplainData } from '../../src/core/explain';
import { registryFrom } from '../../src/core/model';
import type { Evaluation, Fact, PositionRecord, RepertoireTree, SourceRef } from '../../src/core/model';
import { controllaEffetto } from './validate/effetti-indipendente';

const TEAM: SourceRef = { id: 'team-text', kind: 'team-text', url: 'https://example.org/team', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0', params: { author: 'team' } };
const LEX = loadLexicon(JSON.parse(readFileSync(join(__dirname, '../../data/manual/lessico-giudizi.json'), 'utf8')), { sources: registryFrom([TEAM]) });
const INIZIO = positionKey(new Chess().fen());
const chiave = (san: string): string => {
  const g = new Chess();
  for (const s of san.split(' ')) g.move(s);
  return positionKey(g.fen());
};
const effetto = (pos: string, uci: string, kind: string): Extract<Fact, { type: 'effetto' }> => effettiDellaMossa(pos, uci).find((f) => f.kind === kind)!;
const passa = (testo: string, pos: string, uci: string, facts: Fact[]): boolean =>
  analyzeText(testo, { pos, move: uci, facts, factOk: facts.map(() => true), lexicon: LEX }).ok;
const analisi = (...pvs: [number, string[]][]): Evaluation => ({ src: 'prova', depth: 20, multipv: pvs.length, pvs: pvs.map(([cp, moves]) => ({ cp, moves })) });

describe('«il materiale torna uguale» solo se resta vero', () => {
  // Il Bianco è sotto di un cavallo e lo riprende con la torre, ma il pedone ricattura la torre.
  const P = '4k2r/8/3p4/4n3/8/8/P7/4R1K1 w - -';
  it('con una ripresa che rompe il pari non si dice', () => {
    const f = effetto(P, 'e1e5', 'cattura');
    expect(f.params).toMatchObject({ riprende: 'si', conto: '' });
    expect(controllaEffetto({ ...f })).toBeUndefined();
    expect(controllaEffetto({ ...f, params: { ...f.params, conto: 'uguale' } })).toBeDefined();
  });
  it('se gli scambi finiscono pari si dice', () => {
    const f = effetto(chiave('e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4'), 'f3d4', 'cattura');
    expect(f.params).toMatchObject({ riprende: 'si', conto: 'uguale' });
    expect(controllaEffetto({ ...f })).toBeUndefined();
  });
});

describe('prese: colore, soggetto e tipo di fatto', () => {
  const P = chiave('e4 e5 Nf3 Nc6 Bb5 a6');
  const presa = [effetto(P, 'b5c6', 'cattura')];
  it.each(['Il Nero prende il cavallo in c6 [[f:1]].', "L'alfiere viene preso in c6 [[f:1]].", "L'alfiere in c6 viene preso [[f:1]].", 'Il cavallo prende in c6 [[f:1]].'])('rifiutata: %s', (t) => {
    expect(passa(t, P, 'b5c6', presa)).toBe(false);
  });
  it.each(["Il Bianco prende il cavallo in c6 [[f:1]].", 'Il cavallo viene preso in c6 [[f:1]].', "L'alfiere prende il cavallo in c6 [[f:1]]."])('ammessa: %s', (t) => {
    expect(passa(t, P, 'b5c6', presa)).toBe(true);
  });
  it('«l\'avversario riprende» vuole una presa che si può riprendere', () => {
    const Q = '4k3/8/8/4n3/8/8/8/4R1K1 w - -';
    const f = effetto(Q, 'e1e5', 'cattura');
    expect(f.params['riprende']).toBe('no');
    expect(passa("Poi l'avversario riprende [[f:1]].", Q, 'e1e5', [f])).toBe(false);
    expect(passa("Poi l'avversario riprende [[f:1]].", P, 'b5c6', presa)).toBe(true);
  });
  it('«prende in e4» senza oggetto non si prova con un attacco', () => {
    const Q = '4k3/8/8/8/4n3/8/8/R3K3 w - -';
    const f = effetto(Q, 'a1a4', 'attacca');
    expect(f.params['perche']).toBe('senza-difesa');
    expect(passa('La torre prende in e4 [[f:1]].', Q, 'a1a4', [f])).toBe(false);
  });
});

describe('prese attribuite all\'avversario e riprese', () => {
  const P = chiave('e4 e5 Nf3 Nc6 Bb5 a6');
  const presa = [effetto(P, 'b5c6', 'cattura')];
  it('«l\'avversario prende» non si prova con la presa di chi muove', () => {
    expect(passa("L'avversario prende il cavallo in c6 [[f:1]].", P, 'b5c6', presa)).toBe(false);
  });
  it('si prova con la presa dell\'altro', () => {
    // La spiegata è 4...a6; il fatto è la presa del Bianco nella posizione dopo.
    const prima = chiave('e4 e5 Nf3 Nc6 Bb5');
    expect(passa("L'avversario prende il cavallo in c6 [[f:1]].", prima, 'a7a6', presa)).toBe(true);
  });
  const Q = '4k3/8/8/4n3/8/8/8/4R1K1 w - -';
  const senzaRipresa = [effetto(Q, 'e1e5', 'cattura')];
  it.each(['Poi riprende [[f:1]].', 'Poi si riprende in e5 [[f:1]].', 'Segue la ripresa in e5 [[f:1]].'])('senza ripresa provata, rifiutata: %s', (t) => {
    expect(passa(t, Q, 'e1e5', senzaRipresa)).toBe(false);
  });
  it('con il conto che torna pari si dice', () => {
    const R = chiave('e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4');
    expect(passa('Il cavallo riprende in d4 [[f:1]].', R, 'f3d4', [effetto(R, 'f3d4', 'cattura')])).toBe(true);
  });
});

describe('confutazione: stessa soglia della pipeline per il materiale', () => {
  const P = '4k3/8/3p4/8/8/5N2/8/4K3 w - -';
  const materiale = (cp: number): unknown => fattiConfutazione({ p: P, uci: 'f3e5', level: 2, valutazioneQ: analisi([cp, ['d6e5']]) }).fatti.materiale;
  it('compensato per il motore: niente «vince»', () => {
    expect(materiale(-30)).toBeUndefined();
    expect(materiale(-600)).toBeDefined();
  });
});

describe('lingua', () => {
  it('«ed e4», non «e e4»', () => {
    const recordP: PositionRecord = { key: INIZIO, eval: analisi([80, ['e2e4']], [20, ['a2a3']]) };
    const testi = ['a2a3', 'h2h3', 'a2a4', 'h2h4', 'b2b3', 'g2g3'].map((uci) => {
      const r = spiegaConfutazione({ p: INIZIO, uci, level: 2, recordP: { key: INIZIO, eval: analisi([80, ['e2e4']], [20, [uci, 'e7e5']]) }, valutazioneQ: analisi([20, ['e7e5']]) }, LEX);
      expect(r.ok).toBe(true);
      return r.ok ? `${r.spiegazione.base} ${r.spiegazione.deep}` : '';
    }).join(' ');
    expect(recordP.eval).toBeDefined();
    expect(testi).toContain('ed [[l:P:e2e4]]');
    expect(testi).not.toMatch(/ e \[\[l:P:e/);
  });
});

const metrica = (treeId: string, metric: 'popularity' | 'theoryLoad' | 'S', value: number): Extract<Fact, { type: 'metrica' }> => ({ type: 'metrica', treeId, metric, value });
const albero = (treeId: string): RepertoireTree => ({ id: treeId, color: 'w', firstMove: 'e2e4', level: 2 }) as RepertoireTree;
const conMetriche = (testo: string, facts: Fact[]): boolean =>
  analyzeText(testo, { pos: INIZIO, facts, factOk: facts.map(() => true), lexicon: LEX, data: { position: () => undefined, tree: albero } as ExplainData }).ok;

describe('pro e contro', () => {
  const fatti = [metrica('a', 'theoryLoad', 42), metrica('b', 'theoryLoad', 80)];
  it('numeri al loro posto e verso giusto', () => {
    expect(conMetriche('Meno da studiare: le posizioni da imparare sono 42, contro 80 di un\'altra [[f:1]][[f:2]].', fatti)).toBe(true);
    for (const t of [
      "Meno da studiare: le posizioni da imparare sono 80, contro 42 di un'altra [[f:1]][[f:2]].",
      "Più da studiare: le posizioni da imparare sono 42, contro 80 di un'altra [[f:1]][[f:2]].",
      "Le posizioni da imparare sono 42, più delle 80 di un'altra [[f:1]][[f:2]].",
    ]) expect(conMetriche(t, fatti), t).toBe(false);
  });
  it('sotto l\'1%: «una frequenza inferiore all\'1%»', () => {
    const tree = (id: string): RepertoireTree => ({ ...albero(id), metrics: { popularity: id === 'a' ? 0.3 : 0.004 } }) as RepertoireTree;
    const data = { position: () => undefined, tree } as ExplainData;
    const r = generaSpiegazione('pro', { metriche: { mia: metrica('a', 'popularity', 0.3), altra: metrica('b', 'popularity', 0.004), etichettaAltra: 'Altra proposta' } }, { pos: INIZIO, data, lexicon: LEX, src: ['team-text'] } as Parameters<typeof generaSpiegazione>[2]);
    expect(r).toMatchObject({ ok: true, spiegazione: { base: expect.stringContaining("contro una inferiore all'1% per") } });
  });
});
