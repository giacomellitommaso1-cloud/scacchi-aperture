import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { validateRepIndex } from '../../src/core/model';
import { leggiContenuto, scriviSeq, valoreSeq } from './bundle';

describe('seq delle gare', () => {
  it('cambia con le mosse degli alberi, non con altro; scriverlo due volte non cambia i byte', () => {
    const dir = mkdtempSync(join(tmpdir(), 'seq-'));
    try {
      expect(scriviSeq(dir)).toBeNull();
      mkdirSync(join(dir, 'rep'));
      const scrivi = (nome: string, v: unknown) => writeFileSync(join(dir, 'rep', nome), gzipSync(JSON.stringify(v)));
      const albero = (uci: string) => ({ tree: { id: 'a', color: 'w', nodes: [{ key: 'k', ply: 0, giro: 1, my: { uci } }] } });
      scrivi('index.json.gz', { formatVersion: 1, trees: [{ id: 'a' }], proposals: [] });
      scrivi('a.json.gz', albero('e2e4'));
      const seq = scriviSeq(dir)!;
      expect(seq).toMatch(/^[0-9a-f]{6}$/);
      const byte = readFileSync(join(dir, 'rep', 'index.json.gz'));
      expect(scriviSeq(dir)).toBe(seq);
      expect(readFileSync(join(dir, 'rep', 'index.json.gz'))).toEqual(byte);
      expect(leggiContenuto(dir, 'rep/index.json.gz')).toMatchObject({ seq });
      expect(validateRepIndex({ formatVersion: 1, seq, trees: [], proposals: [] })).toEqual([]);
      scrivi('a.json.gz', albero('d2d4'));
      expect(valoreSeq(dir)).not.toBe(seq);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
