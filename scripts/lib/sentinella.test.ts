import { describe, expect, it } from 'vitest';
import { Sentinella } from './sentinella';

describe('sentinella degli scaricamenti', () => {
  it('scatta solo dopo il silenzio massimo; un\'attesa voluta sposta la scadenza', () => {
    let t = 0;
    const s = new Sentinella(100, () => t);
    t = 100;
    expect(s.bloccata).toBe(false);
    t = 101;
    expect(s.bloccata).toBe(true);
    s.segno(60);
    t = 261;
    expect(s.bloccata).toBe(false);
    t = 262;
    expect(s.bloccata).toBe(true);
  });
});
