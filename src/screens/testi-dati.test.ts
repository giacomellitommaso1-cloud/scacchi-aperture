// Le frasi fisse dei dati del repertorio seguono la lingua scelta.
import { afterAll, expect, it } from 'vitest';
import { caricaLingua } from '../testi';
import { AVVISI, notaConsigliate, type Scelto } from './repertorio-dati';

afterAll(() => caricaLingua('it'));

it('con l’app in inglese gli avvisi del repertorio sono in inglese', async () => {
  const ridotta = { record: { choices: [] }, albero: null, ridotta: true } as unknown as Scelto;
  await caricaLingua('it');
  expect(AVVISI.dati).toMatch(/^Non riesco a leggere/);
  await caricaLingua('en');
  expect(AVVISI.dati).toMatch(/^I cannot read/);
  expect(AVVISI.mosse).toMatch(/^Some moves you changed/);
  expect(notaConsigliate(ridotta)).toMatch(/^Reduced depth/);
});
