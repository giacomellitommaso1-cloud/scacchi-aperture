// Rilievi della revisione sulla pipeline (V1-025): niente dati parziali, niente cali silenziosi, V14 senza conf/.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { controllaCalo } from './calo';
import { livelliPerPiani } from './livelli-piani';
import { calcolaMancanti } from './motore-mancanti';
import { RADICE } from './token';
import { caricaContesto } from './validate/contesto';
import { v14Confutazioni } from './validate/v14-confutazioni';
import { valutazioniVuote } from './valutazioni';

describe('niente dati parziali', () => {
  it('un errore del motore salva il checkpoint ed esce con errore', async () => {
    const d = mkdtempSync(join(tmpdir(), 'motore-'));
    const file = join(d, 'v.json.gz');
    const voci = [{ chiave: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', gruppi: ['C4' as const], linee: 1, pesoC4: null }];
    await expect(calcolaMancanti(valutazioniVuote(), file, voci, undefined, { analizza: () => Promise.reject(new Error('motore rotto')) }))
      .rejects.toThrow('non si pubblica');
    expect(existsSync(file)).toBe(true);
    rmSync(d, { recursive: true });
  });
  it('un calo si rifiuta, salvo --accetta-calo', () => {
    expect(() => controllaCalo('spiegazioni', 10, 9, false)).toThrow('Pubblicazione rifiutata');
    expect(() => controllaCalo('spiegazioni', 10, 9, true)).not.toThrow();
    expect(() => controllaCalo('spiegazioni', 10, 10, false)).not.toThrow();
  });
  it('i piani si ricalcolano anche per i livelli già pubblicati', () => {
    const d = mkdtempSync(join(tmpdir(), 'rep-'));
    mkdirSync(join(d, 'rep'));
    for (const n of ['2.json.gz', '4.json.gz']) writeFileSync(join(d, 'rep', n), '');
    expect(livelliPerPiani([1, 3], join(d, 'rep'))).toEqual([1, 2, 3, 4]);
    rmSync(d, { recursive: true });
  });
});

describe('i passi della pipeline chiamano il controllo dei cali', () => {
  // Gli script lavorano sui file veri e durano minuti: qui si controlla che il controllo ci sia e venga PRIMA di ogni
  // scrittura o cancellazione tra i file pubblicati.
  it.each(['data-spiegazioni', 'data-confutazioni'])('%s', (nome) => {
    const t = readFileSync(join(RADICE, 'scripts', `${nome}.ts`), 'utf8');
    const controllo = t.search(/^  controllaCalo\(/m);
    expect(controllo).toBeGreaterThan(0);
    for (const scrittura of ['scriviSicuro(join(cartella', 'rmSync(join(cartella']) expect(t.indexOf(scrittura), scrittura).toBeGreaterThan(controllo);
    expect(t).toMatch(/includes\('--accetta-calo'\)/);
  });
  const elenco = (...opzioni: string[]): string[] => {
    const r = spawnSync('npx', ['tsx', join('scripts', 'data-tutto.ts'), '--elenco', ...opzioni], { cwd: RADICE, encoding: 'utf8' });
    expect(r.status).toBe(0);
    return r.stdout.split('\n').filter((x) => x.startsWith('==='));
  };
  const CON_CALO = ['data-repertori', 'data-piani', 'data-spiegazioni', 'data-confutazioni'];
  it('data-tutto passa --accetta-calo solo se richiesto', () => {
    expect(elenco().filter((x) => x.includes('--accetta-calo'))).toEqual([]);
    const righe = elenco('--accetta-calo').filter((x) => CON_CALO.some((n) => x.includes(`scripts/${n}.ts`)));
    expect(righe.length).toBeGreaterThanOrEqual(CON_CALO.length);
    for (const x of righe) expect(x).toContain('--accetta-calo');
  }, 60_000);
});

describe('V14: conf/ mancante', () => {
  it('con alberi pubblicati è uno scarto', async () => {
    const ctx = caricaContesto({ radice: RADICE });
    const r = await v14Confutazioni.esegui({ ...ctx, file: ctx.file.filter((f) => !f.startsWith('public/data/conf/')) });
    expect(r.scarti.map((s) => s.id)).toEqual(['conf']);
  }, 60_000);
});
