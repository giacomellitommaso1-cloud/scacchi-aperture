import { expect, test, type Page } from './csp';
import { inInglese } from './lingua';
import { saltaPrimoAvvio } from './salta-primo-avvio';

// Personalizza e Aspetto (H25): riquadri, ordine, aspetto, maestro, persistenza e tastiera.
const BASE = '/scacchi-aperture/';
const PERS = `${BASE}#/personalizza`;

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const senzaScorrimento = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
const titolo = (page: Page, nome: string) => page.getByRole('heading', { level: 1, name: nome, exact: true });
const casella = (page: Page, nome: string) => page.getByRole('main').getByRole('switch', { name: nome, exact: true });
const radio = (page: Page, gruppo: string, nome: string) => page.getByRole('radiogroup', { name: gruppo, exact: true }).getByRole('radio', { name: nome, exact: true });
/** Pulsanti di scelta nascosti sotto la loro scheda. */
const scheda = (page: Page, gruppo: string, nome: string) => page.getByRole('radiogroup', { name: gruppo }).locator('label').filter({ hasText: nome });

async function profilo(page: Page): Promise<Record<string, unknown> | undefined> {
  return page.evaluate(() => new Promise<Record<string, unknown> | undefined>((ok, ko) => {
    const r = indexedDB.open('scacchi-aperture');
    r.onerror = () => ko(r.error);
    r.onsuccess = () => {
      const g = r.result.transaction('profile').objectStore('profile').get('profile');
      g.onsuccess = () => { r.result.close(); ok(g.result); };
      g.onerror = () => ko(g.error);
    };
  }));
}
/** Aggiunge al profilo preferenze e riquadri che questa versione non conosce. */
async function aggiungiIgnote(page: Page) {
  await page.evaluate(() => new Promise<void>((ok) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const ts = new Date().toISOString();
      const t = a.result.transaction('profile', 'readwrite');
      const s = t.objectStore('profile');
      const g = s.get('profile');
      g.onsuccess = () => s.put({ createdAt: ts, deleted: false, ...g.result, id: 'profile', updatedAt: ts, prefs: { ...g.result?.prefs, futura: 'si' }, oggi: [{ id: 'domani', on: true }] });
      t.oncomplete = () => { a.result.close(); ok(); };
    };
  }));
  await page.reload();
}

async function apri(page: Page, dove = '', nome = 'Personalizza') {
  await saltaPrimoAvvio(page);
  await page.goto(`${PERS}${dove}`);
  await expect(titolo(page, nome)).toBeVisible();
}

/** Parole visibili con almeno una lettera, come in Oggi (DESIGN_V3 4.0); le mosse non contano. */
const parole = (page: Page) => page.evaluate(() => {
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest('.solo-lettori, .mossa-san, svg, nav, [inert]') || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});
async function entroIlTetto(page: Page) {
  const p = await parole(page);
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(25);
}

test('i riquadri si accendono e si spengono: diventa «Mia», Oggi li mostra, la ricarica li ricorda', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page);
  await expect(radio(page, 'Modello', 'Pulita')).toHaveAttribute('aria-checked', 'true');
  await expect(casella(page, 'Punti')).toHaveAttribute('aria-checked', 'false');
  await casella(page, 'Punti').click();
  await expect(radio(page, 'Modello', 'Mia')).toHaveAttribute('aria-checked', 'true');
  await expect(casella(page, 'Punti')).toHaveAttribute('aria-checked', 'true');
  await expect.poll(() => profilo(page).then((p) => p?.prefs)).toMatchObject({ oggi: 'mia' });
  await page.reload();
  await expect(casella(page, 'Punti')).toHaveAttribute('aria-checked', 'true');

  // Passare a un modello non perde «Mia».
  await radio(page, 'Modello', 'Completa').click();
  await expect(casella(page, 'Sfida')).toHaveAttribute('aria-checked', 'true');
  await radio(page, 'Modello', 'Mia').click();
  await expect(casella(page, 'Sfida')).toHaveAttribute('aria-checked', 'false');
  await expect(casella(page, 'Punti')).toHaveAttribute('aria-checked', 'true');

  await page.getByRole('button', { name: 'Altri' }).click();
  const programma = casella(page, 'Programma');
  await expect(programma).toHaveAttribute('aria-disabled', 'true');
  await programma.click({ force: true });
  await expect(programma).toHaveAttribute('aria-checked', 'true');
  await senzaScorrimento(page);

  await page.goto(`${BASE}#/oggi`);
  await expect(page.locator('main .riquadro')).toHaveCount(1);
  await expect(page.locator('main .riquadro')).toContainText('Punti');
  expect(errori).toEqual([]);
});

