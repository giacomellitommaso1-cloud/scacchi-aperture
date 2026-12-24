import { describe, expect, it, vi } from 'vitest';
import { DURATA_MASSIMA_SUONO, creaSuoni, schemaSuono, volumeValido } from './suoni';
import type { TipoSuono } from './logica';

const TIPI: TipoSuono[] = ['mossa', 'cattura', 'scacco', 'arrocco', 'computer', 'giusto', 'errore'];

describe('schemi dei suoni', () => {
  it('ogni suono dura meno di 150 ms (DESIGN 5)', () => {
    for (const t of TIPI) {
      const fine = Math.max(...schemaSuono(t).map((p) => p.inizio + p.durata));
      expect(fine, t).toBeLessThanOrEqual(DURATA_MASSIMA_SUONO + 1e-9);
      expect(fine, t).toBeGreaterThan(0);
    }
  });

  it('il suono del computer è diverso da quello dell\'utente', () => {
    expect(schemaSuono('computer')).not.toEqual(schemaSuono('mossa'));
  });

  it('volumi: tra 0 e 1, predefinito 0,5', () => {
    expect(volumeValido(undefined)).toBe(0.5);
    expect(volumeValido(NaN)).toBe(0.5);
    expect(volumeValido(2)).toBe(1);
    expect(volumeValido(-1)).toBe(0);
    expect(volumeValido(0.3)).toBe(0.3);
  });
});

function contestoFinto() {
  const param = () => ({ setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() });
  const nodo = () => ({ connect: vi.fn(), start: vi.fn(), stop: vi.fn(), frequency: param(), gain: param(), type: '' });
  const c = {
    createOscillator: vi.fn(nodo),
    createGain: vi.fn(nodo),
    createBiquadFilter: vi.fn(nodo),
    createBuffer: vi.fn(() => ({ getChannelData: () => new Float32Array(8000) })),
    createBufferSource: vi.fn(nodo),
    destination: {},
    currentTime: 1,
    sampleRate: 8000,
    state: 'running',
    resume: vi.fn(async () => undefined),
    close: vi.fn(async () => undefined),
  };
  return c;
}

describe('creaSuoni', () => {
  it('il contesto audio nasce solo al primo suono e suona i pezzetti', () => {
    const c = contestoFinto();
    const fabbrica = vi.fn(() => c as never);
    const s = creaSuoni(fabbrica);
    expect(fabbrica).not.toHaveBeenCalled();
    s.suona('mossa', 0.5);
    expect(fabbrica).toHaveBeenCalledTimes(1);
    expect(c.createGain).toHaveBeenCalledTimes(schemaSuono('mossa').length);
    s.suona('giusto', 0.5);
    expect(fabbrica).toHaveBeenCalledTimes(1);
    s.chiudi();
    expect(c.close).toHaveBeenCalled();
  });

  it('volume 0: silenzio (nessun nodo creato)', () => {
    const c = contestoFinto();
    const s = creaSuoni(() => c as never);
    s.suona('cattura', 0);
    expect(c.createGain).not.toHaveBeenCalled();
  });

  it('senza Web Audio non succede nulla e non lancia', () => {
    const s = creaSuoni(() => null);
    expect(() => s.suona('errore', 1)).not.toThrow();
    const s2 = creaSuoni(() => {
      throw new Error('no');
    });
    expect(() => s2.suona('errore', 1)).not.toThrow();
  });
});

describe('contesto audio e gesto dell\'utente', () => {
  it('senza gesto dell\'utente nessun contesto viene creato; dopo il gesto sì', () => {
    const fabbrica = vi.fn(() => contestoFinto() as never);
    let attivo = false;
    const s = creaSuoni(fabbrica, () => attivo);
    s.suona('mossa');
    s.suona('cattura');
    expect(fabbrica).not.toHaveBeenCalled();
    attivo = true;
    s.suona('mossa');
    expect(fabbrica).toHaveBeenCalledTimes(1);
  });
});
