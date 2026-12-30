import { describe, expect, it } from 'vitest';
import { PROVVISORIE } from './navigazione';

/** Vero sul ramo che pubblica (GitHub Actions) o chiedendolo: `PUBBLICAZIONE=1 npx vitest run src/app/provvisorie.test.ts`. */
const siPubblica = process.env['GITHUB_REF'] === 'refs/heads/main' || process.env['PUBBLICAZIONE'] === '1';

describe('pagine provvisorie', () => {
  it.runIf(siPubblica)('nella versione pubblicata non ce ne sono', () => {
    expect([...PROVVISORIE], 'Schermate non ancora costruite: non si pubblica.').toEqual([]);
  });
  it('l’elenco non ha doppioni', () => {
    expect(new Set(PROVVISORIE).size).toBe(PROVVISORIE.length);
  });
});
