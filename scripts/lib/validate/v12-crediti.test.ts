import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { controllaCrediti, controllaVoce, v12Crediti } from './v12-crediti';
import { ctxProva } from './contesto-prova';

const voce = { id: 'a', nome: 'A', licenza: 'MIT', link: 'https://example.invalid/a' };
const valido = () => ({
  formatVersion: 1,
  progetto: { nome: 'P', licenza: 'GPL-3.0-or-later', link: 'https://example.invalid/p' },
  fonti: [voce],
  librerie: [{ ...voce, id: 'b', pacchetto: 'pacchetto-b' }],
});

describe('V12: crediti e licenze', () => {
  it('un file valido non ha scarti', () => {
    expect(controllaCrediti(valido(), ['pacchetto-b'])).toEqual([]);
  });
  it('rifiuta link non https, nome o licenza vuoti', () => {
    expect(controllaVoce({ ...voce, link: 'http://example.invalid' }, true).join()).toMatch(/link non valido/);
    expect(controllaVoce({ ...voce, nome: '' }, true).join()).toMatch(/nome/);
    expect(controllaVoce({ ...voce, licenza: undefined }, true).join()).toMatch(/licenza/);
  });
  it('rifiuta id ripetuti e elenchi vuoti', () => {
    const v = valido();
    v.librerie.push({ ...voce, pacchetto: 'x' });
    v.librerie[1] = { ...voce, id: 'b', pacchetto: 'x' };
    expect(controllaCrediti(v, undefined).map((s) => s.motivo)).toContain('id ripetuto');
    expect(controllaCrediti({ ...valido(), fonti: [] }, undefined)[0]!.motivo).toMatch(/mancante o vuoto/);
  });
  it('ogni dipendenza non di sviluppo ha la sua voce', () => {
    const r = controllaCrediti(valido(), ['pacchetto-b', 'altro']);
    expect(r).toHaveLength(1);
    expect(r[0]!.motivo).toMatch(/"altro"/);
  });
  it('ogni fonte e libreria deve comparire in LICENSES.md', () => {
    const lic = 'https://example.invalid/a';
    const r = controllaCrediti(valido(), ['pacchetto-b'], lic);
    expect(r).toEqual([]);
    expect(controllaCrediti(valido(), ['pacchetto-b'], 'niente')).toHaveLength(2);
    expect(controllaCrediti(valido(), ['pacchetto-b'], 'niente')[0]!.motivo).toMatch(/LICENSES\.md/);
  });
  it('il file reale supera il controllo con le dipendenze reali', () => {
    const radice = resolve(__dirname, '../../..');
    const crediti = JSON.parse(readFileSync(resolve(radice, 'data/manual/crediti.json'), 'utf8')) as unknown;
    const dip = Object.keys((JSON.parse(readFileSync(resolve(radice, 'package.json'), 'utf8')) as { dependencies: object }).dependencies);
    const lic = readFileSync(resolve(radice, 'docs/LICENSES.md'), 'utf8');
    expect(controllaCrediti(crediti, dip, lic)).toEqual([]);
  });
  it('il controllo segnala il file assente', () => {
    const e = v12Crediti.esegui(ctxProva({}));
    expect(e.scarti).toHaveLength(1);
  });
});
