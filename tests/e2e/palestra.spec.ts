// Palestra (H31): solo ciò che è pronto, record, «Riprendi», informazioni, parole, tema scuro e testo grande.
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
async function apri(page: Page): Promise<void> {
  await page.goto(`${BASE}#/palestra`);
  await expect(page.getByTestId('pal-errore')).toBeVisible();
}
const laterale = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const parole = (page: Page) => page.evaluate(() => {
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest('.solo-lettori, svg, [aria-hidden="true"], dialog:not([open])') || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});
const salvaRun = (page: Page, runs: { game: string; cat: string; score: number; ts: string }[]) => page.evaluate((dati) => new Promise<void>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const t = r.result.transaction('runs', 'readwrite');
    dati.forEach((x, i) => t.objectStore('runs').put({ id: `00000000-0000-4000-8000-00000000000${i}`, day: x.ts.slice(0, 10), deviceId: 'prova', total: x.score, ms: 1000, end: 'errore', ...x }));
    t.oncomplete = () => { r.result.close(); ok(); };
  };
}), runs);

test.describe('palestra', () => {
  test('solo i giochi pronti, il Corso, poche parole, informazioni', async ({ page }, info) => {
    const errori = ascolta(page);
    await apri(page);
    await expect(page.getByRole('heading', { level: 1, name: 'Palestra' })).toBeVisible();
    await expect(page.getByTestId('pal-tempo')).toBeVisible();
    await expect(page.getByTestId('pal-corso')).toBeVisible();
    for (const id of ['duello', 'botta', 'maestri', 'linea']) await expect(page.getByTestId(`pal-${id}`)).toHaveCount(0);
    await expect(page.locator('.pal-giorno').getByRole('link', { name: 'Gioca' })).toBeVisible();
    const p = await parole(page);
    expect(p.length, p.join(' ')).toBeLessThanOrEqual(20);
    expect(await laterale(page)).toBeLessThanOrEqual(0);
    await info.attach('palestra', { body: await page.screenshot({ path: info.outputPath('palestra.png') }) });
    await page.getByRole('button', { name: 'Come funzionano i giochi' }).click();
    await expect(page.getByRole('dialog')).toContainText('Rispondi finché non sbagli.');
    await expect(page.getByRole('dialog')).not.toContainText('Stesse posizioni, via link.');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect(errori).toEqual([]);
  });

  test('prima della data d’inizio dell’edizione la sfida del giorno non compare', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-20T12:00:00Z'));
    await apri(page);
    await expect(page.getByTestId('pal-tempo')).toBeVisible();
    await expect(page.locator('.pal-giorno')).toHaveCount(0);
  });

  test('nella versione pubblicata un Corso senza lezioni approvate non compare', async ({ page }) => {
    const manifest = await (await page.request.get(`${BASE}data/manifest.json`)).json() as { files: { path: string }[] };
    test.skip(manifest.files.some((f) => f.path === 'corso.json.gz'), 'ci sono lezioni approvate');
    await page.addInitScript(() => localStorage.setItem('scacchi-aperture:corso-solo-approvate', '1'));
    await apri(page);
    await expect(page.getByTestId('pal-tempo')).toBeVisible();
    await expect(page.getByTestId('pal-corso')).toHaveCount(0);
  });

  test('record: quello della categoria dell’ultima partita; tema scuro e testo al 200%', async ({ page }, info) => {
    const errori = ascolta(page);
    await apri(page);
    await salvaRun(page, [
      { game: 'errore', cat: 'errore:aaa', score: 30, ts: '2026-01-01T10:00:00.000Z' },
      { game: 'errore', cat: 'errore:bbb', score: 14, ts: '2026-01-02T10:00:00.000Z' },
      { game: 'errore', cat: 'errore:bbb', score: 9, ts: '2026-01-03T10:00:00.000Z' },
    ]);
    await page.reload();
    await expect(page.getByRole('link', { name: 'Fino all’errore, record 14' })).toBeVisible();
    await page.emulateMedia({ colorScheme: 'dark' });
    await info.attach('scuro', { body: await page.screenshot({ path: info.outputPath('palestra-scuro.png') }) });
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    expect(await laterale(page)).toBeLessThanOrEqual(0);
    for (const id of ['errore', 'tempo', 'corso']) {
      const box = (await page.getByTestId(`pal-${id}`).boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
    expect(errori).toEqual([]);
  });
});
