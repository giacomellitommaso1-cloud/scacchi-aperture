import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROTTE } from '../../src/app/router';
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

// Content-Security-Policy (A2, SPEC_ANALISI 1.5): zero violazioni in ogni rotta, nel primo avvio, nel service worker
// (installazione, aggiornamento, offline), nei backup (blob), nel tema e con domini non previsti bloccati.
// Il controllo vero sta nel fixture di ./csp (vale per tutta la suite): qui si ripete in modo esplicito dove conta.
// Nessuna chiamata vera a siti esterni: il fixture le intercetta e le blocca.

const BASE = '/scacchi-aperture/';
const META_CSP = 'meta[http-equiv="Content-Security-Policy"]';

async function aspettaPrecache(page: Page): Promise<void> {
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 30_000 }).toBe(true);
  await expect
    .poll(
      () =>
        page.evaluate(async () => {
          let n = 0;
          for (const nome of (await caches.keys()).filter((k) => k.includes('precache'))) n += (await (await caches.open(nome)).keys()).length;
          return n;
        }),
      { timeout: 60_000, intervals: [500] },
    )
    .toBeGreaterThan(100);
}

test('ogni prova passa dal controllo CSP (nessun import diretto di @playwright/test)', () => {
  const cartella = fileURLToPath(new URL('.', import.meta.url));
  const fuori = readdirSync(cartella)
    .filter((f) => f.endsWith('.ts') && f !== 'csp.ts')
    .filter((f) => /from ['"]@playwright\/test['"]/.test(readFileSync(join(cartella, f), 'utf8')));
  expect(fuori).toEqual([]);
});

test.describe('ogni rotta', () => {
  test.beforeEach(({ page }) => saltaPrimoAvvio(page));
  for (const rotta of ROTTE) {
    test(`#/${rotta}: carica senza violazioni`, async ({ page, controlloCsp }) => {
      await page.goto(`${BASE}#/${rotta}`);
      await expect(page.locator('.guscio')).toBeVisible();
      await expect(page.locator(META_CSP)).toHaveCount(1);
      expect(controlloCsp.violazioni).toEqual([]);
    });
  }
});

test('primo avvio senza salto: nessuna violazione', async ({ page, controlloCsp }) => {
  await page.goto(BASE);
  await expect(page.locator('.guscio-primo-avvio')).toBeVisible();
  expect(controlloCsp.violazioni).toEqual([]);
});

test.describe('service worker', () => {
  test.beforeEach(({ page }) => saltaPrimoAvvio(page));

  test('primo avvio: precache completa senza violazioni', async ({ page, controlloCsp }) => {
    await page.goto(BASE);
    await aspettaPrecache(page);
    expect(controlloCsp.violazioni).toEqual([]);
  });

  test('aggiornamento: una versione nuova in attesa, «Aggiorna» senza violazioni', async ({ page, controlloCsp }) => {
    await page.goto(BASE);
    await aspettaPrecache(page);
    // Il browser installa una seconda copia del service worker (URL con `?v=2`, stesso codice): così la versione nuova
    // resta in attesa come in un vero aggiornamento. Le richieste che il browser fa da solo per il service worker non
    // passano dal fixture, quindi non si può cambiare `sw.js` con `page.route`.
    await page.evaluate(() => navigator.serviceWorker.register('/scacchi-aperture/sw.js?v=2', { scope: '/scacchi-aperture/' }));
    await expect(page.getByText('Nuova versione pronta')).toBeVisible({ timeout: 30_000 });
    await page.getByRole('button', { name: 'Aggiorna' }).click();
    await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller?.scriptURL ?? ''), { timeout: 30_000 }).toContain('sw.js?v=2');
    await expect(page.locator('.guscio')).toBeVisible();
    expect(controlloCsp.violazioni).toEqual([]);
  });

  test('offline: si riapre dalla cache con la stessa politica', async ({ page, context, controlloCsp }) => {
    await page.goto(BASE);
    await aspettaPrecache(page);
    await context.setOffline(true);
    try {
      await page.reload();
      await expect(page.locator('.guscio')).toBeVisible();
      await expect(page.locator(META_CSP)).toHaveCount(1);
      await page.goto(`${BASE}#/esplora`);
      await expect(page.locator('.guscio')).toBeVisible();
      expect(controlloCsp.violazioni).toEqual([]);
      expect(controlloCsp.esterne).toEqual([]);
    } finally {
      await context.setOffline(false);
    }
  });
});

