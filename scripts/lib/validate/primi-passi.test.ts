import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { registryFrom } from '../../../src/core/model';
import { validaPrimiPassi } from './primi-passi';
import { tipoDi } from './file-tipi';
import { FONTI_PROVA } from './contesto-prova';

type Obj = Record<string, any>;
const vero = (): Obj => JSON.parse(readFileSync('data/manual/primi-passi.json', 'utf8'));
const ctx = { sources: registryFrom(FONTI_PROVA) };
const errori = (rompi: (d: Obj) => void): string => {
  const d = vero();
  d.src = 'T1';
  rompi(d);
  return validaPrimiPassi(d, ctx, 'file').map((e) => `${e.path}: ${e.reason}`).join(' | ');
};

describe('V1: primi passi', () => {
  it('il file è riconosciuto e quello vero passa', () => {
    expect(tipoDi('data/manual/primi-passi.json')?.nome).toBe('primi-passi');
    expect(errori(() => {})).toBe('');
  });
  it.each<[string, (d: Obj) => void, RegExp]>([
    ['forma', (d) => { d.formatVersion = 99; }, /formatVersion/],
    ['non approvato', (d) => { d.status = 'bozza'; }, /status/],
    ['senza frase di approvazione', (d) => { delete d.approvazione.frase; }, /approvazione/],
    ['fonte ignota', (d) => { d.src = 'X'; }, /fonte assente/],
    ['chiave mancante in inglese', (d) => { delete d.en['tappa1.titolo']; }, /chiavi diverse/],
    ['consegna mancante', (d) => { delete d.it['consegna.case']; delete d.en['consegna.case']; }, /consegna mancante/],
    ['testo troppo lungo', (d) => { d.it['chiusura'] = 'a'.repeat(161); }, /161 caratteri/],
    ['segnaposto diverso', (d) => { d.en['consegna.case'] = 'Where?'; }, /segnaposto diversi/],
    ['tappa senza esempio', (d) => { d.esempi.pop(); }, /un esempio per ogni tappa/],
    ['posizione non valida', (d) => { d.esempi[0].fen = 'x'; }, /posizione non valida/],
    ['mossa illegale', (d) => { d.esempi[0].expect.push('a1h8'); }, /mossa non legale: a1h8/],
  ])('%s: scarto', (_nome, rompi, motivo) => {
    expect(errori(rompi)).toMatch(motivo);
  });
});
