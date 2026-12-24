import { zstdCompressSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { decomprimi, nuovoStato, righeZstd, èFrameSconosciuto } from './zstd';

const z = (t: string): Buffer => zstdCompressSync(Buffer.from(t));
const u32 = (n: number): Buffer => { const b = Buffer.alloc(4); b.writeUInt32LE(n >>> 0); return b; };
const saltabile = (magia: number, payload: Buffer): Buffer => Buffer.concat([u32(magia), u32(payload.length), payload]);
const pzstd = (...testi: string[]): Buffer => Buffer.concat(testi.map((t) => { const f = z(t); return Buffer.concat([saltabile(0x184d2a50, u32(f.length)), f]); }));

async function* pezzi(b: Buffer, n: number): AsyncGenerator<Uint8Array> {
  for (let i = 0; i < b.length; i += n) yield b.subarray(i, i + n);
}
async function leggi(fonte: AsyncIterable<Uint8Array>): Promise<string> {
  const out: Buffer[] = [];
  for await (const c of decomprimi(fonte)) out.push(c);
  return Buffer.concat(out).toString();
}
const unico = async function* (b: Buffer): AsyncGenerator<Uint8Array> { yield b; };

describe('decomprimi', () => {
  it('un frame normale passa invariato', async () => {
    expect(await leggi(unico(z('ciao\n')))).toBe('ciao\n');
  });

  it('due frame normali concatenati (senza frame saltabili) si leggono per intero', async () => {
    const b = Buffer.concat([z('uno\n'), z('due\n')]);
    expect(await leggi(unico(b))).toBe('uno\ndue\n');
    for (const n of [1, 3, 7, 1000]) expect(await leggi(pezzi(b, n))).toBe('uno\ndue\n');
  });

  it('frame normale seguito da byte non zstd: errore, mai troncamento', async () => {
    const b = Buffer.concat([z('uno\n'), Buffer.from('spazzatura che non è zstd')]);
    await expect(leggi(unico(b))).rejects.toThrow();
  });

  it('frame normale troncato: errore "troncato"', async () => {
    const f = z('una riga abbastanza lunga da comprimere\n'.repeat(50));
    await expect(leggi(unico(f.subarray(0, f.length - 3)))).rejects.toThrow(/troncato/);
    await expect(leggi(pezzi(f.subarray(0, f.length - 3), 7))).rejects.toThrow(/troncato/);
  });

  it('archivio normale a due frame troncato nel secondo: errore "troncato"', async () => {
    const primo = z('prima parte\n'.repeat(20));
    const secondo = z('seconda parte molto lunga\n'.repeat(60));
    const b = Buffer.concat([primo, secondo]);
    for (const taglio of [b.length - 1, b.length - 4, primo.length + Math.floor(secondo.length / 2)]) {
      await expect(leggi(unico(b.subarray(0, taglio)))).rejects.toThrow(/troncato/);
      await expect(leggi(pezzi(b.subarray(0, taglio), 5))).rejects.toThrow(/troncato/);
    }
    // intero: si legge tutto
    expect(await leggi(unico(b))).toBe('prima parte\n'.repeat(20) + 'seconda parte molto lunga\n'.repeat(60));
  });

  it('frame saltabile dopo un frame normale: viene saltato (come dice la documentazione)', async () => {
    const altro = saltabile(0x184d2a53, Buffer.from('metadati'));
    const b = Buffer.concat([z('a\n'), altro, z('b\n')]);
    expect(await leggi(unico(b))).toBe('a\nb\n');
    for (const n of [1, 3, 8, 11]) expect(await leggi(pezzi(b, n))).toBe('a\nb\n');
    // anche alla fine dell'archivio
    expect(await leggi(unico(Buffer.concat([z('a\n'), altro])))).toBe('a\n');
  });

  it('la prova del byte riconosce "frame sconosciuto" dal codice o dal messaggio', () => {
    expect(èFrameSconosciuto(Object.assign(new Error('testo cambiato'), { code: 'ZSTD_error_prefix_unknown' }))).toBe(true);
    expect(èFrameSconosciuto(new Error('Unknown frame descriptor'))).toBe(true);
    expect(èFrameSconosciuto(Object.assign(new Error('altro'), { code: 'ZSTD_error_corruption_detected' }))).toBe(false);
    expect(èFrameSconosciuto('Unknown frame descriptor')).toBe(false);
  });

  it('archivio pzstd con più frame, anche a pezzettini', async () => {
    const b = pzstd('a\n', 'b\n', 'c\n');
    expect(await leggi(unico(b))).toBe('a\nb\nc\n');
    for (const n of [1, 5, 9]) expect(await leggi(pezzi(b, n))).toBe('a\nb\nc\n');
  });

  it('archivio pzstd troncato a metà di un frame: errore', async () => {
    const b = pzstd('prima riga\n', 'seconda riga lunga abbastanza\n');
    for (const taglio of [b.length - 1, b.length - 5, Math.floor(b.length * 0.75)]) {
      await expect(leggi(unico(b.subarray(0, taglio)))).rejects.toThrow();
    }
    // troncato anche a metà del frame saltabile
    await expect(leggi(unico(b.subarray(0, pzstd('prima riga\n').length + 3)))).rejects.toThrow();
  });

  it('frame saltabile di altro tipo (altra magia) viene saltato', async () => {
    const altro = saltabile(0x184d2a53, Buffer.from('metadati qualsiasi'));
    expect(await leggi(unico(Buffer.concat([altro, z('x\n')])))).toBe('x\n');
    expect(await leggi(pezzi(Buffer.concat([altro, z('x\n')]), 2))).toBe('x\n');
    // stessa magia di pzstd ma con payload non di 4 byte: saltato
    const lungo = saltabile(0x184d2a50, Buffer.alloc(10, 1));
    expect(await leggi(unico(Buffer.concat([lungo, z('y\n')])))).toBe('y\n');
    // in mezzo a un archivio pzstd
    expect(await leggi(unico(Buffer.concat([pzstd('a\n'), altro, pzstd('b\n')])))).toBe('a\nb\n');
  });

  it('flusso vuoto: Archivio vuoto', async () => {
    await expect(leggi(unico(Buffer.alloc(0)))).rejects.toThrow('Archivio vuoto');
    await expect(leggi((async function* () { /* niente */ })())).rejects.toThrow('Archivio vuoto');
  });

  it('solo frame saltabili, nessun dato: errore', async () => {
    await expect(leggi(unico(saltabile(0x184d2a53, Buffer.from('x'))))).rejects.toThrow();
  });
});

describe('righeZstd', () => {
  it('righe da un archivio con più frame', async () => {
    const out: string[] = [];
    for await (const r of righeZstd(unico(pzstd('a\nb', 'c\nd\n')))) out.push(r);
    expect(out).toEqual(['a', 'bc', 'd']);
  });
});

describe('punti sicuri e ripresa da un offset (V1-070)', () => {
  // Righe che attraversano i confini dei frame: i frame tagliano il testo a metà riga.
  const righe = Array.from({ length: 300 }, (_, i) => `riga numero ${i} con del testo per allungarla un po' ${'x'.repeat(i % 17)}`);
  const testo = righe.join('\n') + '\n';
  const tagli = [0, 137, 701, 1500, 2203, 3900, testo.length];
  const frammenti = tagli.slice(1).map((t, i) => testo.slice(tagli[i], t)).filter((f) => f !== '');
  const archivio = pzstd(...frammenti);

  async function tutte(g: AsyncGenerator<string>): Promise<string[]> {
    const o: string[] = [];
    for await (const r of g) o.push(r);
    return o;
  }

  it('a ogni fine di frame dà offset e resto; ripartire da lì dà le stesse righe di una lettura unica', async () => {
    const punti: { offset: number; resto: string; fatte: number }[] = [];
    const viste: string[] = [];
    const g = righeZstd(pezzi(archivio, 53), nuovoStato(), { puntoSicuro: (p) => punti.push({ ...p, fatte: viste.length }) });
    for await (const r of g) viste.push(r);
    expect(viste).toEqual(righe);
    expect(punti).toHaveLength(frammenti.length - 1 + 1); // anche l'ultimo frame finisce con un punto
    expect(punti.some((p) => p.resto !== '')).toBe(true); // almeno un frame finisce a metà riga
    for (const p of punti.filter((x) => x.offset < archivio.length)) { // dalla fine non si riparte: non c'è più nulla da leggere
      const dopo = await tutte(righeZstd(pezzi(archivio.subarray(p.offset), 41), nuovoStato(), { restoIniziale: p.resto }));
      expect([...viste.slice(0, p.fatte), ...dopo]).toEqual(righe);
    }
  });

  it('gli offset sono confini di frame: il primo byte è un frame saltabile pzstd', async () => {
    const offset: number[] = [];
    await tutte(righeZstd(unico(archivio), nuovoStato(), { puntoSicuro: (p) => offset.push(p.offset) }));
    for (const o of offset.slice(0, -1)) expect(archivio.readUInt32LE(o)).toBe(0x184d2a50);
    expect(offset[offset.length - 1]).toBe(archivio.length);
  });

  it('un frame che finisce a metà di un carattere UTF-8 non è un punto sicuro', async () => {
    const testo2 = 'àè\n'; // 2 byte per lettera
    const buf = Buffer.from(testo2);
    const a = pzstd2(buf.subarray(0, 1), buf.subarray(1));
    const punti: number[] = [];
    const out = await tutte(righeZstd(unico(a), nuovoStato(), { puntoSicuro: (p) => punti.push(p.offset) }));
    expect(out).toEqual(['àè']);
    expect(punti).toEqual([a.length]); // solo la fine dell'archivio, non il confine nel mezzo di "à"
  });
});

function pzstd2(...pezzi: Buffer[]): Buffer {
  return Buffer.concat(pezzi.map((t) => { const f = zstdCompressSync(t); return Buffer.concat([saltabile(0x184d2a50, u32(f.length)), f]); }));
}
