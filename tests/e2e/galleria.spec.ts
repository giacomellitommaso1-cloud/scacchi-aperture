// Componenti dell'hub (H20, H21) nella galleria `?dev=galleria`, presente solo nella build di prova.
import { expect, test, type Page } from './csp';

const BASE = '/scacchi-aperture/';
const GALLERIA = `${BASE}?dev=galleria`;

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

async function apri(page: Page, parametri = '') {
  await page.goto(GALLERIA + parametri);
  await expect(page.locator('[data-sezione="Icone"]')).toBeVisible({ timeout: 20_000 });
  await page.evaluate(() => document.fonts.ready);
}

/** Vuoto se la pagina non scorre di lato; se no, la larghezza e chi sporge. */
const sporge = (page: Page) => page.evaluate(() => {
  const w = window.innerWidth;
  if (document.documentElement.scrollWidth <= w) return '';
  const chi = [...document.querySelectorAll('main *')]
    .filter((e) => e.getBoundingClientRect().right > w + 0.5 && !e.closest('.striscia'))
    .slice(0, 5)
    .map((e) => `${e.tagName}.${e.getAttribute('class')} ${Math.round(e.getBoundingClientRect().right)}`);
  return `${document.documentElement.scrollWidth} su ${w}: ${chi.join(', ')}`;
});

test.describe('componenti dell’hub', () => {
  test('ogni raccolta e tema: nessun errore e nessuno scorrimento orizzontale', async ({ page }) => {
    const errori = ascolta(page);
    for (const colori of ['registro', 'circolo', 'legno', 'contrasto']) {
      for (const tema of ['chiaro', 'scuro']) {
        await apri(page, `&colori=${colori}&tema=${tema}`);
        await expect.poll(() => sporge(page), { message: `${colori} ${tema}` }).toBe('');
      }
    }
    expect(errori).toEqual([]);
  });

  test('testo al 200% in italiano e inglese: la pagina non scorre di lato', async ({ page }) => {
    for (const lingua of ['it', 'en']) {
      await apri(page, `&lingua=${lingua}`);
      await page.addStyleTag({ content: 'html { font-size: 200%; }' });
      // La scacchiera si rimisura un attimo dopo il cambio di misura del testo.
      await expect.poll(() => sporge(page), { message: lingua }).toBe('');
    }
  });

  test('ogni comando ha un tocco di almeno 44 px e un nome', async ({ page }) => {
    await apri(page);
    const piccoli = await page.evaluate(() => {
      const fuori: string[] = [];
      for (const e of document.querySelectorAll<HTMLElement>('main button, main a[href], main [role="slider"], main label.scheda-anteprima')) {
        if (!e.checkVisibility() || e.closest('.scacchiera, .solo-lettori')) continue;
        const r = e.getBoundingClientRect();
        const nome = e.getAttribute('aria-label') ?? e.textContent?.trim();
        if (r.width < 43.5 || r.height < 43.5 || !nome) fuori.push(`${e.className} ${nome} ${r.width}x${r.height}`);
      }
      return fuori;
    });
    expect(piccoli).toEqual([]);
  });

  test('«Di più» e «Approfondisci»: si apre, si approfondisce, Esc chiude e il fuoco torna', async ({ page }) => {
    await apri(page);
    const diPiu = page.getByRole('button', { name: 'Di più' }).first();
    await diPiu.focus();
    await page.keyboard.press('Enter');
    const approfondisci = page.locator('.spiega-oltre');
    await expect(approfondisci).toBeVisible();
    await approfondisci.click();
    await expect(page.locator('.spiega-fondo')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.locator('.spiega-testo')).toHaveCount(0);
    await expect(diPiu).toBeFocused();
  });

  test('movimento ridotto: il timbro non si anima', async ({ page }) => {
    await apri(page, '&movimento=ridotto');
    expect(await page.locator('.timbro').first().evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
  });

  test('il grafico si comanda con le frecce', async ({ page }) => {
    await apri(page);
    const grafico = page.locator('.grafico');
    await grafico.focus();
    await page.keyboard.press('Home');
    await expect(grafico).toHaveAttribute('aria-valuenow', '1');
    await page.keyboard.press('ArrowRight');
    await expect(grafico).toHaveAttribute('aria-valuenow', '2');
  });
});

test.describe('lingua', () => {
  for (const lingua of ['it', 'en']) {
    test(`si scarica solo la lingua scelta (${lingua})`, async ({ page }) => {
      const pezzi: string[] = [];
      // Il service worker precarica tutto: qui contano le richieste della pagina.
      page.on('request', (r) => { if (!r.serviceWorker() && /\/assets\/(it|en)-[^/]+\.js$/.test(r.url())) pezzi.push(r.url().split('/').pop()!.slice(0, 2)); });
      await page.addInitScript((l) => localStorage.setItem('scacchi-aperture:lingua', l), lingua);
      await page.goto(BASE);
      // `<html lang="it">` c'è già nella pagina: che i testi siano arrivati lo dice una parola scritta.
      await expect(page.getByRole('link', { name: lingua === 'it' ? 'Skip to content' : 'Salta al contenuto' })).toHaveCount(0);
      await expect(page.getByRole('link', { name: lingua === 'it' ? 'Salta al contenuto' : 'Skip to content' })).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute('lang', lingua);
      // L'italiano sta nel pezzo iniziale (è la riserva): a parte si scarica solo l'inglese, se scelto.
      expect([...new Set(pezzi)]).toEqual(lingua === 'it' ? [] : ['en']);
    });
  }
});

test.describe('riserva della lingua', () => {
  test.use({ serviceWorkers: 'block' });

  test('il pezzo dell’inglese non arriva: testi italiani e una ricarica sola', async ({ page }) => {
    let aperture = 0;
    page.on('request', (r) => { if (r.isNavigationRequest()) aperture++; });
    await page.context().route(/\/assets\/en-[^/]+\.js$/, (r) => r.abort());
    await page.addInitScript(() => localStorage.setItem('scacchi-aperture:lingua', 'en'));
    await page.goto(BASE);
    await expect.poll(() => aperture).toBe(2);
    await expect(page.getByRole('link', { name: 'Salta al contenuto' })).toHaveCount(1);
    await page.waitForTimeout(1500);
    expect(aperture).toBe(2);
  });
});

test('i colori scelti valgono prima del JavaScript', async ({ page }) => {
  await page.route(/\.js$/, (r) => r.abort());
  await page.addInitScript(() => { localStorage.setItem('scacchi-aperture:colori', 'legno'); localStorage.setItem('scacchi-aperture:tema', 'scuro'); });
  await page.goto(BASE);
  await expect(page.locator('#app')).toBeEmpty();
  await expect(page.locator('html')).toHaveAttribute('data-colori', 'legno');
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'scuro');
});