test('tema salvato e stili in linea: nessuna violazione', async ({ page, controlloCsp }) => {
  await saltaPrimoAvvio(page);
  // Il tema si sceglie nelle impostazioni (profilo e `localStorage`): il profilo vince su ciò che è rimasto fuori.
  await page.goto(`${BASE}#/personalizza/aspetto`);
  await page.getByRole('radio', { name: 'Scuro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'scuro');
  await page.goto(`${BASE}#/oggi`);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'scuro');
  await expect(page.locator('.guscio')).toBeVisible();
  expect(controlloCsp.violazioni).toEqual([]);
});

test('backup: esportazione (blob) e importazione senza violazioni', async ({ page, controlloCsp }) => {
  await saltaPrimoAvvio(page);
  await page.goto(`${BASE}#/impostazioni/backup`);
  await expect(page.getByRole('heading', { level: 1, name: 'Backup' })).toBeVisible();
  const [scaricato] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Esporta', exact: true }).click()]);
  await expect(page.getByText('Backup salvato', { exact: true })).toBeVisible();
  const percorso = await scaricato.path();
  await page.locator('input[type=file]').setInputFiles(percorso);
  const d = page.getByRole('alertdialog', { name: 'Importare questo backup?' });
  await expect(d).toBeVisible();
  await d.getByRole('button', { name: 'Importa' }).click();
  await expect(page.getByText('Backup importato', { exact: true })).toBeVisible();
  expect(controlloCsp.violazioni).toEqual([]);
});

test.describe('politica: cosa blocca', () => {
  test.beforeEach(({ page }) => saltaPrimoAvvio(page));

  test('dominio non previsto: la richiesta è bloccata e non esce dal browser', async ({ page, controlloCsp }, info) => {
    info.annotations.push({ type: 'csp-attesa', description: 'explorer.lichess.ovh' });
    await page.goto(BASE);
    const esito = await page.evaluate(async () => {
      try {
        await fetch('https://explorer.lichess.ovh/lichess?variant=standard&fen=start');
        return 'consentita';
      } catch (e) {
        return `bloccata: ${(e as Error).name}`;
      }
    });
    expect(esito).toMatch(/^bloccata/);
    await expect.poll(() => controlloCsp.violazioni.some((v) => v.includes('explorer.lichess.ovh'))).toBe(true);
    expect(controlloCsp.esterne.filter((u) => u.includes('explorer.lichess.ovh'))).toEqual([]);
  });

  test('dominio previsto (lichess.org): non è bloccato dalla CSP; la richiesta arriva all\'intercettazione', async ({ page, controlloCsp }) => {
    await page.goto(BASE);
    const esito = await page.evaluate(async () => {
      try {
        await fetch('https://lichess.org/api/status');
        return 'consentita';
      } catch (e) {
        return `non riuscita: ${(e as Error).name}`;
      }
    });
    // Il fixture risponde con un errore di rete: la richiesta è arrivata fino al punto di intercettazione.
    expect(esito).toMatch(/^non riuscita/);
    expect(controlloCsp.esterne.some((u) => u.startsWith('https://lichess.org/'))).toBe(true);
    expect(controlloCsp.violazioni).toEqual([]);
  });

  test('script inline senza hash: bloccato', async ({ page, controlloCsp }, info) => {
    info.annotations.push({ type: 'csp-attesa', description: 'inline script' });
    await page.goto(BASE);
    await page.evaluate(() => {
      const s = document.createElement('script');
      s.textContent = 'window.__inline_eseguito = true';
      document.head.appendChild(s);
    });
    await expect.poll(() => controlloCsp.violazioni.some((v) => v.includes('inline script'))).toBe(true);
    expect(await page.evaluate(() => (window as unknown as { __inline_eseguito?: boolean }).__inline_eseguito ?? false)).toBe(false);
  });
});

// Limite misurato (SPEC_ANALISI 1.5): il <meta> non limita le richieste di un Worker creato dalla pagina. Il Worker
// prova un dominio non previsto e, come controllo, uno previsto che deve arrivare all'intercettazione. La prova passa
// solo se il limite c'è ancora: se un browser futuro lo copre, la prova fallisce e va rivista la politica (DECISIONS).
test('limite misurato: il meta non copre un Worker creato dalla pagina', async ({ page, controlloCsp }, info) => {
  info.annotations.push({ type: 'csp-attesa', description: 'explorer.lichess.ovh' });
  await page.route(`**${BASE}csp-prova-worker.js`, (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: [
        "const prova = (u) => fetch(u).then(() => 'consentita', (e) => 'errore ' + e.name);",
        "Promise.all([prova('https://explorer.lichess.ovh/prova'), prova('https://lichess.org/api/status')])",
        "  .then(([a, b]) => postMessage({ nonPrevisto: a, previsto: b }));",
      ].join('\n'),
    }),
  );
  await page.goto(BASE);
  const esito = await page.evaluate(
    () =>
      new Promise<unknown>((risolvi) => {
        const w = new Worker(`${location.pathname.replace(/[^/]*$/, '')}csp-prova-worker.js`);
        w.onmessage = (m) => risolvi(m.data);
        setTimeout(() => risolvi('nessuna risposta'), 15_000);
      }),
  );
  const arrivataNonPrevisto = controlloCsp.esterne.some((u) => u.includes('explorer.lichess.ovh'));
  const arrivataPrevisto = controlloCsp.esterne.some((u) => u.startsWith('https://lichess.org/'));
  await info.attach('esito-worker.txt', {
    body: `esito=${JSON.stringify(esito)}\narrivata_alla_rete_non_previsto=${arrivataNonPrevisto}\narrivata_previsto=${arrivataPrevisto}`,
  });
  expect(esito, 'il Worker non ha risposto').not.toBe('nessuna risposta');
  expect(arrivataPrevisto, 'controllo: le richieste del Worker si intercettano').toBe(true);
  expect(arrivataNonPrevisto, 'il meta copre ora il Worker: rivedere la politica').toBe(true);
});
