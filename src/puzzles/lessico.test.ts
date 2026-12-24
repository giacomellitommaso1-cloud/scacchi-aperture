import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadLexicon } from '../core/explain';
import { registryFrom } from '../core/model';
import { lessicoGiudizi } from './lessico';

describe('lessico nell\'app', () => {
  it('è uguale a quello che compila loadLexicon dallo stesso file', () => {
    const team = { id: 'team-text', kind: 'team-text', url: 'https://example.org/team', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0', params: { author: 'team' } } as const;
    const atteso = loadLexicon(JSON.parse(readFileSync(join(__dirname, '../../data/manual/lessico-giudizi.json'), 'utf8')), { sources: registryFrom([team]) });
    expect(lessicoGiudizi).toEqual(atteso);
    expect(lessicoGiudizi.entries.length).toBeGreaterThan(10);
  });
});
