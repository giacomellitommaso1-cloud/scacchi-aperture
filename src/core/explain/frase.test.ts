// La frase del maestro (V2-032). Analisi e fatti di prova sono inventati: serve solo a provare la composizione.
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../chess';
import type { Evaluation, Explanation, Fact } from '../model';
import { spiegaConfutazione } from './confutazione';
import { effettiDellaMossa } from './effetti';
import { fraseDi, fraseErrore, MAX_PAROLE_FRASE, paroleFrase } from './frase';
import { loadLexicon } from './lexicon';
import { spiegaErrorePartita } from './partita';
import lessicoJson from '../../../data/manual/lessico-giudizi.json';
import { registryFrom } from '../model';
import fontiJson from '../../../public/data/sources.json';

const lessico = loadLexicon(lessicoJson, { sources: registryFrom((fontiJson as unknown as { sources: never[] }).sources) });
const INIZIO = positionKey('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
const chiave = (mosse: string): string => positionKey(mosse.split(' ').reduce((f, m) => applicaUci(f, m), `${INIZIO} 0 1`));
const mossa = (pos: string, move: string, facts: Fact[] = effettiDellaMossa(pos, move)): Explanation => ({ pos, move, type: 'mossa', author: 'auto', base: '', deep: '', facts, src: ['S1'] });
const unaFrase = (s: string): void => {
  expect(paroleFrase(s)).toBeLessThanOrEqual(MAX_PAROLE_FRASE);
  expect(s.replace(/\[\[[^\]]*\]\]/g, 'M')).toMatch(/^[^.!?]+[.!?]$/);
};

describe('fraseDi: mossa del repertorio', () => {
  const casi = ['g1f3', 'e2e4', 'b1c3', 'd2d4', 'c2c4'].map((m) => mossa(INIZIO, m));
  it('una frase di al massimo 12 parole, sempre la stessa per la stessa mossa', () => {
    for (const x of casi) {
      const f = fraseDi(x)!;
      unaFrase(f);
      expect(fraseDi(x)).toBe(f);
    }
    expect(new Set(casi.map((x) => fraseDi(x))).size).toBe(casi.length);
  });
  it('lo sviluppo viene prima del controllo del centro e li dice insieme', () => {
    expect(fraseDi(mossa(INIZIO, 'g1f3'))).toMatch(/cavallo.*(d4|e5)/);
  });
  it('senza fatti non c’è frase; la frase scritta a mano resta; in inglese per ora niente', () => {
    expect(fraseDi(mossa(INIZIO, 'g1f3', []))).toBeUndefined();
    expect(fraseDi({ ...mossa(INIZIO, 'g1f3'), author: 'coach', frase: 'Il cavallo entra in gioco.' })).toBe('Il cavallo entra in gioco.');
    expect(fraseDi(mossa(INIZIO, 'g1f3'), 'en')).toBeUndefined();
    expect(fraseDi({ ...mossa(INIZIO, 'g1f3'), move: undefined, type: 'piano' })).toBeUndefined();
  });
});

describe('frase degli errori: stessa funzione in confutazione e in Analisi', () => {
  // 1. e4 d5 2. Dg4: l'alfiere in c8 prende la donna.
  const p = chiave('e2e4 d7d5');
  const q = positionKey(applicaUci(`${p} 0 1`, 'd1g4'));
  const ev = (cp: number, pv: string): Evaluation => ({ src: 'prova', depth: 20, multipv: 1, pvs: [{ cp, moves: pv.split(' ') }] });
  const prima = ev(50, 'e4d5 d8d5');
  const dopo = ev(-800, 'c8g4 b1c3 g8f6');

  it('donna persa: le due strade dicono la stessa frase', () => {
    const conf = spiegaConfutazione({ p, uci: 'd1g4', level: 3, giusta: 'e4d5', recordP: { key: p, eval: prima }, valutazioneQ: dopo }, lessico);
    const dalVivo = spiegaConfutazione({ p, uci: 'd1g4', level: 3, valutazioneQ: dopo, dalVivo: true }, lessico);
    const partita = spiegaErrorePartita({ p, uci: 'd1g4', prima, dopo, chi: 'tu' });
    const attesa = 'Con [[l:P:d1g4]] perdi la donna.';
    expect(conf.ok && conf.spiegazione.frase).toBe(attesa);
    expect(dalVivo.ok && dalVivo.spiegazione.frase).toBe(attesa);
    expect(partita.frase).toBe(attesa);
    expect(q).toBeTruthy();
  });
  it('senza un motivo certo: «Per il motore era più forte»', () => {
    const s = spiegaErrorePartita({ p: INIZIO, uci: 'a2a3', prima: ev(100, 'e2e4 e7e5'), dopo: ev(-100, 'e7e5 g1f3'), chi: 'tu' });
    expect(s.disponibile).toBe(false);
    expect(s.frase).toBe('Per il motore era più forte [[l:P:e2e4]].');
  });
  it('mossa buona ma diversa: «nel repertorio c’è»', () => {
    const due: Evaluation = { src: 'prova', depth: 20, multipv: 2, pvs: [{ cp: 30, moves: ['e2e4', 'e7e5'] }, { cp: 15, moves: ['d2d4', 'd7d5'] }] };
    const r = spiegaConfutazione({ p: INIZIO, uci: 'd2d4', level: 3, giusta: 'e2e4', recordP: { key: INIZIO, eval: due }, valutazioneQ: ev(15, 'd7d5 c2c4') }, lessico);
    expect(r.ok && r.spiegazione.frase).toMatch(/^(Va bene, ma|Si può fare, però) nel repertorio c'è \[\[l:P:e2e4\]\]\.$/);
  });
  it('tutte le forme stanno in 12 parole', () => {
    for (const m of [
      { tipo: 'matto-subito', mossa: 'e2e4', inN: 3 }, { tipo: 'matto-mancato', migliore: 'e2e4', inN: 3 }, { tipo: 'perdi', mossa: 'e2e4', pezzo: 'r' },
      { tipo: 'indifeso', mossa: 'e2e4', casa: 'f6', pezzo: 'b' }, { tipo: 'ripresa', migliore: 'e2e4', casa: 'f6', pezzo: 'n' },
      { tipo: 'potevi', migliore: 'e2e4', base: 'Q', pezzo: 'q' }, { tipo: 'potevi-matto', risposta: 'e2e4' }, { tipo: 'repertorio', mossa: 'e2e4' }, { tipo: 'motore', migliore: 'e2e4' },
    ] as const) unaFrase(fraseErrore(m, 'x')!);
  });
});
