import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { expect, test, type Locator, type Page } from './csp';
import { senzaScorrimentoDiLato, testoDoppio } from './allenare';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
interface Apertura { id: string; eco: string; name: string; nameIt?: string; family: string; key: string; firstMove: string; uci: string[]; pop?: number[] }
// I dati si rigenerano: tutto ciò che il test si aspetta si ricava dagli stessi file che l'app legge.
const leggi = <T>(file: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${file}`)).toString()) as T;
const APERTURE = leggi<{ openings: Apertura[] }>('openings.json.gz').openings;
const SCHEDE = leggi<{ plans: { key: string; castling: object | null }[] }>('piani.json.gz').plans;
const PIANI = new Set(SCHEDE.map((p) => p.key));
// L'elenco ha una riga per nome (la linea più corta); le altre linee stanno sotto «+N linee».
const chiave = (a: Apertura) => `${a.nameIt ?? ''}|${a.name}`;
const righe = (l: Apertura[]) => new Set(l.map(chiave)).size;
const TRADOTTA = APERTURE.find((a) => a.nameIt && a.nameIt !== a.name && APERTURE.every((b) => chiave(b) !== chiave(a) || b === a))!;
const CON_PIANO = APERTURE.find((a) => PIANI.has(a.key));
const PARZIALI = new Set(SCHEDE.filter((p) => p.castling === null).map((p) => p.key));
const CON_PARZIALE = APERTURE.find((a) => PARZIALI.has(a.key));
const SENZA_PIANO = APERTURE.find((a) => !PIANI.has(a.key))!;
const NON_DISPONIBILE = 'Scheda non ancora disponibile per questa apertura';
/** La regola dei nomi (V2-034): senza nome italiano della variante, famiglia italiana e variante originale. */
function nome(a: { name: string; nameIt?: string; family: string }): string {
  const famiglia = APERTURE.find((b) => b.nameIt && b.name === b.family && b.family === a.family)?.nameIt;
  return a.nameIt ?? (famiglia ? `${famiglia}: ${a.name.slice(a.family.length).replace(/^[:,]\s*/, '')}` : a.name);
}

test.use({ serviceWorkers: 'block' }); // così gli errori di rete si possono provocare
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const senzaScorrimento = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
const voci = (page: Page) => page.locator('.espl-voce');
const campo = (page: Page) => page.getByRole('searchbox', { name: 'Cerca un’apertura' });
const titolo = (page: Page) => page.locator('#titolo-pagina');
const scacchieraPronta = (page: Page) => expect(page.locator('.scacchiera-radice[data-pronta="si"]').first()).toBeVisible();
async function vaiAElenco(page: Page) {
  await page.goto(`${BASE}#/esplora`);
  await expect(voci(page).first()).toBeVisible();
}
/** Su PC il primo clic mostra l'anteprima e «Apri» apre la scheda; altrove basta il tocco. */
async function apri(page: Page, id: string) {
  await page.locator(`.espl-voce[data-id="${id}"]`).click();
  if (!page.url().includes(id)) await page.getByTestId('espl-apri').click();
  await expect(page).toHaveURL(new RegExp(`#/esplora/${id}$`));
}
/** Il riquadro dopo lo scorrimento, quando non si muove più: le voci entrate nello schermo prendono l'altezza vera. */
async function riquadroFermo(b: Locator) {
  let prima = '';
  await expect.poll(async () => {
    await b.scrollIntoViewIfNeeded();
    await b.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const ora = JSON.stringify(await b.boundingBox());
    const fermo = ora === prima;
    prima = ora;
    return fermo;
  }).toBe(true);
  return (await b.boundingBox())!;
}
const contoAtteso = (n: number) => (n === 1 ? '1 apertura' : `${n} aperture`);

