// La gara è uguale per tutti: il campione salvato (lo stesso di `src/sfida/gara.test.ts`, che gira in Node) deve uscire
// identico anche in Chromium vero. Non usa l'app: impacchetta solo il generatore e lo esegue nella pagina.
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';
import { build } from 'vite';
import { CAMPIONE_CASO, CAMPIONE_SEQUENZA } from '../../src/sfida/campione';

const INGRESSO = 'virtual:campione';
const sorgente = (file: string): string => JSON.stringify(resolve('src', file));

async function pacchetto(): Promise<string> {
  const uscita = await build({
    configFile: false,
    logLevel: 'silent',
    plugins: [{
      name: 'campione',
      resolveId: (id) => (id === INGRESSO ? `\0${INGRESSO}` : undefined),
      load: (id) => (id !== `\0${INGRESSO}` ? undefined : `
        import { casuale32 } from ${sorgente('core/caso.ts')};
        import { ITALIANA, SCOZZESE, sigla } from ${sorgente('sfida/campione.ts')};
        import { sequenza } from ${sorgente('sfida/sequenza.ts')};
        const g = casuale32(1);
        globalThis.campione = { caso: [g(), g(), g()], sequenza: [...sequenza([ITALIANA, SCOZZESE], 'campione')].map(sigla) };
      `),
    }],
    build: { write: false, minify: false, rollupOptions: { input: INGRESSO, output: { format: 'iife' } } },
  });
  const giro = Array.isArray(uscita) ? uscita[0]! : uscita;
  if (!('output' in giro)) throw new Error('build senza risultato');
  return giro.output[0].code;
}

test('il campione della sequenza esce uguale in Chromium e in Node', async ({ page }, info) => {
  test.skip(info.project.name !== 'pc', 'il risultato non dipende dallo schermo');
  await page.setContent('<!doctype html><title>campione</title>');
  await page.addScriptTag({ content: await pacchetto() });
  const dentro = await page.evaluate(() => (globalThis as unknown as { campione: unknown }).campione);
  expect(dentro).toEqual({ caso: CAMPIONE_CASO, sequenza: CAMPIONE_SEQUENZA });
});
