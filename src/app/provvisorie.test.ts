import { describe, expect, it } from 'vitest';
import { PROVVISORIE } from './navigazione';

/**
 * Vero sul ramo che pubblica, nella pull request che ci va (`GITHUB_BASE_REF`: il blocco si vede prima di unirla) o
 * chiedendolo: `PUBBLICAZIONE=1 npx vitest run src/app/provvisorie.test.ts`.
 */
const pubblicazione = (env: Record<string, string | undefined>): boolean =>
  env['GITHUB_REF'] === 'refs/heads/main' || env['GITHUB_BASE_REF'] === 'main' || env['PUBBLICAZIONE'] === '1';
const siPubblica = pubblicazione(process.env);

describe('pagine provvisorie', () => {
  it.runIf(siPubblica)('nella versione pubblicata non ce ne sono', () => {
    expect([...PROVVISORIE], 'Schermate non ancora costruite: non si pubblica.').toEqual([]);
  });
  it('il blocco vale su main e nella pull request verso main, non sugli altri rami', () => {
    expect(pubblicazione({ GITHUB_REF: 'refs/heads/main' })).toBe(true);
    expect(pubblicazione({ GITHUB_REF: 'refs/pull/1/merge', GITHUB_BASE_REF: 'main' })).toBe(true);
    expect(pubblicazione({ GITHUB_REF: 'refs/heads/lavoro', GITHUB_BASE_REF: '' })).toBe(false);
  });
  it('l’elenco non ha doppioni', () => {
    expect(new Set(PROVVISORIE).size).toBe(PROVVISORIE.length);
  });
});
