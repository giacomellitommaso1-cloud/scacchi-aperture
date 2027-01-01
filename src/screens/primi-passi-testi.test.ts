import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { datiPubblicati } from '../../vite-primi-passi.mjs';
import { caricaPrimiPassi } from './primi-passi-testi';

const file = JSON.parse(readFileSync('data/manual/primi-passi.json', 'utf8')) as Parameters<typeof datiPubblicati>[0];

describe('testi di Primi passi nell’app', () => {
  it('solo se approvati', () => {
    expect(datiPubblicati({ ...file, status: 'bozza' }, 'it')).toBeNull();
    expect(datiPubblicati({ ...file, status: undefined }, 'en')).toBeNull();
    expect(datiPubblicati(file, 'it')!.testi).toEqual(file.it);
  });
  it('un pezzo per lingua, con la sola lingua chiesta', async () => {
    const it_ = (await caricaPrimiPassi('it'))!;
    const en = (await caricaPrimiPassi('en'))!;
    expect(it_.testi).toEqual(file.it);
    expect(en.testi).toEqual(file.en);
    expect(it_.esempi).toHaveLength(6);
  });
});
