import { expect, test, type Page } from '@playwright/test';

// Pagina di prova: esiste solo nella build fatta con VITE_DEV_PAGES=1 (lo fa playwright.config.ts).
const PAGINA = '/scacchi-aperture/?dev=scacchiera';
const PROMOZIONE = '7k/4P3/8/8/8/8/8/K7_w_-_-_0_1';
const ARROCCO = 'r3k2r/8/8/8/8/8/8/R3K2R_w_KQkq_-_0_1';
const EN_PASSANT = 'rnbqkbnr/ppp1pppp/8/3pP3/8/8/PPPP1PPP/RNBQKBNR_w_KQkq_d6_0_3';
const FILE = 'abcdefgh';

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  page.on('requestfailed', (r) => errori.push(`richiesta fallita: ${r.url()}`));
  return errori;
}

async function apri(page: Page, query = '') {
  await page.goto(PAGINA + query);
  await expect(page.locator('cg-board')).toBeVisible();
  await expect(page.locator('cg-board piece').first()).toBeVisible();
}

/** Centro di una casa in coordinate della pagina, tenendo conto dell'orientamento. */
async function centro(page: Page, casa: string) {
  const box = (await page.locator('.scacchiera-tavola').boundingBox())!;
  const nero = (await page.getByTestId('scacchiera').getAttribute('data-orientamento')) === 'nero';
  const f = FILE.indexOf(casa[0]!);
  const r = Number(casa[1]) - 1;
  const lato = box.width / 8;
  const x = nero ? 7 - f : f;
  const y = nero ? r : 7 - r;
  return { x: box.x + (x + 0.5) * lato, y: box.y + (y + 0.5) * lato };
}

const conTocco = () => !!test.info().project.use.hasTouch;

async function tocca(page: Page, casa: string) {
  const { x, y } = await centro(page, casa);
  if (conTocco()) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}

/** Trascina con il dito (CDP) sui dispositivi tattili, con il mouse sugli altri. */
async function trascina(page: Page, da: string, a: string) {
  const p1 = await centro(page, da);
  const p2 = await centro(page, a);
  if (conTocco()) {
    const cdp = await page.context().newCDPSession(page);
    const punto = (x: number, y: number) => [{ x, y, id: 1 }];
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: punto(p1.x, p1.y) });
    for (let i = 1; i <= 8; i++) {
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: punto(p1.x + ((p2.x - p1.x) * i) / 8, p1.y + ((p2.y - p1.y) * i) / 8),
      });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await cdp.detach();
  } else {
    await page.mouse.move(p1.x, p1.y);
    await page.mouse.down();
    await page.mouse.move(p2.x, p2.y, { steps: 8 });
    await page.mouse.up();
  }
}

const fenAttuale = (page: Page) => page.getByTestId('fen').innerText();
const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

