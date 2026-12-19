// Collegamento del gestore del motore completo con `meta` (V1-069): il conto degli abbandoni resta tra le sessioni.
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { creaGestoreMotoreCompleto } from '../engine';
import type { AmbienteMotore } from '../engine';
import { openStorage } from '../storage';
import { archivioMotoreMeta } from './motore-completo';

const amb: AmbienteMotore = {
  base: '/app/',
  deviceMemoryGb: undefined,
  caches: { open: async () => ({ match: async () => undefined, keys: async () => [], put: async () => undefined, delete: async () => false }) as unknown as Cache, delete: async () => false, has: async () => false, keys: async () => [] } as unknown as CacheStorage,
  spazioLibero: async () => undefined,
  serviceWorkerAttivo: () => true,
  fetch: async () => new Response('no', { status: 404 }),
};

describe('abbandoni salvati in meta.engineFull', () => {
  it('tre abbandoni, con un gestore nuovo a ogni giro: non-disponibile; segnaAvvio(true) azzera il conto', async () => {
    const st = await openStorage({ name: 'motore-completo-1' });
    const nuovoGestore = () => creaGestoreMotoreCompleto(archivioMotoreMeta(async () => st.meta), amb);

    await nuovoGestore().segnaAbbandono();
    expect((await st.meta.get()).engineFull?.abandonedStarts).toBe(1);
    await nuovoGestore().segnaAbbandono();
    expect((await st.meta.get()).engineFull?.abandonedStarts).toBe(2);
    // Un avvio riuscito, riletto da una nuova istanza, azzera il conto.
    await nuovoGestore().segnaAvvio(true);
    expect((await st.meta.get()).engineFull?.abandonedStarts ?? 0).toBe(0);

    await nuovoGestore().segnaAbbandono();
    await nuovoGestore().segnaAbbandono();
    expect((await nuovoGestore().stato()).stato).not.toBe('non-disponibile');
    await nuovoGestore().segnaAbbandono();
    const g = nuovoGestore();
    expect(await g.stato()).toMatchObject({ stato: 'non-disponibile', disponibile: false });
    expect((await st.meta.get()).engineFull).toMatchObject({ state: 'non-disponibile', abandonedStarts: 3 });
    expect(await g.varianteDaUsare()).toBe('lite');
    st.close();
  });
});
