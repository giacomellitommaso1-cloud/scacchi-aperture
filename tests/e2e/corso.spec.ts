// Corso di fondamenti (V1-057). La build di prova include le bozze (VITE_CORSO_BOZZE=1, vedi playwright.config.ts).
import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { expect, test, type Page } from '@playwright/test';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const CARTELLA = 'data/manual/corso';
interface Passo { type: string; expect?: string[]; prompt?: string }
const lezioni = readdirSync(CARTELLA).flatMap((f) => (JSON.parse(readFileSync(`${CARTELLA}/${f}`, 'utf8')) as { lessons: { id: string; title: string; steps: Passo[] }[] }).lessons);
const lezione = (id: string) => lezioni.find((l) => l.id === id)!;

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const senzaScorrimentoLaterale = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);

const passo = (page: Page, n: number, m: number) => expect(page.getByTestId('cor-passo-numero')).toHaveText(`Passo ${n} di ${m}`);
/** «Avanti» ignora un tocco nei primi 400 ms (doppio tocco). */
async function avanti(page: Page) {
  await expect(page.getByTestId('cor-principale')).toBeVisible();
  await page.waitForTimeout(450);
  await page.getByTestId('cor-principale').click();
}

async function scrivi(page: Page, uci: string) {
  await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
  const campo = page.getByTestId('campo-mosse');
  if (!(await campo.isVisible())) await page.keyboard.press('/');
  const ingresso = campo.getByRole('textbox');
  await expect(ingresso).toBeFocused();
  await ingresso.fill(uci);
  await page.keyboard.press('Enter');
}

/**
 * Due tocchi come un doppio tocco, dentro la pagina per non dipendere dalla velocità del test: il secondo arriva appena
 * `dove` mostra `testo`, sul pulsante comparso in quel momento.
 */
const dueTocchi = (page: Page, primo: string, dove: string, testo: string, secondo: string) =>
  page.evaluate(async ([primo, dove, testo, secondo]) => {
    const tocca = (s: string, detail: number) => document.querySelector(s)!.dispatchEvent(new MouseEvent('click', { bubbles: true, detail }));
    tocca(primo!, 1);
    while (document.querySelector(dove!)?.textContent !== testo || !document.querySelector(secondo!)) await new Promise((r) => setTimeout(r, 10));
    tocca(secondo!, 2);
  }, [primo, dove, testo, secondo]);

/** Apre un passo e aspetta la scacchiera. */
async function apri(page: Page, id: string, n: number) {
  await page.goto(`${BASE}#/corso/${id}/${n}`);
  await expect(page.locator('cg-board piece').first()).toBeVisible();
}