test.describe('revisione della base grafica', () => {
  test.use({ serviceWorkers: 'block' });

  test('movimento ridotto del sistema: i pulsanti premuti non si rimpiccioliscono', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await apri(page);
    for (const sel of ['[data-sezione="Pulsanti e fila"] .pulsante-primario', '.titolo-pagina .pulsante-icona']) {
      const b = page.locator(sel).first();
      await b.scrollIntoViewIfNeeded();
      await b.hover();
      await page.mouse.down();
      expect(await b.evaluate((e) => [e.matches(':active'), getComputedStyle(e).transform]), sel).toEqual([true, 'none']);
      await page.mouse.up();
    }
  });

  test('a 320 px: niente scorrimento di lato; la frase tagliata si legge intera nel foglio, senza foglio non si taglia', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await apri(page);
    await expect.poll(() => sporge(page)).toBe('');
    const tagliata = (e: Element) => e.scrollHeight > e.clientHeight + 1;
    const lunghe = page.locator('.frase-maestro', { hasText: 'Frase di prova molto lunga' });
    expect(await lunghe.nth(0).locator('.frase-testo').evaluate(tagliata)).toBe(true);
    expect(await lunghe.nth(1).locator('.frase-testo').evaluate(tagliata)).toBe(false);
    const frase = (await lunghe.nth(0).locator('.frase-testo').textContent())!;
    await lunghe.nth(0).getByRole('button', { name: 'Di più' }).click();
    const intera = page.locator('.spiega-frase');
    await expect(intera).toHaveText(frase.trim());
    expect(await intera.evaluate(tagliata)).toBe(false);
  });

  for (const [nome, misura] of [['telefono', { width: 390, height: 844 }], ['tablet orizzontale', { width: 1180, height: 820 }]] as const) {
    test(`Indietro chiude la spiegazione una volta sola (${nome})`, async ({ page }) => {
      await page.setViewportSize(misura);
      await page.goto(BASE); // la pagina prima: un Indietro di troppo ci tornerebbe
      await apri(page);
      const diPiu = page.getByRole('button', { name: 'Di più' }).first();
      await diPiu.click();
      await expect(page.locator('.spiega-testo')).toBeVisible();
      await page.goBack();
      await expect(page.locator('.spiega-testo')).toHaveCount(0);
      await expect(page).toHaveURL(/dev=galleria/);
      await diPiu.click();
      await page.locator('.spiega-testo').press('Escape');
      await expect(page.locator('.spiega-testo')).toHaveCount(0);
      // Chiusa con Esc non resta una voce in più: il prossimo Indietro lascia la galleria.
      await page.goBack();
      await expect(page).not.toHaveURL(/dev=galleria/);
    });

    test(`cambio di spiegazione con «Approfondisci» aperto: torna la base (${nome})`, async ({ page }) => {
      await page.setViewportSize(misura);
      await apri(page);
      await page.getByRole('button', { name: 'Di più' }).first().click();
      await page.locator('.spiega-oltre').click();
      await expect(page.locator('.spiega-fondo')).toBeVisible();
      // Sul telefono il foglio copre la pagina: il cambio arriva da sotto, come da un aggiornamento dei dati.
      await page.locator('.galleria-cambia').evaluate((e: HTMLButtonElement) => e.click());
      await expect(page.locator('.spiega-testo')).toContainText('la spiegazione è cambiata');
      await expect(page.locator('.spiega-testo')).not.toContainText('Spiegazione non disponibile');
    });
  }
});
