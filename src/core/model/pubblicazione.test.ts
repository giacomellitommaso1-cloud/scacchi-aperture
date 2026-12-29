// Controlli che valgono solo per pubblicare. Il job `pubblica` di .github/workflows/pubblica.yml li lancia con
// CONTROLLO_PUBBLICAZIONE=1; sui rami di lavoro il primo si salta e non blocca nulla.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TRANSIZIONE_LIVELLI } from './migra';

describe('pubblicazione', () => {
  it.runIf(process.env['CONTROLLO_PUBBLICAZIONE'] === '1')('la transizione dei livelli è spenta', () => {
    expect(TRANSIZIONE_LIVELLI, 'non si pubblica con TRANSIZIONE_LIVELLI = true (src/core/model/migra.ts)').toBe(false);
  });
  it('il controllo sta nel solo job `pubblica`, prima della pubblicazione', () => {
    const yml = readFileSync(resolve(__dirname, '../../../.github/workflows/pubblica.yml'), 'utf8');
    const [prima, pubblica] = yml.split('\n  pubblica:\n');
    const comando = 'src/core/model/pubblicazione.test.ts';
    expect(prima).not.toContain(comando);
    expect(pubblica).toContain("CONTROLLO_PUBBLICAZIONE: '1'");
    expect(pubblica!.indexOf(comando)).toBeGreaterThan(0);
    expect(pubblica!.indexOf(comando)).toBeLessThan(pubblica!.indexOf('actions/deploy-pages'));
  });
});