test.describe('corso', () => {
  test('senza lezioni approvate: stato vuoto onesto ed esercizi per tema', async ({ page }) => {
    const errori = ascolta(page);
    await page.addInitScript(() => localStorage.setItem('scacchi-aperture:corso-solo-approvate', '1'));
    await page.goto(`${BASE}#/corso`);
    await expect(page.getByText('Le lezioni sono in preparazione. Intanto puoi allenarti con gli esercizi.')).toBeVisible();
    await expect(page.locator('[data-testid^="cor-modulo-"]')).toHaveCount(0);
    await page.getByRole('link', { name: 'Forchetta' }).click();
    await expect(page.getByTestId('puz-progresso')).toHaveText('Esercizio 1 di 5');
    await expect(page.locator('cg-board piece').first()).toBeVisible();
    await page.getByRole('button', { name: 'Esci' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Corso' })).toBeVisible();
    // Una lezione non approvata non si apre nemmeno con il suo indirizzo.
    await page.goto(`${BASE}#/corso/basi-promozione/1`);
    await expect(page).toHaveURL(/#\/corso$/);
    await senzaScorrimentoLaterale(page);
    expect(errori).toEqual([]);
  });

  test('indice, lezione intera con promozione, progressi dopo la ricarica', async ({ page }) => {
    const errori = ascolta(page);
    await page.goto(`${BASE}#/corso`);
    for (const m of ['basi', 'tattica', 'principi']) await expect(page.getByTestId(`cor-modulo-${m}`)).toBeVisible();
    await expect(page.getByTestId('cor-modulo-basi')).toContainText('0 di 11 lezioni completate');
    await expect(page.getByTestId('cor-continua')).toContainText(lezione('basi-torre-alfiere').title);
    await senzaScorrimentoLaterale(page);

    await page.getByRole('link', { name: /^La promozione/ }).click();
    await passo(page, 1, 2);
    await avanti(page);
    await passo(page, 2, 2);
    await expect(page.locator('cg-board piece').first()).toBeVisible();
    // Promozione con la scelta del pezzo sulla scacchiera.
    await scrivi(page, 'e7e8n');
    await expect(page.getByTestId('cor-messaggio')).toHaveText('Giusto!');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /^k3N3\//);
    await page.reload();
    await passo(page, 2, 2);
    await expect(page.getByTestId('cor-messaggio')).toHaveText('Giusto!');
    await avanti(page);
    await expect(page.getByTestId('cor-completata')).toBeVisible();
    await expect(page.getByTestId('cor-prossima')).toBeVisible();
    await page.goto(`${BASE}#/corso`);
    await expect(page.getByTestId('cor-modulo-basi')).toContainText('1 di 11 lezioni completate');
    await page.reload();
    await expect(page.getByTestId('cor-modulo-basi')).toContainText('1 di 11 lezioni completate');
    expect(errori).toEqual([]);
  });

  test('«Riprova» senza dire «sbagliata», posizione del passo seguente, Indietro e ripresa', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, 'finali-04-opposizione', 2);
    await scrivi(page, 'e4d4'); // vince anche questa, ma si cerca la mossa di pedone
    await expect(page.getByTestId('cor-messaggio')).toHaveText('Riprova. Cerca una mossa del pedone in e2.');
    await expect(page.getByTestId('cor-principale')).toHaveCount(0);
    await scrivi(page, 'e2e3');
    await expect(page.getByTestId('cor-messaggio')).toHaveText('Giusto!');
    await expect(page.getByTestId('cor-principale')).toBeFocused();
    await page.keyboard.press('Enter');
    await passo(page, 3, 8);
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /^8\/8\/4k3\/8\/4K3\/4P3\/8\/8 b/);
    await page.goBack();
    await passo(page, 2, 8);
    await page.goForward();
    await passo(page, 3, 8);
    // Uscendo e tornando si riprende dallo stesso passo.
    await page.getByRole('button', { name: 'Esci' }).click();
    await page.getByTestId('cor-continua').click();
    await passo(page, 3, 8);
    expect(errori).toEqual([]);
  });

  test('doppio tocco su «Avanti» non salta un passo', async ({ page }) => {
    // Passi 3 e 4: due concetti di fila, il secondo «Avanti» compare dove era il primo.
    await apri(page, 'finali-04-opposizione', 3);
    await page.waitForTimeout(450);
    await dueTocchi(page, '[data-testid="cor-principale"]', '[data-testid="cor-passo-numero"]', 'Passo 4 di 8', '[data-testid="cor-principale"]');
    await page.waitForTimeout(200);
    await passo(page, 4, 8);
  });

  test('«Mostrami una mossa» dopo due errori: un doppio tocco non preme «Avanti» né «Rifai»', async ({ page }) => {
    await apri(page, 'finali-04-opposizione', 2);
    await scrivi(page, 'e4d4');
    await scrivi(page, 'e4f4');
    await dueTocchi(page, '[data-testid="cor-mostra"]', '[data-testid="cor-messaggio"]', 'Ecco una mossa giusta.', '[data-testid="cor-principale"]');
    await page.waitForTimeout(200);
    await passo(page, 2, 8);
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: 'Rifai' }).click();
    await scrivi(page, 'e4d4');
    await scrivi(page, 'e4f4');
    await dueTocchi(page, '[data-testid="cor-mostra"]', '[data-testid="cor-messaggio"]', 'Ecco una mossa giusta.', '.cor-azioni button:nth-last-child(2)');
    await page.waitForTimeout(200);
    await expect(page.getByTestId('cor-messaggio')).toHaveText('Ecco una mossa giusta.');
  });

  test('il concetto mostra la posizione di cui parla il testo, e dice se non è la tua mossa', async ({ page }) => {
    await apri(page, 'principi-02-centro', 2);
    await scrivi(page, 'c2c3');
    await expect(page.getByTestId('cor-messaggio')).toHaveText('Giusto!');
    await avanti(page);
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /\/2BPP3\//);
    await expect(page.getByTestId('cor-cambio')).toHaveText("Sulla scacchiera ora c'è un'altra delle mosse giuste, non la tua.");
  });

  test('la mossa che segue il principio ma costa ha il suo messaggio', async ({ page }) => {
    await apri(page, 'principi-05-donna-presto', 2);
    await scrivi(page, 'b8c6');
    await expect(page.getByTestId('cor-messaggio')).toHaveText("Segue l'idea, ma secondo l'analisi ci rimetti. Riprova.");
  });

  test('esercizi della lezione: si risolve un matto e il conto resta dopo la ricarica', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, 'basi-matto', lezione('basi-matto').steps.length);
    await expect(page.getByTestId('puz-progresso')).toHaveText('Esercizio 1 di 5');
    const id = (await page.locator('.puz-gioco').getAttribute('data-puzzle-id'))!;
    const file = JSON.parse(gunzipSync(readFileSync('public/data/puzzles/t-mateIn1.json.gz')).toString('utf8')) as { puzzles: { id: string; moves: string[] }[] };
    await scrivi(page, file.puzzles.find((p) => p.id === id)!.moves[1]!);
    await expect(page.getByTestId('puz-messaggio')).toHaveText('Giusto! Puzzle risolto.');
    await page.waitForTimeout(450);
    await page.getByTestId('puz-principale').click();
    await expect(page.getByTestId('puz-progresso')).toHaveText('Esercizio 2 di 5');
    await page.reload();
    await expect(page.getByTestId('puz-progresso')).toHaveText('Esercizio 2 di 5');
    expect(await page.locator('.puz-gioco').getAttribute('data-puzzle-id')).not.toBe(id);
    expect(errori).toEqual([]);
  });

  test('testo raddoppiato: niente scorrimento laterale, pulsante raggiungibile', async ({ page }) => {
    await page.goto(`${BASE}#/corso/basi-arrocco/1`);
    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    await expect(page.getByTestId('cor-principale')).toBeInViewport();
    await senzaScorrimentoLaterale(page);
    await page.goto(`${BASE}#/corso`);
    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    await senzaScorrimentoLaterale(page);
  });

  for (const vista of [{ width: 740, height: 360 }, { width: 844, height: 390 }]) {
    test(`telefono orizzontale ${vista.width}x${vista.height}: la pagina non scorre e il pulsante principale si vede`, async ({ page }, info) => {
      test.skip(info.project.name !== 'telefono', 'una sola volta');
      await page.setViewportSize(vista);
      const controlla = async () => {
        const m = await page.evaluate(() => ({ x: document.documentElement.scrollWidth - window.innerWidth, y: document.documentElement.scrollHeight - window.innerHeight }));
        expect(m).toEqual({ x: 0, y: 0 });
      };
      await page.goto(`${BASE}#/corso/finali-04-opposizione/1`);
      await expect(page.getByTestId('cor-principale')).toBeInViewport({ ratio: 1 });
      await controlla();
      await apri(page, 'finali-04-opposizione', 2);
      await controlla();
      await scrivi(page, 'e2e3');
      await expect(page.getByTestId('cor-principale')).toBeInViewport({ ratio: 1 });
      await controlla();
      expect((await page.getByTestId('scacchiera').boundingBox())!.width).toBeGreaterThanOrEqual(240);
      await avanti(page);
      await passo(page, 3, 8);
      await expect(page.locator('cg-board piece').first()).toBeVisible();
      await expect(page.getByTestId('cor-principale')).toBeInViewport({ ratio: 1 });
      await controlla();
    });
  }

  test('offline dopo la prima visita', async ({ page, context }, info) => {
    test.skip(info.project.name !== 'telefono', 'una sola volta');
    await page.goto(`${BASE}#/corso`);
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
    await context.setOffline(true);
    await page.reload();
    await page.getByRole('link', { name: /^La promozione/ }).click();
    await passo(page, 1, 2);
    await apri(page, 'basi-matto', lezione('basi-matto').steps.length);
    await expect(page.getByTestId('puz-progresso')).toHaveText('Esercizio 1 di 5');
    await context.setOffline(false);
  });
});