test('parole entro il tetto, anche in inglese', async ({ page }) => {
  await apri(page);
  await entroIlTetto(page);
  await page.goto(`${PERS}/aspetto`);
  await expect(titolo(page, 'Aspetto')).toBeVisible();
  await entroIlTetto(page);
  await inInglese(page);
  await expect(titolo(page, 'Appearance')).toBeVisible();
  await entroIlTetto(page);
  await page.goto(PERS);
  await expect(titolo(page, 'Customise')).toBeVisible();
  await entroIlTetto(page);
  await senzaScorrimento(page);
});

test('riordino da tastiera: annuncio del posto, fuoco fermo, «Ripristina», voci sconosciute conservate', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page);
  await casella(page, 'Punti').click();
  await expect.poll(() => profilo(page).then((p) => p?.prefs)).toMatchObject({ oggi: 'mia' });
  await aggiungiIgnote(page);
  await page.getByRole('link', { name: 'Ordina' }).press('Enter');
  await expect(titolo(page, 'Ordina')).toBeFocused();
  const nomi = () => page.locator('.pers-ordine-nome').allTextContents();
  // L'elenco sconosciuto ha un solo riquadro: gli altri sono in fondo, spenti, tranne il programma.
  await expect.poll(nomi).toEqual(['Programma']);
  await page.getByRole('button', { name: 'Ripristina' }).click();
  await expect.poll(nomi).toEqual(['Settimana', 'Programma']);
  await expect.poll(() => profilo(page).then((p) => (p?.oggi as { id: string }[]).map((v) => v.id))).toContain('domani');

  const su = page.getByRole('button', { name: 'Sposta su: Programma' });
  await su.focus();
  await page.keyboard.press('Enter');
  await expect.poll(nomi).toEqual(['Programma', 'Settimana']);
  await expect(page.getByRole('status').filter({ hasText: 'Programma: posto 1 di 2' })).toBeAttached();
  await expect(su).toBeFocused();
  await expect(su).toHaveAttribute('aria-disabled', 'true');
  await page.reload();
  await expect.poll(nomi).toEqual(['Programma', 'Settimana']);
  await expect.poll(() => profilo(page).then((p) => p?.prefs)).toMatchObject({ oggi: 'mia', futura: 'si' });

  await page.getByRole('link', { name: 'Fatto' }).press('Enter');
  await expect(titolo(page, 'Personalizza')).toBeFocused();
  await page.goto(`${BASE}#/oggi`);
  const ordine = () => page.locator('.oggi [data-testid="oggi-piano"], .oggi .settimana').evaluateAll((l) => l.map((e) => (e.classList.contains('settimana') ? 'settimana' : 'programma')));
  if (page.viewportSize()!.width < 1024) await expect.poll(ordine).toEqual(['programma', 'settimana']);
  expect(errori).toEqual([]);
});

