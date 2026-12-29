// Controlli che valgono per pubblicare. Il job `pubblica` di .github/workflows/pubblica.yml li lancia prima della
// pubblicazione. Lo schema dei dati pubblicato è quello finale (SPEC_UNICA 4.2): senza livelli.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { validateProfile, validateRepertoireRecord } from './user';

const base = { createdAt: '2026-12-29T10:00:00.000Z', updatedAt: '2026-12-29T10:00:00.000Z', deleted: false };

describe('pubblicazione', () => {
  it('i dati dell’utente non ammettono più `level` né `proposalId`', () => {
    expect(validateProfile({ id: 'profile', ...base, level: 2 }).map((e) => e.path)).toContain('profile.level');
    const r = { id: '11111111-1111-4111-8111-111111111111', ...base, color: 'w', choices: [], dataVersion: 'x' };
    expect(validateRepertoireRecord(r)).toEqual([]);
    for (const extra of [{ level: 2 }, { proposalId: 'prop:w2-italian-game' }]) expect(validateRepertoireRecord({ ...r, ...extra })).not.toEqual([]);
  });
  it('il controllo sta nel solo job `pubblica`, prima della pubblicazione', () => {
    const yml = readFileSync(resolve(__dirname, '../../../.github/workflows/pubblica.yml'), 'utf8');
    const [prima, pubblica] = yml.split('\n  pubblica:\n');
    const comando = 'src/core/model/pubblicazione.test.ts';
    expect(prima).not.toContain(comando);
    // La variabile della transizione non la legge più nessuno.
    expect(yml).not.toContain('CONTROLLO_PUBBLICAZIONE');
    expect(pubblica!.indexOf(comando)).toBeGreaterThan(0);
    expect(pubblica!.indexOf(comando)).toBeLessThan(pubblica!.indexOf('actions/deploy-pages'));
  });
});