test('screenshot del corso', async ({ page }, info) => {
  test.skip(!process.env.SCREENSHOT, 'solo su richiesta (SCREENSHOT=1)');
  test.setTimeout(90_000);
  const scatta = async (nome: string) => {
    await page.waitForTimeout(300);
    await page.screenshot({ path: `qa/screenshots/v1-057/${info.project.name}-${nome}.png` });
  };
  const giro = async (tema: string) => {
    await page.goto(`${BASE}#/corso`);
    await expect(page.getByTestId('cor-continua')).toBeVisible();
    await scatta(`${tema}-indice`);
    await page.goto(`${BASE}#/corso/finali-04-opposizione/1`);
    await scatta(`${tema}-concetto`);
    await apri(page, 'principi-05-donna-presto', 2);
    await scatta(`${tema}-esempio`);
  };
  for (const tema of ['chiaro', 'scuro'] as const) {
    await page.emulateMedia({ colorScheme: tema === 'scuro' ? 'dark' : 'light' });
    await giro(tema);
  }
  if (info.project.name === 'telefono') {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.setViewportSize({ width: 740, height: 360 });
    await apri(page, 'basi-arrocco', 2);
    await scrivi(page, 'e1g1');
    await scatta('orizzontale-esempio');
    await page.goto(`${BASE}#/corso/finali-04-opposizione/3`);
    await scatta('orizzontale-concetto');
    await page.setViewportSize({ width: 360, height: 740 });
    await page.addInitScript(() => localStorage.setItem('scacchi-aperture:corso-solo-approvate', '1'));
    await page.goto(`${BASE}#/corso`);
    await page.reload();
    await scatta('vuoto');
  }
});

