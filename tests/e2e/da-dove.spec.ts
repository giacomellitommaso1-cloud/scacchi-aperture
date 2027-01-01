// «Da dove parti» (H29) e gli ingressi dalla scheda dell'apertura: «Gioca l'apertura» e «Impara questa linea».
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import type { Opening } from '../../src/core/model/types';
import { expect, test, type Page, type TestInfo } from './csp';
import { all, ascolta, BASE, giocabile, giusta, inPiedi, muovi, sbagliata, scegliRepertorio, seminaRipassi, senzaScorrimentoDiLato, testoDoppio, risposte } from './allenare';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.use({ serviceWorkers: 'block' });
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

const APERTURE = (JSON.parse(gunzipSync(readFileSync('public/data/openings.json.gz')).toString()) as { openings: Opening[] }).openings;

const foto = async (page: Page, info: TestInfo, n: string) => {
  if (process.env.SCREENSHOT) await page.screenshot({ path: `${process.env.SCREENSHOT}/${info.project.name}-${n}.png` });
};
const parti = (page: Page) => page.getByTestId('parti');

test('minuti, mosse che sai, uscita e «Continua la prova», puzzle saltati, programma', async ({ page }, info) => {
  const errori = ascolta(page);
  const { albero } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/da-dove-parti`);
  await expect(parti(page)).toHaveAttribute('data-passo', '1');
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'parti-1');
  await page.getByRole('radio', { name: '20 min' }).click();
  await page.getByTestId('parti-avanti').click();

  const tavola = page.locator('.parti .scacchiera');
  await expect(tavola).toHaveAttribute('data-bloccata', 'no', { timeout: 10_000 });
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'parti-2');
  const prima = await parti(page).getAttribute('data-scheda');
  await muoviParti(page, albero.nodes[0]!.my!.uci);
  await expect(parti(page)).not.toHaveAttribute('data-scheda', prima!, { timeout: 10_000 });
  await page.getByTestId('parti-mostra').click();
  await expect(page.getByTestId('parti-messaggio')).toContainText('La mossa giusta è');
  await foto(page, info, 'parti-2-mostra');

  // Uscita a metà: al ritorno si riprende.
  await page.getByRole('button', { name: 'Esci' }).click();
  await expect(page).toHaveURL(/#\/oggi/);
  await page.goto(`${BASE}#/da-dove-parti`);
  await foto(page, info, 'parti-ripresa');
  await page.getByTestId('parti-riprendi').click();
  await expect(parti(page)).toHaveAttribute('data-passo', '2');
  await page.getByTestId('parti-salta').click();

  await expect(page.locator('.pz[data-fase="gioco"]')).toBeVisible({ timeout: 10_000 });
  await page.waitForFunction(() => document.querySelector('.pz cg-board') !== null);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'parti-3');
  await page.getByTestId('parti-salta').click();
  await expect(parti(page)).toHaveAttribute('data-passo', 'fine');
  await expect(page.locator('[data-riga="sai"]')).toContainText('1');
  await expect(page.locator('[data-riga="minuti"]')).toContainText('20');
  await expect(page.locator('[data-riga="puzzle"]')).toHaveCount(0);
  await testoDoppio(page);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'parti-fine-200');
  // Si rifà da capo.
  await page.reload();
  await expect(parti(page)).toHaveAttribute('data-passo', '1');
  expect(errori).toEqual([]);
});

/** Come `muovi`, sulla scacchiera di «Da dove parti». */
async function muoviParti(page: Page, uci: string) {
  const b = (await page.locator('.parti cg-board').boundingBox())!;
  const bianco = (await page.locator('.parti .scacchiera').getAttribute('data-orientamento')) !== 'nero';
  for (const casa of [uci.slice(0, 2), uci.slice(2, 4)]) {
    const x = casa.charCodeAt(0) - 97;
    const y = Number(casa[1]) - 1;
    await page.mouse.click(b.x + ((bianco ? x : 7 - x) + 0.5) * (b.width / 8), b.y + ((bianco ? 7 - y : y) + 0.5) * (b.height / 8));
  }
}

