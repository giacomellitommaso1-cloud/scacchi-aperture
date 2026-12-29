import { describe, expect, it } from 'vitest';
import * as P from './params';

describe('parametri di default (SPEC 3.3, revisione 2)', () => {
  it('livelli e fasce', () => {
    expect(P.RATING_BANDS).toEqual([0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500]);
    expect(P.LEVELS[1].ratings).toEqual([0]);
    expect(P.LEVELS[2].ratings).toEqual([1000, 1200]);
    expect(P.LEVELS[3].ratings).toEqual([1400, 1600]);
    expect(P.LEVELS[4].ratings).toEqual([1800, 2000]);
    expect(P.LEVELS[5].ratings).toEqual([2200, 2500]);
    expect(P.LEVELS_LIST.map((l) => P.LEVELS[l].coverageMin)).toEqual([0.04, 0.02, 0.01, 0.005, 0.0025]);
    expect(P.LEVELS_LIST.map((l) => P.LEVELS[l].freqMin)).toEqual([0.1, 0.07, 0.05, 0.04, 0.03]);
    expect(P.LEVELS_LIST.map((l) => P.LEVELS[l].defaultExplanation)).toEqual(['base', 'base', 'base', 'approfondita', 'approfondita']);
    expect(P.LEVELS_LIST.map((l) => P.LEVELS[l].puzzleCenter)).toEqual([800, 1200, 1600, 2000, 2400]);
    expect(P.LEVEL_REQUEST_ORDER).toEqual([2, 3, 1, 4, 5]);
  });
  it('tutte le fasce dei livelli stanno nell\'elenco delle fasce e non si ripetono', () => {
    const tutte = P.LEVELS_LIST.flatMap((l) => [...P.LEVELS[l].ratings]);
    expect(new Set(tutte).size).toBe(tutte.length);
    for (const r of tutte) expect(P.RATING_BANDS).toContain(r);
  });
  it('cadenze, finestra e soglie di campione', () => {
    expect(P.SPEEDS).toEqual(['rapid', 'classical']);
    expect(P.FINESTRA).toEqual({ since: '2025-12', until: '2026-11', months: 12 });
    expect(P.MIN_GAMES_POSITION).toBe(50);
    expect(P.MIN_GAMES_MOVE).toBe(20);
    expect(P.STORED_MOVES).toEqual({ minPercent: 1, minGames: 5, max: 20 });
  });
  it('regole del repertorio', () => {
    expect(P.TOLERANCE_CP).toEqual({ default: 30, min: 10, max: 50, step: 5 });
    expect(P.MAX_MOVES).toEqual({ default: 20, min: 6, max: 20, step: 1 });
    expect(P.MAIN_LINE_MIN_MOVES).toBe(10);
    expect(P.SOUND_LOSS_CP).toBe(50);
    expect(P.ERROR_MIN_ADVANTAGE_CP).toBe(50);
    expect(P.WORD_SCALE_CP).toEqual({ balanced: 30, slight: 100, clear: 300 });
    expect(P.TACTIC_GAIN).toEqual({ points: 2, plies: 6, mateMoves: 5 });
    expect(P.TRAP_LOSS_CP).toBe(150);
    expect(P.WRONG_MOVE_MIN_FREQ).toEqual({ percent: 1, games: 10 });
    expect(P.MIN_TOLERANCE_CP).toBe(10);
    expect(P.MATERIAL_VALUES).toEqual({ p: 1, n: 3, b: 3, r: 5, q: 9 });
  });
  it('piano di oggi', () => {
    expect(P.DAILY_NEW).toEqual({ default: 5, min: 0, max: 30, step: 1 });
    expect(P.DAILY_REVIEWS).toEqual({ default: 100, min: 0, max: 300, step: 10 });
    expect(P.EXTRA_MINUTES).toBe(5);
    expect(P.TIME_PER_CARD).toEqual({ reviewSeconds: 20, newSeconds: 60, passSeconds: 3, errorSeconds: 25, maxSeconds: 60, minSamples: 20, windowDays: 30 });
  });
  it('valutazioni, motore e dati', () => {
    expect(P.MIN_EVAL_DEPTH).toBe(18);
    expect(P.MAX_PV_PLIES).toBe(12);
    expect(P.PIPELINE_ENGINE.nodes).toBe(2_000_000);
    expect(P.PIPELINE_ENGINE.refutationNodes).toBe(1_000_000);
    expect(P.GRAPH_CAP_POSITIONS).toBe(150_000);
    expect(P.BUCKET_COUNT).toBe(256);
    expect(P.LIVE_ENGINE.movetimeMs).toBe(2000);
    expect(P.BUDGET.dataTotalBytes).toBe(32 * 1024 * 1024);
  });
  it('invarianti di coerenza', () => {
    expect(P.TOLERANCE_CP.default).toBeGreaterThanOrEqual(P.TOLERANCE_CP.min);
    expect(P.TOLERANCE_CP.default).toBeLessThanOrEqual(P.TOLERANCE_CP.max);
    expect(P.TOLERANCE_CP.min).toBe(P.MIN_TOLERANCE_CP);
    expect(P.MAX_MOVES.default).toBe(P.MAX_MOVES.max);
    expect(P.MAIN_LINE_MIN_MOVES).toBeLessThanOrEqual(P.MAX_MOVES.default);
    expect(P.MAX_MOVES.default * 2).toBe(P.MAX_PLIES_FROM_START);
    expect(P.WORD_SCALE_CP.balanced).toBeLessThan(P.WORD_SCALE_CP.slight);
    expect(P.WORD_SCALE_CP.slight).toBeLessThan(P.WORD_SCALE_CP.clear);
    // la soglia di inclusione degli errori è separata dalla scala a parole (SPEC 3.3)
    expect(P.ERROR_MIN_ADVANTAGE_CP).not.toBe(P.WORD_SCALE_CP.slight);
  });
  it('puzzle', () => {
    expect(P.PUZZLE_FILTER).toEqual({ maxRd: 90, minPopularity: 80, minPlays: 300 });
    expect(P.PUZZLE_SELECTION.perBand).toBe(10);
    expect(P.COURSE_THEMES).toHaveLength(8);
  });
});

describe('preferenze (SPEC_HUB 1.2)', () => {
  it('ogni predefinito è tra i valori ammessi e tutto rientra nei limiti della validazione', () => {
    for (const [chiave, p] of Object.entries(P.PREFERENZE)) {
      expect(chiave).toMatch(/^[a-z][a-z0-9-]{0,29}$/);
      if (p.predefinito !== null) expect(p.valori).toContain(p.predefinito);
      for (const v of p.valori) expect(v.length).toBeLessThanOrEqual(P.DATI_UTENTE.valoreMax);
    }
  });
  it('lingua italiana, voce spenta, scacchiera in basso con il maestro sopra', () => {
    expect([P.PREFERENZE.lingua.predefinito, P.PREFERENZE.voce.predefinito, P.PREFERENZE.allenamento.predefinito]).toEqual(['it', 'spenta', 'maestro-sopra']);
  });
});
