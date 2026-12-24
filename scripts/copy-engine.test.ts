// @vitest-environment node
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { afterEach, describe, expect, it } from 'vitest';
import { gzipRipetibile, preparaMotoreCompleto } from './copy-engine.mjs';

const dirs: string[] = [];
afterEach(() => { for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true }); });

/** Finto pacchetto `stockfish` con un "wasm" di 1050 byte (dati inventati per la prova). */
function pacchetto() {
  const radice = mkdtempSync(join(tmpdir(), 'motore-'));
  dirs.push(radice);
  const bin = join(radice, 'pkg', 'bin');
  mkdirSync(bin, { recursive: true });
  writeFileSync(join(radice, 'pkg', 'package.json'), JSON.stringify({ version: '19.0.2' }));
  writeFileSync(join(bin, 'stockfish-19-single.js'), '// js');
  const wasm = Buffer.from(new Uint8Array(1050).map((_, i) => (i * 13) % 251));
  writeFileSync(join(bin, 'stockfish-19-single.wasm'), wasm);
  return { bin, wasm, dest: join(radice, 'out') };
}
const sha = (b: Buffer) => createHash('sha256').update(b).digest('hex');

describe('preparaMotoreCompleto', () => {
  it('divide il wasm in pezzi gzip: l\'ultimo è più corto, i byte originali tornano uguali, gli SHA-256 sono giusti', () => {
    const { bin, wasm, dest } = pacchetto();
    const { rifatto, manifest } = preparaMotoreCompleto(bin, dest, 400);
    expect(rifatto).toBe(true);
    expect(manifest.pieces.map((p) => p.rawBytes)).toEqual([400, 400, 250]);
    const ricomposto = Buffer.concat(manifest.pieces.map((p) => {
      const gz = readFileSync(join(dest, 'full', p.file));
      expect(gz.length).toBe(p.bytes);
      const grezzo = gunzipSync(gz);
      expect(sha(grezzo)).toBe(p.sha256);
      return grezzo;
    }));
    expect(ricomposto.equals(wasm)).toBe(true);
    expect(manifest.wasm).toMatchObject({ bytes: 1050, sha256: sha(wasm) });
    expect(manifest.totalDownloadBytes).toBe(manifest.pieces.reduce((t, p) => t + p.bytes, 0) + manifest.script.bytes);
    // Il wasm intero non sta nella cartella pubblica: si scarica a pezzi.
    expect(() => statSync(join(dest, 'full', 'stockfish-19-single.wasm'))).toThrow();
    expect(readFileSync(join(dest, 'full', 'stockfish-19-single.js'), 'utf8')).toBe('// js');
  });

  it('ripetibile: gli stessi byte ogni volta (anche con date diverse); la seconda volta non rifà il lavoro', () => {
    const { bin, dest } = pacchetto();
    const a = preparaMotoreCompleto(bin, dest, 400);
    const primo = readFileSync(join(dest, 'full', 'wasm-0.gz'));
    expect(preparaMotoreCompleto(bin, dest, 400).rifatto).toBe(false);
    const b = join(dest, '..', 'out2');
    utimesSync(join(bin, 'stockfish-19-single.wasm'), new Date(2000, 1, 1), new Date(2000, 1, 1));
    const c = preparaMotoreCompleto(bin, b, 400);
    expect(readFileSync(join(b, 'full', 'wasm-0.gz')).equals(primo)).toBe(true);
    expect(JSON.stringify(c.manifest)).toBe(JSON.stringify(a.manifest));
    // header gzip: nessuna data, sistema fisso
    expect(primo.readUInt32LE(4)).toBe(0);
    expect(primo[9]).toBe(3);
  });

  it('se un pezzo manca o la dimensione dei pezzi cambia, si rifà', () => {
    const { bin, dest } = pacchetto();
    preparaMotoreCompleto(bin, dest, 400);
    rmSync(join(dest, 'full', 'wasm-1.gz'));
    expect(preparaMotoreCompleto(bin, dest, 400).rifatto).toBe(true);
    const r = preparaMotoreCompleto(bin, dest, 600);
    expect(r.rifatto).toBe(true);
    expect(r.manifest.pieces).toHaveLength(2);
    // niente pezzi vecchi rimasti
    expect(() => statSync(join(dest, 'full', 'wasm-2.gz'))).toThrow();
  });

  it('un pezzo rovinato ma della stessa dimensione non passa per «già aggiornato»: si rifà', () => {
    const { bin, dest } = pacchetto();
    const { manifest } = preparaMotoreCompleto(bin, dest, 400);
    const file = join(dest, 'full', manifest.pieces[1]!.file);
    const buono = readFileSync(file);
    // Stessi byte e stessa dimensione, ma il contenuto originale è un altro (gzip valido di dati diversi).
    const altro = gzipRipetibile(Buffer.alloc(manifest.pieces[1]!.rawBytes, 7));
    writeFileSync(file, altro.length === buono.length ? altro : Buffer.concat([altro, Buffer.alloc(Math.max(0, buono.length - altro.length))]).subarray(0, buono.length));
    expect(statSync(file).size).toBe(buono.length);
    expect(preparaMotoreCompleto(bin, dest, 400).rifatto).toBe(true);
    expect(readFileSync(file).equals(buono)).toBe(true);
  });
});
