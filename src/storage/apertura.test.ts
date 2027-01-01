// Guasti all'apertura: una connessione vecchia che non lascia il database, spazio finito durante la migrazione.
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import { openStorage } from './db';
import { unwrap } from 'idb';
import { MIGRATIONS, type Migration } from './migrations';

const codice = (p: Promise<unknown>) => Promise.race([
  p.then(() => 'aperto', (e: { code?: string }) => e.code),
  new Promise<string>((ok) => setTimeout(() => ok('nessuna risposta'), 500)),
]);

describe('una scheda con la versione vecchia tiene il database', () => {
  it('ogni apertura lo dice, anche la seconda; lasciato il database si apre', async () => {
    const factory = new IDBFactory();
    const vecchia = await openStorage({ factory, migrations: MIGRATIONS.slice(0, 1) });
    vecchia.close();
    const tiene = await new Promise<IDBDatabase>((ok) => { const r = factory.open('scacchi-aperture', 1); r.onsuccess = () => ok(r.result); });
    const prima = openStorage({ factory }), insieme = openStorage({ factory });
    expect(await codice(prima)).toBe('bloccata');
    expect(await codice(insieme)).toBe('bloccata');
    expect(await codice(openStorage({ factory }))).toBe('bloccata');
    tiene.close();
    await new Promise((ok) => setTimeout(ok, 50));
    expect(await codice(openStorage({ factory }))).toBe('aperto');
  });
});

describe('spazio finito durante la migrazione', () => {
  it('lo dice (`piena`) anche se le richieste dicono solo «annullata», e il database resta com’era', async () => {
    const factory = new IDBFactory();
    (await openStorage({ factory, migrations: MIGRATIONS.slice(0, 1) })).close();
    const piena: Migration = async (db, tx) => {
      db.createObjectStore('answers', { keyPath: 'id' });
      const raw = (tx as unknown as { objectStore(n: string): { add(v: unknown): Promise<unknown> } }).objectStore('meta');
      const doppio = raw.add({ id: 'x' }).then(() => raw.add({ id: 'x' }));
      Object.defineProperty(unwrap(tx as never), 'error', { get: () => new DOMException('', 'QuotaExceededError'), set: () => undefined });
      await doppio;
    };
    expect(await codice(openStorage({ factory, migrations: [MIGRATIONS[0]!, piena] }))).toBe('piena');
    expect((await factory.databases()).find((d) => d.name === 'scacchi-aperture')?.version).toBe(1);
  });
});
