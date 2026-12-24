// Prova sui pixel delle icone (ritocchi V1-036): il cavallo sta al centro nelle icone `any`; l'icona di Apple ha gli angoli pieni.
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';

interface Immagine { larghezza: number; altezza: number; canali: number; pixel: Uint8Array }

/** Lettore PNG minimo: 8 bit, RGB o RGBA, senza interlacciamento (basta per le icone del progetto). */
function leggiPng(percorso: string): Immagine {
  const f = readFileSync(percorso);
  expect(f.subarray(1, 4).toString('latin1')).toBe('PNG');
  let larghezza = 0, altezza = 0, canali = 0;
  const pezzi: Buffer[] = [];
  for (let i = 8; i < f.length;) {
    const lun = f.readUInt32BE(i);
    const tipo = f.subarray(i + 4, i + 8).toString('latin1');
    const dati = f.subarray(i + 8, i + 8 + lun);
    if (tipo === 'IHDR') {
      larghezza = dati.readUInt32BE(0);
      altezza = dati.readUInt32BE(4);
      expect(dati[8]).toBe(8);
      expect(dati[12]).toBe(0);
      canali = dati[9] === 6 ? 4 : dati[9] === 2 ? 3 : 0;
      expect(canali).toBeGreaterThan(0);
    } else if (tipo === 'IDAT') pezzi.push(dati);
    i += 12 + lun;
  }
  const grezzo = inflateSync(Buffer.concat(pezzi));
  const riga = larghezza * canali;
  const pixel = new Uint8Array(altezza * riga);
  for (let y = 0; y < altezza; y++) {
    const filtro = grezzo[y * (riga + 1)]!;
    for (let x = 0; x < riga; x++) {
      const v = grezzo[y * (riga + 1) + 1 + x]!;
      const a = x >= canali ? pixel[y * riga + x - canali]! : 0;
      const b = y > 0 ? pixel[(y - 1) * riga + x]! : 0;
      const c = x >= canali && y > 0 ? pixel[(y - 1) * riga + x - canali]! : 0;
      let r: number;
      if (filtro === 0) r = v;
      else if (filtro === 1) r = v + a;
      else if (filtro === 2) r = v + b;
      else if (filtro === 3) r = v + ((a + b) >> 1);
      else {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        r = v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c);
      }
      pixel[y * riga + x] = r & 255;
    }
  }
  return { larghezza, altezza, canali, pixel };
}

const px = (im: Immagine, x: number, y: number) => {
  const i = (y * im.larghezza + x) * im.canali;
  return { r: im.pixel[i]!, g: im.pixel[i + 1]!, b: im.pixel[i + 2]!, a: im.canali === 4 ? im.pixel[i + 3]! : 255 };
};

/** Baricentro (in frazione del lato) dei pixel chiari e opachi: il cavallo, che è chiaro su fondo verde. */
function baricentroCavallo(im: Immagine): { x: number; y: number; n: number } {
  let sx = 0, sy = 0, n = 0;
  for (let y = 0; y < im.altezza; y++) {
    for (let x = 0; x < im.larghezza; x++) {
      const p = px(im, x, y);
      if (p.a > 200 && p.r > 200 && p.g > 200 && p.b > 190) { sx += x + 0.5; sy += y + 0.5; n++; }
    }
  }
  return { x: sx / n / im.larghezza, y: sy / n / im.altezza, n };
}

describe('icone dell\u2019app', () => {
  it.each(['icona-192.png', 'icona-512.png'])('%s: il cavallo è vicino al centro', (nome) => {
    const im = leggiPng(`public/icons/${nome}`);
    const c = baricentroCavallo(im);
    expect(c.n).toBeGreaterThan(im.larghezza * 4);
    expect(Math.abs(c.x - 0.5)).toBeLessThan(0.03);
    expect(Math.abs(c.y - 0.542)).toBeLessThan(0.01); // misurato: la base larga abbassa il baricentro di circa 0,042 (silhouette del cavallo)
    // Le icone `any` hanno gli angoli arrotondati: l'angolo è trasparente.
    expect(px(im, 0, 0).a).toBe(0);
  });

  it('apple-touch-icon.png: 180 px, angoli opachi e del colore del fondo, cavallo al centro', () => {
    const im = leggiPng('public/icons/apple-touch-icon.png');
    expect([im.larghezza, im.altezza]).toEqual([180, 180]);
    for (const [x, y] of [[0, 0], [179, 0], [0, 179], [179, 179]] as const) {
      expect(px(im, x, y)).toEqual({ r: 0x2f, g: 0x6b, b: 0x4f, a: 255 });
    }
    const c = baricentroCavallo(im);
    expect(Math.abs(c.x - 0.5)).toBeLessThan(0.03);
    expect(Math.abs(c.y - 0.542)).toBeLessThan(0.01); // misurato: la base larga abbassa il baricentro di circa 0,042 (silhouette del cavallo)
  });
});