// V1-041: il messaggio non sposta la scacchiera; dopo un errore il tocco continua a funzionare.
test.describe('corso: scacchiera ferma e mossa mostrata', () => {
  const tavola = (page: Page) => page.locator('.scacchiera-tavola').boundingBox();
  async function tocca(page: Page, casa: string) {
    const box = (await tavola(page))!;
    const lato = box.width / 8;
    const x = box.x + ('abcdefgh'.indexOf(casa[0]!) + 0.5) * lato;
    const y = box.y + (8 - Number(casa[1]) + 0.5) * lato;
    if (test.info().project.use.hasTouch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
  }

  test('mossa sbagliata, poi un altro tocco; «Mostrami» annuncia la mossa vera', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, 'basi-matto', 2);
    await page.locator('.scacchiera-tavola').scrollIntoViewIfNeeded();
    const prima = (await tavola(page))!;
    for (let errore = 1; errore <= 2; errore++) {
      await tocca(page, 'a1');
      await expect(page.locator('[aria-selected="true"]')).toHaveAttribute('data-casa', 'a1');
      await tocca(page, 'a7');
      await expect(page.getByTestId('cor-messaggio')).not.toBeEmpty();
      await expect(page.locator('cg-board piece')).toHaveCount(6);
      const dopo = (await tavola(page))!;
      expect(dopo.y).toBe(prima.y);
    }
    await page.getByTestId('cor-mostra').click();
    await expect(page.getByTestId('cor-messaggio')).toHaveText('Ecco una mossa giusta.');
    await expect(page.getByTestId('scacchiera').getByRole('status').first()).toContainText('a8');
    expect((await tavola(page))!.y).toBe(prima.y);
    expect(errori).toEqual([]);
  });
});
