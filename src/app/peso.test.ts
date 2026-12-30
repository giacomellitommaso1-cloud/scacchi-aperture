// @vitest-environment node
// Il peso all'apertura conta anche i caratteri (H21b punto 6). Lo script gira a parte: `src/` non importa `scripts/`.
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

describe('misura della build', () => {
  it('somma i woff2 nominati dal CSS iniziale e si ferma a 90 KB', () => {
    const dir = mkdtempSync(join(tmpdir(), 'peso-'));
    try {
      mkdirSync(join(dir, 'assets'));
      writeFileSync(join(dir, 'index.html'), '<link rel="stylesheet" href="/scacchi-aperture/assets/a.css">');
      writeFileSync(join(dir, 'assets/a.css'), '@font-face{src:url(/scacchi-aperture/assets/f.woff2)}@font-face{src:url("./g.woff2")format("woff2")}');
      for (const f of ['f', 'g']) writeFileSync(join(dir, `assets/${f}.woff2`), randomBytes(50 * 1024));
      const script = pathToFileURL(join(process.cwd(), 'scripts/build-size.mjs')).href;
      const r = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e',
        `import { measureBuild } from ${JSON.stringify(script)}; console.log(JSON.stringify(measureBuild(${JSON.stringify(dir)})))`], { encoding: 'utf8' })) as
        { firstLoad: { files: string[]; totalGzipBytes: number }; violations: string[] };
      expect(r.firstLoad.files).toEqual(['assets/a.css', 'assets/f.woff2', 'assets/g.woff2']);
      expect(r.firstLoad.totalGzipBytes).toBeGreaterThan(100 * 1024);
      expect(r.violations).toHaveLength(1);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