/** Mette l'inglese nel profilo (e la copia in `localStorage` che serve al primo disegno), poi ricarica. */
async function inInglese(page: Page) {
  await page.evaluate(() => new Promise<void>((ok) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const ts = new Date().toISOString();
      const t = a.result.transaction('profile', 'readwrite');
      const s = t.objectStore('profile');
      const g = s.get('profile');
      g.onsuccess = () => s.put({ createdAt: ts, deleted: false, ...g.result, id: 'profile', updatedAt: ts, prefs: { ...g.result?.prefs, lingua: 'en' } });
      t.oncomplete = () => { a.result.close(); ok(); };
    };
    localStorage.setItem('scacchi-aperture:lingua', 'en');
  }));
  await page.reload();
}

test('elenco a gruppi di 20, «Mostra altre» con il fuoco sulla prima voce nuova', async ({ page }) => {
  const errori = ascolta(page);
  await vaiAElenco(page);
  await expect(voci(page)).toHaveCount(20);
  await expect(page.getByTestId('espl-conto')).toHaveText(contoAtteso(righe(APERTURE)));
  await page.getByTestId('espl-altre').click();
  await expect(voci(page)).toHaveCount(40);
  await expect(voci(page).nth(20)).toBeFocused();
  await senzaScorrimento(page);
  for (const box of [await voci(page).first().boundingBox(), await page.getByTestId('espl-altre').boundingBox()]) expect(box!.height).toBeGreaterThanOrEqual(44);
  expect(errori).toEqual([]);
});

test('senza ricerca in cima ci sono le aperture più giocate', async ({ page }) => {
  // Partite di tutti i rating insieme. La riga di un nome porta alla sua linea più corta.
  const giocate = (a: (typeof APERTURE)[number]) => [a.pop ?? 0].flat().reduce((x, y) => x + y, 0);
  const piuGiocata = APERTURE.reduce((m, a) => (giocate(a) > giocate(m) ? a : m));
  const corta = APERTURE.filter((a) => chiave(a) === chiave(piuGiocata)).sort((a, b) => a.uci.length - b.uci.length)[0]!;
  await vaiAElenco(page);
  await expect(voci(page).first()).toHaveAttribute('data-id', corta.id);
  await expect(page.getByRole('link', { name: /Amar Opening|Amsterdam Attack/ })).toHaveCount(0);
});