test('«Gioca l’apertura»: le mosse giuste non danno voto, la sbagliata sì; senza nulla di studiato lo dice', async ({ page }, info) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&modo=gioca&seme=1`);
  await expect(page.getByRole('heading', { name: 'Prima impara una linea.' })).toBeVisible();
  await expect(page.getByText('Per adesso hai finito.')).toHaveCount(0);
  await seminaRipassi(page, albero);
  await page.goto(`${BASE}#/repertorio`);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&modo=gioca&seme=1`);
  await expect(page.locator('.all-fase')).toHaveText('Gioca l’apertura');
  await giocabile(page);
  await foto(page, info, 'gioca');
  const scheda = await all(page).getAttribute('data-scheda');
  await muovi(page, await giusta(page, albero));
  await expect(all(page)).not.toHaveAttribute('data-scheda', scheda!);
  expect(await risposte(page)).toEqual([]);
  await giocabile(page);
  await muovi(page, await sbagliata(page, albero));
  await expect.poll(async () => (await risposte(page)).length).toBe(1);
  await senzaScorrimentoDiLato(page);
  expect(errori).toEqual([]);
});

test('«Impara questa linea»: parte dalla linea scelta; una linea che non c’è lo dice', async ({ page }) => {
  const errori = ascolta(page);
  const { id, albero } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&modo=impara&linea=inesistente`);
  await expect(page.getByText('Questa linea non c’è più.')).toBeVisible();
  // La scheda dell'apertura che dà il nome all'albero.
  await page.goto(`${BASE}#/esplora/${APERTURE.find((o) => o.name === albero.key)!.id}`);
  const link = page.getByTestId('linea-impara');
  const linea = decodeURIComponent((await link.getAttribute('href'))!.split('linea=')[1]!);
  await link.click();
  await expect(all(page)).toHaveAttribute('data-fase', 'offerta', { timeout: 10_000 });
  expect(page.url()).toContain(encodeURIComponent(linea));
  await inPiedi(page);
  await page.getByTestId('all-la-so').click();
  await expect(all(page)).toHaveAttribute('data-fase', 'domanda');
  await giocabile(page);
  await expect(page.getByTestId('all-indizio')).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('chi ha 30 minuti li ritrova, e le mosse nuove messe a mano restano', async ({ page }) => {
  const errori = ascolta(page);
  const piano = () => page.evaluate(() => new Promise<Record<string, unknown> | undefined>((ok) => {
    const r = indexedDB.open('scacchi-aperture');
    r.onsuccess = () => {
      const g = r.result.transaction('profile').objectStore('profile').getAll();
      g.onsuccess = () => { r.result.close(); ok((g.result[0] as { plan?: Record<string, unknown> } | undefined)?.plan); };
    };
  }));
  await page.goto(`${BASE}#/impostazioni`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.evaluate(() => new Promise<void>((ok) => {
    const r = indexedDB.open('scacchi-aperture');
    r.onsuccess = () => {
      const t = r.result.transaction('profile', 'readwrite');
      const ts = '2026-12-20T10:00:00.000Z';
      t.objectStore('profile').put({ id: 'profile', createdAt: ts, updatedAt: ts, deleted: false, plan: { minutes: 30, dailyNew: 4 } });
      t.oncomplete = () => { r.result.close(); ok(); };
    };
  }));
  await page.goto(`${BASE}#/da-dove-parti`);
  await page.reload();
  await expect(parti(page)).toHaveAttribute('data-passo', '1');
  await expect(page.getByRole('radio', { name: '30 min' })).toBeChecked();
  await senzaScorrimentoDiLato(page);
  await page.getByTestId('parti-avanti').click();
  // Senza posizioni da provare il passo 2 può chiudersi subito: basta aver lasciato il primo.
  await expect(parti(page)).not.toHaveAttribute('data-passo', '1');
  expect(await piano()).toMatchObject({ minutes: 30, dailyNew: 4 });
  expect(errori).toEqual([]);
});