test('aspetto: si applica subito e resta; tastiera', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page, '/aspetto', 'Aspetto');
  await scheda(page, 'Colori', 'Legno').click();
  await expect(page.locator('html')).toHaveAttribute('data-colori', 'legno');
  await radio(page, 'Luce', 'Scuro').click();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'scuro');
  await scheda(page, 'Maestro', 'Ada').click();
  await radio(page, 'Posto del maestro', 'In basso').click();
  // Solo tastiera: le frecce sul segmentato e sulle schede.
  await radio(page, 'Notazione', 'Figurine').focus();
  await page.keyboard.press('ArrowRight');
  await expect(radio(page, 'Notazione', 'Lettere')).toHaveAttribute('aria-checked', 'true');
  await page.getByRole('radio', { name: 'Ada' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Bruno' })).toBeChecked();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Tasso' })).toBeChecked();
  await expect.poll(() => profilo(page)).toMatchObject({ theme: 'scuro', notation: 'lettere', prefs: { colori: 'legno', maestro: 'tasso', allenamento: 'maestro-sotto' } });
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-colori', 'legno');
  await expect(radio(page, 'Luce', 'Scuro')).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByRole('radio', { name: 'Tasso' })).toBeChecked();
  await expect(radio(page, 'Posto del maestro', 'In basso')).toHaveAttribute('aria-checked', 'true');
  await expect(radio(page, 'Notazione', 'Lettere')).toHaveAttribute('aria-checked', 'true');
  // Il saluto di Oggi è quello del maestro scelto.
  await page.goto(`${BASE}#/oggi`);
  await expect(page.locator('.og-saluto .maestro-volto-tasso')).toBeVisible();
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('backup: su un altro dispositivo tornano aspetto, riquadri e voci sconosciute', async ({ page, browser }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  await apri(page, '/aspetto', 'Aspetto');
  await scheda(page, 'Colori', 'Circolo').click();
  await scheda(page, 'Maestro', 'Ada').click();
  await page.goto(PERS);
  await casella(page, 'Linee').click();
  await expect.poll(() => profilo(page).then((p) => p?.prefs)).toMatchObject({ colori: 'circolo', maestro: 'ada', oggi: 'mia' });
  await aggiungiIgnote(page);
  await casella(page, 'Da rivedere').click();
  await expect.poll(() => profilo(page).then((p) => (p?.oggi as { id: string; on: boolean }[]).find((v) => v.id === 'rivedere')?.on)).toBe(true);
  const prima = await profilo(page);
  await page.goto(`${BASE}#/impostazioni/backup`);
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Esporta', exact: true }).click()]);

  const altro = await browser.newContext({ viewport: page.viewportSize(), locale: 'it-IT' });
  const nuova = await altro.newPage();
  await saltaPrimoAvvio(nuova);
  await nuova.goto(`${BASE}#/impostazioni/backup`);
  await nuova.locator('input[type=file]').setInputFiles((await file.path())!);
  await nuova.getByRole('alertdialog', { name: 'Importare questo backup?' }).getByRole('button', { name: 'Importa' }).click();
  await expect(nuova.getByText('Backup importato', { exact: true })).toBeVisible();
  await expect(nuova.locator('html')).toHaveAttribute('data-colori', 'circolo');
  const dopo = await profilo(nuova);
  expect(dopo?.prefs).toEqual(prima?.prefs);
  expect(dopo?.oggi).toEqual(prima?.oggi);
  await altro.close();
});

test('salvataggio non riuscito: lo dice e la scelta vale per la visita', async ({ page }) => {
  await apri(page, '/aspetto', 'Aspetto');
  await page.evaluate(() => { IDBObjectStore.prototype.put = () => { throw new Error('pieno'); }; });
  await scheda(page, 'Colori', 'Legno').click();
  await expect(page.locator('.voci-errore')).toContainText('Non sono riuscito a salvare');
  await expect(page.locator('html')).toHaveAttribute('data-colori', 'legno');
});

test('anteprima: un foglio sotto i 1024 px, a destra sul PC; non si tocca', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page);
  await radio(page, 'Modello', 'Completa').click();
  const largo = page.viewportSize()!.width >= 1024;
  const apre = page.getByRole('button', { name: 'Anteprima' });
  if (largo) await expect(apre).toHaveCount(0);
  else await apre.click();
  const finta = page.getByTestId('anteprima');
  await expect(finta.locator('.riquadro')).toHaveCount(7);
  await expect(finta).toHaveAttribute('inert', /.*/);
  if (!largo) {
    await page.keyboard.press('Escape');
    await expect(finta).toHaveCount(0);
  }
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('testo al 200% e tocchi da 44 px: niente scorrimento di lato', async ({ page }) => {
  await saltaPrimoAvvio(page);
  for (const [dove, nome] of [['personalizza', 'Personalizza'], ['personalizza/ordina', 'Ordina'], ['personalizza/aspetto', 'Aspetto'], ['impostazioni', 'Impostazioni']] as const) {
    await page.goto(`${BASE}#/${dove}`);
    await expect(titolo(page, nome)).toBeVisible();
    const piccoli = await page.locator('main :is(a, button, label:has(input[type=radio]))').evaluateAll((l) => l
      .filter((e) => e.checkVisibility())
      .map((e) => ({ t: e.textContent || e.getAttribute('aria-label'), r: e.getBoundingClientRect() }))
      .filter((x) => x.r.height < 44 || x.r.width < 44).map((x) => x.t));
    expect(piccoli, dove).toEqual([]);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await senzaScorrimento(page);
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
  }
});