test('ricerca: italiano, inglese, ECO, maiuscole e accenti; stato vuoto', async ({ page }) => {
  const errori = ascolta(page);
  await vaiAElenco(page);
  for (const testo of [TRADOTTA.nameIt!.toUpperCase(), TRADOTTA.name]) {
    await campo(page).fill(testo);
    const voce = page.locator(`.espl-voce[data-id="${TRADOTTA.id}"]`);
    await expect(voce).toContainText(TRADOTTA.nameIt!);
    await expect(voce.locator('[lang="en"]')).toHaveText(TRADOTTA.name);
  }
  await campo(page).fill(TRADOTTA.eco.toLowerCase());
  await expect(voci(page).first()).toBeVisible();
  const trovata = (await voci(page).first().getAttribute('data-id'))!;
  expect(APERTURE.find((a) => a.id === trovata)!.eco).toBe(TRADOTTA.eco);
  await campo(page).fill('zzzzqqq');
  await expect(voci(page)).toHaveCount(0);
  await expect(page.locator('.stato-vuoto p')).toHaveText('Nessuna apertura con questo nome.');
  await expect(page.getByTestId('espl-conto')).toHaveText('Nessuna apertura con questo nome.'); // annuncio per i lettori di schermo
  await page.getByRole('button', { name: 'Mostra tutte' }).click();
  await expect(voci(page)).toHaveCount(20);
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('ogni voce ha la miniatura e il nome; in inglese solo il nome originale', async ({ page }) => {
  const errori = ascolta(page);
  await vaiAElenco(page);
  await expect(page.locator('.espl-voce .miniatura-posizione')).toHaveCount(20);
  await expect(voci(page).first().locator('.miniatura-posizione i')).not.toHaveCount(0);
  await inInglese(page);
  await page.getByRole('searchbox', { name: 'Search for an opening' }).fill(TRADOTTA.name);
  const voce = page.locator(`.espl-voce[data-id="${TRADOTTA.id}"]`);
  await expect(voce).toContainText(TRADOTTA.name);
  await expect(voce).not.toContainText(TRADOTTA.nameIt!);
  await expect(titolo(page)).toHaveText('Explore');
  expect(errori).toEqual([]);
});

test('tornando indietro si ritrovano ricerca, voci mostrate, scorrimento e fuoco', async ({ page }) => {
  await vaiAElenco(page);
  await campo(page).fill('a');
  await page.getByTestId('espl-altre').click();
  await expect(voci(page)).toHaveCount(40);
  const id = (await voci(page).nth(35).getAttribute('data-id'))!;
  await voci(page).nth(35).scrollIntoViewIfNeeded();
  await page.waitForTimeout(450); // protezione dal doppio tocco su «Mostra altre»
  await apri(page, id);
  await page.goBack();
  await expect(voci(page)).toHaveCount(40);
  await expect(campo(page)).toHaveValue('a');
  await expect(page.locator(`.espl-voce[data-id="${id}"]`)).toBeFocused();
  await expect(page.locator(`.espl-voce[data-id="${id}"]`)).toBeInViewport();
});

test('«Indietro» prima che la scheda sia disegnata: il fuoco torna comunque sulla voce', async ({ page }) => {
  await vaiAElenco(page);
  const voce = voci(page).first(); // su PC è già quella in anteprima: un clic apre la scheda
  await campo(page).focus();
  // L'indirizzo torna all'elenco prima che arrivi `hashchange`, come succede su un dispositivo sotto sforzo.
  await voce.evaluate((a: HTMLElement) => { a.click(); window.history.replaceState(null, '', '#/esplora'); });
  await expect(voce).toBeFocused();
});

test('scheda senza «Obiettivo e piani»: avviso, miniatura, mosse, collegamento alla posizione', async ({ page }) => {
  const errori = ascolta(page);
  await page.goto(`${BASE}#/esplora/${SENZA_PIANO.id}`);
  await expect(titolo(page)).toHaveText(nome(SENZA_PIANO));
  await expect(page.locator('.espl-scheda-testa .espl-eco')).toHaveText(SENZA_PIANO.eco);
  await apriPiani(page);
  await expect(page.getByText(NON_DISPONIBILE)).toBeVisible();
  await scacchieraPronta(page);
  await senzaScorrimento(page);
  await page.getByTestId('espl-esplora').click();
  await expect(page).toHaveURL(new RegExp(`#/esplora/${SENZA_PIANO.id}/posizione$`));
  await expect(titolo(page)).toBeFocused();
  await page.getByRole('link', { name: 'Torna alla scheda' }).click();
  await apriPiani(page);
  await expect(page.getByText(NON_DISPONIBILE)).toBeVisible();
  await page.getByRole('link', { name: 'Elenco' }).click();
  await expect(voci(page).first()).toBeVisible();
  expect(errori).toEqual([]);
});

test('le mosse della scheda si scelgono: tabella su tablet e PC, fila di chip su telefono', async ({ page }) => {
  const lunga = APERTURE.find((a) => a.name.includes(':') && a.firstMove === 'e2e4')!;
  await page.goto(`${BASE}#/esplora/${lunga.id}`);
  await scacchieraPronta(page);
  const telefono = page.viewportSize()!.width < 600;
  const mosse = page.locator(telefono ? '.mosse-fila .chip' : '.mosse-cella');
  await expect(page.locator(telefono ? '.mosse-tabella' : '.mosse-fila')).toHaveCount(0);
  await mosse.first().click();
  await expect(mosse.first()).toHaveAttribute(telefono ? 'aria-pressed' : 'aria-current', telefono ? 'true' : 'step');
  for (const b of [await mosse.first().boundingBox()]) { expect(b!.height).toBeGreaterThanOrEqual(44); expect(b!.width).toBeGreaterThanOrEqual(44); }
  await senzaScorrimento(page);
});

/** «Obiettivo e piani» sta dietro il suo pulsante. */
async function apriPiani(page: Page) {
  await page.getByTestId('espl-apri-piano').click();
  return page.getByRole('region', { name: 'Obiettivo e piani' });
}

test('scheda con «Obiettivo e piani»: testo base e approfondito, linee sulla scacchiera', async ({ page }) => {
  test.skip(!CON_PIANO, 'nessuna scheda nei dati');
  const errori = ascolta(page);
  await page.goto(`${BASE}#/esplora/${CON_PIANO!.id}`);
  const pannello = await apriPiani(page);
  await expect(pannello).toBeVisible();
  await expect(page.getByText(NON_DISPONIBILE)).toHaveCount(0);
  const testo = page.locator('.spiega-testo');
  /** Foglio su telefono e tablet (si chiude scegliendo una linea), colonna aperta sul PC. */
  const apriTesto = async () => {
    if ((await testo.count()) === 0) await pannello.getByRole('button', { name: 'Di più' }).click();
    await expect(testo).toBeVisible();
    const oltre = page.getByRole('button', { name: 'Approfondisci' });
    if (await oltre.count() > 0) await oltre.click();
  };
  await apriTesto();
  // Le linee lunghe vanno a capo: nessun chip esce dal testo (dove verrebbe tagliato).
  const bordo = (await testo.boundingBox())!;
  for (const chip of await testo.locator('.chip-linea .chip-corpo').all()) {
    const b = (await chip.boundingBox())!;
    expect(b.x + b.width).toBeLessThanOrEqual(bordo.x + bordo.width);
  }
  await testo.locator('.chip-linea').first().click();
  const ripristina = page.getByTestId('espl-ripristina');
  await expect(ripristina).toBeVisible();
  // Con la linea del testo sulla scacchiera, nessuna mossa dell'apertura resta evidenziata; «Ripristina» la riporta.
  const evidenziata = page.locator('.espl-scheda-corpo .mosse-fila [aria-pressed="true"], .espl-scheda-corpo .mosse-cella[aria-current]');
  await expect(evidenziata).toHaveCount(0);
  await ripristina.click();
  await expect(evidenziata).toHaveCount(1);
  await page.locator('.mosse-fila .chip, .mosse-cella').first().click();
  await apriTesto();
  await testo.locator('.chip-linea').first().click();
  await expect(evidenziata).toHaveCount(0);
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('«+N linee» apre le altre linee con lo stesso nome, anche tornando indietro', async ({ page }) => {
  const errori = ascolta(page);
  await vaiAElenco(page);
  await campo(page).fill('siciliana chiusa');
  const bottone = page.getByRole('button', { name: /linee: Siciliana chiusa$/ });
  await expect(bottone).toHaveCount(1);
  const prima = await voci(page).count();
  await bottone.click();
  await expect(bottone).toHaveAttribute('aria-expanded', 'true');
  expect(await voci(page).count()).toBeGreaterThan(prima);
  expect((await bottone.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await senzaScorrimento(page);
  await page.waitForTimeout(450); // protezione dal doppio tocco
  const sotto = page.locator('.espl-sotto').first();
  const id = (await sotto.getAttribute('data-id'))!;
  await apri(page, id);
  await page.goBack();
  await expect(page.locator(`.espl-voce[data-id="${id}"]`)).toBeFocused();
  expect(errori).toEqual([]);
});

test('doppio tocco su «Mostra altre»: non apre una scheda', async ({ page }) => {
  await vaiAElenco(page);
  const b = page.getByTestId('espl-altre');
  const box = await riquadroFermo(b);
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  const tocca = () => (test.info().project.use.hasTouch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  await tocca();
  await tocca();
  await expect(voci(page)).toHaveCount(40);
  await page.waitForTimeout(200);
  await expect(page).toHaveURL(/#\/esplora$/);
});

test('doppio tocco su «+N linee»: resta aperto e non apre una scheda', async ({ page }) => {
  await vaiAElenco(page);
  await campo(page).fill('siciliana chiusa');
  const b = page.getByRole('button', { name: /linee: Siciliana chiusa$/ });
  const box = await riquadroFermo(b);
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  const tocca = () => (test.info().project.use.hasTouch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  await tocca();
  await tocca();
  await page.waitForTimeout(200);
  await expect(b).toHaveAttribute('aria-expanded', 'true');
  await expect(page).toHaveURL(/#\/esplora$/);
});

test('doppio tocco con un disegno lento (più lungo della protezione): non apre una scheda', async ({ page }) => {
  await vaiAElenco(page);
  const b = page.getByTestId('espl-altre');
  const box = await riquadroFermo(b);
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  const tocca = () => (test.info().project.use.hasTouch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  // Il dispositivo lento: il thread resta occupato 900 ms appena le voci nuove sono nella pagina, prima che si vedano.
  await page.evaluate(() => {
    const o = new MutationObserver(() => {
      if (document.querySelectorAll('.espl-voce').length <= 20) return;
      o.disconnect();
      const fine = performance.now() + 900;
      while (performance.now() < fine) { /* occupato */ }
    });
    o.observe(document.body, { childList: true, subtree: true });
  });
  await tocca();
  await tocca();
  await expect(voci(page)).toHaveCount(40);
  await page.waitForTimeout(200);
  await expect(page).toHaveURL(/#\/esplora$/);
});

test('«Elenco» non aggiunge voci alla cronologia: Indietro non torna alla scheda', async ({ page }) => {
  await page.goto(`${BASE}#/oggi`);
  await page.evaluate(() => { window.location.hash = '#/esplora'; });
  await expect(voci(page).first()).toBeVisible();
  const id = (await voci(page).first().getAttribute('data-id'))!;
  await apri(page, id);
  await page.getByRole('link', { name: 'Elenco' }).click();
  await expect(page).toHaveURL(/#\/esplora$/);
  await page.goBack();
  await expect(page).toHaveURL(/#\/oggi$/);
});

test('«Elenco» su una scheda aperta da un link: sostituisce la pagina', async ({ page }) => {
  await page.goto(`${BASE}#/oggi`);
  await page.evaluate((id) => { window.location.hash = `#/esplora/${id}`; }, SENZA_PIANO.id);
  await page.getByRole('link', { name: 'Elenco' }).click();
  await expect(voci(page).first()).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/#\/oggi$/);
});

test('errore di rete sull’elenco: «Riprova» ricarica', async ({ page }) => {
  await page.route('**/data/openings.json.gz', (r) => r.abort());
  await page.goto(`${BASE}#/esplora`);
  await expect(page.getByRole('alert')).toContainText('Dati non ancora scaricati');
  await page.unroute('**/data/openings.json.gz');
  await page.getByRole('button', { name: 'Riprova' }).click();
  await expect(voci(page).first()).toBeVisible();
});

test('scheda parziale: i fatti che ci sono e, per l’arrocco, «dato non disponibile»', async ({ page }) => {
  test.skip(!CON_PARZIALE, 'nessuna scheda parziale nei dati');
  const errori = ascolta(page);
  await page.goto(`${BASE}#/esplora/${CON_PARZIALE!.id}`);
  const pannello = await apriPiani(page);
  await expect(pannello.getByRole('button', { name: 'Di più' })).toBeVisible();
  await expect(page.getByText('Arrocco: dato non disponibile')).toBeVisible();
  await expect(page.getByText(NON_DISPONIBILE)).toHaveCount(0);
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('errore di rete sulla scheda: la pagina resta, «Riprova» ricarica i piani', async ({ page }) => {
  await page.route('**/data/piani.json.gz', (r) => r.abort());
  await page.goto(`${BASE}#/esplora/${SENZA_PIANO.id}`);
  await expect(page.getByRole('alert')).toContainText('Dati non ancora scaricati');
  await expect(titolo(page)).toHaveText(nome(SENZA_PIANO));
  await expect(page.getByText(NON_DISPONIBILE)).toHaveCount(0);
  await page.unroute('**/data/piani.json.gz');
  await page.getByRole('button', { name: 'Riprova' }).click();
  await apriPiani(page);
  await expect(page.getByText(NON_DISPONIBILE)).toBeVisible();
});

test('uso da tastiera: ricerca, voce, scheda', async ({ page }) => {
  await vaiAElenco(page);
  await campo(page).fill(TRADOTTA.name);
  const voce = voci(page).first();
  const id = (await voce.getAttribute('data-id'))!;
  await voce.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(`#/esplora/${id}$`));
  await expect(titolo(page)).toBeFocused();
});

test('PC: anteprima a destra; con la tastiera il fuoco passa ad «Apri»', async ({ page }) => {
  test.skip(page.viewportSize()!.width < 1024, 'solo PC');
  await vaiAElenco(page);
  await voci(page).nth(2).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/esplora$/);
  await expect(page.getByTestId('espl-apri')).toBeFocused();
  await expect(page.getByTestId('espl-apri')).toHaveAttribute('href', `#/esplora/${await voci(page).nth(2).getAttribute('data-id')}`);
});

test.describe('telefono in orizzontale', () => {
  for (const [width, height] of [[740, 360], [844, 390]] as const) {
    test(`${width}x${height}: scacchiera a sinistra, pulsante visibile, la pagina non scorre`, async ({ page }, info) => {
      test.skip(info.project.name !== 'telefono', 'una sola volta');
      const errori = ascolta(page);
      await page.setViewportSize({ width, height });
      await vaiAElenco(page);
      await senzaScorrimento(page);
      for (const a of [SENZA_PIANO, CON_PIANO ?? SENZA_PIANO]) {
        await page.goto(`${BASE}#/esplora/${a.id}`);
        await scacchieraPronta(page);
        await expect(page.getByTestId('espl-piano')).toBeAttached();
        const scacchiera = (await page.locator('.espl-scheda-scacchiera .scacchiera-radice cg-board').boundingBox())!;
        const bottone = (await page.getByTestId('espl-esplora').boundingBox())!;
        expect(scacchiera.width).toBeGreaterThanOrEqual(240);
        expect(scacchiera.y + scacchiera.height).toBeLessThanOrEqual(height);
        expect(bottone.x).toBeGreaterThan(scacchiera.x + scacchiera.width);
        expect(bottone.y + bottone.height).toBeLessThanOrEqual(height);
        await senzaScorrimento(page);
        expect(await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)).toBeLessThanOrEqual(0);
        if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-039/orizzontale-${width}-${a === SENZA_PIANO ? 'senza' : 'con'}-piano.png` });
      }
      expect(errori).toEqual([]);
    });
  }
});

test('screenshot per la revisione', async ({ page }, info) => {
  test.skip(!process.env.SCREENSHOT, 'solo su richiesta (SCREENSHOT=1)');
  const foto = (nome: string) => page.screenshot({ path: `qa/screenshots/v1-039/${info.project.name}-${nome}.png` });
  for (const tema of ['chiaro', 'scuro'] as const) {
    await page.emulateMedia({ colorScheme: tema === 'scuro' ? 'dark' : 'light' });
    await vaiAElenco(page);
    await campo(page).fill('siciliana');
    await foto(`elenco-${tema}`);
    await page.goto(`${BASE}#/esplora/${(CON_PIANO ?? SENZA_PIANO).id}`);
    await scacchieraPronta(page);
    await apriPiani(page);
    await expect(page.locator('.frase-testo, .non-disponibile').first()).toBeVisible();
    await foto(`scheda-${tema}`);
  }
  await page.goto(`${BASE}#/esplora/${TRADOTTA.id}`);
  await scacchieraPronta(page);
  await foto('scheda-senza-piano');
});

// ---- Fatti della scheda sotto il testo ---------------------------------------------------------------
interface Scheda { key: string; castlingReach?: number; castling: { w: number; b: number } | null; pieceSquares: { color: 'w' | 'b'; piece: string; square: string; weight: number }[]; pawnPushes: unknown[] }
const COMPLETE = leggi<{ plans: Scheda[] }>('piani.json.gz').plans;
const apertureCon = (p: (s: Scheda) => boolean) => COMPLETE.filter(p).map((s) => APERTURE.find((a) => a.key === s.key)!).filter(Boolean);

test('scheda: i fatti sotto il testo, e toccando una voce la casa si accende', async ({ page }, info) => {
  const errori = ascolta(page);
  const [con] = apertureCon((s) => s.castling !== null && (s.pieceSquares as { color: string; weight: number }[]).some((x) => x.color === 'b' && x.weight >= 0.1) && (s.pawnPushes as { weight: number }[]).some((x) => x.weight >= 0.1));
  expect(con, 'nessuna scheda con case e spinte nei dati').toBeDefined();
  await page.goto(`${BASE}#/esplora/${con!.id}`);
  await apriPiani(page);
  const fatti = page.getByTestId('piano-fatti');
  await expect(fatti.getByRole('heading', { name: 'Nelle partite dei maestri, dopo questa apertura' })).toBeVisible();
  // La quota si mostra solo se il record dice che poggia su abbastanza partite (`PLAN_CARD.minCastlingReach`).
  const scheda0 = COMPLETE.find((s) => s.key === con!.key)!;
  if ((scheda0.castlingReach ?? 0) >= 0.2) {
    await expect(page.getByTestId('fatti-arrocco')).toContainText('Bianco:');
    await expect(page.getByTestId('fatti-arrocco')).toContainText('partite su 100');
  } else await expect(page.getByTestId('piano-senza-arrocco')).toHaveText('Arrocco: dato non disponibile');
  await expect(page.getByTestId('piano-riassunto')).toContainText('Nelle linee più giocate, ');
  await expect(fatti).not.toContainText(/lichess/i);
  await scacchieraPronta(page);
  const scheda = page.locator('.espl-scheda');
  const cerchi = scheda.locator('.scacchiera-segni .segno-cerchio');
  await expect(cerchi).toHaveCount(0);
  const voce = page.getByTestId('fatti-pezzi').getByRole('button').first();
  expect((await voce.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await voce.focus();
  await page.keyboard.press('Enter');
  await expect(voce).toHaveAttribute('aria-pressed', 'true');
  await expect(cerchi).toHaveCount(1);
  await page.keyboard.press('Enter');
  await expect(voce).toHaveAttribute('aria-pressed', 'false');
  await expect(cerchi).toHaveCount(0);
  await page.getByTestId('fatti-pedoni').getByRole('button').first().click();
  await expect(scheda.locator('.scacchiera-segni .segno-freccia')).toHaveCount(1);
  await senzaScorrimento(page);
  if (info.project.name === 'telefono') {
    await page.screenshot({ path: `${info.outputDir}/scheda-fatti-390.png`, fullPage: true });
  }
  if (info.project.name === 'telefono-piccolo') {
    await testoDoppio(page);
    await senzaScorrimentoDiLato(page);
    await page.screenshot({ path: `${info.outputDir}/scheda-fatti-360-200.png`, fullPage: true });
  }
  expect(errori).toEqual([]);
});