test.describe('scacchiera', () => {
  test('aspetto: posizione iniziale, lato multiplo di 8, nessuno scorrimento orizzontale', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await expect(page.locator('cg-board piece')).toHaveCount(32);
    await expect(page.getByTestId('tratto')).toHaveText('Al tratto: bianco');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    const box = (await page.locator('.scacchiera-tavola').boundingBox())!;
    expect(box.width).toBe(box.height);
    expect(box.width % 8).toBe(0);
    const larghezza = page.viewportSize()!.width;
    if (larghezza <= 412) expect(larghezza - box.width).toBeLessThan(8); // telefono: tutta la larghezza
    else expect(box.width).toBeLessThanOrEqual(640);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
    // Le case sono grandi almeno 44 px (a 360 px sono 45).
    expect(box.width / 8).toBeGreaterThanOrEqual(44);
    // Le coordinate ci sono.
    await expect(page.locator('coords.ranks coord')).toHaveCount(8);
    await expect(page.locator('coords.files coord')).toHaveCount(8);
    expect(errori).toEqual([]);
  });

  test('tocco: casa di partenza e casa di arrivo, ultima mossa evidenziata', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await tocca(page, 'e2');
    await expect(page.locator('cg-board square.selected')).toHaveCount(1);
    await expect(page.locator('cg-board square.move-dest')).toHaveCount(2);
    await tocca(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
    await expect(page.getByTestId('tratto')).toHaveText('Al tratto: nero');
    await expect(page.locator('cg-board square.last-move')).toHaveCount(2);
    expect(await fenAttuale(page)).toContain('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b');
    // Risponde il nero con il cavallo.
    await tocca(page, 'g8');
    await tocca(page, 'f6');
    await expect(page.getByTestId('san')).toHaveText('Nf6');
    expect(errori).toEqual([]);
  });

  test('trascinamento di un pezzo', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await trascina(page, 'g1', 'f3');
    await expect(page.getByTestId('san')).toHaveText('Nf3');
    await expect(page.getByTestId('tratto')).toHaveText('Al tratto: nero');
    await trascina(page, 'd7', 'd5');
    await expect(page.getByTestId('san')).toHaveText('d5');
    expect(errori).toEqual([]);
  });

  test('mosse illegali rifiutate (tocco e trascinamento)', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await tocca(page, 'e2');
    await tocca(page, 'e5'); // il pedone non arriva così lontano
    await trascina(page, 'g1', 'g4'); // il cavallo non si muove così
    await trascina(page, 'e1', 'e2'); // il re non può andare su un suo pezzo
    await tocca(page, 'e7'); // pezzo del nero con il bianco al tratto
    await tocca(page, 'e5');
    // Segnale certo: una mossa valida alla fine. Se uno dei gesti sopra avesse mosso qualcosa, la posizione sarebbe diversa.
    await trascina(page, 'd2', 'd4');
    await expect(page.getByTestId('san')).toHaveText('d4');
    expect(await fenAttuale(page)).toBe('rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1');
    await expect(page.locator('cg-board piece')).toHaveCount(32);
    expect(errori).toEqual([]);
  });

  test('promozione: scelta del pezzo con pulsanti da 56 px', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await tocca(page, 'e7');
    await tocca(page, 'e8');
    const scelta = page.getByTestId('promozione');
    await expect(scelta).toBeVisible();
    const pulsanti = scelta.getByRole('button');
    await expect(pulsanti).toHaveCount(4);
    for (const b of await pulsanti.all()) {
      const bb = (await b.boundingBox())!;
      expect(bb.width).toBeGreaterThanOrEqual(56);
      expect(bb.height).toBeGreaterThanOrEqual(56);
    }
    await expect(page.getByTestId('san')).toHaveText('nessuna'); // finché non si sceglie, nessuna mossa
    await scelta.getByRole('button', { name: 'Cavallo' }).click();
    await expect(scelta).toHaveCount(0);
    await expect(page.getByTestId('san')).toHaveText('e8=N');
    await expect(page.getByTestId('uci')).toHaveText(' (e7e8n)');
    expect(await fenAttuale(page)).toContain('4N2k/');
    expect(errori).toEqual([]);
  });

  test('promozione: trascinamento, poi annullamento con Esc e scelta della donna', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await trascina(page, 'e7', 'e8');
    await expect(page.getByTestId('promozione')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('promozione')).toHaveCount(0);
    expect(await fenAttuale(page)).toBe('7k/4P3/8/8/8/8/8/K7 w - - 0 1');
    await expect(page.locator('cg-board piece.pawn.white')).toHaveCount(1);
    await tocca(page, 'e7');
    await tocca(page, 'e8');
    await page.getByTestId('promozione').getByRole('button', { name: 'Donna' }).click();
    await expect(page.getByTestId('san')).toHaveText('e8=Q+');
    expect(errori).toEqual([]);
  });

  test('promozione: il tocco fuori dal selettore annulla senza fare la mossa', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await tocca(page, 'e7');
    await tocca(page, 'e8');
    await expect(page.getByTestId('promozione')).toBeVisible();
    // Tocco sul velo, lontano dai pulsanti (angolo in basso a sinistra della scacchiera).
    const bb = (await page.getByTestId('scacchiera').boundingBox())!;
    const x = bb.x + 8;
    const y = bb.y + bb.height - 8;
    if (conTocco()) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    await expect(page.getByTestId('promozione')).toHaveCount(0);
    expect(await fenAttuale(page)).toBe('7k/4P3/8/8/8/8/8/K7 w - - 0 1');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    expect(errori).toEqual([]);
  });

  test('en passant: la casella di arrivo vuota mostra il pallino, non l\'anello', async ({ page }) => {
    await apri(page, `&fen=${EN_PASSANT}`);
    await tocca(page, 'e5');
    const d6 = page.locator('cg-board square.move-dest').nth(0);
    await expect(page.locator('cg-board square.move-dest')).toHaveCount(2);
    await expect(page.locator('cg-board square.move-dest.oc')).toHaveCount(0);
    await expect(d6).toBeVisible();
    await expect(page.locator('cg-board square.move-dest.scura')).toHaveCount(1); // d6 è scura, e6 è chiara
  });

  test('arrocco ed en passant', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${ARROCCO}`);
    await tocca(page, 'e1');
    await tocca(page, 'g1');
    await expect(page.getByTestId('san')).toHaveText('O-O');
    await expect(page.locator('cg-board piece.rook.white')).toHaveCount(2);
    expect(await fenAttuale(page)).toContain('R4RK1');
    await apri(page, `&fen=${EN_PASSANT}`);
    await tocca(page, 'e5');
    await tocca(page, 'd6');
    await expect(page.getByTestId('san')).toHaveText('exd6');
    await expect(page.locator('cg-board piece.pawn.black')).toHaveCount(7);
    expect(errori).toEqual([]);
  });

  test('scacchiera girata: il nero sta in basso e può giocare', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    const prima = await centro(page, 'e1');
    await page.getByRole('button', { name: 'Gira la scacchiera' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-orientamento', 'nero');
    const dopo = await centro(page, 'e1');
    expect(dopo.y).toBeLessThan(prima.y); // il bianco ora è in alto
    const box = (await page.locator('.scacchiera-tavola').boundingBox())!;
    expect(dopo.y).toBeLessThan(box.y + box.height / 8);
    // Il bianco muove con la scacchiera girata, poi il nero.
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
    await trascina(page, 'c7', 'c5');
    await expect(page.getByTestId('san')).toHaveText('c5');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-orientamento', 'nero');
    expect(errori).toEqual([]);
  });

  test('input bloccato e sbloccato', async ({ page }) => {
    await apri(page);
    await page.getByRole('button', { name: 'Blocca', exact: true }).click();
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await trascina(page, 'd2', 'd4');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await page.getByRole('button', { name: 'Sblocca', exact: true }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
    await tocca(page, 'd2');
    await tocca(page, 'd4');
    await expect(page.getByTestId('san')).toHaveText('d4');
  });

  test('nata bloccata, poi sbloccata senza cambiare posizione: la mossa legale funziona', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, '&bloccata=1');
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await trascina(page, 'd2', 'd4');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await page.getByRole('button', { name: 'Sblocca', exact: true }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
    await tocca(page, 'd2');
    await tocca(page, 'd4');
    await expect(page.getByTestId('san')).toHaveText('d4');
    expect(errori).toEqual([]);
  });

  test('bloccata insieme a un cambio di fen, poi sbloccata: il nero può muovere', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await page.getByRole('button', { name: 'Blocca e cambia posizione' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await tocca(page, 'e7');
    await tocca(page, 'e5');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await page.getByRole('button', { name: 'Sblocca', exact: true }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
    await tocca(page, 'e7');
    await tocca(page, 'e5');
    await expect(page.getByTestId('san')).toHaveText('e5');
    expect(errori).toEqual([]);
  });

  test('mossa da mostrare: anima e2e4 senza contare come mossa dell\'utente', async ({ page }) => {
    await apri(page);
    await page.getByRole('button', { name: 'Mostra e2e4' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await expect(page.locator('cg-board square.last-move')).toHaveCount(2);
    await expect(page.getByTestId('san')).toHaveText('nessuna');
  });

  test('velo del trascinamento: scuro sulle caselle chiare, bianco (classe scura) sulle scure', async ({ page }) => {
    await apri(page);
    const velo = page.locator('.scacchiera-sotto-dito');
    const da = await centro(page, 'g1');
    const chiara = await centro(page, 'f3'); // f3 è chiara
    const scura = await centro(page, 'g3'); // g3 è scura
    const cdp = await page.context().newCDPSession(page);
    const punto = (x: number, y: number) => [{ x, y, id: 1 }];
    const tocco = (type: string, x?: number, y?: number) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : punto(x, y!) } as never);
    const mouse = !conTocco();
    if (mouse) {
      await page.mouse.move(da.x, da.y);
      await page.mouse.down();
    } else await tocco('touchStart', da.x, da.y);
    const vai = async (p: { x: number; y: number }) => {
      if (mouse) await page.mouse.move(p.x, p.y, { steps: 6 });
      else for (let i = 1; i <= 6; i++) await tocco('touchMove', da.x + ((p.x - da.x) * i) / 6, da.y + ((p.y - da.y) * i) / 6);
    };
    await vai(chiara);
    await expect(velo).toHaveClass(/attivo/);
    await expect(velo).not.toHaveClass(/scura/);
    if (mouse) await page.mouse.move(scura.x, scura.y, { steps: 4 });
    else for (let i = 1; i <= 4; i++) await tocco('touchMove', chiara.x + ((scura.x - chiara.x) * i) / 4, chiara.y + ((scura.y - chiara.y) * i) / 4);
    await expect(velo).toHaveClass(/scura/);
    if (mouse) await page.mouse.up();
    else await tocco('touchEnd');
    await cdp.detach();
  });

  test('nessuno scorrimento orizzontale con tutti gli stili, chiaro e scuro', async ({ page }) => {
    for (const tema of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' });
      for (const stile of ['prato', 'classico', 'contrasto']) {
        await page.goto(`${PAGINA}&stile=${stile}&fen=${ARROCCO}`);
        await expect(page.locator('cg-board piece').first()).toBeVisible();
        if (stile === 'prato') {
          await tocca(page, 'e1');
          await tocca(page, 'g1');
          await tocca(page, 'e8');
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
      }
    }
  });

  test('promozione: Esc riporta il focus dove era, il pannello è un dialogo e Tab resta dentro', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await trascina(page, 'e7', 'e8');
    const scelta = page.getByTestId('promozione');
    await expect(scelta).toBeVisible();
    const dialogo = scelta.getByRole('dialog', { name: 'Scegli il pezzo per la promozione' });
    await expect(dialogo).toHaveAttribute('aria-modal', 'true');
    await expect(scelta.getByRole('button').first()).toBeFocused();
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => !!document.activeElement?.closest('[data-testid="promozione"]'))).toBe(true);
    }
    await page.keyboard.press('Shift+Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-testid="promozione"]'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(scelta).toHaveCount(0);
    // Il focus non resta nel nulla: torna su un elemento della pagina (la scacchiera, se prima non c'era un elemento con il focus).
    expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true);
    expect(errori).toEqual([]);
  });

  test('movimento ridotto cambiato dopo il montaggio: niente animazione', async ({ page }) => {
    await apri(page);
    await page.evaluate(() => {
      (window as unknown as { animata: boolean }).animata = false;
      new MutationObserver((ms) => {
        for (const m of ms) if ((m.target as HTMLElement).classList?.contains('anim')) (window as unknown as { animata: boolean }).animata = true;
      }).observe(document.querySelector('cg-board')!, { attributes: true, subtree: true, attributeFilter: ['class'] });
    });
    // Impostazione dell'app cambiata dopo il montaggio.
    await page.evaluate(() => { document.documentElement.dataset.movimento = 'ridotto'; });
    await page.getByRole('button', { name: 'Mostra e2e4' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => (window as unknown as { animata: boolean }).animata)).toBe(false);
    // Impostazione del sistema, ancora dopo il montaggio: nuova pagina in movimento normale, poi ridotto.
    await page.evaluate(() => { delete document.documentElement.dataset.movimento; });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.getByRole('button', { name: 'Ricomincia' }).click();
    await page.waitForTimeout(400);
    await page.evaluate(() => { (window as unknown as { animata: boolean }).animata = false; });
    await page.getByRole('button', { name: 'Mostra e2e4' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => (window as unknown as { animata: boolean }).animata)).toBe(false);
  });

  test('onMossa che restituisce false: la scacchiera torna alla posizione ricevuta', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, '&rifiuta=1');
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', INIZIALE);
    await expect(page.locator('cg-board piece.pawn.white').first()).toBeVisible();
    await expect(page.locator('cg-board square.last-move')).toHaveCount(0);
    expect(await fenAttuale(page)).toBe(INIZIALE);
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    expect(errori).toEqual([]);
  });
});
