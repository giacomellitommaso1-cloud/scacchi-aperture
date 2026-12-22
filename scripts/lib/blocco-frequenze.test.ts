// @vitest-environment node
// Test del blocco contro due corse insieme: PID finti, /proc finto, cartelle temporanee.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { acquisisciBlocco, altriProcessiFrequenze, pidVivo } from './blocco-frequenze';

let dir: string;
let file: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'blocco-')); file = join(dir, 'sub', 'frequenze.lock'); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

const base = { suUscita: false } as const;

describe('blocco frequenze', () => {
  it('crea il file con il PID e lo toglie al rilascio (anche due volte)', () => {
    const rilascia = acquisisciBlocco({ ...base, file, pid: 111 });
    expect(readFileSync(file, 'utf8').trim()).toBe('111');
    rilascia();
    expect(existsSync(file)).toBe(false);
    expect(() => rilascia()).not.toThrow();
  });
  it('PID finto vivo: si rifiuta con un messaggio chiaro e non tocca il blocco', () => {
    mkdirSync(join(dir, 'sub'));
    writeFileSync(file, '222\n');
    expect(() => acquisisciBlocco({ ...base, file, pid: 111, vivo: (p) => p === 222 })).toThrow(/in corso \(PID 222/);
    expect(readFileSync(file, 'utf8').trim()).toBe('222');
  });
  it('il messaggio nomina chi chiama e non parla solo di data:frequenze', () => {
    mkdirSync(join(dir, 'sub'));
    writeFileSync(file, '222\n');
    expect(() => acquisisciBlocco({ ...base, file, pid: 111, vivo: () => true, chi: 'data:piani' })).toThrow(/rilancia data:piani/);
    expect(() => acquisisciBlocco({ ...base, file: join(dir, 'nuovo.lock'), pid: 111, cercaAltri: true, altri: () => [9], chi: 'data:piani' })).toThrow(/data:piani non si lancia insieme/);
  });
  it('PID finto morto: il blocco vecchio si sostituisce con un avviso', () => {
    mkdirSync(join(dir, 'sub'));
    writeFileSync(file, '333\n');
    const avvisi: string[] = [];
    const rilascia = acquisisciBlocco({ ...base, file, pid: 111, vivo: () => false, avviso: (m) => avvisi.push(m) });
    expect(avvisi).toHaveLength(1);
    expect(avvisi[0]).toMatch(/333/);
    expect(readFileSync(file, 'utf8').trim()).toBe('111');
    rilascia();
  });
  it('non toglie il blocco se nel frattempo è di un altro', () => {
    const rilascia = acquisisciBlocco({ ...base, file, pid: 111 });
    writeFileSync(file, '999\n');
    rilascia();
    expect(readFileSync(file, 'utf8').trim()).toBe('999');
  });
  it('pidVivo: il mio processo sì, un PID enorme no', () => {
    expect(pidVivo(process.pid)).toBe(true);
    expect(pidVivo(2 ** 22 + 12345)).toBe(false);
  });
  it('--pendenti: un altro processo data-frequenze vivo lo ferma, senza creare il blocco', () => {
    expect(() => acquisisciBlocco({ ...base, file, pid: 111, cercaAltri: true, altri: () => [4242] })).toThrow(/data-frequenze.*4242/);
    expect(existsSync(file)).toBe(false);
    const rilascia = acquisisciBlocco({ ...base, file, pid: 111, cercaAltri: true, altri: () => [] });
    expect(existsSync(file)).toBe(true);
    rilascia();
  });
  it('la corsa normale (senza cercaAltri) non guarda gli altri processi', () => {
    const rilascia = acquisisciBlocco({ ...base, file, pid: 111, altri: () => { throw new Error('non va chiamata'); } });
    rilascia();
  });
  it('/proc finto: trova data-frequenze, esclude me e i miei genitori; senza /proc nessuno', () => {
    const proc = join(dir, 'proc');
    const processo = (pid: number, ppid: number, cmd: string): void => {
      mkdirSync(join(proc, String(pid)), { recursive: true });
      writeFileSync(join(proc, String(pid), 'cmdline'), cmd.split(' ').join('\0'));
      writeFileSync(join(proc, String(pid), 'stat'), `${pid} (node) S ${ppid} 0 0`);
    };
    processo(10, 1, 'sh -c tsx scripts/data-frequenze.ts --pendenti'); // genitore del mio
    processo(11, 10, 'node scripts/data-frequenze.ts --pendenti'); // io
    processo(50, 1, 'node scripts/data-frequenze.ts --livelli=2'); // corsa lunga
    processo(60, 1, 'node altro.js');
    expect(altriProcessiFrequenze(proc, 11)).toEqual([50]);
    expect(altriProcessiFrequenze(join(dir, 'non-esiste'), 11)).toEqual([]);
  });
});
