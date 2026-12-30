import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { fettaDallaCache, leggiStato, percorsoFetta, salvaStato, type Stato } from './elo-cache';

let cartella: string;
beforeEach(() => { cartella = mkdtempSync(join(tmpdir(), 'elo-cache-')); });
afterEach(() => rmSync(cartella, { recursive: true, force: true }));

const stato = (extra: Partial<Stato> = {}): Stato => ({ dimensione: 1000, etag: '"aa-1"', scaricataIl: '2026-12-30T00:00:00Z', byteScaricati: 0, ...extra });
const suDisco = (): number => (JSON.parse(readFileSync(join(cartella, 'stato.json'), 'utf8')) as Stato).byteScaricati;
const chiedi = (s: Stato, scarica: Parameters<typeof fettaDallaCache>[0]['scarica'], da = 100) =>
  fettaDallaCache({ cartella, stato: s, da, bytes: 4, limite: 10, scarica });
const buona = async (conta: (n: number) => void): Promise<Buffer> => { conta(4); return Buffer.from('dati'); };

describe('byte scaricati', () => {
  it('su disco già prima e durante la richiesta: un processo ucciso a metà non li fa dimenticare', async () => {
    const visti: number[] = [];
    await chiedi(stato({ byteScaricati: 4 }), async (conta) => {
      visti.push(suDisco());
      conta(2);
      visti.push(suDisco());
      conta(2);
      return Buffer.from('dati');
    });
    // Se si fermasse qui, al giro dopo risulterebbero 8 byte.
    expect(visti).toEqual([8, 8]);
    expect(suDisco()).toBe(8);
  });
  it('richiesta fallita: resta il numero vero; tentativi ripetuti contano tutti; oltre il limite non si parte', async () => {
    const s = stato();
    await expect(chiedi(s, async (conta) => { conta(3); throw new Error('rete'); })).rejects.toThrow('rete');
    expect(suDisco()).toBe(3);
    await chiedi(s, async (conta) => { conta(2); conta(4); expect(suDisco()).toBe(9); return Buffer.from('dati'); });
    expect(suDisco()).toBe(9);
    await expect(chiedi(s, buona, 500)).rejects.toThrow('Limite');
  });
});

describe('fette in cache', () => {
  const niente = async (): Promise<Buffer> => { throw new Error('rete non attesa'); };

  it('legate alla versione: con un altro ETag si riscarica', async () => {
    await chiedi(stato(), buona);
    expect(String(await chiedi(stato(), niente))).toBe('dati');
    await expect(chiedi(stato({ etag: '"bb-2"' }), niente)).rejects.toThrow('rete non attesa');
  });
  it('quelle di prima, senza versione nel nome, si riconoscono senza riscaricarle', async () => {
    salvaStato(cartella, stato({ byteScaricati: 4 }));
    writeFileSync(join(cartella, 'fetta-100.bin'), 'dati');
    const s = leggiStato(cartella)!;
    expect(readdirSync(cartella).sort()).toEqual(['fetta-100-aa1.bin', 'stato.json']);
    expect(percorsoFetta(cartella, 100, s.etag)).toBe(join(cartella, 'fetta-100-aa1.bin'));
    expect(String(await chiedi(s, niente))).toBe('dati');
  });
  it('senza stato non si sa di che versione siano: non si usano', async () => {
    writeFileSync(join(cartella, 'fetta-100.bin'), 'vecc');
    expect(leggiStato(cartella)).toBeNull();
    expect(String(await chiedi(stato(), buona))).toBe('dati');
  });
});
